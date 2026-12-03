import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { _401ResponseSchema, WAAccountResponseSchema } from '../components'

export const whatsappHandler = new Hono().get(
  '/whatsapp/:external_id',
  describeRoute({
    operationId: 'GetWAAccount',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(WAAccountResponseSchema) } },
        description: 'OK.',
      },
      '401': {
        content: { 'application/json': { schema: resolver(_401ResponseSchema) } },
        description: 'Unauthorized.',
      },
      '404': { description: 'Not Found.' },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Retrieve a Whatsapp account',
    tags: ['WhatsApp'],
  }),
  validator('param', z.object({ external_id: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
