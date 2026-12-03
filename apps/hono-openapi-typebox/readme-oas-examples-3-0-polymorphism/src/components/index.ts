import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const PetSchema = Type.Object({ pet_type: Type.String() }, { ref: 'Pet' })

export type Pet = Static<typeof PetSchema>

export const DogSchema = Type.Intersect(
  [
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
  ],
  { ref: 'Dog' },
)

export type Dog = Static<typeof DogSchema>

export const CatSchema = Type.Intersect(
  [
    PetSchema,
    Type.Object({ hunts: Type.Optional(Type.Boolean()), age: Type.Optional(Type.Integer()) }),
  ],
  { ref: 'Cat' },
)

export type Cat = Static<typeof CatSchema>

export const Object1Schema = Type.Object(
  { a: Type.Optional(Type.String()), b: Type.Optional(Type.String()) },
  { ref: 'object1' },
)

export type Object1 = Static<typeof Object1Schema>

export const Object2Schema = Type.Object(
  { c: Type.Optional(Type.String()), d: Type.Optional(Type.String()) },
  { ref: 'object2' },
)

export type Object2 = Static<typeof Object2Schema>

export const String1Schema = Type.String({ ref: 'string1' })

export type String1 = Static<typeof String1Schema>

export const String2Schema = Type.String({ ref: 'string2' })

export type String2 = Static<typeof String2Schema>

export const NestedOneOfRefRequestBody = {
  required: true,
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object(
            { config: Type.Optional(Type.Union([String1Schema, String2Schema])) },
            { additionalProperties: false },
          ),
        ),
      ),
    },
  },
}
