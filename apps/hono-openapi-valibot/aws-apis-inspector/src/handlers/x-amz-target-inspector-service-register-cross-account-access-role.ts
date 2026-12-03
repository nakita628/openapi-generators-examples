import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  AccessDeniedExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  InvalidCrossAccountRoleExceptionSchema,
  RegisterCrossAccountAccessRoleRequestSchema,
} from '../components'

export const xAmzTargetInspectorServiceRegisterCrossAccountAccessRoleHandler = new Hono().post(
  '/#X-Amz-Target=InspectorService.RegisterCrossAccountAccessRole',
  describeRoute({
    operationId: 'RegisterCrossAccountAccessRole',
    description:
      'Registers the IAM role that grants Amazon Inspector access to AWS Services needed to perform security assessments.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'InvalidCrossAccountRoleException',
        content: {
          'application/json': { schema: resolver(InvalidCrossAccountRoleExceptionSchema) },
        },
      },
      '484': {
        description: 'ServiceTemporarilyUnavailableException',
        content: {
          'application/json': { schema: resolver(ServiceTemporarilyUnavailableExceptionSchema) },
        },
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
      'x-amz-target': v.literal('InspectorService.RegisterCrossAccountAccessRole'),
    }),
  ),
  validator('json', RegisterCrossAccountAccessRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
