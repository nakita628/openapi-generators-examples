import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CalculateResultSchema, ItinerarySchema, ProgramSchema } from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/1.0/calculate',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(CalculateResultSchema)) } },
          description:
            'Success.  However individual <code>CalculateResults</code> in the response could have failed.',
        },
        '429': { description: 'Usage limits exceeded. (Free users only)' },
      },
      summary: 'Calculates the number of miles earned for every frequent flyer program.',
      tags: ['Calculate'],
    }),
    validator(
      'json',
      z
        .array(ItinerarySchema)
        .nullable()
        .meta({
          description:
            'Collection of <code>Itinerary</code> to allow multiple frequent flyer mile or point calculations at once.',
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/1.0/programs',
    describeRoute({
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(ProgramSchema)) } },
          description: 'Success',
        },
        '429': { description: 'Usage limits exceeded. (Free users only)' },
      },
      summary: 'Lists all supported frequent flyer programs.',
      tags: ['Programs'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
