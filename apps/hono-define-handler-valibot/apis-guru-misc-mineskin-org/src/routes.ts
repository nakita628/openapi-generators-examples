import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GenerateOptionsSchema = v.object({
  model: v.pipe(
    v.optional(v.picklist(['steve', 'slim']), 'steve'),
    v.metadata({ deprecated: true }),
  ),
  name: v.optional(v.pipe(v.string(), v.maxCodePoints(20))),
  variant: v.optional(
    v.pipe(
      v.picklist(['classic', 'slim']),
      v.description('Skin variant - automatically determined based on the image if not specified'),
    ),
  ),
  visibility: v.pipe(
    v.optional(v.union([v.literal(0), v.literal(1)]), 0),
    v.description('Visibility of the generated skin. 0 for public, 1 for private'),
  ),
})

export type GenerateOptions = v.InferOutput<typeof GenerateOptionsSchema>

export const PartialSkinInfoSchema = v.object({
  id: v.pipe(v.number(), v.integer()),
  name: v.string(),
  time: v.pipe(v.number(), v.integer()),
  url: v.string(),
})

export type PartialSkinInfo = v.InferOutput<typeof PartialSkinInfoSchema>

export const TextureInfoSchema = v.partial(
  v.object({ signature: v.string(), url: v.string(), value: v.string() }),
)

export type TextureInfo = v.InferOutput<typeof TextureInfoSchema>

export const SkinDataSchema = v.partial(v.object({ texture: TextureInfoSchema, uuid: v.string() }))

export type SkinData = v.InferOutput<typeof SkinDataSchema>

export const SkinInfoSchema = v.object({
  account: v.optional(v.pipe(v.number(), v.integer())),
  accountId: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ deprecated: true }))),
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
})

export type SkinInfo = v.InferOutput<typeof SkinInfoSchema>

export const StatsSchema = v.partial(v.object({ delay: v.number(), server: v.string() }))

export type Stats = v.InferOutput<typeof StatsSchema>

export const UserValidationSchema = v.object({
  name: v.optional(v.string()),
  uuid: v.optional(v.string()),
  valid: v.boolean(),
})

export type UserValidation = v.InferOutput<typeof UserValidationSchema>

export const UserAgentParamsSchema = v.string()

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
      schema: v.partial(
        v.object({
          delay: v.pipe(v.number(), v.integer()),
          next: v.pipe(v.number(), v.integer()),
          nextRelative: v.pipe(v.number(), v.integer()),
        }),
      ),
    },
  },
  description: 'Delay info for the requesting client',
}
export const ErrorResponseResponse = {
  content: {
    'application/json': {
      schema: v.object({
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
    },
  },
  description: 'Response if an error occured',
}
export const GeneratedSkinResponse = {
  content: {
    'application/json': {
      schema: v.intersect([
        SkinInfoSchema,
        v.partial(
          v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) }),
        ),
      ]),
    },
  },
  description: 'Successfully generated skin info',
}
export const RateLimitResponseResponse = {
  content: {
    'application/json': {
      schema: v.object({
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
    },
  },
  description: 'Response if the client sent a request too soon',
}

export const postGenerateUploadHandler = defineHandler({
  header: v.object({ 'user-agent': v.string() }),
  form: v.intersect([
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
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
          '0',
        ),
        v.description('Visibility of the generated skin. 0 for public, 1 for private'),
        v.metadata({ default: 0 }),
      ),
    }),
    v.partial(v.object({ file: v.file() })),
  ]),
  response: v.intersect([
    SkinInfoSchema,
    v.partial(v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) })),
  ]),
})

export const postGenerateUrlHandler = defineHandler({
  header: v.object({ 'user-agent': v.string() }),
  json: v.intersect([GenerateOptionsSchema, v.partial(v.object({ url: v.string() }))]),
  response: v.intersect([
    SkinInfoSchema,
    v.partial(v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) })),
  ]),
})

export const postGenerateUserHandler = defineHandler({
  header: v.object({ 'user-agent': v.string() }),
  json: v.intersect([
    GenerateOptionsSchema,
    v.partial(v.object({ uuid: v.pipe(v.string(), v.minCodePoints(32), v.maxCodePoints(36)) })),
  ]),
  response: v.intersect([
    SkinInfoSchema,
    v.partial(v.object({ duplicate: v.boolean(), nextRequest: v.pipe(v.number(), v.integer()) })),
  ]),
})

export const getGetDelayHandler = defineHandler({
  header: v.object({ 'user-agent': v.string() }),
  response: v.partial(
    v.object({
      delay: v.pipe(v.number(), v.integer()),
      next: v.pipe(v.number(), v.integer()),
      nextRelative: v.pipe(v.number(), v.integer()),
    }),
  ),
})

export const getGetIdIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.object({ 'user-agent': v.string() }),
  response: SkinInfoSchema,
})

export const getGetListPageHandler = defineHandler({
  param: v.object({
    page: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  header: v.object({ 'user-agent': v.string() }),
  response: v.object({
    filter: v.optional(v.string()),
    page: v.partial(
      v.object({
        amount: v.pipe(v.number(), v.integer()),
        index: v.pipe(v.number(), v.integer()),
        total: v.pipe(v.number(), v.integer()),
      }),
    ),
    skins: v.array(PartialSkinInfoSchema),
  }),
})

export const getGetUuidUuidHandler = defineHandler({
  param: v.object({
    uuid: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  header: v.object({ 'user-agent': v.string() }),
  response: SkinInfoSchema,
})

export const getValidateNameNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  header: v.object({ 'user-agent': v.string() }),
  response: UserValidationSchema,
})

export const getValidateUuidUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  header: v.object({ 'user-agent': v.string() }),
  response: UserValidationSchema,
})
