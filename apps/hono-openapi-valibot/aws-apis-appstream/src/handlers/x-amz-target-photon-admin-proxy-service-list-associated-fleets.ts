import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListAssociatedFleetsResultSchema, ListAssociatedFleetsRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceListAssociatedFleetsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets',
  describeRoute({
    operationId: 'ListAssociatedFleets',
    description: 'Retrieves the name of the fleet that is associated with the specified stack.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAssociatedFleetsResultSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('PhotonAdminProxyService.ListAssociatedFleets'),
    }),
  ),
  validator('json', ListAssociatedFleetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
