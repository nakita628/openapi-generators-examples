import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const DateTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type DateTime = Schema.Schema.Type<typeof DateTimeSchema>

type OffsetType = { id?: string; rules?: Schema.Schema.Type<typeof RulesSchema> }

export const OffsetSchema: Schema.Codec<OffsetType, unknown> = Schema.Struct({
  id: Schema.optionalKey(Schema.String),
  rules: Schema.optionalKey(Schema.suspend(() => RulesSchema)),
})

export type Offset = Schema.Schema.Type<typeof OffsetSchema>

type RulesType = { transitions?: readonly Schema.Schema.Type<typeof OffsetTransitionSchema>[] }

export const RulesSchema: Schema.Codec<RulesType, unknown> = Schema.Struct({
  transitions: Schema.optionalKey(Schema.Array(Schema.suspend(() => OffsetTransitionSchema))),
})

export type Rules = Schema.Schema.Type<typeof RulesSchema>

type OffsetTransitionType = {
  dateTime?: string
  offsetAfter?: Schema.Schema.Type<typeof OffsetSchema>
  offsetBefore?: Schema.Schema.Type<typeof OffsetSchema>
}

export const OffsetTransitionSchema: Schema.Codec<OffsetTransitionType, unknown> = Schema.Struct({
  dateTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  offsetAfter: Schema.optionalKey(Schema.suspend(() => OffsetSchema)),
  offsetBefore: Schema.optionalKey(Schema.suspend(() => OffsetSchema)),
})

export type OffsetTransition = Schema.Schema.Type<typeof OffsetTransitionSchema>

type SalesLineType = { stock?: Schema.Schema.Type<typeof ProductStockSchema> }

export const SalesLineSchema: Schema.Codec<SalesLineType, unknown> = Schema.Struct({
  stock: Schema.optionalKey(Schema.suspend(() => ProductStockSchema)),
})

export type SalesLine = Schema.Schema.Type<typeof SalesLineSchema>

type ProductStockType = { test_param?: readonly Schema.Schema.Type<typeof SalesLineSchema>[] }

export const ProductStockSchema: Schema.Codec<ProductStockType, unknown> = Schema.Struct({
  test_param: Schema.optionalKey(Schema.Array(Schema.suspend(() => SalesLineSchema))),
})

export type ProductStock = Schema.Schema.Type<typeof ProductStockSchema>

export const getAnythingHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      dateTime: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      offsetAfter: Schema.optionalKey(OffsetSchema),
      offsetBefore: Schema.optionalKey(OffsetSchema),
    }),
  ),
})

export const putAnythingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      content: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                stock: Schema.optionalKey(
                  Schema.Struct({
                    test_param: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(SalesLineSchema)),
                      ),
                    ),
                  }),
                ),
              }),
            ),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([Schema.Array(SalesLineSchema), SalesLineSchema]),
  ),
})

export const postAnythingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Struct({ circular: Schema.optionalKey(OffsetSchema) })),
})
