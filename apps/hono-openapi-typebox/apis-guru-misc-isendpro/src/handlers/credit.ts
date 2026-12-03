import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CreditResponseSchema, ErreurSchema } from '../components'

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

export const creditHandler = new Hono().get(
  '/credit',
  describeRoute({
    description: 'Retourne le credit existant associe au compte.\n',
    operationId: 'getCredit',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: { response: { value: { etat: { credit: '10.0' } } } },
            schema: resolver(toStandardSchemaV1(CreditResponseSchema)),
          },
        },
        description: 'Successful response',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErreurSchema)) } },
        description: 'Erreur',
      },
    },
    summary: 'Interrogation credit',
    tags: ['credit'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        keyid: Type.String(),
        credit: Type.Union([Type.Literal('1'), Type.Literal('2')]),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
