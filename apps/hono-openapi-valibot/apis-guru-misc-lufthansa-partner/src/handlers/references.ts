import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

export const referencesHandler = new Hono().get(
  '/references/seatdetails/:aircraftCode/:cabinCode',
  describeRoute({
    description:
      'A description of all available seat details by aircraft type. You can retrieve the full set or details for a particular aircraft type.',
    operationId: 'Seat Details',
    responses: {
      '200': { content: { 'application/json': { schema: resolver(v.string()) } }, description: '' },
    },
    security: [{ auth: [] }],
    summary: 'Seat Details',
    tags: ['Reference Data'],
  }),
  validator(
    'param',
    v.object({ aircraftCode: v.string(), cabinCode: v.optional(v.string(), 'C') }),
  ),
  validator('query', v.partial(v.object({ lang: v.string() }))),
  validator('header', v.object({ accept: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
