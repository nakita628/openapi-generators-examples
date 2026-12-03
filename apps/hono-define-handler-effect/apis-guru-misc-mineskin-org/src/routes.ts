import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const GenerateOptionsSchema = Schema.Struct({
  model: Schema.Literals(['steve', 'slim'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('steve')))
    .annotate({ jsonSchemaDeprecated: true }),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 20, {
        expected: 'a string of at most 20 characters',
      }),
    ),
  ),
  variant: Schema.optionalKey(
    Schema.Literals(['classic', 'slim']).annotate({
      description: 'Skin variant - automatically determined based on the image if not specified',
    }),
  ),
  visibility: Schema.Literals([0, 1])
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({ description: 'Visibility of the generated skin. 0 for public, 1 for private' }),
})

export type GenerateOptions = Schema.Schema.Type<typeof GenerateOptionsSchema>

export const PartialSkinInfoSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  name: Schema.String,
  time: Schema.Number.check(Schema.isInt()),
  url: Schema.String,
})

export type PartialSkinInfo = Schema.Schema.Type<typeof PartialSkinInfoSchema>

export const TextureInfoSchema = Schema.Struct({
  signature: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})

export type TextureInfo = Schema.Schema.Type<typeof TextureInfoSchema>

export const SkinDataSchema = Schema.Struct({
  texture: Schema.optionalKey(TextureInfoSchema),
  uuid: Schema.optionalKey(Schema.String),
})

export type SkinData = Schema.Schema.Type<typeof SkinDataSchema>

export const SkinInfoSchema = Schema.Struct({
  account: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  accountId: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaDeprecated: true }),
  ),
  data: SkinDataSchema,
  duration: Schema.optionalKey(Schema.Number),
  id: Schema.Number.check(Schema.isInt()),
  idStr: Schema.optionalKey(Schema.String),
  model: Schema.Literals(['slim', 'steve', 'unknown']).annotate({ jsonSchemaDeprecated: true }),
  name: Schema.optionalKey(Schema.String),
  private: Schema.optionalKey(Schema.Boolean),
  server: Schema.optionalKey(Schema.String),
  timestamp: Schema.optionalKey(Schema.Number),
  uuid: Schema.optionalKey(Schema.String),
  variant: Schema.optionalKey(Schema.Literals(['classic', 'slim'])),
  views: Schema.optionalKey(Schema.Number),
})

export type SkinInfo = Schema.Schema.Type<typeof SkinInfoSchema>

export const StatsSchema = Schema.Struct({
  delay: Schema.optionalKey(Schema.Number),
  server: Schema.optionalKey(Schema.String),
})

export type Stats = Schema.Schema.Type<typeof StatsSchema>

export const UserValidationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  uuid: Schema.optionalKey(Schema.String),
  valid: Schema.Boolean,
})

export type UserValidation = Schema.Schema.Type<typeof UserValidationSchema>

export const UserAgentParamsSchema = Schema.String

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
      schema: Schema.Struct({
        delay: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        next: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        nextRelative: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    },
  },
  description: 'Delay info for the requesting client',
}
export const ErrorResponseResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        error: Schema.String.annotate({ description: 'Error message' }),
        errorCode: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Consistent error code, see [AuthError](https://github.com/MineSkin/api.mineskin.org/blob/793a926cbe4b90887ed8164c9eccfcb542fdeadb/src/generator/Authentication.ts#L580) & [GenError](https://github.com/MineSkin/api.mineskin.org/blob/47a5f51dc664e0f730b0073f70b2fc295e14ca3b/src/generator/Generator.ts#L1093)',
          }),
        ),
      }),
    },
  },
  description: 'Response if an error occured',
}
export const GeneratedSkinResponse = {
  content: {
    'application/json': {
      schema: (() => {
        const M0 = SkinInfoSchema
        const M1 = Schema.Struct({
          duplicate: Schema.optionalKey(Schema.Boolean),
          nextRequest: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    },
  },
  description: 'Successfully generated skin info',
}
export const RateLimitResponseResponse = {
  content: {
    'application/json': {
      schema: Schema.Struct({
        delay: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "The API's current delay in seconds",
          }),
        ),
        error: Schema.String.annotate({ description: 'Error message' }),
        nextRequest: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Unix timestamp when the next request is allowed',
          }),
        ),
      }),
    },
  },
  description: 'Response if the client sent a request too soon',
}

export const postGenerateUploadHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String })),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      ...Schema.Struct({
        model: Schema.Literals(['steve', 'slim'])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed('steve')))
          .annotate({ jsonSchemaDeprecated: true }),
        name: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 20, {
              expected: 'a string of at most 20 characters',
            }),
          ),
        ),
        variant: Schema.optionalKey(
          Schema.Literals(['classic', 'slim']).annotate({
            description:
              'Skin variant - automatically determined based on the image if not specified',
          }),
        ),
        visibility: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .pipe(Schema.decodeTo(Schema.Literals([0, 1])))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
          .annotate({
            description: 'Visibility of the generated skin. 0 for public, 1 for private',
          }),
      }).fields,
      ...Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }).fields,
    }),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = SkinInfoSchema
      const M1 = Schema.Struct({
        duplicate: Schema.optionalKey(Schema.Boolean),
        nextRequest: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postGenerateUrlHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String })),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = GenerateOptionsSchema
      const M1 = Schema.Struct({ url: Schema.optionalKey(Schema.String) })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = SkinInfoSchema
      const M1 = Schema.Struct({
        duplicate: Schema.optionalKey(Schema.Boolean),
        nextRequest: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const postGenerateUserHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String })),
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = GenerateOptionsSchema
      const M1 = Schema.Struct({
        uuid: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 32, {
              expected: 'a string of at least 32 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 36, {
              expected: 'a string of at most 36 characters',
            }),
          ),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    (() => {
      const M0 = SkinInfoSchema
      const M1 = Schema.Struct({
        duplicate: Schema.optionalKey(Schema.Boolean),
        nextRequest: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export const getGetDelayHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      delay: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      next: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      nextRelative: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
})

export const getGetIdIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String })),
  response: Schema.toStandardSchemaV1(SkinInfoSchema),
})

export const getGetListPageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.optionalKey(Schema.String),
      page: Schema.Struct({
        amount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        index: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
      skins: Schema.Array(PartialSkinInfoSchema),
    }),
  ),
})

export const getGetUuidUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String.check(Schema.isUUID()) })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String })),
  response: Schema.toStandardSchemaV1(SkinInfoSchema),
})

export const getValidateNameNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String })),
  response: Schema.toStandardSchemaV1(UserValidationSchema),
})

export const getValidateUuidUuidHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.String })),
  response: Schema.toStandardSchemaV1(UserValidationSchema),
})
