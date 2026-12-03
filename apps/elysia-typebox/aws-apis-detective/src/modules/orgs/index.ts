import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AccountIdSchema,
  AdministratorSchema,
  AdministratorListSchema,
  BooleanSchema,
  DescribeOrganizationConfigurationResponseSchema,
  GraphArnSchema,
  InternalServerExceptionSchema,
  ListOrganizationAdminAccountsResponseSchema,
  PaginationTokenSchema,
  TimestampSchema,
  TooManyRequestsExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { OrgsModel } from './model'

export const orgs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AccountId: AccountIdSchema,
    Administrator: AdministratorSchema,
    AdministratorList: AdministratorListSchema,
    Boolean: BooleanSchema,
    DescribeOrganizationConfigurationResponse: DescribeOrganizationConfigurationResponseSchema,
    GraphArn: GraphArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListOrganizationAdminAccountsResponse: ListOrganizationAdminAccountsResponseSchema,
    PaginationToken: PaginationTokenSchema,
    Timestamp: TimestampSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/orgs/describeOrganizationConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrgsModel.DescribeOrganizationConfigurationHeaders,
    body: OrgsModel.DescribeOrganizationConfigurationBody,
    response: {
      200: 'DescribeOrganizationConfigurationResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ValidationException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the configuration for the organization behavior graph. Currently indicates whether to automatically enable new organization accounts as member accounts.</p> <p>Can only be called by the Detective administrator account for the organization. </p>',
      operationId: 'DescribeOrganizationConfiguration',
    },
  })
  .post('/orgs/disableAdminAccount', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OrgsModel.DisableOrganizationAdminAccountHeaders,
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ValidationException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes the Detective administrator account in the current Region. Deletes the organization behavior graph.</p> <p>Can only be called by the organization management account.</p> <p>Removing the Detective administrator account does not affect the delegated administrator account for Detective in Organizations.</p> <p>To remove the delegated administrator account in Organizations, use the Organizations API. Removing the delegated administrator account also removes the Detective administrator account in all Regions, except for Regions where the Detective administrator account is the organization management account.</p>',
      operationId: 'DisableOrganizationAdminAccount',
    },
  })
  .post('/orgs/enableAdminAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrgsModel.EnableOrganizationAdminAccountHeaders,
    body: OrgsModel.EnableOrganizationAdminAccountBody,
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ValidationException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        '<p>Designates the Detective administrator account for the organization in the current Region.</p> <p>If the account does not have Detective enabled, then enables Detective for that account and creates a new behavior graph.</p> <p>Can only be called by the organization management account.</p> <p>If the organization has a delegated administrator account in Organizations, then the Detective administrator account must be either the delegated administrator account or the organization management account.</p> <p>If the organization does not have a delegated administrator account in Organizations, then you can choose any account in the organization. If you choose an account other than the organization management account, Detective calls Organizations to make that account the delegated administrator account for Detective. The organization management account cannot be the delegated administrator account.</p>',
      operationId: 'EnableOrganizationAdminAccount',
    },
  })
  .post('/orgs/adminAccountslist', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: OrgsModel.ListOrganizationAdminAccountsQuery,
    headers: OrgsModel.ListOrganizationAdminAccountsHeaders,
    body: OrgsModel.ListOrganizationAdminAccountsBody,
    response: {
      200: 'ListOrganizationAdminAccountsResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ValidationException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about the Detective administrator account for an organization. Can only be called by the organization management account.',
      operationId: 'ListOrganizationAdminAccounts',
    },
  })
  .post('/orgs/updateOrganizationConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrgsModel.UpdateOrganizationConfigurationHeaders,
    body: OrgsModel.UpdateOrganizationConfigurationBody,
    response: {
      200: t.Void(),
      480: 'AccessDeniedException',
      481: 'InternalServerException',
      482: 'ValidationException',
      483: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Updates the configuration for the Organizations integration in the current Region. Can only be called by the Detective administrator account for the organization.',
      operationId: 'UpdateOrganizationConfiguration',
    },
  })
