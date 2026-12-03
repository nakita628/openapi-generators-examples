import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FlatObjectSchema = type({
  'string?': 'string',
  'boolean?': 'boolean',
  'number?': 'number',
})

export type FlatObject = typeof FlatObjectSchema.infer

export const ArrayOfPrimitivesSchema = type('string[]')

export type ArrayOfPrimitives = typeof ArrayOfPrimitivesSchema.infer

export const ArrayOfFlatObjectsSchema = type(FlatObjectSchema).array()

export type ArrayOfFlatObjects = typeof ArrayOfFlatObjectsSchema.infer

export const ObjectOfObjectsAndArraysSchema = type({
  'singleObject?': FlatObjectSchema.describe('Simple flat object'),
  'arrayOfPrimitives?': ArrayOfPrimitivesSchema.describe('Array of primitives'),
  'arrayOfObjects?': ArrayOfFlatObjectsSchema.describe('Array of objects'),
  'primitive?': 'string',
})

export type ObjectOfObjectsAndArrays = typeof ObjectOfObjectsAndArraysSchema.infer

export const ArrayOfObjectsOfObjectsAndArraysSchema = type(ObjectOfObjectsAndArraysSchema).array()

export type ArrayOfObjectsOfObjectsAndArrays = typeof ArrayOfObjectsOfObjectsAndArraysSchema.infer

export const ObjectWithArraySchema = type({
  'Array?': type(
    type({
      'inputs?': type(type({ 'input 1?': 'string', 'input 2?': 'string' })).array(),
      'nums?': type('0 | 1 | 2 | 3').array(),
    }),
  ).array(),
}).describe('Metadata for defining additional objects related to your API')

export type ObjectWithArray = typeof ObjectWithArraySchema.infer

export const ObjectOfAdditionalPropertiesObjectPolymorphismSchema = type({
  '[string]': type({
    'primitive?': 'string',
    'boolean?': 'boolean',
    'metadata?': type(
      type(
        type(type(type(type({})).or(FlatObjectSchema)).or(FlatObjectSchema)).or(FlatObjectSchema),
      ).or(ObjectWithArraySchema),
    ).or('null'),
  }),
})

export type ObjectOfAdditionalPropertiesObjectPolymorphism =
  typeof ObjectOfAdditionalPropertiesObjectPolymorphismSchema.infer

export const ObjectOfEverythingSchema = type({
  'objectOfObjectsAndArrays?': ObjectOfObjectsAndArraysSchema.describe(
    'Object containing objects and arrays',
  ),
  'arrayOfObjectsOfObjectsAndArrays?': ArrayOfObjectsOfObjectsAndArraysSchema.describe(
    'Array of objects (containing objects and arrays)',
  ),
  'objectOfAdditionalProperties?': ObjectOfAdditionalPropertiesObjectPolymorphismSchema.describe(
    "Object containing an `additionalProperties` declaration that's comprised of a polymorphic `oneOf`.",
  ),
  'string?': 'string',
})

export type ObjectOfEverything = typeof ObjectOfEverythingSchema.infer

export const MultischemaOfEverythingSchema = type(
  type(
    type(
      type(
        type(ArrayOfObjectsOfObjectsAndArraysSchema).or(
          type({ 'objEverything?': ObjectOfEverythingSchema, 'flatObj?': FlatObjectSchema }),
        ),
      ).or(ArrayOfPrimitivesSchema),
    ).or(ArrayOfFlatObjectsSchema),
  ).or(FlatObjectSchema),
).or(ObjectOfEverythingSchema)

export type MultischemaOfEverything = typeof MultischemaOfEverythingSchema.infer

export const putAnythingTopLevelArrayHandler = defineHandler({
  json: { '~standard': type(ObjectOfEverythingSchema).array()['~standard'] },
  response: { '~standard': type(ObjectOfEverythingSchema).array()['~standard'] },
})

export const postAnythingTopLevelArrayHandler = defineHandler({
  json: { '~standard': ArrayOfFlatObjectsSchema['~standard'] },
  response: { '~standard': ArrayOfFlatObjectsSchema['~standard'] },
})

export const postAnythingTopLevelObjectSimpleHandler = defineHandler({
  json: {
    '~standard': type({
      'nestedObject_1?': FlatObjectSchema,
      'nestedObject_2?': FlatObjectSchema,
      'nestedObject_3?': FlatObjectSchema,
    })['~standard'],
  },
  response: { '~standard': type({ 'nestedObject?': FlatObjectSchema })['~standard'] },
})

export const postTopLevelObjectOfEverythingHandler = defineHandler({
  json: { '~standard': ObjectOfEverythingSchema['~standard'] },
  response: { '~standard': ObjectOfEverythingSchema['~standard'] },
})

export const postMultischemaOfEverythingHandler = defineHandler({
  json: { '~standard': MultischemaOfEverythingSchema['~standard'] },
  response: { '~standard': MultischemaOfEverythingSchema['~standard'] },
})
