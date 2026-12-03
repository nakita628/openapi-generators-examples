import * as z from 'zod'

export const TableNameParamsSchema = z.string()
export const IndexNameParamsSchema = z.string()

export const KeyAuthSecurityScheme = { name: 'x-api-key', type: 'apiKey', in: 'header' }

export const ArrowStreamBufferRequestBody = {
  description: 'Arrow IPC stream buffer',
  required: true,
  content: { 'application/vnd.apache.arrow.stream': { schema: z.file() } },
}

export const InvalidRequestResponse = {
  description: 'Invalid request',
  content: { 'text/plain': { schema: z.string() } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'text/plain': { schema: z.string() } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: z.string() } },
}
