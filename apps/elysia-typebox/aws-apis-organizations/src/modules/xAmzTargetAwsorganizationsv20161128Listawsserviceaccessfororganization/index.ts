import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  ConstraintViolationExceptionSchema,
  EnabledServicePrincipalSchema,
  EnabledServicePrincipalsSchema,
  InvalidInputExceptionSchema,
  ListAWSServiceAccessForOrganizationRequestSchema,
  ListAWSServiceAccessForOrganizationResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ServiceExceptionSchema,
  ServicePrincipalSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListawsserviceaccessfororganizationModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listawsserviceaccessfororganization = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    EnabledServicePrincipal: EnabledServicePrincipalSchema,
    EnabledServicePrincipals: EnabledServicePrincipalsSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListAWSServiceAccessForOrganizationRequest: ListAWSServiceAccessForOrganizationRequestSchema,
    ListAWSServiceAccessForOrganizationResponse: ListAWSServiceAccessForOrganizationResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ServiceException: ServiceExceptionSchema,
    ServicePrincipal: ServicePrincipalSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListAWSServiceAccessForOrganization',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsorganizationsv20161128ListawsserviceaccessfororganizationModel.ListAWSServiceAccessForOrganizationQuery,
      headers:
        XAmzTargetAwsorganizationsv20161128ListawsserviceaccessfororganizationModel.ListAWSServiceAccessForOrganizationHeaders,
      body: 'ListAWSServiceAccessForOrganizationRequest',
      response: {
        200: 'ListAWSServiceAccessForOrganizationResponse',
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'ConstraintViolationException',
        483: 'InvalidInputException',
        484: 'ServiceException',
        485: 'TooManyRequestsException',
        486: 'UnsupportedAPIEndpointException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of the Amazon Web Services services that you enabled to integrate with your organization. After a service on this list creates the resources that it requires for the integration, it can perform operations on your organization and its accounts.</p> <p>For more information about integrating other services with Organizations, including the list of services that currently work with Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_integrate_services.html">Integrating Organizations with Other Amazon Web Services Services</a> in the <i>Organizations User Guide.</i> </p> <p>This operation can be called only from the organization\'s management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>',
        operationId: 'ListAWSServiceAccessForOrganization',
      },
    },
  )
