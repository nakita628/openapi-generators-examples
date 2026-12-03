import { Elysia } from 'elysia'
import {
  AdminAccountSchema,
  AdminAccountsSchema,
  AdminStatusSchema,
  BadRequestExceptionSchema,
  DisableOrganizationAdminAccountResponseSchema,
  EnableOrganizationAdminAccountResponseSchema,
  InternalServerErrorExceptionSchema,
  ListOrganizationAdminAccountsResponseSchema,
  StringSchema,
} from '../../components/schemas'
import { AdminModel } from './model'

export const admin = new Elysia()
  .model({
    AdminAccount: AdminAccountSchema,
    AdminAccounts: AdminAccountsSchema,
    AdminStatus: AdminStatusSchema,
    BadRequestException: BadRequestExceptionSchema,
    DisableOrganizationAdminAccountResponse: DisableOrganizationAdminAccountResponseSchema,
    EnableOrganizationAdminAccountResponse: EnableOrganizationAdminAccountResponseSchema,
    InternalServerErrorException: InternalServerErrorExceptionSchema,
    ListOrganizationAdminAccountsResponse: ListOrganizationAdminAccountsResponseSchema,
    String: StringSchema,
  })
  .post('/admin/disable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminModel.DisableOrganizationAdminAccountHeaders,
    body: AdminModel.DisableOrganizationAdminAccountBody,
    response: {
      200: 'DisableOrganizationAdminAccountResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        'Disables an Amazon Web Services account within the Organization as the GuardDuty delegated administrator.',
      operationId: 'DisableOrganizationAdminAccount',
    },
  })
  .post('/admin/enable', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AdminModel.EnableOrganizationAdminAccountHeaders,
    body: AdminModel.EnableOrganizationAdminAccountBody,
    response: {
      200: 'EnableOrganizationAdminAccountResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description:
        'Enables an Amazon Web Services account within the organization as the GuardDuty delegated administrator.',
      operationId: 'EnableOrganizationAdminAccount',
    },
  })
  .get('/admin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AdminModel.ListOrganizationAdminAccountsQuery,
    headers: AdminModel.ListOrganizationAdminAccountsHeaders,
    response: {
      200: 'ListOrganizationAdminAccountsResponse',
      480: 'BadRequestException',
      481: 'InternalServerErrorException',
    },
    detail: {
      tags: [],
      description: 'Lists the accounts configured as GuardDuty delegated administrators.',
      operationId: 'ListOrganizationAdminAccounts',
    },
  })
