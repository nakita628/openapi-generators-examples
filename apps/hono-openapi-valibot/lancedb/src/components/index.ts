import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const TableNameParamsSchema = resolver(v.string())
export const IndexNameParamsSchema = resolver(v.string())

export const KeyAuthSecurityScheme = { name: 'x-api-key', type: 'apiKey', in: 'header' }

export const ArrowStreamBufferRequestBody = {
  description: 'Arrow IPC stream buffer',
  required: true,
  content: { 'application/vnd.apache.arrow.stream': { schema: resolver(v.file()) } },
}

export const InvalidRequestResponse = {
  description: 'Invalid request',
  content: { 'text/plain': { schema: resolver(v.string()) } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'text/plain': { schema: resolver(v.string()) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: resolver(v.string()) } },
}
