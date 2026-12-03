import { Elysia } from 'elysia'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  JobIdSchema,
  ResourceNotFoundExceptionSchema,
  StopEntitiesDetectionV2JobRequestSchema,
  StopEntitiesDetectionV2JobResponseSchema,
} from '../../components/schemas'
import { XAmzTargetComprehendmedical20181030Stopentitiesdetectionv2jobModel } from './model'

export const xAmzTargetComprehendmedical20181030Stopentitiesdetectionv2job = new Elysia()
  .model({
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    JobId: JobIdSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StopEntitiesDetectionV2JobRequest: StopEntitiesDetectionV2JobRequestSchema,
    StopEntitiesDetectionV2JobResponse: StopEntitiesDetectionV2JobResponseSchema,
  })
  .post(
    '/#X-Amz-Target=ComprehendMedical_20181030.StopEntitiesDetectionV2Job',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetComprehendmedical20181030Stopentitiesdetectionv2jobModel.StopEntitiesDetectionV2JobHeaders,
      body: 'StopEntitiesDetectionV2JobRequest',
      response: {
        200: 'StopEntitiesDetectionV2JobResponse',
        480: 'InvalidRequestException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Stops a medical entities detection job in progress.',
        operationId: 'StopEntitiesDetectionV2Job',
      },
    },
  )
