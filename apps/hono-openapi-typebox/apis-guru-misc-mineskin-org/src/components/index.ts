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

export const GenerateOptionsSchema = Type.Object(
  {
    model: Type.Optional(
      Type.Union([Type.Literal('steve'), Type.Literal('slim')], {
        deprecated: true,
        default: 'steve',
      }),
    ),
    name: Type.Optional(Type.String({ maxLength: 20 })),
    variant: Type.Optional(
      Type.Union([Type.Literal('classic'), Type.Literal('slim')], {
        description: 'Skin variant - automatically determined based on the image if not specified',
      }),
    ),
    visibility: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Visibility of the generated skin. 0 for public, 1 for private',
        default: 0,
      }),
    ),
  },
  { ref: 'GenerateOptions' },
)

export type GenerateOptions = Static<typeof GenerateOptionsSchema>

export const PartialSkinInfoSchema = Type.Object(
  { id: Type.Integer(), name: Type.String(), time: Type.Integer(), url: Type.String() },
  { ref: 'PartialSkinInfo' },
)

export type PartialSkinInfo = Static<typeof PartialSkinInfoSchema>

export const TextureInfoSchema = Type.Object(
  {
    signature: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'TextureInfo' },
)

export type TextureInfo = Static<typeof TextureInfoSchema>

export const SkinDataSchema = Type.Object(
  { texture: Type.Optional(TextureInfoSchema), uuid: Type.Optional(Type.String()) },
  { ref: 'SkinData' },
)

export type SkinData = Static<typeof SkinDataSchema>

export const SkinInfoSchema = Type.Object(
  {
    account: Type.Optional(Type.Integer()),
    accountId: Type.Optional(Type.Integer({ deprecated: true })),
    data: SkinDataSchema,
    duration: Type.Optional(Type.Number()),
    id: Type.Integer(),
    idStr: Type.Optional(Type.String()),
    model: Type.Union([Type.Literal('slim'), Type.Literal('steve'), Type.Literal('unknown')], {
      deprecated: true,
    }),
    name: Type.Optional(Type.String()),
    private: Type.Optional(Type.Boolean()),
    server: Type.Optional(Type.String()),
    timestamp: Type.Optional(Type.Number()),
    uuid: Type.Optional(Type.String()),
    variant: Type.Optional(Type.Union([Type.Literal('classic'), Type.Literal('slim')])),
    views: Type.Optional(Type.Number()),
  },
  { ref: 'SkinInfo' },
)

export type SkinInfo = Static<typeof SkinInfoSchema>

export const StatsSchema = Type.Object(
  { delay: Type.Optional(Type.Number()), server: Type.Optional(Type.String()) },
  { ref: 'Stats' },
)

export type Stats = Static<typeof StatsSchema>

export const UserValidationSchema = Type.Object(
  { name: Type.Optional(Type.String()), uuid: Type.Optional(Type.String()), valid: Type.Boolean() },
  { ref: 'UserValidation' },
)

export type UserValidation = Static<typeof UserValidationSchema>

export const UserAgentParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeySecurityScheme = {
  description: 'Get your key from https://mineskin.org/apikey',
  in: 'query',
  name: 'key',
  type: 'apiKey',
}
export const BearerAuthSecurityScheme = {
  description: 'Get your key from https://mineskin.org/apikey',
  scheme: 'bearer',
  type: 'http',
}

export const DelayInfoResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            delay: Type.Optional(Type.Integer()),
            next: Type.Optional(Type.Integer()),
            nextRelative: Type.Optional(Type.Integer()),
          }),
        ),
      ),
    },
  },
  description: 'Delay info for the requesting client',
}
export const ErrorResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            error: Type.String({ description: 'Error message' }),
            errorCode: Type.Optional(
              Type.String({
                description:
                  'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
              }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Response if an error occured',
}
export const GeneratedSkinResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Intersect([
            SkinInfoSchema,
            Type.Object({
              duplicate: Type.Optional(Type.Boolean()),
              nextRequest: Type.Optional(Type.Integer()),
            }),
          ]),
        ),
      ),
    },
  },
  description: 'Successfully generated skin info',
}
export const RateLimitResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(
          Type.Object({
            delay: Type.Optional(
              Type.Integer({ description: "The API's current delay in seconds" }),
            ),
            error: Type.String({ description: 'Error message' }),
            nextRequest: Type.Optional(
              Type.Integer({ description: 'Unix timestamp when the next request is allowed' }),
            ),
          }),
        ),
      ),
    },
  },
  description: 'Response if the client sent a request too soon',
}
