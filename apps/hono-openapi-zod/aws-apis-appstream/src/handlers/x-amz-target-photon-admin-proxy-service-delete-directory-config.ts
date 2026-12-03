import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ResourceInUseExceptionSchema,
  DeleteDirectoryConfigResultSchema,
  DeleteDirectoryConfigRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig',
  describeRoute({
    operationId: 'DeleteDirectoryConfig',
    description:
      'Deletes the specified Directory Config object from AppStream 2.0. This object includes the information required to join streaming instances to an Active Directory domain.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteDirectoryConfigResultSchema) } },
      },
      '480': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': z.literal('PhotonAdminProxyService.DeleteDirectoryConfig'),
    }),
  ),
  validator('json', DeleteDirectoryConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
