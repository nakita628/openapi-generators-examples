import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('PhotonAdminProxyService.DeleteAppBlock'),
    }),
  ),
  validator('json', DeleteAppBlockRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
