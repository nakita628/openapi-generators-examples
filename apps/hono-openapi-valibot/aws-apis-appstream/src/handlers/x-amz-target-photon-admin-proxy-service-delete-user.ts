import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('PhotonAdminProxyService.DeleteUser'),
    }),
  ),
  validator('json', DeleteUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
