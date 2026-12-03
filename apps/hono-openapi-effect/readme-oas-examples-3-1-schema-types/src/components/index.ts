import { Schema } from 'effect'

export const StringEnumSchema = Schema.Literals(['available', 'pending', 'sold']).annotate({
  identifier: 'string_enum',
})

export type StringEnum = Schema.Schema.Type<typeof StringEnumSchema>

type CircularType = { string?: string; children?: readonly CircularType[] }

export const CircularSchema: Schema.Codec<CircularType, unknown> = Schema.Struct({
  string: Schema.optionalKey(Schema.String),
  children: Schema.optionalKey(Schema.Array(Schema.suspend(() => CircularSchema))),
}).annotate({ identifier: 'Circular' })

export type Circular = Schema.Schema.Type<typeof CircularSchema>
