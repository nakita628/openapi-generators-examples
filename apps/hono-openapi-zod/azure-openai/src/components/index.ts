import * as z from 'zod'

export const ErrorResponseSchema = z
  .object({
    error: z
      .object({
        code: z.string().exactOptional(),
        message: z.string().exactOptional(),
        param: z.string().exactOptional(),
        type: z.string().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'errorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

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
