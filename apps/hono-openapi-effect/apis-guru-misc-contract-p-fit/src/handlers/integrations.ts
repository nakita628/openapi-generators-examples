import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { IntegrationModelGetSchema } from '../components'

export const integrationsHandler = new Hono()
  .get(
    '/integrations/',
    describeRoute({
      description:
        'Return the list of set up integrations\n\n**Permission required:** read_integrations',
      operationId: 'get_integration_resources',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
      },
      summary: 'Get all integrations',
      tags: ['integrations'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/integrations/',
    describeRoute({
      description:
        'Create a new integration. Each type of integration has its own initialization logic and thus may\nyield suitable error codes depending on the underlying issue, such as credentials or connectivity issue.\n\n**Permission required:** edit_integrations',
      operationId: 'post_integration_resources',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Create integration',
      tags: ['integrations'],
    }),
    validator('json', Schema.toStandardSchemaV1(IntegrationModelGetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:integration_id',
    describeRoute({
      description:
        'Return the given integration attributes\n\n**Permission required:** read_integrations',
      operationId: 'get_integration_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Get integration attributes',
      tags: ['integrations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/integrations/:integration_id',
    describeRoute({
      description:
        'Delete the given integration.\n\n**WARNING** This will completely remove the integration, this is not recoverable\n\n**Permission required:** edit_integrations',
      operationId: 'delete_integration_resource',
      responses: {
        '204': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Delete an integration',
      tags: ['integrations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/integrations/:integration_id',
    describeRoute({
      description:
        'Update the given integration attributes\n\n**Permission required:** edit_integrations',
      operationId: 'patch_integration_resource',
      responses: {
        '200': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      summary: 'Update integration',
      tags: ['integrations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(IntegrationModelGetSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/integrations/:integration_id/activate',
    describeRoute({
      operationId: 'get_email_integration_activation_resource',
      responses: {
        '302': { description: 'Success' },
        '403': { description: 'Permission insufficient' },
        '404': { description: 'Not Found' },
      },
      tags: ['integrations'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ integration_id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ secret: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
