import { type } from 'arktype'

export const PetSchema = type({ pet_type: 'string' })

export type Pet = typeof PetSchema.infer

export const DogSchema = type(PetSchema).and(
  type({ 'bark?': 'boolean', 'breed?': "'Dingo' | 'Husky' | 'Retriever' | 'Shepherd'" }),
)

export type Dog = typeof DogSchema.infer

export const CatSchema = type(PetSchema).and(
  type({ 'hunts?': 'boolean', 'age?': 'number.integer' }),
)

export type Cat = typeof CatSchema.infer

export const Object1Schema = type({ 'a?': 'string', 'b?': 'string' })

export type Object1 = typeof Object1Schema.infer

export const Object2Schema = type({ 'c?': 'string', 'd?': 'string' })

export type Object2 = typeof Object2Schema.infer

export const String1Schema = type('string')

export type String1 = typeof String1Schema.infer

export const String2Schema = type('string')

export type String2 = typeof String2Schema.infer

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: type({ 'config?': type(String1Schema).or(String2Schema), '+': 'reject' }),
    },
  },
}
