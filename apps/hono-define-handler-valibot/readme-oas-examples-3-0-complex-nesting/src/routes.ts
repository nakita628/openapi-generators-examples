import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FlatObjectSchema = v.partial(
  v.object({ string: v.string(), boolean: v.boolean(), number: v.number() }),
)

export type FlatObject = v.InferOutput<typeof FlatObjectSchema>

export const ArrayOfPrimitivesSchema = v.array(v.string())

export type ArrayOfPrimitives = v.InferOutput<typeof ArrayOfPrimitivesSchema>

export const ArrayOfFlatObjectsSchema = v.array(FlatObjectSchema)

export type ArrayOfFlatObjects = v.InferOutput<typeof ArrayOfFlatObjectsSchema>

export const ObjectOfObjectsAndArraysSchema = v.partial(
  v.object({
    singleObject: v.pipe(FlatObjectSchema, v.description('Simple flat object')),
    arrayOfPrimitives: v.pipe(ArrayOfPrimitivesSchema, v.description('Array of primitives')),
    arrayOfObjects: v.pipe(ArrayOfFlatObjectsSchema, v.description('Array of objects')),
    primitive: v.string(),
  }),
)

export type ObjectOfObjectsAndArrays = v.InferOutput<typeof ObjectOfObjectsAndArraysSchema>

export const ArrayOfObjectsOfObjectsAndArraysSchema = v.array(ObjectOfObjectsAndArraysSchema)

export type ArrayOfObjectsOfObjectsAndArrays = v.InferOutput<
  typeof ArrayOfObjectsOfObjectsAndArraysSchema
>

export const ObjectWithArraySchema = v.pipe(
  v.partial(
    v.object({
      Array: v.array(
        v.partial(
          v.object({
            inputs: v.array(v.partial(v.object({ 'input 1': v.string(), 'input 2': v.string() }))),
            nums: v.array(v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)])),
          }),
        ),
      ),
    }),
  ),
  v.description('Metadata for defining additional objects related to your API'),
)

export type ObjectWithArray = v.InferOutput<typeof ObjectWithArraySchema>

export const ObjectOfAdditionalPropertiesObjectPolymorphismSchema = v.record(
  v.string(),
  v.partial(
    v.object({
      primitive: v.string(),
      boolean: v.boolean(),
      metadata: v.nullable(
        v.union([
          v.object({}),
          FlatObjectSchema,
          FlatObjectSchema,
          FlatObjectSchema,
          ObjectWithArraySchema,
        ]),
      ),
    }),
  ),
)

export type ObjectOfAdditionalPropertiesObjectPolymorphism = v.InferOutput<
  typeof ObjectOfAdditionalPropertiesObjectPolymorphismSchema
>

export const ObjectOfEverythingSchema = v.partial(
  v.object({
    objectOfObjectsAndArrays: v.pipe(
      ObjectOfObjectsAndArraysSchema,
      v.description('Object containing objects and arrays'),
    ),
    arrayOfObjectsOfObjectsAndArrays: v.pipe(
      ArrayOfObjectsOfObjectsAndArraysSchema,
      v.description('Array of objects (containing objects and arrays)'),
    ),
    objectOfAdditionalProperties: v.pipe(
      ObjectOfAdditionalPropertiesObjectPolymorphismSchema,
      v.description(
        "Object containing an `additionalProperties` declaration that's comprised of a polymorphic `oneOf`.",
      ),
    ),
    string: v.string(),
  }),
)

export type ObjectOfEverything = v.InferOutput<typeof ObjectOfEverythingSchema>

export const MultischemaOfEverythingSchema = v.union([
  v.union([
    ArrayOfObjectsOfObjectsAndArraysSchema,
    v.partial(v.object({ objEverything: ObjectOfEverythingSchema, flatObj: FlatObjectSchema })),
  ]),
  ArrayOfPrimitivesSchema,
  ArrayOfFlatObjectsSchema,
  FlatObjectSchema,
  ObjectOfEverythingSchema,
])

export type MultischemaOfEverything = v.InferOutput<typeof MultischemaOfEverythingSchema>

export const putAnythingTopLevelArrayHandler = defineHandler({
  json: v.array(ObjectOfEverythingSchema),
  response: v.array(ObjectOfEverythingSchema),
})

export const postAnythingTopLevelArrayHandler = defineHandler({
  json: ArrayOfFlatObjectsSchema,
  response: ArrayOfFlatObjectsSchema,
})

export const postAnythingTopLevelObjectSimpleHandler = defineHandler({
  json: v.partial(
    v.object({
      nestedObject_1: FlatObjectSchema,
      nestedObject_2: FlatObjectSchema,
      nestedObject_3: FlatObjectSchema,
    }),
  ),
  response: v.partial(v.object({ nestedObject: FlatObjectSchema })),
})

export const postTopLevelObjectOfEverythingHandler = defineHandler({
  json: ObjectOfEverythingSchema,
  response: ObjectOfEverythingSchema,
})

export const postMultischemaOfEverythingHandler = defineHandler({
  json: MultischemaOfEverythingSchema,
  response: MultischemaOfEverythingSchema,
})
