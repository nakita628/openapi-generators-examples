import * as z from 'zod'

export const PetSchema = z.object({ pet_type: z.string() })

export type Pet = z.infer<typeof PetSchema>

export const DogSchema = z.intersection(
  PetSchema,
  z.object({
    bark: z.boolean().exactOptional(),
    breed: z.enum(['Dingo', 'Husky', 'Retriever', 'Shepherd']).exactOptional(),
  }),
)

export type Dog = z.infer<typeof DogSchema>

export const CatSchema = z.intersection(
  PetSchema,
  z.object({ hunts: z.boolean().exactOptional(), age: z.int().exactOptional() }),
)

export type Cat = z.infer<typeof CatSchema>

export const Object1Schema = z.object({
  a: z.string().exactOptional(),
  b: z.string().exactOptional(),
})

export type Object1 = z.infer<typeof Object1Schema>

export const Object2Schema = z.object({
  c: z.string().exactOptional(),
  d: z.string().exactOptional(),
})

export type Object2 = z.infer<typeof Object2Schema>

export const String1Schema = z.string()

export type String1 = z.infer<typeof String1Schema>

export const String2Schema = z.string()

export type String2 = z.infer<typeof String2Schema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: z.strictObject({ config: z.xor([String1Schema, String2Schema]).exactOptional() }),
    },
  },
}
