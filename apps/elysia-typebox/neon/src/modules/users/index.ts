import { Elysia } from 'elysia'
import {
  BillingAccountSchema,
  BillingAccountStateSchema,
  BillingPaymentMethodSchema,
  BillingSubscriptionTypeSchema,
  ComputeUnitSchema,
  CurrentUserAuthAccountSchema,
  CurrentUserInfoResponseSchema,
  EmptyResponseSchema,
  ErrorCodeSchema,
  GeneralErrorSchema,
  IdentityProviderIdSchema,
  LimitsUnsatisfiedResponseSchema,
  OrganizationSchema,
  OrganizationsResponseSchema,
  PaymentSourceSchema,
  PaymentSourceBankCardSchema,
  ProjectsWithIntegrationResponseSchema,
  TransferProjectsToOrganizationRequestSchema,
} from '../../components/schemas'
import { UsersModel } from './model'

export const users = new Elysia()
  .model({
    BillingAccount: BillingAccountSchema,
    BillingAccountState: BillingAccountStateSchema,
    BillingPaymentMethod: BillingPaymentMethodSchema,
    BillingSubscriptionType: BillingSubscriptionTypeSchema,
    ComputeUnit: ComputeUnitSchema,
    CurrentUserAuthAccount: CurrentUserAuthAccountSchema,
    CurrentUserInfoResponse: CurrentUserInfoResponseSchema,
    EmptyResponse: EmptyResponseSchema,
    ErrorCode: ErrorCodeSchema,
    GeneralError: GeneralErrorSchema,
    IdentityProviderId: IdentityProviderIdSchema,
    LimitsUnsatisfiedResponse: LimitsUnsatisfiedResponseSchema,
    Organization: OrganizationSchema,
    OrganizationsResponse: OrganizationsResponseSchema,
    PaymentSource: PaymentSourceSchema,
    PaymentSourceBankCard: PaymentSourceBankCardSchema,
    ProjectsWithIntegrationResponse: ProjectsWithIntegrationResponseSchema,
    TransferProjectsToOrganizationRequest: TransferProjectsToOrganizationRequestSchema,
  })
  .get('/users/me', () => { throw new Error('Not implemented') }, {
    response: { 200: 'CurrentUserInfoResponse', default: 'GeneralError' },
    detail: {
      tags: ['Users'],
      summary: 'Get current user details',
      description: 'Retrieves information about the current Neon user account.\n',
      operationId: 'getCurrentUserInfo',
    },
  })
  .get('/users/me/organizations', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OrganizationsResponse', default: 'GeneralError' },
    detail: {
      tags: ['Users', 'Organizations'],
      summary: 'Get current user organizations list',
      description: "Retrieves information about the current Neon user's organizations\n",
      operationId: 'getCurrentUserOrganizations',
    },
  })
  .post('/users/me/projects/transfer', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'TransferProjectsToOrganizationRequest',
    response: {
      200: 'EmptyResponse',
      406: UsersModel.transferProjectsFromUserToOrgResponse406,
      422: 'ProjectsWithIntegrationResponse',
      default: 'GeneralError',
    },
    detail: {
      tags: ['Users'],
      summary: 'Transfer projects from your personal account to a specified destination account',
      description:
        'Transfers selected projects, identified by their IDs, from your personal account to a specified organization.\n',
      operationId: 'transferProjectsFromUserToOrg',
    },
  })
