import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { IntegrationModelGetSchema } from '../components'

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
    validator('json', toStandardSchemaV1(IntegrationModelGetSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ integration_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ integration_id: Type.String() }))),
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
    validator('param', toStandardSchemaV1(Type.Object({ integration_id: Type.String() }))),
    validator('json', toStandardSchemaV1(IntegrationModelGetSchema)),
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
    validator('param', toStandardSchemaV1(Type.Object({ integration_id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ secret: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
