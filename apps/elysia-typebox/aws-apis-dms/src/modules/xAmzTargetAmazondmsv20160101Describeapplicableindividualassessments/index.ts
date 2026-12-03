import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  DescribeApplicableIndividualAssessmentsMessageSchema,
  DescribeApplicableIndividualAssessmentsResponseSchema,
  IndividualAssessmentNameListSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  MigrationTypeValueSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribeapplicableindividualassessmentsModel } from './model'

export const xAmzTargetAmazondmsv20160101Describeapplicableindividualassessments = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    DescribeApplicableIndividualAssessmentsMessage:
      DescribeApplicableIndividualAssessmentsMessageSchema,
    DescribeApplicableIndividualAssessmentsResponse:
      DescribeApplicableIndividualAssessmentsResponseSchema,
    IndividualAssessmentNameList: IndividualAssessmentNameListSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    MigrationTypeValue: MigrationTypeValueSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeApplicableIndividualAssessments',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribeapplicableindividualassessmentsModel.DescribeApplicableIndividualAssessmentsQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribeapplicableindividualassessmentsModel.DescribeApplicableIndividualAssessmentsHeaders,
      body: 'DescribeApplicableIndividualAssessmentsMessage',
      response: {
        200: 'DescribeApplicableIndividualAssessmentsResponse',
        480: 'AccessDeniedFault',
        481: 'ResourceNotFoundFault',
        482: 'InvalidResourceStateFault',
      },
      detail: {
        tags: [],
        description:
          '<p>Provides a list of individual assessments that you can specify for a new premigration assessment run, given one or more parameters.</p> <p>If you specify an existing migration task, this operation provides the default individual assessments you can specify for that task. Otherwise, the specified parameters model elements of a possible migration task on which to base a premigration assessment run.</p> <p>To use these migration task modeling parameters, you must specify an existing replication instance, a source database engine, a target database engine, and a migration type. This combination of parameters potentially limits the default individual assessments available for an assessment run created for a corresponding migration task.</p> <p>If you specify no parameters, this operation provides a list of all possible individual assessments that you can specify for an assessment run. If you specify any one of the task modeling parameters, you must specify all of them or the operation cannot provide a list of individual assessments. The only parameter that you can specify alone is for an existing migration task. The specified task definition then determines the default list of individual assessments that you can specify in an assessment run for the task.</p>',
        operationId: 'DescribeApplicableIndividualAssessments',
      },
    },
  )
