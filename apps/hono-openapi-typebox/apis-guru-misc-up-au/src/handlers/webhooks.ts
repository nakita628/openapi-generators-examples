import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  GetWebhookResponseSchema,
  ListWebhookDeliveryLogsResponseSchema,
  ListWebhooksResponseSchema,
  WebhookEventCallbackSchema,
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

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    describeRoute({
      description:
        'Retrieve a list of configured webhooks. The returned list is\n[paginated](#pagination) and can be scrolled by following the `next`\nand `prev` links where present. Results are ordered oldest first to\nnewest last.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListWebhooksResponseSchema)),
            },
          },
          description: 'Successful Response',
          'x-up:example': {
            request: {
              headers: { Authorization: 'Bearer up:demo:Id50WZYXl1n7Pb7o' },
              pathParameters: {},
              payload: null,
              queryParameters: { 'page[size]': 1 },
            },
            response: {
              data: [
                {
                  attributes: {
                    createdAt: '2022-01-11T14:50:43+11:00',
                    description: 'Webhook number 1',
                    url: 'http://example.com/webhook-1',
                  },
                  id: 'dcb32837-b686-42eb-82a9-2c173b5b3ee4',
                  links: {
                    self: 'https://api.up.com.au/api/v1/webhooks/dcb32837-b686-42eb-82a9-2c173b5b3ee4',
                  },
                  relationships: {
                    logs: {
                      links: {
                        related:
                          'https://api.up.com.au/api/v1/webhooks/dcb32837-b686-42eb-82a9-2c173b5b3ee4/logs',
                      },
                    },
                  },
                  type: 'webhooks',
                },
              ],
              links: {
                next: 'https://api.up.com.au/api/v1/webhooks?page%5Bafter%5D=WyIyMDIyLTAxLTExVDAzOjUwOjQzLjc1OTEyMzAwMFoiLCJkY2IzMjgzNy1iNjg2LTQyZWItODJhOS0yYzE3M2I1YjNlZTQiXQ%3D%3D&page%5Bsize%5D=1',
                prev: null,
              },
            },
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'List webhooks',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    describeRoute({
      description:
        'Create a new webhook with a given URL. The URL will receive webhook\nevents as JSON-encoded `POST` requests. The URL must respond with a HTTP\n`200` status on success.\n\nThere is currently a limit of 10 webhooks at any given time. Once this\nlimit is reached, existing webhooks will need to be deleted before new\nwebhooks can be created.\n\nEvent delivery is retried with exponential backoff if the URL is\nunreachable or it does not respond with a `200` status. The response\nincludes a `secretKey` attribute, which is used to sign requests sent to\nthe webhook URL. It will not be returned from any other endpoints within\nthe Up API. If the `secretKey` is lost, simply create a new webhook with\nthe same URL, capture its `secretKey` and then delete the original\nwebhook. See [Handling webhook events](#callback_post_webhookURL) for\ndetails on how to process webhook events.\n\nIt is probably a good idea to test the webhook by\n[sending it a `PING` event](#post_webhooks_webhookId_ping) after creating\nit.\n',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreateWebhookResponseSchema)),
            },
          },
          description: 'Created',
          'x-up:example': {
            request: {
              headers: {
                Authorization: 'Bearer up:demo:Q8zq1dRpYtsGeGHE',
                'Content-Type': 'application/json',
              },
              pathParameters: {},
              payload: {
                data: {
                  attributes: { description: 'Example webhook', url: 'http://example.com/webhook' },
                },
              },
              queryParameters: {},
            },
            response: {
              data: {
                attributes: {
                  createdAt: '2022-01-13T14:50:44+11:00',
                  description: 'Example webhook',
                  secretKey: '5l2wSJIvC01gD2W2GZ6XPHN7SEg2cXUWWKf7xiVLdk0Qsmuu9NHDmNV3M5DxVDg6',
                  url: 'http://example.com/webhook',
                },
                id: '4229772e-3558-46c9-8df1-526b7c0632bc',
                links: {
                  self: 'https://api.up.com.au/api/v1/webhooks/4229772e-3558-46c9-8df1-526b7c0632bc',
                },
                relationships: {
                  logs: {
                    links: {
                      related:
                        'https://api.up.com.au/api/v1/webhooks/4229772e-3558-46c9-8df1-526b7c0632bc/logs',
                    },
                  },
                },
                type: 'webhooks',
              },
            },
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'Create webhook',
      tags: ['Webhooks'],
    }),
    validator('json', toStandardSchemaV1(CreateWebhookRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id',
    describeRoute({
      description: 'Retrieve a specific webhook by providing its unique identifier.\n',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(GetWebhookResponseSchema)) },
          },
          description: 'Successful Response',
          'x-up:example': {
            request: {
              headers: { Authorization: 'Bearer up:demo:6qAFUokK7x5aUTSL' },
              pathParameters: { id: '4485694d-d057-4e7f-879c-0886d2092a71' },
              payload: null,
              queryParameters: {},
            },
            response: {
              data: {
                attributes: {
                  createdAt: '2022-01-12T14:50:46+11:00',
                  description: 'Webhook number 2',
                  url: 'http://example.com/webhook-2',
                },
                id: '4485694d-d057-4e7f-879c-0886d2092a71',
                links: {
                  self: 'https://api.up.com.au/api/v1/webhooks/4485694d-d057-4e7f-879c-0886d2092a71',
                },
                relationships: {
                  logs: {
                    links: {
                      related:
                        'https://api.up.com.au/api/v1/webhooks/4485694d-d057-4e7f-879c-0886d2092a71/logs',
                    },
                  },
                },
                type: 'webhooks',
              },
            },
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'Retrieve webhook',
      tags: ['Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id',
    describeRoute({
      description:
        'Delete a specific webhook by providing its unique identifier. Once\ndeleted, webhook events will no longer be sent to the configured URL.\n',
      responses: {
        '204': {
          description: 'Deleted',
          'x-up:example': {
            request: {
              headers: { Authorization: 'Bearer up:demo:DSduRSY7s3nReT16' },
              pathParameters: { id: 'b2daaed4-4403-44fd-acec-9f9b8ceba5d9' },
              payload: null,
              queryParameters: {},
            },
            response: null,
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'Delete webhook',
      tags: ['Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId/logs',
    describeRoute({
      description:
        'Retrieve a list of delivery logs for a webhook by providing its unique\nidentifier. This is useful for analysis and debugging purposes. The\nreturned list is [paginated](#pagination) and can be scrolled by\nfollowing the `next` and `prev` links where present. Results are ordered\nnewest first to oldest last. Logs may be automatically purged after a\nperiod of time.\n',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListWebhookDeliveryLogsResponseSchema)),
            },
          },
          description: 'Successful response',
          'x-up:example': {
            request: {
              headers: { Authorization: 'Bearer up:demo:TONkbYAMSJJAbHbp' },
              pathParameters: { webhookId: '117454bf-46ad-4be9-be0f-cadabf14e2c9' },
              payload: null,
              queryParameters: { 'page[size]': 1 },
            },
            response: {
              data: [
                {
                  attributes: {
                    createdAt: '2022-01-12T14:51:50+11:00',
                    deliveryStatus: 'DELIVERED',
                    request: {
                      body: '{"data":{"type":"webhook-events","id":"2347d5a4-78c8-47f8-b858-6a6f7ed8cd10","attributes":{"eventType":"TRANSACTION_CREATED","createdAt":"2022-01-12T14:51:50+11:00"},"relationships":{"webhook":{"data":{"type":"webhooks","id":"117454bf-46ad-4be9-be0f-cadabf14e2c9"},"links":{"related":"https://api.up.com.au/api/v1/webhooks/117454bf-46ad-4be9-be0f-cadabf14e2c9"}},"transaction":{"data":{"type":"transactions","id":"346eeb5b-43ba-4a5b-a747-667d72bef559"},"links":{"related":"https://api.up.com.au/api/v1/transactions/346eeb5b-43ba-4a5b-a747-667d72bef559"}}}}}',
                    },
                    response: { body: '{"ok":true}', statusCode: 200 },
                  },
                  id: '2482a02f-ebec-42a0-a09f-eb15843378d9',
                  relationships: {
                    webhookEvent: {
                      data: { id: '2347d5a4-78c8-47f8-b858-6a6f7ed8cd10', type: 'webhook-events' },
                    },
                  },
                  type: 'webhook-delivery-logs',
                },
              ],
              links: {
                next: 'https://api.up.com.au/api/v1/webhooks/117454bf-46ad-4be9-be0f-cadabf14e2c9/logs?page%5Bafter%5D=WyIyMDIyLTAxLTEyVDAzOjUxOjUwLjYyNTgwODAwMFoiLCIyNDgyYTAyZi1lYmVjLTQyYTAtYTA5Zi1lYjE1ODQzMzc4ZDkiXQ%3D%3D&page%5Bsize%5D=1',
                prev: null,
              },
            },
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'List webhook logs',
      tags: ['Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhookId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'page[size]': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/:webhookId/ping',
    describeRoute({
      description:
        'Send a `PING` event to a webhook by providing its unique identifier.\nThis is useful for testing and debugging purposes. The event is delivered\nasynchronously and its data is returned in the response to this request.\n',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(WebhookEventCallbackSchema)),
            },
          },
          description: 'Successful response',
          'x-up:example': {
            request: {
              headers: {
                Authorization: 'Bearer up:demo:oLDKm4XoYRcboJD3',
                'Content-Type': 'application/json',
              },
              pathParameters: { webhookId: 'c673b0fa-caee-4d05-9fa6-9a76ee58f838' },
              payload: '',
              queryParameters: {},
            },
            response: {
              data: {
                attributes: { createdAt: '2022-01-13T14:50:48+11:00', eventType: 'PING' },
                id: 'f0adb047-e63e-41d7-bdba-263c38f14581',
                relationships: {
                  webhook: {
                    data: { id: 'c673b0fa-caee-4d05-9fa6-9a76ee58f838', type: 'webhooks' },
                    links: {
                      related:
                        'https://api.up.com.au/api/v1/webhooks/c673b0fa-caee-4d05-9fa6-9a76ee58f838',
                    },
                  },
                },
                type: 'webhook-events',
              },
            },
            type: 'exampleRequestResponse',
          },
        },
      },
      summary: 'Ping webhook',
      tags: ['Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhookId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
