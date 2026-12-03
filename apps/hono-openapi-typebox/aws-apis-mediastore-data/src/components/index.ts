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

export const DeleteObjectResponseSchema = Type.Object({}, { ref: 'DeleteObjectResponse' })

export type DeleteObjectResponse = Static<typeof DeleteObjectResponseSchema>

export const ContainerNotFoundExceptionSchema = Type.Any({ ref: 'ContainerNotFoundException' })

export type ContainerNotFoundException = Static<typeof ContainerNotFoundExceptionSchema>

export const ObjectNotFoundExceptionSchema = Type.Any({ ref: 'ObjectNotFoundException' })

export type ObjectNotFoundException = Static<typeof ObjectNotFoundExceptionSchema>

export const InternalServerErrorSchema = Type.Any({ ref: 'InternalServerError' })

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const DescribeObjectResponseSchema = Type.Object({}, { ref: 'DescribeObjectResponse' })

export type DescribeObjectResponse = Static<typeof DescribeObjectResponseSchema>

export const PayloadBlobSchema = Type.String({ ref: 'PayloadBlob' })

export type PayloadBlob = Static<typeof PayloadBlobSchema>

export const StatusCodeSchema = Type.Integer({ ref: 'statusCode' })

export type StatusCode = Static<typeof StatusCodeSchema>

export const GetObjectResponseSchema = Type.Object(
  {
    Body: Type.Optional(
      Type.Intersect([PayloadBlobSchema, Type.Any({ description: 'The bytes of the object. ' })]),
    ),
    StatusCode: Type.Optional(
      Type.Intersect([
        StatusCodeSchema,
        Type.Any({
          description:
            'The HTML status code of the request. Status codes ranging from 200 to 299 indicate success. All other status codes indicate the type of error that occurred.',
        }),
      ]),
    ),
  },
  { ref: 'GetObjectResponse' },
)

export type GetObjectResponse = Static<typeof GetObjectResponseSchema>

export const RequestedRangeNotSatisfiableExceptionSchema = Type.Any({
  ref: 'RequestedRangeNotSatisfiableException',
})

export type RequestedRangeNotSatisfiableException = Static<
  typeof RequestedRangeNotSatisfiableExceptionSchema
>

export const ItemNameSchema = Type.String({ ref: 'ItemName', pattern: '[A-Za-z0-9_\\.\\-\\~]+' })

export type ItemName = Static<typeof ItemNameSchema>

export const ItemTypeSchema = Type.Union([Type.Literal('OBJECT'), Type.Literal('FOLDER')], {
  ref: 'ItemType',
})

export type ItemType = Static<typeof ItemTypeSchema>

export const ETagSchema = Type.String({
  ref: 'ETag',
  pattern: '[0-9A-Fa-f]+',
  minLength: 1,
  maxLength: 64,
})

export type ETag = Static<typeof ETagSchema>

export const TimeStampSchema = Type.String({ ref: 'TimeStamp', format: 'date-time' })

export type TimeStamp = Static<typeof TimeStampSchema>

export const ContentTypeSchema = Type.String({
  ref: 'ContentType',
  pattern: '^[\\w\\-\\/\\.\\+]{1,255}$',
})

export type ContentType = Static<typeof ContentTypeSchema>

export const NonNegativeLongSchema = Type.Integer({ ref: 'NonNegativeLong', minimum: 0 })

export type NonNegativeLong = Static<typeof NonNegativeLongSchema>

export const ItemSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([ItemNameSchema, Type.Any({ description: 'The name of the item.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        ItemTypeSchema,
        Type.Any({ description: 'The item type (folder or object).' }),
      ]),
    ),
    ETag: Type.Optional(
      Type.Intersect([
        ETagSchema,
        Type.Any({ description: 'The ETag that represents a unique instance of the item.' }),
      ]),
    ),
    LastModified: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({ description: 'The date and time that the item was last modified.' }),
      ]),
    ),
    ContentType: Type.Optional(
      Type.Intersect([
        ContentTypeSchema,
        Type.Any({ description: 'The content type of the item.' }),
      ]),
    ),
    ContentLength: Type.Optional(
      Type.Intersect([
        NonNegativeLongSchema,
        Type.Any({ description: 'The length of the item in bytes.' }),
      ]),
    ),
  },
  { ref: 'Item', description: 'A metadata entry for a folder or object.' },
)

export type Item = Static<typeof ItemSchema>

export const ItemListSchema = Type.Array(ItemSchema, { ref: 'ItemList' })

export type ItemList = Static<typeof ItemListSchema>

