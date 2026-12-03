import { Schema } from 'effect'

export const TopSchema = Schema.Struct({
  cat: Schema.optionalKey(
    Schema.Struct({ subcategories: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
  ),
}).annotate({ identifier: 'top' })

export type Top = Schema.Schema.Type<typeof TopSchema>
