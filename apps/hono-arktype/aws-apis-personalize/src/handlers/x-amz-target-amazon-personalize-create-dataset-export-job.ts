import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateDatasetExportJobRequestSchema } from '../components'

export const xAmzTargetAmazonPersonalizeCreateDatasetExportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.CreateDatasetExportJob',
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
      'x-amz-target': "'AmazonPersonalize.CreateDatasetExportJob'",
    }),
  ),
  sValidator('json', CreateDatasetExportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
