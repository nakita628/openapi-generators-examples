import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const MessageSchema = z
  .object({
    text: z.string().exactOptional(),
    time: z.int().exactOptional(),
    userId: z.string().exactOptional(),
    userName: z.string().exactOptional(),
  })
  .meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const SessionInfoSchema = z
  .object({
    authorID: z.string().exactOptional(),
    groupID: z.string().exactOptional(),
    id: z.string().exactOptional(),
    validUntil: z.int().exactOptional(),
  })
  .meta({ ref: 'SessionInfo' })

export type SessionInfo = z.infer<typeof SessionInfoSchema>

export const UserInfoSchema = z
  .object({
    colorId: z.string().exactOptional(),
    id: z.string().exactOptional(),
    name: z.string().exactOptional(),
    timestamp: z.int().exactOptional(),
  })
  .meta({ ref: 'UserInfo' })

export type UserInfo = z.infer<typeof UserInfoSchema>

export const AuthorIDParamsSchema = resolver(z.string())
export const AuthorMapperParamsSchema = resolver(z.string())
export const DestinationIDParamsSchema = resolver(z.string())
export const EndParamsSchema = resolver(z.string())
export const EndRevParamsSchema = resolver(z.string())
export const ForceParamsSchema = resolver(z.string())
export const GroupIDParamsSchema = resolver(z.string())
export const GroupMapperParamsSchema = resolver(z.string())
export const HtmlParamsSchema = resolver(z.string())
export const MsgParamsSchema = resolver(z.string())
export const NameParamsSchema = resolver(z.string())
export const PadIDParamsSchema = resolver(z.string())
export const PadNameParamsSchema = resolver(z.string())
export const PublicStatusParamsSchema = resolver(z.string())
export const RevParamsSchema = resolver(z.string())
export const RoIDParamsSchema = resolver(z.string())
export const SessionIDParamsSchema = resolver(z.string())
export const SourceIDParamsSchema = resolver(z.string())
export const StartParamsSchema = resolver(z.string())
export const StartRevParamsSchema = resolver(z.string())
export const TextParamsSchema = resolver(z.string())
export const TimeParamsSchema = resolver(z.string())
export const ValidUntilParamsSchema = resolver(z.string())

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          code: z
            .int()
            .meta({ examples: [1] })
            .exactOptional(),
          data: z
            .object({})
            .meta({ examples: [null] })
            .exactOptional(),
          message: z
            .string()
            .meta({ examples: ['error message'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'generic api error (code 1)',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          code: z
            .int()
            .meta({ examples: [2] })
            .exactOptional(),
          data: z
            .object({})
            .meta({ examples: [null] })
            .exactOptional(),
          message: z
            .string()
            .meta({ examples: ['internal error'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'internal api error (code 2)',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          code: z
            .int()
            .meta({ examples: [3] })
            .exactOptional(),
          data: z
            .object({})
            .meta({ examples: [null] })
            .exactOptional(),
          message: z
            .string()
            .meta({ examples: ['no such function'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'no such function (code 4)',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          code: z
            .int()
            .meta({ examples: [0] })
            .exactOptional(),
          data: z
            .object({})
            .meta({ examples: [null] })
            .exactOptional(),
          message: z
            .string()
            .meta({ examples: ['ok'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'ok (code 0)',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: resolver(
        z.object({
          code: z
            .int()
            .meta({ examples: [4] })
            .exactOptional(),
          data: z
            .object({})
            .meta({ examples: [null] })
            .exactOptional(),
          message: z
            .string()
            .meta({ examples: ['no or wrong API key'] })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'no or wrong API key (code 4)',
}
