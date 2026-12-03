import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { ApplicationSchema, WannabeAddonBillingSchema } from '../components'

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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ApplicationSchema))),
            },
          },
          description: 'listApps',
        },
      },
      tags: ['all', 'vendor'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          offset: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId',
    describeRoute({
      operationId: 'putVendorAppsAddonId',
      responses: { '200': { description: 'editApplicationConfiguration' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vendor/apps/:addonId/consumptions',
    describeRoute({
      operationId: 'postVendorBillingOwnerId',
      responses: { '200': { description: 'Status 200' } },
      tags: ['all', 'vendor'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(WannabeAddonBillingSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/vendor/apps/:addonId/migration_callback',
    describeRoute({ responses: { '200': { description: 'Status 200' } }, tags: ['all', 'vendor'] }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ addonId: Schema.String }))),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          plan_id: Schema.optionalKey(Schema.String),
          region: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
