import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ResponseItemSchema = Schema.Struct({
  data: Schema.Struct({}),
  message: Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] }),
  result: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
})

export type ResponseItem = Schema.Schema.Type<typeof ResponseItemSchema>

export const getBalanceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })),
})

export const getBinHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ bin: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ api_key: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(ResponseItemSchema)),
})
