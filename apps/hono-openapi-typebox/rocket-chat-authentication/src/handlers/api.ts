import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { TrueSuccessResponse, AuthorizationErrorResponse } from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.String()),
                    data: Type.Optional(
                      Type.Object({
                        authToken: Type.Optional(Type.String()),
                        userId: Type.Optional(Type.String()),
                        me: Type.Optional(
                          Type.Object({
                            _id: Type.Optional(Type.String()),
                            name: Type.Optional(Type.String()),
                            emails: Type.Optional(
                              Type.Array(
                                Type.Object({
                                  address: Type.Optional(Type.String()),
                                  verified: Type.Optional(Type.Boolean()),
                                }),
                              ),
                            ),
                            status: Type.Optional(Type.String()),
                            statusConnection: Type.Optional(Type.String()),
                            username: Type.Optional(Type.String()),
                            utcOffset: Type.Optional(Type.Integer()),
                            active: Type.Optional(Type.Boolean()),
                            roles: Type.Optional(Type.Array(Type.String())),
                            settings: Type.Optional(
                              Type.Object({ preferences: Type.Optional(Type.Object({})) }),
                            ),
                            avatarUrl: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          user: Type.Optional(
            Type.String({ description: 'Your user name or email.', examples: ['myusername'] }),
          ),
          password: Type.Optional(
            Type.String({ description: 'Your pasword.', examples: ['my$up3erP@ssw0rd'] }),
          ),
          resume: Type.Optional(
            Type.String({
              description: 'Your previously issued `authToken`.',
              examples: ['9HqLlyZOugoStsXCUfD_0YdwnNnunAJF8V47U3QHXSq'],
            }),
          ),
          code: Type.Optional(
            Type.String({
              description:
                'The 2FA code. It is required if your account has two-factor authentication enabled .',
              examples: ['2246d10'],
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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.String()),
                    data: Type.Optional(Type.Object({ message: Type.Optional(Type.String()) })),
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
      toStandardSchemaV1(
        Type.Object({ 'x-auth-token': Type.String(), 'x-user-id': Type.String() }),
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
                toStandardSchemaV1(
                  Type.Object({
                    loginToken: Type.String(),
                    userId: Type.String(),
                    success: Type.Boolean(),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object(
          {
            code: Type.String({
              minLength: 64,
              maxLength: 64,
              description: 'The one-time login code issued by the server-side OAuth flow.',
              examples: ['4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321'],
            }),
          },
          { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object({
                    _id: Type.Optional(Type.String()),
                    name: Type.Optional(Type.String()),
                    emails: Type.Optional(
                      Type.Array(
                        Type.Object({
                          address: Type.Optional(Type.String()),
                          verified: Type.Optional(Type.Boolean()),
                        }),
                      ),
                    ),
                    status: Type.Optional(Type.String()),
                    statusConnection: Type.Optional(Type.String()),
                    username: Type.Optional(Type.String()),
                    utcOffset: Type.Optional(Type.Integer()),
                    active: Type.Optional(Type.Boolean()),
                    roles: Type.Optional(Type.Array(Type.String())),
                    settings: Type.Optional(
                      Type.Object({
                        preferences: Type.Optional(
                          Type.Object({
                            enableAutoAway: Type.Optional(Type.Boolean()),
                            idleTimeoutLimit: Type.Optional(Type.Integer()),
                            desktopNotificationDuration: Type.Optional(Type.Integer()),
                            audioNotifications: Type.Optional(Type.String()),
                            desktopNotifications: Type.Optional(Type.String()),
                            mobileNotifications: Type.Optional(Type.String()),
                            unreadAlert: Type.Optional(Type.Boolean()),
                            useEmojis: Type.Optional(Type.Boolean()),
                            convertAsciiEmoji: Type.Optional(Type.Boolean()),
                            autoImageLoad: Type.Optional(Type.Boolean()),
                            saveMobileBandwidth: Type.Optional(Type.Boolean()),
                            collapseMediaByDefault: Type.Optional(Type.Boolean()),
                            hideUsernames: Type.Optional(Type.Boolean()),
                            hideRoles: Type.Optional(Type.Boolean()),
                            hideFlexTab: Type.Optional(Type.Boolean()),
                            hideAvatars: Type.Optional(Type.Boolean()),
                            roomsListExhibitionMode: Type.Optional(Type.String()),
                            sidebarViewMode: Type.Optional(Type.String()),
                            sidebarHideAvatar: Type.Optional(Type.Boolean()),
                            sidebarShowUnread: Type.Optional(Type.Boolean()),
                            sidebarShowFavorites: Type.Optional(Type.Boolean()),
                            sendOnEnter: Type.Optional(Type.String()),
                            messageViewMode: Type.Optional(Type.Integer()),
                            emailNotificationMode: Type.Optional(Type.String()),
                            roomCounterSidebar: Type.Optional(Type.Boolean()),
                            newRoomNotification: Type.Optional(Type.String()),
                            newMessageNotification: Type.Optional(Type.String()),
                            muteFocusedConversations: Type.Optional(Type.Boolean()),
                            notificationsSoundVolume: Type.Optional(Type.Integer()),
                          }),
                        ),
                      }),
                    ),
                    customFields: Type.Optional(
                      Type.Object({ twitter: Type.Optional(Type.String()) }),
                    ),
                    avatarUrl: Type.Optional(Type.String()),
                    success: Type.Optional(Type.Boolean()),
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
      toStandardSchemaV1(
        Type.Object({ 'x-user-id': Type.String(), 'x-auth-token': Type.String() }),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-token': Type.String({
            examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-token': Type.Optional(
            Type.String({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] }),
          ),
          'x-user-id': Type.Optional(Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] })),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          emailOrUsername: Type.String({
            description: 'Enter the email or username.',
            examples: ['test@email.com'],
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(
                      Type.Object({
                        method: Type.Optional(Type.String()),
                        codeGenerated: Type.Optional(Type.Boolean()),
                        availableMethods: Type.Optional(Type.Array(Type.Object({}))),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-token': Type.String({
            examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
          'x-2fa-code': Type.String(),
          'x-2fa-method': Type.String(),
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
                toStandardSchemaV1(
                  Type.Object(
                    { secret: Type.String(), url: Type.String(), success: Type.Boolean() },
                    { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
                    details: Type.Optional(
                      Type.Object({
                        method: Type.Optional(Type.String()),
                        codeGenerated: Type.Optional(Type.Boolean()),
                        availableMethods: Type.Optional(Type.Array(Type.Object({}))),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-token': Type.String({
            examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
          'x-2fa-code': Type.String(),
          'x-2fa-method': Type.String(),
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      codes: Type.Array(Type.String(), {
                        description: 'The backup codes of the account.',
                      }),
                      success: Type.Boolean(),
                    },
                    { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-token': Type.String({
            examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
          'x-2fa-code': Type.String(),
          'x-2fa-method': Type.String(),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            code: Type.String({
              description: 'The code shown by the authenticator app for the account.',
              examples: ['482913'],
            }),
          },
          { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    { disabled: Type.Boolean(), success: Type.Boolean() },
                    { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-token': Type.String({
            examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            code: Type.String({
              description: 'The code shown by the authenticator app for the account.',
              examples: ['482913'],
            }),
          },
          { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      codes: Type.Array(Type.String(), {
                        description: 'The new backup codes of the account.',
                      }),
                      success: Type.Boolean(),
                    },
                    { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-token': Type.String({
            examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            code: Type.String({
              description: 'The code shown by the authenticator app for the account.',
              examples: ['482913'],
            }),
          },
          { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    { remaining: Type.Number(), success: Type.Boolean() },
                    { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          'x-auth-token': Type.String({
            examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
          }),
          'x-user-id': Type.String({ examples: ['rbAXPnMktTFbNpwtJ'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object(
          {
            challengeId: Type.String({
              description: 'The ID of the pending two-factor challenge returned by the login flow.',
              examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
            }),
          },
          { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object({
                    loginToken: Type.String(),
                    userId: Type.String(),
                    success: Type.Boolean(),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    error: Type.Optional(Type.String()),
                    errorType: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object(
          {
            challengeId: Type.String({
              description: 'The ID of the pending two-factor challenge returned by the login flow.',
              examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
            }),
            code: Type.String({
              description: 'The two-factor code provided by the user for the challenge.',
              examples: ['482913'],
            }),
          },
          { additionalProperties: false },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
