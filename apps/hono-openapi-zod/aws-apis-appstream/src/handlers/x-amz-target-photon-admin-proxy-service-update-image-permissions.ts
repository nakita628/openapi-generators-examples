import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ResourceNotAvailableExceptionSchema,
  UpdateImagePermissionsResultSchema,
  UpdateImagePermissionsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions',
  describeRoute({
    operationId: 'UpdateImagePermissions',
    description: 'Adds or updates permissions for the specified private image. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateImagePermissionsResultSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotAvailableException',
        content: { 'application/json': { schema: resolver(ResourceNotAvailableExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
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
      'x-amz-target': z.literal('PhotonAdminProxyService.UpdateImagePermissions'),
    }),
  ),
  validator('json', UpdateImagePermissionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
