import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const baggageHandler = new Hono().get(
  '/baggage/baggagetripandcontact/:searchID',
  describeRoute({
    description:
      'Retrieve passenger trip, contact and baggage details. This service is only accessible for LH privileged partners',
    operationId: 'Baggage Trip and Contact',
    responses: {
      '200': { content: { 'application/json': { schema: resolver(z.string()) } }, description: '' },
    },
    security: [{ auth: [] }],
    summary: 'Baggage Trip and Contact',
    tags: ['Baggage'],
  }),
  validator('param', z.object({ searchID: z.string() })),
  validator('header', z.object({ accept: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
