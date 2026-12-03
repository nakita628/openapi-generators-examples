import { Type, type Static } from 'typebox'

export const MessageSchema = Type.Object({
  text: Type.Optional(Type.String()),
  time: Type.Optional(Type.Integer()),
  userId: Type.Optional(Type.String()),
  userName: Type.Optional(Type.String()),
})

export type Message = Static<typeof MessageSchema>

export const SessionInfoSchema = Type.Object({
  authorID: Type.Optional(Type.String()),
  groupID: Type.Optional(Type.String()),
  id: Type.Optional(Type.String()),
  validUntil: Type.Optional(Type.Integer()),
})

export type SessionInfo = Static<typeof SessionInfoSchema>

export const UserInfoSchema = Type.Object({
  colorId: Type.Optional(Type.String()),
  id: Type.Optional(Type.String()),
  name: Type.Optional(Type.String()),
  timestamp: Type.Optional(Type.Integer()),
})

export type UserInfo = Static<typeof UserInfoSchema>

export const AuthorIDParamsSchema = Type.String()
export const AuthorMapperParamsSchema = Type.String()
export const DestinationIDParamsSchema = Type.String()
export const EndParamsSchema = Type.String()
export const EndRevParamsSchema = Type.String()
export const ForceParamsSchema = Type.String()
export const GroupIDParamsSchema = Type.String()
export const GroupMapperParamsSchema = Type.String()
export const HtmlParamsSchema = Type.String()
export const MsgParamsSchema = Type.String()
export const NameParamsSchema = Type.String()
export const PadIDParamsSchema = Type.String()
export const PadNameParamsSchema = Type.String()
export const PublicStatusParamsSchema = Type.String()
export const RevParamsSchema = Type.String()
export const RoIDParamsSchema = Type.String()
export const SessionIDParamsSchema = Type.String()
export const SourceIDParamsSchema = Type.String()
export const StartParamsSchema = Type.String()
export const StartRevParamsSchema = Type.String()
export const TextParamsSchema = Type.String()
export const TimeParamsSchema = Type.String()
export const ValidUntilParamsSchema = Type.String()

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: Type.Object({
        code: Type.Optional(Type.Integer({ examples: [1] })),
        data: Type.Optional(Type.Object({}, { examples: [null] })),
        message: Type.Optional(Type.String({ examples: ['error message'] })),
      }),
    },
  },
  description: 'generic api error (code 1)',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: Type.Object({
        code: Type.Optional(Type.Integer({ examples: [2] })),
        data: Type.Optional(Type.Object({}, { examples: [null] })),
        message: Type.Optional(Type.String({ examples: ['internal error'] })),
      }),
    },
  },
  description: 'internal api error (code 2)',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      schema: Type.Object({
        code: Type.Optional(Type.Integer({ examples: [3] })),
        data: Type.Optional(Type.Object({}, { examples: [null] })),
        message: Type.Optional(Type.String({ examples: ['no such function'] })),
      }),
    },
  },
  description: 'no such function (code 4)',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: Type.Object({
        code: Type.Optional(Type.Integer({ examples: [0] })),
        data: Type.Optional(Type.Object({}, { examples: [null] })),
        message: Type.Optional(Type.String({ examples: ['ok'] })),
      }),
    },
  },
  description: 'ok (code 0)',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: Type.Object({
        code: Type.Optional(Type.Integer({ examples: [4] })),
        data: Type.Optional(Type.Object({}, { examples: [null] })),
        message: Type.Optional(Type.String({ examples: ['no or wrong API key'] })),
      }),
    },
  },
  description: 'no or wrong API key (code 4)',
}
