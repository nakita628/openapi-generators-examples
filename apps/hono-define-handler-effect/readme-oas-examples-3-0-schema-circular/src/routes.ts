import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ContentDispositionSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  fileName: Schema.optionalKey(Schema.String),
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  modificationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  readDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
})

export type ContentDisposition = Schema.Schema.Type<typeof ContentDispositionSchema>

export const MessageBodyWorkersSchema = Schema.Struct({})

export type MessageBodyWorkers = Schema.Schema.Type<typeof MessageBodyWorkersSchema>

export const ParameterizedHeaderSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
})

export type ParameterizedHeader = Schema.Schema.Type<typeof ParameterizedHeaderSchema>

type BodyPartType = {
  contentDisposition?: Schema.Schema.Type<typeof ContentDispositionSchema>
  entity?: { [key: string]: unknown }
  headers?: { empty?: boolean; [key: string]: readonly string[] }
  mediaType?: {
    type?: string
    subtype?: string
    parameters?: { [key: string]: string }
    wildcardType?: boolean
    wildcardSubtype?: boolean
  }
  messageBodyWorkers?: Schema.Schema.Type<typeof MessageBodyWorkersSchema>
  parent?: Schema.Schema.Type<typeof MultiPartSchema>
  providers?: { [key: string]: unknown }
  parameterizedHeaders?: {
    empty?: boolean
    [key: string]: readonly Schema.Schema.Type<typeof ParameterizedHeaderSchema>[]
  }
}

export const BodyPartSchema: Schema.Codec<BodyPartType, unknown> = Schema.Struct({
  contentDisposition: Schema.optionalKey(ContentDispositionSchema),
  entity: Schema.optionalKey(Schema.Struct({})),
  headers: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(Schema.String)))(value),
        ),
      ),
    ),
  ),
  mediaType: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String),
      subtype: Schema.optionalKey(Schema.String),
      parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      wildcardType: Schema.optionalKey(Schema.Boolean),
      wildcardSubtype: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
  parent: Schema.optionalKey(Schema.suspend(() => MultiPartSchema)),
  providers: Schema.optionalKey(Schema.Struct({})),
  parameterizedHeaders: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(ParameterizedHeaderSchema)))(value),
        ),
      ),
    ),
  ),
})

export type BodyPart = Schema.Schema.Type<typeof BodyPartSchema>

type MultiPartType = {
  contentDisposition?: Schema.Schema.Type<typeof ContentDispositionSchema>
  entity?: { [key: string]: unknown }
  headers?: { empty?: boolean; [key: string]: readonly string[] }
  mediaType?: {
    type?: string
    subtype?: string
    parameters?: { [key: string]: string }
    wildcardType?: boolean
    wildcardSubtype?: boolean
  }
  messageBodyWorkers?: Schema.Schema.Type<typeof MessageBodyWorkersSchema>
  parent?: MultiPartType
  providers?: { [key: string]: unknown }
  bodyParts?: readonly Schema.Schema.Type<typeof BodyPartSchema>[]
  parameterizedHeaders?: {
    empty?: boolean
    [key: string]: readonly Schema.Schema.Type<typeof ParameterizedHeaderSchema>[]
  }
}

export const MultiPartSchema: Schema.Codec<MultiPartType, unknown> = Schema.Struct({
  contentDisposition: Schema.optionalKey(ContentDispositionSchema),
  entity: Schema.optionalKey(Schema.Struct({})),
  headers: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(Schema.String)))(value),
        ),
      ),
    ),
  ),
  mediaType: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String),
      subtype: Schema.optionalKey(Schema.String),
      parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      wildcardType: Schema.optionalKey(Schema.Boolean),
      wildcardSubtype: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
  parent: Schema.optionalKey(Schema.suspend(() => MultiPartSchema)),
  providers: Schema.optionalKey(Schema.Struct({})),
  bodyParts: Schema.optionalKey(Schema.Array(Schema.suspend(() => BodyPartSchema))),
  parameterizedHeaders: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(ParameterizedHeaderSchema)))(value),
        ),
      ),
    ),
  ),
})

