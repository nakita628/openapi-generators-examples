import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ErrorResponseContentSchema, WebhookBaseInfoSchema, WebhookInfoSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      description: 'Returns a collection of defined outbound webhooks in the system.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WebhookInfoSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WebhookInfoSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(WebhookInfoSchema))),
            },
          },
          description:
            'Request was successful and response body contains information about all outbound webhooks in the subscription.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'The subscription does not have any outbound webhooks.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Internal has occured. The response body may contain more information.',
        },
      },
      summary: 'Get Webhooks',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ teamId: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      description:
        'Creates a new outbound webhook that will be notified when certain events occur.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description:
            'Action was successful and response contains the id of the newly created webhook.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Either the webhook object or a necessary property was invalid or empty.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Internal has occured. The response body may contain more information.',
        },
      },
      summary: 'Create Webhook',
      tags: ['Webhooks'],
    }),
    validator('json', Schema.toStandardSchemaV1(WebhookBaseInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId',
    describeRoute({
      description: 'Returns information of the webhook specified by the passed id.',
      operationId: 'GetWebhookById',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
          description:
            'Request was successful and response body contains information about the requested webhook.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'The passed webhook id was either empty or null.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'The webhook was not found.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Internal has occured. The response body may contain more information.',
        },
      },
      summary: 'Get Webhook by Id',
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhooks/:webhookId',
    describeRoute({
      description: 'Updates the specified webhook.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookInfoSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookInfoSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(WebhookInfoSchema)) },
          },
          description:
            'Update was successful and response body contains the updated webhook details.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'A passed parameter was either empty or null.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Webhook with specified id was not found.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Internal has occured. The response body may contain more information.',
        },
      },
      summary: 'Update Webhook by Id',
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    validator('json', Schema.toStandardSchemaV1(WebhookBaseInfoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    describeRoute({
      description: 'Deletes the specified webhook so that it will no longer be notified.',
      responses: {
        '200': { description: 'Webhook was successfully deleted.' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'The passed webhook id was invalid or empty.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Webhook with specified id was not found.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Internal has occured. The response body may contain more information.',
        },
      },
      summary: 'Delete Webhook by Id',
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhookId/disable',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookInfoSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookInfoSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(WebhookInfoSchema)) },
          },
          description: 'Disable was successful and response body contains the webhook details.',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'A passed parameter was either empty or null.',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Webhook with specified id was not found.',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Internal has occured. The response body may contain more information.',
        },
      },
      summary: 'Ability to enable a webHook.',
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhookId/enable',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookInfoSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(WebhookInfoSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(WebhookInfoSchema)) },
          },
          description: 'Success',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Bad Request',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Not Found',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorResponseContentSchema)),
            },
          },
          description: 'Server Error',
        },
      },
      summary: 'Ability to disable a webHook.',
      tags: ['Webhooks'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ webhookId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
