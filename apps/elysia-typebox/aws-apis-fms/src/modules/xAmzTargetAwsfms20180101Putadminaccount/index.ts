import { Elysia, t } from 'elysia'
import {
  AWSAccountIdSchema,
  AWSRegionSchema,
  AWSRegionListSchema,
  AccountIdListSchema,
  AccountScopeSchema,
  AdminScopeSchema,
  BooleanSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  LimitExceededExceptionSchema,
  OrganizationalUnitIdSchema,
  OrganizationalUnitIdListSchema,
  OrganizationalUnitScopeSchema,
  PolicyTypeScopeSchema,
  PutAdminAccountRequestSchema,
  RegionScopeSchema,
  SecurityServiceTypeSchema,
  SecurityServiceTypeListSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101PutadminaccountModel } from './model'

export const xAmzTargetAwsfms20180101Putadminaccount = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    AWSRegion: AWSRegionSchema,
    AWSRegionList: AWSRegionListSchema,
    AccountIdList: AccountIdListSchema,
    AccountScope: AccountScopeSchema,
    AdminScope: AdminScopeSchema,
    Boolean: BooleanSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    OrganizationalUnitId: OrganizationalUnitIdSchema,
    OrganizationalUnitIdList: OrganizationalUnitIdListSchema,
    OrganizationalUnitScope: OrganizationalUnitScopeSchema,
    PolicyTypeScope: PolicyTypeScopeSchema,
    PutAdminAccountRequest: PutAdminAccountRequestSchema,
    RegionScope: RegionScopeSchema,
    SecurityServiceType: SecurityServiceTypeSchema,
    SecurityServiceTypeList: SecurityServiceTypeListSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.PutAdminAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101PutadminaccountModel.PutAdminAccountHeaders,
    body: 'PutAdminAccountRequest',
    response: {
      200: t.Void(),
      480: 'InvalidOperationException',
      481: 'InvalidInputException',
      482: 'InternalErrorException',
      483: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        'Creates or updates an Firewall Manager administrator account. The account must be a member of the organization that was onboarded to Firewall Manager by <a>AssociateAdminAccount</a>. Only the organization\'s management account can create an Firewall Manager administrator account. When you create an Firewall Manager administrator account, the service checks to see if the account is already a delegated administrator within Organizations. If the account isn\'t a delegated administrator, Firewall Manager calls Organizations to delegate the account within Organizations. For more information about administrator accounts within Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts.html">Managing the Amazon Web Services Accounts in Your Organization</a>.',
      operationId: 'PutAdminAccount',
    },
  })
