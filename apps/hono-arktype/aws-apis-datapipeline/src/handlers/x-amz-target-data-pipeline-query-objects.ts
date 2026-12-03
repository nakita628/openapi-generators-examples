import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { QueryObjectsInputSchema } from '../components'

export const xAmzTargetDataPipelineQueryObjectsHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.QueryObjects',
  sValidator('query', type({ 'limit?': 'string', 'marker?': 'string' })),
  sValidator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'DataPipeline.QueryObjects'",
    }),
  ),
  sValidator('json', QueryObjectsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
