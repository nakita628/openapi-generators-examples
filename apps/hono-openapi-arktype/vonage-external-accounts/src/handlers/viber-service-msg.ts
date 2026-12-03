import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { _401ResponseSchema, VSMAccountResponseSchema } from '../components'

export const viberServiceMsgHandler = new Hono().get(
  '/viber_service_msg/:external_id',
  describeRoute({
    operationId: 'GetVSMAccount',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(VSMAccountResponseSchema) } },
        description: 'OK.',
      },
      '401': {
        content: { 'application/json': { schema: resolver(_401ResponseSchema) } },
        description: 'Unauthorized.',
      },
      '404': { description: 'Not Found.' },
    },
    security: [{ bearerAuth: [] }, { basicAuth: [] }],
    summary: 'Retrieve a Viber Service Message account',
    tags: ['Viber Service Message'],
  }),
  validator('param', type({ external_id: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
