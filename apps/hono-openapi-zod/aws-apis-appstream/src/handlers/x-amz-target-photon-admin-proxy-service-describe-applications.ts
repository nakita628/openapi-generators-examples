import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('PhotonAdminProxyService.DescribeApplications'),
    }),
  ),
  validator('json', DescribeApplicationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
