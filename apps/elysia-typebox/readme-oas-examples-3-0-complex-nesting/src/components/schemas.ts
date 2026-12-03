import { t } from 'elysia'

export const FlatObjectSchema = t.Object({
  string: t.Optional(t.String()),
  boolean: t.Optional(t.Boolean()),
  number: t.Optional(t.Number()),
})

export const ArrayOfPrimitivesSchema = t.Array(t.String())

export const ArrayOfFlatObjectsSchema = t.Array(FlatObjectSchema)

export const ObjectOfObjectsAndArraysSchema = t.Object({
  singleObject: t.Optional(FlatObjectSchema),
  arrayOfPrimitives: t.Optional(ArrayOfPrimitivesSchema),
  arrayOfObjects: t.Optional(ArrayOfFlatObjectsSchema),
  primitive: t.Optional(t.String()),
})

export const ArrayOfObjectsOfObjectsAndArraysSchema = t.Array(ObjectOfObjectsAndArraysSchema)

export const ObjectWithArraySchema = t.Object(
  {
    Array: t.Optional(
      t.Array(
        t.Object({
          inputs: t.Optional(
            t.Array(
              t.Object({ 'input 1': t.Optional(t.String()), 'input 2': t.Optional(t.String()) }),
            ),
          ),
          nums: t.Optional(t.Array(t.UnionEnum([0, 1, 2, 3], { default: undefined }))),
        }),
      ),
    ),
  },
  {
    title: 'Metadata Object',
    description: 'Metadata for defining additional objects related to your API',
  },
)

export const ObjectOfAdditionalPropertiesObjectPolymorphismSchema = t.Record(
  t.String(),
  t.Object({
    primitive: t.Optional(t.String()),
    boolean: t.Optional(t.Boolean()),
    metadata: t.Optional(
      t.Union([
        t.Union([
          t.Object({}, { title: ' ' }),
          FlatObjectSchema,
          FlatObjectSchema,
          FlatObjectSchema,
          ObjectWithArraySchema,
        ]),
        t.Null(),
      ]),
    ),
  }),
)

export const ObjectOfEverythingSchema = t.Object({
  objectOfObjectsAndArrays: t.Optional(ObjectOfObjectsAndArraysSchema),
  arrayOfObjectsOfObjectsAndArrays: t.Optional(ArrayOfObjectsOfObjectsAndArraysSchema),
  objectOfAdditionalProperties: t.Optional(ObjectOfAdditionalPropertiesObjectPolymorphismSchema),
  string: t.Optional(t.String()),
})

export const MultischemaOfEverythingSchema = t.Union([
  t.Union([
    ArrayOfObjectsOfObjectsAndArraysSchema,
    t.Object({
      objEverything: t.Optional(ObjectOfEverythingSchema),
      flatObj: t.Optional(FlatObjectSchema),
    }),
  ]),
  ArrayOfPrimitivesSchema,
  ArrayOfFlatObjectsSchema,
  FlatObjectSchema,
  ObjectOfEverythingSchema,
])
