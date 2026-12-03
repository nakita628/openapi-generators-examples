import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetAttributeValuesRequestSchema } from '../components'

export const xAmzTargetAwsPriceListServiceGetAttributeValuesHandler = new Hono().post(
  '/#X-Amz-Target=AWSPriceListService.GetAttributeValues',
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
      'x-amz-target': "'AWSPriceListService.GetAttributeValues'",
    }),
  ),
  sValidator('json', GetAttributeValuesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
