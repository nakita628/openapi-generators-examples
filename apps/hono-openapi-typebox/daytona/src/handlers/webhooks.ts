import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { WebhookAppPortalAccessSchema, WebhookInitializationStatusSchema } from '../components'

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
  .post(
    '/webhooks/organizations/:organizationId/app-portal-access',
    describeRoute({
      operationId: 'WebhookController_getAppPortalAccess',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WebhookAppPortalAccessSchema)),
            },
          },
          description: 'App Portal access generated successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get Svix Consumer App Portal access for an organization',
      tags: ['webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/organizations/:organizationId/initialization-status',
    describeRoute({
      operationId: 'WebhookController_getInitializationStatus',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WebhookInitializationStatusSchema)),
            },
          },
          description: 'Webhook initialization status',
        },
        '404': { description: 'Webhook initialization status not found' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Get webhook initialization status for an organization',
      tags: ['webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/organizations/:organizationId/initialize',
    describeRoute({
      operationId: 'WebhookController_initializeWebhooks',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WebhookInitializationStatusSchema)),
            },
          },
          description: 'Webhooks initialized successfully',
        },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Initialize webhooks for an organization',
      tags: ['webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/organizations/:organizationId/refresh-endpoints',
    describeRoute({
      operationId: 'WebhookController_refreshEndpoints',
      responses: {
        '204': { description: 'Endpoint flag refreshed' },
        '404': { description: 'Webhook initialization status not found' },
      },
      security: [{ bearer: [] }, { oauth2: ['openid', 'profile', 'email'] }],
      summary: 'Refresh cached endpoint presence flag for an organization',
      tags: ['webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ organizationId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-daytona-organization-id': Type.Optional(Type.String()) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
