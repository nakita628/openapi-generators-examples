import { type, scope } from 'arktype'

export const StringEnumSchema = type("'available' | 'pending' | 'sold'")

export type StringEnum = typeof StringEnumSchema.infer

export const CircularSchema = scope({
  CircularSchema: { 'string?': 'string', 'children?': 'CircularSchema[]' },
}).export().CircularSchema

export type Circular = typeof CircularSchema.infer
