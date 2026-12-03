import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const preflightHandler = new Hono().put(
  '/preflight/autocheckin/:ticketnumber',
  describeRoute({
    description:
      'Trigger an automatic check-in given a ticket number. This service is only accessible for LH privileged partners',
    operationId: 'Auto Check-In',
    responses: {
      '200': { content: { 'application/json': { schema: resolver(v.string()) } }, description: '' },
    },
    security: [{ auth: [] }],
    summary: 'Auto Check-In',
    tags: ['Preflight'],
  }),
  validator('param', v.object({ ticketnumber: v.string() })),
  validator('query', v.object({ emailAddress: v.string() })),
  validator('header', v.object({ accept: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
