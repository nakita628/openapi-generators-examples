import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const infoHandler = new Hono().get(
  '/info',
  describeRoute({
    description:
      'Information about the Conjur Enterprise node which was queried against.\n\nIncludes authenticator info, release/version info, configuration details,\ninternal services, and role information.\n',
    operationId: 'info',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  authenticators: Schema.optionalKey(
                    Schema.Struct({
                      configured: Schema.optionalKey(Schema.Array(Schema.String)),
                      enabled: Schema.optionalKey(Schema.Array(Schema.String)),
                      installed: Schema.optionalKey(Schema.Array(Schema.String)),
                    }),
                  ),
                  configuration: Schema.optionalKey(Schema.Struct({})),
                  container: Schema.optionalKey(Schema.String),
                  release: Schema.optionalKey(Schema.String),
                  role: Schema.optionalKey(Schema.String),
                  services: Schema.optionalKey(Schema.Struct({})),
                  version: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'info',
      },
    },
    summary: 'Basic information about the Conjur Enterprise server',
    tags: ['status'],
  }),
  (c) => { throw new Error('Not implemented') },
)
