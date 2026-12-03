import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const NodeSchema = scope({ NodeSchema: { 'children?': 'NodeSchema[]' } })
  .export()
  .NodeSchema.configure({ ref: 'Node' })

export type Node = typeof NodeSchema.infer

export const PetSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  name: 'string',
  'name2?': 'string',
  'name3?': 'string',
  'name4?': 'string',
  'name5?': 'string',
  'name6?': 'string',
  'name7?': 'string',
  'name8?': 'string',
  'name9?': 'string',
  'name10?': 'string',
  'name11?': 'string',
  'name12?': 'string',
  'name13?': 'string',
  'name14?': 'string',
  'name15?': 'string',
  'name16?': 'string',
  'name17?': 'string',
  'name18?': 'string',
  'name19?': 'string',
  photoUrls: 'string[]',
  'status?': type("'available' | 'pending' | 'sold'").describe('pet status in the store'),
}).configure({ ref: 'Pet' })

export type Pet = typeof PetSchema.infer

export const ObjectSchema = type({
  'primitive?': 'string',
  'read-only?': 'string',
  'write-only?': 'string',
  'object?': type({ 'primitive?': 'boolean' }),
  'array?': type(type({ 'primitive?': 'boolean' })).array(),
  'pets?': type(PetSchema).array(),
}).configure({ ref: 'Object' })

export type Object = typeof ObjectSchema.infer
