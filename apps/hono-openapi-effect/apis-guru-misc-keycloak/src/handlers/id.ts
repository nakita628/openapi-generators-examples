import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const idHandler = new Hono().get(
  '/:id/name',
  describeRoute({
    responses: {
      '2XX': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Unknown)) },
        },
        description: 'success',
      },
    },
    summary:
      'Need this for admin console to display simple name of provider when displaying client detail   KEYCLOAK-4328',
    tags: ['User Storage Provider'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
