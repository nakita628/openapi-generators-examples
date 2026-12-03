import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const XUserIdParamsSchema = type('string')
export const XAuthTokenParamsSchema = type('string')
export const OffsetParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const CountParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SortParamsSchema = type('unknown')
export const X2faCodeParamsSchema = type('string')
export const X2faMethodParamsSchema = type('string')

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string' }),
      examples: {
        'Authorization Error': {
          value: { success: false, error: 'You must be logged in to do this.' },
        },
      },
    },
  },
}
export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean' }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: type({ 'success?': 'boolean', 'error?': 'string', 'errorType?': 'string' }),
      examples: {
        'Permission Error': {
          value: {
            success: false,
            error: 'User does not have the permissions required for this action',
            errorType: 'error-forbidden',
          },
        },
      },
    },
  },
}

export const getApiV1SettingsPublicHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      '_id?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'settings?': type(type({ '_id?': 'string', 'value?': 'boolean | string' })).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1SettingsOauthHandler = defineHandler({
  response: {
    '~standard': type({
      services: type(
        type({
          '_id?': 'string',
          'name?': 'string',
          'clientId?': 'string',
          'buttonLabelText?': 'string',
          'buttonColor?': 'string',
          'buttonLabelColor?': 'string',
          'custom?': 'boolean',
          'service?': 'string',
          'serverURL?': 'string',
          'tokenPath?': 'string',
          'identityPath?': 'string',
          'authorizePath?': 'string',
          'scope?': 'string',
          'loginStyle?': 'string',
          'tokenSentVia?': 'string',
          'identityTokenSentVia?': 'string',
          'usernameField?': 'string',
          'mergeUsers?': 'boolean',
          'hideButtonOnMobile?': type('boolean').describe(
            "Whether mobile clients should hide the service's login button. For SAML, this is always `true`.",
          ),
          'clientConfig?': type({
            'provider?': type('string').describe('The configured SAML provider name.'),
          }).describe('Client configuration for the login service.'),
          'entryPoint?': type('string').describe(
            'The URL where Rocket.Chat sends SAML authentication requests.',
          ),
          'idpSLORedirectURL?': type('string').describe(
            'The identity provider URL where Rocket.Chat sends SAML logout requests.',
          ),
          'usernameNormalize?': "'None' | 'Lowercase'",
          'immutableProperty?': "'Username' | 'EMail'",
          'generateUsername?': 'boolean',
          'debug?': 'boolean',
          'nameOverwrite?': 'boolean',
          'mailOverwrite?': 'boolean',
          'issuer?': type('string').describe('The SAML service provider issuer.'),
          'logoutBehaviour?': "'SAML' | 'Local'",
          'defaultUserRole?': 'string',
          'signatureValidationType?': "'All' | 'Response' | 'Assertion' | 'Either' | 'None'",
          'validateLogoutRequestSignature?': 'boolean',
          'validateLogoutResponseSignature?': 'boolean',
          'userDataFieldMap?': type('string').describe(
            'A JSON string that maps SAML user fields to Rocket.Chat user fields.',
          ),
          'allowedClockDrift?': 'number',
          'channelsAttributeUpdate?': 'boolean',
          'includePrivateChannelsInUpdate?': 'boolean',
          'customAuthnContext?': 'string',
          'authnContextComparison?': "'better' | 'exact' | 'maximum' | 'minimum'",
          'identifierFormat?': 'string',
          'nameIDPolicyTemplate?': 'string',
          'authnContextTemplate?': 'string',
          'authRequestTemplate?': 'string',
          'logoutResponseTemplate?': 'string',
          'logoutRequestTemplate?': 'string',
          'metadataCertificateTemplate?': 'string',
          'metadataTemplate?': 'string',
        }),
      ).array(),
      success: 'true',
      '+': 'reject',
    })['~standard'],
  },
})

