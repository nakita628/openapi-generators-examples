import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { AbortRequestSchema, AbortResponseSchema } from '../components'

export const abortHandler = new Hono().post(
  '/abort',
  describeRoute({
    description:
      'Body of the Abort Request message.\nIt conveys Information requested for identification of the message request carrying the transaction to abort. A message to display on the CustomerError Device could be sent by the Sale System (DisplayOutput).',
    summary: 'Abort Request',
    security: [{ BasicAuth: [] }, { ApiKeyAuth: [] }],
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(AbortResponseSchema) } },
        description:
          'A successful `AbortRequest` returns a response with a **200 OK** HTTP status code and no body.',
      },
    },
  }),
  validator('json', AbortRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
