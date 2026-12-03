import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorResponseSchema = type({
  'error?': type({
    'code?': 'string',
    'message?': 'string',
    'param?': 'string',
    'type?': 'string',
  }),
}).configure({ ref: 'errorResponse' })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const BearerSecurityScheme = {
  type: 'oauth2',
  flows: {
    implicit: {
      authorizationUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
      scopes: {},
    },
  },
  'x-tokenInfoFunc': 'api.middleware.auth.bearer_auth',
  'x-scopeValidateFunc': 'api.middleware.auth.validate_scopes',
}
export const ApiKeySecurityScheme = { type: 'apiKey', name: 'api-key', in: 'header' }
