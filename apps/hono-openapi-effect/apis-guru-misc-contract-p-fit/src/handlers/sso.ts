import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { SsoConfigModelSchema, SsoConfigModelGetSchema, SsoModelSchema } from '../components'

export const ssoHandler = new Hono()
  .get(
    '/sso/config',
    describeRoute({
      operationId: 'get_sso_config_resources',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SsoConfigModelGetSchema)),
            },
          },
          description: 'Success',
        },
      },
      tags: ['sso'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/config',
    describeRoute({
      operationId: 'post_sso_config_resources',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      tags: ['sso'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-fields': Schema.optionalKey(Schema.String) })),
    ),
    validator('json', Schema.toStandardSchemaV1(SsoConfigModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sso/config/:sso_config_id',
    describeRoute({
      description:
        'Return the given integration attributes\n\n**Permission required:** edit_integrations',
      operationId: 'delete_sso_config_resources',
      responses: {
        '204': { description: 'No content' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get integration attributes',
      tags: ['sso'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sso_config_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sso/login',
    describeRoute({
      operationId: 'post_oauth_login_resource',
      responses: { '200': { description: 'Success' } },
      tags: ['sso'],
    }),
    validator('json', Schema.toStandardSchemaV1(SsoModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
