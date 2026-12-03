import { Elysia } from 'elysia'
import {
  AccessDeniedFaultSchema,
  CreateFleetAdvisorCollectorRequestSchema,
  CreateFleetAdvisorCollectorResponseSchema,
  InvalidResourceStateFaultSchema,
  ResourceQuotaExceededFaultSchema,
  S3AccessDeniedFaultSchema,
  S3ResourceNotFoundFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101CreatefleetadvisorcollectorModel } from './model'

export const xAmzTargetAmazondmsv20160101Createfleetadvisorcollector = new Elysia()
  .model({
    AccessDeniedFault: AccessDeniedFaultSchema,
    CreateFleetAdvisorCollectorRequest: CreateFleetAdvisorCollectorRequestSchema,
    CreateFleetAdvisorCollectorResponse: CreateFleetAdvisorCollectorResponseSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    ResourceQuotaExceededFault: ResourceQuotaExceededFaultSchema,
    S3AccessDeniedFault: S3AccessDeniedFaultSchema,
    S3ResourceNotFoundFault: S3ResourceNotFoundFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.CreateFleetAdvisorCollector',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazondmsv20160101CreatefleetadvisorcollectorModel.CreateFleetAdvisorCollectorHeaders,
      body: 'CreateFleetAdvisorCollectorRequest',
      response: {
        200: 'CreateFleetAdvisorCollectorResponse',
        480: 'InvalidResourceStateFault',
        481: 'AccessDeniedFault',
        482: 'S3AccessDeniedFault',
        483: 'S3ResourceNotFoundFault',
        484: 'ResourceQuotaExceededFault',
      },
      detail: {
        tags: [],
        description: 'Creates a Fleet Advisor collector using the specified parameters.',
        operationId: 'CreateFleetAdvisorCollector',
      },
    },
  )
