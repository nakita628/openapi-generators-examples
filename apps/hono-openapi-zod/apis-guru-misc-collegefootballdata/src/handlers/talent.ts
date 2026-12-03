import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { TeamTalentSchema } from '../components'

export const talentHandler = new Hono().get(
  '/talent',
  describeRoute({
    description: 'Team talent composite',
    operationId: 'getTalent',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(TeamTalentSchema)) } },
        description: 'successful operation',
      },
      '400': { description: 'error' },
    },
    summary: 'Team talent composite rankings',
    tags: ['teams'],
  }),
  validator(
    'query',
    z.object({
      year: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(2015),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
