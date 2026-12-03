import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ConcurrentModificationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  EntitlementNotFoundExceptionSchema,
  UpdateEntitlementResultSchema,
  UpdateEntitlementRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceUpdateEntitlementHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement',
  describeRoute({
    operationId: 'UpdateEntitlement',
    description: 'Updates the specified entitlement.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateEntitlementResultSchema) } },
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
      '483': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': z.literal('PhotonAdminProxyService.UpdateEntitlement'),
    }),
  ),
  validator('json', UpdateEntitlementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
