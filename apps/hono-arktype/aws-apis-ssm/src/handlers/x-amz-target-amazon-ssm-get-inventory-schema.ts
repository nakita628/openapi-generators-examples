import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetInventorySchemaRequestSchema } from '../components'

export const xAmzTargetAmazonSsmGetInventorySchemaHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.GetInventorySchema',
  sValidator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonSSM.GetInventorySchema'",
    }),
  ),
  sValidator('json', GetInventorySchemaRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
