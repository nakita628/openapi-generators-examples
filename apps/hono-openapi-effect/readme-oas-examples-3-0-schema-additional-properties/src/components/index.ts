import { Schema } from 'effect'

export const RefSchema = Schema.Number.check(Schema.isInt()).annotate({ identifier: 'ref' })

export type Ref = Schema.Schema.Type<typeof RefSchema>

export const RefWithRefSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  text: Schema.optionalKey(Schema.String),
  array: Schema.optionalKey(Schema.Array(RefSchema)),
}).annotate({ identifier: 'ref-with-ref' })

export type RefWithRef = Schema.Schema.Type<typeof RefWithRefSchema>
