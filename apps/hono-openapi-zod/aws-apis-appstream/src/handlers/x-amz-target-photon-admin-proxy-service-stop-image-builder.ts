import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('PhotonAdminProxyService.StopImageBuilder'),
    }),
  ),
  validator('json', StopImageBuilderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
