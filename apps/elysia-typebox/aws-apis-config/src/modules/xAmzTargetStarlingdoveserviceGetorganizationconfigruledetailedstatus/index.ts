import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  CosmosPageLimitSchema,
  DateSchema,
  GetOrganizationConfigRuleDetailedStatusRequestSchema,
  GetOrganizationConfigRuleDetailedStatusResponseSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  MemberAccountRuleStatusSchema,
  MemberAccountStatusSchema,
  NoSuchOrganizationConfigRuleExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  OrganizationConfigRuleDetailedStatusSchema,
  OrganizationConfigRuleNameSchema,
  StatusDetailFiltersSchema,
  StringSchema,
  StringWithCharLimit64Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetorganizationconfigruledetailedstatusModel } from './model'

export const xAmzTargetStarlingdoveserviceGetorganizationconfigruledetailedstatus = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    CosmosPageLimit: CosmosPageLimitSchema,
    Date: DateSchema,
    GetOrganizationConfigRuleDetailedStatusRequest:
      GetOrganizationConfigRuleDetailedStatusRequestSchema,
    GetOrganizationConfigRuleDetailedStatusResponse:
      GetOrganizationConfigRuleDetailedStatusResponseSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    MemberAccountRuleStatus: MemberAccountRuleStatusSchema,
    MemberAccountStatus: MemberAccountStatusSchema,
    NoSuchOrganizationConfigRuleException: NoSuchOrganizationConfigRuleExceptionSchema,
    OrganizationAccessDeniedException: OrganizationAccessDeniedExceptionSchema,
    OrganizationConfigRuleDetailedStatus: OrganizationConfigRuleDetailedStatusSchema,
    OrganizationConfigRuleName: OrganizationConfigRuleNameSchema,
    StatusDetailFilters: StatusDetailFiltersSchema,
    String: StringSchema,
    StringWithCharLimit64: StringWithCharLimit64Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.GetOrganizationConfigRuleDetailedStatus',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceGetorganizationconfigruledetailedstatusModel.GetOrganizationConfigRuleDetailedStatusQuery,
      headers:
        XAmzTargetStarlingdoveserviceGetorganizationconfigruledetailedstatusModel.GetOrganizationConfigRuleDetailedStatusHeaders,
      body: 'GetOrganizationConfigRuleDetailedStatusRequest',
      response: {
        200: 'GetOrganizationConfigRuleDetailedStatusResponse',
        480: 'NoSuchOrganizationConfigRuleException',
        481: 'InvalidLimitException',
        482: 'InvalidNextTokenException',
        483: 'OrganizationAccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Returns detailed status for each member account within an organization for a given organization Config rule.',
        operationId: 'GetOrganizationConfigRuleDetailedStatus',
      },
    },
  )
