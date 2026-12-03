import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('PhotonAdminProxyService.StartImageBuilder'),
    }),
  ),
  validator('json', StartImageBuilderRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
