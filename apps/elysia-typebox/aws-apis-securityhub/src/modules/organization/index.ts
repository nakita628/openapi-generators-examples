import { Elysia } from 'elysia'
import {
  AdminAccountSchema,
  AdminAccountsSchema,
  AdminStatusSchema,
  AutoEnableStandardsSchema,
  BooleanSchema,
  DescribeOrganizationConfigurationResponseSchema,
  DisableOrganizationAdminAccountResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  InternalExceptionSchema,
  InvalidAccessExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  ListOrganizationAdminAccountsResponseSchema,
  NextTokenSchema,
  NonEmptyStringSchema,
  UpdateOrganizationConfigurationResponseSchema,
} from '../../components/schemas'
import { OrganizationModel } from './model'

export const organization = new Elysia()
  .model({
    AdminAccount: AdminAccountSchema,
    AdminAccounts: AdminAccountsSchema,
    AdminStatus: AdminStatusSchema,
    AutoEnableStandards: AutoEnableStandardsSchema,
    Boolean: BooleanSchema,
    DescribeOrganizationConfigurationResponse: DescribeOrganizationConfigurationResponseSchema,
    DisableOrganizationAdminAccountResponse: DisableOrganizationAdminAccountResponseSchema,
    EnableOrganizationAdminAccountResponse: EnableOrganizationAdminAccountResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidAccessException: InvalidAccessExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListOrganizationAdminAccountsResponse: ListOrganizationAdminAccountsResponseSchema,
    NextToken: NextTokenSchema,
    NonEmptyString: NonEmptyStringSchema,
    UpdateOrganizationConfigurationResponse: UpdateOrganizationConfigurationResponseSchema,
  })
  .get('/organization/configuration', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: OrganizationModel.DescribeOrganizationConfigurationHeaders,
    response: {
      200: 'DescribeOrganizationConfigurationResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about the Organizations configuration for Security Hub. Can only be called from a Security Hub administrator account.',
      operationId: 'DescribeOrganizationConfiguration',
    },
  })
  .post('/organization/configuration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrganizationModel.UpdateOrganizationConfigurationHeaders,
    body: OrganizationModel.UpdateOrganizationConfigurationBody,
    response: {
      200: 'UpdateOrganizationConfigurationResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Used to update the configuration related to Organizations. Can only be called from a Security Hub administrator account.',
      operationId: 'UpdateOrganizationConfiguration',
    },
  })
  .post('/organization/admin/disable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrganizationModel.DisableOrganizationAdminAccountHeaders,
    body: OrganizationModel.DisableOrganizationAdminAccountBody,
    response: {
      200: 'DisableOrganizationAdminAccountResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Disables a Security Hub administrator account. Can only be called by the organization management account.',
      operationId: 'DisableOrganizationAdminAccount',
    },
  })
  .post('/organization/admin/enable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: OrganizationModel.EnableOrganizationAdminAccountHeaders,
    body: OrganizationModel.EnableOrganizationAdminAccountBody,
    response: {
      200: 'EnableOrganizationAdminAccountResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Designates the Security Hub administrator account for an organization. Can only be called by the organization management account.',
      operationId: 'EnableOrganizationAdminAccount',
    },
  })
  .get('/organization/admin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: OrganizationModel.ListOrganizationAdminAccountsQuery,
    headers: OrganizationModel.ListOrganizationAdminAccountsHeaders,
    response: {
      200: 'ListOrganizationAdminAccountsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'InvalidAccessException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Lists the Security Hub administrator accounts. Can only be called by the organization management account.',
      operationId: 'ListOrganizationAdminAccounts',
    },
  })
