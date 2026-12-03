import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  AWSOrganizationsNotInUseExceptionSchema,
  InvalidInputExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ServiceExceptionSchema,
  TooManyRequestsExceptionSchema,
  ConstraintViolationExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
  AccountNotFoundExceptionSchema,
  RegisterDelegatedAdministratorRequestSchema,
  AccountAlreadyRegisteredExceptionSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128RegisterDelegatedAdministratorHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.RegisterDelegatedAdministrator',
    describeRoute({
      operationId: 'RegisterDelegatedAdministrator',
      description:
        '<p>Enables the specified member account to administer the Organizations features of the specified Amazon Web Services service. It grants read-only access to Organizations service data. The account still requires IAM permissions to access and administer the Amazon Web Services service.</p> <p>You can run this action only for Amazon Web Services services that support this feature. For a current list of services that support it, see the column <i>Supports Delegated Administrator</i> in the table at <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services_list.html">Amazon Web Services Services that you can use with Organizations</a> in the <i>Organizations User Guide.</i> </p> <p>This operation can be called only from the organization\'s management account.</p>',
      responses: {
        '200': { description: 'Success' },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'AccountAlreadyRegisteredException',
          content: {
            'application/json': { schema: resolver(AccountAlreadyRegisteredExceptionSchema) },
          },
        },
        '482': {
          description: 'AccountNotFoundException',
          content: { 'application/json': { schema: resolver(AccountNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'AWSOrganizationsNotInUseException',
          content: {
            'application/json': { schema: resolver(AWSOrganizationsNotInUseExceptionSchema) },
          },
        },
        '484': {
          description: 'ConcurrentModificationException',
          content: {
            'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
          },
        },
        '485': {
          description: 'ConstraintViolationException',
          content: { 'application/json': { schema: resolver(ConstraintViolationExceptionSchema) } },
        },
        '486': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
        },
        '487': {
          description: 'TooManyRequestsException',
          content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
        },
        '488': {
          description: 'ServiceException',
          content: { 'application/json': { schema: resolver(ServiceExceptionSchema) } },
        },
        '489': {
          description: 'UnsupportedAPIEndpointException',
          content: {
            'application/json': { schema: resolver(UnsupportedAPIEndpointExceptionSchema) },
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
        'x-amz-target': v.literal('AWSOrganizationsV20161128.RegisterDelegatedAdministrator'),
      }),
    ),
    validator('json', RegisterDelegatedAdministratorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
