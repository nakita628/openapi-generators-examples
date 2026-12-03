import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DisassociateOpsItemRelatedItemRequestSchema } from '../components'

export const xAmzTargetAmazonSsmDisassociateOpsItemRelatedItemHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem',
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
      'x-amz-target': "'AmazonSSM.DisassociateOpsItemRelatedItem'",
    }),
  ),
  sValidator('json', DisassociateOpsItemRelatedItemRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
