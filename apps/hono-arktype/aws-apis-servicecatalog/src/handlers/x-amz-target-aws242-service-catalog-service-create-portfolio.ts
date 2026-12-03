import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreatePortfolioInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceCreatePortfolioHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.CreatePortfolio',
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
      'x-amz-target': "'AWS242ServiceCatalogService.CreatePortfolio'",
    }),
  ),
  sValidator('json', CreatePortfolioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
