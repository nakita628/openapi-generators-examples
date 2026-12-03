import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const XUserIdParamsSchema = z.string()
export const XAuthTokenParamsSchema = z.string()
export const OffsetParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const CountParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const SortParamsSchema = z.any()
export const X2faCodeParamsSchema = z.string()
export const X2faMethodParamsSchema = z.string()

export const AuthorizationErrorResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: z.object({ success: z.boolean().exactOptional(), error: z.string().exactOptional() }),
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
      schema: z.object({ success: z.boolean().exactOptional() }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
export const ForbiddenErrorResponse = {
  description: 'Forbidden',
  content: {
    'application/json': {
      schema: z.object({
        success: z.boolean().exactOptional(),
        error: z.string().exactOptional(),
        errorType: z.string().exactOptional(),
      }),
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
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    _id: z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: z.object({
    settings: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          value: z.xor([z.boolean(), z.string()]).exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1SettingsOauthHandler = defineHandler({
  response: z.strictObject({
    services: z.array(
      z.object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        clientId: z.string().exactOptional(),
        buttonLabelText: z.string().exactOptional(),
        buttonColor: z.string().exactOptional(),
        buttonLabelColor: z.string().exactOptional(),
        custom: z.boolean().exactOptional(),
        service: z.string().exactOptional(),
        serverURL: z.string().exactOptional(),
        tokenPath: z.string().exactOptional(),
        identityPath: z.string().exactOptional(),
        authorizePath: z.string().exactOptional(),
        scope: z.string().exactOptional(),
        loginStyle: z.string().exactOptional(),
        tokenSentVia: z.string().exactOptional(),
        identityTokenSentVia: z.string().exactOptional(),
        usernameField: z.string().exactOptional(),
        mergeUsers: z.boolean().exactOptional(),
        hideButtonOnMobile: z
          .boolean()
          .meta({
            description:
              "Whether mobile clients should hide the service's login button. For SAML, this is always `true`.",
          })
          .exactOptional(),
        clientConfig: z
          .object({
            provider: z
              .string()
              .meta({ description: 'The configured SAML provider name.' })
              .exactOptional(),
          })
          .meta({ description: 'Client configuration for the login service.' })
          .exactOptional(),
        entryPoint: z
          .string()
          .meta({ description: 'The URL where Rocket.Chat sends SAML authentication requests.' })
          .exactOptional(),
        idpSLORedirectURL: z
          .string()
          .meta({
            description: 'The identity provider URL where Rocket.Chat sends SAML logout requests.',
          })
          .exactOptional(),
        usernameNormalize: z.enum(['None', 'Lowercase']).exactOptional(),
        immutableProperty: z.enum(['Username', 'EMail']).exactOptional(),
        generateUsername: z.boolean().exactOptional(),
        debug: z.boolean().exactOptional(),
        nameOverwrite: z.boolean().exactOptional(),
        mailOverwrite: z.boolean().exactOptional(),
        issuer: z
          .string()
          .meta({ description: 'The SAML service provider issuer.' })
          .exactOptional(),
        logoutBehaviour: z.enum(['SAML', 'Local']).exactOptional(),
        defaultUserRole: z.string().exactOptional(),
        signatureValidationType: z
          .enum(['All', 'Response', 'Assertion', 'Either', 'None'])
          .exactOptional(),
        validateLogoutRequestSignature: z.boolean().exactOptional(),
        validateLogoutResponseSignature: z.boolean().exactOptional(),
        userDataFieldMap: z
          .string()
          .meta({
            description: 'A JSON string that maps SAML user fields to Rocket.Chat user fields.',
          })
          .exactOptional(),
        allowedClockDrift: z.number().exactOptional(),
        channelsAttributeUpdate: z.boolean().exactOptional(),
        includePrivateChannelsInUpdate: z.boolean().exactOptional(),
        customAuthnContext: z.string().exactOptional(),
        authnContextComparison: z.enum(['better', 'exact', 'maximum', 'minimum']).exactOptional(),
        identifierFormat: z.string().exactOptional(),
        nameIDPolicyTemplate: z.string().exactOptional(),
        authnContextTemplate: z.string().exactOptional(),
        authRequestTemplate: z.string().exactOptional(),
        logoutResponseTemplate: z.string().exactOptional(),
        logoutRequestTemplate: z.string().exactOptional(),
        metadataCertificateTemplate: z.string().exactOptional(),
        metadataTemplate: z.string().exactOptional(),
      }),
    ),
    success: z.literal(true),
  }),
})

export const getApiV1SettingsHandler = defineHandler({
  query: z.object({
    includeDefaults: z.stringbool().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    settings: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          value: z.xor([z.boolean(), z.string()]).exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1SettingsHandler = defineHandler({
  header: z.object({
    'x-user-id': z.string(),
    'x-auth-token': z.string(),
    'x-2fa-code': z.string().exactOptional(),
    'x-2fa-method': z.string().exactOptional(),
  }),
  json: z.object({
    settings: z
      .array(
        z.object({
          _id: z.string().meta({ description: 'The unique ID of the setting.' }),
          value: z
            .any()
            .meta({
              description:
                'The value to set for the setting. The accepted type depends on the setting.',
            }),
        }),
      )
      .min(1)
      .meta({ description: 'The list of settings to update.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1SettingsAddCustomOAuthHandler = defineHandler({
  header: z.object({
    'x-user-id': z.string(),
    'x-auth-token': z.string(),
    'x-2fa-code': z.string().exactOptional(),
    'x-2fa-method': z.string().exactOptional(),
  }),
  json: z.object({
    name: z
      .string()
      .meta({
        description: 'The name of the custom OAuth method that you want to add.',
        examples: ['MyCustomOAuth'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1SettingsRemoveCustomOAuthHandler = defineHandler({
  header: z.object({
    'x-user-id': z.string(),
    'x-auth-token': z.string(),
    'x-2fa-code': z.string().exactOptional(),
    'x-2fa-method': z.string().exactOptional(),
  }),
  json: z.strictObject({
    name: z
      .string()
      .meta({
        description: 'The name of the custom OAuth service that you want to remove.',
        examples: ['myProvider'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1SettingsRefreshOAuthServicesHandler = defineHandler({
  header: z.object({
    'x-user-id': z.string(),
    'x-auth-token': z.string(),
    'x-2fa-code': z.string().exactOptional(),
    'x-2fa-method': z.string().exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1SettingsIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    _id: z.string().exactOptional(),
    value: z.boolean().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1SettingsIdHandler = defineHandler({
  param: z.object({ _id: z.string() }),
  header: z.object({
    'x-user-id': z.string(),
    'x-auth-token': z.string(),
    'x-2fa-code': z.string().exactOptional(),
    'x-2fa-method': z.string().exactOptional(),
  }),
  json: z.object({
    value: z
      .string()
      .meta({ description: 'The value to update the setting.', examples: ['My Workspace'] }),
    color: z
      .string()
      .meta({ description: 'The color code to update the setting.', examples: ['#04436A'] })
      .exactOptional(),
    editor: z
      .string()
      .meta({
        description: 'The editor key, with color value. Required, if color was set.',
        examples: ['color'],
      })
      .exactOptional(),
    execute: z
      .boolean()
      .meta({ description: 'To trigger a action-button.', examples: [true] })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1SetupWizardParametersHandler = defineHandler({
  response: z.object({
    settings: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          type: z.string().exactOptional(),
          value: z.any().exactOptional(),
          values: z
            .array(
              z.object({ key: z.string().exactOptional(), i18nLabel: z.string().exactOptional() }),
            )
            .exactOptional(),
          wizard: z
            .object({ step: z.int().exactOptional(), order: z.int().exactOptional() })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The settings shown in the setup wizard.' })
      .exactOptional(),
    serverAlreadyRegistered: z
      .boolean()
      .meta({ description: 'Whether the workspace is already registered with Rocket.Chat Cloud.' })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ServiceConfigurationsHandler = defineHandler({
  response: z.object({
    configurations: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          service: z.string().exactOptional(),
          clientId: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1CloudConnectWorkspaceHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    token: z
      .string()
      .meta({
        description: 'The registration token from your Rocket.Chat Cloud account.',
        examples: ['5f03461b-9073-41e5-986d-e70f4d6ecbd1'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1CloudManualRegisterHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    cloudBlob: z.string().meta({ description: 'Enter the workspace deployment ID.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1CloudRegistrationStatusHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    registrationStatus: z
      .object({
        workspaceRegistered: z
          .boolean()
          .meta({
            description:
              'Whether the workspace has an active Cloud Client ID and Secret configured.',
          })
          .exactOptional(),
        workspaceId: z
          .string()
          .meta({ description: "The workspace's Rocket.Chat Cloud ID." })
          .exactOptional(),
        uniqueId: z
          .string()
          .meta({ description: "The workspace's unique installation ID." })
          .exactOptional(),
        token: z.string().exactOptional(),
        email: z
          .string()
          .meta({ description: 'The registered organization email on Rocket.Chat Cloud.' })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1CloudWorkspaceRegisterDataHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    registerData: z
      .string()
      .meta({ description: 'The base64-encoded workspace registration payload.' })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1DnsResolveTxtHandler = defineHandler({
  query: z.object({ url: z.string() }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1DnsResolveSrvHandler = defineHandler({
  query: z.object({ url: z.string() }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1E2eFetchMyKeysHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    public_key: z.string().exactOptional(),
    private_key: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1E2eGetUsersOfRoomWithoutKeyHandler = defineHandler({
  query: z.object({ rid: z.string() }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    users: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          e2e: z.object({ public_key: z.string().exactOptional() }).exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1E2eSetRoomKeyIDHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    rid: z.string().meta({ description: 'The room ID.' }),
    keyID: z
      .string()
      .meta({ description: 'The key that you want to set for the room. Enter a unique string.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1E2eSetUserPublicAndPrivateKeysHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    public_key: z.string().meta({ description: 'Enter a unique string as your public key.' }),
    private_key: z.string().meta({ description: 'Enter a unique string as your private key.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1E2eUpdateGroupKeyHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    uid: z.string().meta({ description: 'The user ID whose key you want to update.' }),
    rid: z.string().meta({ description: 'The room ID.' }),
    key: z.string().meta({ description: 'The updated key.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1E2eRequestSubscriptionKeysHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1E2eAcceptSuggestedGroupKeyHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    rid: z.string().meta({ description: 'The room ID.', examples: ['wCiXndNp5NqNY3uCc'] }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1E2eRejectSuggestedGroupKeyHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    rid: z.string().meta({ description: 'The room ID.', examples: ['wCiXndNp5NqNY3uCc'] }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1E2eFetchUsersWaitingForGroupKeyHandler = defineHandler({
  query: z.object({
    roomIds: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(z.string()),
    ),
  }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    usersWaitingForE2EKeys: z
      .record(
        z.string(),
        z.array(
          z.object({ _id: z.string().exactOptional(), public_key: z.string().exactOptional() }),
        ),
      )
      .meta({
        description:
          "An object keyed by room ID. Each value lists the users waiting for that room's key.",
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1E2eProvideUsersSuggestedGroupKeysHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    usersSuggestedGroupKeys: z
      .record(
        z.string(),
        z.array(
          z.object({
            _id: z
              .string()
              .meta({
                description: 'The ID of the user to suggest the key to.',
                examples: ['XycfA5CetCPuEjqxw'],
              }),
            key: z
              .string()
              .meta({
                description: "The room key, encrypted with the user's E2E public key.",
                examples: ['8ee4c64e1012bm9lbmNyeXB0ZWQta2V5'],
              }),
            oldKeys: z
              .array(
                z.object({
                  e2eKeyId: z
                    .string()
                    .meta({
                      description: 'The ID of the previous room key.',
                      examples: ['3f2a9c1b7d4e'],
                    })
                    .exactOptional(),
                  ts: z
                    .string()
                    .meta({
                      description: 'The date and time the key was replaced, as an ISO 8601 string.',
                      examples: ['2026-01-15T10:30:00.000Z'],
                    })
                    .exactOptional(),
                  E2EKey: z
                    .string()
                    .meta({
                      description:
                        "The previous room key, encrypted with the user's E2E public key.",
                      examples: ['3f2a9c1b7d4eb2xkLWVuY3J5cHRlZC1rZXk'],
                    })
                    .exactOptional(),
                }),
              )
              .meta({
                description:
                  "Optional. The room's previous keys, encrypted for the user, so the user can read older messages.",
              })
              .exactOptional(),
          }),
        ),
      )
      .meta({
        description:
          'An object keyed by room ID. Each value is an array of the users to suggest a key to in that room.',
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1E2eResetRoomKeyHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    rid: z.string().meta({ description: 'The room ID.', examples: ['wCiXndNp5NqNY3uCc'] }),
    e2eKey: z
      .string()
      .meta({
        description: "The new room key, encrypted with the authenticated user's E2E public key.",
        examples: ['9b7c2e4f1a6dbmV3LWVuY3J5cHRlZC1rZXk'],
      }),
    e2eKeyId: z
      .string()
      .meta({ description: 'The ID of the new room key.', examples: ['9b7c2e4f1a6d'] }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1UploadImportFileHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    binaryContent: z.string().meta({ description: 'The uploaded file.' }),
    importerKey: z
      .string()
      .meta({
        description:
          'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
      }),
    fileName: z.string().meta({ description: 'The name of the file to be imported.' }),
    contentType: z
      .string()
      .meta({
        description:
          'The imported file [MIME type](https://developer.mozilla.org/en-US/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types).',
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1DownloadPublicImportFileHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    fileUrl: z
      .string()
      .meta({ description: 'The url of the file. It must start with `http` or `https`.' }),
    importerKey: z
      .string()
      .meta({
        description:
          'It indicates how Rocket.Chat should handle the uploaded file. The accepted importer keys are:\n  * `csv`\n  * `hipchatenterprise`\n  * `pending-avatars`\n  * `pending-files`\n  * `slack`\n  * `slack-users`',
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1StartImportHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    input: z
      .object({
        users: z
          .object({
            all: z
              .boolean()
              .meta({ description: 'Set to `true` to import all users.' })
              .exactOptional(),
            list: z
              .array(z.string())
              .meta({
                description: 'When `all` is false, list the record IDs of users to be imported.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An object of the users to be imported. If `all` is true, `list` is ignored.',
          }),
        channels: z
          .object({
            all: z
              .boolean()
              .meta({ description: 'Set to `true` to import all channels.' })
              .exactOptional(),
            list: z
              .array(z.string())
              .meta({
                description: 'When `all` is false, list the record IDs of channels to be imported.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'An object of the channels to import. If `all` is true, `list` is ignored.',
          }),
      })
      .meta({ description: 'The input object contains two arrays: `users` and `channels`.' }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1GetImportFileDataHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    users: z.array(z.object({})).exactOptional(),
    channels: z.array(z.object({})).exactOptional(),
    message_count: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1GetImportProgressHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    key: z.string().exactOptional(),
    name: z.string().exactOptional(),
    step: z.string().exactOptional(),
    count: z
      .object({ completed: z.int().exactOptional(), total: z.int().exactOptional() })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1GetLatestImportOperationsHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.array(
    z.object({
      _id: z.string().exactOptional(),
      type: z.string().exactOptional(),
      importerKey: z.string().exactOptional(),
      ts: z.int().exactOptional(),
      status: z.string().exactOptional(),
      valid: z.boolean().exactOptional(),
      user: z.string().exactOptional(),
      _updatedAt: z.string().exactOptional(),
    }),
  ),
})

export const postApiV1DownloadPendingFilesHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({ success: z.boolean().exactOptional(), count: z.int().exactOptional() }),
})

export const postApiV1DownloadPendingAvatarsHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({ success: z.boolean().exactOptional(), count: z.int().exactOptional() }),
})

export const getApiV1GetCurrentImportOperationHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    success: z.boolean().exactOptional(),
    operation: z
      .object({
        _id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        importerKey: z.string().exactOptional(),
        ts: z.int().exactOptional(),
        status: z.string().exactOptional(),
        valid: z.boolean().exactOptional(),
        user: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getApiV1ImportersListHandler = defineHandler({
  header: z.object({ 'x-auth-token': z.string(), 'x-user-id': z.string() }),
  response: z.array(
    z.object({ key: z.string().exactOptional(), name: z.string().exactOptional() }),
  ),
})

export const postApiV1ImportNewHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    operation: z
      .object({
        _id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        importerKey: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        status: z.string().exactOptional(),
        valid: z.boolean().exactOptional(),
        user: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1ImportAddUsersHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    users: z
      .array(
        z.object({
          username: z.string().meta({ description: 'The user name.' }).exactOptional(),
          emails: z.array(z.string()).meta({ description: 'The user email addresses.' }),
          importIds: z
            .array(z.string())
            .meta({ description: 'A list of IDs that can identify the user.' }),
          name: z.string().meta({ description: "The user's display name." }).exactOptional(),
          password: z
            .string()
            .meta({ description: 'A password to assign to this user.' })
            .exactOptional(),
          utcOffset: z
            .number()
            .meta({ description: "The user's timezone, in number of hours relative to UTC." })
            .exactOptional(),
          roles: z
            .array(z.string())
            .meta({ description: 'A list of roles to assign to the user' })
            .exactOptional(),
          type: z
            .string()
            .meta({ description: 'The user type, must be either "user" or "bot".' })
            .exactOptional(),
          bio: z.string().meta({ description: "The user's profile bio." }).exactOptional(),
          deleted: z
            .boolean()
            .meta({ description: 'Was the user deleted from the previous system?' })
            .exactOptional(),
          avatarUrl: z
            .string()
            .meta({ description: "A URL pointing to the user's avatar picture." })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1ImportRunHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1ImportStatusHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    state: z.string().exactOptional(),
    operation: z
      .object({
        _id: z.string().exactOptional(),
        type: z.string().exactOptional(),
        importerKey: z.string().exactOptional(),
        ts: z.string().exactOptional(),
        status: z.string().exactOptional(),
        valid: z.boolean().exactOptional(),
        user: z.string().exactOptional(),
        _updatedAt: z.string().exactOptional(),
        count: z
          .object({ total: z.int().exactOptional(), users: z.int().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1ImportClearHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1InstancesGetHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    instances: z
      .array(
        z.object({
          address: z.string().exactOptional(),
          currentStatus: z
            .object({
              connected: z.boolean().exactOptional(),
              lastHeartbeatTime: z.int().exactOptional(),
              local: z.boolean().exactOptional(),
            })
            .exactOptional(),
          instanceRecord: z
            .object({
              _id: z.string().exactOptional(),
              _createdAt: z.string().exactOptional(),
              _updatedAt: z.string().exactOptional(),
              extraInformation: z
                .object({
                  host: z.string().exactOptional(),
                  port: z.string().exactOptional(),
                  tcpPort: z.int().exactOptional(),
                  os: z
                    .object({
                      type: z.string().exactOptional(),
                      platform: z.string().exactOptional(),
                      arch: z.string().exactOptional(),
                      release: z.string().exactOptional(),
                      uptime: z.number().exactOptional(),
                      loadavg: z.array(z.number()).exactOptional(),
                      totalmem: z.int().exactOptional(),
                      freemem: z.int().exactOptional(),
                      cpus: z.int().exactOptional(),
                    })
                    .exactOptional(),
                  nodeVersion: z.string().exactOptional(),
                  conns: z.int().exactOptional(),
                })
                .exactOptional(),
              name: z.string().exactOptional(),
              pid: z.int().exactOptional(),
            })
            .exactOptional(),
          broadcastAuth: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ModerationReportsByUsersHandler = defineHandler({
  query: z.object({
    oldest: z.string().exactOptional(),
    latest: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    reports: z
      .array(
        z.object({
          rooms: z
            .array(
              z.object({
                _id: z.string().exactOptional(),
                t: z.string().exactOptional(),
                federated: z.boolean().exactOptional(),
              }),
            )
            .exactOptional(),
          count: z.int().exactOptional(),
          message: z.string().exactOptional(),
          msgId: z.string().exactOptional(),
          ts: z.string().exactOptional(),
          username: z.string().exactOptional(),
          name: z.string().exactOptional(),
          userId: z.string().exactOptional(),
          isUserDeleted: z.boolean().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ModerationUserReportedMessagesHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    userId: z.string(),
  }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    user: z
      .object({
        _id: z.string().exactOptional(),
        username: z.string().exactOptional(),
        name: z.string().exactOptional(),
      })
      .exactOptional(),
    messages: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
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
              _updatedAt: z.string().exactOptional(),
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
            })
            .exactOptional(),
          room: z
            .object({ _id: z.string().exactOptional(), t: z.string().exactOptional() })
            .exactOptional(),
          ts: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    total: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ModerationReportsHandler = defineHandler({
  query: z.object({
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
    msgId: z.string(),
  }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    reports: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          description: z.string().exactOptional(),
          reportedBy: z
            .object({
              _id: z.string().exactOptional(),
              username: z.string().exactOptional(),
              name: z.string().exactOptional(),
              createdAt: z.string().exactOptional(),
            })
            .exactOptional(),
          room: z
            .object({ _id: z.string().exactOptional(), t: z.string().exactOptional() })
            .exactOptional(),
          ts: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ModerationReportInfoHandler = defineHandler({
  query: z.object({ reportId: z.string() }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1ModerationDismissReportsHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          'The ID of the user whose reports to dismiss. This parameter is required if `msgId` is not provided.',
        examples: ['BsNr28znDkG8aeo7W'],
      })
      .exactOptional(),
    msgId: z
      .string()
      .meta({
        description:
          'The ID of the message which reports to dismiss. This parameter is required if `userId` is not provided.',
        examples: ['7aDSXtjMA3KPWxdt2'],
      })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1ModerationUserDeleteReportedMessagesHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    userId: z
      .string()
      .meta({
        description: 'The ID of the user whose reports to dismiss.',
        examples: ['BsNr28znDkG8aeo7W'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1ModerationDismissUserReportsHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    userId: z
      .string()
      .meta({
        description:
          'Enter the user ID of the reported user that you want to dismiss. Make sure that the ID belongs to the reported user.',
        examples: ['qHWhoJwwgk4bwcoNq'],
      }),
    reason: z
      .string()
      .meta({ description: 'Enter a reason for dismissing the reported user.' })
      .exactOptional(),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getApiV1ModerationUserReportsByUserIdHandler = defineHandler({
  query: z.object({ userId: z.string().meta({ examples: ['Ahgf5k9Ca4YEdMjwX'] }) }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    user: z
      .object({
        _id: z.string().exactOptional(),
        createdAt: z.string().exactOptional(),
        username: z.string().exactOptional(),
        emails: z
          .array(
            z.object({
              address: z.string().exactOptional(),
              verified: z.boolean().exactOptional(),
            }),
          )
          .exactOptional(),
        roles: z.array(z.string()).exactOptional(),
        active: z.boolean().exactOptional(),
        name: z.string().exactOptional(),
        avatarETag: z.string().exactOptional(),
      })
      .exactOptional(),
    reports: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          description: z.string().exactOptional(),
          reportedBy: z
            .object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              username: z.string().exactOptional(),
              createdAt: z.string().exactOptional(),
            })
            .exactOptional(),
          reportedUser: z
            .object({
              _id: z.string().exactOptional(),
              createdAt: z.string().exactOptional(),
              username: z.string().exactOptional(),
              emails: z
                .array(
                  z.object({
                    address: z.string().exactOptional(),
                    verified: z.boolean().exactOptional(),
                  }),
                )
                .exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          ts: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    total: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1ModerationUserReportsHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    reports: z
      .array(
        z.object({
          count: z.int().exactOptional(),
          reportedUser: z
            .object({
              _id: z.string().exactOptional(),
              createdAt: z.string().exactOptional(),
              username: z.string().exactOptional(),
              emails: z
                .array(
                  z.object({
                    address: z.string().exactOptional(),
                    verified: z.boolean().exactOptional(),
                  }),
                )
                .exactOptional(),
              name: z.string().exactOptional(),
            })
            .exactOptional(),
          ts: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1SessionsListHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    sessions: z
      .array(
        z.object({
          sessionId: z.string().exactOptional(),
          userId: z.string().exactOptional(),
          device: z
            .object({
              type: z.string().exactOptional(),
              name: z.string().exactOptional(),
              longVersion: z.string().exactOptional(),
              os: z
                .object({ name: z.string().exactOptional(), version: z.string().exactOptional() })
                .exactOptional(),
              version: z.string().exactOptional(),
            })
            .exactOptional(),
          host: z.string().exactOptional(),
          ip: z.string().exactOptional(),
          loginAt: z.string().exactOptional(),
          _id: z.string().exactOptional(),
          current: z
            .boolean()
            .meta({ description: 'Whether the session belongs to the device making the request.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    total: z.int().exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1SessionsListAllHandler = defineHandler({
  query: z.object({
    filter: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.any().exactOptional(),
  }),
  header: z.object({
    'x-user-id': z.string(),
    'x-auth-token': z.string(),
    'x-2fa-code': z.string().exactOptional(),
    'x-2fa-method': z.string().exactOptional(),
  }),
  response: z.object({
    sessions: z
      .array(
        z.object({
          sessionId: z.string().exactOptional(),
          userId: z.string().exactOptional(),
          device: z
            .object({
              type: z.string().exactOptional(),
              name: z.string().exactOptional(),
              longVersion: z.string().exactOptional(),
              os: z
                .object({ name: z.string().exactOptional(), version: z.string().exactOptional() })
                .exactOptional(),
              version: z.string().exactOptional(),
            })
            .exactOptional(),
          host: z.string().exactOptional(),
          ip: z.string().exactOptional(),
          loginAt: z.string().exactOptional(),
          _user: z
            .object({ username: z.string().exactOptional(), name: z.string().exactOptional() })
            .exactOptional(),
          _id: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    total: z.int().exactOptional(),
    count: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1SessionsInfoHandler = defineHandler({
  query: z.object({ sessionId: z.string() }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    _id: z.string().exactOptional(),
    type: z.string().exactOptional(),
    sessionId: z.string().exactOptional(),
    instanceId: z.string().exactOptional(),
    loginToken: z.string().exactOptional(),
    ip: z.string().exactOptional(),
    host: z.string().exactOptional(),
    device: z
      .object({
        type: z.string().exactOptional(),
        name: z.string().exactOptional(),
        longVersion: z.string().exactOptional(),
        os: z
          .object({ name: z.string().exactOptional(), version: z.string().exactOptional() })
          .exactOptional(),
        version: z.string().exactOptional(),
      })
      .exactOptional(),
    userId: z.string().exactOptional(),
    roles: z.array(z.string()).exactOptional(),
    mostImportantRole: z.string().exactOptional(),
    loginAt: z.string().exactOptional(),
    day: z.int().exactOptional(),
    month: z.int().exactOptional(),
    year: z.int().exactOptional(),
    searchTerm: z.string().exactOptional(),
    createdAt: z.string().exactOptional(),
    _updatedAt: z.string().exactOptional(),
    closedAt: z.string().exactOptional(),
    lastActivityAt: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1SessionsInfoAdminHandler = defineHandler({
  query: z.object({ sessionId: z.string() }),
  header: z.object({
    'x-user-id': z.string(),
    'x-auth-token': z.string(),
    'x-2fa-code': z.string().exactOptional(),
    'x-2fa-method': z.string().exactOptional(),
  }),
  response: z.object({
    sessionId: z.string().exactOptional(),
    userId: z.string().exactOptional(),
    device: z
      .object({
        type: z.string().exactOptional(),
        name: z.string().exactOptional(),
        longVersion: z.string().exactOptional(),
        os: z
          .object({ name: z.string().exactOptional(), version: z.string().exactOptional() })
          .exactOptional(),
        version: z.string().exactOptional(),
      })
      .exactOptional(),
    host: z.string().exactOptional(),
    ip: z.string().exactOptional(),
    loginAt: z.string().exactOptional(),
    _user: z
      .object({ name: z.string().exactOptional(), username: z.string().exactOptional() })
      .exactOptional(),
    _id: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1SessionsLogoutMeHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({ sessionId: z.string().meta({ description: 'The session ID.' }) }),
  response: z.object({
    sessionId: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1SessionsLogoutHandler = defineHandler({
  header: z.object({
    'x-user-id': z.string(),
    'x-auth-token': z.string(),
    'x-2fa-code': z.string().exactOptional(),
    'x-2fa-method': z.string().exactOptional(),
  }),
  json: z.object({
    sessionId: z.string().meta({ description: 'The session ID.', examples: ['tTouumJMrHMjnedWf'] }),
  }),
  response: z.object({
    sessionId: z.string().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1PwGetPolicyHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({}),
})

export const getApiV1VideoConferenceCapabilitiesHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    providerName: z.string().exactOptional(),
    capabilities: z
      .object({
        mic: z.boolean().exactOptional(),
        cam: z.boolean().exactOptional(),
        title: z.boolean().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1VideoConferenceListHandler = defineHandler({
  query: z.object({
    roomId: z.string().meta({ examples: ['674eca3e43725ce31dd9a2e8'] }),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    data: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          type: z.string().exactOptional(),
          users: z
            .array(
              z.object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
                avatarETag: z.string().exactOptional(),
                ts: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          messages: z.object({ started: z.string().exactOptional() }).exactOptional(),
          status: z.int().exactOptional(),
          anonymousUsers: z.int().exactOptional(),
          createdAt: z.string().exactOptional(),
          providerName: z.string().exactOptional(),
          ringing: z.boolean().exactOptional(),
          title: z.string().exactOptional(),
          rid: z.string().exactOptional(),
          createdBy: z
            .object({
              _id: z.string().exactOptional(),
              name: z.string().exactOptional(),
              username: z.string().exactOptional(),
            })
            .exactOptional(),
          _updatedAt: z.string().exactOptional(),
          url: z.string().exactOptional(),
          endedAt: z.string().exactOptional(),
        }),
      )
      .exactOptional(),
    offset: z.int().exactOptional(),
    count: z.int().exactOptional(),
    total: z.int().exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1VideoConferenceInfoHandler = defineHandler({
  query: z.object({ callId: z.string().meta({ examples: ['697866d5c8b053302078137a'] }) }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    _id: z.string().exactOptional(),
    type: z.string().exactOptional(),
    users: z
      .array(
        z.object({
          _id: z.string().exactOptional(),
          username: z.string().exactOptional(),
          name: z.string().exactOptional(),
          avatarETag: z.string().exactOptional(),
          ts: z
            .string()
            .meta({ description: 'When the user became a member of the conference.' })
            .exactOptional(),
          joined: z
            .boolean()
            .meta({ description: 'Whether the member joined the call.' })
            .exactOptional(),
          joinedAt: z.string().exactOptional(),
          declined: z
            .boolean()
            .meta({
              description:
                'Whether the member declined the call. A member can decline and join later.',
            })
            .exactOptional(),
          declinedAt: z.string().exactOptional(),
          leftAt: z
            .string()
            .meta({
              description: 'When the member last left the call. Cleared if the member rejoins.',
            })
            .exactOptional(),
          leftReason: z
            .enum(['reported', 'timeout'])
            .meta({
              description:
                "How the departure was recorded. `reported` means the member's client reported it; `timeout` means the member's presence heartbeat stopped.",
            })
            .exactOptional(),
          lastSeenAt: z.string().exactOptional(),
          ringingAt: z
            .string()
            .meta({ description: 'When the member was last rung.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    messages: z.object({ started: z.string().exactOptional() }).exactOptional(),
    status: z.int().exactOptional(),
    anonymousUsers: z.int().exactOptional(),
    createdAt: z.string().exactOptional(),
    providerName: z.string().exactOptional(),
    ringing: z.boolean().exactOptional(),
    title: z.string().exactOptional(),
    rid: z.string().exactOptional(),
    createdBy: z
      .object({
        _id: z.string().exactOptional(),
        name: z.string().exactOptional(),
        username: z.string().exactOptional(),
      })
      .exactOptional(),
    _updatedAt: z.string().exactOptional(),
    url: z.string().exactOptional(),
    capabilities: z
      .object({
        mic: z.boolean().exactOptional(),
        cam: z.boolean().exactOptional(),
        title: z.boolean().exactOptional(),
        persistentChat: z.boolean().exactOptional(),
        embedded: z
          .boolean()
          .meta({
            description:
              'Whether the provider renders the call embedded in Rocket.Chat instead of opening an external URL.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    chatAccess: z
      .object({
        rid: z
          .string()
          .meta({
            description:
              "The ID of the room that holds the call chat, either the conference's room or its discussion.",
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The display name of that room.' }).exactOptional(),
        type: z.string().meta({ description: 'The room type.' }).exactOptional(),
        membersWithoutAccess: z
          .array(z.string())
          .meta({
            description: 'The user IDs of conference members who cannot read the call chat.',
          })
          .exactOptional(),
        canInvite: z
          .boolean()
          .meta({
            description:
              'Whether the room can take new members. When `false`, use the `discussion` mode of `video-conference.share-chat`.',
          })
          .exactOptional(),
      })
      .meta({ description: 'Where the call chat is and which conference members cannot read it.' })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1VideoConferenceProvidersHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    data: z
      .array(z.object({ key: z.string().exactOptional(), label: z.string().exactOptional() }))
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1VideoConferenceStartHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    roomId: z
      .string()
      .meta({
        description: 'Enter the room ID where you want to start the video call.',
        examples: ['674eca3e43725ce31dd9a2e8'],
      }),
    title: z.string().meta({ description: 'Enter a title for the video call.' }).exactOptional(),
    allowRinging: z
      .boolean()
      .meta({
        description:
          'Whether to enable ringing for direct calls (requires `videoconf-ring-users` permission; by default admin, users, moderators, and owners have this permission).',
      })
      .exactOptional(),
  }),
  response: z.object({
    data: z
      .object({
        type: z.string().exactOptional(),
        callId: z.string().exactOptional(),
        rid: z.string().exactOptional(),
        providerName: z.string().exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1VideoConferenceJoinHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    callId: z
      .string()
      .meta({
        description: 'Enter the video conference call ID that you want to join.',
        examples: ['697887e3c8b0533020781a4a'],
      }),
    state: z
      .object({
        mic: z
          .boolean()
          .meta({ description: 'Whether the microphone starts muted or unmuted.' })
          .exactOptional(),
        cam: z
          .boolean()
          .meta({ description: 'Whether the camera starts enabled or disabled.' })
          .exactOptional(),
      })
      .meta({ description: 'Object containing initial device states.' })
      .exactOptional(),
  }),
  response: z.object({
    url: z
      .string()
      .meta({
        description:
          'The URL to open the call. Empty for providers that render the call embedded in Rocket.Chat.',
      })
      .exactOptional(),
    providerName: z.string().exactOptional(),
    callId: z.string().meta({ description: 'The video conference call ID.' }).exactOptional(),
    rid: z
      .string()
      .meta({ description: 'The ID of the room the call belongs to.' })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1VideoConferenceCancelHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.object({
    callId: z
      .string()
      .meta({
        description: 'Enter the call ID that you want to cancel.',
        examples: ['697887e3c8b0533020781a4a'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1VideoConferenceDeclineHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.strictObject({
    callId: z
      .string()
      .meta({
        description: 'The video conference call ID.',
        examples: ['697887e3c8b0533020781a4a'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1VideoConferenceLeaveHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.strictObject({
    callId: z
      .string()
      .meta({
        description: 'The video conference call ID.',
        examples: ['697887e3c8b0533020781a4a'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1VideoConferenceHeartbeatHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.strictObject({
    callId: z
      .string()
      .meta({
        description: 'The video conference call ID.',
        examples: ['697887e3c8b0533020781a4a'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1VideoConferenceRingHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.strictObject({
    callId: z
      .string()
      .meta({
        description: 'The video conference call ID.',
        examples: ['697887e3c8b0533020781a4a'],
      }),
    userId: z
      .string()
      .meta({
        description: 'The user ID (not the username) of the conference member to ring.',
        examples: ['kP3wQz8LmNvT5rXyB'],
      }),
  }),
  response: z.object({
    rang: z.boolean().meta({ description: 'Whether the member was rung.' }).exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1VideoConferenceAddParticipantsHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.strictObject({
    callId: z
      .string()
      .meta({
        description: 'The video conference call ID.',
        examples: ['697887e3c8b0533020781a4a'],
      }),
    users: z
      .array(z.string())
      .min(1)
      .max(10)
      .meta({
        description:
          'The usernames (not user IDs) of the people to add. Enter between 1 and 10 usernames.',
        examples: [['sam.okafor', 'lee.chen']],
      }),
    ring: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Whether to ring the people being added. Defaults to `false`. Ringing also requires the `videoconf-ring-users` permission; without it, the users are added without being rung.',
      })
      .exactOptional(),
  }),
  response: z.object({
    added: z
      .array(z.string())
      .meta({ description: 'The user IDs of the members that were added.' })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const postApiV1VideoConferenceRenameHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.strictObject({
    callId: z
      .string()
      .meta({
        description: 'The video conference call ID.',
        examples: ['697887e3c8b0533020781a4a'],
      }),
    title: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description: 'The new conference title. Leading and trailing spaces are removed.',
        examples: ['Sprint planning'],
      }),
  }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const postApiV1VideoConferenceShareChatHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.strictObject({
    callId: z
      .string()
      .meta({
        description: 'The video conference call ID.',
        examples: ['697887e3c8b0533020781a4a'],
      }),
    mode: z
      .enum(['invite', 'discussion'])
      .meta({
        description:
          'How to give members access to the call chat:\n* `invite`: Add the members without access to the room that holds the chat. Not available for rooms that cannot take new members, such as direct messages.\n* `discussion`: Move the chat to a new discussion that includes the conference members. Requires discussions to be enabled and the `start-discussion` or `start-discussion-other-user` permission.',
        examples: ['discussion'],
      }),
  }),
  response: z.object({
    rid: z
      .string()
      .meta({ description: 'The ID of the room that holds the call chat.' })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1VideoConferenceJoinableHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    calls: z
      .array(
        z.object({
          callId: z.string().exactOptional(),
          name: z
            .string()
            .meta({
              description: 'The conference title, or the room name if the conference has no title.',
            })
            .exactOptional(),
          createdAt: z.string().exactOptional(),
          usersCount: z
            .int()
            .meta({ description: 'The number of people in the call now.' })
            .exactOptional(),
          participants: z
            .array(
              z.object({
                _id: z.string().exactOptional(),
                username: z.string().exactOptional(),
                name: z.string().exactOptional(),
              }),
            )
            .meta({
              description:
                'Some of the people in the call. The list is capped by the server; use `usersCount` for the total.',
            })
            .exactOptional(),
          joined: z.boolean().meta({ description: 'Whether you are in the call.' }).exactOptional(),
          declined: z
            .boolean()
            .meta({ description: 'Whether you declined the call.' })
            .exactOptional(),
          ringingAt: z
            .string()
            .meta({ description: 'When you were last rung for this call.' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1MediaCallsStateHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    calls: z
      .array(
        z.object({
          _id: z
            .uuid()
            .meta({
              description: 'Unique identifier of the call.',
              examples: ['9f44ec94-2046-4fac-976b-fa8b0e022b08'],
            })
            .exactOptional(),
          service: z
            .literal('webrtc')
            .meta({
              description: 'Underlying media service powering the call.',
              examples: ['webrtc'],
            })
            .exactOptional(),
          kind: z
            .literal('direct')
            .meta({ description: 'Call topology.', examples: ['direct'] })
            .exactOptional(),
          state: z
            .enum(['ringing', 'active'])
            .meta({
              description:
                'Current lifecycle state of the call.\n- `ringing` : invitation sent, callee has not yet answered.\n- `active` : call accepted and media is flowing.\n',
              examples: ['ringing'],
            })
            .exactOptional(),
          createdBy: z
            .object({
              type: z
                .string()
                .meta({ examples: ['user'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ description: 'Rocket.Chat user id.', examples: ['aEGCdnFoBFCFNdiyX'] })
                .exactOptional(),
              contractId: z
                .uuid()
                .meta({
                  description: 'Device/session contract id registered with the media-call service.',
                  examples: ['7b96e74d-1e01-412a-8bcb-145db1bc9ac4'],
                })
                .exactOptional(),
            })
            .meta({ description: 'The actor who created the call.' })
            .exactOptional(),
          createdAt: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'When the call record was created on the server.',
              examples: ['2026-04-30T13:30:53.165Z'],
            })
            .exactOptional(),
          caller: z
            .object({
              type: z
                .string()
                .meta({ examples: ['user'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['aEGCdnFoBFCFNdiyX'] })
                .exactOptional(),
              contractId: z
                .string()
                .meta({ examples: ['7b96e74d-1e01-412a-8bcb-145db1bc9ac4'] })
                .exactOptional(),
              displayName: z
                .string()
                .meta({ examples: ['Funke Olasupo'] })
                .exactOptional(),
              username: z
                .string()
                .meta({ examples: ['funke.olasupo'] })
                .exactOptional(),
            })
            .meta({ description: 'The party initiating the call. Always carries `contractId`.' })
            .exactOptional(),
          callee: z
            .object({
              type: z
                .string()
                .meta({ examples: ['user'] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['iaZWAXecuCuBx4FnX'] })
                .exactOptional(),
              contractId: z
                .string()
                .meta({
                  description: 'Set once the call is accepted.',
                  examples: ['7488b84e-e096-46fb-8d62-1e6e3db479c9'],
                })
                .exactOptional(),
              displayName: z
                .string()
                .meta({ examples: ['Agent1'] })
                .exactOptional(),
              username: z
                .string()
                .meta({ examples: ['agent1'] })
                .exactOptional(),
            })
            .meta({
              description:
                'The party being called. `contractId` is omitted while\nthe call is `ringing` (no device has answered yet)\nand populated once accepted.\n',
            })
            .exactOptional(),
          expiresAt: z
            .string()
            .meta({
              description: 'When the current state will expire if no further activity occurs.',
              examples: ['2026-04-30T13:33:12.993Z'],
            })
            .exactOptional(),
          uids: z
            .array(z.string())
            .meta({
              description: 'User IDs of every participant in the call.',
              examples: [['aEGCdnFoBFCFNdiyX', 'iaZWAXecuCuBx4FnX']],
            })
            .exactOptional(),
          ended: z
            .boolean()
            .meta({
              description: 'Always `false` for entries returned by this endpoint.',
              examples: [false],
            })
            .exactOptional(),
          callerRequestedId: z
            .string()
            .meta({
              description: 'Client-supplied correlation id for the call request.',
              examples: [
                '7b96e74d-1e01-412a-8bcb-145db1bc9ac4-38b61a15-8c41-4ee4-be75-977c48cd94ea',
              ],
            })
            .exactOptional(),
          features: z
            .array(z.string())
            .meta({
              description: 'Feature flags negotiated for this call.',
              examples: [['audio', 'screen-share', 'transfer', 'hold']],
            })
            .exactOptional(),
          _updatedAt: z
            .string()
            .meta({
              description: 'When the call record was last updated.',
              examples: ['2026-04-30T13:31:12.993Z'],
            })
            .exactOptional(),
          acceptedAt: z
            .string()
            .meta({
              description: 'Set once the callee accepts. Absent while ringing.',
              examples: ['2026-04-30T13:31:10.070Z'],
            })
            .exactOptional(),
          activatedAt: z
            .string()
            .meta({
              description: 'Set once media becomes active. Absent while ringing.',
              examples: ['2026-04-30T13:31:12.698Z'],
            })
            .exactOptional(),
        }),
      )
      .meta({ description: 'All in-flight calls the authenticated user participates in.' })
      .exactOptional(),
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
  }),
})

export const getApiV1MediaCallsInfoHandler = defineHandler({
  query: z.object({ callId: z.string() }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.object({
    call: z
      .object({
        _id: z.string().meta({ description: 'The media call ID.' }).exactOptional(),
        service: z.literal('webrtc').exactOptional(),
        kind: z.literal('direct').exactOptional(),
        state: z.enum(['none', 'ringing', 'accepted', 'active', 'hangup']).exactOptional(),
        createdBy: z
          .object({})
          .meta({ description: 'The actor who created the call.' })
          .exactOptional(),
        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
        caller: z
          .object({
            type: z.string().exactOptional(),
            id: z.string().exactOptional(),
            contractId: z.string().exactOptional(),
            displayName: z.string().exactOptional(),
            username: z.string().exactOptional(),
            sipExtension: z.string().exactOptional(),
          })
          .meta({ description: 'The party that started the call. `type` is `user` or `sip`.' })
          .exactOptional(),
        callee: z
          .object({
            type: z.string().exactOptional(),
            id: z.string().exactOptional(),
            contractId: z.string().exactOptional(),
            displayName: z.string().exactOptional(),
            username: z.string().exactOptional(),
            sipExtension: z.string().exactOptional(),
          })
          .meta({ description: 'The party being called. `type` is `user` or `sip`.' })
          .exactOptional(),
        ended: z.boolean().exactOptional(),
        endedBy: z.object({}).exactOptional(),
        endedAt: z.iso.datetime({ offset: true }).exactOptional(),
        hangupReason: z.string().exactOptional(),
        expiresAt: z.iso.datetime({ offset: true }).exactOptional(),
        acceptedAt: z.iso.datetime({ offset: true }).exactOptional(),
        activatedAt: z.iso.datetime({ offset: true }).exactOptional(),
        uids: z
          .array(z.string())
          .meta({ description: 'The user IDs of the call participants.' })
          .exactOptional(),
        features: z.array(z.string()).exactOptional(),
        sipCallId: z
          .string()
          .meta({
            description:
              'The SIP Call-ID of an external call. Present only for calls that went through SIP.',
          })
          .exactOptional(),
        _updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
      })
      .exactOptional(),
    success: z.boolean().exactOptional(),
  }),
})

export const getApiV1AuditAuditionsHandler = defineHandler({
  query: z.object({
    startDate: z.iso.datetime({ offset: true }),
    endDate: z.iso.datetime({ offset: true }),
  }),
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  response: z.strictObject({
    auditions: z
      .array(
        z.strictObject({
          _id: z.string(),
          _updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
          ts: z.iso.datetime({ offset: true }),
          results: z.number(),
          u: z.strictObject({
            _id: z.string(),
            username: z.string().exactOptional(),
            name: z.string().exactOptional(),
            avatarETag: z.string().exactOptional(),
          }),
          fields: z.strictObject({
            type: z.string(),
            msg: z.string().nullable().exactOptional(),
            startDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            endDate: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            rids: z.array(z.string()).nullable().exactOptional(),
            room: z.string().nullable().exactOptional(),
            users: z.array(z.string()).nullable().exactOptional(),
            visitor: z.string().nullable().exactOptional(),
            agent: z.string().nullable().exactOptional(),
            filters: z.string().nullable().exactOptional(),
          }),
        }),
      )
      .meta({ description: 'The audit log entries recorded in the requested period.' }),
    success: z.boolean(),
  }),
})

export const postApiV1AuditMessagesHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.strictObject({
    rid: z
      .string()
      .meta({ description: 'The ID of the room to search in. Optional.', examples: ['GENERAL'] })
      .exactOptional(),
    startDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The beginning of the period to search, as an ISO date string.',
        examples: ['2026-08-01T00:00:00.000Z'],
      }),
    endDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end of the period to search, as an ISO date string.',
        examples: ['2026-08-20T23:59:59.999Z'],
      }),
    users: z
      .array(z.string())
      .meta({
        description: 'The usernames whose messages are audited.',
        examples: [['dana.reyes']],
      }),
    msg: z
      .string()
      .nullable()
      .meta({
        description: 'The text to search for in the messages.',
        examples: ['incident report'],
      }),
    type: z
      .string()
      .meta({
        description:
          'The audit target. Use `u` for users, `d` for a direct message, or `l` for Omnichannel rooms. When `rid` is provided, the room ID determines the target.',
        examples: ['u'],
      }),
    visitor: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the Omnichannel visitor to audit.',
        examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
      })
      .exactOptional(),
    agent: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the Omnichannel agent to audit.',
        examples: ['rbAXPnMktTFbNpwtJ'],
      })
      .exactOptional(),
  }),
  response: z.strictObject({
    messages: z
      .array(
        z.object({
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
        }),
      )
      .meta({ description: 'The messages matching the audit search.' }),
    success: z.boolean(),
  }),
})

export const postApiV1AuditOmnichannelMessagesHandler = defineHandler({
  header: z.object({ 'x-user-id': z.string(), 'x-auth-token': z.string() }),
  json: z.strictObject({
    startDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The beginning of the period to search, as an ISO date string.',
        examples: ['2026-08-01T00:00:00.000Z'],
      }),
    endDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end of the period to search, as an ISO date string.',
        examples: ['2026-08-20T23:59:59.999Z'],
      }),
    users: z
      .array(z.string())
      .meta({
        description: 'The usernames associated with the audit search.',
        examples: [['dana.reyes']],
      }),
    msg: z
      .string()
      .nullable()
      .meta({ description: 'The text to search for in the messages.', examples: ['refund'] }),
    type: z
      .string()
      .meta({ description: 'The audit type recorded in the audit log.', examples: ['u'] }),
    visitor: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the Omnichannel visitor to audit.',
        examples: ['8f4c2d1e9a7b6c5d3e2f1a0b'],
      })
      .exactOptional(),
    agent: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the Omnichannel agent to audit.',
        examples: ['rbAXPnMktTFbNpwtJ'],
      })
      .exactOptional(),
  }),
  response: z.strictObject({
    messages: z
      .array(
        z.object({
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
        }),
      )
      .meta({ description: 'The Omnichannel messages matching the audit search.' }),
    success: z.boolean(),
  }),
})
