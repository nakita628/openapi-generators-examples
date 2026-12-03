import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { EventSchema } from '../components'

export const eventHandler = new Hono().get(
  '/event',
  describeRoute({
    tags: ['event'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(z.array(EventSchema)) } },
      },
    },
    description:
      'Retrieve Mutation Events for a given date range. Defaults to retrieving Events for the past 24 hours.\n         Both a `from` and `to` arguments can be specified to filter Events over a specific period.\n         Events will be the the most descriptive possible but not all fields are mandatory',
    summary: 'List Events',
    operationId: 'list-events',
  }),
  validator(
    'query',
    z.object({
      from: z.iso.datetime({ offset: true }).exactOptional(),
      to: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
