import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      scanId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
