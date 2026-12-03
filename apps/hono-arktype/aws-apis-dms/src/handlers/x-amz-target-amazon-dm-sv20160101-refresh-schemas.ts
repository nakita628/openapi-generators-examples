import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { RefreshSchemasMessageSchema } from '../components'

export const xAmzTargetAmazonDmSv20160101RefreshSchemasHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas',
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
      'x-amz-target': "'AmazonDMSv20160101.RefreshSchemas'",
    }),
  ),
  sValidator('json', RefreshSchemasMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
