import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateDataSourceFromRDSInputSchema } from '../components'

export const xAmzTargetAmazonMl20141212CreateDataSourceFromRdsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.CreateDataSourceFromRDS',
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
      'x-amz-target': "'AmazonML_20141212.CreateDataSourceFromRDS'",
    }),
  ),
  sValidator('json', CreateDataSourceFromRDSInputSchema),
  (c) => { throw new Error('Not implemented') },
)
