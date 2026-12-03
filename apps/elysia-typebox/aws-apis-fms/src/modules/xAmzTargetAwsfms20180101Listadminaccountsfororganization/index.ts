import { Elysia } from 'elysia'
import {
  AWSAccountIdSchema,
  AdminAccountSummarySchema,
  AdminAccountSummaryListSchema,
  BooleanSchema,
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  ListAdminAccountsForOrganizationRequestSchema,
  ListAdminAccountsForOrganizationResponseSchema,
  OrganizationStatusSchema,
  PaginationMaxResultsSchema,
  PaginationTokenSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101ListadminaccountsfororganizationModel } from './model'

export const xAmzTargetAwsfms20180101Listadminaccountsfororganization = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    AdminAccountSummary: AdminAccountSummarySchema,
    AdminAccountSummaryList: AdminAccountSummaryListSchema,
    Boolean: BooleanSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ListAdminAccountsForOrganizationRequest: ListAdminAccountsForOrganizationRequestSchema,
    ListAdminAccountsForOrganizationResponse: ListAdminAccountsForOrganizationResponseSchema,
    OrganizationStatus: OrganizationStatusSchema,
    PaginationMaxResults: PaginationMaxResultsSchema,
    PaginationToken: PaginationTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAwsfms20180101ListadminaccountsfororganizationModel.ListAdminAccountsForOrganizationQuery,
      headers:
        XAmzTargetAwsfms20180101ListadminaccountsfororganizationModel.ListAdminAccountsForOrganizationHeaders,
      body: 'ListAdminAccountsForOrganizationRequest',
      response: {
        200: 'ListAdminAccountsForOrganizationResponse',
        480: 'InvalidOperationException',
        481: 'ResourceNotFoundException',
        482: 'InternalErrorException',
      },
      detail: {
        tags: [],
        description:
          "<p>Returns a <code>AdminAccounts</code> object that lists the Firewall Manager administrators within the organization that are onboarded to Firewall Manager by <a>AssociateAdminAccount</a>.</p> <p>This operation can be called only from the organization's management account.</p>",
        operationId: 'ListAdminAccountsForOrganization',
      },
    },
  )
