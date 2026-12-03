import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateDatasetGroupRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeCreateDatasetGroupHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateDatasetGroup',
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
      'x-amz-target': "'AmazonPersonalize.CreateDatasetGroup'",
    }),
  ),
  sValidator('json', CreateDatasetGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
