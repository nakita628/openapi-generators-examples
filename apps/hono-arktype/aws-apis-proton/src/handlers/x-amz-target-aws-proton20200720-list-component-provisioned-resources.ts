import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ListComponentProvisionedResourcesInputSchema } from '../components'

export const xAmzTargetAwsProton20200720ListComponentProvisionedResourcesHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.ListComponentProvisionedResources',
  sValidator('query', type({ 'nextToken?': 'string' })),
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
      'x-amz-target': "'AwsProton20200720.ListComponentProvisionedResources'",
    }),
  ),
  sValidator('json', ListComponentProvisionedResourcesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
