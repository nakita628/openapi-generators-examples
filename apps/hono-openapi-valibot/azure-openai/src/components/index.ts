import * as v from 'valibot'

export const ErrorResponseSchema = v.pipe(
  v.partial(
    v.object({
      error: v.partial(
        v.object({ code: v.string(), message: v.string(), param: v.string(), type: v.string() }),
      ),
    }),
  ),
  v.metadata({ ref: 'errorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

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
