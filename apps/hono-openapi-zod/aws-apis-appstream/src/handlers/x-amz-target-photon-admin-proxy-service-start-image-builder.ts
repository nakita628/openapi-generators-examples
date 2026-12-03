import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ConcurrentModificationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InvalidAccountStatusExceptionSchema,
  IncompatibleImageExceptionSchema,
  ResourceNotAvailableExceptionSchema,
  StartImageBuilderResultSchema,
  StartImageBuilderRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceStartImageBuilderHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder',
  describeRoute({
    operationId: 'StartImageBuilder',
    description: 'Starts the specified image builder.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartImageBuilderResultSchema) } },
      },
      '480': {
        description: 'ResourceNotAvailableException',
        content: { 'application/json': { schema: resolver(ResourceNotAvailableExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '483': {
        description: 'InvalidAccountStatusException',
        content: { 'application/json': { schema: resolver(InvalidAccountStatusExceptionSchema) } },
      },
      '484': {
        description: 'IncompatibleImageException',
        content: { 'application/json': { schema: resolver(IncompatibleImageExceptionSchema) } },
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
      'x-amz-target': z.literal('PhotonAdminProxyService.StartImageBuilder'),
    }),
  ),
  validator('json', StartImageBuilderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
