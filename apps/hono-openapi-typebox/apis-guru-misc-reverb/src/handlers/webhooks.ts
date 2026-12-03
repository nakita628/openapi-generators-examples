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

export const webhooksHandler = new Hono()
  .get(
    '/webhooks/registrations',
    describeRoute({
      description: 'Get webhook registrations',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Get webhook registrations',
      tags: ['webhooks'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/registrations',
    describeRoute({
      description: 'Register a webhook',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Register a webhook',
      tags: ['webhooks'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          topic: Type.Union(
            [
              Type.Literal('listings/update'),
              Type.Literal('listings/publish'),
              Type.Literal('listings/bumps-ran-out'),
              Type.Literal('orders/create'),
              Type.Literal('orders/update'),
              Type.Literal('payments/create'),
              Type.Literal('payments/update'),
              Type.Literal('app/uninstalled'),
            ],
            {
              description:
                'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
            },
          ),
          url: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/registrations/:id',
    describeRoute({
      description: 'Get details of a webhook registration',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Get details of a webhook registration',
      tags: ['webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/registrations/:id',
    describeRoute({
      description: 'Remove a webhook',
      responses: { default: { description: 'Unexpected error' } },
      summary: 'Remove a webhook',
      tags: ['webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
