import { Type, type Static } from 'typebox'

export const PetSchema = Type.Object({ pet_type: Type.String() })

export type Pet = Static<typeof PetSchema>

export const DogSchema = Type.Intersect([
  PetSchema,
  Type.Object({
    bark: Type.Optional(Type.Boolean()),
    breed: Type.Optional(
      Type.Union([
        Type.Literal('Dingo'),
        Type.Literal('Husky'),
        Type.Literal('Retriever'),
        Type.Literal('Shepherd'),
      ]),
    ),
  }),
])

export type Dog = Static<typeof DogSchema>

export const CatSchema = Type.Intersect([
  PetSchema,
  Type.Object({ hunts: Type.Optional(Type.Boolean()), age: Type.Optional(Type.Integer()) }),
])

export type Cat = Static<typeof CatSchema>

export const Object1Schema = Type.Object({
  a: Type.Optional(Type.String()),
  b: Type.Optional(Type.String()),
})

export type Object1 = Static<typeof Object1Schema>

export const Object2Schema = Type.Object({
  c: Type.Optional(Type.String()),
  d: Type.Optional(Type.String()),
})

export type Object2 = Static<typeof Object2Schema>

export const String1Schema = Type.String()

export type String1 = Static<typeof String1Schema>

export const String2Schema = Type.String()

export type String2 = Static<typeof String2Schema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: Type.Object(
        { config: Type.Optional(Type.Union([String1Schema, String2Schema])) },
        { additionalProperties: false },
      ),
    },
  },
}
