import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PetSchema = type({ pet_type: 'string' }).configure({ ref: 'Pet' })

export type Pet = typeof PetSchema.infer

export const DogSchema = type(PetSchema)
  .and(type({ 'bark?': 'boolean', 'breed?': "'Dingo' | 'Husky' | 'Retriever' | 'Shepherd'" }))
  .configure({ ref: 'Dog' })

export type Dog = typeof DogSchema.infer

export const CatSchema = type(PetSchema)
  .and(type({ 'hunts?': 'boolean', 'age?': 'number.integer' }))
  .configure({ ref: 'Cat' })

export type Cat = typeof CatSchema.infer

export const Object1Schema = type({ 'a?': 'string', 'b?': 'string' }).configure({ ref: 'object1' })

export type Object1 = typeof Object1Schema.infer

export const Object2Schema = type({ 'c?': 'string', 'd?': 'string' }).configure({ ref: 'object2' })

export type Object2 = typeof Object2Schema.infer

export const String1Schema = type('string').configure({ ref: 'string1' })

export type String1 = typeof String1Schema.infer

export const String2Schema = type('string').configure({ ref: 'string2' })

export type String2 = typeof String2Schema.infer

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(type({ 'config?': type(String1Schema).or(String2Schema), '+': 'reject' })),
    },
  },
}
