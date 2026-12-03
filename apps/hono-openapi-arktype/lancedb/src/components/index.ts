import { resolver } from 'hono-openapi'
import { type } from 'arktype'

export const TableNameParamsSchema = resolver(type('string'))
export const IndexNameParamsSchema = resolver(type('string'))

export const KeyAuthSecurityScheme = { name: 'x-api-key', type: 'apiKey', in: 'header' }

export const ArrowStreamBufferRequestBody = {
  description: 'Arrow IPC stream buffer',
  required: true,
  content: { 'application/vnd.apache.arrow.stream': { schema: resolver(type('File')) } },
}

export const InvalidRequestResponse = {
  description: 'Invalid request',
  content: { 'text/plain': { schema: resolver(type('string')) } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'text/plain': { schema: resolver(type('string')) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: resolver(type('string')) } },
}
