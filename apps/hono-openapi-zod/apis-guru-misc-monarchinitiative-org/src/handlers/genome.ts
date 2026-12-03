import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { SequenceFeatureSchema } from '../components'

export const genomeHandler = new Hono().get(
  '/genome/features/within/:build/:reference/:begin/:end',
  describeRoute({
    operationId: 'get_features_within_resource',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(z.array(SequenceFeatureSchema)) } },
        description: 'Success',
      },
    },
    summary: 'Returns list of matches',
    tags: ['genome/features'],
  }),
  validator(
    'param',
    z.object({ build: z.string(), reference: z.string(), begin: z.string(), end: z.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
