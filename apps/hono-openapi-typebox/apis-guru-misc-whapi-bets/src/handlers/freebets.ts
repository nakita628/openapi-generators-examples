import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FreeBetSchema } from '../components'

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

export const freebetsHandler = new Hono().get(
  '/freebets',
  describeRoute({
    description: 'Retrieves the current free bets available for a customer.',
    operationId: 'getFreeBets',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(FreeBetSchema)) } },
        description: 'Success',
      },
      '204': { description: 'No Free Bets' },
    },
    summary: 'Returns available free bets',
    tags: ['Bets'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        fields: Type.Optional(Type.Array(Type.String())),
        include: Type.Optional(Type.Array(Type.String())),
        exclude: Type.Optional(Type.Array(Type.String())),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        apikey: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
        apisecret: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
        apiticket: Type.String({ pattern: '^[a-zA-Z][a-zA-Z0-9-]{39,100}$' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
