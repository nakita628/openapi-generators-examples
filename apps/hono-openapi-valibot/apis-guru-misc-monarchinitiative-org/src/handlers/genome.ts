import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SequenceFeatureSchema } from '../components'

export const genomeHandler = new Hono().get(
  '/genome/features/within/:build/:reference/:begin/:end',
  describeRoute({
    operationId: 'get_features_within_resource',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(v.array(SequenceFeatureSchema)) } },
        description: 'Success',
      },
    },
    summary: 'Returns list of matches',
    tags: ['genome/features'],
  }),
  validator(
    'param',
    v.object({ build: v.string(), reference: v.string(), begin: v.string(), end: v.string() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
