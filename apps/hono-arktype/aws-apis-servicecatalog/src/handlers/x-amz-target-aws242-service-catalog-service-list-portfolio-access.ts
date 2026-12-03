import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListPortfolioAccessInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceListPortfolioAccessHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.ListPortfolioAccess',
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
      'x-amz-target': "'AWS242ServiceCatalogService.ListPortfolioAccess'",
    }),
  ),
  sValidator('json', ListPortfolioAccessInputSchema),
  (c) => { throw new Error('Not implemented') },
)
