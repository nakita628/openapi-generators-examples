import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  EquipmentSchema,
  FaultCodeSchema,
  InternalServerExceptionSchema,
  LabelGroupArnSchema,
  LabelGroupNameSchema,
  LabelIdSchema,
  LabelRatingSchema,
  LabelSummariesSchema,
  LabelSummarySchema,
  ListLabelsRequestSchema,
  ListLabelsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceListlabelsModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceListlabels = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Equipment: EquipmentSchema,
    FaultCode: FaultCodeSchema,
    InternalServerException: InternalServerExceptionSchema,
    LabelGroupArn: LabelGroupArnSchema,
    LabelGroupName: LabelGroupNameSchema,
    LabelId: LabelIdSchema,
    LabelRating: LabelRatingSchema,
    LabelSummaries: LabelSummariesSchema,
    LabelSummary: LabelSummarySchema,
    ListLabelsRequest: ListLabelsRequestSchema,
    ListLabelsResponse: ListLabelsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabels',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwslookoutequipmentfrontendserviceListlabelsModel.ListLabelsQuery,
      headers: XAmzTargetAwslookoutequipmentfrontendserviceListlabelsModel.ListLabelsHeaders,
      body: 'ListLabelsRequest',
      response: {
        200: 'ListLabelsResponse',
        480: 'ValidationException',
        481: 'ThrottlingException',
        482: 'AccessDeniedException',
        483: 'InternalServerException',
      },
      detail: { tags: [], description: ' Provides a list of labels. ', operationId: 'ListLabels' },
    },
  )
