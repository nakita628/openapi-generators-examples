import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { TrueSuccessResponse, AuthorizationErrorResponse } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/v1/login',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Login with Username and Password',
      description:
        "-  Although none of the body parameters are required, it's mandatory to include  either the `user` AND `password`  or only the `resume` parameter.\n\n- To authenticate a request, you need to pass the `userId` and `authToken` values from this JSON response object as headers in the request. The `authToken` is passed as `X-Auth-Token` header, while the `userId` as `X-User-Id` header.\n\n-  If LDAP authentication is enabled, you must maintain the login in the same way as you normally do. Similarly, if 2FA is enabled for an LDAP user, everything stays the same.\n  \n### Changelog\n| Version      | Description | \n | ---------------- | ------------|\n |1.0.0            | Added `avatarUrl` property to response       |\n |0.64.0            | Added `me` property.      |\n |0.60.0            | Added      |",
      operationId: 'post-api-v1-login',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(
                      Schema.Struct({
                        authToken: Schema.optionalKey(Schema.String),
                        userId: Schema.optionalKey(Schema.String),
                        me: Schema.optionalKey(
                          Schema.Struct({
                            _id: Schema.optionalKey(Schema.String),
                            name: Schema.optionalKey(Schema.String),
                            emails: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  address: Schema.optionalKey(Schema.String),
                                  verified: Schema.optionalKey(Schema.Boolean),
                                }),
                              ),
                            ),
                            status: Schema.optionalKey(Schema.String),
                            statusConnection: Schema.optionalKey(Schema.String),
                            username: Schema.optionalKey(Schema.String),
                            utcOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                            active: Schema.optionalKey(Schema.Boolean),
                            roles: Schema.optionalKey(Schema.Array(Schema.String)),
                            settings: Schema.optionalKey(
                              Schema.Struct({ preferences: Schema.optionalKey(Schema.Struct({})) }),
                            ),
                            avatarUrl: Schema.optionalKey(Schema.String),
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'Login successful': {
                  value: {
                    status: 'success',
                    data: {
                      authToken: '9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq',
                      userId: 'aobEdbYhXfu5hkeqG',
                      me: {
                        _id: 'aYjNnig8BEAWeQzMh',
                        name: 'Rocket Cat',
                        emails: [{ address: 'rocket.cat@rocket.chat', verified: false }],
                        status: 'offline',
                        statusConnection: 'offline',
                        username: 'rocket.cat',
                        utcOffset: -3,
                        active: true,
                        roles: ['admin'],
                        settings: { preferences: {} },
                        avatarUrl: 'http://localhost:3000/avatar/test',
                      },
                    },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your user name or email.',
              jsonSchemaExamples: ['myusername'],
            }),
          ),
          password: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your pasword.',
              jsonSchemaExamples: ['my$up3erP@ssw0rd'],
            }),
          ),
          resume: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Your previously issued `authToken`.',
              jsonSchemaExamples: ['9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq'],
            }),
          ),
          code: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The 2FA code. It is required if your account has two-factor authentication enabled .',
              jsonSchemaExamples: ['2246d10'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/logout',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Logout',
      description: 'Invalidate your REST API authentication token.',
      operationId: 'post-api-v1-logout',
      responses: {
        '200': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    status: Schema.optionalKey(Schema.String),
                    data: Schema.optionalKey(
                      Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                    ),
                  }),
                ),
              ),
              examples: {
                Example: {
                  value: { status: 'success', data: { message: "You've been logged out!" } },
                },
              },
            },
          },
        },
      },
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
    '/api/v1/loginCode.redeem',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Redeem Login Code',
      description:
        'Redeems a one-time OAuth login code and returns the `loginToken` and `userId`. Use these values as the `X-Auth-Token` and `X-User-Id` headers in authenticated requests.\n\nThis endpoint does not require authentication. Each code is single-use, expires after 60 seconds, and is limited to 10 redemption requests per minute per caller.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Added       |',
      operationId: 'post-api-v1-loginCode.redeem',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    loginToken: Schema.String,
                    userId: Schema.String,
                    success: Schema.Boolean,
                  }),
                ),
              ),
              examples: {
                'Redemption successful': {
                  value: {
                    loginToken: '9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq',
                    userId: 'aobEdbYhXfu5hkeqG',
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
                'Invalid request': {
                  value: {
                    success: false,
                    error: 'must NOT have fewer than 64 characters [error-invalid-params]',
                    errorType: 'error-invalid-params',
                  },
                },
                'Invalid or expired code': {
                  value: { success: false, error: 'error-invalid-code' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.check(
              Schema.makeFilter((input) => [...input].length === 64, {
                expected: 'a string of 64 characters',
              }),
            ).annotate({
              description: 'The one-time login code issued by the server-side OAuth flow.',
              jsonSchemaExamples: [
                '4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321',
              ],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/me',
    describeRoute({
      tags: ['Authentication'],
      summary: 'Get Profile Information',
      description:
        'Quick information about the authenticated user.\n### Changelog\n | Version      | Description | \n | ---------------- | ------------|\n |1.0.0            | Added `avatarUrl` property to response       |\n |0.68.0            | Added `customFields` property.      |\n |0.48.0            | Added      |',
      operationId: 'get-api-v1-me',
      responses: {
        '200': {
          description:
            "OK \n\nThe `customFields` parameter won't be returned if it doesn't exist on the workspace.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    _id: Schema.optionalKey(Schema.String),
                    name: Schema.optionalKey(Schema.String),
                    emails: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          address: Schema.optionalKey(Schema.String),
                          verified: Schema.optionalKey(Schema.Boolean),
                        }),
                      ),
                    ),
                    status: Schema.optionalKey(Schema.String),
                    statusConnection: Schema.optionalKey(Schema.String),
                    username: Schema.optionalKey(Schema.String),
                    utcOffset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    active: Schema.optionalKey(Schema.Boolean),
                    roles: Schema.optionalKey(Schema.Array(Schema.String)),
                    settings: Schema.optionalKey(
                      Schema.Struct({
                        preferences: Schema.optionalKey(
                          Schema.Struct({
                            enableAutoAway: Schema.optionalKey(Schema.Boolean),
                            idleTimeoutLimit: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()),
                            ),
                            desktopNotificationDuration: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()),
                            ),
                            audioNotifications: Schema.optionalKey(Schema.String),
                            desktopNotifications: Schema.optionalKey(Schema.String),
                            mobileNotifications: Schema.optionalKey(Schema.String),
                            unreadAlert: Schema.optionalKey(Schema.Boolean),
                            useEmojis: Schema.optionalKey(Schema.Boolean),
                            convertAsciiEmoji: Schema.optionalKey(Schema.Boolean),
                            autoImageLoad: Schema.optionalKey(Schema.Boolean),
                            saveMobileBandwidth: Schema.optionalKey(Schema.Boolean),
                            collapseMediaByDefault: Schema.optionalKey(Schema.Boolean),
                            hideUsernames: Schema.optionalKey(Schema.Boolean),
                            hideRoles: Schema.optionalKey(Schema.Boolean),
                            hideFlexTab: Schema.optionalKey(Schema.Boolean),
                            hideAvatars: Schema.optionalKey(Schema.Boolean),
                            roomsListExhibitionMode: Schema.optionalKey(Schema.String),
                            sidebarViewMode: Schema.optionalKey(Schema.String),
                            sidebarHideAvatar: Schema.optionalKey(Schema.Boolean),
                            sidebarShowUnread: Schema.optionalKey(Schema.Boolean),
                            sidebarShowFavorites: Schema.optionalKey(Schema.Boolean),
                            sendOnEnter: Schema.optionalKey(Schema.String),
                            messageViewMode: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()),
                            ),
                            emailNotificationMode: Schema.optionalKey(Schema.String),
                            roomCounterSidebar: Schema.optionalKey(Schema.Boolean),
                            newRoomNotification: Schema.optionalKey(Schema.String),
                            newMessageNotification: Schema.optionalKey(Schema.String),
                            muteFocusedConversations: Schema.optionalKey(Schema.Boolean),
                            notificationsSoundVolume: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()),
                            ),
                          }),
                        ),
                      }),
                    ),
                    customFields: Schema.optionalKey(
                      Schema.Struct({ twitter: Schema.optionalKey(Schema.String) }),
                    ),
                    avatarUrl: Schema.optionalKey(Schema.String),
                    success: Schema.optionalKey(Schema.Boolean),
                  }),
                ),
              ),
              examples: {
                'User profile': {
                  value: {
                    _id: 'aobEdbYhXfu5hkeqG',
                    name: 'Example User',
                    emails: [{ address: 'example@example.com', verified: true }],
                    status: 'offline',
                    statusConnection: 'offline',
                    username: 'example',
                    utcOffset: 0,
                    active: true,
                    roles: ['user', 'admin'],
                    settings: {
                      preferences: {
                        enableAutoAway: false,
                        idleTimeoutLimit: 300,
                        desktopNotificationDuration: 0,
                        audioNotifications: 'mentions',
                        desktopNotifications: 'mentions',
                        mobileNotifications: 'mentions',
                        unreadAlert: true,
                        useEmojis: true,
                        convertAsciiEmoji: true,
                        autoImageLoad: true,
                        saveMobileBandwidth: true,
                        collapseMediaByDefault: false,
                        hideUsernames: false,
                        hideRoles: false,
                        hideFlexTab: false,
                        hideAvatars: false,
                        roomsListExhibitionMode: 'category',
                        sidebarViewMode: 'medium',
                        sidebarHideAvatar: false,
                        sidebarShowUnread: false,
                        sidebarShowFavorites: true,
                        sendOnEnter: 'normal',
                        messageViewMode: 0,
                        emailNotificationMode: 'all',
                        roomCounterSidebar: false,
                        newRoomNotification: 'door',
                        newMessageNotification: 'chime',
                        muteFocusedConversations: true,
                        notificationsSoundVolume: 100,
                      },
                    },
                    customFields: { twitter: '@userstwi' },
                    avatarUrl: 'http://localhost:3000/avatar/test',
                    success: true,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.enableEmail',
    describeRoute({
      tags: ['Two-Factor Authentication'],
      summary: 'Enable 2FA via Email',
      description:
        'Enable email two-factor authentication for your account. This endpoint only works if the user has at least one verified email. ',
      operationId: 'post-api-v1-users.2fa.enableEmail',
      responses: { '200': TrueSuccessResponse, '401': AuthorizationErrorResponse },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.sendEmailCode',
    describeRoute({
      summary: 'Send 2FA Email Code',
      operationId: 'post-api-v1-users.2fa.sendEmailCode',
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
                'Example 1': {
                  value: {
                    success: false,
                    error: 'emailOrUsername is required [error-parameter-required]',
                    errorType: 'error-parameter-required',
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
      description: '',
      tags: ['Two-Factor Authentication'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
            }),
          ),
          'x-user-id': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          emailOrUsername: Schema.String.annotate({
            description: 'Enter the email or username.',
            jsonSchemaExamples: ['test@email.com'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.2fa.disableEmail',
    describeRoute({
      tags: ['Two-Factor Authentication'],
      summary: 'Disable 2FA via Email',
      description: 'Disable two-factor authentication via email. The 2FA code is required.',
      operationId: 'post-api-v1-users.2fa.disableEmail',
      responses: {
        '200': TrueSuccessResponse,
        '400': {
          description:
            "TOTP Required \n\nThe 2FA code is passed as the `X-2fa-Code` query parameter.\n\nIt's important to note the **required TOTP method** returned from the response.\n\n- If it's `password`, add the hashed password of the user as the `X-2fa-Code` header parameter. \n- If it's `email`, add the 2FA code sent via email as the `X-2fa-Code` header parameter.\n- If it's `totp`, add the code from your authenticator app as the `X-2fa-Code` header parameter.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    error: Schema.optionalKey(Schema.String),
                    errorType: Schema.optionalKey(Schema.String),
                    details: Schema.optionalKey(
                      Schema.Struct({
                        method: Schema.optionalKey(Schema.String),
                        codeGenerated: Schema.optionalKey(Schema.Boolean),
                        availableMethods: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'TOTP Required': {
                  value: {
                    success: false,
                    error: 'TOTP Required [totp-required]',
                    errorType: 'totp-required',
                    details: { method: 'password', codeGenerated: false, availableMethods: [] },
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
          'x-2fa-code': Schema.String,
          'x-2fa-method': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.enableTotp',
    describeRoute({
      tags: ['Two-Factor Authentication'],
      summary: 'Enable TOTP 2FA',
      description:
        'Starts the TOTP enrollment for your own account and returns the shared `secret` and the `url` to render as a QR code in an authenticator app. Call `users.validateTotp` with a code from the app to finish the enrollment.\n\nThis endpoint requires two-factor verification, so the account owner confirms their identity with an existing second factor before a new authenticator is registered. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:enable` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
      operationId: 'post-api-v1-users.enableTotp',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      secret: Schema.String,
                      url: Schema.String,
                      success: Schema.Boolean,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['secret', 'url', 'success'].includes(key)),
                    ),
                  ),
                ),
              ),
              examples: {
                'Success Example': {
                  value: {
                    secret: 'KZ3EAT7RJVHUYQ2C',
                    url: 'otpauth://totp/Rocket.Chat:dana.reyes?secret=KZ3EAT7RJVHUYQ2C&issuer=Rocket.Chat',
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
                    details: Schema.optionalKey(
                      Schema.Struct({
                        method: Schema.optionalKey(Schema.String),
                        codeGenerated: Schema.optionalKey(Schema.Boolean),
                        availableMethods: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
                      }),
                    ),
                  }),
                ),
              ),
              examples: {
                'TOTP Required': {
                  value: {
                    success: false,
                    error: 'TOTP Required [totp-required]',
                    errorType: 'totp-required',
                    details: { method: 'password', codeGenerated: false, availableMethods: [] },
                  },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
          'x-2fa-code': Schema.String,
          'x-2fa-method': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.validateTotp',
    describeRoute({
      tags: ['Two-Factor Authentication'],
      summary: 'Validate TOTP Code',
      description:
        'Finishes the TOTP enrollment started with `users.enableTotp` by validating a code from the authenticator app, and returns the backup `codes` for the account. The other login tokens of the account are rotated, except personal access tokens.\n\nThis endpoint requires two-factor verification. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:validateTempToken` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
      operationId: 'post-api-v1-users.validateTotp',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      codes: Schema.Array(Schema.String).annotate({
                        description: 'The backup codes of the account.',
                      }),
                      success: Schema.Boolean,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['codes', 'success'].includes(key)),
                    ),
                  ),
                ),
              ),
              examples: {
                'Success Example': { value: { codes: ['3f7a1c9d', '90b2e4a6'], success: true } },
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
                'Invalid code': {
                  value: { success: false, error: '[invalid-totp]', errorType: 'invalid-totp' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
          'x-2fa-code': Schema.String,
          'x-2fa-method': Schema.String,
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.annotate({
              description: 'The code shown by the authenticator app for the account.',
              jsonSchemaExamples: ['482913'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.disableTotp',
    describeRoute({
      tags: ['Two-Factor Authentication'],
      summary: 'Disable TOTP 2FA',
      description:
        'Disables the authenticator app (TOTP) two-factor authentication of your own account. The code from the authenticator app is required in the body. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:disable` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
      operationId: 'post-api-v1-users.disableTotp',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({ disabled: Schema.Boolean, success: Schema.Boolean }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['disabled', 'success'].includes(key)),
                    ),
                  ),
                ),
              ),
              examples: { 'Success Example': { value: { disabled: true, success: true } } },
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
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.annotate({
              description: 'The code shown by the authenticator app for the account.',
              jsonSchemaExamples: ['482913'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/users.regenerateTotpCodes',
    describeRoute({
      tags: ['Two-Factor Authentication'],
      summary: 'Regenerate TOTP Backup Codes',
      description:
        'Generates a new set of backup codes for the authenticator app (TOTP) two-factor authentication of your own account and returns them. The previous backup codes stop working. The code from the authenticator app is required in the body. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:regenerateCodes` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
      operationId: 'post-api-v1-users.regenerateTotpCodes',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      codes: Schema.Array(Schema.String).annotate({
                        description: 'The new backup codes of the account.',
                      }),
                      success: Schema.Boolean,
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['codes', 'success'].includes(key)),
                    ),
                  ),
                ),
              ),
              examples: {
                'Success Example': { value: { codes: ['5c1d8b02', 'e74a2f61'], success: true } },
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
                'Invalid code': {
                  value: { success: false, error: '[invalid-totp]', errorType: 'invalid-totp' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            code: Schema.String.annotate({
              description: 'The code shown by the authenticator app for the account.',
              jsonSchemaExamples: ['482913'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/users.totpCodesRemaining',
    describeRoute({
      tags: ['Two-Factor Authentication'],
      summary: 'Get Remaining TOTP Codes',
      description:
        'Returns how many backup codes are left for the authenticator app (TOTP) two-factor authentication of your own account. Requests are limited to five per minute.\n\nThis endpoint replaces the `2fa:checkCodesRemaining` real-time method, which was removed in 9.0.0.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.8.0   | Added       |',
      operationId: 'get-api-v1-users.totpCodesRemaining',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({ remaining: Schema.Number, success: Schema.Boolean }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['remaining', 'success'].includes(key)),
                    ),
                  ),
                ),
              ),
              examples: { 'Success Example': { value: { remaining: 8, success: true } } },
            },
          },
        },
        '400': {
          description: 'TOTP two-factor authentication is not enabled for the user.',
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
                'TOTP not enabled': {
                  value: { success: false, error: '[invalid-totp]', errorType: 'invalid-totp' },
                },
              },
            },
          },
        },
        '401': AuthorizationErrorResponse,
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-auth-token': Schema.String.annotate({
            jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/twoFactorChallenges.sendEmailCode',
    describeRoute({
      tags: ['Two-Factor Authentication'],
      summary: 'Send Two-Factor Challenge Email Code',
      description:
        'Sends a new email code for an OAuth two-factor authentication challenge.\n\nThis endpoint does not require authentication. The challenge must exist, must not be expired, and must use the `email` method. Requests are limited to 5 per minute per caller.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Added       |',
      operationId: 'post-api-v1-twoFactorChallenges.sendEmailCode',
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
                'Missing challengeId': {
                  value: {
                    success: false,
                    error: 'challengeId is required',
                    errorType: 'error-parameter-required',
                  },
                },
                'Challenge not found': {
                  value: {
                    success: false,
                    error: 'challenge not found',
                    errorType: 'error-challenge-not-found',
                  },
                },
                'Challenge expired': {
                  value: {
                    success: false,
                    error: 'challenge expired',
                    errorType: 'error-challenge-expired',
                  },
                },
                'Invalid challenge method': {
                  value: {
                    success: false,
                    error: 'invalid challenge method',
                    errorType: 'error-invalid-challenge-method',
                  },
                },
                'User not found': {
                  value: {
                    success: false,
                    error: 'user not found',
                    errorType: 'error-user-not-found',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            challengeId: Schema.String.annotate({
              description: 'The ID of the pending two-factor challenge returned by the login flow.',
              jsonSchemaExamples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['challengeId'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/twoFactorChallenges.verifyChallenge',
    describeRoute({
      tags: ['Two-Factor Authentication'],
      summary: 'Verify Two-Factor Challenge',
      description:
        'Verifies the email or TOTP code for an OAuth two-factor authentication challenge and returns the `loginToken` and `userId`.\n\nThis endpoint does not require authentication. Requests are limited to 5 per minute per caller. The challenge is removed when the maximum number of failed attempts is reached.\n\n### Changelog\n| Version | Description |\n| ------- | ----------- |\n| 8.7.0   | Added       |',
      operationId: 'post-api-v1-twoFactorChallenges.verifyChallenge',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    loginToken: Schema.String,
                    userId: Schema.String,
                    success: Schema.Boolean,
                  }),
                ),
              ),
              examples: {
                'Verification successful': {
                  value: {
                    loginToken: 'exampleLoginTokenString123',
                    userId: 'aobEdbYhXfu5hkeqG',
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
                'Missing parameters': {
                  value: {
                    success: false,
                    error: 'challengeId and code are required',
                    errorType: 'error-parameter-required',
                  },
                },
                'Invalid code': {
                  value: { success: false, error: 'Invalid code', errorType: 'error-invalid-code' },
                },
                'Challenge not found': {
                  value: {
                    success: false,
                    error: 'challenge not found',
                    errorType: 'error-challenge-not-found',
                  },
                },
                'Challenge expired': {
                  value: {
                    success: false,
                    error: 'challenge expired',
                    errorType: 'error-challenge-expired',
                  },
                },
                'User not found': {
                  value: {
                    success: false,
                    error: 'user not found',
                    errorType: 'error-user-not-found',
                  },
                },
                'Max attempts reached': {
                  value: {
                    success: false,
                    error: 'TOTP Maximun Failed Attempts Reached',
                    errorType: 'totp-max-attempts',
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            challengeId: Schema.String.annotate({
              description: 'The ID of the pending two-factor challenge returned by the login flow.',
              jsonSchemaExamples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
            }),
            code: Schema.String.annotate({
              description: 'The two-factor code provided by the user for the challenge.',
              jsonSchemaExamples: ['482913'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['challengeId', 'code'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
