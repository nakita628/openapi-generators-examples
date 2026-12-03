import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CoachSchema } from '../components'

export const coachesHandler = new Hono().get(
  '/coaches',
  describeRoute({
    description: 'Coaching history',
    operationId: 'getCoaches',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(CoachSchema)) } },
        description: 'successful operation',
      },
    },
    summary: 'Coaching records and history',
    tags: ['coaches'],
  }),
  validator(
    'query',
    z.object({
      firstName: z.string().exactOptional(),
      lastName: z.string().exactOptional(),
      team: z.string().exactOptional(),
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        )
        .exactOptional(),
      minYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        )
        .exactOptional(),
      maxYear: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1869),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
