import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { SequenceFeatureSchema } from '../components'

export const genomeHandler = new Hono().get(
  '/genome/features/within/:build/:reference/:begin/:end',
  describeRoute({
    operationId: 'get_features_within_resource',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(type(SequenceFeatureSchema).array()) } },
        description: 'Success',
      },
    },
    summary: 'Returns list of matches',
    tags: ['genome/features'],
  }),
  validator(
    'param',
    type({ build: 'string', reference: 'string', begin: 'string', end: 'string' }),
  ),
  (c) => { throw new Error('Not implemented') },
)
