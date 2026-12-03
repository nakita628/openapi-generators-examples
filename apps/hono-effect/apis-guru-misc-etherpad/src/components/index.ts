import { Schema } from 'effect'

export const MessageSchema = Schema.Struct({
  text: Schema.optionalKey(Schema.String),
  time: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  userId: Schema.optionalKey(Schema.String),
  userName: Schema.optionalKey(Schema.String),
})

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const SessionInfoSchema = Schema.Struct({
  authorID: Schema.optionalKey(Schema.String),
  groupID: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  validUntil: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type SessionInfo = Schema.Schema.Type<typeof SessionInfoSchema>

export const UserInfoSchema = Schema.Struct({
  colorId: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type UserInfo = Schema.Schema.Type<typeof UserInfoSchema>

export const AuthorIDParamsSchema = Schema.String
export const AuthorMapperParamsSchema = Schema.String
export const DestinationIDParamsSchema = Schema.String
export const EndParamsSchema = Schema.String
export const EndRevParamsSchema = Schema.String
export const ForceParamsSchema = Schema.String
export const GroupIDParamsSchema = Schema.String
export const GroupMapperParamsSchema = Schema.String
export const HtmlParamsSchema = Schema.String
export const MsgParamsSchema = Schema.String
export const NameParamsSchema = Schema.String
export const PadIDParamsSchema = Schema.String
export const PadNameParamsSchema = Schema.String
export const PublicStatusParamsSchema = Schema.String
export const RevParamsSchema = Schema.String
export const RoIDParamsSchema = Schema.String
export const SessionIDParamsSchema = Schema.String
export const SourceIDParamsSchema = Schema.String
export const StartParamsSchema = Schema.String
export const StartRevParamsSchema = Schema.String
export const TextParamsSchema = Schema.String
export const TimeParamsSchema = Schema.String
export const ValidUntilParamsSchema = Schema.String

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
        ),
        data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['error message'] }),
        ),
      }),
    },
  },
  description: 'generic api error (code 1)',
}
export const InternalErrorResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [2] }),
        ),
        data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['internal error'] }),
        ),
      }),
    },
  },
  description: 'internal api error (code 2)',
}
export const NotFoundResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [3] }),
        ),
        data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['no such function'] }),
        ),
      }),
    },
  },
  description: 'no such function (code 4)',
}
export const SuccessResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
        ),
        data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
        message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
      }),
    },
  },
  description: 'ok (code 0)',
}
export const UnauthorizedResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        code: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [4] }),
        ),
        data: Schema.optionalKey(Schema.Struct({}).annotate({ jsonSchemaExamples: [null] })),
        message: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['no or wrong API key'] }),
        ),
      }),
    },
  },
  description: 'no or wrong API key (code 4)',
}
