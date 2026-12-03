import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'PhotonAdminProxyService.ListAssociatedStacks'",
    }),
  ),
  validator('json', ListAssociatedStacksRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
