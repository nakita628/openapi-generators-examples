import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  GetRotationOverrideResultSchema,
  GetRotationOverrideRequestSchema,
} from '../components'

export const xAmzTargetSsmContactsGetRotationOverrideHandler = new Hono().post(
  '/#X-Amz-Target=SSMContacts.GetRotationOverride',
  describeRoute({
    operationId: 'GetRotationOverride',
    description: 'Retrieves information about an override to an on-call rotation.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetRotationOverrideResultSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': "'SSMContacts.GetRotationOverride'",
    }),
  ),
  validator('json', GetRotationOverrideRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
