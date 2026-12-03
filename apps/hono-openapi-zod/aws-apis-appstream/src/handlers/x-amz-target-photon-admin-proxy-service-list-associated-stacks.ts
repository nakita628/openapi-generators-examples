import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ListAssociatedStacksResultSchema, ListAssociatedStacksRequestSchema } from '../components'

export const xAmzTargetPhotonAdminProxyServiceListAssociatedStacksHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks',
  describeRoute({
    operationId: 'ListAssociatedStacks',
    description: 'Retrieves the name of the stack with which the specified fleet is associated.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListAssociatedStacksResultSchema) } },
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
      'x-amz-target': z.literal('PhotonAdminProxyService.ListAssociatedStacks'),
    }),
  ),
  validator('json', ListAssociatedStacksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
