import { Elysia } from 'elysia'
import {
  BooleanSchema,
  ComplianceContributorCountSchema,
  ComplianceSummariesByResourceTypeSchema,
  ComplianceSummarySchema,
  ComplianceSummaryByResourceTypeSchema,
  DateSchema,
  GetComplianceSummaryByResourceTypeRequestSchema,
  GetComplianceSummaryByResourceTypeResponseSchema,
  IntegerSchema,
  InvalidParameterValueExceptionSchema,
  ResourceTypesSchema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetcompliancesummarybyresourcetypeModel } from './model'

export const xAmzTargetStarlingdoveserviceGetcompliancesummarybyresourcetype = new Elysia()
  .model({
    Boolean: BooleanSchema,
    ComplianceContributorCount: ComplianceContributorCountSchema,
    ComplianceSummariesByResourceType: ComplianceSummariesByResourceTypeSchema,
    ComplianceSummary: ComplianceSummarySchema,
    ComplianceSummaryByResourceType: ComplianceSummaryByResourceTypeSchema,
    Date: DateSchema,
    GetComplianceSummaryByResourceTypeRequest: GetComplianceSummaryByResourceTypeRequestSchema,
    GetComplianceSummaryByResourceTypeResponse: GetComplianceSummaryByResourceTypeResponseSchema,
    Integer: IntegerSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    ResourceTypes: ResourceTypesSchema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.GetComplianceSummaryByResourceType',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStarlingdoveserviceGetcompliancesummarybyresourcetypeModel.GetComplianceSummaryByResourceTypeHeaders,
      body: 'GetComplianceSummaryByResourceTypeRequest',
      response: {
        200: 'GetComplianceSummaryByResourceTypeResponse',
        480: 'InvalidParameterValueException',
      },
      detail: {
        tags: [],
        description:
          'Returns the number of resources that are compliant and the number that are noncompliant. You can specify one or more resource types to get these numbers for each resource type. The maximum number returned is 100.',
        operationId: 'GetComplianceSummaryByResourceType',
      },
    },
  )
