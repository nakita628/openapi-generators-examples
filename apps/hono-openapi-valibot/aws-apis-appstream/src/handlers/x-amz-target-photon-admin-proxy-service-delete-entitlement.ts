import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConcurrentModificationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  EntitlementNotFoundExceptionSchema,
  DeleteEntitlementResultSchema,
  DeleteEntitlementRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDeleteEntitlementHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement',
  describeRoute({
    operationId: 'DeleteEntitlement',
    description: 'Deletes the specified entitlement.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteEntitlementResultSchema) } },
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
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '484': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': v.literal('PhotonAdminProxyService.DeleteEntitlement'),
    }),
  ),
  validator('json', DeleteEntitlementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
