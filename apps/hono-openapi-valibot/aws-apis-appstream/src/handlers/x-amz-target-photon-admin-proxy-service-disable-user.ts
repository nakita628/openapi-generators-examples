import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  DisableUserResultSchema,
  DisableUserRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDisableUserHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DisableUser',
  describeRoute({
    operationId: 'DisableUser',
    description:
      "Disables the specified user in the user pool. Users can't sign in to AppStream 2.0 until they are re-enabled. This action does not delete the user. ",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DisableUserResultSchema) } },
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
      'x-amz-target': v.literal('PhotonAdminProxyService.DisableUser'),
    }),
  ),
  validator('json', DisableUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
