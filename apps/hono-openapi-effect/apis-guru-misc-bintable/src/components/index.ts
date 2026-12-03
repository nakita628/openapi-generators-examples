import { Schema } from 'effect'

export const ResponseItemSchema = Schema.Struct({
  data: Schema.Struct({}),
  message: Schema.String.annotate({ jsonSchemaExamples: ['SUCCESS'] }),
  result: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
}).annotate({ identifier: 'ResponseItem' })

export type ResponseItem = Schema.Schema.Type<typeof ResponseItemSchema>
