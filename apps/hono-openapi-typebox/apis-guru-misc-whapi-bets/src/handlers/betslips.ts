import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { BetSlipRequestSchema, BetSlipResponseSchema } from '../components'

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

export const betslipsHandler = new Hono().post(
  '/betslips',
  describeRoute({
    description:
      'Organises the betslip when one or more selections are made. It returns a bet slip structure organised by betting opportunities.',
    operationId: 'validateBetslip',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: '{\n "betslip" : [\n {\n number: 1, \n numLines: 1\n ...\n }\n ]\n}\n',
              },
            },
            schema: resolver(toStandardSchemaV1(BetSlipResponseSchema)),
          },
        },
        description: '',
      },
    },
    tags: ['Bets'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ expanded: Type.Optional(Type.String()) }))),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        apikey: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
        apisecret: Type.String({ pattern: '^[a-zA-Z0-9]{19,50}$' }),
      }),
    ),
  ),
  validator('json', toStandardSchemaV1(BetSlipRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
