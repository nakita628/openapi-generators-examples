import * as z from 'zod'

export const MessageSchema = z.object({
  text: z.string().exactOptional(),
  time: z.int().exactOptional(),
  userId: z.string().exactOptional(),
  userName: z.string().exactOptional(),
})

export type Message = z.infer<typeof MessageSchema>

export const SessionInfoSchema = z.object({
  authorID: z.string().exactOptional(),
  groupID: z.string().exactOptional(),
  id: z.string().exactOptional(),
  validUntil: z.int().exactOptional(),
})

export type SessionInfo = z.infer<typeof SessionInfoSchema>

export const UserInfoSchema = z.object({
  colorId: z.string().exactOptional(),
  id: z.string().exactOptional(),
  name: z.string().exactOptional(),
  timestamp: z.int().exactOptional(),
})

export type UserInfo = z.infer<typeof UserInfoSchema>

export const AuthorIDParamsSchema = z.string()
export const AuthorMapperParamsSchema = z.string()
export const DestinationIDParamsSchema = z.string()
export const EndParamsSchema = z.string()
export const EndRevParamsSchema = z.string()
export const ForceParamsSchema = z.string()
export const GroupIDParamsSchema = z.string()
export const GroupMapperParamsSchema = z.string()
export const HtmlParamsSchema = z.string()
export const MsgParamsSchema = z.string()
export const NameParamsSchema = z.string()
export const PadIDParamsSchema = z.string()
export const PadNameParamsSchema = z.string()
export const PublicStatusParamsSchema = z.string()
export const RevParamsSchema = z.string()
export const RoIDParamsSchema = z.string()
export const SessionIDParamsSchema = z.string()
export const SourceIDParamsSchema = z.string()
export const StartParamsSchema = z.string()
export const StartRevParamsSchema = z.string()
export const TextParamsSchema = z.string()
export const TimeParamsSchema = z.string()
export const ValidUntilParamsSchema = z.string()

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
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
    },
  },
  description: 'generic api error (code 1)',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: z.object({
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
    },
  },
  description: 'internal api error (code 2)',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      schema: z.object({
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
    },
  },
  description: 'no such function (code 4)',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: z.object({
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
    },
  },
  description: 'ok (code 0)',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: z.object({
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
    },
  },
  description: 'no or wrong API key (code 4)',
}
