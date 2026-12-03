import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetPriceListFileUrlRequestSchema } from '../components'

export const xAmzTargetAwsPriceListServiceGetPriceListFileUrlHandler = new Hono().post(
  '/#X-Amz-Target=AWSPriceListService.GetPriceListFileUrl',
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
      'x-amz-target': "'AWSPriceListService.GetPriceListFileUrl'",
    }),
  ),
  sValidator('json', GetPriceListFileUrlRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
