import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const MessageSchema = v.pipe(
  v.partial(
    v.object({
      text: v.string(),
      time: v.pipe(v.number(), v.integer()),
      userId: v.string(),
      userName: v.string(),
    }),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const SessionInfoSchema = v.pipe(
  v.partial(
    v.object({
      authorID: v.string(),
      groupID: v.string(),
      id: v.string(),
      validUntil: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'SessionInfo' }),
)

export type SessionInfo = v.InferOutput<typeof SessionInfoSchema>

export const UserInfoSchema = v.pipe(
  v.partial(
    v.object({
      colorId: v.string(),
      id: v.string(),
      name: v.string(),
      timestamp: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'UserInfo' }),
)

export type UserInfo = v.InferOutput<typeof UserInfoSchema>

export const AuthorIDParamsSchema = resolver(v.string())
export const AuthorMapperParamsSchema = resolver(v.string())
export const DestinationIDParamsSchema = resolver(v.string())
export const EndParamsSchema = resolver(v.string())
export const EndRevParamsSchema = resolver(v.string())
export const ForceParamsSchema = resolver(v.string())
export const GroupIDParamsSchema = resolver(v.string())
export const GroupMapperParamsSchema = resolver(v.string())
export const HtmlParamsSchema = resolver(v.string())
export const MsgParamsSchema = resolver(v.string())
export const NameParamsSchema = resolver(v.string())
export const PadIDParamsSchema = resolver(v.string())
export const PadNameParamsSchema = resolver(v.string())
export const PublicStatusParamsSchema = resolver(v.string())
export const RevParamsSchema = resolver(v.string())
export const RoIDParamsSchema = resolver(v.string())
export const SessionIDParamsSchema = resolver(v.string())
export const SourceIDParamsSchema = resolver(v.string())
export const StartParamsSchema = resolver(v.string())
export const StartRevParamsSchema = resolver(v.string())
export const TextParamsSchema = resolver(v.string())
export const TimeParamsSchema = resolver(v.string())
export const ValidUntilParamsSchema = resolver(v.string())

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
            data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['error message'] })),
          }),
        ),
      ),
    },
  },
  description: 'generic api error (code 1)',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
            data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['internal error'] })),
          }),
        ),
      ),
    },
  },
  description: 'internal api error (code 2)',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
            data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['no such function'] })),
          }),
        ),
      ),
    },
  },
  description: 'no such function (code 4)',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
            data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
          }),
        ),
      ),
    },
  },
  description: 'ok (code 0)',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.partial(
          v.object({
            code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
            data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
            message: v.pipe(v.string(), v.metadata({ examples: ['no or wrong API key'] })),
          }),
        ),
      ),
    },
  },
  description: 'no or wrong API key (code 4)',
}
