import * as v from 'valibot'

export const FlatObjectSchema = v.pipe(
  v.partial(v.object({ string: v.string(), boolean: v.boolean(), number: v.number() })),
  v.metadata({ ref: 'FlatObject' }),
)

export type FlatObject = v.InferOutput<typeof FlatObjectSchema>

export const ArrayOfPrimitivesSchema = v.pipe(
  v.array(v.string()),
  v.metadata({ ref: 'ArrayOfPrimitives' }),
)

export type ArrayOfPrimitives = v.InferOutput<typeof ArrayOfPrimitivesSchema>

export const ArrayOfFlatObjectsSchema = v.pipe(
  v.array(FlatObjectSchema),
  v.metadata({ ref: 'ArrayOfFlatObjects' }),
)

export type ArrayOfFlatObjects = v.InferOutput<typeof ArrayOfFlatObjectsSchema>

export const ObjectOfObjectsAndArraysSchema = v.pipe(
  v.partial(
    v.object({
      singleObject: v.pipe(FlatObjectSchema, v.description('Simple flat object')),
      arrayOfPrimitives: v.pipe(ArrayOfPrimitivesSchema, v.description('Array of primitives')),
      arrayOfObjects: v.pipe(ArrayOfFlatObjectsSchema, v.description('Array of objects')),
      primitive: v.string(),
    }),
  ),
  v.metadata({ ref: 'ObjectOfObjectsAndArrays' }),
)

export type ObjectOfObjectsAndArrays = v.InferOutput<typeof ObjectOfObjectsAndArraysSchema>

export const ArrayOfObjectsOfObjectsAndArraysSchema = v.pipe(
  v.array(ObjectOfObjectsAndArraysSchema),
  v.metadata({ ref: 'ArrayOfObjectsOfObjectsAndArrays' }),
)

export type ArrayOfObjectsOfObjectsAndArrays = v.InferOutput<
  typeof ArrayOfObjectsOfObjectsAndArraysSchema
>

export const ObjectWithArraySchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Array: v.array(
          v.partial(
            v.object({
              inputs: v.array(
                v.partial(v.object({ 'input 1': v.string(), 'input 2': v.string() })),
              ),
              nums: v.array(v.union([v.literal(0), v.literal(1), v.literal(2), v.literal(3)])),
            }),
          ),
        ),
      }),
    ),
    v.description('Metadata for defining additional objects related to your API'),
  ),
  v.metadata({ ref: 'ObjectWithArray' }),
)

export type ObjectWithArray = v.InferOutput<typeof ObjectWithArraySchema>

export const ObjectOfAdditionalPropertiesObjectPolymorphismSchema = v.pipe(
  v.record(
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
  ),
  v.metadata({ ref: 'ObjectOfAdditionalPropertiesObjectPolymorphism' }),
)

export type ObjectOfAdditionalPropertiesObjectPolymorphism = v.InferOutput<
  typeof ObjectOfAdditionalPropertiesObjectPolymorphismSchema
>

export const ObjectOfEverythingSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ObjectOfEverything' }),
)

export type ObjectOfEverything = v.InferOutput<typeof ObjectOfEverythingSchema>

export const MultischemaOfEverythingSchema = v.pipe(
  v.union([
    v.union([
      ArrayOfObjectsOfObjectsAndArraysSchema,
      v.partial(v.object({ objEverything: ObjectOfEverythingSchema, flatObj: FlatObjectSchema })),
    ]),
    ArrayOfPrimitivesSchema,
    ArrayOfFlatObjectsSchema,
    FlatObjectSchema,
    ObjectOfEverythingSchema,
  ]),
  v.metadata({ ref: 'MultischemaOfEverything' }),
)

export type MultischemaOfEverything = v.InferOutput<typeof MultischemaOfEverythingSchema>
