import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ContentDispositionSchema = v.partial(
  v.object({
    type: v.string(),
    parameters: v.record(v.string(), v.string()),
    fileName: v.string(),
    creationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    modificationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    readDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type ContentDisposition = v.InferOutput<typeof ContentDispositionSchema>

export const MessageBodyWorkersSchema = v.object({})

export type MessageBodyWorkers = v.InferOutput<typeof MessageBodyWorkersSchema>

export const ParameterizedHeaderSchema = v.partial(
  v.object({ value: v.string(), parameters: v.record(v.string(), v.string()) }),
)

export type ParameterizedHeader = v.InferOutput<typeof ParameterizedHeaderSchema>

type BodyPartType = {
  contentDisposition?: v.InferOutput<typeof ContentDispositionSchema> | undefined
  entity?: { [key: string]: unknown } | undefined
  headers?: { empty?: boolean | undefined; [key: string]: string[] } | undefined
  mediaType?:
    | {
        type?: string | undefined
        subtype?: string | undefined
        parameters?: { [key: string]: string } | undefined
        wildcardType?: boolean | undefined
        wildcardSubtype?: boolean | undefined
      }
    | undefined
  messageBodyWorkers?: v.InferOutput<typeof MessageBodyWorkersSchema> | undefined
  parent?: v.InferOutput<typeof MultiPartSchema> | undefined
  providers?: { [key: string]: unknown } | undefined
  parameterizedHeaders?:
    | {
        empty?: boolean | undefined
        [key: string]: v.InferOutput<typeof ParameterizedHeaderSchema>[]
      }
    | undefined
}

export const BodyPartSchema: v.GenericSchema<BodyPartType> = v.partial(
  v.object({
    contentDisposition: ContentDispositionSchema,
    entity: v.object({}),
    headers: v.pipe(
      v.partial(v.looseObject({ empty: v.boolean() })),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) || v.safeParse(v.array(v.string()), value).success,
        ),
      ),
    ),
    mediaType: v.partial(
      v.object({
        type: v.string(),
        subtype: v.string(),
        parameters: v.record(v.string(), v.string()),
        wildcardType: v.boolean(),
        wildcardSubtype: v.boolean(),
      }),
    ),
    messageBodyWorkers: MessageBodyWorkersSchema,
    parent: v.lazy(() => MultiPartSchema),
    providers: v.object({}),
    parameterizedHeaders: v.pipe(
      v.partial(v.looseObject({ empty: v.boolean() })),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            v.safeParse(v.array(ParameterizedHeaderSchema), value).success,
        ),
      ),
    ),
  }),
)

export type BodyPart = v.InferOutput<typeof BodyPartSchema>

type MultiPartType = {
  contentDisposition?: v.InferOutput<typeof ContentDispositionSchema> | undefined
  entity?: { [key: string]: unknown } | undefined
  headers?: { empty?: boolean | undefined; [key: string]: string[] } | undefined
  mediaType?:
    | {
        type?: string | undefined
        subtype?: string | undefined
        parameters?: { [key: string]: string } | undefined
        wildcardType?: boolean | undefined
        wildcardSubtype?: boolean | undefined
      }
    | undefined
  messageBodyWorkers?: v.InferOutput<typeof MessageBodyWorkersSchema> | undefined
  parent?: MultiPartType | undefined
  providers?: { [key: string]: unknown } | undefined
  bodyParts?: v.InferOutput<typeof BodyPartSchema>[] | undefined
  parameterizedHeaders?:
    | {
        empty?: boolean | undefined
        [key: string]: v.InferOutput<typeof ParameterizedHeaderSchema>[]
      }
    | undefined
}

export const MultiPartSchema: v.GenericSchema<MultiPartType> = v.partial(
  v.object({
    contentDisposition: ContentDispositionSchema,
    entity: v.object({}),
    headers: v.pipe(
      v.partial(v.looseObject({ empty: v.boolean() })),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) || v.safeParse(v.array(v.string()), value).success,
        ),
      ),
    ),
    mediaType: v.partial(
      v.object({
        type: v.string(),
        subtype: v.string(),
        parameters: v.record(v.string(), v.string()),
        wildcardType: v.boolean(),
        wildcardSubtype: v.boolean(),
      }),
    ),
    messageBodyWorkers: MessageBodyWorkersSchema,
    parent: v.lazy(() => MultiPartSchema),
    providers: v.object({}),
    bodyParts: v.array(v.lazy(() => BodyPartSchema)),
    parameterizedHeaders: v.pipe(
      v.partial(v.looseObject({ empty: v.boolean() })),
      v.check((input) =>
        Object.entries(input).every(
          ([key, value]) =>
            ['empty'].includes(key) ||
            v.safeParse(v.array(ParameterizedHeaderSchema), value).success,
        ),
      ),
    ),
  }),
)

export type MultiPart = v.InferOutput<typeof MultiPartSchema>

