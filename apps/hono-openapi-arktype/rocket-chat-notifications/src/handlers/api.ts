import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              schema: resolver(type({ 'banners?': type(type({})).array(), 'success?': 'boolean' })),
              examples: { 'Success Example': { value: { banners: [], success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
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
    validator('param', type({ id: 'string' })),
    validator('query', type({ platform: 'string' })),
    validator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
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
              schema: resolver(type({ 'banners?': type(type({})).array(), 'success?': 'boolean' })),
              examples: { 'Success Example': { value: { banners: [], success: true } } },
            },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': {
              schema: resolver(
                type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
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
    validator('query', type({ platform: 'string' })),
    validator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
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
                type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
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
    validator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    validator(
      'json',
      type({ bannerId: type('string').describe('The banner ID that you want to dismiss.') }),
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
                type({
                  'data?': type({
                    'message?': type({
                      '_id?': 'string',
                      'rid?': 'string',
                      'msg?': 'string',
                      'ts?': 'string',
                      'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
                      'urls?': type(type({})).array(),
                      'mentions?': type(type({})).array(),
                      'channels?': type(type({})).array(),
                      'md?': type(
                        type({
                          'type?': 'string',
                          'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
                        }),
                      ).array(),
                      '_updatedAt?': 'string',
                    }),
                    'notification?': type({
                      'from?': 'string',
                      'badge?': 'number.integer',
                      'sound?': 'string',
                      'priority?': 'number.integer',
                      'title?': 'string',
                      'text?': 'string',
                      'payload?': type({
                        'host?': 'string',
                        'messageId?': 'string',
                        'notificationType?': 'string',
                        'rid?': 'string',
                        'sender?': type({
                          '_id?': 'string',
                          'username?': 'string',
                          'name?': 'string',
                        }),
                        'senderName?': 'string',
                        'type?': 'string',
                        'name?': 'string',
                      }),
                      'userId?': 'string',
                      'notId?': 'number.integer',
                      'gcm?': type({ 'style?': 'string', 'image?': 'string' }),
                      'apn?': type({ 'category?': 'string' }),
                    }),
                  }),
                  'success?': 'boolean',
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
              schema: resolver(type({ 'success?': 'boolean', 'error?': 'string' })),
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
    validator('query', type({ id: 'string' })),
    validator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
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
                type({
                  'result?': type({
                    'tokenType?': type('string').describe(
                      'The token type: `apn`, `gcm`, or `voip`.',
                    ),
                    'tokenValue?': type('string').describe('The device token.'),
                    'appName?': 'string',
                    'userId?': 'string',
                    'enabled?': 'boolean',
                    'createdAt?': 'string',
                    '_updatedAt?': 'string',
                    '_id?': 'string',
                  }),
                  'success?': 'boolean',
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
                type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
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
    validator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    validator(
      'json',
      type({
        'id?': type('string').describe('Optional existing push token document ID to update.'),
        type: type('string').describe('The possible values are `apn` or `gcm`.'),
        value: type('string').describe('The token value.'),
        appName: type('string').describe(
          'The name of the application to associate the token with.',
        ),
        'voipToken?': type('string').describe(
          'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
        ),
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
                type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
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
    validator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    validator('json', type({ 'token?': 'string' })),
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
                type({
                  'pushGatewayEnabled?': 'boolean',
                  'defaultPushGateway?': 'boolean',
                  'success?': 'boolean',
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
    validator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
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
                type({
                  tokensCount: type('number.integer').describe(
                    'The number of devices to which the test notification was sent.',
                  ),
                  message: type('string').describe(
                    'The translation key for the test result message.',
                  ),
                  params: type('number.integer[]').describe(
                    'Values used to format the translated result message.',
                  ),
                  success: 'boolean',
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
    validator('header', type({ 'x-auth-token': 'string', 'x-user-id': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
