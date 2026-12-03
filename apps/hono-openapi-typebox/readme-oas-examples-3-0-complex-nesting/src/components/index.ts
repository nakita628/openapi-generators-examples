import { Type, type Static } from 'typebox'

export const FlatObjectSchema = Type.Object(
  {
    string: Type.Optional(Type.String()),
    boolean: Type.Optional(Type.Boolean()),
    number: Type.Optional(Type.Number()),
  },
  { ref: 'FlatObject' },
)

export type FlatObject = Static<typeof FlatObjectSchema>

export const ArrayOfPrimitivesSchema = Type.Array(Type.String(), { ref: 'ArrayOfPrimitives' })

export type ArrayOfPrimitives = Static<typeof ArrayOfPrimitivesSchema>

export const ArrayOfFlatObjectsSchema = Type.Array(FlatObjectSchema, { ref: 'ArrayOfFlatObjects' })

export type ArrayOfFlatObjects = Static<typeof ArrayOfFlatObjectsSchema>

export const ObjectOfObjectsAndArraysSchema = Type.Object(
  {
    singleObject: Type.Optional(FlatObjectSchema),
    arrayOfPrimitives: Type.Optional(ArrayOfPrimitivesSchema),
    arrayOfObjects: Type.Optional(ArrayOfFlatObjectsSchema),
    primitive: Type.Optional(Type.String()),
  },
  { ref: 'ObjectOfObjectsAndArrays' },
)

export type ObjectOfObjectsAndArrays = Static<typeof ObjectOfObjectsAndArraysSchema>

export const ArrayOfObjectsOfObjectsAndArraysSchema = Type.Array(ObjectOfObjectsAndArraysSchema, {
  ref: 'ArrayOfObjectsOfObjectsAndArrays',
})

export type ArrayOfObjectsOfObjectsAndArrays = Static<typeof ArrayOfObjectsOfObjectsAndArraysSchema>

export const ObjectWithArraySchema = Type.Object(
  {
    Array: Type.Optional(
      Type.Array(
        Type.Object({
          inputs: Type.Optional(
            Type.Array(
              Type.Object({
                'input 1': Type.Optional(Type.String()),
                'input 2': Type.Optional(Type.String()),
              }),
            ),
          ),
          nums: Type.Optional(
            Type.Array(
              Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2), Type.Literal(3)]),
            ),
          ),
        }),
      ),
    ),
  },
  {
    ref: 'ObjectWithArray',
    description: 'Metadata for defining additional objects related to your API',
  },
)

export type ObjectWithArray = Static<typeof ObjectWithArraySchema>

export const ObjectOfAdditionalPropertiesObjectPolymorphismSchema = Type.Record(
  Type.String(),
  Type.Object({
    primitive: Type.Optional(Type.String()),
    boolean: Type.Optional(Type.Boolean()),
    metadata: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Object({}),
          FlatObjectSchema,
          FlatObjectSchema,
          FlatObjectSchema,
          ObjectWithArraySchema,
        ]),
        Type.Null(),
      ]),
    ),
  }),
  { ref: 'ObjectOfAdditionalPropertiesObjectPolymorphism' },
)

export type ObjectOfAdditionalPropertiesObjectPolymorphism = Static<
  typeof ObjectOfAdditionalPropertiesObjectPolymorphismSchema
>

export const ObjectOfEverythingSchema = Type.Object(
  {
    objectOfObjectsAndArrays: Type.Optional(ObjectOfObjectsAndArraysSchema),
    arrayOfObjectsOfObjectsAndArrays: Type.Optional(ArrayOfObjectsOfObjectsAndArraysSchema),
    objectOfAdditionalProperties: Type.Optional(
      ObjectOfAdditionalPropertiesObjectPolymorphismSchema,
    ),
    string: Type.Optional(Type.String()),
  },
  { ref: 'ObjectOfEverything' },
)

export type ObjectOfEverything = Static<typeof ObjectOfEverythingSchema>

export const MultischemaOfEverythingSchema = Type.Union(
  [
    Type.Union([
      ArrayOfObjectsOfObjectsAndArraysSchema,
      Type.Object({
        objEverything: Type.Optional(ObjectOfEverythingSchema),
        flatObj: Type.Optional(FlatObjectSchema),
      }),
    ]),
    ArrayOfPrimitivesSchema,
    ArrayOfFlatObjectsSchema,
    FlatObjectSchema,
    ObjectOfEverythingSchema,
  ],
  { ref: 'MultischemaOfEverything' },
)

export type MultischemaOfEverything = Static<typeof MultischemaOfEverythingSchema>
