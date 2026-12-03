import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  GetInlinePolicyForPermissionSetResponseSchema,
  GetInlinePolicyForPermissionSetRequestSchema,
} from '../components'

export const xAmzTargetSwbExternalServiceGetInlinePolicyForPermissionSetHandler = new Hono().post(
  '/#X-Amz-Target=SWBExternalService.GetInlinePolicyForPermissionSet',
  describeRoute({
    operationId: 'GetInlinePolicyForPermissionSet',
    description: 'Obtains the inline policy assigned to the permission set.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetInlinePolicyForPermissionSetResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': v.literal('SWBExternalService.GetInlinePolicyForPermissionSet'),
    }),
  ),
  validator('json', GetInlinePolicyForPermissionSetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
