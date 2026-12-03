import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AuthorizationErrorResponse, TrueSuccessResponse } from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/banners/:id',
    describeRoute({
      summary: 'Get Banner by ID',
      tags: ['Banners'],
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  banners: z.array(z.object({})).exactOptional(),
                  success: z.boolean().exactOptional(),
                }),
              ),
              examples: { 'Success Example': { value: { banners: [], success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean().exactOptional(),
                  error: z.string().exactOptional(),
                  errorType: z.string().exactOptional(),
                }),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'platform' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-banners-id',
      description: 'Gets the banner to be shown to the authenticated user.',
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ platform: z.string() })),
    validator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/banners',
    describeRoute({
      summary: 'Get Banners',
      operationId: 'get-api-v1-banners',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  banners: z.array(z.object({})).exactOptional(),
                  success: z.boolean().exactOptional(),
                }),
              ),
              examples: { 'Success Example': { value: { banners: [], success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean().exactOptional(),
                  error: z.string().exactOptional(),
                  errorType: z.string().exactOptional(),
                }),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'platform' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description: 'Gets the banners to be shown to the authenticated user.',
      tags: ['Banners'],
    }),
    validator('query', z.object({ platform: z.string() })),
    validator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/banners.dismiss',
    describeRoute({
      summary: 'Dismiss a Banner',
      operationId: 'post-api-v1-banners.dismiss',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean().exactOptional(),
                  error: z.string().exactOptional(),
                  errorType: z.string().exactOptional(),
                }),
              ),
              examples: {
                'Invalid Params': {
                  value: {
                    success: false,
                    error: "must have required property 'bannerId' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      tags: ['Banners'],
    }),
    validator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    validator(
      'json',
      z.object({
        bannerId: z
          .string()
          .meta({
            description: 'The banner ID that you want to dismiss.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push.get',
    describeRoute({
      summary: 'Get Push Notification',
      operationId: 'get-api-v1-push.get',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  data: z
                    .object({
                      message: z
                        .object({
                          _id: z.string().exactOptional(),
                          rid: z.string().exactOptional(),
                          msg: z.string().exactOptional(),
                          ts: z.string().exactOptional(),
                          u: z
                            .object({
                              _id: z.string().exactOptional(),
                              username: z.string().exactOptional(),
                              name: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          urls: z.array(z.object({})).exactOptional(),
                          mentions: z.array(z.object({})).exactOptional(),
                          channels: z.array(z.object({})).exactOptional(),
                          md: z
                            .array(
                              z.object({
                                type: z.string().exactOptional(),
                                value: z
                                  .array(
                                    z.object({
                                      type: z.string().exactOptional(),
                                      value: z.string().exactOptional(),
                                    }),
                                  )
                                  .exactOptional(),
                              }),
                            )
                            .exactOptional(),
                          _updatedAt: z.string().exactOptional(),
                        })
                        .exactOptional(),
                      notification: z
                        .object({
                          from: z.string().exactOptional(),
                          badge: z.int().exactOptional(),
                          sound: z.string().exactOptional(),
                          priority: z.int().exactOptional(),
                          title: z.string().exactOptional(),
                          text: z.string().exactOptional(),
                          payload: z
                            .object({
                              host: z.string().exactOptional(),
                              messageId: z.string().exactOptional(),
                              notificationType: z.string().exactOptional(),
                              rid: z.string().exactOptional(),
                              sender: z
                                .object({
                                  _id: z.string().exactOptional(),
                                  username: z.string().exactOptional(),
                                  name: z.string().exactOptional(),
                                })
                                .exactOptional(),
                              senderName: z.string().exactOptional(),
                              type: z.string().exactOptional(),
                              name: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          userId: z.string().exactOptional(),
                          notId: z.int().exactOptional(),
                          gcm: z
                            .object({
                              style: z.string().exactOptional(),
                              image: z.string().exactOptional(),
                            })
                            .exactOptional(),
                          apn: z.object({ category: z.string().exactOptional() }).exactOptional(),
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                  success: z.boolean().exactOptional(),
                }),
              ),
              examples: {
                'Success Example': {
                  value: {
                    data: {
                      message: {
                        _id: 'WkbwSntxt8D3jLp8G',
                        rid: 'iu7jtPAhvEeAS5tNq',
                        msg: 'fsfs',
                        ts: '2021-10-22T14:29:23.581Z',
                        u: { _id: 'd26x6zSkaPSe5gCyy', username: 'rodriq', name: 'Rodriq' },
                        urls: [],
                        mentions: [],
                        channels: [],
                        md: [{ type: 'PARAGRAPH', value: [{ type: 'PLAIN_TEXT', value: 'fsfs' }] }],
                        _updatedAt: '2021-10-22T14:29:23.603Z',
                      },
                      notification: {
                        from: 'push',
                        badge: 2,
                        sound: 'default',
                        priority: 10,
                        title: '#vb',
                        text: 'rodriq: fsfs',
                        payload: {
                          host: 'http://localhost:3000/',
                          messageId: 'WkbwSntxt8D3jLp8G',
                          notificationType: 'message',
                          rid: 'iu7jtPAhvEeAS5tNq',
                          sender: { _id: 'd26x6zSkaPSe5gCyy', username: 'rodriq', name: 'Rodriq' },
                          senderName: 'rodriq',
                          type: 'c',
                          name: 'vb',
                        },
                        userId: 'd26x6zSkaPSe5gCyy',
                        notId: 654494840,
                        gcm: {
                          style: 'inbox',
                          image: 'http://localhost:3000/images/logo/android-chrome-192x192.png',
                        },
                        apn: { category: 'MESSAGE' },
                      },
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean().exactOptional(),
                  error: z.string().exactOptional(),
                }),
              ),
              examples: {
                Example: { value: { success: false, error: "Match error: Missing key 'id'" } },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description:
        'Get push notification for a message.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|3.5.0            | Added       |',
      tags: ['Push Notifications'],
    }),
    validator('query', z.object({ id: z.string() })),
    validator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push.token',
    describeRoute({
      summary: 'Create Push Token',
      operationId: 'post-api-v1-push.token',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  result: z
                    .object({
                      tokenType: z
                        .string()
                        .meta({ description: 'The token type: `apn`, `gcm`, or `voip`.' })
                        .exactOptional(),
                      tokenValue: z
                        .string()
                        .meta({ description: 'The device token.' })
                        .exactOptional(),
                      appName: z.string().exactOptional(),
                      userId: z.string().exactOptional(),
                      enabled: z.boolean().exactOptional(),
                      createdAt: z.string().exactOptional(),
                      _updatedAt: z.string().exactOptional(),
                      _id: z.string().exactOptional(),
                    })
                    .exactOptional(),
                  success: z.boolean().exactOptional(),
                }),
              ),
              examples: {
                'Success Example': {
                  value: {
                    result: {
                      tokenType: 'gcm',
                      tokenValue: 'TOKEN',
                      appName: 'RocketAPP',
                      userId: '52d5Rw8LT3TeDa59Z',
                      enabled: true,
                      createdAt: '2018-09-11T18:22:55.006Z',
                      _updatedAt: '2018-09-11T18:22:55.006Z',
                      _id: 'DMMjKG2hFoLvM2hk7',
                    },
                    success: true,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean().exactOptional(),
                  error: z.string().exactOptional(),
                  errorType: z.string().exactOptional(),
                }),
              ),
              examples: {
                'Invalid Token Param': {
                  value: {
                    success: false,
                    error: "must have required property 'type' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      tags: ['Push Notifications'],
      description:
        '### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|9.0.0   | Changed response to flat `tokenType` and `tokenValue`.       |\n|0.60.0            | Added       |',
    }),
    validator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    validator(
      'json',
      z.object({
        id: z
          .string()
          .meta({ description: 'Optional existing push token document ID to update.' })
          .exactOptional(),
        type: z.string().meta({ description: 'The possible values are `apn` or `gcm`.' }),
        value: z.string().meta({ description: 'The token value.' }),
        appName: z
          .string()
          .meta({ description: 'The name of the application to associate the token with.' }),
        voipToken: z
          .string()
          .meta({
            description:
              'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/push.token',
    describeRoute({
      summary: 'Delete Push Token',
      operationId: 'delete-api-v1-push.token',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  success: z.boolean().exactOptional(),
                  error: z.string().exactOptional(),
                  errorType: z.string().exactOptional(),
                }),
              ),
              examples: {
                'Invalid Token Parameter': {
                  value: {
                    success: false,
                    error: "must have required property 'token' [error-invalid-params]",
                    errorType: 'error-invalid-params',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description:
        'Removes push token from the workspace.\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|0.60.0            | Added       |',
      tags: ['Push Notifications'],
    }),
    validator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    validator('json', z.object({ token: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/push.info',
    describeRoute({
      summary: 'Get Push Info',
      tags: ['Push Notifications'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  pushGatewayEnabled: z.boolean().exactOptional(),
                  defaultPushGateway: z.boolean().exactOptional(),
                  success: z.boolean().exactOptional(),
                }),
              ),
              examples: {
                'Example 1': {
                  value: { pushGatewayEnabled: true, defaultPushGateway: true, success: true },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'get-api-v1-push.info',
      description: 'This endpoint returns the status of push gateway in your workspace.',
    }),
    validator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/push.test',
    describeRoute({
      summary: 'Test Push Notifications',
      tags: ['Push Notifications'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  tokensCount: z
                    .int()
                    .meta({
                      description: 'The number of devices to which the test notification was sent.',
                    }),
                  message: z
                    .string()
                    .meta({ description: 'The translation key for the test result message.' }),
                  params: z
                    .array(z.int())
                    .meta({ description: 'Values used to format the translated result message.' }),
                  success: z.boolean(),
                }),
              ),
              examples: {
                'Example 1': {
                  value: {
                    tokensCount: 1,
                    message: 'Your_push_was_sent_to_s_devices',
                    params: [1],
                    success: true,
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      operationId: 'post-api-v1-push.test',
      description:
        'Use this endpoint to test the push notifications configuration. The response indicates how many registered devices received the test notification.\n\nTo test successfully, make sure that you have logged into the workspace on the Rocket.Chat mobile app. By default, one request is allowed every 1000 milliseconds.\n\n**Permission required**:\n- `test-push-notifications`\n\n### Changelog\n| Version      | Description |\n| ---------------- | ------------|\n|8.8.0            | Added the `message` and `params` response fields. |',
    }),
    validator('header', z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
