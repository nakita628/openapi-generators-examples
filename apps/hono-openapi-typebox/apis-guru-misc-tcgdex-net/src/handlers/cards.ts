import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CardSchema, CardResumeSchema } from '../components'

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

export const cardsHandler = new Hono()
  .get(
    '/cards',
    describeRoute({
      description: 'desc',
      operationId: 'cards',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(CardResumeSchema))),
            },
          },
          description: '',
        },
      },
      summary: 'fetch the list of cards',
      tags: ['cards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/cards/:cardId',
    describeRoute({
      description: 'Find a defined card thatusing its global id',
      operationId: 'findPetsByTags',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(CardSchema)) } },
          description: 'successful operation',
        },
        '404': { description: "The Card doesn't exist" },
      },
      summary: 'Finds Card by Global ID',
      tags: ['cards'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ cardId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
