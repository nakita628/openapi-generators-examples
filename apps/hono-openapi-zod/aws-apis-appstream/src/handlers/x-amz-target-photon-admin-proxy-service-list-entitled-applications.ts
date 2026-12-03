import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('PhotonAdminProxyService.ListEntitledApplications'),
    }),
  ),
  validator('json', ListEntitledApplicationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
