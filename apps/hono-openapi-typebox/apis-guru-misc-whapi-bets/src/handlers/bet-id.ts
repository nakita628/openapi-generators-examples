import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CashInResponseSchema, ErrorsSchema } from '../components'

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

export const betIdHandler = new Hono().put(
  '/:betId/cashin',
  describeRoute({
    description:
      'Allows a trusted application to cash in a bet (take a return on a bet) on behalf of the customer. If the customers monitor bets they can cash in a bet at any point before the event ends.',
    operationId: 'cashin',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CashInResponseSchema)) },
        },
        description: 'Success',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSchema)) } },
        description: 'Errors',
      },
      '409': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorsSchema)) } },
        description: 'Errors',
      },
    },
    summary:
      'Allows a trusted application to cash in a bet (take a return on a bet) on behalf of the customer',
    tags: ['Bets'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ betId: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        cashInValue: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        cashinBetDelayId: Type.String(),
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
