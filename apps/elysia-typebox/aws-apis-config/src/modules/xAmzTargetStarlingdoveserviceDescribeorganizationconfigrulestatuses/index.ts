import { Elysia } from 'elysia'
import {
  CosmosPageLimitSchema,
  DateSchema,
  DescribeOrganizationConfigRuleStatusesRequestSchema,
  DescribeOrganizationConfigRuleStatusesResponseSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  NoSuchOrganizationConfigRuleExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  OrganizationConfigRuleNameSchema,
  OrganizationConfigRuleNamesSchema,
  OrganizationConfigRuleStatusSchema,
  OrganizationConfigRuleStatusesSchema,
  OrganizationRuleStatusSchema,
  StringSchema,
  StringWithCharLimit64Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeorganizationconfigrulestatusesModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeorganizationconfigrulestatuses = new Elysia()
  .model({
    CosmosPageLimit: CosmosPageLimitSchema,
    Date: DateSchema,
    DescribeOrganizationConfigRuleStatusesRequest:
      DescribeOrganizationConfigRuleStatusesRequestSchema,
    DescribeOrganizationConfigRuleStatusesResponse:
      DescribeOrganizationConfigRuleStatusesResponseSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    NoSuchOrganizationConfigRuleException: NoSuchOrganizationConfigRuleExceptionSchema,
    OrganizationAccessDeniedException: OrganizationAccessDeniedExceptionSchema,
    OrganizationConfigRuleName: OrganizationConfigRuleNameSchema,
    OrganizationConfigRuleNames: OrganizationConfigRuleNamesSchema,
    OrganizationConfigRuleStatus: OrganizationConfigRuleStatusSchema,
    OrganizationConfigRuleStatuses: OrganizationConfigRuleStatusesSchema,
    OrganizationRuleStatus: OrganizationRuleStatusSchema,
    String: StringSchema,
    StringWithCharLimit64: StringWithCharLimit64Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeOrganizationConfigRuleStatuses',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescribeorganizationconfigrulestatusesModel.DescribeOrganizationConfigRuleStatusesQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescribeorganizationconfigrulestatusesModel.DescribeOrganizationConfigRuleStatusesHeaders,
      body: 'DescribeOrganizationConfigRuleStatusesRequest',
      response: {
        200: 'DescribeOrganizationConfigRuleStatusesResponse',
        480: 'NoSuchOrganizationConfigRuleException',
        481: 'InvalidLimitException',
        482: 'InvalidNextTokenException',
        483: 'OrganizationAccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          '<p>Provides organization Config rule deployment status for an organization.</p> <note> <p>The status is not considered successful until organization Config rule is successfully deployed in all the member accounts with an exception of excluded accounts.</p> <p>When you specify the limit and the next token, you receive a paginated response. Limit and next token are not applicable if you specify organization Config rule names. It is only applicable, when you request all the organization Config rules.</p> </note>',
        operationId: 'DescribeOrganizationConfigRuleStatuses',
      },
    },
  )
