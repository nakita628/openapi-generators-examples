import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const referencesHandler = new Hono().get(
  '/references/seatdetails/:aircraftCode/:cabinCode',
  describeRoute({
    description:
      'A description of all available seat details by aircraft type. You can retrieve the full set or details for a particular aircraft type.',
    operationId: 'Seat Details',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type('string')) } },
        description: '',
      },
    },
    security: [{ auth: [] }],
    summary: 'Seat Details',
    tags: ['Reference Data'],
  }),
  validator('param', type({ aircraftCode: 'string', cabinCode: 'string' })),
  validator('query', type({ 'lang?': 'string' })),
  validator('header', type({ accept: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
