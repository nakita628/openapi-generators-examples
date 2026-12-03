import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const DeleteObjectResponseSchema = z.object({})

export type DeleteObjectResponse = z.infer<typeof DeleteObjectResponseSchema>

export const ContainerNotFoundExceptionSchema = z.any()

export type ContainerNotFoundException = z.infer<typeof ContainerNotFoundExceptionSchema>

export const ObjectNotFoundExceptionSchema = z.any()

export type ObjectNotFoundException = z.infer<typeof ObjectNotFoundExceptionSchema>

export const InternalServerErrorSchema = z.any()

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const DescribeObjectResponseSchema = z.object({})

export type DescribeObjectResponse = z.infer<typeof DescribeObjectResponseSchema>

export const PayloadBlobSchema = z.string()

export type PayloadBlob = z.infer<typeof PayloadBlobSchema>

export const StatusCodeSchema = z.int()

export type StatusCode = z.infer<typeof StatusCodeSchema>

export const GetObjectResponseSchema = z.object({
  Body: z
    .intersection(PayloadBlobSchema, z.any().meta({ description: 'The bytes of the object. ' }))
    .exactOptional(),
  StatusCode: z
    .intersection(
      StatusCodeSchema,
      z
        .any()
        .meta({
          description:
            'The HTML status code of the request. Status codes ranging from 200 to 299 indicate success. All other status codes indicate the type of error that occurred.',
        }),
    )
    .exactOptional(),
})

export type GetObjectResponse = z.infer<typeof GetObjectResponseSchema>

export const RequestedRangeNotSatisfiableExceptionSchema = z.any()

export type RequestedRangeNotSatisfiableException = z.infer<
  typeof RequestedRangeNotSatisfiableExceptionSchema
>

export const ItemNameSchema = z.string().regex(/[A-Za-z0-9_\.\-\~]+/)

export type ItemName = z.infer<typeof ItemNameSchema>

export const ItemTypeSchema = z.enum(['OBJECT', 'FOLDER'])

export type ItemType = z.infer<typeof ItemTypeSchema>

export const ETagSchema = z
  .string()
  .regex(/[0-9A-Fa-f]+/)
  .min(1)
  .max(64)

export type ETag = z.infer<typeof ETagSchema>

export const TimeStampSchema = z.iso.datetime({ offset: true })

export type TimeStamp = z.infer<typeof TimeStampSchema>

export const ContentTypeSchema = z.string().regex(/^[\w\-\/\.\+]{1,255}$/)

export type ContentType = z.infer<typeof ContentTypeSchema>

export const NonNegativeLongSchema = z.int().min(0)

export type NonNegativeLong = z.infer<typeof NonNegativeLongSchema>

