import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const TableNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const IndexNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const KeyAuthSecurityScheme = { name: 'x-api-key', type: 'apiKey', in: 'header' }

export const ArrowStreamBufferRequestBody = {
  description: 'Arrow IPC stream buffer',
  required: true,
  content: {
    'application/vnd.apache.arrow.stream': {
      schema: resolver(Schema.toStandardSchemaV1(Schema.instanceOf(File))),
    },
  },
}

export const InvalidRequestResponse = {
  description: 'Invalid request',
  content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) } },
}
