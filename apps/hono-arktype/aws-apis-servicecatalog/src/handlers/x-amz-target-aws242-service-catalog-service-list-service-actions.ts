import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListServiceActionsInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListServiceActionsHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListServiceActions',
  sValidator('query', type({ 'PageSize?': 'string', 'PageToken?': 'string' })),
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
      'x-amz-target': "'AWS242ServiceCatalogService.ListServiceActions'",
    }),
  ),
  sValidator('json', ListServiceActionsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
