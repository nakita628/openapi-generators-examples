import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  DeregisterDelegatedAdministratorRequestSchema,
  AccountNotRegisteredExceptionSchema,
} from '../components'

export const xAmzTargetAwsOrganizationsV20161128DeregisterDelegatedAdministratorHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.DeregisterDelegatedAdministrator',
    describeRoute({
      operationId: 'DeregisterDelegatedAdministrator',
      description:
        '<p>Removes the specified member Amazon Web Services account as a delegated administrator for the specified Amazon Web Services service.</p> <important> <p>Deregistering a delegated administrator can have unintended impacts on the functionality of the enabled Amazon Web Services service. See the documentation for the enabled service before you deregister a delegated administrator so that you understand any potential impacts.</p> </important> <p>You can run this action only for Amazon Web Services services that support this feature. For a current list of services that support it, see the column <i>Supports Delegated Administrator</i> in the table at <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services_list.html">Amazon Web Services Services that you can use with Organizations</a> in the <i>Organizations User Guide.</i> </p> <p>This operation can be called only from the organization\'s management account.</p>',
      responses: {
        '200': { description: 'Success' },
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
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
        'x-amz-target': z.literal('AWSOrganizationsV20161128.DeregisterDelegatedAdministrator'),
      }),
    ),
    validator('json', DeregisterDelegatedAdministratorRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
