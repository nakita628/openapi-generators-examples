import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  _400Schema,
  _401Schema,
  _403Schema,
  _404Schema,
  _405Schema,
  _409Schema,
  _422Schema,
  _429Schema,
  _500Schema,
  _503Schema,
  WebhookEndpointSchema,
} from '../components'

export const webhookEndpointsHandler = new Hono()
  .post(
    '/webhook_endpoints/:webhook-endpoint-id/delete',
    describeRoute({
      tags: ['webhook_endpoints'],
      summary: 'Delete a webhook endpoint',
      description:
        'Deletes a webhook endpoint using its unique identifier. Use this API to remove obsolete or inactive webhook endpoints from your Chargebee site. Deleting an endpoint ensures it no longer receives event notifications.\n',
      operationId: 'delete_a_webhook_endpoint',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    webhook_endpoint: WebhookEndpointSchema.meta({
                      description:
                        'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
                    }),
                  })
                  .meta({ examples: [null] }),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_400Schema) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_401Schema) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_403Schema) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_404Schema) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_405Schema) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_409Schema) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_422Schema) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_429Schema) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_500Schema) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_503Schema) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', z.object({ 'webhook-endpoint-id': z.string() })),
    validator(
      'header',
      z.object({
        'chargebee-request-origin-device': z
          .string()
          .meta({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          })
          .exactOptional(),
        'chargebee-request-origin-user': z
          .email()
          .meta({
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        'chargebee-request-origin-user-encoded': z
          .email()
          .meta({
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          })
          .exactOptional(),
        'chargebee-request-origin-ip': z
          .string()
          .regex(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .meta({
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          })
          .exactOptional(),
        'chargebee-event-actions': z
          .literal('all-disabled')
          .meta({ description: 'skip all actions to be done on the events' })
          .exactOptional(),
        'chargebee-event-email': z
          .literal('all-disabled')
          .meta({ description: 'skip only emails' })
          .exactOptional(),
        'chargebee-event-webhook': z
          .literal('all-disabled')
          .meta({ description: ' skip only webhooks' })
          .exactOptional(),
        'chargebee-business-entity-id': z
          .string()
          .max(50)
          .meta({
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook_endpoints/:webhook-endpoint-id',
    describeRoute({
      tags: ['webhook_endpoints'],
      summary: 'Retrieve a webhook endpoint',
      description:
        "Retrieves the details of a specific webhook endpoint using its unique identifier. Use this API to inspect an endpoint's configuration, such as the target URL, subscribed events, and authentication settings.\n",
      operationId: 'retrieve_a_webhook_endpoint',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    webhook_endpoint: WebhookEndpointSchema.meta({
                      description:
                        'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
                    }),
                  })
                  .meta({ examples: [null] }),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_400Schema) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_401Schema) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_403Schema) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_404Schema) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_405Schema) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_409Schema) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_422Schema) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_429Schema) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_500Schema) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_503Schema) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', z.object({ 'webhook-endpoint-id': z.string() })),
    validator(
      'header',
      z.object({
        'chargebee-request-origin-device': z
          .string()
          .meta({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          })
          .exactOptional(),
        'chargebee-request-origin-user': z
          .email()
          .meta({
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        'chargebee-request-origin-user-encoded': z
          .email()
          .meta({
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          })
          .exactOptional(),
        'chargebee-request-origin-ip': z
          .string()
          .regex(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .meta({
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          })
          .exactOptional(),
        'chargebee-business-entity-id': z
          .string()
          .max(50)
          .meta({
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_endpoints/:webhook-endpoint-id',
    describeRoute({
      tags: ['webhook_endpoints'],
      summary: 'Update webhook endpoint',
      description:
        'Updates the configuration of an existing webhook endpoint using its unique identifier. You can use this API to change properties such as the name, URL, subscribed events, authentication credentials, or API version. This is useful when rotating endpoints, updating destination URLs, or modifying which events your system listens to.\n',
      operationId: 'update_a_webhook_endpoint',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    webhook_endpoint: WebhookEndpointSchema.meta({
                      description:
                        'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
                    }),
                  })
                  .meta({ examples: [null] }),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_400Schema) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_401Schema) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_403Schema) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_404Schema) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_405Schema) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_409Schema) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_422Schema) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_429Schema) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_500Schema) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_503Schema) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', z.object({ 'webhook-endpoint-id': z.string() })),
    validator(
      'header',
      z.object({
        'chargebee-request-origin-device': z
          .string()
          .meta({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          })
          .exactOptional(),
        'chargebee-request-origin-user': z
          .email()
          .meta({
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        'chargebee-request-origin-user-encoded': z
          .email()
          .meta({
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          })
          .exactOptional(),
        'chargebee-request-origin-ip': z
          .string()
          .regex(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .meta({
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          })
          .exactOptional(),
        'chargebee-event-actions': z
          .literal('all-disabled')
          .meta({ description: 'skip all actions to be done on the events' })
          .exactOptional(),
        'chargebee-event-email': z
          .literal('all-disabled')
          .meta({ description: 'skip only emails' })
          .exactOptional(),
        'chargebee-event-webhook': z
          .literal('all-disabled')
          .meta({ description: ' skip only webhooks' })
          .exactOptional(),
        'chargebee-business-entity-id': z
          .string()
          .max(50)
          .meta({
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z
        .object({
          name: z
            .string()
            .max(50)
            .meta({
              description: 'A name to identify the webhook endpoint.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          api_version: z
            .enum(['v1', 'v2'])
            .default('v2')
            .meta({
              description:
                'The API version used to format the webhook payload. Ensure this version matches the client library used by your webhook server.\n\n* v1 - If selected, the payload includes only attributes from API v1 resources.\n* v2 - If selected, the payload includes only attributes from API v2 resources.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          url: z
            .string()
            .max(512)
            .meta({
              description:
                'The target URL where webhook notifications will be sent.  \n**Note**\nOnly URL ports `80`, `443`, `8080`, or `8443` are allowed.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          primary_url: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Controls whether card-related resources are included in the webhook payload. Card details are always masked.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          send_card_resource: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Specifies whether card-related resources should be included in the webhook payload.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          basic_auth_password: z
            .string()
            .max(250)
            .meta({
              description:
                'The password used for basic authentication to secure webhook delivery.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          basic_auth_username: z
            .string()
            .max(250)
            .meta({
              description: 'Username for basic authentication used to secure webhook delivery.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          disabled: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Indicates whether the webhook endpoint is disabled. Set to `true`\nto disable the endpoint, set to `false`\nto enable the endpoint.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          enabled_events: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum([
                    'coupon_created',
                    'coupon_updated',
                    'coupon_deleted',
                    'coupon_set_created',
                    'coupon_set_updated',
                    'coupon_set_deleted',
                    'coupon_codes_added',
                    'coupon_codes_deleted',
                    'coupon_codes_updated',
                    'customer_created',
                    'customer_changed',
                    'customer_deleted',
                    'customer_moved_out',
                    'customer_moved_in',
                    'promotional_credits_added',
                    'promotional_credits_deducted',
                    'subscription_created',
                    'subscription_created_with_backdating',
                    'subscription_started',
                    'subscription_trial_end_reminder',
                    'subscription_activated',
                    'subscription_activated_with_backdating',
                    'subscription_changed',
                    'subscription_trial_extended',
                    'mrr_updated',
                    'subscription_changed_with_backdating',
                    'subscription_cancellation_scheduled',
                    'subscription_cancellation_reminder',
                    'subscription_cancelled',
                    'subscription_canceled_with_backdating',
                    'subscription_reactivated',
                    'subscription_reactivated_with_backdating',
                    'subscription_renewed',
                    'subscription_items_renewed',
                    'subscription_scheduled_cancellation_removed',
                    'subscription_changes_scheduled',
                    'subscription_scheduled_changes_removed',
                    'subscription_shipping_address_updated',
                    'subscription_deleted',
                    'subscription_paused',
                    'subscription_pause_scheduled',
                    'subscription_scheduled_pause_removed',
                    'subscription_resumed',
                    'subscription_resumption_scheduled',
                    'subscription_scheduled_resumption_removed',
                    'subscription_advance_invoice_schedule_added',
                    'subscription_advance_invoice_schedule_updated',
                    'subscription_advance_invoice_schedule_removed',
                    'pending_invoice_created',
                    'pending_invoice_updated',
                    'invoice_generated',
                    'invoice_generated_with_backdating',
                    'invoice_updated',
                    'invoice_deleted',
                    'credit_note_created',
                    'credit_note_created_with_backdating',
                    'credit_note_updated',
                    'credit_note_deleted',
                    'einvoice_created',
                    'einvoice_updated',
                    'payment_schedules_created',
                    'payment_schedules_updated',
                    'payment_schedule_scheme_created',
                    'payment_schedule_scheme_deleted',
                    'payment_schedules_cancelled',
                    'subscription_renewal_reminder',
                    'add_usages_reminder',
                    'payment_due_reminder',
                    'transaction_created',
                    'transaction_updated',
                    'transaction_deleted',
                    'payment_succeeded',
                    'payment_failed',
                    'dunning_updated',
                    'payment_refunded',
                    'refund_failed',
                    'payment_initiated',
                    'refund_initiated',
                    'authorization_succeeded',
                    'authorization_voided',
                    'card_added',
                    'card_updated',
                    'card_expiry_reminder',
                    'card_expired',
                    'card_deleted',
                    'payment_source_added',
                    'payment_source_updated',
                    'payment_source_deleted',
                    'payment_source_expiring',
                    'payment_source_expired',
                    'payment_source_locally_deleted',
                    'virtual_bank_account_added',
                    'virtual_bank_account_updated',
                    'virtual_bank_account_deleted',
                    'token_created',
                    'token_consumed',
                    'token_expired',
                    'unbilled_charges_created',
                    'unbilled_charges_voided',
                    'unbilled_charges_deleted',
                    'unbilled_charges_invoiced',
                    'order_created',
                    'order_updated',
                    'order_cancelled',
                    'order_delivered',
                    'order_returned',
                    'order_ready_to_process',
                    'order_ready_to_ship',
                    'order_deleted',
                    'order_resent',
                    'quote_created',
                    'quote_updated',
                    'quote_deleted',
                    'tax_withheld_recorded',
                    'tax_withheld_deleted',
                    'tax_withheld_refunded',
                    'gift_scheduled',
                    'gift_unclaimed',
                    'gift_claimed',
                    'gift_expired',
                    'gift_cancelled',
                    'gift_updated',
                    'hierarchy_created',
                    'hierarchy_deleted',
                    'payment_intent_created',
                    'payment_intent_updated',
                    'contract_term_created',
                    'contract_term_renewed',
                    'contract_term_terminated',
                    'contract_term_completed',
                    'contract_term_cancelled',
                    'item_family_created',
                    'item_family_updated',
                    'item_family_deleted',
                    'item_created',
                    'item_updated',
                    'item_deleted',
                    'item_price_created',
                    'item_price_updated',
                    'item_price_deleted',
                    'attached_item_created',
                    'attached_item_updated',
                    'attached_item_deleted',
                    'differential_price_created',
                    'differential_price_updated',
                    'differential_price_deleted',
                    'feature_created',
                    'feature_updated',
                    'feature_deleted',
                    'feature_activated',
                    'feature_reactivated',
                    'feature_archived',
                    'item_entitlements_updated',
                    'entitlement_overrides_updated',
                    'entitlement_overrides_removed',
                    'item_entitlements_removed',
                    'entitlement_overrides_auto_removed',
                    'subscription_entitlements_created',
                    'subscription_entitlements_updated',
                    'business_entity_created',
                    'business_entity_updated',
                    'business_entity_deleted',
                    'customer_business_entity_changed',
                    'subscription_business_entity_changed',
                    'payment_source_business_entity_changed',
                    'organization_details_created',
                    'organization_details_updated',
                    'purchase_created',
                    'voucher_created',
                    'voucher_expired',
                    'voucher_create_failed',
                    'item_price_entitlements_updated',
                    'item_price_entitlements_removed',
                    'subscription_ramp_created',
                    'subscription_ramp_deleted',
                    'subscription_ramp_applied',
                    'subscription_ramp_drafted',
                    'subscription_ramp_updated',
                    'price_variant_created',
                    'price_variant_updated',
                    'price_variant_deleted',
                    'customer_entitlements_updated',
                    'subscription_moved_in',
                    'subscription_moved_out',
                    'subscription_movement_failed',
                    'omnichannel_subscription_created',
                    'omnichannel_subscription_item_renewed',
                    'omnichannel_subscription_item_downgraded',
                    'omnichannel_subscription_item_expired',
                    'omnichannel_subscription_item_cancellation_scheduled',
                    'omnichannel_subscription_item_scheduled_cancellation_removed',
                    'omnichannel_subscription_item_resubscribed',
                    'omnichannel_subscription_item_upgraded',
                    'omnichannel_subscription_item_cancelled',
                    'omnichannel_subscription_imported',
                    'omnichannel_subscription_item_grace_period_started',
                    'omnichannel_subscription_item_grace_period_expired',
                    'omnichannel_subscription_item_dunning_started',
                    'omnichannel_subscription_item_dunning_expired',
                    'rule_created',
                    'rule_updated',
                    'rule_deleted',
                    'record_purchase_failed',
                    'omnichannel_subscription_item_change_scheduled',
                    'omnichannel_subscription_item_scheduled_change_removed',
                    'omnichannel_subscription_item_reactivated',
                    'sales_order_created',
                    'sales_order_updated',
                    'omnichannel_subscription_item_changed',
                    'omnichannel_subscription_item_paused',
                    'omnichannel_subscription_item_resumed',
                    'omnichannel_one_time_order_created',
                    'omnichannel_one_time_order_item_cancelled',
                    'usage_file_ingested',
                    'omnichannel_subscription_item_pause_scheduled',
                    'omnichannel_subscription_moved_in',
                    'omnichannel_transaction_created',
                    'alert_status_changed',
                    'omnichannel_subscription_item_updated',
                    'omnichannel_subscription_item_recovered',
                    'price_ramp_created',
                    'price_ramp_updated',
                    'price_ramp_deleted',
                    'omnichannel_subscription_item_mrr_updated',
                    'ledger_account_balance_updated',
                    'grant_blocks_created',
                    'grant_blocks_updated',
                    'ledger_updated',
                    'business_rule_created',
                    'business_rule_updated',
                    'business_rule_activated',
                    'business_rule_deactivated',
                    'business_rule_deleted',
                    'business_rule_released',
                    'vault_token_created',
                    'vault_token_updated',
                    'vault_token_deleted',
                    'chargeback_initiated',
                    'chargeback_won',
                    'chargeback_lost',
                    'business_ruleset_created',
                    'business_ruleset_updated',
                    'business_ruleset_activated',
                    'business_ruleset_deactivated',
                    'business_ruleset_deleted',
                    'collections_reminder_sequence_created',
                    'collections_reminder_sequence_paused',
                    'collections_reminder_sequence_resumed',
                    'collections_reminder_sequence_completed',
                    'collections_payment_promise_created',
                    'collections_payment_promise_updated',
                    'collections_payment_promise_fulfilled',
                    'collections_payment_promise_cancelled',
                    'collections_payment_promise_broken',
                    'collections_dispute_created',
                    'collections_dispute_updated',
                    'collections_dispute_resolved',
                    'collections_dispute_withdrawn',
                    'email_message_received',
                    'private_note_added',
                  ])
                  .meta({ examples: [null], deprecated: false }),
              ),
            )
            .meta({
              description:
                'A list of event types that trigger this webhook.  \n**Note**\nIf this field is left empty, the webhook will enable [all event types](/docs/api/webhook_endpoints) by default.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook_endpoints',
    describeRoute({
      tags: ['webhook_endpoints'],
      summary: 'List webhook endpoints',
      description:
        "Retrieves all webhook endpoints configured on your Chargebee site. The response includes each endpoint's ID, name, and target URL. Use this API to view, audit, or manage the list of webhook endpoints currently active or configured in your site.\n",
      operationId: 'list_webhook_endpoints',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    list: z
                      .array(
                        z
                          .object({
                            webhook_endpoint: WebhookEndpointSchema.meta({
                              description: 'Resource object representing webhook_endpoint',
                            }),
                          })
                          .meta({ examples: [null] }),
                      )
                      .meta({ examples: [null] }),
                    next_offset: z
                      .string()
                      .max(1000)
                      .meta({
                        description:
                          'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
                        examples: [null],
                      })
                      .exactOptional(),
                  })
                  .meta({ examples: [null] }),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_400Schema) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_401Schema) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_403Schema) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_404Schema) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_405Schema) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_409Schema) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_422Schema) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_429Schema) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_500Schema) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_503Schema) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [null] })
          .exactOptional(),
        offset: z
          .string()
          .max(1000)
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'chargebee-request-origin-device': z
          .string()
          .meta({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          })
          .exactOptional(),
        'chargebee-request-origin-user': z
          .email()
          .meta({
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        'chargebee-request-origin-user-encoded': z
          .email()
          .meta({
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          })
          .exactOptional(),
        'chargebee-request-origin-ip': z
          .string()
          .regex(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .meta({
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          })
          .exactOptional(),
        'chargebee-business-entity-id': z
          .string()
          .max(50)
          .meta({
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_endpoints',
    describeRoute({
      tags: ['webhook_endpoints'],
      summary: 'Create a webhook endpoint',
      description: 'Create a new webhook API endpoint on your Chargebee Site.\n',
      operationId: 'create_a_webhook_endpoint',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z
                  .object({
                    webhook_endpoint: WebhookEndpointSchema.meta({
                      description:
                        'The `webhook_endpoint`\nresource object that contains the configuration and details of the created webhook.\n',
                    }),
                  })
                  .meta({ examples: [null] }),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_400Schema) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_401Schema) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_403Schema) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_404Schema) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_405Schema) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_409Schema) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_422Schema) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_429Schema) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_500Schema) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(_503Schema) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      z.object({
        'chargebee-request-origin-device': z
          .string()
          .meta({
            description: 'The device from which the customer has made the request',
            examples: ['Android'],
          })
          .exactOptional(),
        'chargebee-request-origin-user': z
          .email()
          .meta({
            description:
              'The email address of your customer/user. Use this when the email address has only ASCII characters.',
            examples: ['user@example.com'],
          })
          .exactOptional(),
        'chargebee-request-origin-user-encoded': z
          .email()
          .meta({
            description:
              'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
            examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
          })
          .exactOptional(),
        'chargebee-request-origin-ip': z
          .string()
          .regex(
            /^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\-]*[a-fA-F0-9])\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$/,
          )
          .meta({
            description: 'The IP address of the customer where the request originated',
            examples: ['192.168.1.2'],
          })
          .exactOptional(),
        'chargebee-event-actions': z
          .literal('all-disabled')
          .meta({ description: 'skip all actions to be done on the events' })
          .exactOptional(),
        'chargebee-event-email': z
          .literal('all-disabled')
          .meta({ description: 'skip only emails' })
          .exactOptional(),
        'chargebee-event-webhook': z
          .literal('all-disabled')
          .meta({ description: ' skip only webhooks' })
          .exactOptional(),
        'chargebee-business-entity-id': z
          .string()
          .max(50)
          .meta({
            description:
              'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
          })
          .exactOptional(),
      }),
    ),
    validator(
      'form',
      z
        .object({
          name: z
            .string()
            .max(50)
            .meta({
              description: 'A name to identify the webhook endpoint.\n',
              examples: [null],
              deprecated: false,
            }),
          api_version: z
            .enum(['v1', 'v2'])
            .default('v2')
            .meta({
              description:
                'The API version used to format the webhook payload. Ensure this version matches the client library used by your webhook server\n\n* v1 - If selected, the payload includes only attributes from API v1 resources.\n* v2 - If selected, the payload includes only attributes from API v2 resources.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          url: z
            .string()
            .max(512)
            .meta({
              description:
                'The target URL where webhook notifications will be sent.  \n**Note**\nOnly URL ports `80`, `443`, `8080`, or `8443` are allowed.\n',
              examples: [null],
              deprecated: false,
            }),
          primary_url: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Indicates whether this webhook is marked as the primary endpoint. If only one exists, it is primary by default.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          disabled: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Indicates whether the webhook endpoint is disabled. Set to `true`\nto disable the endpoint, set to `false`\nto enable the endpoint.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          basic_auth_password: z
            .string()
            .max(250)
            .meta({
              description:
                'The password used for basic authentication to secure webhook delivery.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          basic_auth_username: z
            .string()
            .max(250)
            .meta({
              description: 'Username for basic authentication used to secure webhook delivery.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          send_card_resource: z
            .stringbool()
            .default(false)
            .meta({
              description:
                'Controls whether card-related resources are included in the webhook payload. Card details are always masked.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          chargebee_response_schema_type: z
            .enum(['plans_addons', 'items', 'compat'])
            .meta({
              description:
                'Indicates the response schema used in the webhook payload, based on the product catalog version configured for the site.  \n**Note**\nThis field is only applicable if the site is in [`compat`](https://www.chargebee.com/docs/billing/1.0/product-catalog/product-catalog-coexistence-ui-changes) mode.\n\n* compat - The webhook payload uses a schema compatible with both Product Catalog 1.0 and 2.0. This is applicable only to sites automatically upgraded to Product Catalog 2.0.\n* plans_addons -\n  The webhook payload follows the [Product Catalog 1.0](https://www.chargebee.com/docs/billing/1.0/product-catalog/product-catalog)\n  schema and uses the [Plans](/docs/api/v2/pcv-1/plans)\n  and [Addons](/docs/api/v2/pcv-1/addons)\n  model.\n* items -\n  The webhook payload follows the [Product Catalog 2.0](https://www.chargebee.com/docs/billing/2.0/product-catalog/product-catalog)\n  schema and uses the [Items API model](/docs/api/items)\n  .\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
          enabled_events: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .enum([
                    'coupon_created',
                    'coupon_updated',
                    'coupon_deleted',
                    'coupon_set_created',
                    'coupon_set_updated',
                    'coupon_set_deleted',
                    'coupon_codes_added',
                    'coupon_codes_deleted',
                    'coupon_codes_updated',
                    'customer_created',
                    'customer_changed',
                    'customer_deleted',
                    'customer_moved_out',
                    'customer_moved_in',
                    'promotional_credits_added',
                    'promotional_credits_deducted',
                    'subscription_created',
                    'subscription_created_with_backdating',
                    'subscription_started',
                    'subscription_trial_end_reminder',
                    'subscription_activated',
                    'subscription_activated_with_backdating',
                    'subscription_changed',
                    'subscription_trial_extended',
                    'mrr_updated',
                    'subscription_changed_with_backdating',
                    'subscription_cancellation_scheduled',
                    'subscription_cancellation_reminder',
                    'subscription_cancelled',
                    'subscription_canceled_with_backdating',
                    'subscription_reactivated',
                    'subscription_reactivated_with_backdating',
                    'subscription_renewed',
                    'subscription_items_renewed',
                    'subscription_scheduled_cancellation_removed',
                    'subscription_changes_scheduled',
                    'subscription_scheduled_changes_removed',
                    'subscription_shipping_address_updated',
                    'subscription_deleted',
                    'subscription_paused',
                    'subscription_pause_scheduled',
                    'subscription_scheduled_pause_removed',
                    'subscription_resumed',
                    'subscription_resumption_scheduled',
                    'subscription_scheduled_resumption_removed',
                    'subscription_advance_invoice_schedule_added',
                    'subscription_advance_invoice_schedule_updated',
                    'subscription_advance_invoice_schedule_removed',
                    'pending_invoice_created',
                    'pending_invoice_updated',
                    'invoice_generated',
                    'invoice_generated_with_backdating',
                    'invoice_updated',
                    'invoice_deleted',
                    'credit_note_created',
                    'credit_note_created_with_backdating',
                    'credit_note_updated',
                    'credit_note_deleted',
                    'einvoice_created',
                    'einvoice_updated',
                    'payment_schedules_created',
                    'payment_schedules_updated',
                    'payment_schedule_scheme_created',
                    'payment_schedule_scheme_deleted',
                    'payment_schedules_cancelled',
                    'subscription_renewal_reminder',
                    'add_usages_reminder',
                    'payment_due_reminder',
                    'transaction_created',
                    'transaction_updated',
                    'transaction_deleted',
                    'payment_succeeded',
                    'payment_failed',
                    'dunning_updated',
                    'payment_refunded',
                    'refund_failed',
                    'payment_initiated',
                    'refund_initiated',
                    'authorization_succeeded',
                    'authorization_voided',
                    'card_added',
                    'card_updated',
                    'card_expiry_reminder',
                    'card_expired',
                    'card_deleted',
                    'payment_source_added',
                    'payment_source_updated',
                    'payment_source_deleted',
                    'payment_source_expiring',
                    'payment_source_expired',
                    'payment_source_locally_deleted',
                    'virtual_bank_account_added',
                    'virtual_bank_account_updated',
                    'virtual_bank_account_deleted',
                    'token_created',
                    'token_consumed',
                    'token_expired',
                    'unbilled_charges_created',
                    'unbilled_charges_voided',
                    'unbilled_charges_deleted',
                    'unbilled_charges_invoiced',
                    'order_created',
                    'order_updated',
                    'order_cancelled',
                    'order_delivered',
                    'order_returned',
                    'order_ready_to_process',
                    'order_ready_to_ship',
                    'order_deleted',
                    'order_resent',
                    'quote_created',
                    'quote_updated',
                    'quote_deleted',
                    'tax_withheld_recorded',
                    'tax_withheld_deleted',
                    'tax_withheld_refunded',
                    'gift_scheduled',
                    'gift_unclaimed',
                    'gift_claimed',
                    'gift_expired',
                    'gift_cancelled',
                    'gift_updated',
                    'hierarchy_created',
                    'hierarchy_deleted',
                    'payment_intent_created',
                    'payment_intent_updated',
                    'contract_term_created',
                    'contract_term_renewed',
                    'contract_term_terminated',
                    'contract_term_completed',
                    'contract_term_cancelled',
                    'item_family_created',
                    'item_family_updated',
                    'item_family_deleted',
                    'item_created',
                    'item_updated',
                    'item_deleted',
                    'item_price_created',
                    'item_price_updated',
                    'item_price_deleted',
                    'attached_item_created',
                    'attached_item_updated',
                    'attached_item_deleted',
                    'differential_price_created',
                    'differential_price_updated',
                    'differential_price_deleted',
                    'feature_created',
                    'feature_updated',
                    'feature_deleted',
                    'feature_activated',
                    'feature_reactivated',
                    'feature_archived',
                    'item_entitlements_updated',
                    'entitlement_overrides_updated',
                    'entitlement_overrides_removed',
                    'item_entitlements_removed',
                    'entitlement_overrides_auto_removed',
                    'subscription_entitlements_created',
                    'subscription_entitlements_updated',
                    'business_entity_created',
                    'business_entity_updated',
                    'business_entity_deleted',
                    'customer_business_entity_changed',
                    'subscription_business_entity_changed',
                    'payment_source_business_entity_changed',
                    'organization_details_created',
                    'organization_details_updated',
                    'purchase_created',
                    'voucher_created',
                    'voucher_expired',
                    'voucher_create_failed',
                    'item_price_entitlements_updated',
                    'item_price_entitlements_removed',
                    'subscription_ramp_created',
                    'subscription_ramp_deleted',
                    'subscription_ramp_applied',
                    'subscription_ramp_drafted',
                    'subscription_ramp_updated',
                    'price_variant_created',
                    'price_variant_updated',
                    'price_variant_deleted',
                    'customer_entitlements_updated',
                    'subscription_moved_in',
                    'subscription_moved_out',
                    'subscription_movement_failed',
                    'omnichannel_subscription_created',
                    'omnichannel_subscription_item_renewed',
                    'omnichannel_subscription_item_downgraded',
                    'omnichannel_subscription_item_expired',
                    'omnichannel_subscription_item_cancellation_scheduled',
                    'omnichannel_subscription_item_scheduled_cancellation_removed',
                    'omnichannel_subscription_item_resubscribed',
                    'omnichannel_subscription_item_upgraded',
                    'omnichannel_subscription_item_cancelled',
                    'omnichannel_subscription_imported',
                    'omnichannel_subscription_item_grace_period_started',
                    'omnichannel_subscription_item_grace_period_expired',
                    'omnichannel_subscription_item_dunning_started',
                    'omnichannel_subscription_item_dunning_expired',
                    'rule_created',
                    'rule_updated',
                    'rule_deleted',
                    'record_purchase_failed',
                    'omnichannel_subscription_item_change_scheduled',
                    'omnichannel_subscription_item_scheduled_change_removed',
                    'omnichannel_subscription_item_reactivated',
                    'sales_order_created',
                    'sales_order_updated',
                    'omnichannel_subscription_item_changed',
                    'omnichannel_subscription_item_paused',
                    'omnichannel_subscription_item_resumed',
                    'omnichannel_one_time_order_created',
                    'omnichannel_one_time_order_item_cancelled',
                    'usage_file_ingested',
                    'omnichannel_subscription_item_pause_scheduled',
                    'omnichannel_subscription_moved_in',
                    'omnichannel_transaction_created',
                    'alert_status_changed',
                    'omnichannel_subscription_item_updated',
                    'omnichannel_subscription_item_recovered',
                    'price_ramp_created',
                    'price_ramp_updated',
                    'price_ramp_deleted',
                    'omnichannel_subscription_item_mrr_updated',
                    'ledger_account_balance_updated',
                    'grant_blocks_created',
                    'grant_blocks_updated',
                    'ledger_updated',
                    'business_rule_created',
                    'business_rule_updated',
                    'business_rule_activated',
                    'business_rule_deactivated',
                    'business_rule_deleted',
                    'business_rule_released',
                    'vault_token_created',
                    'vault_token_updated',
                    'vault_token_deleted',
                    'chargeback_initiated',
                    'chargeback_won',
                    'chargeback_lost',
                    'business_ruleset_created',
                    'business_ruleset_updated',
                    'business_ruleset_activated',
                    'business_ruleset_deactivated',
                    'business_ruleset_deleted',
                    'collections_reminder_sequence_created',
                    'collections_reminder_sequence_paused',
                    'collections_reminder_sequence_resumed',
                    'collections_reminder_sequence_completed',
                    'collections_payment_promise_created',
                    'collections_payment_promise_updated',
                    'collections_payment_promise_fulfilled',
                    'collections_payment_promise_cancelled',
                    'collections_payment_promise_broken',
                    'collections_dispute_created',
                    'collections_dispute_updated',
                    'collections_dispute_resolved',
                    'collections_dispute_withdrawn',
                    'email_message_received',
                    'private_note_added',
                  ])
                  .meta({ examples: [null], deprecated: false }),
              ),
            )
            .meta({
              description:
                'A list of event types that trigger this webhook.  \n**Note**\nIf this field is left empty, the webhook will enable [all event types](/docs/api/webhook_endpoints) by default.\n',
              examples: [null],
              deprecated: false,
            })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
