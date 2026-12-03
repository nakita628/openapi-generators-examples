import { Elysia } from 'elysia'
import {
  ConfigRuleNameSchema,
  ConformancePackComplianceFiltersSchema,
  ConformancePackComplianceTypeSchema,
  ConformancePackConfigRuleNamesSchema,
  ConformancePackNameSchema,
  ConformancePackRuleComplianceSchema,
  ConformancePackRuleComplianceListSchema,
  ControlsListSchema,
  DescribeConformancePackComplianceLimitSchema,
  DescribeConformancePackComplianceRequestSchema,
  DescribeConformancePackComplianceResponseSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  NextTokenSchema,
  NoSuchConfigRuleInConformancePackExceptionSchema,
  NoSuchConformancePackExceptionSchema,
  StringWithCharLimit128Schema,
  StringWithCharLimit64Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeconformancepackcomplianceModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeconformancepackcompliance = new Elysia()
  .model({
    ConfigRuleName: ConfigRuleNameSchema,
    ConformancePackComplianceFilters: ConformancePackComplianceFiltersSchema,
    ConformancePackComplianceType: ConformancePackComplianceTypeSchema,
    ConformancePackConfigRuleNames: ConformancePackConfigRuleNamesSchema,
    ConformancePackName: ConformancePackNameSchema,
    ConformancePackRuleCompliance: ConformancePackRuleComplianceSchema,
    ConformancePackRuleComplianceList: ConformancePackRuleComplianceListSchema,
    ControlsList: ControlsListSchema,
    DescribeConformancePackComplianceLimit: DescribeConformancePackComplianceLimitSchema,
    DescribeConformancePackComplianceRequest: DescribeConformancePackComplianceRequestSchema,
    DescribeConformancePackComplianceResponse: DescribeConformancePackComplianceResponseSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    NextToken: NextTokenSchema,
    NoSuchConfigRuleInConformancePackException: NoSuchConfigRuleInConformancePackExceptionSchema,
    NoSuchConformancePackException: NoSuchConformancePackExceptionSchema,
    StringWithCharLimit128: StringWithCharLimit128Schema,
    StringWithCharLimit64: StringWithCharLimit64Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConformancePackCompliance',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescribeconformancepackcomplianceModel.DescribeConformancePackComplianceQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescribeconformancepackcomplianceModel.DescribeConformancePackComplianceHeaders,
      body: 'DescribeConformancePackComplianceRequest',
      response: {
        200: 'DescribeConformancePackComplianceResponse',
        480: 'InvalidLimitException',
        481: 'InvalidNextTokenException',
        482: 'InvalidParameterValueException',
        483: 'NoSuchConfigRuleInConformancePackException',
        484: 'NoSuchConformancePackException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns compliance details for each rule in that conformance pack.</p> <note> <p>You must provide exact rule names.</p> </note>',
        operationId: 'DescribeConformancePackCompliance',
      },
    },
  )
