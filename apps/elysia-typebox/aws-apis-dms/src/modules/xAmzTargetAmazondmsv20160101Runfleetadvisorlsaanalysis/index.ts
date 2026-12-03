import { Elysia } from 'elysia'
import {
  InvalidResourceStateFaultSchema,
  ResourceNotFoundFaultSchema,
  RunFleetAdvisorLsaAnalysisResponseSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101RunfleetadvisorlsaanalysisModel } from './model'

export const xAmzTargetAmazondmsv20160101Runfleetadvisorlsaanalysis = new Elysia()
  .model({
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    RunFleetAdvisorLsaAnalysisResponse: RunFleetAdvisorLsaAnalysisResponseSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.RunFleetAdvisorLsaAnalysis', ({ headers }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazondmsv20160101RunfleetadvisorlsaanalysisModel.RunFleetAdvisorLsaAnalysisHeaders,
    response: {
      200: 'RunFleetAdvisorLsaAnalysisResponse',
      480: 'InvalidResourceStateFault',
      481: 'ResourceNotFoundFault',
    },
    detail: {
      tags: [],
      description:
        'Runs large-scale assessment (LSA) analysis on every Fleet Advisor collector in your account.',
      operationId: 'RunFleetAdvisorLsaAnalysis',
    },
  })
