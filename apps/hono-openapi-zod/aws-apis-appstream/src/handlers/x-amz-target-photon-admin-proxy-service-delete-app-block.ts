import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ConcurrentModificationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DeleteAppBlockResultSchema,
  DeleteAppBlockRequestSchema,
  ResourceInUseExceptionSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDeleteAppBlockHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock',
  describeRoute({
    operationId: 'DeleteAppBlock',
    description: 'Deletes an app block.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteAppBlockResultSchema) } },
      },
      '480': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '481': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': z.literal('PhotonAdminProxyService.DeleteAppBlock'),
    }),
  ),
  validator('json', DeleteAppBlockRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
