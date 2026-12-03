import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const AuthTokenParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
})
export const AuthTokenNotRequiredParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
})
export const UserIdParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'],
})
export const UserIdNotRequiredParamsSchema = Schema.String.annotate({
  jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'],
})

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: Schema.Struct({
        success: Schema.optionalKey(Schema.Boolean),
        error: Schema.optionalKey(Schema.String),
      }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}

export const postApiV1LoginHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
})

export const postApiV1LogoutHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-auth-token': Schema.String, 'x-user-id': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.String),
      data: Schema.optionalKey(Schema.Struct({ message: Schema.optionalKey(Schema.String) })),
    }),
  ),
})

export const postApiV1LoginCodeRedeemHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        code: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 64, {
            expected: 'a string of 64 characters',
          }),
        ).annotate({
          description: 'The one-time login code issued by the server-side OAuth flow.',
          jsonSchemaExamples: ['4f1d2c3b4a5968778695a4b3c2d1e0f1123456789abcdef00fedcba987654321'],
        }),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) => Object.keys(input).every((key) => ['code'].includes(key))),
    ),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ loginToken: Schema.String, userId: Schema.String, success: Schema.Boolean }),
  ),
})

export const getApiV1MeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-user-id': Schema.String, 'x-auth-token': Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(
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
              idleTimeoutLimit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              desktopNotificationDuration: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
              messageViewMode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              emailNotificationMode: Schema.optionalKey(Schema.String),
              roomCounterSidebar: Schema.optionalKey(Schema.Boolean),
              newRoomNotification: Schema.optionalKey(Schema.String),
              newMessageNotification: Schema.optionalKey(Schema.String),
              muteFocusedConversations: Schema.optionalKey(Schema.Boolean),
              notificationsSoundVolume: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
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
})

export const postApiV1Users2faEnableEmailHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String.annotate({
        jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
      }),
      'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1Users2faSendEmailCodeHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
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
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      emailOrUsername: Schema.String.annotate({
        description: 'Enter the email or username.',
        jsonSchemaExamples: ['test@email.com'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1Users2faDisableEmailHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String.annotate({
        jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
      }),
      'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
      'x-2fa-code': Schema.String,
      'x-2fa-method': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1UsersEnableTotpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String.annotate({
        jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
      }),
      'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
      'x-2fa-code': Schema.String,
      'x-2fa-method': Schema.String,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({ secret: Schema.String, url: Schema.String, success: Schema.Boolean }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['secret', 'url', 'success'].includes(key)),
      ),
    ),
  ),
})

export const postApiV1UsersValidateTotpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String.annotate({
        jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
      }),
      'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
      'x-2fa-code': Schema.String,
      'x-2fa-method': Schema.String,
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
})

export const postApiV1UsersDisableTotpHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String.annotate({
        jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
      }),
      'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ disabled: Schema.Boolean, success: Schema.Boolean }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['disabled', 'success'].includes(key)),
      ),
    ),
  ),
})

export const postApiV1UsersRegenerateTotpCodesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String.annotate({
        jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
      }),
      'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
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
})

export const getApiV1UsersTotpCodesRemainingHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-auth-token': Schema.String.annotate({
        jsonSchemaExamples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'],
      }),
      'x-user-id': Schema.String.annotate({ jsonSchemaExamples: ['rbAXPnMktTFbNpwtJ'] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(Schema.Struct({ remaining: Schema.Number, success: Schema.Boolean }), [
      Schema.Record(Schema.String, Schema.Unknown),
    ]).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) => ['remaining', 'success'].includes(key)),
      ),
    ),
  ),
})

export const postApiV1TwoFactorChallengesSendEmailCodeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const postApiV1TwoFactorChallengesVerifyChallengeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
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
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ loginToken: Schema.String, userId: Schema.String, success: Schema.Boolean }),
  ),
})
