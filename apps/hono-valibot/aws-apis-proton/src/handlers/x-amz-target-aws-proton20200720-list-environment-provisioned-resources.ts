import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListEnvironmentProvisionedResourcesInputSchema } from '../components'

export const xAmzTargetAwsProton20200720ListEnvironmentProvisionedResourcesHandler =
  new Hono().post(
    '/#X-Amz-Target=AwsProton20200720.ListEnvironmentProvisionedResources',
    sValidator('query', v.partial(v.object({ nextToken: v.string() }))),
    sValidator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal('AwsProton20200720.ListEnvironmentProvisionedResources'),
      }),
    ),
    sValidator('json', ListEnvironmentProvisionedResourcesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
