import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const DeleteObjectResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteObjectResponse',
})

export type DeleteObjectResponse = Schema.Schema.Type<typeof DeleteObjectResponseSchema>

export const ContainerNotFoundExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ContainerNotFoundException',
})

export type ContainerNotFoundException = Schema.Schema.Type<typeof ContainerNotFoundExceptionSchema>

export const ObjectNotFoundExceptionSchema = Schema.Unknown.annotate({
  identifier: 'ObjectNotFoundException',
})

export type ObjectNotFoundException = Schema.Schema.Type<typeof ObjectNotFoundExceptionSchema>

export const InternalServerErrorSchema = Schema.Unknown.annotate({
  identifier: 'InternalServerError',
})

export type InternalServerError = Schema.Schema.Type<typeof InternalServerErrorSchema>

export const DescribeObjectResponseSchema = Schema.Struct({}).annotate({
  identifier: 'DescribeObjectResponse',
})

export type DescribeObjectResponse = Schema.Schema.Type<typeof DescribeObjectResponseSchema>

export const PayloadBlobSchema = Schema.String.annotate({ identifier: 'PayloadBlob' })

export type PayloadBlob = Schema.Schema.Type<typeof PayloadBlobSchema>

export const StatusCodeSchema = Schema.Number.check(Schema.isInt()).annotate({
  identifier: 'statusCode',
})

export type StatusCode = Schema.Schema.Type<typeof StatusCodeSchema>

