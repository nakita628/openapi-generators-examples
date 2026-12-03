import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GenerateOptionsSchema = v.pipe(
  v.object({
    model: v.pipe(
      v.optional(v.picklist(['steve', 'slim']), 'steve'),
      v.metadata({ deprecated: true }),
    ),
    name: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
    variant: v.optional(
      v.pipe(
        v.picklist(['classic', 'slim']),
        v.description(
          'Skin variant - automatically determined based on the image if not specified',
        ),
      ),
    ),
    visibility: v.pipe(
      v.optional(v.union([v.literal(0), v.literal(1)]), 0),
      v.description('Visibility of the generated skin. 0 for public, 1 for private'),
    ),
  }),
  v.metadata({ ref: 'GenerateOptions' }),
)

export type GenerateOptions = v.InferOutput<typeof GenerateOptionsSchema>

export const PartialSkinInfoSchema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    name: v.string(),
    time: v.pipe(v.number(), v.integer()),
    url: v.string(),
  }),
  v.metadata({ ref: 'PartialSkinInfo' }),
)

export type PartialSkinInfo = v.InferOutput<typeof PartialSkinInfoSchema>

export const TextureInfoSchema = v.pipe(
  v.partial(v.object({ signature: v.string(), url: v.string(), value: v.string() })),
  v.metadata({ ref: 'TextureInfo' }),
)

export type TextureInfo = v.InferOutput<typeof TextureInfoSchema>

export const SkinDataSchema = v.pipe(
  v.partial(v.object({ texture: TextureInfoSchema, uuid: v.string() })),
  v.metadata({ ref: 'SkinData' }),
)

export type SkinData = v.InferOutput<typeof SkinDataSchema>

export const SkinInfoSchema = v.pipe(
  v.object({
    account: v.optional(v.pipe(v.number(), v.integer())),
    accountId: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ deprecated: true })),
    ),
    data: SkinDataSchema,
    duration: v.optional(v.number()),
    id: v.pipe(v.number(), v.integer()),
    idStr: v.optional(v.string()),
    model: v.pipe(v.picklist(['slim', 'steve', 'unknown']), v.metadata({ deprecated: true })),
    name: v.optional(v.string()),
    private: v.optional(v.boolean()),
    server: v.optional(v.string()),
    timestamp: v.optional(v.number()),
    uuid: v.optional(v.string()),
    variant: v.optional(v.picklist(['classic', 'slim'])),
    views: v.optional(v.number()),
  }),
  v.metadata({ ref: 'SkinInfo' }),
)

export type SkinInfo = v.InferOutput<typeof SkinInfoSchema>

export const StatsSchema = v.pipe(
  v.partial(v.object({ delay: v.number(), server: v.string() })),
  v.metadata({ ref: 'Stats' }),
)

export type Stats = v.InferOutput<typeof StatsSchema>

export const UserValidationSchema = v.pipe(
  v.object({ name: v.optional(v.string()), uuid: v.optional(v.string()), valid: v.boolean() }),
  v.metadata({ ref: 'UserValidation' }),
)

export type UserValidation = v.InferOutput<typeof UserValidationSchema>

export const UserAgentParamsSchema = resolver(v.string())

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
        v.partial(
          v.object({
            delay: v.pipe(v.number(), v.integer()),
            next: v.pipe(v.number(), v.integer()),
            nextRelative: v.pipe(v.number(), v.integer()),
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
        v.object({
          error: v.pipe(v.string(), v.description('Error message')),
          errorCode: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
              ),
            ),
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
        v.intersect([
          SkinInfoSchema,
          v.partial(
            v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) }),
          ),
        ]),
      ),
    },
  },
  description: 'Successfully generated skin info',
}
export const RateLimitResponseResponse = {
  content: {
    'application/json': {
      schema: resolver(
        v.object({
          delay: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description("The API's current delay in seconds"),
            ),
          ),
          error: v.pipe(v.string(), v.description('Error message')),
          nextRequest: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Unix timestamp when the next request is allowed'),
            ),
          ),
        }),
      ),
    },
  },
  description: 'Response if the client sent a request too soon',
}