export const ItemSchema = z
  .object({
    Name: z
      .intersection(ItemNameSchema, z.any().meta({ description: 'The name of the item.' }))
      .exactOptional(),
    Type: z
      .intersection(
        ItemTypeSchema,
        z.any().meta({ description: 'The item type (folder or object).' }),
      )
      .exactOptional(),
    ETag: z
      .intersection(
        ETagSchema,
        z.any().meta({ description: 'The ETag that represents a unique instance of the item.' }),
      )
      .exactOptional(),
    LastModified: z
      .intersection(
        TimeStampSchema,
        z.any().meta({ description: 'The date and time that the item was last modified.' }),
      )
      .exactOptional(),
    ContentType: z
      .intersection(
        ContentTypeSchema,
        z.any().meta({ description: 'The content type of the item.' }),
      )
      .exactOptional(),
    ContentLength: z
      .intersection(
        NonNegativeLongSchema,
        z.any().meta({ description: 'The length of the item in bytes.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A metadata entry for a folder or object.' })

export type Item = z.infer<typeof ItemSchema>

export const ItemListSchema = z.array(ItemSchema)

export type ItemList = z.infer<typeof ItemListSchema>

export const PaginationTokenSchema = z.string()

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListItemsResponseSchema = z.object({
  Items: z
    .intersection(
      ItemListSchema,
      z
        .any()
        .meta({
          description: 'The metadata entries for the folders and objects at the requested path.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The token that can be used in a request to view the next set of results. For example, you submit a <code>ListItems</code> request that matches 2,000 items with <code>MaxResults</code> set at 500. The service returns the first batch of results (up to 500) and a <code>NextToken</code> value that can be used to fetch the next batch of results.',
        }),
    )
    .exactOptional(),
})

export type ListItemsResponse = z.infer<typeof ListItemsResponseSchema>

export const SHA256HashSchema = z
  .string()
  .regex(/[0-9A-Fa-f]{64}/)
  .length(64)

export type SHA256Hash = z.infer<typeof SHA256HashSchema>

export const StorageClassSchema = z.literal('TEMPORAL')

export type StorageClass = z.infer<typeof StorageClassSchema>

export const PutObjectResponseSchema = z.object({
  ContentSHA256: z
    .intersection(
      SHA256HashSchema,
      z.any().meta({ description: 'The SHA256 digest of the object that is persisted.' }),
    )
    .exactOptional(),
  ETag: z
    .intersection(
      ETagSchema,
      z.any().meta({ description: 'Unique identifier of the object in the container.' }),
    )
    .exactOptional(),
  StorageClass: z
    .intersection(
      StorageClassSchema,
      z
        .any()
        .meta({
          description:
            'The storage class where the object was persisted. The class should be “Temporal”.',
        }),
    )
    .exactOptional(),
})

export type PutObjectResponse = z.infer<typeof PutObjectResponseSchema>

export const ContentRangePatternSchema = z.string().regex(/^bytes=\d+\-\d+\/\d+$/)

export type ContentRangePattern = z.infer<typeof ContentRangePatternSchema>

export const PathNamingSchema = z
  .string()
  .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
  .min(1)
  .max(900)

export type PathNaming = z.infer<typeof PathNamingSchema>

export const DeleteObjectRequestSchema = z.object({})

export type DeleteObjectRequest = z.infer<typeof DeleteObjectRequestSchema>

export const DescribeObjectRequestSchema = z.object({})

export type DescribeObjectRequest = z.infer<typeof DescribeObjectRequestSchema>

export const StringPrimitiveSchema = z.string()

export type StringPrimitive = z.infer<typeof StringPrimitiveSchema>

export const RangePatternSchema = z.string().regex(/^bytes=(?:\d+\-\d*|\d*\-\d+)$/)

export type RangePattern = z.infer<typeof RangePatternSchema>

export const GetObjectRequestSchema = z.object({})

export type GetObjectRequest = z.infer<typeof GetObjectRequestSchema>

export const ListPathNamingSchema = z
  .string()
  .regex(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/)
  .min(0)
  .max(900)

export type ListPathNaming = z.infer<typeof ListPathNamingSchema>

export const ListLimitSchema = z.int().min(1).max(1000)

export type ListLimit = z.infer<typeof ListLimitSchema>

export const ListItemsRequestSchema = z.object({})

export type ListItemsRequest = z.infer<typeof ListItemsRequestSchema>

export const UploadAvailabilitySchema = z.enum(['STANDARD', 'STREAMING'])

export type UploadAvailability = z.infer<typeof UploadAvailabilitySchema>

export const PutObjectRequestSchema = z.object({
  Body: z.intersection(
    PayloadBlobSchema,
    z.any().meta({ description: 'The bytes to be stored. ' }),
  ),
})

export type PutObjectRequest = z.infer<typeof PutObjectRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getPathHandler = defineHandler({
  param: z.object({
    Path: z
      .string()
      .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
      .min(1)
      .max(900),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    range: z
      .string()
      .regex(/^bytes=(?:\d+\-\d*|\d*\-\d+)$/)
      .exactOptional(),
  }),
  response: GetObjectResponseSchema,
})

export const putPathHandler = defineHandler({
  param: z.object({
    Path: z
      .string()
      .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
      .min(1)
      .max(900),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'content-type': z
      .string()
      .regex(/^[\w\-\/\.\+]{1,255}$/)
      .exactOptional(),
    'cache-control': z.string().exactOptional(),
    'x-amz-storage-class': z.literal('TEMPORAL').exactOptional(),
    'x-amz-upload-availability': z.enum(['STANDARD', 'STREAMING']).exactOptional(),
  }),
  json: z.object({ Body: z.string().meta({ description: 'The bytes to be stored. ' }) }),
  response: PutObjectResponseSchema,
})

export const deletePathHandler = defineHandler({
  param: z.object({
    Path: z
      .string()
      .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
      .min(1)
      .max(900),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DeleteObjectResponseSchema,
})

export const headPathHandler = defineHandler({
  param: z.object({
    Path: z
      .string()
      .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
      .min(1)
      .max(900),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: DescribeObjectResponseSchema,
})

export const getHandler = defineHandler({
  query: z.object({
    Path: z
      .string()
      .regex(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/)
      .min(0)
      .max(900)
      .exactOptional(),
    MaxResults: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    NextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: ListItemsResponseSchema,
})
