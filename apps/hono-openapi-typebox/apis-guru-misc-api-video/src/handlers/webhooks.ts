import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BadRequestSchema,
  NotFoundSchema,
  WebhookSchema,
  WebhooksCreatePayloadSchema,
  WebhooksListResponseSchema,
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
        'Requests to this endpoint return a list of your webhooks (with all their details). You can filter what the webhook list that the API returns using the parameters described below.',
      operationId: 'LIST-webhooks',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    data: [
                      {
                        createdAt: '2021-01-08T14:12:18.000+00:00',
                        events: ['video.encoding.quality.completed'],
                        url: 'http://clientnotificationserver.com/notif?myquery=query',
                        webhookId: 'webhook_XXXXXXXXXXXXXXX',
                      },
                      {
                        createdAt: '2021-01-12T12:12:12.000+00:00',
                        events: ['video.encoding.quality.completed'],
                        url: 'http://clientnotificationserver.com/notif?myquery=query2',
                        webhookId: 'webhook_XXXXXXXXXYYYYYY',
                      },
                    ],
                    pagination: {
                      currentPage: 1,
                      currentPageItems: 11,
                      itemsTotal: 11,
                      links: [
                        { rel: 'self', uri: 'https://ws.api.video/webhooks?currentPage=1' },
                        { rel: 'first', uri: 'https://ws.api.video/webhooks?currentPage=1' },
                        { rel: 'last', uri: 'https://ws.api.video/webhooks?currentPage=1' },
                      ],
                      pageSize: 25,
                      pagesTotal: 1,
                    },
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WebhooksListResponseSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'List all webhooks',
      tags: ['Webhooks'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          events: Type.Optional(Type.String()),
          currentPage: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
        'Webhooks can push notifications to your server, rather than polling api.video for changes. We currently offer four events: \n* ```video.encoding.quality.completed```  When a new video is uploaded into your account, it will be encoded into several different HLS sizes/bitrates.  When each version is encoded, your webhook will get a notification.  It will look like ```{ \\"type\\": \\"video.encoding.quality.completed\\", \\"emittedAt\\": \\"2021-01-29T16:46:25.217+01:00\\", \\"videoId\\": \\"viXXXXXXXX\\", \\"encoding\\": \\"hls\\", \\"quality\\": \\"720p\\"} ```. This request says that the 720p HLS encoding was completed.\n* ```live-stream.broadcast.started```  When a livestream begins broadcasting, the broadcasting parameter changes from false to true, and this webhook fires.\n* ```live-stream.broadcast.ended```  This event fores when the livestream has finished broadcasting, and the broadcasting parameter flips from false to true.\n* ```video.source.recorded```  This event is similar to ```video.encoding.quality.completed```, but tells you if a livestream has been recorded as a VOD.',
      operationId: 'POST-webhooks',
      responses: {
        '201': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    createdAt: '2021-01-08T14:12:18.000+00:00',
                    events: ['video.encoding.quality.completed'],
                    url: 'http://clientnotificationserver.com/notif?myquery=query',
                    webhookId: 'webhook_XXXXXXXXXXXXXXX',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WebhookSchema)),
            },
          },
          description: 'Created',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    events: 'This attribute is required.',
                    name: 'events',
                    problems: [
                      {
                        name: 'events',
                        title: 'This attribute is required.',
                        type: 'https://docs.api.video/docs/attributerequired',
                      },
                      {
                        name: 'url',
                        title: 'This attribute is required.',
                        type: 'https://docs.api.video/docs/attributerequired',
                      },
                      {
                        name: 'events',
                        title: 'This attribute must be an array.',
                        type: 'https://docs.api.video/docs/attributeinvalid',
                      },
                    ],
                    status: 400,
                    type: 'https://docs.api.video/docs/attributerequired',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(BadRequestSchema)),
            },
          },
          description: 'Bad Request',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Create Webhook',
      tags: ['Webhooks'],
    }),
    validator('json', toStandardSchemaV1(WebhooksCreatePayloadSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:webhookId',
    describeRoute({
      description: 'This call provides the same JSON information provided on Webjhook creation.',
      operationId: 'GET-Webhook',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    createdAt: '2021-01-08T14:12:18.000+00:00',
                    events: ['video.encoding.quality.completed'],
                    url: 'http://clientnotificationserver.com/notif?myquery=query',
                    webhookId: 'webhook_XXXXXXXXXXXXXXX',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(WebhookSchema)),
            },
          },
          description: 'Success',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Show Webhook details',
      tags: ['Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhookId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:webhookId',
    describeRoute({
      description: 'This endpoint will delete the indicated webhook.',
      operationId: 'DELETE-webhook',
      responses: {
        '204': { description: 'No Content' },
        '404': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    name: 'webhookId',
                    status: 404,
                    title: 'The requested resource was not found.',
                    type: 'https://docs.api.video/docs/resourcenot_found',
                  },
                },
              },
              schema: resolver(toStandardSchemaV1(NotFoundSchema)),
            },
          },
          description: 'Not Found',
        },
      },
      security: [{ bearerAuth: [] }],
      summary: 'Delete a Webhook',
      tags: ['Webhooks'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ webhookId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
