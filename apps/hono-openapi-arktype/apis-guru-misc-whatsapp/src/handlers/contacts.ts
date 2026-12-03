import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { CheckContactRequestBodySchema, CheckContactResponseSchema } from '../components'

export const contactsHandler = new Hono().post(
  '/contacts',
  describeRoute({
    deprecated: false,
    operationId: 'CheckContact',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(CheckContactResponseSchema) } },
        description: '',
      },
    },
    summary: 'Check-Contact',
    tags: ['Contacts'],
  }),
  validator('json', CheckContactRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