export const FormDataContentDispositionSchema = v.partial(
  v.object({
    type: v.string(),
    parameters: v.record(v.string(), v.string()),
    fileName: v.string(),
    creationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    modificationDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    readDate: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    size: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    name: v.string(),
  }),
)

export type FormDataContentDisposition = v.InferOutput<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = v.pipe(
  v.partial(
    v.object({
      contentDisposition: ContentDispositionSchema,
      entity: v.object({}),
      headers: v.pipe(
        v.partial(v.looseObject({ empty: v.boolean() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['empty'].includes(key) || v.safeParse(v.array(v.string()), value).success,
          ),
        ),
      ),
      mediaType: v.partial(
        v.object({
          type: v.string(),
          subtype: v.string(),
          parameters: v.record(v.string(), v.string()),
          wildcardType: v.boolean(),
          wildcardSubtype: v.boolean(),
        }),
      ),
      messageBodyWorkers: MessageBodyWorkersSchema,
      parent: MultiPartSchema,
      providers: v.object({}),
      name: v.string(),
      value: v.string(),
      formDataContentDisposition: FormDataContentDispositionSchema,
      simple: v.boolean(),
      parameterizedHeaders: v.pipe(
        v.partial(v.looseObject({ empty: v.boolean() })),
        v.check((input) =>
          Object.entries(input).every(
            ([key, value]) =>
              ['empty'].includes(key) ||
              v.safeParse(v.array(ParameterizedHeaderSchema), value).success,
          ),
        ),
      ),
    }),
  ),
  v.description(
    'A single file which will be added/updated or a ZIP archive containing files that will be added/updated. The name of the ZIP archive does not matter but the names of the files contained within do.',
  ),
  v.metadata({ examples: ['file=@2018-report.pdf'] }),
)

export type FormDataBodyPart = v.InferOutput<typeof FormDataBodyPartSchema>

type ZoneRulesType = {
  transitions?: v.InferOutput<typeof ZoneOffsetTransitionSchema>[] | undefined
}

export const ZoneRulesSchema: v.GenericSchema<ZoneRulesType> = v.partial(
  v.object({ transitions: v.array(v.lazy(() => ZoneOffsetTransitionSchema)) }),
)

export type ZoneRules = v.InferOutput<typeof ZoneRulesSchema>

type ZoneOffsetTransitionType = {
  offsetBefore?: v.InferOutput<typeof ZoneOffsetSchema> | undefined
  offsetAfter?: v.InferOutput<typeof ZoneOffsetSchema> | undefined
  dateTimeAfter?: string | undefined
  dateTimeBefore?: string | undefined
}

export const ZoneOffsetTransitionSchema: v.GenericSchema<ZoneOffsetTransitionType> = v.partial(
  v.object({
    offsetBefore: v.lazy(() => ZoneOffsetSchema),
    offsetAfter: v.lazy(() => ZoneOffsetSchema),
    dateTimeAfter: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    dateTimeBefore: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type ZoneOffsetTransition = v.InferOutput<typeof ZoneOffsetTransitionSchema>

type ZoneOffsetType = {
  id?: string | undefined
  rules?: v.InferOutput<typeof ZoneRulesSchema> | undefined
}

export const ZoneOffsetSchema: v.GenericSchema<ZoneOffsetType> = v.partial(
  v.object({ id: v.string(), rules: v.lazy(() => ZoneRulesSchema) }),
)

export type ZoneOffset = v.InferOutput<typeof ZoneOffsetSchema>

export const ZoneIdSchema = v.partial(v.object({ rules: ZoneRulesSchema }))

export type ZoneId = v.InferOutput<typeof ZoneIdSchema>

export const putNestedTestHandler = defineHandler({
  json: v.partial(
    v.object({
      foo: v.string(),
      arr: v.array(
        v.array(v.array(v.array(v.array(v.array(v.array(v.array(v.array(v.string())))))))),
      ),
      obj: v.partial(
        v.object({
          ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff:
            v.partial(
              v.object({
                fooa: v.partial(v.object({ 'foob:': v.partial(v.object({ fooc: v.string() })) })),
              }),
            ),
        }),
      ),
    }),
  ),
})

export const putCircularHandler = defineHandler({
  header: v.object({ authorization: v.string() }),
  form: v.partial(
    v.object({
      file: v.pipe(
        v.partial(
          v.object({
            contentDisposition: v.partial(
              v.object({
                type: v.string(),
                parameters: v.record(v.string(), v.string()),
                fileName: v.string(),
                creationDate: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                modificationDate: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                readDate: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                size: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
              }),
            ),
            entity: v.object({}),
            headers: v.pipe(
              v.partial(
                v.looseObject({
                  empty: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                }),
              ),
              v.check((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['empty'].includes(key) ||
                    v.safeParse(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.string()),
                      ),
                      value,
                    ).success,
                ),
              ),
            ),
            mediaType: v.partial(
              v.object({
                type: v.string(),
                subtype: v.string(),
                parameters: v.record(v.string(), v.string()),
                wildcardType: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                wildcardSubtype: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
              }),
            ),
            messageBodyWorkers: MessageBodyWorkersSchema,
            parent: v.partial(
              v.object({
                contentDisposition: v.partial(
                  v.object({
                    type: v.string(),
                    parameters: v.record(v.string(), v.string()),
                    fileName: v.string(),
                    creationDate: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    modificationDate: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    readDate: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    size: v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                  }),
                ),
                entity: v.object({}),
                headers: v.pipe(
                  v.partial(
                    v.looseObject({
                      empty: v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                    }),
                  ),
                  v.check((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['empty'].includes(key) ||
                        v.safeParse(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.string()),
                          ),
                          value,
                        ).success,
                    ),
                  ),
                ),
                mediaType: v.partial(
                  v.object({
                    type: v.string(),
                    subtype: v.string(),
                    parameters: v.record(v.string(), v.string()),
                    wildcardType: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                    wildcardSubtype: v.pipe(
                      v.string(),
                      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                    ),
                  }),
                ),
                messageBodyWorkers: MessageBodyWorkersSchema,
                parent: MultiPartSchema,
                providers: v.object({}),
                bodyParts: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.partial(
                      v.object({
                        contentDisposition: v.partial(
                          v.object({
                            type: v.string(),
                            parameters: v.record(v.string(), v.string()),
                            fileName: v.string(),
                            creationDate: v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            modificationDate: v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            readDate: v.pipe(
                              v.string(),
                              v.regex(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                            size: v.pipe(
                              v.string(),
                              v.regex(/^-?\d+$/),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                          }),
                        ),
                        entity: v.object({}),
                        headers: v.pipe(
                          v.partial(
                            v.looseObject({
                              empty: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            }),
                          ),
                          v.check((input) =>
                            Object.entries(input).every(
                              ([key, value]) =>
                                ['empty'].includes(key) ||
                                v.safeParse(
                                  v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(v.string()),
                                  ),
                                  value,
                                ).success,
                            ),
                          ),
                        ),
                        mediaType: v.partial(
                          v.object({
                            type: v.string(),
                            subtype: v.string(),
                            parameters: v.record(v.string(), v.string()),
                            wildcardType: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                            wildcardSubtype: v.pipe(
                              v.string(),
                              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                            ),
                          }),
                        ),
                        messageBodyWorkers: MessageBodyWorkersSchema,
                        parent: MultiPartSchema,
                        providers: v.object({}),
                        parameterizedHeaders: v.pipe(
                          v.partial(
                            v.looseObject({
                              empty: v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                            }),
                          ),
                          v.check((input) =>
                            Object.entries(input).every(
                              ([key, value]) =>
                                ['empty'].includes(key) ||
                                v.safeParse(
                                  v.pipe(
                                    v.unknown(),
                                    v.transform((input) =>
                                      input === undefined || Array.isArray(input) ? input : [input],
                                    ),
                                    v.array(ParameterizedHeaderSchema),
                                  ),
                                  value,
                                ).success,
                            ),
                          ),
                        ),
                      }),
                    ),
                  ),
                ),
                parameterizedHeaders: v.pipe(
                  v.partial(
                    v.looseObject({
                      empty: v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                    }),
                  ),
                  v.check((input) =>
                    Object.entries(input).every(
                      ([key, value]) =>
                        ['empty'].includes(key) ||
                        v.safeParse(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(ParameterizedHeaderSchema),
                          ),
                          value,
                        ).success,
                    ),
                  ),
                ),
              }),
            ),
            providers: v.object({}),
            name: v.string(),
            value: v.string(),
            formDataContentDisposition: v.partial(
              v.object({
                type: v.string(),
                parameters: v.record(v.string(), v.string()),
                fileName: v.string(),
                creationDate: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                modificationDate: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                readDate: v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                size: v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                name: v.string(),
              }),
            ),
            simple: v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            parameterizedHeaders: v.pipe(
              v.partial(
                v.looseObject({
                  empty: v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                }),
              ),
              v.check((input) =>
                Object.entries(input).every(
                  ([key, value]) =>
                    ['empty'].includes(key) ||
                    v.safeParse(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(ParameterizedHeaderSchema),
                      ),
                      value,
                    ).success,
                ),
              ),
            ),
          }),
        ),
        v.description(
          'A single file which will be added/updated or a ZIP archive containing files that will be added/updated. The name of the ZIP archive does not matter but the names of the files contained within do.',
        ),
        v.metadata({ examples: ['file=@2018-report.pdf'] }),
      ),
      typename: v.string(),
    }),
  ),
})

export const postNotQuiteCircularHandler = defineHandler({
  json: v.partial(v.object({ rules: ZoneRulesSchema })),
})
