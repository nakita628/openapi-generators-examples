import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DeleteConstraintInputSchema } from '../components'

export const xAmzTargetAws242ServiceCatalogServiceDeleteConstraintHandler = new Hono().post(
  '/#X-Amz-Target=AWS242ServiceCatalogService.DeleteConstraint',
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
      'x-amz-target': "'AWS242ServiceCatalogService.DeleteConstraint'",
    }),
  ),
  sValidator('json', DeleteConstraintInputSchema),
  (c) => { throw new Error('Not implemented') },
)
