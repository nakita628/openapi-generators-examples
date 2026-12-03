import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const preflightHandler = new Hono().put(
  '/preflight/autocheckin/:ticketnumber',
  describeRoute({
    description:
      'Trigger an automatic check-in given a ticket number. This service is only accessible for LH privileged partners',
    operationId: 'Auto Check-In',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type('string')) } },
        description: '',
      },
    },
    security: [{ auth: [] }],
    summary: 'Auto Check-In',
    tags: ['Preflight'],
  }),
  validator('param', type({ ticketnumber: 'string' })),
  validator('query', type({ emailAddress: 'string' })),
  validator('header', type({ accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
