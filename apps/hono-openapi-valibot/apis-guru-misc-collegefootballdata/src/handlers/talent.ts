import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { TeamTalentSchema } from '../components'

export const talentHandler = new Hono().get(
  '/talent',
  describeRoute({
    description: 'Team talent composite',
    operationId: 'getTalent',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(TeamTalentSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Team talent composite rankings',
    tags: ['teams'],
  }),
  validator(
    'query',
    v.partial(
      v.object({
        year: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 2015 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(2015),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
