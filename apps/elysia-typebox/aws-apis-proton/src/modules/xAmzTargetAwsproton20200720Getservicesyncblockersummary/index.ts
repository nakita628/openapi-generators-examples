import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  BlockerStatusSchema,
  BlockerTypeSchema,
  GetServiceSyncBlockerSummaryInputSchema,
  GetServiceSyncBlockerSummaryOutputSchema,
  InternalServerExceptionSchema,
  LatestSyncBlockersSchema,
  ResourceNameSchema,
  ResourceNotFoundExceptionSchema,
  ServiceSyncBlockerSummarySchema,
  StringSchema,
  SyncBlockerSchema,
  SyncBlockerContextSchema,
  SyncBlockerContextsSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsproton20200720GetservicesyncblockersummaryModel } from './model'

export const xAmzTargetAwsproton20200720Getservicesyncblockersummary = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    BlockerStatus: BlockerStatusSchema,
    BlockerType: BlockerTypeSchema,
    GetServiceSyncBlockerSummaryInput: GetServiceSyncBlockerSummaryInputSchema,
    GetServiceSyncBlockerSummaryOutput: GetServiceSyncBlockerSummaryOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    LatestSyncBlockers: LatestSyncBlockersSchema,
    ResourceName: ResourceNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceSyncBlockerSummary: ServiceSyncBlockerSummarySchema,
    String: StringSchema,
    SyncBlocker: SyncBlockerSchema,
    SyncBlockerContext: SyncBlockerContextSchema,
    SyncBlockerContexts: SyncBlockerContextsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AwsProton20200720.GetServiceSyncBlockerSummary',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsproton20200720GetservicesyncblockersummaryModel.GetServiceSyncBlockerSummaryHeaders,
      body: 'GetServiceSyncBlockerSummaryInput',
      response: {
        200: 'GetServiceSyncBlockerSummaryOutput',
        480: 'ValidationException',
        481: 'AccessDeniedException',
        482: 'ThrottlingException',
        483: 'ResourceNotFoundException',
        484: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: 'Get detailed data for the service sync blocker summary.',
        operationId: 'GetServiceSyncBlockerSummary',
      },
    },
  )
