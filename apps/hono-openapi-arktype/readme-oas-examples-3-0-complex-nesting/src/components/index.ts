import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const FlatObjectSchema = type({
  'string?': 'string',
  'boolean?': 'boolean',
  'number?': 'number',
}).configure({ ref: 'FlatObject' })

export type FlatObject = typeof FlatObjectSchema.infer

export const ArrayOfPrimitivesSchema = type('string[]').configure({ ref: 'ArrayOfPrimitives' })

export type ArrayOfPrimitives = typeof ArrayOfPrimitivesSchema.infer

export const ArrayOfFlatObjectsSchema = type(FlatObjectSchema)
  .array()
  .configure({ ref: 'ArrayOfFlatObjects' })

export type ArrayOfFlatObjects = typeof ArrayOfFlatObjectsSchema.infer

export const ObjectOfObjectsAndArraysSchema = type({
  'singleObject?': FlatObjectSchema.describe('Simple flat object'),
  'arrayOfPrimitives?': ArrayOfPrimitivesSchema.describe('Array of primitives'),
  'arrayOfObjects?': ArrayOfFlatObjectsSchema.describe('Array of objects'),
  'primitive?': 'string',
}).configure({ ref: 'ObjectOfObjectsAndArrays' })

export type ObjectOfObjectsAndArrays = typeof ObjectOfObjectsAndArraysSchema.infer

export const ArrayOfObjectsOfObjectsAndArraysSchema = type(ObjectOfObjectsAndArraysSchema)
  .array()
  .configure({ ref: 'ArrayOfObjectsOfObjectsAndArrays' })

export type ArrayOfObjectsOfObjectsAndArrays = typeof ArrayOfObjectsOfObjectsAndArraysSchema.infer

export const ObjectWithArraySchema = type({
  'Array?': type(
    type({
      'inputs?': type(type({ 'input 1?': 'string', 'input 2?': 'string' })).array(),
      'nums?': type('0 | 1 | 2 | 3').array(),
    }),
  ).array(),
})
  .describe('Metadata for defining additional objects related to your API')
  .configure({ ref: 'ObjectWithArray' })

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
}).configure({ ref: 'ObjectOfAdditionalPropertiesObjectPolymorphism' })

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
}).configure({ ref: 'ObjectOfEverything' })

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
)
  .or(ObjectOfEverythingSchema)
  .configure({ ref: 'MultischemaOfEverything' })

export type MultischemaOfEverything = typeof MultischemaOfEverythingSchema.infer
