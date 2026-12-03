import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AccessDeniedSchema, OsDevicesSchema } from '../components'

export const devicesHandler = new Hono().get(
  '/devices',
  describeRoute({
    description: 'Fetch all os devices combinations available on lambdatest platform.',
    operationId: 'devices',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OsDevicesSchema)) },
        },
        description: 'successful operation',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccessDeniedSchema)) },
        },
        description: 'Access denied. Auth error.',
      },
    },
    security: [{ basicAuth: [] }],
    summary: 'Fetch all available device combinations.',
    tags: ['Get Devices'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ os: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
