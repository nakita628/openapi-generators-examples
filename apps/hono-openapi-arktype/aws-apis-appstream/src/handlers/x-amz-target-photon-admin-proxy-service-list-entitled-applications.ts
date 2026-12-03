import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  EntitlementNotFoundExceptionSchema,
  ListEntitledApplicationsResultSchema,
  ListEntitledApplicationsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceListEntitledApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications',
  describeRoute({
    operationId: 'ListEntitledApplications',
    description: 'Retrieves a list of entitled applications.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEntitledApplicationsResultSchema) } },
      },
      '480': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'EntitlementNotFoundException',
        content: { 'application/json': { schema: resolver(EntitlementNotFoundExceptionSchema) } },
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
      'x-amz-target': "'PhotonAdminProxyService.ListEntitledApplications'",
    }),
  ),
  validator('json', ListEntitledApplicationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
