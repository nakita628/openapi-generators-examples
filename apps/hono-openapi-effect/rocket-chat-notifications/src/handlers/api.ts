import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    banners: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    success: Schema.optionalKey(Schema.Boolean),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    banners: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                    success: Schema.optionalKey(Schema.Boolean),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ platform: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bannerId: Schema.String.annotate({
            description: 'The banner ID that you want to dismiss.',
            jsonSchemaExamples: ['ByehQjC44FwMeiLbX'],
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Struct({
                        message: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            rid: Schema.optionalKey(Schema.String),
                            msg: Schema.optionalKey(Schema.String),
                            ts: Schema.optionalKey(Schema.String),
                            u: Schema.optionalKey(
                              Schema.Struct({
                                _id: Schema.optionalKey(Schema.String),
                                username: Schema.optionalKey(Schema.String),
                                name: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            urls: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            mentions: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            channels: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                            md: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  type: Schema.optionalKey(Schema.String),
                                  value: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.Struct({
                                        type: Schema.optionalKey(Schema.String),
                                        value: Schema.optionalKey(Schema.String),
                                      }),
                                    ),
                                  ),
                                }),
                              ),
                            ),
                            _updatedAt: Schema.optionalKey(Schema.String),
                          }),
                        ),
                        notification: Schema.optionalKey(
                          Schema.Struct({
                            from: Schema.optionalKey(Schema.String),
                            badge: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            sound: Schema.optionalKey(Schema.String),
                            priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            title: Schema.optionalKey(Schema.String),
                            text: Schema.optionalKey(Schema.String),
                            payload: Schema.optionalKey(
                              Schema.Struct({
                                host: Schema.optionalKey(Schema.String),
                                messageId: Schema.optionalKey(Schema.String),
                                notificationType: Schema.optionalKey(Schema.String),
                                rid: Schema.optionalKey(Schema.String),
                                sender: Schema.optionalKey(
                                  Schema.Struct({
                                    _id: Schema.optionalKey(Schema.String),
                                    username: Schema.optionalKey(Schema.String),
                                    name: Schema.optionalKey(Schema.String),
                                  }),
                                ),
                                senderName: Schema.optionalKey(Schema.String),
                                type: Schema.optionalKey(Schema.String),
                                name: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            userId: Schema.optionalKey(Schema.String),
                            notId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            gcm: Schema.optionalKey(
                              Schema.Struct({
                                style: Schema.optionalKey(Schema.String),
                                image: Schema.optionalKey(Schema.String),
                              }),
                            ),
                            apn: Schema.optionalKey(
                              Schema.Struct({ category: Schema.optionalKey(Schema.String) }),
                            ),
                          }),
                        ),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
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
    validator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    result: Schema.optionalKey(
                      Schema.Struct({
                        tokenType: Schema.optionalKey(
                          Schema.String.annotate({
                            description: 'The token type: `apn`, `gcm`, or `voip`.',
                          }),
                        ),
                        tokenValue: Schema.optionalKey(
                          Schema.String.annotate({ description: 'The device token.' }),
                        ),
                        appName: Schema.optionalKey(Schema.String),
                        userId: Schema.optionalKey(Schema.String),
                        enabled: Schema.optionalKey(Schema.Boolean),
                        createdAt: Schema.optionalKey(Schema.String),
                        _updatedAt: Schema.optionalKey(Schema.String),
                        _id: Schema.optionalKey(Schema.String),
                      }),
                    ),
                    success: Schema.optionalKey(Schema.Boolean),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Optional existing push token document ID to update.',
            }),
          ),
          type: Schema.String.annotate({ description: 'The possible values are `apn` or `gcm`.' }),
          value: Schema.String.annotate({ description: 'The token value.' }),
          appName: Schema.String.annotate({
            description: 'The name of the application to associate the token with.',
          }),
          voipToken: Schema.optionalKey(
            Schema.String.annotate({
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    pushGatewayEnabled: Schema.optionalKey(Schema.Boolean),
                    defaultPushGateway: Schema.optionalKey(Schema.Boolean),
                    success: Schema.optionalKey(Schema.Boolean),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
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
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    tokensCount: Schema.Number.check(Schema.isInt()).annotate({
                      description: 'The number of devices to which the test notification was sent.',
                    }),
                    message: Schema.String.annotate({
                      description: 'The translation key for the test result message.',
                    }),
                    params: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                      description: 'Values used to format the translated result message.',
                    }),
                    success: Schema.Boolean,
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
