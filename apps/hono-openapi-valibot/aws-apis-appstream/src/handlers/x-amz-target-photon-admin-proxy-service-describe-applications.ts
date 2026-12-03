import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  DescribeApplicationsResultSchema,
  DescribeApplicationsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeApplicationsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplications',
  describeRoute({
    operationId: 'DescribeApplications',
    description: 'Retrieves a list that describes one or more applications.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeApplicationsResultSchema) } },
      },
      '480': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('PhotonAdminProxyService.DescribeApplications'),
    }),
  ),
  validator('json', DescribeApplicationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
