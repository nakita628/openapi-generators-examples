import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ConcurrentModificationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  OperationNotPermittedExceptionSchema,
  InvalidRoleExceptionSchema,
  ResourceInUseExceptionSchema,
  UpdateDirectoryConfigResultSchema,
  UpdateDirectoryConfigRequestSchema,
} from '../components'

export const xAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigHandler = new Hono().post(
  '/#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig',
  describeRoute({
    operationId: 'UpdateDirectoryConfig',
    description:
      'Updates the specified Directory Config object in AppStream 2.0. This object includes the configuration information required to join fleets and image builders to Microsoft Active Directory domains.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateDirectoryConfigResultSchema) } },
      },
      '480': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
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
        description: 'OperationNotPermittedException',
        content: { 'application/json': { schema: resolver(OperationNotPermittedExceptionSchema) } },
      },
      '484': {
        description: 'InvalidRoleException',
        content: { 'application/json': { schema: resolver(InvalidRoleExceptionSchema) } },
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
      'x-amz-target': v.literal('PhotonAdminProxyService.UpdateDirectoryConfig'),
    }),
  ),
  validator('json', UpdateDirectoryConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
