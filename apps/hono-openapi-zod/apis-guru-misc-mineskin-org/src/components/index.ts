import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const GenerateOptionsSchema = z
  .object({
    model: z.enum(['steve', 'slim']).default('steve').meta({ deprecated: true }).exactOptional(),
    name: z.string().max(20).exactOptional(),
    variant: z
      .enum(['classic', 'slim'])
      .meta({
        description: 'Skin variant - automatically determined based on the image if not specified',
      })
      .exactOptional(),
    visibility: z
      .union([z.literal(0), z.literal(1)])
      .default(0)
      .meta({ description: 'Visibility of the generated skin. 0 for public, 1 for private' })
      .exactOptional(),
  })
  .meta({ ref: 'GenerateOptions' })

export type GenerateOptions = z.infer<typeof GenerateOptionsSchema>

export const PartialSkinInfoSchema = z
  .object({ id: z.int(), name: z.string(), time: z.int(), url: z.string() })
  .meta({ ref: 'PartialSkinInfo' })

export type PartialSkinInfo = z.infer<typeof PartialSkinInfoSchema>

export const TextureInfoSchema = z
  .object({
    signature: z.string().exactOptional(),
    url: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'TextureInfo' })

export type TextureInfo = z.infer<typeof TextureInfoSchema>

export const SkinDataSchema = z
  .object({ texture: TextureInfoSchema.exactOptional(), uuid: z.string().exactOptional() })
  .meta({ ref: 'SkinData' })

export type SkinData = z.infer<typeof SkinDataSchema>

export const SkinInfoSchema = z
  .object({
    account: z.int().exactOptional(),
    accountId: z.int().meta({ deprecated: true }).exactOptional(),
    data: SkinDataSchema,
    duration: z.number().exactOptional(),
    id: z.int(),
    idStr: z.string().exactOptional(),
    model: z.enum(['slim', 'steve', 'unknown']).meta({ deprecated: true }),
    name: z.string().exactOptional(),
    private: z.boolean().exactOptional(),
    server: z.string().exactOptional(),
    timestamp: z.number().exactOptional(),
    uuid: z.string().exactOptional(),
    variant: z.enum(['classic', 'slim']).exactOptional(),
    views: z.number().exactOptional(),
  })
  .meta({ ref: 'SkinInfo' })

export type SkinInfo = z.infer<typeof SkinInfoSchema>

export const StatsSchema = z
  .object({ delay: z.number().exactOptional(), server: z.string().exactOptional() })
  .meta({ ref: 'Stats' })

export type Stats = z.infer<typeof StatsSchema>

export const UserValidationSchema = z
  .object({
    name: z.string().exactOptional(),
    uuid: z.string().exactOptional(),
    valid: z.boolean(),
  })
  .meta({ ref: 'UserValidation' })

export type UserValidation = z.infer<typeof UserValidationSchema>

export const UserAgentParamsSchema = resolver(z.string())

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
        z.object({
          delay: z.int().exactOptional(),
          next: z.int().exactOptional(),
          nextRelative: z.int().exactOptional(),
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
        z.object({
          error: z.string().meta({ description: 'Error message' }),
          errorCode: z
            .string()
            .meta({
              description:
                'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
            })
            .exactOptional(),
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
        z.intersection(
          SkinInfoSchema,
          z.object({
            duplicate: z.boolean().exactOptional(),
            nextRequest: z.int().exactOptional(),
          }),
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
        z.object({
          delay: z
            .int()
            .meta({ description: "The API's current delay in seconds" })
            .exactOptional(),
          error: z.string().meta({ description: 'Error message' }),
          nextRequest: z
            .int()
            .meta({ description: 'Unix timestamp when the next request is allowed' })
            .exactOptional(),
        }),
      ),
    },
  },
  description: 'Response if the client sent a request too soon',
}
