import { Elysia, t } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConcurrentModificationExceptionSchema,
  ConstraintViolationExceptionSchema,
  EnableAWSServiceAccessRequestSchema,
  InvalidInputExceptionSchema,
  ServiceExceptionSchema,
  ServicePrincipalSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128EnableawsserviceaccessModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Enableawsserviceaccess = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    EnableAWSServiceAccessRequest: EnableAWSServiceAccessRequestSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServicePrincipal: ServicePrincipalSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.EnableAWSServiceAccess',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsorganizationsv20161128EnableawsserviceaccessModel.EnableAWSServiceAccessHeaders,
      body: 'EnableAWSServiceAccessRequest',
      response: {
        200: t.Void(),
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'ConcurrentModificationException',
        483: 'ConstraintViolationException',
        484: 'InvalidInputException',
        485: 'ServiceException',
        486: 'TooManyRequestsException',
        487: 'UnsupportedAPIEndpointException',
      },
      detail: {
        tags: [],
        description:
          '<p>Enables the integration of an Amazon Web Services service (the service that is specified by <code>ServicePrincipal</code>) with Organizations. When you enable integration, you allow the specified service to create a <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/using-service-linked-roles.html">service-linked role</a> in all the accounts in your organization. This allows the service to perform operations on your behalf in your organization and its accounts.</p> <important> <p>We recommend that you enable integration between Organizations and the specified Amazon Web Services service by using the console or commands that are provided by the specified service. Doing so ensures that the service is aware that it can create the resources that are required for the integration. How the service creates those resources in the organization\'s accounts depends on that service. For more information, see the documentation for the other Amazon Web Services service.</p> </important> <p>For more information about enabling services to integrate with Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services.html">Integrating Organizations with Other Amazon Web Services Services</a> in the <i>Organizations User Guide.</i> </p> <p>You can only call this operation from the organization\'s management account and only if the organization has <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_org_support-all-features.html">enabled all features</a>.</p>',
        operationId: 'EnableAWSServiceAccess',
      },
    },
  )
