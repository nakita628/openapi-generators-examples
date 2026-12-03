import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  LabelGroupArnSchema,
  LabelGroupNameSchema,
  LabelGroupSummariesSchema,
  LabelGroupSummarySchema,
  ListLabelGroupsRequestSchema,
  ListLabelGroupsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwslookoutequipmentfrontendserviceListlabelgroupsModel } from './model'

export const xAmzTargetAwslookoutequipmentfrontendserviceListlabelgroups = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    LabelGroupArn: LabelGroupArnSchema,
    LabelGroupName: LabelGroupNameSchema,
    LabelGroupSummaries: LabelGroupSummariesSchema,
    LabelGroupSummary: LabelGroupSummarySchema,
    ListLabelGroupsRequest: ListLabelGroupsRequestSchema,
    ListLabelGroupsResponse: ListLabelGroupsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSLookoutEquipmentFrontendService.ListLabelGroups',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetAwslookoutequipmentfrontendserviceListlabelgroupsModel.ListLabelGroupsQuery,
      headers:
        XAmzTargetAwslookoutequipmentfrontendserviceListlabelgroupsModel.ListLabelGroupsHeaders,
      body: 'ListLabelGroupsRequest',
      response: {
        200: 'ListLabelGroupsResponse',
        480: 'ValidationException',
        481: 'ThrottlingException',
        482: 'AccessDeniedException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description: ' Returns a list of the label groups. ',
        operationId: 'ListLabelGroups',
      },
    },
  )
