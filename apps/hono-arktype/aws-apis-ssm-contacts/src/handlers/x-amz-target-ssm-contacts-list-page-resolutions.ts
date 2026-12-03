import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListPageResolutionsRequestSchema } from '../components'

export const xAmzTargetSsmContactsListPageResolutionsHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.ListPageResolutions',
  sValidator('query', type({ 'NextToken?': 'string' })),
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
      'x-amz-target': "'SSMContacts.ListPageResolutions'",
    }),
  ),
  sValidator('json', ListPageResolutionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
