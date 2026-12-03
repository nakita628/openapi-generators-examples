import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DriveSchema } from '../components'

export const drivesHandler = new Hono().get(
  '/drives',
  describeRoute({
    description: 'Get game drives',
    operationId: 'getDrives',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(DriveSchema)) } },
        description: 'successful operation',
      },
    },
    summary: 'Drive data and results',
    tags: ['drives'],
  }),
  validator(
    'query',
    z.object({
      seasonType: z.string().default('regular').exactOptional(),
      year: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(2001),
      ),
      week: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(16),
        )
        .exactOptional(),
      team: z.string().exactOptional(),
      offense: z.string().exactOptional(),
      defense: z.string().exactOptional(),
      conference: z.string().exactOptional(),
      offenseConference: z.string().exactOptional(),
      defenseConference: z.string().exactOptional(),
      classification: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
