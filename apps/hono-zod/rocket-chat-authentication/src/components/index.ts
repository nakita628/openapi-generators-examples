import * as z from 'zod'

export const AuthTokenParamsSchema = z
  .string()
  .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] })
export const AuthTokenNotRequiredParamsSchema = z
  .string()
  .meta({ examples: ['RScctEHSmLGZGywfIhWyRpyofhKOiMoUIpimhvheU3f'] })
export const UserIdParamsSchema = z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] })
export const UserIdNotRequiredParamsSchema = z.string().meta({ examples: ['rbAXPnMktTFbNpwtJ'] })

export const TrueSuccessResponse = {
  description: 'OK',
  content: {
    'application/json': {
      schema: z.object({ success: z.boolean().exactOptional() }),
      examples: { Success: { value: { success: true } } },
    },
  },
}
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
