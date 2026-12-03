import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const referencesHandler = new Hono().get(
  '/references/seatdetails/:aircraftCode/:cabinCode',
  describeRoute({
    description:
      'A description of all available seat details by aircraft type. You can retrieve the full set or details for a particular aircraft type.',
    operationId: 'Seat Details',
    responses: {
      '200': { content: { 'application/json': { schema: resolver(z.string()) } }, description: '' },
    },
    security: [{ auth: [] }],
    summary: 'Seat Details',
    tags: ['Reference Data'],
  }),
  validator('param', z.object({ aircraftCode: z.string(), cabinCode: z.string().default('C') })),
  validator('query', z.object({ lang: z.string().exactOptional() })),
  validator('header', z.object({ accept: z.string() })),
  (c) => { throw new Error('Not implemented') },
)
