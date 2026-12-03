import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StringEnumSchema = type("'available' | 'pending' | 'sold'").configure({
  ref: 'string_enum',
})

export type StringEnum = typeof StringEnumSchema.infer

export const CircularSchema = scope({
  CircularSchema: { 'string?': 'string', 'children?': 'CircularSchema[]' },
})
  .export()
  .CircularSchema.configure({ ref: 'Circular' })

export type Circular = typeof CircularSchema.infer
