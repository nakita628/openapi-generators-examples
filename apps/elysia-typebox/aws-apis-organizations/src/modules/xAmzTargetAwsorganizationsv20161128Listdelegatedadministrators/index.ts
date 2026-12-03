import { Elysia } from 'elysia'
import {
  AWSOrganizationsNotInUseExceptionSchema,
  AccessDeniedExceptionSchema,
  AccountArnSchema,
  AccountIdSchema,
  AccountJoinedMethodSchema,
  AccountNameSchema,
  AccountStatusSchema,
  ConstraintViolationExceptionSchema,
  DelegatedAdministratorSchema,
  DelegatedAdministratorsSchema,
  EmailSchema,
  InvalidInputExceptionSchema,
  ListDelegatedAdministratorsRequestSchema,
  ListDelegatedAdministratorsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ServiceExceptionSchema,
  ServicePrincipalSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  UnsupportedAPIEndpointExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsorganizationsv20161128ListdelegatedadministratorsModel } from './model'

export const xAmzTargetAwsorganizationsv20161128Listdelegatedadministrators = new Elysia()
  .model({
    AWSOrganizationsNotInUseException: AWSOrganizationsNotInUseExceptionSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountArn: AccountArnSchema,
    AccountId: AccountIdSchema,
    AccountJoinedMethod: AccountJoinedMethodSchema,
    AccountName: AccountNameSchema,
    AccountStatus: AccountStatusSchema,
    ConstraintViolationException: ConstraintViolationExceptionSchema,
    DelegatedAdministrator: DelegatedAdministratorSchema,
    DelegatedAdministrators: DelegatedAdministratorsSchema,
    Email: EmailSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListDelegatedAdministratorsRequest: ListDelegatedAdministratorsRequestSchema,
    ListDelegatedAdministratorsResponse: ListDelegatedAdministratorsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ServiceException: ServiceExceptionSchema,
    ServicePrincipal: ServicePrincipalSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UnsupportedAPIEndpointException: UnsupportedAPIEndpointExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedAdministrators',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsorganizationsv20161128ListdelegatedadministratorsModel.ListDelegatedAdministratorsQuery,
      headers:
        XAmzTargetAwsorganizationsv20161128ListdelegatedadministratorsModel.ListDelegatedAdministratorsHeaders,
      body: 'ListDelegatedAdministratorsRequest',
      response: {
        200: 'ListDelegatedAdministratorsResponse',
        480: 'AccessDeniedException',
        481: 'AWSOrganizationsNotInUseException',
        482: 'ConstraintViolationException',
        483: 'InvalidInputException',
        484: 'TooManyRequestsException',
        485: 'ServiceException',
        486: 'UnsupportedAPIEndpointException',
      },
      detail: {
        tags: [],
        description:
          "<p>Lists the Amazon Web Services accounts that are designated as delegated administrators in this organization.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
        operationId: 'ListDelegatedAdministrators',
      },
    },
  )
