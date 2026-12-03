import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const multipleTypesMultipleExamplesHandler = new Hono().post(
  '/multiple-types-multiple-examples',
  describeRoute({
    summary: 'Multiple response types with multiple examples',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'text/plain': { examples: { response: { value: 'OK' } } },
          'application/json': {
            examples: {
              cat: {
                summary: 'An example of a cat',
                value: {
                  name: 'Fluffy',
                  petType: 'Cat',
                  color: 'White',
                  gender: 'male',
                  breed: 'Persian',
                },
              },
              dog: {
                summary: "An example of a dog with a cat's name",
                value: {
                  name: 'Puma',
                  petType: 'Dog',
                  color: 'Black',
                  gender: 'Female',
                  breed: 'Mixed',
                },
              },
            },
          },
        },
      },
      '400': {
        description: 'Validation failed',
        content: {
          'application/xml': {
            examples: {
              response: {
                value:
                  '<?xml version="1.0" encoding="UTF-8"?><note><to>Tove</to><from>Jani</from><heading>Reminder</heading><body>Don\'t forget me this weekend!</body></note>',
              },
            },
          },
        },
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object({
        'string (format: date)': Type.Optional(Type.String({ format: 'date' })),
        'string (format: date-time)': Type.Optional(Type.String({ format: 'date-time' })),
        'string (format: string)': Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
