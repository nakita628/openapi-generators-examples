import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const FlatObjectSchema = Schema.Struct({
  string: Schema.optionalKey(Schema.String),
  boolean: Schema.optionalKey(Schema.Boolean),
  number: Schema.optionalKey(Schema.Number),
})

export type FlatObject = Schema.Schema.Type<typeof FlatObjectSchema>

export const ArrayOfPrimitivesSchema = Schema.Array(Schema.String)

export type ArrayOfPrimitives = Schema.Schema.Type<typeof ArrayOfPrimitivesSchema>

export const ArrayOfFlatObjectsSchema = Schema.Array(FlatObjectSchema)

export type ArrayOfFlatObjects = Schema.Schema.Type<typeof ArrayOfFlatObjectsSchema>

export const ObjectOfObjectsAndArraysSchema = Schema.Struct({
  singleObject: Schema.optionalKey(
    FlatObjectSchema.annotate({ description: 'Simple flat object' }),
  ),
  arrayOfPrimitives: Schema.optionalKey(
    ArrayOfPrimitivesSchema.annotate({ description: 'Array of primitives' }),
  ),
  arrayOfObjects: Schema.optionalKey(
    ArrayOfFlatObjectsSchema.annotate({ description: 'Array of objects' }),
  ),
  primitive: Schema.optionalKey(Schema.String),
})

export type ObjectOfObjectsAndArrays = Schema.Schema.Type<typeof ObjectOfObjectsAndArraysSchema>

export const ArrayOfObjectsOfObjectsAndArraysSchema = Schema.Array(ObjectOfObjectsAndArraysSchema)

export type ArrayOfObjectsOfObjectsAndArrays = Schema.Schema.Type<
  typeof ArrayOfObjectsOfObjectsAndArraysSchema
>

export const ObjectWithArraySchema = Schema.Struct({
  Array: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        inputs: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              'input 1': Schema.optionalKey(Schema.String),
              'input 2': Schema.optionalKey(Schema.String),
            }),
          ),
        ),
        nums: Schema.optionalKey(Schema.Array(Schema.Literals([0, 1, 2, 3]))),
      }),
    ),
  ),
}).annotate({ description: 'Metadata for defining additional objects related to your API' })

export type ObjectWithArray = Schema.Schema.Type<typeof ObjectWithArraySchema>

export const ObjectOfAdditionalPropertiesObjectPolymorphismSchema = Schema.Record(
  Schema.String,
  Schema.Struct({
    primitive: Schema.optionalKey(Schema.String),
    boolean: Schema.optionalKey(Schema.Boolean),
    metadata: Schema.optionalKey(
      Schema.NullOr(
        Schema.Union([
          Schema.Struct({}),
          FlatObjectSchema,
          FlatObjectSchema,
          FlatObjectSchema,
          ObjectWithArraySchema,
        ]),
      ),
    ),
  }),
)

export type ObjectOfAdditionalPropertiesObjectPolymorphism = Schema.Schema.Type<
  typeof ObjectOfAdditionalPropertiesObjectPolymorphismSchema
>

export const ObjectOfEverythingSchema = Schema.Struct({
  objectOfObjectsAndArrays: Schema.optionalKey(
    ObjectOfObjectsAndArraysSchema.annotate({
      description: 'Object containing objects and arrays',
    }),
  ),
  arrayOfObjectsOfObjectsAndArrays: Schema.optionalKey(
    ArrayOfObjectsOfObjectsAndArraysSchema.annotate({
      description: 'Array of objects (containing objects and arrays)',
    }),
  ),
  objectOfAdditionalProperties: Schema.optionalKey(
    ObjectOfAdditionalPropertiesObjectPolymorphismSchema.annotate({
      description:
        "Object containing an `additionalProperties` declaration that's comprised of a polymorphic `oneOf`.",
    }),
  ),
  string: Schema.optionalKey(Schema.String),
})

export type ObjectOfEverything = Schema.Schema.Type<typeof ObjectOfEverythingSchema>

export const MultischemaOfEverythingSchema = Schema.Union([
  Schema.Union([
    ArrayOfObjectsOfObjectsAndArraysSchema,
    Schema.Struct({
      objEverything: Schema.optionalKey(ObjectOfEverythingSchema),
      flatObj: Schema.optionalKey(FlatObjectSchema),
    }),
  ]),
  ArrayOfPrimitivesSchema,
  ArrayOfFlatObjectsSchema,
  FlatObjectSchema,
  ObjectOfEverythingSchema,
])

export type MultischemaOfEverything = Schema.Schema.Type<typeof MultischemaOfEverythingSchema>

export const putAnythingTopLevelArrayHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.Array(ObjectOfEverythingSchema)),
  response: Schema.toStandardSchemaV1(Schema.Array(ObjectOfEverythingSchema)),
})

export const postAnythingTopLevelArrayHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ArrayOfFlatObjectsSchema),
  response: Schema.toStandardSchemaV1(ArrayOfFlatObjectsSchema),
})

export const postAnythingTopLevelObjectSimpleHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      nestedObject_1: Schema.optionalKey(FlatObjectSchema),
      nestedObject_2: Schema.optionalKey(FlatObjectSchema),
      nestedObject_3: Schema.optionalKey(FlatObjectSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ nestedObject: Schema.optionalKey(FlatObjectSchema) }),
  ),
})

export const postTopLevelObjectOfEverythingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ObjectOfEverythingSchema),
  response: Schema.toStandardSchemaV1(ObjectOfEverythingSchema),
})

export const postMultischemaOfEverythingHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MultischemaOfEverythingSchema),
  response: Schema.toStandardSchemaV1(MultischemaOfEverythingSchema),
})
