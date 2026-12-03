import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ListCustomRoutingEndpointGroupsRequestSchema } from '../components'

export const xAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsHandler =
  new Hono().post(
    '/#X-Amz-Target=GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups',
    sValidator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
        'x-amz-target': v.literal('GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups'),
      }),
    ),
    sValidator('json', ListCustomRoutingEndpointGroupsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
