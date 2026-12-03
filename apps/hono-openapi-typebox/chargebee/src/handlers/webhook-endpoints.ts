import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object({ webhook_endpoint: WebhookEndpointSchema }, { examples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_401Schema)) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_404Schema)) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_409Schema)) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_422Schema)) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_429Schema)) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_500Schema)) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_503Schema)) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'webhook-endpoint-id': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'chargebee-request-origin-device': Type.Optional(
            Type.String({
              description: 'The device from which the customer has made the request',
              examples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              examples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Type.Optional(
            Type.String({
              pattern:
                '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
              description: 'The IP address of the customer where the request originated',
              examples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Type.Optional(
            Type.Literal('all-disabled', {
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Type.Optional(
            Type.Literal('all-disabled', { description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Type.Optional(
            Type.Literal('all-disabled', { description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({ webhook_endpoint: WebhookEndpointSchema }, { examples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_401Schema)) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_404Schema)) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_409Schema)) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_422Schema)) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_429Schema)) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_500Schema)) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_503Schema)) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'webhook-endpoint-id': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'chargebee-request-origin-device': Type.Optional(
            Type.String({
              description: 'The device from which the customer has made the request',
              examples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              examples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Type.Optional(
            Type.String({
              pattern:
                '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
              description: 'The IP address of the customer where the request originated',
              examples: ['192.168.1.2'],
            }),
          ),
          'chargebee-business-entity-id': Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({ webhook_endpoint: WebhookEndpointSchema }, { examples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_401Schema)) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_404Schema)) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_409Schema)) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_422Schema)) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_429Schema)) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_500Schema)) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_503Schema)) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ 'webhook-endpoint-id': Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'chargebee-request-origin-device': Type.Optional(
            Type.String({
              description: 'The device from which the customer has made the request',
              examples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              examples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Type.Optional(
            Type.String({
              pattern:
                '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
              description: 'The IP address of the customer where the request originated',
              examples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Type.Optional(
            Type.Literal('all-disabled', {
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Type.Optional(
            Type.Literal('all-disabled', { description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Type.Optional(
            Type.Literal('all-disabled', { description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.Optional(
              Type.String({
                maxLength: 50,
                description: 'A name to identify the webhook endpoint.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            api_version: Type.Optional(
              Type.Union([Type.Literal('v1'), Type.Literal('v2')], {
                description:
                  'The API version used to format the webhook payload. Ensure this version matches the client library used by your webhook server.\n\n* v1 - If selected, the payload includes only attributes from API v1 resources.\n* v2 - If selected, the payload includes only attributes from API v2 resources.\n',
                examples: [null],
                deprecated: false,
                default: 'v2',
              }),
            ),
            url: Type.Optional(
              Type.String({
                maxLength: 512,
                description:
                  'The target URL where webhook notifications will be sent.  \n**Note**\nOnly URL ports `80`, `443`, `8080`, or `8443` are allowed.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            primary_url: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            send_card_resource: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            basic_auth_password: Type.Optional(
              Type.String({
                maxLength: 250,
                description:
                  'The password used for basic authentication to secure webhook delivery.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            basic_auth_username: Type.Optional(
              Type.String({
                maxLength: 250,
                description: 'Username for basic authentication used to secure webhook delivery.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            disabled: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            enabled_events: Type.Optional(
              Type.Array(
                Type.Union(
                  [
                    Type.Literal('coupon_created'),
                    Type.Literal('coupon_updated'),
                    Type.Literal('coupon_deleted'),
                    Type.Literal('coupon_set_created'),
                    Type.Literal('coupon_set_updated'),
                    Type.Literal('coupon_set_deleted'),
                    Type.Literal('coupon_codes_added'),
                    Type.Literal('coupon_codes_deleted'),
                    Type.Literal('coupon_codes_updated'),
                    Type.Literal('customer_created'),
                    Type.Literal('customer_changed'),
                    Type.Literal('customer_deleted'),
                    Type.Literal('customer_moved_out'),
                    Type.Literal('customer_moved_in'),
                    Type.Literal('promotional_credits_added'),
                    Type.Literal('promotional_credits_deducted'),
                    Type.Literal('subscription_created'),
                    Type.Literal('subscription_created_with_backdating'),
                    Type.Literal('subscription_started'),
                    Type.Literal('subscription_trial_end_reminder'),
                    Type.Literal('subscription_activated'),
                    Type.Literal('subscription_activated_with_backdating'),
                    Type.Literal('subscription_changed'),
                    Type.Literal('subscription_trial_extended'),
                    Type.Literal('mrr_updated'),
                    Type.Literal('subscription_changed_with_backdating'),
                    Type.Literal('subscription_cancellation_scheduled'),
                    Type.Literal('subscription_cancellation_reminder'),
                    Type.Literal('subscription_cancelled'),
                    Type.Literal('subscription_canceled_with_backdating'),
                    Type.Literal('subscription_reactivated'),
                    Type.Literal('subscription_reactivated_with_backdating'),
                    Type.Literal('subscription_renewed'),
                    Type.Literal('subscription_items_renewed'),
                    Type.Literal('subscription_scheduled_cancellation_removed'),
                    Type.Literal('subscription_changes_scheduled'),
                    Type.Literal('subscription_scheduled_changes_removed'),
                    Type.Literal('subscription_shipping_address_updated'),
                    Type.Literal('subscription_deleted'),
                    Type.Literal('subscription_paused'),
                    Type.Literal('subscription_pause_scheduled'),
                    Type.Literal('subscription_scheduled_pause_removed'),
                    Type.Literal('subscription_resumed'),
                    Type.Literal('subscription_resumption_scheduled'),
                    Type.Literal('subscription_scheduled_resumption_removed'),
                    Type.Literal('subscription_advance_invoice_schedule_added'),
                    Type.Literal('subscription_advance_invoice_schedule_updated'),
                    Type.Literal('subscription_advance_invoice_schedule_removed'),
                    Type.Literal('pending_invoice_created'),
                    Type.Literal('pending_invoice_updated'),
                    Type.Literal('invoice_generated'),
                    Type.Literal('invoice_generated_with_backdating'),
                    Type.Literal('invoice_updated'),
                    Type.Literal('invoice_deleted'),
                    Type.Literal('credit_note_created'),
                    Type.Literal('credit_note_created_with_backdating'),
                    Type.Literal('credit_note_updated'),
                    Type.Literal('credit_note_deleted'),
                    Type.Literal('einvoice_created'),
                    Type.Literal('einvoice_updated'),
                    Type.Literal('payment_schedules_created'),
                    Type.Literal('payment_schedules_updated'),
                    Type.Literal('payment_schedule_scheme_created'),
                    Type.Literal('payment_schedule_scheme_deleted'),
                    Type.Literal('payment_schedules_cancelled'),
                    Type.Literal('subscription_renewal_reminder'),
                    Type.Literal('add_usages_reminder'),
                    Type.Literal('payment_due_reminder'),
                    Type.Literal('transaction_created'),
                    Type.Literal('transaction_updated'),
                    Type.Literal('transaction_deleted'),
                    Type.Literal('payment_succeeded'),
                    Type.Literal('payment_failed'),
                    Type.Literal('dunning_updated'),
                    Type.Literal('payment_refunded'),
                    Type.Literal('refund_failed'),
                    Type.Literal('payment_initiated'),
                    Type.Literal('refund_initiated'),
                    Type.Literal('authorization_succeeded'),
                    Type.Literal('authorization_voided'),
                    Type.Literal('card_added'),
                    Type.Literal('card_updated'),
                    Type.Literal('card_expiry_reminder'),
                    Type.Literal('card_expired'),
                    Type.Literal('card_deleted'),
                    Type.Literal('payment_source_added'),
                    Type.Literal('payment_source_updated'),
                    Type.Literal('payment_source_deleted'),
                    Type.Literal('payment_source_expiring'),
                    Type.Literal('payment_source_expired'),
                    Type.Literal('payment_source_locally_deleted'),
                    Type.Literal('virtual_bank_account_added'),
                    Type.Literal('virtual_bank_account_updated'),
                    Type.Literal('virtual_bank_account_deleted'),
                    Type.Literal('token_created'),
                    Type.Literal('token_consumed'),
                    Type.Literal('token_expired'),
                    Type.Literal('unbilled_charges_created'),
                    Type.Literal('unbilled_charges_voided'),
                    Type.Literal('unbilled_charges_deleted'),
                    Type.Literal('unbilled_charges_invoiced'),
                    Type.Literal('order_created'),
                    Type.Literal('order_updated'),
                    Type.Literal('order_cancelled'),
                    Type.Literal('order_delivered'),
                    Type.Literal('order_returned'),
                    Type.Literal('order_ready_to_process'),
                    Type.Literal('order_ready_to_ship'),
                    Type.Literal('order_deleted'),
                    Type.Literal('order_resent'),
                    Type.Literal('quote_created'),
                    Type.Literal('quote_updated'),
                    Type.Literal('quote_deleted'),
                    Type.Literal('tax_withheld_recorded'),
                    Type.Literal('tax_withheld_deleted'),
                    Type.Literal('tax_withheld_refunded'),
                    Type.Literal('gift_scheduled'),
                    Type.Literal('gift_unclaimed'),
                    Type.Literal('gift_claimed'),
                    Type.Literal('gift_expired'),
                    Type.Literal('gift_cancelled'),
                    Type.Literal('gift_updated'),
                    Type.Literal('hierarchy_created'),
                    Type.Literal('hierarchy_deleted'),
                    Type.Literal('payment_intent_created'),
                    Type.Literal('payment_intent_updated'),
                    Type.Literal('contract_term_created'),
                    Type.Literal('contract_term_renewed'),
                    Type.Literal('contract_term_terminated'),
                    Type.Literal('contract_term_completed'),
                    Type.Literal('contract_term_cancelled'),
                    Type.Literal('item_family_created'),
                    Type.Literal('item_family_updated'),
                    Type.Literal('item_family_deleted'),
                    Type.Literal('item_created'),
                    Type.Literal('item_updated'),
                    Type.Literal('item_deleted'),
                    Type.Literal('item_price_created'),
                    Type.Literal('item_price_updated'),
                    Type.Literal('item_price_deleted'),
                    Type.Literal('attached_item_created'),
                    Type.Literal('attached_item_updated'),
                    Type.Literal('attached_item_deleted'),
                    Type.Literal('differential_price_created'),
                    Type.Literal('differential_price_updated'),
                    Type.Literal('differential_price_deleted'),
                    Type.Literal('feature_created'),
                    Type.Literal('feature_updated'),
                    Type.Literal('feature_deleted'),
                    Type.Literal('feature_activated'),
                    Type.Literal('feature_reactivated'),
                    Type.Literal('feature_archived'),
                    Type.Literal('item_entitlements_updated'),
                    Type.Literal('entitlement_overrides_updated'),
                    Type.Literal('entitlement_overrides_removed'),
                    Type.Literal('item_entitlements_removed'),
                    Type.Literal('entitlement_overrides_auto_removed'),
                    Type.Literal('subscription_entitlements_created'),
                    Type.Literal('subscription_entitlements_updated'),
                    Type.Literal('business_entity_created'),
                    Type.Literal('business_entity_updated'),
                    Type.Literal('business_entity_deleted'),
                    Type.Literal('customer_business_entity_changed'),
                    Type.Literal('subscription_business_entity_changed'),
                    Type.Literal('payment_source_business_entity_changed'),
                    Type.Literal('organization_details_created'),
                    Type.Literal('organization_details_updated'),
                    Type.Literal('purchase_created'),
                    Type.Literal('voucher_created'),
                    Type.Literal('voucher_expired'),
                    Type.Literal('voucher_create_failed'),
                    Type.Literal('item_price_entitlements_updated'),
                    Type.Literal('item_price_entitlements_removed'),
                    Type.Literal('subscription_ramp_created'),
                    Type.Literal('subscription_ramp_deleted'),
                    Type.Literal('subscription_ramp_applied'),
                    Type.Literal('subscription_ramp_drafted'),
                    Type.Literal('subscription_ramp_updated'),
                    Type.Literal('price_variant_created'),
                    Type.Literal('price_variant_updated'),
                    Type.Literal('price_variant_deleted'),
                    Type.Literal('customer_entitlements_updated'),
                    Type.Literal('subscription_moved_in'),
                    Type.Literal('subscription_moved_out'),
                    Type.Literal('subscription_movement_failed'),
                    Type.Literal('omnichannel_subscription_created'),
                    Type.Literal('omnichannel_subscription_item_renewed'),
                    Type.Literal('omnichannel_subscription_item_downgraded'),
                    Type.Literal('omnichannel_subscription_item_expired'),
                    Type.Literal('omnichannel_subscription_item_cancellation_scheduled'),
                    Type.Literal('omnichannel_subscription_item_scheduled_cancellation_removed'),
                    Type.Literal('omnichannel_subscription_item_resubscribed'),
                    Type.Literal('omnichannel_subscription_item_upgraded'),
                    Type.Literal('omnichannel_subscription_item_cancelled'),
                    Type.Literal('omnichannel_subscription_imported'),
                    Type.Literal('omnichannel_subscription_item_grace_period_started'),
                    Type.Literal('omnichannel_subscription_item_grace_period_expired'),
                    Type.Literal('omnichannel_subscription_item_dunning_started'),
                    Type.Literal('omnichannel_subscription_item_dunning_expired'),
                    Type.Literal('rule_created'),
                    Type.Literal('rule_updated'),
                    Type.Literal('rule_deleted'),
                    Type.Literal('record_purchase_failed'),
                    Type.Literal('omnichannel_subscription_item_change_scheduled'),
                    Type.Literal('omnichannel_subscription_item_scheduled_change_removed'),
                    Type.Literal('omnichannel_subscription_item_reactivated'),
                    Type.Literal('sales_order_created'),
                    Type.Literal('sales_order_updated'),
                    Type.Literal('omnichannel_subscription_item_changed'),
                    Type.Literal('omnichannel_subscription_item_paused'),
                    Type.Literal('omnichannel_subscription_item_resumed'),
                    Type.Literal('omnichannel_one_time_order_created'),
                    Type.Literal('omnichannel_one_time_order_item_cancelled'),
                    Type.Literal('usage_file_ingested'),
                    Type.Literal('omnichannel_subscription_item_pause_scheduled'),
                    Type.Literal('omnichannel_subscription_moved_in'),
                    Type.Literal('omnichannel_transaction_created'),
                    Type.Literal('alert_status_changed'),
                    Type.Literal('omnichannel_subscription_item_updated'),
                    Type.Literal('omnichannel_subscription_item_recovered'),
                    Type.Literal('price_ramp_created'),
                    Type.Literal('price_ramp_updated'),
                    Type.Literal('price_ramp_deleted'),
                    Type.Literal('omnichannel_subscription_item_mrr_updated'),
                    Type.Literal('ledger_account_balance_updated'),
                    Type.Literal('grant_blocks_created'),
                    Type.Literal('grant_blocks_updated'),
                    Type.Literal('ledger_updated'),
                    Type.Literal('business_rule_created'),
                    Type.Literal('business_rule_updated'),
                    Type.Literal('business_rule_activated'),
                    Type.Literal('business_rule_deactivated'),
                    Type.Literal('business_rule_deleted'),
                    Type.Literal('business_rule_released'),
                    Type.Literal('vault_token_created'),
                    Type.Literal('vault_token_updated'),
                    Type.Literal('vault_token_deleted'),
                    Type.Literal('chargeback_initiated'),
                    Type.Literal('chargeback_won'),
                    Type.Literal('chargeback_lost'),
                    Type.Literal('business_ruleset_created'),
                    Type.Literal('business_ruleset_updated'),
                    Type.Literal('business_ruleset_activated'),
                    Type.Literal('business_ruleset_deactivated'),
                    Type.Literal('business_ruleset_deleted'),
                    Type.Literal('collections_reminder_sequence_created'),
                    Type.Literal('collections_reminder_sequence_paused'),
                    Type.Literal('collections_reminder_sequence_resumed'),
                    Type.Literal('collections_reminder_sequence_completed'),
                    Type.Literal('collections_payment_promise_created'),
                    Type.Literal('collections_payment_promise_updated'),
                    Type.Literal('collections_payment_promise_fulfilled'),
                    Type.Literal('collections_payment_promise_cancelled'),
                    Type.Literal('collections_payment_promise_broken'),
                    Type.Literal('collections_dispute_created'),
                    Type.Literal('collections_dispute_updated'),
                    Type.Literal('collections_dispute_resolved'),
                    Type.Literal('collections_dispute_withdrawn'),
                    Type.Literal('email_message_received'),
                    Type.Literal('private_note_added'),
                  ],
                  { examples: [null], deprecated: false },
                ),
                {
                  description:
                    'A list of event types that trigger this webhook.  \n**Note**\nIf this field is left empty, the webhook will enable [all event types](/docs/api/webhook_endpoints) by default.\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
          },
          { examples: [null] },
        ),
      ),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      list: Type.Array(
                        Type.Object(
                          { webhook_endpoint: WebhookEndpointSchema },
                          { examples: [null] },
                        ),
                        { examples: [null] },
                      ),
                      next_offset: Type.Optional(
                        Type.String({
                          maxLength: 1000,
                          description:
                            'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
                          examples: [null],
                        }),
                      ),
                    },
                    { examples: [null] },
                  ),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_401Schema)) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_404Schema)) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_409Schema)) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_422Schema)) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_429Schema)) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_500Schema)) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_503Schema)) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(Type.String({ maxLength: 1000, examples: [null] })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'chargebee-request-origin-device': Type.Optional(
            Type.String({
              description: 'The device from which the customer has made the request',
              examples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              examples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Type.Optional(
            Type.String({
              pattern:
                '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
              description: 'The IP address of the customer where the request originated',
              examples: ['192.168.1.2'],
            }),
          ),
          'chargebee-business-entity-id': Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({ webhook_endpoint: WebhookEndpointSchema }, { examples: [null] }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_400Schema)) } },
        },
        '401': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_401Schema)) } },
        },
        '403': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_403Schema)) } },
        },
        '404': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_404Schema)) } },
        },
        '405': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_405Schema)) } },
        },
        '409': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_409Schema)) } },
        },
        '422': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_422Schema)) } },
        },
        '429': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_429Schema)) } },
        },
        '500': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_500Schema)) } },
        },
        '503': {
          description: 'on error',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(_503Schema)) } },
        },
      },
      deprecated: false,
      security: [{ BasicAuth: [] }],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'chargebee-request-origin-device': Type.Optional(
            Type.String({
              description: 'The device from which the customer has made the request',
              examples: ['Android'],
            }),
          ),
          'chargebee-request-origin-user': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The email address of your customer/user. Use this when the email address has only ASCII characters.',
              examples: ['user@example.com'],
            }),
          ),
          'chargebee-request-origin-user-encoded': Type.Optional(
            Type.String({
              format: 'email',
              description:
                'The Base64-encoded email address of your customer/user. Use this if the email address has UTF-8 characters. When this header is provided, the header chargebee-request-origin-user is ignored.',
              examples: ['dXNlci7QutCy0ZbRgtC+0YfQutCwQGV4YW1wbGUuY29t'],
            }),
          ),
          'chargebee-request-origin-ip': Type.Optional(
            Type.String({
              pattern:
                '^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])$|^(([a-fA-F]|[a-fA-F][a-fA-F0-9\\-]*[a-fA-F0-9])\\.)*([A-Fa-f]|[A-Fa-f][A-Fa-f0-9\\-]*[A-Fa-f0-9])$|^(?:(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){6})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:::(?:(?:(?:[0-9a-fA-F]{1,4})):){5})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){4})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,1}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){3})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,2}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:(?:[0-9a-fA-F]{1,4})):){2})(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,3}(?:(?:[0-9a-fA-F]{1,4})))?::(?:(?:[0-9a-fA-F]{1,4})):)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,4}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9]))\\.){3}(?:(?:25[0-5]|(?:[1-9]|1[0-9]|2[0-4])?[0-9])))))))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,5}(?:(?:[0-9a-fA-F]{1,4})))?::)(?:(?:[0-9a-fA-F]{1,4})))|(?:(?:(?:(?:(?:(?:[0-9a-fA-F]{1,4})):){0,6}(?:(?:[0-9a-fA-F]{1,4})))?::)))))$',
              description: 'The IP address of the customer where the request originated',
              examples: ['192.168.1.2'],
            }),
          ),
          'chargebee-event-actions': Type.Optional(
            Type.Literal('all-disabled', {
              description: 'skip all actions to be done on the events',
            }),
          ),
          'chargebee-event-email': Type.Optional(
            Type.Literal('all-disabled', { description: 'skip only emails' }),
          ),
          'chargebee-event-webhook': Type.Optional(
            Type.Literal('all-disabled', { description: ' skip only webhooks' }),
          ),
          'chargebee-business-entity-id': Type.Optional(
            Type.String({
              maxLength: 50,
              description:
                'If the site has multiple business entities, you can use this custom HTTP header to specify the business entity for which Chargebee should perform the operation.',
            }),
          ),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            name: Type.String({
              maxLength: 50,
              description: 'A name to identify the webhook endpoint.\n',
              examples: [null],
              deprecated: false,
            }),
            api_version: Type.Optional(
              Type.Union([Type.Literal('v1'), Type.Literal('v2')], {
                description:
                  'The API version used to format the webhook payload. Ensure this version matches the client library used by your webhook server\n\n* v1 - If selected, the payload includes only attributes from API v1 resources.\n* v2 - If selected, the payload includes only attributes from API v2 resources.\n',
                examples: [null],
                deprecated: false,
                default: 'v2',
              }),
            ),
            url: Type.String({
              maxLength: 512,
              description:
                'The target URL where webhook notifications will be sent.  \n**Note**\nOnly URL ports `80`, `443`, `8080`, or `8443` are allowed.\n',
              examples: [null],
              deprecated: false,
            }),
            primary_url: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            disabled: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            basic_auth_password: Type.Optional(
              Type.String({
                maxLength: 250,
                description:
                  'The password used for basic authentication to secure webhook delivery.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            basic_auth_username: Type.Optional(
              Type.String({
                maxLength: 250,
                description: 'Username for basic authentication used to secure webhook delivery.\n',
                examples: [null],
                deprecated: false,
              }),
            ),
            send_card_resource: Type.Optional(
              Codec(
                Type.String({
                  pattern:
                    '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  default: 'false',
                }),
              )
                .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                .Encode((value) => (value ? 'true' : 'false')),
            ),
            chargebee_response_schema_type: Type.Optional(
              Type.Union(
                [Type.Literal('plans_addons'), Type.Literal('items'), Type.Literal('compat')],
                {
                  description:
                    'Indicates the response schema used in the webhook payload, based on the product catalog version configured for the site.  \n**Note**\nThis field is only applicable if the site is in [`compat`](https://www.chargebee.com/docs/billing/1.0/product-catalog/product-catalog-coexistence-ui-changes) mode.\n\n* compat - The webhook payload uses a schema compatible with both Product Catalog 1.0 and 2.0. This is applicable only to sites automatically upgraded to Product Catalog 2.0.\n* plans_addons -\n  The webhook payload follows the [Product Catalog 1.0](https://www.chargebee.com/docs/billing/1.0/product-catalog/product-catalog)\n  schema and uses the [Plans](/docs/api/v2/pcv-1/plans)\n  and [Addons](/docs/api/v2/pcv-1/addons)\n  model.\n* items -\n  The webhook payload follows the [Product Catalog 2.0](https://www.chargebee.com/docs/billing/2.0/product-catalog/product-catalog)\n  schema and uses the [Items API model](/docs/api/items)\n  .\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
            enabled_events: Type.Optional(
              Type.Array(
                Type.Union(
                  [
                    Type.Literal('coupon_created'),
                    Type.Literal('coupon_updated'),
                    Type.Literal('coupon_deleted'),
                    Type.Literal('coupon_set_created'),
                    Type.Literal('coupon_set_updated'),
                    Type.Literal('coupon_set_deleted'),
                    Type.Literal('coupon_codes_added'),
                    Type.Literal('coupon_codes_deleted'),
                    Type.Literal('coupon_codes_updated'),
                    Type.Literal('customer_created'),
                    Type.Literal('customer_changed'),
                    Type.Literal('customer_deleted'),
                    Type.Literal('customer_moved_out'),
                    Type.Literal('customer_moved_in'),
                    Type.Literal('promotional_credits_added'),
                    Type.Literal('promotional_credits_deducted'),
                    Type.Literal('subscription_created'),
                    Type.Literal('subscription_created_with_backdating'),
                    Type.Literal('subscription_started'),
                    Type.Literal('subscription_trial_end_reminder'),
                    Type.Literal('subscription_activated'),
                    Type.Literal('subscription_activated_with_backdating'),
                    Type.Literal('subscription_changed'),
                    Type.Literal('subscription_trial_extended'),
                    Type.Literal('mrr_updated'),
                    Type.Literal('subscription_changed_with_backdating'),
                    Type.Literal('subscription_cancellation_scheduled'),
                    Type.Literal('subscription_cancellation_reminder'),
                    Type.Literal('subscription_cancelled'),
                    Type.Literal('subscription_canceled_with_backdating'),
                    Type.Literal('subscription_reactivated'),
                    Type.Literal('subscription_reactivated_with_backdating'),
                    Type.Literal('subscription_renewed'),
                    Type.Literal('subscription_items_renewed'),
                    Type.Literal('subscription_scheduled_cancellation_removed'),
                    Type.Literal('subscription_changes_scheduled'),
                    Type.Literal('subscription_scheduled_changes_removed'),
                    Type.Literal('subscription_shipping_address_updated'),
                    Type.Literal('subscription_deleted'),
                    Type.Literal('subscription_paused'),
                    Type.Literal('subscription_pause_scheduled'),
                    Type.Literal('subscription_scheduled_pause_removed'),
                    Type.Literal('subscription_resumed'),
                    Type.Literal('subscription_resumption_scheduled'),
                    Type.Literal('subscription_scheduled_resumption_removed'),
                    Type.Literal('subscription_advance_invoice_schedule_added'),
                    Type.Literal('subscription_advance_invoice_schedule_updated'),
                    Type.Literal('subscription_advance_invoice_schedule_removed'),
                    Type.Literal('pending_invoice_created'),
                    Type.Literal('pending_invoice_updated'),
                    Type.Literal('invoice_generated'),
                    Type.Literal('invoice_generated_with_backdating'),
                    Type.Literal('invoice_updated'),
                    Type.Literal('invoice_deleted'),
                    Type.Literal('credit_note_created'),
                    Type.Literal('credit_note_created_with_backdating'),
                    Type.Literal('credit_note_updated'),
                    Type.Literal('credit_note_deleted'),
                    Type.Literal('einvoice_created'),
                    Type.Literal('einvoice_updated'),
                    Type.Literal('payment_schedules_created'),
                    Type.Literal('payment_schedules_updated'),
                    Type.Literal('payment_schedule_scheme_created'),
                    Type.Literal('payment_schedule_scheme_deleted'),
                    Type.Literal('payment_schedules_cancelled'),
                    Type.Literal('subscription_renewal_reminder'),
                    Type.Literal('add_usages_reminder'),
                    Type.Literal('payment_due_reminder'),
                    Type.Literal('transaction_created'),
                    Type.Literal('transaction_updated'),
                    Type.Literal('transaction_deleted'),
                    Type.Literal('payment_succeeded'),
                    Type.Literal('payment_failed'),
                    Type.Literal('dunning_updated'),
                    Type.Literal('payment_refunded'),
                    Type.Literal('refund_failed'),
                    Type.Literal('payment_initiated'),
                    Type.Literal('refund_initiated'),
                    Type.Literal('authorization_succeeded'),
                    Type.Literal('authorization_voided'),
                    Type.Literal('card_added'),
                    Type.Literal('card_updated'),
                    Type.Literal('card_expiry_reminder'),
                    Type.Literal('card_expired'),
                    Type.Literal('card_deleted'),
                    Type.Literal('payment_source_added'),
                    Type.Literal('payment_source_updated'),
                    Type.Literal('payment_source_deleted'),
                    Type.Literal('payment_source_expiring'),
                    Type.Literal('payment_source_expired'),
                    Type.Literal('payment_source_locally_deleted'),
                    Type.Literal('virtual_bank_account_added'),
                    Type.Literal('virtual_bank_account_updated'),
                    Type.Literal('virtual_bank_account_deleted'),
                    Type.Literal('token_created'),
                    Type.Literal('token_consumed'),
                    Type.Literal('token_expired'),
                    Type.Literal('unbilled_charges_created'),
                    Type.Literal('unbilled_charges_voided'),
                    Type.Literal('unbilled_charges_deleted'),
                    Type.Literal('unbilled_charges_invoiced'),
                    Type.Literal('order_created'),
                    Type.Literal('order_updated'),
                    Type.Literal('order_cancelled'),
                    Type.Literal('order_delivered'),
                    Type.Literal('order_returned'),
                    Type.Literal('order_ready_to_process'),
                    Type.Literal('order_ready_to_ship'),
                    Type.Literal('order_deleted'),
                    Type.Literal('order_resent'),
                    Type.Literal('quote_created'),
                    Type.Literal('quote_updated'),
                    Type.Literal('quote_deleted'),
                    Type.Literal('tax_withheld_recorded'),
                    Type.Literal('tax_withheld_deleted'),
                    Type.Literal('tax_withheld_refunded'),
                    Type.Literal('gift_scheduled'),
                    Type.Literal('gift_unclaimed'),
                    Type.Literal('gift_claimed'),
                    Type.Literal('gift_expired'),
                    Type.Literal('gift_cancelled'),
                    Type.Literal('gift_updated'),
                    Type.Literal('hierarchy_created'),
                    Type.Literal('hierarchy_deleted'),
                    Type.Literal('payment_intent_created'),
                    Type.Literal('payment_intent_updated'),
                    Type.Literal('contract_term_created'),
                    Type.Literal('contract_term_renewed'),
                    Type.Literal('contract_term_terminated'),
                    Type.Literal('contract_term_completed'),
                    Type.Literal('contract_term_cancelled'),
                    Type.Literal('item_family_created'),
                    Type.Literal('item_family_updated'),
                    Type.Literal('item_family_deleted'),
                    Type.Literal('item_created'),
                    Type.Literal('item_updated'),
                    Type.Literal('item_deleted'),
                    Type.Literal('item_price_created'),
                    Type.Literal('item_price_updated'),
                    Type.Literal('item_price_deleted'),
                    Type.Literal('attached_item_created'),
                    Type.Literal('attached_item_updated'),
                    Type.Literal('attached_item_deleted'),
                    Type.Literal('differential_price_created'),
                    Type.Literal('differential_price_updated'),
                    Type.Literal('differential_price_deleted'),
                    Type.Literal('feature_created'),
                    Type.Literal('feature_updated'),
                    Type.Literal('feature_deleted'),
                    Type.Literal('feature_activated'),
                    Type.Literal('feature_reactivated'),
                    Type.Literal('feature_archived'),
                    Type.Literal('item_entitlements_updated'),
                    Type.Literal('entitlement_overrides_updated'),
                    Type.Literal('entitlement_overrides_removed'),
                    Type.Literal('item_entitlements_removed'),
                    Type.Literal('entitlement_overrides_auto_removed'),
                    Type.Literal('subscription_entitlements_created'),
                    Type.Literal('subscription_entitlements_updated'),
                    Type.Literal('business_entity_created'),
                    Type.Literal('business_entity_updated'),
                    Type.Literal('business_entity_deleted'),
                    Type.Literal('customer_business_entity_changed'),
                    Type.Literal('subscription_business_entity_changed'),
                    Type.Literal('payment_source_business_entity_changed'),
                    Type.Literal('organization_details_created'),
                    Type.Literal('organization_details_updated'),
                    Type.Literal('purchase_created'),
                    Type.Literal('voucher_created'),
                    Type.Literal('voucher_expired'),
                    Type.Literal('voucher_create_failed'),
                    Type.Literal('item_price_entitlements_updated'),
                    Type.Literal('item_price_entitlements_removed'),
                    Type.Literal('subscription_ramp_created'),
                    Type.Literal('subscription_ramp_deleted'),
                    Type.Literal('subscription_ramp_applied'),
                    Type.Literal('subscription_ramp_drafted'),
                    Type.Literal('subscription_ramp_updated'),
                    Type.Literal('price_variant_created'),
                    Type.Literal('price_variant_updated'),
                    Type.Literal('price_variant_deleted'),
                    Type.Literal('customer_entitlements_updated'),
                    Type.Literal('subscription_moved_in'),
                    Type.Literal('subscription_moved_out'),
                    Type.Literal('subscription_movement_failed'),
                    Type.Literal('omnichannel_subscription_created'),
                    Type.Literal('omnichannel_subscription_item_renewed'),
                    Type.Literal('omnichannel_subscription_item_downgraded'),
                    Type.Literal('omnichannel_subscription_item_expired'),
                    Type.Literal('omnichannel_subscription_item_cancellation_scheduled'),
                    Type.Literal('omnichannel_subscription_item_scheduled_cancellation_removed'),
                    Type.Literal('omnichannel_subscription_item_resubscribed'),
                    Type.Literal('omnichannel_subscription_item_upgraded'),
                    Type.Literal('omnichannel_subscription_item_cancelled'),
                    Type.Literal('omnichannel_subscription_imported'),
                    Type.Literal('omnichannel_subscription_item_grace_period_started'),
                    Type.Literal('omnichannel_subscription_item_grace_period_expired'),
                    Type.Literal('omnichannel_subscription_item_dunning_started'),
                    Type.Literal('omnichannel_subscription_item_dunning_expired'),
                    Type.Literal('rule_created'),
                    Type.Literal('rule_updated'),
                    Type.Literal('rule_deleted'),
                    Type.Literal('record_purchase_failed'),
                    Type.Literal('omnichannel_subscription_item_change_scheduled'),
                    Type.Literal('omnichannel_subscription_item_scheduled_change_removed'),
                    Type.Literal('omnichannel_subscription_item_reactivated'),
                    Type.Literal('sales_order_created'),
                    Type.Literal('sales_order_updated'),
                    Type.Literal('omnichannel_subscription_item_changed'),
                    Type.Literal('omnichannel_subscription_item_paused'),
                    Type.Literal('omnichannel_subscription_item_resumed'),
                    Type.Literal('omnichannel_one_time_order_created'),
                    Type.Literal('omnichannel_one_time_order_item_cancelled'),
                    Type.Literal('usage_file_ingested'),
                    Type.Literal('omnichannel_subscription_item_pause_scheduled'),
                    Type.Literal('omnichannel_subscription_moved_in'),
                    Type.Literal('omnichannel_transaction_created'),
                    Type.Literal('alert_status_changed'),
                    Type.Literal('omnichannel_subscription_item_updated'),
                    Type.Literal('omnichannel_subscription_item_recovered'),
                    Type.Literal('price_ramp_created'),
                    Type.Literal('price_ramp_updated'),
                    Type.Literal('price_ramp_deleted'),
                    Type.Literal('omnichannel_subscription_item_mrr_updated'),
                    Type.Literal('ledger_account_balance_updated'),
                    Type.Literal('grant_blocks_created'),
                    Type.Literal('grant_blocks_updated'),
                    Type.Literal('ledger_updated'),
                    Type.Literal('business_rule_created'),
                    Type.Literal('business_rule_updated'),
                    Type.Literal('business_rule_activated'),
                    Type.Literal('business_rule_deactivated'),
                    Type.Literal('business_rule_deleted'),
                    Type.Literal('business_rule_released'),
                    Type.Literal('vault_token_created'),
                    Type.Literal('vault_token_updated'),
                    Type.Literal('vault_token_deleted'),
                    Type.Literal('chargeback_initiated'),
                    Type.Literal('chargeback_won'),
                    Type.Literal('chargeback_lost'),
                    Type.Literal('business_ruleset_created'),
                    Type.Literal('business_ruleset_updated'),
                    Type.Literal('business_ruleset_activated'),
                    Type.Literal('business_ruleset_deactivated'),
                    Type.Literal('business_ruleset_deleted'),
                    Type.Literal('collections_reminder_sequence_created'),
                    Type.Literal('collections_reminder_sequence_paused'),
                    Type.Literal('collections_reminder_sequence_resumed'),
                    Type.Literal('collections_reminder_sequence_completed'),
                    Type.Literal('collections_payment_promise_created'),
                    Type.Literal('collections_payment_promise_updated'),
                    Type.Literal('collections_payment_promise_fulfilled'),
                    Type.Literal('collections_payment_promise_cancelled'),
                    Type.Literal('collections_payment_promise_broken'),
                    Type.Literal('collections_dispute_created'),
                    Type.Literal('collections_dispute_updated'),
                    Type.Literal('collections_dispute_resolved'),
                    Type.Literal('collections_dispute_withdrawn'),
                    Type.Literal('email_message_received'),
                    Type.Literal('private_note_added'),
                  ],
                  { examples: [null], deprecated: false },
                ),
                {
                  description:
                    'A list of event types that trigger this webhook.  \n**Note**\nIf this field is left empty, the webhook will enable [all event types](/docs/api/webhook_endpoints) by default.\n',
                  examples: [null],
                  deprecated: false,
                },
              ),
            ),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
