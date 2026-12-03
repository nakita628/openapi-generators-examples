import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const MessageSchema = type({
  'text?': 'string',
  'time?': 'number.integer',
  'userId?': 'string',
  'userName?': 'string',
}).configure({ ref: 'Message' })

export type Message = typeof MessageSchema.infer

export const SessionInfoSchema = type({
  'authorID?': 'string',
  'groupID?': 'string',
  'id?': 'string',
  'validUntil?': 'number.integer',
}).configure({ ref: 'SessionInfo' })

export type SessionInfo = typeof SessionInfoSchema.infer

export const UserInfoSchema = type({
  'colorId?': 'string',
  'id?': 'string',
  'name?': 'string',
  'timestamp?': 'number.integer',
}).configure({ ref: 'UserInfo' })

export type UserInfo = typeof UserInfoSchema.infer

export const AuthorIDParamsSchema = resolver(type('string'))
export const AuthorMapperParamsSchema = resolver(type('string'))
export const DestinationIDParamsSchema = resolver(type('string'))
export const EndParamsSchema = resolver(type('string'))
export const EndRevParamsSchema = resolver(type('string'))
export const ForceParamsSchema = resolver(type('string'))
export const GroupIDParamsSchema = resolver(type('string'))
export const GroupMapperParamsSchema = resolver(type('string'))
export const HtmlParamsSchema = resolver(type('string'))
export const MsgParamsSchema = resolver(type('string'))
export const NameParamsSchema = resolver(type('string'))
export const PadIDParamsSchema = resolver(type('string'))
export const PadNameParamsSchema = resolver(type('string'))
export const PublicStatusParamsSchema = resolver(type('string'))
export const RevParamsSchema = resolver(type('string'))
export const RoIDParamsSchema = resolver(type('string'))
export const SessionIDParamsSchema = resolver(type('string'))
export const SourceIDParamsSchema = resolver(type('string'))
export const StartParamsSchema = resolver(type('string'))
export const StartRevParamsSchema = resolver(type('string'))
export const TextParamsSchema = resolver(type('string'))
export const TimeParamsSchema = resolver(type('string'))
export const ValidUntilParamsSchema = resolver(type('string'))

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
      ),
    },
  },
  description: 'generic api error (code 1)',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
      ),
    },
  },
  description: 'internal api error (code 2)',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
      ),
    },
  },
  description: 'no such function (code 4)',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
      ),
    },
  },
  description: 'ok (code 0)',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
      ),
    },
  },
  description: 'no or wrong API key (code 4)',
}
