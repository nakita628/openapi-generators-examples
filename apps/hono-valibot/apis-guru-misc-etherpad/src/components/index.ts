import * as v from 'valibot'

export const MessageSchema = v.partial(
  v.object({
    text: v.string(),
    time: v.pipe(v.number(), v.integer()),
    userId: v.string(),
    userName: v.string(),
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const SessionInfoSchema = v.partial(
  v.object({
    authorID: v.string(),
    groupID: v.string(),
    id: v.string(),
    validUntil: v.pipe(v.number(), v.integer()),
  }),
)

export type SessionInfo = v.InferOutput<typeof SessionInfoSchema>

export const UserInfoSchema = v.partial(
  v.object({
    colorId: v.string(),
    id: v.string(),
    name: v.string(),
    timestamp: v.pipe(v.number(), v.integer()),
  }),
)

export type UserInfo = v.InferOutput<typeof UserInfoSchema>

export const AuthorIDParamsSchema = v.string()
export const AuthorMapperParamsSchema = v.string()
export const DestinationIDParamsSchema = v.string()
export const EndParamsSchema = v.string()
export const EndRevParamsSchema = v.string()
export const ForceParamsSchema = v.string()
export const GroupIDParamsSchema = v.string()
export const GroupMapperParamsSchema = v.string()
export const HtmlParamsSchema = v.string()
export const MsgParamsSchema = v.string()
export const NameParamsSchema = v.string()
export const PadIDParamsSchema = v.string()
export const PadNameParamsSchema = v.string()
export const PublicStatusParamsSchema = v.string()
export const RevParamsSchema = v.string()
export const RoIDParamsSchema = v.string()
export const SessionIDParamsSchema = v.string()
export const SourceIDParamsSchema = v.string()
export const StartParamsSchema = v.string()
export const StartRevParamsSchema = v.string()
export const TextParamsSchema = v.string()
export const TimeParamsSchema = v.string()
export const ValidUntilParamsSchema = v.string()

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['error message'] })),
        }),
      ),
    },
  },
  description: 'generic api error (code 1)',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['internal error'] })),
        }),
      ),
    },
  },
  description: 'internal api error (code 2)',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['no such function'] })),
        }),
      ),
    },
  },
  description: 'no such function (code 4)',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
        }),
      ),
    },
  },
  description: 'ok (code 0)',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          code: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [4] })),
          data: v.pipe(v.object({}), v.metadata({ examples: [null] })),
          message: v.pipe(v.string(), v.metadata({ examples: ['no or wrong API key'] })),
        }),
      ),
    },
  },
  description: 'no or wrong API key (code 4)',
}
