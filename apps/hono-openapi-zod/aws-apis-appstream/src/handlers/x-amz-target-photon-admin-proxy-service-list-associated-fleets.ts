import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('PhotonAdminProxyService.ListAssociatedFleets'),
    }),
  ),
  validator('json', ListAssociatedFleetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
