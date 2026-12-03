import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConcurrentModificationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  StopImageBuilderResultSchema,
  StopImageBuilderRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceStopImageBuilderHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder',
  describeRoute({
    operationId: 'StopImageBuilder',
    description: 'Stops the specified image builder.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopImageBuilderResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': v.literal('PhotonAdminProxyService.StopImageBuilder'),
    }),
  ),
  validator('json', StopImageBuilderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
