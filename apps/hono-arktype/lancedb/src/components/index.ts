import { type } from 'arktype'

export const TableNameParamsSchema = type('string')
export const IndexNameParamsSchema = type('string')

export const KeyAuthSecurityScheme = { name: 'x-api-key', type: 'apiKey', in: 'header' }

export const ArrowStreamBufferRequestBody = {
  description: 'Arrow IPC stream buffer',
  required: true,
  content: { 'application/vnd.apache.arrow.stream': { schema: type('File') } },
}

export const InvalidRequestResponse = {
  description: 'Invalid request',
  content: { 'text/plain': { schema: type('string') } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'text/plain': { schema: type('string') } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: type('string') } },
}
