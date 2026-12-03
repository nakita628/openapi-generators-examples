import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const TableNameParamsSchema = resolver(z.string())
export const IndexNameParamsSchema = resolver(z.string())

export const KeyAuthSecurityScheme = { name: 'x-api-key', type: 'apiKey', in: 'header' }

export const ArrowStreamBufferRequestBody = {
  description: 'Arrow IPC stream buffer',
  required: true,
  content: { 'application/vnd.apache.arrow.stream': { schema: resolver(z.file()) } },
}

export const InvalidRequestResponse = {
  description: 'Invalid request',
  content: { 'text/plain': { schema: resolver(z.string()) } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'text/plain': { schema: resolver(z.string()) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: resolver(z.string()) } },
}
