import { Elysia } from 'elysia'
import {
  ArnSchema,
  ArnCountSchema,
  AssessmentRunDurationSchema,
  AssessmentTemplateSchema,
  AssessmentTemplateListSchema,
  AssessmentTemplateNameSchema,
  AssessmentTemplateRulesPackageArnListSchema,
  AttributeSchema,
  AttributeKeySchema,
  AttributeValueSchema,
  BatchDescribeArnListSchema,
  BoolSchema,
  DescribeAssessmentTemplatesRequestSchema,
  DescribeAssessmentTemplatesResponseSchema,
  FailedItemDetailsSchema,
  FailedItemErrorCodeSchema,
  FailedItemsSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  TimestampSchema,
  UserAttributeListSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceDescribeassessmenttemplatesModel } from './model'

export const xAmzTargetInspectorserviceDescribeassessmenttemplates = new Elysia()
  .model({
    Arn: ArnSchema,
    ArnCount: ArnCountSchema,
    AssessmentRunDuration: AssessmentRunDurationSchema,
    AssessmentTemplate: AssessmentTemplateSchema,
    AssessmentTemplateList: AssessmentTemplateListSchema,
    AssessmentTemplateName: AssessmentTemplateNameSchema,
    AssessmentTemplateRulesPackageArnList: AssessmentTemplateRulesPackageArnListSchema,
    Attribute: AttributeSchema,
    AttributeKey: AttributeKeySchema,
    AttributeValue: AttributeValueSchema,
    BatchDescribeArnList: BatchDescribeArnListSchema,
    Bool: BoolSchema,
    DescribeAssessmentTemplatesRequest: DescribeAssessmentTemplatesRequestSchema,
    DescribeAssessmentTemplatesResponse: DescribeAssessmentTemplatesResponseSchema,
    FailedItemDetails: FailedItemDetailsSchema,
    FailedItemErrorCode: FailedItemErrorCodeSchema,
    FailedItems: FailedItemsSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    Timestamp: TimestampSchema,
    UserAttributeList: UserAttributeListSchema,
  })
  .post('/#X-Amz-Target=InspectorService.DescribeAssessmentTemplates', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetInspectorserviceDescribeassessmenttemplatesModel.DescribeAssessmentTemplatesHeaders,
    body: 'DescribeAssessmentTemplatesRequest',
    response: {
      200: 'DescribeAssessmentTemplatesResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description:
        'Describes the assessment templates that are specified by the ARNs of the assessment templates.',
      operationId: 'DescribeAssessmentTemplates',
    },
  })
