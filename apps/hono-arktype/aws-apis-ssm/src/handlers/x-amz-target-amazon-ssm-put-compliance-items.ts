import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { PutComplianceItemsRequestSchema } from '../components'

export const xAmzTargetAmazonSsmPutComplianceItemsHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutComplianceItems',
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
      'x-amz-target': "'AmazonSSM.PutComplianceItems'",
    }),
  ),
  sValidator('json', PutComplianceItemsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
