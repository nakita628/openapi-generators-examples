import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { FindingsSchema } from '../components'

export const getfindingsHandler = new Hono().get(
  '/getfindings/:scanId',
  describeRoute({
    description: 'Get findings on finished scans.',
    operationId: 'GetFindingPage',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(FindingsSchema) } },
        description: 'successful operation',
      },
    },
    summary: 'Get findings on finished scans',
    tags: ['patrowl-engine'],
  }),
  validator(
    'param',
    z.object({
      scanId: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
