import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RemoveTagsInputSchema } from '../components'

export const xAmzTargetDataPipelineRemoveTagsHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.RemoveTags',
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
      'x-amz-target': "'DataPipeline.RemoveTags'",
    }),
  ),
  sValidator('json', RemoveTagsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
