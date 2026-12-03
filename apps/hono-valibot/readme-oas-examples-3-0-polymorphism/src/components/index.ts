import * as v from 'valibot'

export const PetSchema = v.object({ pet_type: v.string() })

export type Pet = v.InferOutput<typeof PetSchema>

export const DogSchema = v.intersect([
  PetSchema,
  v.partial(
    v.object({ bark: v.boolean(), breed: v.picklist(['Dingo', 'Husky', 'Retriever', 'Shepherd']) }),
  ),
])

export type Dog = v.InferOutput<typeof DogSchema>

export const CatSchema = v.intersect([
  PetSchema,
  v.partial(v.object({ hunts: v.boolean(), age: v.pipe(v.number(), v.integer()) })),
])

export type Cat = v.InferOutput<typeof CatSchema>

export const Object1Schema = v.partial(v.object({ a: v.string(), b: v.string() }))

export type Object1 = v.InferOutput<typeof Object1Schema>

export const Object2Schema = v.partial(v.object({ c: v.string(), d: v.string() }))

export type Object2 = v.InferOutput<typeof Object2Schema>

export const String1Schema = v.string()

export type String1 = v.InferOutput<typeof String1Schema>

export const String2Schema = v.string()

export type String2 = v.InferOutput<typeof String2Schema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: v.partial(v.strictObject({ config: v.union([String1Schema, String2Schema]) })),
    },
  },
}
