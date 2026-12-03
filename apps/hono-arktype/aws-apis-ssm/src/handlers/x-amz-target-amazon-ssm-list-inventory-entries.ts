import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListInventoryEntriesRequestSchema } from '../components'

export const xAmzTargetAmazonSsmListInventoryEntriesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.ListInventoryEntries',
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
      'x-amz-target': "'AmazonSSM.ListInventoryEntries'",
    }),
  ),
  sValidator('json', ListInventoryEntriesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
