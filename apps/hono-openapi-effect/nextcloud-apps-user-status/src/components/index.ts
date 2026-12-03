import { Effect, Schema, SchemaTransformation } from 'effect'

export const CapabilitiesSchema = Schema.Struct({
  user_status: Schema.Struct({
    enabled: Schema.Boolean,
    restore: Schema.Boolean,
    supports_emoji: Schema.Boolean,
    supports_busy: Schema.Boolean,
  }),
}).annotate({ identifier: 'Capabilities' })

export type Capabilities = Schema.Schema.Type<typeof CapabilitiesSchema>

export const ClearAtTimeTypeSchema = Schema.Literals(['day', 'week']).annotate({
  identifier: 'ClearAtTimeType',
})

export type ClearAtTimeType = Schema.Schema.Type<typeof ClearAtTimeTypeSchema>

export const ClearAtSchema = Schema.Struct({
  type: Schema.Literals(['period', 'end-of']),
  time: Schema.Union([
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
    ClearAtTimeTypeSchema,
  ]),
}).annotate({ identifier: 'ClearAt' })

export type ClearAt = Schema.Schema.Type<typeof ClearAtSchema>

export const OCSMetaSchema = Schema.Struct({
  status: Schema.String,
  statuscode: Schema.Number.check(Schema.isInt()),
  message: Schema.optionalKey(Schema.String),
  totalitems: Schema.optionalKey(Schema.String),
  itemsperpage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'OCSMeta' })

export type OCSMeta = Schema.Schema.Type<typeof OCSMetaSchema>

export const PredefinedSchema = Schema.Struct({
  id: Schema.String,
  icon: Schema.String,
  message: Schema.String,
  clearAt: Schema.NullOr(ClearAtSchema),
}).annotate({ identifier: 'Predefined' })

export type Predefined = Schema.Schema.Type<typeof PredefinedSchema>

export const TypeSchema = Schema.Literals([
  'online',
  'away',
  'dnd',
  'busy',
  'offline',
  'invisible',
]).annotate({ identifier: 'Type' })

export type Type = Schema.Schema.Type<typeof TypeSchema>

export const PublicSchema = Schema.Struct({
  userId: Schema.String,
  message: Schema.NullOr(Schema.String),
  icon: Schema.NullOr(Schema.String),
  clearAt: Schema.NullOr(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  status: TypeSchema,
}).annotate({ identifier: 'Public' })

export type Public = Schema.Schema.Type<typeof PublicSchema>

export const PrivateSchema = (() => {
  const M0 = PublicSchema
  const M1 = Schema.Struct({
    messageId: Schema.NullOr(Schema.String),
    messageIsPredefined: Schema.Boolean,
    statusIsUserDefined: Schema.Boolean,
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
})().annotate({ identifier: 'Private' })

export type Private = Schema.Schema.Type<typeof PrivateSchema>

export const BasicAuthSecurityScheme = { type: 'http', scheme: 'basic' }
export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