export const PaginationTokenSchema = Type.String({ ref: 'PaginationToken' })

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const ListItemsResponseSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        ItemListSchema,
        Type.Any({
          description: 'The metadata entries for the folders and objects at the requested path.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The token that can be used in a request to view the next set of results. For example, you submit a <code>ListItems</code> request that matches 2,000 items with <code>MaxResults</code> set at 500. The service returns the first batch of results (up to 500) and a <code>NextToken</code> value that can be used to fetch the next batch of results.',
        }),
      ]),
    ),
  },
  { ref: 'ListItemsResponse' },
)

export type ListItemsResponse = Static<typeof ListItemsResponseSchema>

export const SHA256HashSchema = Type.String({
  ref: 'SHA256Hash',
  pattern: '[0-9A-Fa-f]{64}',
  minLength: 64,
  maxLength: 64,
})

export type SHA256Hash = Static<typeof SHA256HashSchema>

export const StorageClassSchema = Type.Literal('TEMPORAL', { ref: 'StorageClass' })

export type StorageClass = Static<typeof StorageClassSchema>

export const PutObjectResponseSchema = Type.Object(
  {
    ContentSHA256: Type.Optional(
      Type.Intersect([
        SHA256HashSchema,
        Type.Any({ description: 'The SHA256 digest of the object that is persisted.' }),
      ]),
    ),
    ETag: Type.Optional(
      Type.Intersect([
        ETagSchema,
        Type.Any({ description: 'Unique identifier of the object in the container.' }),
      ]),
    ),
    StorageClass: Type.Optional(
      Type.Intersect([
        StorageClassSchema,
        Type.Any({
          description:
            'The storage class where the object was persisted. The class should be “Temporal”.',
        }),
      ]),
    ),
  },
  { ref: 'PutObjectResponse' },
)

export type PutObjectResponse = Static<typeof PutObjectResponseSchema>

export const ContentRangePatternSchema = Type.String({
  ref: 'ContentRangePattern',
  pattern: '^bytes=\\d+\\-\\d+/\\d+$',
})

export type ContentRangePattern = Static<typeof ContentRangePatternSchema>

export const PathNamingSchema = Type.String({
  ref: 'PathNaming',
  pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
  minLength: 1,
  maxLength: 900,
})

export type PathNaming = Static<typeof PathNamingSchema>

export const DeleteObjectRequestSchema = Type.Object({}, { ref: 'DeleteObjectRequest' })

export type DeleteObjectRequest = Static<typeof DeleteObjectRequestSchema>

export const DescribeObjectRequestSchema = Type.Object({}, { ref: 'DescribeObjectRequest' })

export type DescribeObjectRequest = Static<typeof DescribeObjectRequestSchema>

export const StringPrimitiveSchema = Type.String({ ref: 'StringPrimitive' })

export type StringPrimitive = Static<typeof StringPrimitiveSchema>

export const RangePatternSchema = Type.String({
  ref: 'RangePattern',
  pattern: '^bytes=(?:\\d+\\-\\d*|\\d*\\-\\d+)$',
})

export type RangePattern = Static<typeof RangePatternSchema>

export const GetObjectRequestSchema = Type.Object({}, { ref: 'GetObjectRequest' })

export type GetObjectRequest = Static<typeof GetObjectRequestSchema>

export const ListPathNamingSchema = Type.String({
  ref: 'ListPathNaming',
  pattern: '/?(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}(?:[A-Za-z0-9_\\.\\-\\~]+)?/?',
  minLength: 0,
  maxLength: 900,
})

export type ListPathNaming = Static<typeof ListPathNamingSchema>

export const ListLimitSchema = Type.Integer({ ref: 'ListLimit', minimum: 1, maximum: 1000 })

export type ListLimit = Static<typeof ListLimitSchema>

export const ListItemsRequestSchema = Type.Object({}, { ref: 'ListItemsRequest' })

export type ListItemsRequest = Static<typeof ListItemsRequestSchema>

export const UploadAvailabilitySchema = Type.Union(
  [Type.Literal('STANDARD'), Type.Literal('STREAMING')],
  { ref: 'UploadAvailability' },
)

export type UploadAvailability = Static<typeof UploadAvailabilitySchema>

export const PutObjectRequestSchema = Type.Object(
  {
    Body: Type.Intersect([
      PayloadBlobSchema,
      Type.Any({ description: 'The bytes to be stored. ' }),
    ]),
  },
  { ref: 'PutObjectRequest' },
)

export type PutObjectRequest = Static<typeof PutObjectRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
