import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const MessageSchema = Type.Object(
  {
    text: Type.Optional(Type.String()),
    time: Type.Optional(Type.Integer()),
    userId: Type.Optional(Type.String()),
    userName: Type.Optional(Type.String()),
  },
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const SessionInfoSchema = Type.Object(
  {
    authorID: Type.Optional(Type.String()),
    groupID: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    validUntil: Type.Optional(Type.Integer()),
  },
  { ref: 'SessionInfo' },
)

export type SessionInfo = Static<typeof SessionInfoSchema>

export const UserInfoSchema = Type.Object(
  {
    colorId: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.Integer()),
  },
  { ref: 'UserInfo' },
)

export type UserInfo = Static<typeof UserInfoSchema>

export const AuthorIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuthorMapperParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DestinationIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EndParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EndRevParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ForceParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GroupIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const GroupMapperParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const HtmlParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MsgParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const NameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PadIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PadNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PublicStatusParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RevParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const RoIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SessionIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SourceIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StartParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const StartRevParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TextParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TimeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ValidUntilParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeySecurityScheme = { in: 'query', name: 'apikey', type: 'apiKey' }

export const ApiErrorResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            code: Type.Optional(Type.Integer({ examples: [1] })),
            data: Type.Optional(Type.Object({}, { examples: [null] })),
            message: Type.Optional(Type.String({ examples: ['error message'] })),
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
        toStandardSchemaV1(
          Type.Object({
            code: Type.Optional(Type.Integer({ examples: [2] })),
            data: Type.Optional(Type.Object({}, { examples: [null] })),
            message: Type.Optional(Type.String({ examples: ['internal error'] })),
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
        toStandardSchemaV1(
          Type.Object({
            code: Type.Optional(Type.Integer({ examples: [3] })),
            data: Type.Optional(Type.Object({}, { examples: [null] })),
            message: Type.Optional(Type.String({ examples: ['no such function'] })),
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
        toStandardSchemaV1(
          Type.Object({
            code: Type.Optional(Type.Integer({ examples: [0] })),
            data: Type.Optional(Type.Object({}, { examples: [null] })),
            message: Type.Optional(Type.String({ examples: ['ok'] })),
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
        toStandardSchemaV1(
          Type.Object({
            code: Type.Optional(Type.Integer({ examples: [4] })),
            data: Type.Optional(Type.Object({}, { examples: [null] })),
            message: Type.Optional(Type.String({ examples: ['no or wrong API key'] })),
          }),
        ),
      ),
    },
  },
  description: 'no or wrong API key (code 4)',
}
