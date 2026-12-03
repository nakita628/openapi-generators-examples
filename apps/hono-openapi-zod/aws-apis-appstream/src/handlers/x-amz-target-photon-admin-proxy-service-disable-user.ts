import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('PhotonAdminProxyService.DisableUser'),
    }),
  ),
  validator('json', DisableUserRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
