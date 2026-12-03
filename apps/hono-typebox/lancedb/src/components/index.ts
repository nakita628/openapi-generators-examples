import { Type } from 'typebox'

export const TableNameParamsSchema = Type.String()
export const IndexNameParamsSchema = Type.String()

export const KeyAuthSecurityScheme = { name: 'x-api-key', type: 'apiKey', in: 'header' }

export const ArrowStreamBufferRequestBody = {
  description: 'Arrow IPC stream buffer',
  required: true,
  content: { 'application/vnd.apache.arrow.stream': { schema: Type.String() } },
}

export const InvalidRequestResponse = {
  description: 'Invalid request',
  content: { 'text/plain': { schema: Type.String() } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'text/plain': { schema: Type.String() } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'text/plain': { schema: Type.String() } },
}
