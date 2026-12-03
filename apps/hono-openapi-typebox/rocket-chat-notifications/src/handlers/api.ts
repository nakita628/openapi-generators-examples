import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AuthorizationErrorResponse, TrueSuccessResponse } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    banners: Type.Optional(Type.Array(Type.Object({}))),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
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
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator('query', toStandardSchemaV1(Type.Object({ platform: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    banners: Type.Optional(Type.Array(Type.Object({}))),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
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
    validator('query', toStandardSchemaV1(Type.Object({ platform: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          bannerId: Type.String({
            description: 'The banner ID that you want to dismiss.',
            examples: ['ByehQjC44FwMeiLbX'],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    data: Type.Optional(
                      Type.Object({
                        message: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            rid: Type.Optional(Type.String()),
                            msg: Type.Optional(Type.String()),
                            ts: Type.Optional(Type.String()),
                            u: Type.Optional(
                              Type.Object({
                                _id: Type.Optional(Type.String()),
                                username: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            urls: Type.Optional(Type.Array(Type.Object({}))),
                            mentions: Type.Optional(Type.Array(Type.Object({}))),
                            channels: Type.Optional(Type.Array(Type.Object({}))),
                            md: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  type: Type.Optional(Type.String()),
                                  value: Type.Optional(
                                    Type.Array(
                                      Type.Object({
                                        type: Type.Optional(Type.String()),
                                        value: Type.Optional(Type.String()),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            _updatedAt: Type.Optional(Type.String()),
                          }),
                        ),
                        notification: Type.Optional(
                          Type.Object({
                            from: Type.Optional(Type.String()),
                            badge: Type.Optional(Type.Integer()),
                            sound: Type.Optional(Type.String()),
                            priority: Type.Optional(Type.Integer()),
                            title: Type.Optional(Type.String()),
                            text: Type.Optional(Type.String()),
                            payload: Type.Optional(
                              Type.Object({
                                host: Type.Optional(Type.String()),
                                messageId: Type.Optional(Type.String()),
                                notificationType: Type.Optional(Type.String()),
                                rid: Type.Optional(Type.String()),
                                sender: Type.Optional(
                                  Type.Object({
                                    _id: Type.Optional(Type.String()),
                                    username: Type.Optional(Type.String()),
                                    name: Type.Optional(Type.String()),
                                  }),
                                ),
                                senderName: Type.Optional(Type.String()),
                                type: Type.Optional(Type.String()),
                                name: Type.Optional(Type.String()),
                              }),
                            ),
                            userId: Type.Optional(Type.String()),
                            notId: Type.Optional(Type.Integer()),
                            gcm: Type.Optional(
                              Type.Object({
                                style: Type.Optional(Type.String()),
                                image: Type.Optional(Type.String()),
                              }),
                            ),
                            apn: Type.Optional(
                              Type.Object({ category: Type.Optional(Type.String()) }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                  }),
                ),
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
    validator('query', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    result: Type.Optional(
                      Type.Object({
                        tokenType: Type.Optional(
                          Type.String({ description: 'The token type: `apn`, `gcm`, or `voip`.' }),
                        ),
                        tokenValue: Type.Optional(
                          Type.String({ description: 'The device token.' }),
                        ),
                        appName: Type.Optional(Type.String()),
                        userId: Type.Optional(Type.String()),
                        enabled: Type.Optional(Type.Boolean()),
                        createdAt: Type.Optional(Type.String()),
                        _updatedAt: Type.Optional(Type.String()),
                        _id: Type.Optional(Type.String()),
                      }),
                    ),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Type.String({ description: 'Optional existing push token document ID to update.' }),
          ),
          type: Type.String({ description: 'The possible values are `apn` or `gcm`.' }),
          value: Type.String({ description: 'The token value.' }),
          appName: Type.String({
            description: 'The name of the application to associate the token with.',
          }),
          voipToken: Type.Optional(
            Type.String({
              description:
                'Optional iOS VoIP (PushKit) token. Stored as a separate document; not returned in the response.',
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                  }),
                ),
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    validator('json', toStandardSchemaV1(Type.Object({ token: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    pushGatewayEnabled: Type.Optional(Type.Boolean()),
                    defaultPushGateway: Type.Optional(Type.Boolean()),
                    success: Type.Optional(Type.Boolean()),
                  }),
                ),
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    tokensCount: Type.Integer({
                      description: 'The number of devices to which the test notification was sent.',
                    }),
                    message: Type.String({
                      description: 'The translation key for the test result message.',
                    }),
                    params: Type.Array(Type.Integer(), {
                      description: 'Values used to format the translated result message.',
                    }),
                    success: Type.Boolean(),
                  }),
                ),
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
