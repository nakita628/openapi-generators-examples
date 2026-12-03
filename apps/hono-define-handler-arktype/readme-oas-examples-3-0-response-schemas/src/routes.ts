import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const NodeSchema = scope({ NodeSchema: { 'children?': 'NodeSchema[]' } }).export().NodeSchema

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
})

export type Pet = typeof PetSchema.infer

export const ObjectSchema = type({
  'primitive?': 'string',
  'read-only?': 'string',
  'write-only?': 'string',
  'object?': type({ 'primitive?': 'boolean' }),
  'array?': type(type({ 'primitive?': 'boolean' })).array(),
  'pets?': type(PetSchema).array(),
})

export type Object = typeof ObjectSchema.infer

export const getAnythingArrayOfPrimitivesHandler = defineHandler({
  response: { '~standard': type('string[]')['~standard'] },
})

export const getAnythingObjectHandler = defineHandler({
  json: { '~standard': ObjectSchema['~standard'] },
  response: { '~standard': ObjectSchema['~standard'] },
})

export const getAnythingMarkdownHandler = defineHandler({
  response: { '~standard': ObjectSchema['~standard'] },
})

export const getAnythingArrayOfObjectsHandler = defineHandler({
  response: { '~standard': type(ObjectSchema).array()['~standard'] },
})

export const getAnythingPolymorphismHandler = defineHandler({
  response: { '~standard': type(type('string').or(PetSchema)).or('string')['~standard'] },
})

export const getAnythingRecursiveHandler = defineHandler({
  response: { '~standard': type(NodeSchema).array()['~standard'] },
})

export const getAnythingReturnsAsJsonButIsActuallyStringHandler = defineHandler({
  response: { '~standard': type('string.uuid')['~standard'] },
})

export const getMultipleResponsesObjectHandler = defineHandler({
  response: { '~standard': type({ 'hello?': 'string', 'there?': 'string' })['~standard'] },
})
