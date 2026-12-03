import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DetachManagedPolicyFromPermissionSetResponseSchema,
  DetachManagedPolicyFromPermissionSetRequestSchema,
} from '../components'

export const xAmzTargetSwbExternalServiceDetachManagedPolicyFromPermissionSetHandler =
  new Hono().post(
    '/#X-Amz-Target=SWBExternalService.DetachManagedPolicyFromPermissionSet',
    describeRoute({
      operationId: 'DetachManagedPolicyFromPermissionSet',
      description:
        'Detaches the attached AWS managed policy ARN from the specified permission set.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DetachManagedPolicyFromPermissionSetResponseSchema),
            },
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
        '485': {
          description: 'ConflictException',
          content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
        'x-amz-target': v.literal('SWBExternalService.DetachManagedPolicyFromPermissionSet'),
      }),
    ),
    validator('json', DetachManagedPolicyFromPermissionSetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
