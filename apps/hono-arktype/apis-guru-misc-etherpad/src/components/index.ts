import { type } from 'arktype'

export const MessageSchema = type({
  'text?': 'string',
  'time?': 'number.integer',
  'userId?': 'string',
  'userName?': 'string',
})

export type Message = typeof MessageSchema.infer

export const SessionInfoSchema = type({
  'authorID?': 'string',
  'groupID?': 'string',
  'id?': 'string',
  'validUntil?': 'number.integer',
})

export type SessionInfo = typeof SessionInfoSchema.infer

export const UserInfoSchema = type({
  'colorId?': 'string',
  'id?': 'string',
  'name?': 'string',
  'timestamp?': 'number.integer',
})

export type UserInfo = typeof UserInfoSchema.infer

export const AuthorIDParamsSchema = type('string')
export const AuthorMapperParamsSchema = type('string')
export const DestinationIDParamsSchema = type('string')
export const EndParamsSchema = type('string')
export const EndRevParamsSchema = type('string')
export const ForceParamsSchema = type('string')
export const GroupIDParamsSchema = type('string')
export const GroupMapperParamsSchema = type('string')
export const HtmlParamsSchema = type('string')
export const MsgParamsSchema = type('string')
export const NameParamsSchema = type('string')
export const PadIDParamsSchema = type('string')
export const PadNameParamsSchema = type('string')
export const PublicStatusParamsSchema = type('string')
export const RevParamsSchema = type('string')
export const RoIDParamsSchema = type('string')
export const SessionIDParamsSchema = type('string')
export const SourceIDParamsSchema = type('string')
export const StartParamsSchema = type('string')
export const StartRevParamsSchema = type('string')
export const TextParamsSchema = type('string')
export const TimeParamsSchema = type('string')
export const ValidUntilParamsSchema = type('string')

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
    },
  },
  description: 'generic api error (code 1)',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
    },
  },
  description: 'internal api error (code 2)',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      schema: type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
    },
  },
  description: 'no such function (code 4)',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
    },
  },
  description: 'ok (code 0)',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
    },
  },
  description: 'no or wrong API key (code 4)',
}
