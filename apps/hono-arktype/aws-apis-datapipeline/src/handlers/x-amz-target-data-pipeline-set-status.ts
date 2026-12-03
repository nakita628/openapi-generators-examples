import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SetStatusInputSchema } from '../components'

export const xAmzTargetDataPipelineSetStatusHandler = new Hono().post(
  '/#X-Amz-Target=DataPipeline.SetStatus',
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
      'x-amz-target': "'DataPipeline.SetStatus'",
    }),
  ),
  sValidator('json', SetStatusInputSchema),
  (c) => { throw new Error('Not implemented') },
)
