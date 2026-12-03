import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const GenerateOptionsSchema = type({
  'model?': "'steve' | 'slim'",
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
  ),
  'variant?': type("'classic' | 'slim'").describe(
    'Skin variant - automatically determined based on the image if not specified',
  ),
  'visibility?': type('0 | 1').describe(
    'Visibility of the generated skin. 0 for public, 1 for private',
  ),
}).configure({ ref: 'GenerateOptions' })

export type GenerateOptions = typeof GenerateOptionsSchema.infer

export const PartialSkinInfoSchema = type({
  id: 'number.integer',
  name: 'string',
  time: 'number.integer',
  url: 'string',
}).configure({ ref: 'PartialSkinInfo' })

export type PartialSkinInfo = typeof PartialSkinInfoSchema.infer

export const TextureInfoSchema = type({
  'signature?': 'string',
  'url?': 'string',
  'value?': 'string',
}).configure({ ref: 'TextureInfo' })

export type TextureInfo = typeof TextureInfoSchema.infer

export const SkinDataSchema = type({ 'texture?': TextureInfoSchema, 'uuid?': 'string' }).configure({
  ref: 'SkinData',
})

export type SkinData = typeof SkinDataSchema.infer

export const SkinInfoSchema = type({
  'account?': 'number.integer',
  'accountId?': 'number.integer',
  data: SkinDataSchema,
  'duration?': 'number',
  id: 'number.integer',
  'idStr?': 'string',
  model: "'slim' | 'steve' | 'unknown'",
  'name?': 'string',
  'private?': 'boolean',
  'server?': 'string',
  'timestamp?': 'number',
  'uuid?': 'string',
  'variant?': "'classic' | 'slim'",
  'views?': 'number',
}).configure({ ref: 'SkinInfo' })

export type SkinInfo = typeof SkinInfoSchema.infer

export const StatsSchema = type({ 'delay?': 'number', 'server?': 'string' }).configure({
  ref: 'Stats',
})

export type Stats = typeof StatsSchema.infer

export const UserValidationSchema = type({
  'name?': 'string',
  'uuid?': 'string',
  valid: 'boolean',
}).configure({ ref: 'UserValidation' })

export type UserValidation = typeof UserValidationSchema.infer

export const UserAgentParamsSchema = resolver(type('string'))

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
        type({
          'delay?': 'number.integer',
          'next?': 'number.integer',
          'nextRelative?': 'number.integer',
        }),
      ),
    },
  },
  description: 'Delay info for the requesting client',
}
export const ErrorResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type({
          error: type('string').describe('Error message'),
          'errorCode?': type('string').describe(
            'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
          ),
        }),
      ),
    },
  },
  description: 'Response if an error occured',
}
export const GeneratedSkinResponse = {
  content: {
    'application/json': {
      schema: resolver(
        type(SkinInfoSchema).and(
          type({ 'duplicate?': 'boolean', 'nextRequest?': 'number.integer' }),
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
        type({
          'delay?': type('number.integer').describe("The API's current delay in seconds"),
          error: type('string').describe('Error message'),
          'nextRequest?': type('number.integer').describe(
            'Unix timestamp when the next request is allowed',
          ),
        }),
      ),
    },
  },
  description: 'Response if the client sent a request too soon',
}
