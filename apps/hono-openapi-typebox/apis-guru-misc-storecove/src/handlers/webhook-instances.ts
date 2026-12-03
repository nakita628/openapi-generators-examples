import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { WebhookInstanceSchema } from '../components'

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

export const webhookInstancesHandler = new Hono()
  .get(
    '/webhook_instances/',
    describeRoute({
      description:
        'GET a WebhookInstance from the queue. After processing it successfully, DELETE it and GET the next one. When a 204 is received, the queue is empty and the polling process can sleep for a while.',
      operationId: 'get_webhook_instances',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WebhookInstanceSchema)) },
          },
          description: 'Success',
        },
        '204': { description: 'Success' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'GET a WebhookInstance',
      tags: ['WebhookInstances'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook_instances/:guid',
    describeRoute({
      description: 'DELETE a specific WebhookInstance',
      operationId: 'delete_webhook_instance',
      responses: {
        '204': { description: 'Success' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
      },
      summary: 'DELETE a WebhookInstance',
      tags: ['WebhookInstances'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ guid: Type.String({ format: 'uuid' }) }))),
    (c) => { throw new Error('Not implemented') },
  )
