import { Elysia } from 'elysia'
import {
  ArnSchema,
  AssessmentTargetSchema,
  AssessmentTargetListSchema,
  AssessmentTargetNameSchema,
  BatchDescribeArnListSchema,
  BoolSchema,
  DescribeAssessmentTargetsRequestSchema,
  DescribeAssessmentTargetsResponseSchema,
  FailedItemDetailsSchema,
  FailedItemErrorCodeSchema,
  FailedItemsSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceDescribeassessmenttargetsModel } from './model'

export const xAmzTargetInspectorserviceDescribeassessmenttargets = new Elysia()
  .model({
    Arn: ArnSchema,
    AssessmentTarget: AssessmentTargetSchema,
    AssessmentTargetList: AssessmentTargetListSchema,
    AssessmentTargetName: AssessmentTargetNameSchema,
    BatchDescribeArnList: BatchDescribeArnListSchema,
    Bool: BoolSchema,
    DescribeAssessmentTargetsRequest: DescribeAssessmentTargetsRequestSchema,
    DescribeAssessmentTargetsResponse: DescribeAssessmentTargetsResponseSchema,
    FailedItemDetails: FailedItemDetailsSchema,
    FailedItemErrorCode: FailedItemErrorCodeSchema,
    FailedItems: FailedItemsSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=InspectorService.DescribeAssessmentTargets', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetInspectorserviceDescribeassessmenttargetsModel.DescribeAssessmentTargetsHeaders,
    body: 'DescribeAssessmentTargetsRequest',
    response: {
      200: 'DescribeAssessmentTargetsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        'Describes the assessment targets that are specified by the ARNs of the assessment targets.',
      operationId: 'DescribeAssessmentTargets',
    },
  })
