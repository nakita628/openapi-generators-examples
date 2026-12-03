import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const GoneExceptionSchema = z.any().meta({ ref: 'GoneException' })

export type GoneException = z.infer<typeof GoneExceptionSchema>

export const LimitExceededExceptionSchema = z.any().meta({ ref: 'LimitExceededException' })

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const ForbiddenExceptionSchema = z.any().meta({ ref: 'ForbiddenException' })

export type ForbiddenException = z.infer<typeof ForbiddenExceptionSchema>

export const TimestampIso8601Schema = z.iso
  .datetime({ offset: true })
  .meta({ ref: '__timestampIso8601' })

export type TimestampIso8601 = z.infer<typeof TimestampIso8601Schema>

export const StringSchema = z.string().meta({ ref: '__string' })

export type String = z.infer<typeof StringSchema>

export const IdentitySchema = z
  .object({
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
  .meta({ ref: 'Identity' })

export type Identity = z.infer<typeof IdentitySchema>

export const GetConnectionResponseSchema = z
  .object({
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
  .meta({ ref: 'GetConnectionResponse' })

export type GetConnectionResponse = z.infer<typeof GetConnectionResponseSchema>

export const PayloadTooLargeExceptionSchema = z.any().meta({ ref: 'PayloadTooLargeException' })

export type PayloadTooLargeException = z.infer<typeof PayloadTooLargeExceptionSchema>

export const DataSchema = z
  .string()
  .max(131072)
  .meta({ description: 'The data to be sent to the client specified by its connection id.' })
  .meta({ ref: 'Data' })

export type Data = z.infer<typeof DataSchema>

export const DeleteConnectionRequestSchema = z.object({}).meta({ ref: 'DeleteConnectionRequest' })

export type DeleteConnectionRequest = z.infer<typeof DeleteConnectionRequestSchema>

export const GetConnectionRequestSchema = z.object({}).meta({ ref: 'GetConnectionRequest' })

export type GetConnectionRequest = z.infer<typeof GetConnectionRequestSchema>

export const PostToConnectionRequestSchema = z
  .object({
    Data: z.intersection(
      DataSchema,
      z
        .any()
        .meta({ description: 'The data to be sent to the client specified by its connection id.' }),
    ),
  })
  .meta({ ref: 'PostToConnectionRequest' })

export type PostToConnectionRequest = z.infer<typeof PostToConnectionRequestSchema>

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
