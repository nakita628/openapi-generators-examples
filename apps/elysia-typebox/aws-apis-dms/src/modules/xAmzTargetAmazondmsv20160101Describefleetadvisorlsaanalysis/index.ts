import { Elysia } from 'elysia'
import {
  DescribeFleetAdvisorLsaAnalysisRequestSchema,
  DescribeFleetAdvisorLsaAnalysisResponseSchema,
  FleetAdvisorLsaAnalysisResponseSchema,
  FleetAdvisorLsaAnalysisResponseListSchema,
  IntegerOptionalSchema,
  InvalidResourceStateFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescribefleetadvisorlsaanalysisModel } from './model'

export const xAmzTargetAmazondmsv20160101Describefleetadvisorlsaanalysis = new Elysia()
  .model({
    DescribeFleetAdvisorLsaAnalysisRequest: DescribeFleetAdvisorLsaAnalysisRequestSchema,
    DescribeFleetAdvisorLsaAnalysisResponse: DescribeFleetAdvisorLsaAnalysisResponseSchema,
    FleetAdvisorLsaAnalysisResponse: FleetAdvisorLsaAnalysisResponseSchema,
    FleetAdvisorLsaAnalysisResponseList: FleetAdvisorLsaAnalysisResponseListSchema,
    IntegerOptional: IntegerOptionalSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeFleetAdvisorLsaAnalysis',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAmazondmsv20160101DescribefleetadvisorlsaanalysisModel.DescribeFleetAdvisorLsaAnalysisQuery,
      headers:
        XAmzTargetAmazondmsv20160101DescribefleetadvisorlsaanalysisModel.DescribeFleetAdvisorLsaAnalysisHeaders,
      body: 'DescribeFleetAdvisorLsaAnalysisRequest',
      response: {
        200: 'DescribeFleetAdvisorLsaAnalysisResponse',
        480: 'InvalidResourceStateFault',
      },
      detail: {
        tags: [],
        description:
          'Provides descriptions of large-scale assessment (LSA) analyses produced by your Fleet Advisor collectors. ',
        operationId: 'DescribeFleetAdvisorLsaAnalysis',
      },
    },
  )
