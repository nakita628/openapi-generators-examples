import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const PetSchema = v.pipe(v.object({ pet_type: v.string() }), v.metadata({ ref: 'Pet' }))

export type Pet = v.InferOutput<typeof PetSchema>

export const DogSchema = v.pipe(
  v.intersect([
    PetSchema,
    v.partial(
      v.object({
        bark: v.boolean(),
        breed: v.picklist(['Dingo', 'Husky', 'Retriever', 'Shepherd']),
      }),
    ),
  ]),
  v.metadata({ ref: 'Dog' }),
)

export type Dog = v.InferOutput<typeof DogSchema>

export const CatSchema = v.pipe(
  v.intersect([
    PetSchema,
    v.partial(v.object({ hunts: v.boolean(), age: v.pipe(v.number(), v.integer()) })),
  ]),
  v.metadata({ ref: 'Cat' }),
)

export type Cat = v.InferOutput<typeof CatSchema>

export const Object1Schema = v.pipe(
  v.partial(v.object({ a: v.string(), b: v.string() })),
  v.metadata({ ref: 'object1' }),
)

export type Object1 = v.InferOutput<typeof Object1Schema>

export const Object2Schema = v.pipe(
  v.partial(v.object({ c: v.string(), d: v.string() })),
  v.metadata({ ref: 'object2' }),
)

export type Object2 = v.InferOutput<typeof Object2Schema>

export const String1Schema = v.pipe(v.string(), v.metadata({ ref: 'string1' }))

export type String1 = v.InferOutput<typeof String1Schema>

export const String2Schema = v.pipe(v.string(), v.metadata({ ref: 'string2' }))

export type String2 = v.InferOutput<typeof String2Schema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        v.partial(v.strictObject({ config: v.union([String1Schema, String2Schema]) })),
      ),
    },
  },
}
