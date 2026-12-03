import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ComplianceContributorCountSchema,
  ComplianceSummarySchema,
  DateSchema,
  GetComplianceSummaryByConfigRuleResponseSchema,
  IntegerSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetcompliancesummarybyconfigruleModel } from './model'

export const xAmzTargetStarlingdoveserviceGetcompliancesummarybyconfigrule = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ComplianceContributorCount: ComplianceContributorCountSchema,
    ComplianceSummary: ComplianceSummarySchema,
    Date: DateSchema,
    GetComplianceSummaryByConfigRuleResponse: GetComplianceSummaryByConfigRuleResponseSchema,
    Integer: IntegerSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByConfigRule',
    ({ headers }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceGetcompliancesummarybyconfigruleModel.GetComplianceSummaryByConfigRuleHeaders,
      response: { 200: 'GetComplianceSummaryByConfigRuleResponse' },
      detail: {
        tags: [],
        description:
          'Returns the number of Config rules that are compliant and noncompliant, up to a maximum of 25 for each.',
        operationId: 'GetComplianceSummaryByConfigRule',
      },
    },
  )
