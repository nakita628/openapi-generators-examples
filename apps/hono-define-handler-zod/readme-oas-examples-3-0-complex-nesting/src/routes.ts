import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FlatObjectSchema = z.object({
  string: z.string().exactOptional(),
  boolean: z.boolean().exactOptional(),
  number: z.number().exactOptional(),
})

export type FlatObject = z.infer<typeof FlatObjectSchema>

export const ArrayOfPrimitivesSchema = z.array(z.string())

export type ArrayOfPrimitives = z.infer<typeof ArrayOfPrimitivesSchema>

export const ArrayOfFlatObjectsSchema = z.array(FlatObjectSchema)

export type ArrayOfFlatObjects = z.infer<typeof ArrayOfFlatObjectsSchema>

export const ObjectOfObjectsAndArraysSchema = z.object({
  singleObject: FlatObjectSchema.meta({ description: 'Simple flat object' }).exactOptional(),
  arrayOfPrimitives: ArrayOfPrimitivesSchema.meta({
    description: 'Array of primitives',
  }).exactOptional(),
  arrayOfObjects: ArrayOfFlatObjectsSchema.meta({
    description: 'Array of objects',
  }).exactOptional(),
  primitive: z.string().exactOptional(),
})

export type ObjectOfObjectsAndArrays = z.infer<typeof ObjectOfObjectsAndArraysSchema>

export const ArrayOfObjectsOfObjectsAndArraysSchema = z.array(ObjectOfObjectsAndArraysSchema)

export type ArrayOfObjectsOfObjectsAndArrays = z.infer<
  typeof ArrayOfObjectsOfObjectsAndArraysSchema
>

export const ObjectWithArraySchema = z
  .object({
    Array: z
      .array(
        z.object({
          inputs: z
            .array(
              z.object({
                'input 1': z.string().exactOptional(),
                'input 2': z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          nums: z
            .array(z.union([z.literal(0), z.literal(1), z.literal(2), z.literal(3)]))
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Metadata for defining additional objects related to your API' })

export type ObjectWithArray = z.infer<typeof ObjectWithArraySchema>

export const ObjectOfAdditionalPropertiesObjectPolymorphismSchema = z.record(
  z.string(),
  z.object({
    primitive: z.string().exactOptional(),
    boolean: z.boolean().exactOptional(),
    metadata: z
      .xor([
        z.object({}),
        FlatObjectSchema,
        FlatObjectSchema,
        FlatObjectSchema,
        ObjectWithArraySchema,
      ])
      .nullable()
      .exactOptional(),
  }),
)

export type ObjectOfAdditionalPropertiesObjectPolymorphism = z.infer<
  typeof ObjectOfAdditionalPropertiesObjectPolymorphismSchema
>

export const ObjectOfEverythingSchema = z.object({
  objectOfObjectsAndArrays: ObjectOfObjectsAndArraysSchema.meta({
    description: 'Object containing objects and arrays',
  }).exactOptional(),
  arrayOfObjectsOfObjectsAndArrays: ArrayOfObjectsOfObjectsAndArraysSchema.meta({
    description: 'Array of objects (containing objects and arrays)',
  }).exactOptional(),
  objectOfAdditionalProperties: ObjectOfAdditionalPropertiesObjectPolymorphismSchema.meta({
    description:
      "Object containing an `additionalProperties` declaration that's comprised of a polymorphic `oneOf`.",
  }).exactOptional(),
  string: z.string().exactOptional(),
})

export type ObjectOfEverything = z.infer<typeof ObjectOfEverythingSchema>

export const MultischemaOfEverythingSchema = z.xor([
  z.xor([
    ArrayOfObjectsOfObjectsAndArraysSchema,
    z.object({
      objEverything: ObjectOfEverythingSchema.exactOptional(),
      flatObj: FlatObjectSchema.exactOptional(),
    }),
  ]),
  ArrayOfPrimitivesSchema,
  ArrayOfFlatObjectsSchema,
  FlatObjectSchema,
  ObjectOfEverythingSchema,
])

export type MultischemaOfEverything = z.infer<typeof MultischemaOfEverythingSchema>

export const putAnythingTopLevelArrayHandler = defineHandler({
  json: z.array(ObjectOfEverythingSchema),
  response: z.array(ObjectOfEverythingSchema),
})

export const postAnythingTopLevelArrayHandler = defineHandler({
  json: ArrayOfFlatObjectsSchema,
  response: ArrayOfFlatObjectsSchema,
})

export const postAnythingTopLevelObjectSimpleHandler = defineHandler({
  json: z.object({
    nestedObject_1: FlatObjectSchema.exactOptional(),
    nestedObject_2: FlatObjectSchema.exactOptional(),
    nestedObject_3: FlatObjectSchema.exactOptional(),
  }),
  response: z.object({ nestedObject: FlatObjectSchema.exactOptional() }),
})

export const postTopLevelObjectOfEverythingHandler = defineHandler({
  json: ObjectOfEverythingSchema,
  response: ObjectOfEverythingSchema,
})

export const postMultischemaOfEverythingHandler = defineHandler({
  json: MultischemaOfEverythingSchema,
  response: MultischemaOfEverythingSchema,
})
