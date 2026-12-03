export const ApiTokenSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'X-Cybozu-API-Token',
  description:
    'API token authentication (recommended). Specify a token generated in the app settings in the X-Cybozu-API-Token header. To target multiple apps, list tokens separated by commas. Because tokens are scoped per app, some APIs such as user/organization/group management (User API) and space administration require password authentication.',
} as const

export const PasswordAuthSecurityScheme = {
  type: 'apiKey',
  in: 'header',
  name: 'X-Cybozu-Authorization',
  description:
    'Password authentication. Specify the Base64-encoded value of `login-name:password` in the X-Cybozu-Authorization header. Use it for APIs that cannot be executed with an API token (User API, space administration, etc.). Intended for server-side use; do not enter credentials into a shared or public Try console.',
} as const

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  description:
    'OAuth2 authentication (authorization code flow). Used when a user delegates permissions to a third-party app. Requires prior OAuth client registration (client ID/secret); the required scopes are specified per operation in `security`. Use exactly one method; it is not combined with token/password authentication.',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://{subdomain}.cybozu.com/oauth2/authorization',
      tokenUrl: 'https://{subdomain}.cybozu.com/oauth2/token',
      scopes: {
        'k:app_record:read': 'Read records.',
        'k:app_record:write': 'Add, update, and delete records.',
        'k:app_settings:read': 'Read app settings.',
        'k:app_settings:write': 'Change app settings.',
        'k:file:read': 'Download files.',
        'k:file:write': 'Upload files.',
      },
    },
  },
} as const
