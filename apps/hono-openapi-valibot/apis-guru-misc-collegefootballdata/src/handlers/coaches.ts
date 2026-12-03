import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { CoachSchema } from '../components'

export const coachesHandler = new Hono().get(
  '/coaches',
  describeRoute({
    description: 'Coaching history',
    operationId: 'getCoaches',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(CoachSchema)) } },
        description: 'successful operation',
      },
    },
    summary: 'Coaching records and history',
    tags: ['coaches'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        firstName: v.string(),
        lastName: v.string(),
        team: v.string(),
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
        ),
        minYear: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
        ),
        maxYear: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
