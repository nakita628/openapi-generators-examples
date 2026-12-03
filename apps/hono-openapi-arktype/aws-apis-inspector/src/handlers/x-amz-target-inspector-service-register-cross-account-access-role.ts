import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'InspectorService.RegisterCrossAccountAccessRole'",
    }),
  ),
  validator('json', RegisterCrossAccountAccessRoleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