export type MultiPart = Schema.Schema.Type<typeof MultiPartSchema>

export const FormDataContentDispositionSchema = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  fileName: Schema.optionalKey(Schema.String),
  creationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  modificationDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  readDate: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  size: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
})

export type FormDataContentDisposition = Schema.Schema.Type<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = Schema.Struct({
  contentDisposition: Schema.optionalKey(ContentDispositionSchema),
  entity: Schema.optionalKey(Schema.Struct({})),
  headers: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(Schema.String)))(value),
        ),
      ),
    ),
  ),
  mediaType: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String),
      subtype: Schema.optionalKey(Schema.String),
      parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
      wildcardType: Schema.optionalKey(Schema.Boolean),
      wildcardSubtype: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
  parent: Schema.optionalKey(MultiPartSchema),
  providers: Schema.optionalKey(Schema.Struct({})),
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
  formDataContentDisposition: Schema.optionalKey(FormDataContentDispositionSchema),
  simple: Schema.optionalKey(Schema.Boolean),
  parameterizedHeaders: Schema.optionalKey(
    Schema.StructWithRest(Schema.Struct({ empty: Schema.optionalKey(Schema.Boolean) }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            Schema.is(Schema.toEncoded(Schema.Array(ParameterizedHeaderSchema)))(value),
        ),
      ),
    ),
  ),
}).annotate({
  description:
    'A single file which will be added/updated or a ZIP archive containing files that will be added/updated. The name of the ZIP archive does not matter but the names of the files contained within do.',
  jsonSchemaExamples: ['file=@2018-report.pdf'],
})

export type FormDataBodyPart = Schema.Schema.Type<typeof FormDataBodyPartSchema>

type ZoneRulesType = {
  transitions?: readonly Schema.Schema.Type<typeof ZoneOffsetTransitionSchema>[]
}

export const ZoneRulesSchema: Schema.Codec<ZoneRulesType, unknown> = Schema.Struct({
  transitions: Schema.optionalKey(Schema.Array(Schema.suspend(() => ZoneOffsetTransitionSchema))),
})

export type ZoneRules = Schema.Schema.Type<typeof ZoneRulesSchema>

type ZoneOffsetTransitionType = {
  offsetBefore?: Schema.Schema.Type<typeof ZoneOffsetSchema>
  offsetAfter?: Schema.Schema.Type<typeof ZoneOffsetSchema>
  dateTimeAfter?: string
  dateTimeBefore?: string
}

export const ZoneOffsetTransitionSchema: Schema.Codec<ZoneOffsetTransitionType, unknown> =
  Schema.Struct({
    offsetBefore: Schema.optionalKey(Schema.suspend(() => ZoneOffsetSchema)),
    offsetAfter: Schema.optionalKey(Schema.suspend(() => ZoneOffsetSchema)),
    dateTimeAfter: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    dateTimeBefore: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  })

export type ZoneOffsetTransition = Schema.Schema.Type<typeof ZoneOffsetTransitionSchema>

type ZoneOffsetType = { id?: string; rules?: Schema.Schema.Type<typeof ZoneRulesSchema> }

export const ZoneOffsetSchema: Schema.Codec<ZoneOffsetType, unknown> = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  rules: Schema.optionalKey(Schema.suspend(() => ZoneRulesSchema)),
})

export type ZoneOffset = Schema.Schema.Type<typeof ZoneOffsetSchema>

export const ZoneIdSchema = Schema.Struct({ rules: Schema.optionalKey(ZoneRulesSchema) })

export type ZoneId = Schema.Schema.Type<typeof ZoneIdSchema>

