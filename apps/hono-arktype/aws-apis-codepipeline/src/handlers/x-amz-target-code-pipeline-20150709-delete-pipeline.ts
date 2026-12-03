import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeletePipelineInputSchema } from '../components'

export const xAmzTargetCodePipeline20150709DeletePipelineHandler = new Hono().post(
  '/#X-Amz-Target=CodePipeline_20150709.DeletePipeline',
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
      'x-amz-target': "'CodePipeline_20150709.DeletePipeline'",
    }),
  ),
  sValidator('json', DeletePipelineInputSchema),
  (c) => { throw new Error('Not implemented') },
)
