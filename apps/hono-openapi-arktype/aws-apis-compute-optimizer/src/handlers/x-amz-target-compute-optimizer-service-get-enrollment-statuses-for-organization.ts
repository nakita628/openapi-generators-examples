import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  ServiceUnavailableExceptionSchema,
  AccessDeniedExceptionSchema,
  InvalidParameterValueExceptionSchema,
  MissingAuthenticationTokenSchema,
  ThrottlingExceptionSchema,
  GetEnrollmentStatusesForOrganizationResponseSchema,
  GetEnrollmentStatusesForOrganizationRequestSchema,
} from '../components'

export const xAmzTargetComputeOptimizerServiceGetEnrollmentStatusesForOrganizationHandler =
  new Hono().post(
    '/#X-Amz-Target=ComputeOptimizerService.GetEnrollmentStatusesForOrganization',
    describeRoute({
      operationId: 'GetEnrollmentStatusesForOrganization',
      description:
        '<p>Returns the Compute Optimizer enrollment (opt-in) status of organization member accounts, if your account is an organization management account.</p> <p>To get the enrollment status of standalone accounts, use the <a>GetEnrollmentStatus</a> action.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(GetEnrollmentStatusesForOrganizationResponseSchema),
            },
          },
        },
        '480': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '484': {
          description: 'MissingAuthenticationToken',
          content: { 'application/json': { schema: resolver(MissingAuthenticationTokenSchema) } },
        },
        '485': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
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
        'x-amz-target': "'ComputeOptimizerService.GetEnrollmentStatusesForOrganization'",
      }),
    ),
    validator('json', GetEnrollmentStatusesForOrganizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
