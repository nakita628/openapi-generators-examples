import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const DeleteObjectResponseSchema = z.object({}).meta({ ref: 'DeleteObjectResponse' })

export type DeleteObjectResponse = z.infer<typeof DeleteObjectResponseSchema>

export const ContainerNotFoundExceptionSchema = z.any().meta({ ref: 'ContainerNotFoundException' })

export type ContainerNotFoundException = z.infer<typeof ContainerNotFoundExceptionSchema>

export const ObjectNotFoundExceptionSchema = z.any().meta({ ref: 'ObjectNotFoundException' })

export type ObjectNotFoundException = z.infer<typeof ObjectNotFoundExceptionSchema>

export const InternalServerErrorSchema = z.any().meta({ ref: 'InternalServerError' })

export type InternalServerError = z.infer<typeof InternalServerErrorSchema>

export const DescribeObjectResponseSchema = z.object({}).meta({ ref: 'DescribeObjectResponse' })

export type DescribeObjectResponse = z.infer<typeof DescribeObjectResponseSchema>

export const PayloadBlobSchema = z.string().meta({ ref: 'PayloadBlob' })

export type PayloadBlob = z.infer<typeof PayloadBlobSchema>

export const StatusCodeSchema = z.int().meta({ ref: 'statusCode' })

export type StatusCode = z.infer<typeof StatusCodeSchema>

export const GetObjectResponseSchema = z
  .object({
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
  .meta({ ref: 'GetObjectResponse' })

export type GetObjectResponse = z.infer<typeof GetObjectResponseSchema>

export const RequestedRangeNotSatisfiableExceptionSchema = z
  .any()
  .meta({ ref: 'RequestedRangeNotSatisfiableException' })

export type RequestedRangeNotSatisfiableException = z.infer<
  typeof RequestedRangeNotSatisfiableExceptionSchema
>

export const ItemNameSchema = z
  .string()
  .regex(/[A-Za-z0-9_\.\-\~]+/)
  .meta({ ref: 'ItemName' })

export type ItemName = z.infer<typeof ItemNameSchema>

export const ItemTypeSchema = z.enum(['OBJECT', 'FOLDER']).meta({ ref: 'ItemType' })

export type ItemType = z.infer<typeof ItemTypeSchema>

export const ETagSchema = z
  .string()
  .regex(/[0-9A-Fa-f]+/)
  .min(1)
  .max(64)
  .meta({ ref: 'ETag' })

export type ETag = z.infer<typeof ETagSchema>

export const TimeStampSchema = z.iso.datetime({ offset: true }).meta({ ref: 'TimeStamp' })

export type TimeStamp = z.infer<typeof TimeStampSchema>

export const ContentTypeSchema = z
  .string()
  .regex(/^[\w\-\/\.\+]{1,255}$/)
  .meta({ ref: 'ContentType' })

export type ContentType = z.infer<typeof ContentTypeSchema>

export const NonNegativeLongSchema = z.int().min(0).meta({ ref: 'NonNegativeLong' })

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
  .meta({ ref: 'Item' })

export type Item = z.infer<typeof ItemSchema>

export const ItemListSchema = z.array(ItemSchema).meta({ ref: 'ItemList' })

export type ItemList = z.infer<typeof ItemListSchema>

export const PaginationTokenSchema = z.string().meta({ ref: 'PaginationToken' })

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const ListItemsResponseSchema = z
  .object({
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
  .meta({ ref: 'ListItemsResponse' })

export type ListItemsResponse = z.infer<typeof ListItemsResponseSchema>

export const SHA256HashSchema = z
  .string()
  .regex(/[0-9A-Fa-f]{64}/)
  .length(64)
  .meta({ ref: 'SHA256Hash' })

export type SHA256Hash = z.infer<typeof SHA256HashSchema>

export const StorageClassSchema = z.literal('TEMPORAL').meta({ ref: 'StorageClass' })

export type StorageClass = z.infer<typeof StorageClassSchema>

export const PutObjectResponseSchema = z
  .object({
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
  .meta({ ref: 'PutObjectResponse' })

export type PutObjectResponse = z.infer<typeof PutObjectResponseSchema>

export const ContentRangePatternSchema = z
  .string()
  .regex(/^bytes=\d+\-\d+\/\d+$/)
  .meta({ ref: 'ContentRangePattern' })

export type ContentRangePattern = z.infer<typeof ContentRangePatternSchema>

export const PathNamingSchema = z
  .string()
  .regex(/(?:[A-Za-z0-9_\.\-\~]+\/){0,10}[A-Za-z0-9_\.\-\~]+/)
  .min(1)
  .max(900)
  .meta({ ref: 'PathNaming' })

export type PathNaming = z.infer<typeof PathNamingSchema>

export const DeleteObjectRequestSchema = z.object({}).meta({ ref: 'DeleteObjectRequest' })

export type DeleteObjectRequest = z.infer<typeof DeleteObjectRequestSchema>

export const DescribeObjectRequestSchema = z.object({}).meta({ ref: 'DescribeObjectRequest' })

export type DescribeObjectRequest = z.infer<typeof DescribeObjectRequestSchema>

export const StringPrimitiveSchema = z.string().meta({ ref: 'StringPrimitive' })

export type StringPrimitive = z.infer<typeof StringPrimitiveSchema>

export const RangePatternSchema = z
  .string()
  .regex(/^bytes=(?:\d+\-\d*|\d*\-\d+)$/)
  .meta({ ref: 'RangePattern' })

export type RangePattern = z.infer<typeof RangePatternSchema>

export const GetObjectRequestSchema = z.object({}).meta({ ref: 'GetObjectRequest' })

export type GetObjectRequest = z.infer<typeof GetObjectRequestSchema>

export const ListPathNamingSchema = z
  .string()
  .regex(/\/?(?:[A-Za-z0-9_\.\-\~]+\/){0,10}(?:[A-Za-z0-9_\.\-\~]+)?\/?/)
  .min(0)
  .max(900)
  .meta({ ref: 'ListPathNaming' })

export type ListPathNaming = z.infer<typeof ListPathNamingSchema>

export const ListLimitSchema = z.int().min(1).max(1000).meta({ ref: 'ListLimit' })

export type ListLimit = z.infer<typeof ListLimitSchema>

export const ListItemsRequestSchema = z.object({}).meta({ ref: 'ListItemsRequest' })

export type ListItemsRequest = z.infer<typeof ListItemsRequestSchema>

export const UploadAvailabilitySchema = z
  .enum(['STANDARD', 'STREAMING'])
  .meta({ ref: 'UploadAvailability' })

export type UploadAvailability = z.infer<typeof UploadAvailabilitySchema>

export const PutObjectRequestSchema = z
  .object({
    Body: z.intersection(
      PayloadBlobSchema,
      z.any().meta({ description: 'The bytes to be stored. ' }),
    ),
  })
  .meta({ ref: 'PutObjectRequest' })

export type PutObjectRequest = z.infer<typeof PutObjectRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(z.string())
export const XAmzDateParamsSchema = resolver(z.string())
export const XAmzAlgorithmParamsSchema = resolver(z.string())
export const XAmzCredentialParamsSchema = resolver(z.string())
export const XAmzSecurityTokenParamsSchema = resolver(z.string())
export const XAmzSignatureParamsSchema = resolver(z.string())
export const XAmzSignedHeadersParamsSchema = resolver(z.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
