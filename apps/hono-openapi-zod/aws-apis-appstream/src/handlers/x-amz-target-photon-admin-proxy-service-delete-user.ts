import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  DeleteUserResultSchema,
  DeleteUserRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDeleteUserHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteUser',
  describeRoute({
    operationId: 'DeleteUser',
    description: 'Deletes a user from the user pool.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteUserResultSchema) } },
      },
      '480': {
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
      'x-amz-target': z.literal('PhotonAdminProxyService.DeleteUser'),
    }),
  ),
  validator('json', DeleteUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
