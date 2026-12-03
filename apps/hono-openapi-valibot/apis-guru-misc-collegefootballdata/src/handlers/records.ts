import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { TeamRecordSchema } from '../components'

export const recordsHandler = new Hono().get(
  '/records',
  describeRoute({
    description: 'Get team records by year',
    operationId: 'getTeamRecords',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(TeamRecordSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Team records',
    tags: ['games'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1869 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1869),
        ),
        team: v.string(),
        conference: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
