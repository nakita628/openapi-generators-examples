import { t } from 'elysia'

export const DeleteObjectResponseSchema = t.Object({})

export const ContainerNotFoundExceptionSchema = t.Unknown()

export const ObjectNotFoundExceptionSchema = t.Unknown()

export const InternalServerErrorSchema = t.Unknown()

export const DescribeObjectResponseSchema = t.Object({})

export const PayloadBlobSchema = t.String()

export const StatusCodeSchema = t.Integer({ maximum: 9007199254740991 })

export const GetObjectResponseSchema = t.Object({
  Body: t.Optional(t.Intersect([PayloadBlobSchema, t.Unknown()])),
  StatusCode: t.Optional(t.Intersect([StatusCodeSchema, t.Unknown()])),
})

export const RequestedRangeNotSatisfiableExceptionSchema = t.Unknown()

export const ItemNameSchema = t.String({ pattern: '[A-Za-z0-9_\\.\\-\\~]+' })

export const ItemTypeSchema = t.UnionEnum(['OBJECT', 'FOLDER'], { default: undefined })

export const ETagSchema = t.String({ pattern: '[0-9A-Fa-f]+', minLength: 1, maxLength: 64 })

export const TimeStampSchema = t.Date()

export const ContentTypeSchema = t.String({ pattern: '^[\\w\\-\\/\\.\\+]{1,255}$' })

export const NonNegativeLongSchema = t.Integer({ minimum: 0, maximum: 9007199254740991 })

export const ItemSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([ItemNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([ItemTypeSchema, t.Unknown()])),
    ETag: t.Optional(t.Intersect([ETagSchema, t.Unknown()])),
    LastModified: t.Optional(t.Intersect([TimeStampSchema, t.Unknown()])),
    ContentType: t.Optional(t.Intersect([ContentTypeSchema, t.Unknown()])),
    ContentLength: t.Optional(t.Intersect([NonNegativeLongSchema, t.Unknown()])),
  },
  { description: 'A metadata entry for a folder or object.' },
)

export const ItemListSchema = t.Array(ItemSchema)

export const PaginationTokenSchema = t.String()

export const ListItemsResponseSchema = t.Object({
  Items: t.Optional(t.Intersect([ItemListSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([PaginationTokenSchema, t.Unknown()])),
})

export const SHA256HashSchema = t.String({
  pattern: '[0-9A-Fa-f]{64}',
  minLength: 64,
  maxLength: 64,
})

export const StorageClassSchema = t.Literal('TEMPORAL')

export const PutObjectResponseSchema = t.Object({
  ContentSHA256: t.Optional(t.Intersect([SHA256HashSchema, t.Unknown()])),
  ETag: t.Optional(t.Intersect([ETagSchema, t.Unknown()])),
  StorageClass: t.Optional(t.Intersect([StorageClassSchema, t.Unknown()])),
})

export const ContentRangePatternSchema = t.String({ pattern: '^bytes=\\d+\\-\\d+/\\d+$' })

export const PathNamingSchema = t.String({
  pattern: '(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}[A-Za-z0-9_\\.\\-\\~]+',
  minLength: 1,
  maxLength: 900,
})

export const DeleteObjectRequestSchema = t.Object({}, { title: 'DeleteObjectRequest' })

export const DescribeObjectRequestSchema = t.Object({}, { title: 'DescribeObjectRequest' })

export const StringPrimitiveSchema = t.String()

export const RangePatternSchema = t.String({ pattern: '^bytes=(?:\\d+\\-\\d*|\\d*\\-\\d+)$' })

export const GetObjectRequestSchema = t.Object({}, { title: 'GetObjectRequest' })

export const ListPathNamingSchema = t.String({
  pattern: '/?(?:[A-Za-z0-9_\\.\\-\\~]+/){0,10}(?:[A-Za-z0-9_\\.\\-\\~]+)?/?',
  minLength: 0,
  maxLength: 900,
})

export const ListLimitSchema = t.Integer({ minimum: 1, maximum: 1000 })

export const ListItemsRequestSchema = t.Object({}, { title: 'ListItemsRequest' })

export const UploadAvailabilitySchema = t.UnionEnum(['STANDARD', 'STREAMING'], {
  default: undefined,
})

export const PutObjectRequestSchema = t.Object(
  { Body: t.Intersect([PayloadBlobSchema, t.Unknown()]) },
  { title: 'PutObjectRequest' },
)
