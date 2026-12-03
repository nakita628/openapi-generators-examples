import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const preflightHandler = new Hono().put(
  '/preflight/autocheckin/:ticketnumber',
  describeRoute({
    description:
      'Trigger an automatic check-in given a ticket number. This service is only accessible for LH privileged partners',
    operationId: 'Auto Check-In',
    responses: {
      '200': { content: { 'application/json': { schema: resolver(z.string()) } }, description: '' },
    },
    security: [{ auth: [] }],
    summary: 'Auto Check-In',
    tags: ['Preflight'],
  }),
  validator('param', z.object({ ticketnumber: z.string() })),
  validator('query', z.object({ emailAddress: z.string() })),
  validator('header', z.object({ accept: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
