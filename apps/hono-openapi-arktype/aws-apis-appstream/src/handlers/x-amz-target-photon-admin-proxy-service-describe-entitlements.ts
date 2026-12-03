import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  EntitlementNotFoundExceptionSchema,
  DescribeEntitlementsResultSchema,
  DescribeEntitlementsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDescribeEntitlementsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements',
  describeRoute({
    operationId: 'DescribeEntitlements',
    description: 'Retrieves a list that describes one of more entitlements.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeEntitlementsResultSchema) } },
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
      'x-amz-target': "'PhotonAdminProxyService.DescribeEntitlements'",
    }),
  ),
  validator('json', DescribeEntitlementsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
