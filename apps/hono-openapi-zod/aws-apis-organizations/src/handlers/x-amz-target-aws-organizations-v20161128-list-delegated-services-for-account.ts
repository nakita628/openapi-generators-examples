import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  InvalidInputExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConstraintViolationExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
  AccountNotFoundExceptionSchema,
  AccountNotRegisteredExceptionSchema,
  ListDelegatedServicesForAccountResponseSchema,
  ListDelegatedServicesForAccountRequestSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128ListDelegatedServicesForAccountHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount',
    describeRoute({
      operationId: 'ListDelegatedServicesForAccount',
      description:
        "<p>List the Amazon Web Services services for which the specified account is a delegated administrator.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListDelegatedServicesForAccountResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'AccountNotFoundException',
          content: { 'application/json': { schema: resolver(AccountNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'AccountNotRegisteredException',
          content: {
            'application/json': { schema: resolver(AccountNotRegisteredExceptionSchema) },
          },
        },
        '483': {
          description: 'AWSOrganizationsNotInUseException',
          content: {
            'application/json': { schema: resolver(AWSOrganizationsNotInUseExceptionSchema) },
          },
        },
        '484': {
          description: 'ConstraintViolationException',
          content: { 'application/json': { schema: resolver(ConstraintViolationExceptionSchema) } },
        },
        '485': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '486': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '487': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '488': {
          description: 'UnsupportedAPIEndpointException',
          content: {
            'application/json': { schema: resolver(UnsupportedAPIEndpointExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
    ),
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
        'x-amz-target': z.literal('AWSOrganizationsV20161128.ListDelegatedServicesForAccount'),
      }),
    ),
    validator('json', ListDelegatedServicesForAccountRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
