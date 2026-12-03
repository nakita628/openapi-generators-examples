import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ApplicationSchema, WannabeAddonBillingSchema } from '../components'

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

export const vendorHandler = new Hono()
  .post(
    '/vendor//addons',
    describeRoute({
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'addons', 'vendor'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor//apps/:addonId/logscollector',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'vendor'] }),
    validator('param', toStandardSchemaV1(Type.Object({ addonId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor/apps',
    describeRoute({
      operationId: 'getVendorApps',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(ApplicationSchema))),
            },
          },
          description: 'listApps',
        },
      },
      tags: ['all', 'vendor'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vendor/apps/:addonId',
    describeRoute({
      operationId: 'getVendorAppsAddonId',
      responses: { '200': { description: 'getApplicationInfo' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ addonId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId',
    describeRoute({
      operationId: 'putVendorAppsAddonId',
      responses: { '200': { description: 'editApplicationConfiguration' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ addonId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vendor/apps/:addonId/consumptions',
    describeRoute({
      operationId: 'postVendorBillingOwnerId',
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ addonId: Type.String() }))),
    validator('json', toStandardSchemaV1(WannabeAddonBillingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId/migration_callback',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'vendor'] }),
    validator('param', toStandardSchemaV1(Type.Object({ addonId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          plan_id: Type.Optional(Type.String()),
          region: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
