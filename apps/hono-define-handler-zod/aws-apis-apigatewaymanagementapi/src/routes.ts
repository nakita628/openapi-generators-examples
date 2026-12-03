import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GoneExceptionSchema = z.any()

export type GoneException = z.infer<typeof GoneExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ForbiddenExceptionSchema = z.any()

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const TimestampIso8601Schema = z.iso.datetime({ offset: true })

export type TimestampIso8601 = z.infer<typeof TimestampIso8601Schema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const IdentitySchema = z.object({
  SourceIp: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'The source IP address of the TCP connection making the request to API Gateway.',
      }),
  ),
  UserAgent: z.intersection(
    StringSchema,
    z.any().meta({ description: 'The User Agent of the API caller.' }),
  ),
})

export type Identity = z.infer<typeof IdentitySchema>

export const GetConnectionResponseSchema = z.object({
  ConnectedAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description: 'The time in ISO 8601 format for when the connection was established.',
        }),
    )
    .exactOptional(),
  Identity: z.intersection(IdentitySchema, z.any()).exactOptional(),
  LastActiveAt: z
    .intersection(
      TimestampIso8601Schema,
      z
        .any()
        .meta({
          description: 'The time in ISO 8601 format for when the connection was last active.',
        }),
    )
    .exactOptional(),
})

export type GetConnectionResponse = z.infer<typeof GetConnectionResponseSchema>

export const PayloadTooLargeExceptionSchema = z.any()

export type PayloadTooLargeException = z.infer<typeof PayloadTooLargeExceptionSchema>

export const DataSchema = z
  .string()
  .max(131072)
  .meta({ description: 'The data to be sent to the client specified by its connection id.' })

export type Data = z.infer<typeof DataSchema>

export const DeleteConnectionRequestSchema = z.object({})

export type DeleteConnectionRequest = z.infer<typeof DeleteConnectionRequestSchema>

export const GetConnectionRequestSchema = z.object({})

export type GetConnectionRequest = z.infer<typeof GetConnectionRequestSchema>

export const PostToConnectionRequestSchema = z.object({
  Data: z.intersection(
    DataSchema,
    z
      .any()
      .meta({ description: 'The data to be sent to the client specified by its connection id.' }),
  ),
})

export type PostToConnectionRequest = z.infer<typeof PostToConnectionRequestSchema>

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

export const getConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  response: GetConnectionResponseSchema,
})

export const postConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    Data: z
      .string()
      .max(131072)
      .meta({ description: 'The data to be sent to the client specified by its connection id.' }),
  }),
})

export const deleteConnectionsConnectionIdHandler = defineHandler({
  param: z.object({ connectionId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
