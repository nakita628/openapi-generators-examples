import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConcurrentModificationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  UpdateApplicationResultSchema,
  UpdateApplicationRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceUpdateApplicationHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateApplication',
  describeRoute({
    operationId: 'UpdateApplication',
    description: 'Updates the specified application.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateApplicationResultSchema) } },
      },
      '480': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '482': {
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
      'x-amz-target': v.literal('PhotonAdminProxyService.UpdateApplication'),
    }),
  ),
  validator('json', UpdateApplicationRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
