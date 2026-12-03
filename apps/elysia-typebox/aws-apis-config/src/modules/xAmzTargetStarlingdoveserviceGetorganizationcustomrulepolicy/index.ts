import { Elysia } from 'elysia'
import {
  GetOrganizationCustomRulePolicyRequestSchema,
  GetOrganizationCustomRulePolicyResponseSchema,
  NoSuchOrganizationConfigRuleExceptionSchema,
  OrganizationAccessDeniedExceptionSchema,
  OrganizationConfigRuleNameSchema,
  PolicyTextSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetorganizationcustomrulepolicyModel } from './model'

export const xAmzTargetStarlingdoveserviceGetorganizationcustomrulepolicy = new Elysia()
  .model({
    GetOrganizationCustomRulePolicyRequest: GetOrganizationCustomRulePolicyRequestSchema,
    GetOrganizationCustomRulePolicyResponse: GetOrganizationCustomRulePolicyResponseSchema,
    NoSuchOrganizationConfigRuleException: NoSuchOrganizationConfigRuleExceptionSchema,
    OrganizationAccessDeniedException: OrganizationAccessDeniedExceptionSchema,
    OrganizationConfigRuleName: OrganizationConfigRuleNameSchema,
    PolicyText: PolicyTextSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.GetOrganizationCustomRulePolicy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceGetorganizationcustomrulepolicyModel.GetOrganizationCustomRulePolicyHeaders,
      body: 'GetOrganizationCustomRulePolicyRequest',
      response: {
        200: 'GetOrganizationCustomRulePolicyResponse',
        480: 'NoSuchOrganizationConfigRuleException',
        481: 'OrganizationAccessDeniedException',
      },
      detail: {
        tags: [],
        description:
          'Returns the policy definition containing the logic for your organization Config Custom Policy rule.',
        operationId: 'GetOrganizationCustomRulePolicy',
      },
    },
  )
