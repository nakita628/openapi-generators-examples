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

export const invoicingHandler = new Hono().get(
  '/invoicing',
  describeRoute({
    description:
      'You can get all the invoicing data or just specific ones by using the available parameters.<br><br>If no parameters are specified, no invoicing data is returned.<br><br>',
    responses: { '200': { description: 'standard HTTP response' } },
    summary: 'Get invoicing data for a given period (default is the current month).',
    tags: ['Banks'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        min_date: Type.Optional(Type.String({ format: 'date' })),
        max_date: Type.Optional(Type.String({ format: 'date' })),
        users_synced: Type.Optional(Type.String()),
        users_bank: Type.Optional(Type.String()),
        users_bill: Type.Optional(Type.String()),
        accounts_synced: Type.Optional(Type.String()),
        subscriptions_synced: Type.Optional(Type.String()),
        connections_synced: Type.Optional(Type.String()),
        connections_account: Type.Optional(Type.String()),
        transfers_synced: Type.Optional(Type.String()),
        payments_synced: Type.Optional(Type.String()),
        all: Type.Optional(Type.String()),
        detail: Type.Optional(Type.String()),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