export const GetObjectResponseSchema = Schema.Struct({
  Body: Schema.optionalKey(
    (() => {
      const M0 = PayloadBlobSchema
      const M1 = Schema.Unknown.annotate({ description: 'The bytes of the object. ' })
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
  StatusCode: Schema.optionalKey(
    (() => {
      const M0 = StatusCodeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The HTML status code of the request. Status codes ranging from 200 to 299 indicate success. All other status codes indicate the type of error that occurred.',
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
}).annotate({ identifier: 'GetObjectResponse' })

export type GetObjectResponse = Schema.Schema.Type<typeof GetObjectResponseSchema>

export const RequestedRangeNotSatisfiableExceptionSchema = Schema.Unknown.annotate({
  identifier: 'RequestedRangeNotSatisfiableException',
})

export type RequestedRangeNotSatisfiableException = Schema.Schema.Type<
  typeof RequestedRangeNotSatisfiableExceptionSchema
>

export const ItemNameSchema = Schema.String.check(Schema.isPattern(/[A-Za-z0-9_\.\-\~]+/)).annotate(
  { identifier: 'ItemName' },
)

export type ItemName = Schema.Schema.Type<typeof ItemNameSchema>

export const ItemTypeSchema = Schema.Literals(['OBJECT', 'FOLDER']).annotate({
  identifier: 'ItemType',
})

export type ItemType = Schema.Schema.Type<typeof ItemTypeSchema>

export const ETagSchema = Schema.String.check(
  Schema.isPattern(/[0-9A-Fa-f]+/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
).annotate({ identifier: 'ETag' })

export type ETag = Schema.Schema.Type<typeof ETagSchema>

export const TimeStampSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
).annotate({ identifier: 'TimeStamp' })

export type TimeStamp = Schema.Schema.Type<typeof TimeStampSchema>

export const ContentTypeSchema = Schema.String.check(
  Schema.isPattern(/^[\w\-\/\.\+]{1,255}$/),
).annotate({ identifier: 'ContentType' })

export type ContentType = Schema.Schema.Type<typeof ContentTypeSchema>

export const NonNegativeLongSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
).annotate({ identifier: 'NonNegativeLong' })

export type NonNegativeLong = Schema.Schema.Type<typeof NonNegativeLongSchema>

export const ItemSchema = Schema.Struct({
  Name: Schema.optionalKey(
    (() => {
      const M0 = ItemNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the item.' })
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
  Type: Schema.optionalKey(
    (() => {
      const M0 = ItemTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The item type (folder or object).' })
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
  ETag: Schema.optionalKey(
    (() => {
      const M0 = ETagSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ETag that represents a unique instance of the item.',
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
  LastModified: Schema.optionalKey(
    (() => {
      const M0 = TimeStampSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The date and time that the item was last modified.',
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
  ContentType: Schema.optionalKey(
    (() => {
      const M0 = ContentTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The content type of the item.' })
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
  ContentLength: Schema.optionalKey(
    (() => {
      const M0 = NonNegativeLongSchema
      const M1 = Schema.Unknown.annotate({ description: 'The length of the item in bytes.' })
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
  .annotate({ description: 'A metadata entry for a folder or object.' })
  .annotate({ identifier: 'Item' })

export type Item = Schema.Schema.Type<typeof ItemSchema>

export const ItemListSchema = Schema.Array(ItemSchema).annotate({ identifier: 'ItemList' })

export type ItemList = Schema.Schema.Type<typeof ItemListSchema>

export const PaginationTokenSchema = Schema.String.annotate({ identifier: 'PaginationToken' })

export type PaginationToken = Schema.Schema.Type<typeof PaginationTokenSchema>

export const ListItemsResponseSchema = Schema.Struct({
  Items: Schema.optionalKey(
    (() => {
      const M0 = ItemListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The metadata entries for the folders and objects at the requested path.',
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
  NextToken: Schema.optionalKey(
    (() => {
      const M0 = PaginationTokenSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The token that can be used in a request to view the next set of results. For example, you submit a <code>ListItems</code> request that matches 2,000 items with <code>MaxResults</code> set at 500. The service returns the first batch of results (up to 500) and a <code>NextToken</code> value that can be used to fetch the next batch of results.',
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
}).annotate({ identifier: 'ListItemsResponse' })

export type ListItemsResponse = Schema.Schema.Type<typeof ListItemsResponseSchema>

export const SHA256HashSchema = Schema.String.check(
  Schema.isPattern(/[0-9A-Fa-f]{64}/),
  Schema.makeFilter((input) => [...input].length === 64, { expected: 'a string of 64 characters' }),
).annotate({ identifier: 'SHA256Hash' })

export type SHA256Hash = Schema.Schema.Type<typeof SHA256HashSchema>

export const StorageClassSchema = Schema.Literal('TEMPORAL').annotate({
  identifier: 'StorageClass',
})

export type StorageClass = Schema.Schema.Type<typeof StorageClassSchema>

export const PutObjectResponseSchema = Schema.Struct({
  ContentSHA256: Schema.optionalKey(
    (() => {
      const M0 = SHA256HashSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The SHA256 digest of the object that is persisted.',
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
  ETag: Schema.optionalKey(
    (() => {
      const M0 = ETagSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Unique identifier of the object in the container.',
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
  StorageClass: Schema.optionalKey(
    (() => {
      const M0 = StorageClassSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The storage class where the object was persisted. The class should be “Temporal”.',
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
}).annotate({ identifier: 'PutObjectResponse' })

export type PutObjectResponse = Schema.Schema.Type<typeof PutObjectResponseSchema>

export const ContentRangePatternSchema = Schema.String.check(
  Schema.isPattern(/^bytes=\d+\-\d+\/\d+$/),
).annotate({ identifier: 'ContentRangePattern' })

export type ContentRangePattern = Schema.Schema.Type<typeof ContentRangePatternSchema>

export const PathNamingSchema = Schema.String.check(
  Schema.isPattern(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 900, {
    expected: 'a string of at most 900 characters',
  }),
).annotate({ identifier: 'PathNaming' })

export type PathNaming = Schema.Schema.Type<typeof PathNamingSchema>

export const DeleteObjectRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DeleteObjectRequest',
})

export type DeleteObjectRequest = Schema.Schema.Type<typeof DeleteObjectRequestSchema>

export const DescribeObjectRequestSchema = Schema.Struct({}).annotate({
  identifier: 'DescribeObjectRequest',
})

export type DescribeObjectRequest = Schema.Schema.Type<typeof DescribeObjectRequestSchema>

export const StringPrimitiveSchema = Schema.String.annotate({ identifier: 'StringPrimitive' })

export type StringPrimitive = Schema.Schema.Type<typeof StringPrimitiveSchema>

export const RangePatternSchema = Schema.String.check(
  Schema.isPattern(/^bytes=(?:\d+\-\d*|\d*\-\d+)$/),
).annotate({ identifier: 'RangePattern' })

export type RangePattern = Schema.Schema.Type<typeof RangePatternSchema>

export const GetObjectRequestSchema = Schema.Struct({}).annotate({ identifier: 'GetObjectRequest' })

export type GetObjectRequest = Schema.Schema.Type<typeof GetObjectRequestSchema>

export const ListPathNamingSchema = Schema.String.check(
  Schema.isPattern(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 900, {
    expected: 'a string of at most 900 characters',
  }),
).annotate({ identifier: 'ListPathNaming' })

export type ListPathNaming = Schema.Schema.Type<typeof ListPathNamingSchema>

export const ListLimitSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(1000),
).annotate({ identifier: 'ListLimit' })

export type ListLimit = Schema.Schema.Type<typeof ListLimitSchema>

export const ListItemsRequestSchema = Schema.Struct({}).annotate({ identifier: 'ListItemsRequest' })

export type ListItemsRequest = Schema.Schema.Type<typeof ListItemsRequestSchema>

export const UploadAvailabilitySchema = Schema.Literals(['STANDARD', 'STREAMING']).annotate({
  identifier: 'UploadAvailability',
})

export type UploadAvailability = Schema.Schema.Type<typeof UploadAvailabilitySchema>

export const PutObjectRequestSchema = Schema.Struct({
  Body: (() => {
    const M0 = PayloadBlobSchema
    const M1 = Schema.Unknown.annotate({ description: 'The bytes to be stored. ' })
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
}).annotate({ identifier: 'PutObjectRequest' })

export type PutObjectRequest = Schema.Schema.Type<typeof PutObjectRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzDateParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzAlgorithmParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzCredentialParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSecurityTokenParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignatureParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const XAmzSignedHeadersParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
