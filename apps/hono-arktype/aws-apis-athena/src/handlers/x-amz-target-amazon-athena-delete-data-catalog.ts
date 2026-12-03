import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteDataCatalogInputSchema } from '../components'

export const xAmzTargetAmazonAthenaDeleteDataCatalogHandler = new Hono().post(
  '/#X-Amz-Target=AmazonAthena.DeleteDataCatalog',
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
      'x-amz-target': "'AmazonAthena.DeleteDataCatalog'",
    }),
  ),
  sValidator('json', DeleteDataCatalogInputSchema),
  (c) => { throw new Error('Not implemented') },
)
