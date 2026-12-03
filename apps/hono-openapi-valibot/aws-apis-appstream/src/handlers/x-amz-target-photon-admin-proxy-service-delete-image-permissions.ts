import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  ResourceNotAvailableExceptionSchema,
  DeleteImagePermissionsResultSchema,
  DeleteImagePermissionsRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions',
  describeRoute({
    operationId: 'DeleteImagePermissions',
    description:
      'Deletes permissions for the specified private image. After you delete permissions for an image, AWS accounts to which you previously granted these permissions can no longer use the image.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteImagePermissionsResultSchema) } },
      },
      '480': {
        description: 'ResourceNotAvailableException',
        content: { 'application/json': { schema: resolver(ResourceNotAvailableExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': v.literal('PhotonAdminProxyService.DeleteImagePermissions'),
    }),
  ),
  validator('json', DeleteImagePermissionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