export const putNestedTestHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      foo: Schema.optionalKey(Schema.String),
      arr: Schema.optionalKey(
        Schema.Array(
          Schema.Array(
            Schema.Array(
              Schema.Array(
                Schema.Array(Schema.Array(Schema.Array(Schema.Array(Schema.Array(Schema.String))))),
              ),
            ),
          ),
        ),
      ),
      obj: Schema.optionalKey(
        Schema.Struct({
          ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
            Schema.optionalKey(
              Schema.Struct({
                fooa: Schema.optionalKey(
                  Schema.Struct({
                    'foob:': Schema.optionalKey(
                      Schema.Struct({ fooc: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
              }),
            ),
        }),
      ),
    }),
  ),
})

export const putCircularHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ authorization: Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.optionalKey(
        Schema.Struct({
          contentDisposition: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String),
              parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
              fileName: Schema.optionalKey(Schema.String),
              creationDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              modificationDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              readDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              size: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
            }),
          ),
          entity: Schema.optionalKey(Schema.Struct({})),
          headers: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                empty: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['empty'].includes(key) ||
                    Schema.is(
                      Schema.toEncoded(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(Schema.String)),
                        ),
                      ),
                    )(value),
                ),
              ),
            ),
          ),
          mediaType: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String),
              subtype: Schema.optionalKey(Schema.String),
              parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
              wildcardType: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
              wildcardSubtype: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
            }),
          ),
          messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
          parent: Schema.optionalKey(
            Schema.Struct({
              contentDisposition: Schema.optionalKey(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                  fileName: Schema.optionalKey(Schema.String),
                  creationDate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  modificationDate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  readDate: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  size: Schema.optionalKey(
                    Schema.BigIntFromString.check(
                      Schema.isBetweenBigInt({
                        minimum: -9223372036854775808n,
                        maximum: 9223372036854775807n,
                      }),
                    ),
                  ),
                }),
              ),
              entity: Schema.optionalKey(Schema.Struct({})),
              headers: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    empty: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['empty'].includes(key) ||
                        Schema.is(
                          Schema.toEncoded(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(Schema.String)),
                            ),
                          ),
                        )(value),
                    ),
                  ),
                ),
              ),
              mediaType: Schema.optionalKey(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  subtype: Schema.optionalKey(Schema.String),
                  parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                  wildcardType: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                  wildcardSubtype: Schema.optionalKey(
                    Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    ).pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    ),
                  ),
                }),
              ),
              messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
              parent: Schema.optionalKey(MultiPartSchema),
              providers: Schema.optionalKey(Schema.Struct({})),
              bodyParts: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(
                      Schema.Struct({
                        contentDisposition: Schema.optionalKey(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            parameters: Schema.optionalKey(
                              Schema.Record(Schema.String, Schema.String),
                            ),
                            fileName: Schema.optionalKey(Schema.String),
                            creationDate: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            modificationDate: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            readDate: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                            ),
                            size: Schema.optionalKey(
                              Schema.BigIntFromString.check(
                                Schema.isBetweenBigInt({
                                  minimum: -9223372036854775808n,
                                  maximum: 9223372036854775807n,
                                }),
                              ),
                            ),
                          }),
                        ),
                        entity: Schema.optionalKey(Schema.Struct({})),
                        headers: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              empty: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.entries(input).every(
                                ([key, value]) =>
                                  ['empty'].includes(key) ||
                                  Schema.is(
                                    Schema.toEncoded(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(Schema.String)),
                                      ),
                                    ),
                                  )(value),
                              ),
                            ),
                          ),
                        ),
                        mediaType: Schema.optionalKey(
                          Schema.Struct({
                            type: Schema.optionalKey(Schema.String),
                            subtype: Schema.optionalKey(Schema.String),
                            parameters: Schema.optionalKey(
                              Schema.Record(Schema.String, Schema.String),
                            ),
                            wildcardType: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Boolean,
                                  SchemaTransformation.transform({
                                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    encode: (output) => (output ? 'true' : 'false'),
                                  }),
                                ),
                              ),
                            ),
                            wildcardSubtype: Schema.optionalKey(
                              Schema.String.check(
                                Schema.isPattern(
                                  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                ),
                              ).pipe(
                                Schema.decodeTo(
                                  Schema.Boolean,
                                  SchemaTransformation.transform({
                                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    encode: (output) => (output ? 'true' : 'false'),
                                  }),
                                ),
                              ),
                            ),
                          }),
                        ),
                        messageBodyWorkers: Schema.optionalKey(MessageBodyWorkersSchema),
                        parent: Schema.optionalKey(MultiPartSchema),
                        providers: Schema.optionalKey(Schema.Struct({})),
                        parameterizedHeaders: Schema.optionalKey(
                          Schema.StructWithRest(
                            Schema.Struct({
                              empty: Schema.optionalKey(
                                Schema.String.check(
                                  Schema.isPattern(
                                    /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                  ),
                                ).pipe(
                                  Schema.decodeTo(
                                    Schema.Boolean,
                                    SchemaTransformation.transform({
                                      decode: (input) =>
                                        /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                      encode: (output) => (output ? 'true' : 'false'),
                                    }),
                                  ),
                                ),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          ).check(
                            Schema.makeFilter((input) =>
                              Object.entries(input).every(
                                ([key, value]) =>
                                  ['empty'].includes(key) ||
                                  Schema.is(
                                    Schema.toEncoded(
                                      Schema.Unknown.pipe(
                                        Schema.decodeTo(
                                          Schema.Unknown,
                                          SchemaTransformation.transform<unknown, unknown>({
                                            decode: (input) =>
                                              input === undefined || Array.isArray(input)
                                                ? input
                                                : [input],
                                            encode: (output) => output,
                                          }),
                                        ),
                                        Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                                      ),
                                    ),
                                  )(value),
                              ),
                            ),
                          ),
                        ),
                      }),
                    ),
                  ),
                ),
              ),
              parameterizedHeaders: Schema.optionalKey(
                Schema.StructWithRest(
                  Schema.Struct({
                    empty: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      ),
                    ),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['empty'].includes(key) ||
                        Schema.is(
                          Schema.toEncoded(
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                            ),
                          ),
                        )(value),
                    ),
                  ),
                ),
              ),
            }),
          ),
          providers: Schema.optionalKey(Schema.Struct({})),
          name: Schema.optionalKey(Schema.String),
          value: Schema.optionalKey(Schema.String),
          formDataContentDisposition: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String),
              parameters: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
              fileName: Schema.optionalKey(Schema.String),
              creationDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              modificationDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              readDate: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              size: Schema.optionalKey(
                Schema.BigIntFromString.check(
                  Schema.isBetweenBigInt({
                    minimum: -9223372036854775808n,
                    maximum: 9223372036854775807n,
                  }),
                ),
              ),
              name: Schema.optionalKey(Schema.String),
            }),
          ),
          simple: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          parameterizedHeaders: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                empty: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  ).pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  ),
                ),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(
              Schema.makeFilter((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['empty'].includes(key) ||
                    Schema.is(
                      Schema.toEncoded(
                        Schema.Unknown.pipe(
                          Schema.decodeTo(
                            Schema.Unknown,
                            SchemaTransformation.transform<unknown, unknown>({
                              decode: (input) =>
                                input === undefined || Array.isArray(input) ? input : [input],
                              encode: (output) => output,
                            }),
                          ),
                          Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                        ),
                      ),
                    )(value),
                ),
              ),
            ),
          ),
        }).annotate({
          description:
            'A single file which will be added/updated or a ZIP archive containing files that will be added/updated. The name of the ZIP archive does not matter but the names of the files contained within do.',
          jsonSchemaExamples: ['file=@2018-report.pdf'],
        }),
      ),
      typename: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postNotQuiteCircularHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ rules: Schema.optionalKey(ZoneRulesSchema) })),
})