export const getApiV1SettingsHandler = defineHandler({
  query: {
    '~standard': type({
      'includeDefaults?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'settings?': type(type({ '_id?': 'string', 'value?': 'boolean | string' })).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1SettingsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-user-id': 'string',
      'x-auth-token': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      settings: type(
        type(
          type({
            _id: type('string').describe('The unique ID of the setting.'),
            value: type('unknown').describe(
              'The value to set for the setting. The accepted type depends on the setting.',
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .describe('The list of settings to update.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1SettingsAddCustomOAuthHandler = defineHandler({
  header: {
    '~standard': type({
      'x-user-id': 'string',
      'x-auth-token': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the custom OAuth method that you want to add.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1SettingsRemoveCustomOAuthHandler = defineHandler({
  header: {
    '~standard': type({
      'x-user-id': 'string',
      'x-auth-token': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      name: type('string').describe(
        'The name of the custom OAuth service that you want to remove.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1SettingsRefreshOAuthServicesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-user-id': 'string',
      'x-auth-token': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1SettingsIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({ '_id?': 'string', 'value?': 'boolean', 'success?': 'boolean' })[
      '~standard'
    ],
  },
})

export const postApiV1SettingsIdHandler = defineHandler({
  param: { '~standard': type({ _id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-user-id': 'string',
      'x-auth-token': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      value: type('string').describe('The value to update the setting.'),
      'color?': type('string').describe('The color code to update the setting.'),
      'editor?': type('string').describe(
        'The editor key, with color value. Required, if color was set.',
      ),
      'execute?': type('boolean').describe('To trigger a action-button.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1SetupWizardParametersHandler = defineHandler({
  response: {
    '~standard': type({
      'settings?': type(
        type({
          '_id?': 'string',
          'type?': 'string',
          'value?': 'unknown',
          'values?': type(type({ 'key?': 'string', 'i18nLabel?': 'string' })).array(),
          'wizard?': type({ 'step?': 'number.integer', 'order?': 'number.integer' }),
        }),
      )
        .array()
        .describe('The settings shown in the setup wizard.'),
      'serverAlreadyRegistered?': type('boolean').describe(
        'Whether the workspace is already registered with Rocket.Chat Cloud.',
      ),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ServiceConfigurationsHandler = defineHandler({
  response: {
    '~standard': type({
      'configurations?': type(
        type({ '_id?': 'string', 'service?': 'string', 'clientId?': 'string' }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1CloudConnectWorkspaceHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      token: type('string').describe('The registration token from your Rocket.Chat Cloud account.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1CloudManualRegisterHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({ cloudBlob: type('string').describe('Enter the workspace deployment ID.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1CloudRegistrationStatusHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'registrationStatus?': type({
        'workspaceRegistered?': type('boolean').describe(
          'Whether the workspace has an active Cloud Client ID and Secret configured.',
        ),
        'workspaceId?': type('string').describe("The workspace's Rocket.Chat Cloud ID."),
        'uniqueId?': type('string').describe("The workspace's unique installation ID."),
        'token?': 'string',
        'email?': type('string').describe(
          'The registered organization email on Rocket.Chat Cloud.',
        ),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1CloudWorkspaceRegisterDataHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'registerData?': type('string').describe(
        'The base64-encoded workspace registration payload.',
      ),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1DnsResolveTxtHandler = defineHandler({
  query: { '~standard': type({ url: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1DnsResolveSrvHandler = defineHandler({
  query: { '~standard': type({ url: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1E2eFetchMyKeysHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'public_key?': 'string', 'private_key?': 'string', 'success?': 'boolean' })[
      '~standard'
    ],
  },
})

export const getApiV1E2eGetUsersOfRoomWithoutKeyHandler = defineHandler({
  query: { '~standard': type({ rid: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(type({ '_id?': 'string', 'e2e?': type({ 'public_key?': 'string' }) })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1E2eSetRoomKeyIDHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      rid: type('string').describe('The room ID.'),
      keyID: type('string').describe(
        'The key that you want to set for the room. Enter a unique string.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1E2eSetUserPublicAndPrivateKeysHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      public_key: type('string').describe('Enter a unique string as your public key.'),
      private_key: type('string').describe('Enter a unique string as your private key.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1E2eUpdateGroupKeyHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      uid: type('string').describe('The user ID whose key you want to update.'),
      rid: type('string').describe('The room ID.'),
      key: type('string').describe('The updated key.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1E2eRequestSubscriptionKeysHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1E2eAcceptSuggestedGroupKeyHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: { '~standard': type({ rid: type('string').describe('The room ID.') })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1E2eRejectSuggestedGroupKeyHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: { '~standard': type({ rid: type('string').describe('The room ID.') })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1E2eFetchUsersWaitingForGroupKeyHandler = defineHandler({
  query: {
    '~standard': type({
      roomIds: type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'usersWaitingForE2EKeys?': type({
        '[string]': type(type({ '_id?': 'string', 'public_key?': 'string' })).array(),
      }).describe(
        "An object keyed by room ID. Each value lists the users waiting for that room's key.",
      ),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1E2eProvideUsersSuggestedGroupKeysHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      usersSuggestedGroupKeys: type({
        '[string]': type(
          type({
            _id: type('string').describe('The ID of the user to suggest the key to.'),
            key: type('string').describe("The room key, encrypted with the user's E2E public key."),
            'oldKeys?': type(
              type({
                'e2eKeyId?': type('string').describe('The ID of the previous room key.'),
                'ts?': type('string').describe(
                  'The date and time the key was replaced, as an ISO 8601 string.',
                ),
                'E2EKey?': type('string').describe(
                  "The previous room key, encrypted with the user's E2E public key.",
                ),
              }),
            )
              .array()
              .describe(
                "Optional. The room's previous keys, encrypted for the user, so the user can read older messages.",
              ),
          }),
        ).array(),
      }).describe(
        'An object keyed by room ID. Each value is an array of the users to suggest a key to in that room.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1E2eResetRoomKeyHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      rid: type('string').describe('The room ID.'),
      e2eKey: type('string').describe(
        "The new room key, encrypted with the authenticated user's E2E public key.",
      ),
      e2eKeyId: type('string').describe('The ID of the new room key.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1UploadImportFileHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      binaryContent: type('string').describe('The uploaded file.'),
      importerKey: type('string').describe(
        'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
      ),
      fileName: type('string').describe('The name of the file to be imported.'),
      contentType: type('string').describe(
        'The imported file [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types).',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1DownloadPublicImportFileHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      fileUrl: type('string').describe(
        'The url of the file. It must start with `http` or `https`.',
      ),
      importerKey: type('string').describe(
        'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1StartImportHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      input: type({
        users: type({
          'all?': type('boolean').describe('Set to `true` to import all users.'),
          'list?': type('string[]').describe(
            'When `all` is false, list the record IDs of users to be imported.',
          ),
        }).describe('An object of the users to be imported. If `all` is true, `list` is ignored.'),
        channels: type({
          'all?': type('boolean').describe('Set to `true` to import all channels.'),
          'list?': type('string[]').describe(
            'When `all` is false, list the record IDs of channels to be imported.',
          ),
        }).describe('An object of the channels to import. If `all` is true, `list` is ignored.'),
      }).describe('The input object contains two arrays: `users` and `channels`.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1GetImportFileDataHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'users?': type(type({})).array(),
      'channels?': type(type({})).array(),
      'message_count?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1GetImportProgressHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'key?': 'string',
      'name?': 'string',
      'step?': 'string',
      'count?': type({ 'completed?': 'number.integer', 'total?': 'number.integer' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1GetLatestImportOperationsHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        '_id?': 'string',
        'type?': 'string',
        'importerKey?': 'string',
        'ts?': 'number.integer',
        'status?': 'string',
        'valid?': 'boolean',
        'user?': 'string',
        '_updatedAt?': 'string',
      }),
    ).array()['~standard'],
  },
})

export const postApiV1DownloadPendingFilesHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'success?': 'boolean', 'count?': 'number.integer' })['~standard'],
  },
})

export const postApiV1DownloadPendingAvatarsHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({ 'success?': 'boolean', 'count?': 'number.integer' })['~standard'],
  },
})

export const getApiV1GetCurrentImportOperationHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'success?': 'boolean',
      'operation?': type({
        '_id?': 'string',
        'type?': 'string',
        'importerKey?': 'string',
        'ts?': 'number.integer',
        'status?': 'string',
        'valid?': 'boolean',
        'user?': 'string',
        '_updatedAt?': 'string',
      }),
    })['~standard'],
  },
})

export const getApiV1ImportersListHandler = defineHandler({
  header: { '~standard': type({ 'x-auth-token': 'string', 'x-user-id': 'string' })['~standard'] },
  response: {
    '~standard': type(type({ 'key?': 'string', 'name?': 'string' })).array()['~standard'],
  },
})

export const postApiV1ImportNewHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'operation?': type({
        '_id?': 'string',
        'type?': 'string',
        'importerKey?': 'string',
        'ts?': 'string',
        'status?': 'string',
        'valid?': 'boolean',
        'user?': 'string',
        '_updatedAt?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ImportAddUsersHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'users?': type(
        type({
          'username?': type('string').describe('The user name.'),
          emails: type('string[]').describe('The user email addresses.'),
          importIds: type('string[]').describe('A list of IDs that can identify the user.'),
          'name?': type('string').describe("The user's display name."),
          'password?': type('string').describe('A password to assign to this user.'),
          'utcOffset?': type('number').describe(
            "The user's timezone, in number of hours relative to UTC.",
          ),
          'roles?': type('string[]').describe('A list of roles to assign to the user'),
          'type?': type('string').describe('The user type, must be either "user" or "bot".'),
          'bio?': type('string').describe("The user's profile bio."),
          'deleted?': type('boolean').describe('Was the user deleted from the previous system?'),
          'avatarUrl?': type('string').describe("A URL pointing to the user's avatar picture."),
        }),
      ).array(),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ImportRunHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1ImportStatusHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'state?': 'string',
      'operation?': type({
        '_id?': 'string',
        'type?': 'string',
        'importerKey?': 'string',
        'ts?': 'string',
        'status?': 'string',
        'valid?': 'boolean',
        'user?': 'string',
        '_updatedAt?': 'string',
        'count?': type({ 'total?': 'number.integer', 'users?': 'number.integer' }),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1ImportClearHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1InstancesGetHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'instances?': type(
        type({
          'address?': 'string',
          'currentStatus?': type({
            'connected?': 'boolean',
            'lastHeartbeatTime?': 'number.integer',
            'local?': 'boolean',
          }),
          'instanceRecord?': type({
            '_id?': 'string',
            '_createdAt?': 'string',
            '_updatedAt?': 'string',
            'extraInformation?': type({
              'host?': 'string',
              'port?': 'string',
              'tcpPort?': 'number.integer',
              'os?': type({
                'type?': 'string',
                'platform?': 'string',
                'arch?': 'string',
                'release?': 'string',
                'uptime?': 'number',
                'loadavg?': 'number[]',
                'totalmem?': 'number.integer',
                'freemem?': 'number.integer',
                'cpus?': 'number.integer',
              }),
              'nodeVersion?': 'string',
              'conns?': 'number.integer',
            }),
            'name?': 'string',
            'pid?': 'number.integer',
          }),
          'broadcastAuth?': 'boolean',
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ModerationReportsByUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'oldest?': 'string',
      'latest?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'reports?': type(
        type({
          'rooms?': type(
            type({ '_id?': 'string', 't?': 'string', 'federated?': 'boolean' }),
          ).array(),
          'count?': 'number.integer',
          'message?': 'string',
          'msgId?': 'string',
          'ts?': 'string',
          'username?': 'string',
          'name?': 'string',
          'userId?': 'string',
          'isUserDeleted?': 'boolean',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ModerationUserReportedMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      userId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'user?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
      'messages?': type(
        type({
          '_id?': 'string',
          'message?': type({
            '_id?': 'string',
            'rid?': 'string',
            'msg?': 'string',
            'ts?': 'string',
            'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
            '_updatedAt?': 'string',
            'urls?': type(type({})).array(),
            'mentions?': type(type({})).array(),
            'channels?': type(type({})).array(),
            'md?': type(
              type({
                'type?': 'string',
                'value?': type(type({ 'type?': 'string', 'value?': 'string' })).array(),
              }),
            ).array(),
          }),
          'room?': type({ '_id?': 'string', 't?': 'string' }),
          'ts?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'total?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ModerationReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
      msgId: 'string',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'reports?': type(
        type({
          '_id?': 'string',
          'description?': 'string',
          'reportedBy?': type({
            '_id?': 'string',
            'username?': 'string',
            'name?': 'string',
            'createdAt?': 'string',
          }),
          'room?': type({ '_id?': 'string', 't?': 'string' }),
          'ts?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ModerationReportInfoHandler = defineHandler({
  query: { '~standard': type({ reportId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ModerationDismissReportsHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'userId?': type('string').describe(
        'The ID of the user whose reports to dismiss. This parameter is required if `msgId` is not provided.',
      ),
      'msgId?': type('string').describe(
        'The ID of the message which reports to dismiss. This parameter is required if `userId` is not provided.',
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ModerationUserDeleteReportedMessagesHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      userId: type('string').describe('The ID of the user whose reports to dismiss.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1ModerationDismissUserReportsHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      userId: type('string').describe(
        'Enter the user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
      ),
      'reason?': type('string').describe('Enter a reason for dismissing the reported user.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const getApiV1ModerationUserReportsByUserIdHandler = defineHandler({
  query: { '~standard': type({ userId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'user?': type({
        '_id?': 'string',
        'createdAt?': 'string',
        'username?': 'string',
        'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
        'roles?': 'string[]',
        'active?': 'boolean',
        'name?': 'string',
        'avatarETag?': 'string',
      }),
      'reports?': type(
        type({
          '_id?': 'string',
          'description?': 'string',
          'reportedBy?': type({
            '_id?': 'string',
            'name?': 'string',
            'username?': 'string',
            'createdAt?': 'string',
          }),
          'reportedUser?': type({
            '_id?': 'string',
            'createdAt?': 'string',
            'username?': 'string',
            'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
            'name?': 'string',
          }),
          'ts?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'total?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1ModerationUserReportsHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'reports?': type(
        type({
          'count?': 'number.integer',
          'reportedUser?': type({
            '_id?': 'string',
            'createdAt?': 'string',
            'username?': 'string',
            'emails?': type(type({ 'address?': 'string', 'verified?': 'boolean' })).array(),
            'name?': 'string',
          }),
          'ts?': 'string',
        }),
      ).array(),
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1SessionsListHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'sessions?': type(
        type({
          'sessionId?': 'string',
          'userId?': 'string',
          'device?': type({
            'type?': 'string',
            'name?': 'string',
            'longVersion?': 'string',
            'os?': type({ 'name?': 'string', 'version?': 'string' }),
            'version?': 'string',
          }),
          'host?': 'string',
          'ip?': 'string',
          'loginAt?': 'string',
          '_id?': 'string',
          'current?': type('boolean').describe(
            'Whether the session belongs to the device making the request.',
          ),
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1SessionsListAllHandler = defineHandler({
  query: {
    '~standard': type({
      'filter?': 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'unknown',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-user-id': 'string',
      'x-auth-token': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'sessions?': type(
        type({
          'sessionId?': 'string',
          'userId?': 'string',
          'device?': type({
            'type?': 'string',
            'name?': 'string',
            'longVersion?': 'string',
            'os?': type({ 'name?': 'string', 'version?': 'string' }),
            'version?': 'string',
          }),
          'host?': 'string',
          'ip?': 'string',
          'loginAt?': 'string',
          '_user?': type({ 'username?': 'string', 'name?': 'string' }),
          '_id?': 'string',
        }),
      ).array(),
      'total?': 'number.integer',
      'count?': 'number.integer',
      'offset?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1SessionsInfoHandler = defineHandler({
  query: { '~standard': type({ sessionId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_id?': 'string',
      'type?': 'string',
      'sessionId?': 'string',
      'instanceId?': 'string',
      'loginToken?': 'string',
      'ip?': 'string',
      'host?': 'string',
      'device?': type({
        'type?': 'string',
        'name?': 'string',
        'longVersion?': 'string',
        'os?': type({ 'name?': 'string', 'version?': 'string' }),
        'version?': 'string',
      }),
      'userId?': 'string',
      'roles?': 'string[]',
      'mostImportantRole?': 'string',
      'loginAt?': 'string',
      'day?': 'number.integer',
      'month?': 'number.integer',
      'year?': 'number.integer',
      'searchTerm?': 'string',
      'createdAt?': 'string',
      '_updatedAt?': 'string',
      'closedAt?': 'string',
      'lastActivityAt?': 'string',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1SessionsInfoAdminHandler = defineHandler({
  query: { '~standard': type({ sessionId: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-user-id': 'string',
      'x-auth-token': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'sessionId?': 'string',
      'userId?': 'string',
      'device?': type({
        'type?': 'string',
        'name?': 'string',
        'longVersion?': 'string',
        'os?': type({ 'name?': 'string', 'version?': 'string' }),
        'version?': 'string',
      }),
      'host?': 'string',
      'ip?': 'string',
      'loginAt?': 'string',
      '_user?': type({ 'name?': 'string', 'username?': 'string' }),
      '_id?': 'string',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1SessionsLogoutMeHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({ sessionId: type('string').describe('The session ID.') })['~standard'],
  },
  response: { '~standard': type({ 'sessionId?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const postApiV1SessionsLogoutHandler = defineHandler({
  header: {
    '~standard': type({
      'x-user-id': 'string',
      'x-auth-token': 'string',
      'x-2fa-code?': 'string',
      'x-2fa-method?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({ sessionId: type('string').describe('The session ID.') })['~standard'],
  },
  response: { '~standard': type({ 'sessionId?': 'string', 'success?': 'boolean' })['~standard'] },
})

export const getApiV1PwGetPolicyHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiV1VideoConferenceCapabilitiesHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'providerName?': 'string',
      'capabilities?': type({ 'mic?': 'boolean', 'cam?': 'boolean', 'title?': 'boolean' }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1VideoConferenceListHandler = defineHandler({
  query: {
    '~standard': type({
      roomId: 'string',
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'count?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'data?': type(
        type({
          '_id?': 'string',
          'type?': 'string',
          'users?': type(
            type({
              '_id?': 'string',
              'username?': 'string',
              'name?': 'string',
              'avatarETag?': 'string',
              'ts?': 'string',
            }),
          ).array(),
          'messages?': type({ 'started?': 'string' }),
          'status?': 'number.integer',
          'anonymousUsers?': 'number.integer',
          'createdAt?': 'string',
          'providerName?': 'string',
          'ringing?': 'boolean',
          'title?': 'string',
          'rid?': 'string',
          'createdBy?': type({ '_id?': 'string', 'name?': 'string', 'username?': 'string' }),
          '_updatedAt?': 'string',
          'url?': 'string',
          'endedAt?': 'string',
        }),
      ).array(),
      'offset?': 'number.integer',
      'count?': 'number.integer',
      'total?': 'number.integer',
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1VideoConferenceInfoHandler = defineHandler({
  query: { '~standard': type({ callId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      '_id?': 'string',
      'type?': 'string',
      'users?': type(
        type({
          '_id?': 'string',
          'username?': 'string',
          'name?': 'string',
          'avatarETag?': 'string',
          'ts?': type('string').describe('When the user became a member of the conference.'),
          'joined?': type('boolean').describe('Whether the member joined the call.'),
          'joinedAt?': 'string',
          'declined?': type('boolean').describe(
            'Whether the member declined the call. A member can decline and join later.',
          ),
          'declinedAt?': 'string',
          'leftAt?': type('string').describe(
            'When the member last left the call. Cleared if the member rejoins.',
          ),
          'leftReason?': type("'reported' | 'timeout'").describe(
            "How the departure was recorded. `reported` means the member's client reported it; `timeout` means the member's presence heartbeat stopped.",
          ),
          'lastSeenAt?': 'string',
          'ringingAt?': type('string').describe('When the member was last rung.'),
        }),
      ).array(),
      'messages?': type({ 'started?': 'string' }),
      'status?': 'number.integer',
      'anonymousUsers?': 'number.integer',
      'createdAt?': 'string',
      'providerName?': 'string',
      'ringing?': 'boolean',
      'title?': 'string',
      'rid?': 'string',
      'createdBy?': type({ '_id?': 'string', 'name?': 'string', 'username?': 'string' }),
      '_updatedAt?': 'string',
      'url?': 'string',
      'capabilities?': type({
        'mic?': 'boolean',
        'cam?': 'boolean',
        'title?': 'boolean',
        'persistentChat?': 'boolean',
        'embedded?': type('boolean').describe(
          'Whether the provider renders the call embedded in Rocket.Chat instead of opening an external URL.',
        ),
      }),
      'chatAccess?': type({
        'rid?': type('string').describe(
          "The ID of the room that holds the call chat, either the conference's room or its discussion.",
        ),
        'name?': type('string').describe('The display name of that room.'),
        'type?': type('string').describe('The room type.'),
        'membersWithoutAccess?': type('string[]').describe(
          'The user IDs of conference members who cannot read the call chat.',
        ),
        'canInvite?': type('boolean').describe(
          'Whether the room can take new members. When `false`, use the `discussion` mode of `video-conference.share-chat`.',
        ),
      }).describe('Where the call chat is and which conference members cannot read it.'),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1VideoConferenceProvidersHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'data?': type(type({ 'key?': 'string', 'label?': 'string' })).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1VideoConferenceStartHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      roomId: type('string').describe('Enter the room ID where you want to start the video call.'),
      'title?': type('string').describe('Enter a title for the video call.'),
      'allowRinging?': type('boolean').describe(
        'Whether to enable ringing for direct calls (requires `videoconf-ring-users` permission; by default admin, users, moderators, and owners have this permission).',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'data?': type({
        'type?': 'string',
        'callId?': 'string',
        'rid?': 'string',
        'providerName?': 'string',
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1VideoConferenceJoinHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      callId: type('string').describe('Enter the video conference call ID that you want to join.'),
      'state?': type({
        'mic?': type('boolean').describe('Whether the microphone starts muted or unmuted.'),
        'cam?': type('boolean').describe('Whether the camera starts enabled or disabled.'),
      }).describe('Object containing initial device states.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'url?': type('string').describe(
        'The URL to open the call. Empty for providers that render the call embedded in Rocket.Chat.',
      ),
      'providerName?': 'string',
      'callId?': type('string').describe('The video conference call ID.'),
      'rid?': type('string').describe('The ID of the room the call belongs to.'),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1VideoConferenceCancelHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      callId: type('string').describe('Enter the call ID that you want to cancel.'),
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1VideoConferenceDeclineHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      callId: type('string').describe('The video conference call ID.'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1VideoConferenceLeaveHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      callId: type('string').describe('The video conference call ID.'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1VideoConferenceHeartbeatHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      callId: type('string').describe('The video conference call ID.'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1VideoConferenceRingHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      callId: type('string').describe('The video conference call ID.'),
      userId: type('string').describe(
        'The user ID (not the username) of the conference member to ring.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'rang?': type('boolean').describe('Whether the member was rung.'),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1VideoConferenceAddParticipantsHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      callId: type('string').describe('The video conference call ID.'),
      users: type('string[]')
        .and(type('1 <= unknown[] <= 10'))
        .describe(
          'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
        ),
      'ring?': type('boolean').describe(
        'Whether to ring the people being added. Defaults to `false`. Ringing also requires the `videoconf-ring-users` permission; without it, the users are added without being rung.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'added?': type('string[]').describe('The user IDs of the members that were added.'),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const postApiV1VideoConferenceRenameHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      callId: type('string').describe('The video conference call ID.'),
      title: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
        .describe('The new conference title. Leading and trailing spaces are removed.'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postApiV1VideoConferenceShareChatHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      callId: type('string').describe('The video conference call ID.'),
      mode: type("'invite' | 'discussion'").describe(
        'How to give members access to the call chat:\n* `invite`: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.\n* `discussion`: Move the chat to a new discussion that includes the conference members. Requires discussions to be enabled and the `start-discussion` or `start-discussion-other-user` permission.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'rid?': type('string').describe('The ID of the room that holds the call chat.'),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1VideoConferenceJoinableHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'calls?': type(
        type({
          'callId?': 'string',
          'name?': type('string').describe(
            'The conference title, or the room name if the conference has no title.',
          ),
          'createdAt?': 'string',
          'usersCount?': type('number.integer').describe('The number of people in the call now.'),
          'participants?': type(
            type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
          )
            .array()
            .describe(
              'Some of the people in the call. The list is capped by the server; use `usersCount` for the total.',
            ),
          'joined?': type('boolean').describe('Whether you are in the call.'),
          'declined?': type('boolean').describe('Whether you declined the call.'),
          'ringingAt?': type('string').describe('When you were last rung for this call.'),
        }),
      ).array(),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1MediaCallsStateHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'calls?': type(
        type({
          '_id?': type('string.uuid').describe('Unique identifier of the call.'),
          'service?': type("'webrtc'").describe('Underlying media service powering the call.'),
          'kind?': type("'direct'").describe('Call topology.'),
          'state?': type("'ringing' | 'active'").describe(
            'Current lifecycle state of the call.\n- `ringing` : invitation sent, callee has not yet answered.\n- `active` : call accepted and media is flowing.\n',
          ),
          'createdBy?': type({
            'type?': 'string',
            'id?': type('string').describe('Rocket.Chat user id.'),
            'contractId?': type('string.uuid').describe(
              'Device/session contract id registered with the media-call service.',
            ),
          }).describe('The actor who created the call.'),
          'createdAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('When the call record was created on the server.'),
          'caller?': type({
            'type?': 'string',
            'id?': 'string',
            'contractId?': 'string',
            'displayName?': 'string',
            'username?': 'string',
          }).describe('The party initiating the call. Always carries `contractId`.'),
          'callee?': type({
            'type?': 'string',
            'id?': 'string',
            'contractId?': type('string').describe('Set once the call is accepted.'),
            'displayName?': 'string',
            'username?': 'string',
          }).describe(
            'The party being called. `contractId` is omitted while\nthe call is `ringing` (no device has answered yet)\nand populated once accepted.\n',
          ),
          'expiresAt?': type('string').describe(
            'When the current state will expire if no further activity occurs.',
          ),
          'uids?': type('string[]').describe('User IDs of every participant in the call.'),
          'ended?': type('boolean').describe(
            'Always `false` for entries returned by this endpoint.',
          ),
          'callerRequestedId?': type('string').describe(
            'Client-supplied correlation id for the call request.',
          ),
          'features?': type('string[]').describe('Feature flags negotiated for this call.'),
          '_updatedAt?': type('string').describe('When the call record was last updated.'),
          'acceptedAt?': type('string').describe(
            'Set once the callee accepts. Absent while ringing.',
          ),
          'activatedAt?': type('string').describe(
            'Set once media becomes active. Absent while ringing.',
          ),
        }),
      )
        .array()
        .describe('All in-flight calls the authenticated user participates in.'),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1MediaCallsInfoHandler = defineHandler({
  query: { '~standard': type({ callId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'call?': type({
        '_id?': type('string').describe('The media call ID.'),
        'service?': "'webrtc'",
        'kind?': "'direct'",
        'state?': "'none' | 'ringing' | 'accepted' | 'active' | 'hangup'",
        'createdBy?': type({}).describe('The actor who created the call.'),
        'createdAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'caller?': type({
          'type?': 'string',
          'id?': 'string',
          'contractId?': 'string',
          'displayName?': 'string',
          'username?': 'string',
          'sipExtension?': 'string',
        }).describe('The party that started the call. `type` is `user` or `sip`.'),
        'callee?': type({
          'type?': 'string',
          'id?': 'string',
          'contractId?': 'string',
          'displayName?': 'string',
          'username?': 'string',
          'sipExtension?': 'string',
        }).describe('The party being called. `type` is `user` or `sip`.'),
        'ended?': 'boolean',
        'endedBy?': type({}),
        'endedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'hangupReason?': 'string',
        'expiresAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'acceptedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'activatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'uids?': type('string[]').describe('The user IDs of the call participants.'),
        'features?': 'string[]',
        'sipCallId?': type('string').describe(
          'The SIP Call-ID of an external call. Present only for calls that went through SIP.',
        ),
        '_updatedAt?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      }),
      'success?': 'boolean',
    })['~standard'],
  },
})

export const getApiV1AuditAuditionsHandler = defineHandler({
  query: {
    '~standard': type({
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  response: {
    '~standard': type({
      auditions: type(
        type({
          _id: 'string',
          '_updatedAt?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          ts: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          results: 'number',
          u: type({
            _id: 'string',
            'username?': 'string',
            'name?': 'string',
            'avatarETag?': 'string',
            '+': 'reject',
          }),
          fields: type({
            type: 'string',
            'msg?': 'string | null',
            'startDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'endDate?': type(
              type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).or('null'),
            'rids?': 'string[] | null',
            'room?': 'string | null',
            'users?': 'string[] | null',
            'visitor?': 'string | null',
            'agent?': 'string | null',
            'filters?': 'string | null',
            '+': 'reject',
          }),
          '+': 'reject',
        }),
      )
        .array()
        .describe('The audit log entries recorded in the requested period.'),
      success: 'boolean',
      '+': 'reject',
    })['~standard'],
  },
})

export const postApiV1AuditMessagesHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'rid?': type('string').describe('The ID of the room to search in. Optional.'),
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The beginning of the period to search, as an ISO date string.'),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The end of the period to search, as an ISO date string.'),
      users: type('string[]').describe('The usernames whose messages are audited.'),
      msg: type('string | null').describe('The text to search for in the messages.'),
      type: type('string').describe(
        'The audit target. Use `u` for users, `d` for a direct message, or `l` for Omnichannel rooms. When `rid` is provided, the room ID determines the target.',
      ),
      'visitor?': type('string | null').describe('The ID of the Omnichannel visitor to audit.'),
      'agent?': type('string | null').describe('The ID of the Omnichannel agent to audit.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      messages: type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        }),
      )
        .array()
        .describe('The messages matching the audit search.'),
      success: 'boolean',
      '+': 'reject',
    })['~standard'],
  },
})

export const postApiV1AuditOmnichannelMessagesHandler = defineHandler({
  header: { '~standard': type({ 'x-user-id': 'string', 'x-auth-token': 'string' })['~standard'] },
  json: {
    '~standard': type({
      startDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The beginning of the period to search, as an ISO date string.'),
      endDate: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The end of the period to search, as an ISO date string.'),
      users: type('string[]').describe('The usernames associated with the audit search.'),
      msg: type('string | null').describe('The text to search for in the messages.'),
      type: type('string').describe('The audit type recorded in the audit log.'),
      'visitor?': type('string | null').describe('The ID of the Omnichannel visitor to audit.'),
      'agent?': type('string | null').describe('The ID of the Omnichannel agent to audit.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      messages: type(
        type({
          '_id?': 'string',
          'rid?': 'string',
          'msg?': 'string',
          'ts?': 'string',
          'u?': type({ '_id?': 'string', 'username?': 'string', 'name?': 'string' }),
        }),
      )
        .array()
        .describe('The Omnichannel messages matching the audit search.'),
      success: 'boolean',
      '+': 'reject',
    })['~standard'],
  },
})
