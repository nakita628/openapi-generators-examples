import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GenerateOptionsSchema = z.object({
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

export type GenerateOptions = z.infer<typeof GenerateOptionsSchema>

export const PartialSkinInfoSchema = z.object({
  id: z.int(),
  name: z.string(),
  time: z.int(),
  url: z.string(),
})

export type PartialSkinInfo = z.infer<typeof PartialSkinInfoSchema>

export const TextureInfoSchema = z.object({
  signature: z.string().exactOptional(),
  url: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type TextureInfo = z.infer<typeof TextureInfoSchema>

export const SkinDataSchema = z.object({
  texture: TextureInfoSchema.exactOptional(),
  uuid: z.string().exactOptional(),
})

export type SkinData = z.infer<typeof SkinDataSchema>

export const SkinInfoSchema = z.object({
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

export type SkinInfo = z.infer<typeof SkinInfoSchema>

export const StatsSchema = z.object({
  delay: z.number().exactOptional(),
  server: z.string().exactOptional(),
})

export type Stats = z.infer<typeof StatsSchema>

export const UserValidationSchema = z.object({
  name: z.string().exactOptional(),
  uuid: z.string().exactOptional(),
  valid: z.boolean(),
})

export type UserValidation = z.infer<typeof UserValidationSchema>

export const UserAgentParamsSchema = z.string()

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
      schema: z.object({
        delay: z.int().exactOptional(),
        next: z.int().exactOptional(),
        nextRelative: z.int().exactOptional(),
      }),
    },
  },
  description: 'Delay info for the requesting client',
}
export const ErrorResponseResponse = {
  content: {
    'application/json': {
      schema: z.object({
        error: z.string().meta({ description: 'Error message' }),
        errorCode: z
          .string()
          .meta({
            description:
              'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
          })
          .exactOptional(),
      }),
    },
  },
  description: 'Response if an error occured',
}
export const GeneratedSkinResponse = {
  content: {
    'application/json': {
      schema: z.intersection(
        SkinInfoSchema,
        z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
      ),
    },
  },
  description: 'Successfully generated skin info',
}
export const RateLimitResponseResponse = {
  content: {
    'application/json': {
      schema: z.object({
        delay: z.int().meta({ description: "The API's current delay in seconds" }).exactOptional(),
        error: z.string().meta({ description: 'Error message' }),
        nextRequest: z
          .int()
          .meta({ description: 'Unix timestamp when the next request is allowed' })
          .exactOptional(),
      }),
    },
  },
  description: 'Response if the client sent a request too soon',
}

export const postGenerateUploadHandler = defineHandler({
  header: z.object({ 'user-agent': z.string() }),
  form: z.intersection(
    z.object({
      model: z.enum(['steve', 'slim']).default('steve').meta({ deprecated: true }).exactOptional(),
      name: z.string().max(20).exactOptional(),
      variant: z
        .enum(['classic', 'slim'])
        .meta({
          description:
            'Skin variant - automatically determined based on the image if not specified',
        })
        .exactOptional(),
      visibility: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.union([z.literal(0), z.literal(1)]),
        )
        .default(0)
        .meta({ description: 'Visibility of the generated skin. 0 for public, 1 for private' })
        .exactOptional(),
    }),
    z.object({ file: z.file().exactOptional() }),
  ),
  response: z.intersection(
    SkinInfoSchema,
    z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
  ),
})

export const postGenerateUrlHandler = defineHandler({
  header: z.object({ 'user-agent': z.string() }),
  json: z.intersection(GenerateOptionsSchema, z.object({ url: z.string().exactOptional() })),
  response: z.intersection(
    SkinInfoSchema,
    z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
  ),
})

export const postGenerateUserHandler = defineHandler({
  header: z.object({ 'user-agent': z.string() }),
  json: z.intersection(
    GenerateOptionsSchema,
    z.object({ uuid: z.string().min(32).max(36).exactOptional() }),
  ),
  response: z.intersection(
    SkinInfoSchema,
    z.object({ duplicate: z.boolean().exactOptional(), nextRequest: z.int().exactOptional() }),
  ),
})

export const getGetDelayHandler = defineHandler({
  header: z.object({ 'user-agent': z.string() }),
  response: z.object({
    delay: z.int().exactOptional(),
    next: z.int().exactOptional(),
    nextRelative: z.int().exactOptional(),
  }),
})

export const getGetIdIdHandler = defineHandler({
  param: z.object({
    id: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'user-agent': z.string() }),
  response: SkinInfoSchema,
})

export const getGetListPageHandler = defineHandler({
  param: z.object({
    page: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.number(),
    ),
  }),
  header: z.object({ 'user-agent': z.string() }),
  response: z.object({
    filter: z.string().exactOptional(),
    page: z.object({
      amount: z.int().exactOptional(),
      index: z.int().exactOptional(),
      total: z.int().exactOptional(),
    }),
    skins: z.array(PartialSkinInfoSchema),
  }),
})

export const getGetUuidUuidHandler = defineHandler({
  param: z.object({ uuid: z.uuid() }),
  header: z.object({ 'user-agent': z.string() }),
  response: SkinInfoSchema,
})

export const getValidateNameNameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  header: z.object({ 'user-agent': z.string() }),
  response: UserValidationSchema,
})

export const getValidateUuidUuidHandler = defineHandler({
  param: z.object({ uuid: z.string() }),
  header: z.object({ 'user-agent': z.string() }),
  response: UserValidationSchema,
})
