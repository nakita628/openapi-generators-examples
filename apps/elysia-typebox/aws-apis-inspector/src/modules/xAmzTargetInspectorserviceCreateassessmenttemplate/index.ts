import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AssessmentRunDurationSchema,
  AssessmentTemplateNameSchema,
  AssessmentTemplateRulesPackageArnListSchema,
  AttributeSchema,
  AttributeKeySchema,
  AttributeValueSchema,
  CreateAssessmentTemplateRequestSchema,
  CreateAssessmentTemplateResponseSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
  NoSuchEntityExceptionSchema,
  ServiceTemporarilyUnavailableExceptionSchema,
  UserAttributeListSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceCreateassessmenttemplateModel } from './model'

export const xAmzTargetInspectorserviceCreateassessmenttemplate = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AssessmentRunDuration: AssessmentRunDurationSchema,
    AssessmentTemplateName: AssessmentTemplateNameSchema,
    AssessmentTemplateRulesPackageArnList: AssessmentTemplateRulesPackageArnListSchema,
    Attribute: AttributeSchema,
    AttributeKey: AttributeKeySchema,
    AttributeValue: AttributeValueSchema,
    CreateAssessmentTemplateRequest: CreateAssessmentTemplateRequestSchema,
    CreateAssessmentTemplateResponse: CreateAssessmentTemplateResponseSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    ServiceTemporarilyUnavailableException: ServiceTemporarilyUnavailableExceptionSchema,
    UserAttributeList: UserAttributeListSchema,
  })
  .post('/#X-Amz-Target=InspectorService.CreateAssessmentTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetInspectorserviceCreateassessmenttemplateModel.CreateAssessmentTemplateHeaders,
    body: 'CreateAssessmentTemplateRequest',
    response: {
      200: 'CreateAssessmentTemplateResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'LimitExceededException',
      483: 'AccessDeniedException',
      484: 'NoSuchEntityException',
      485: 'ServiceTemporarilyUnavailableException',
    },
    detail: {
      tags: [],
      description:
        'Creates an assessment template for the assessment target that is specified by the ARN of the assessment target. If the <a href="https://docs.aws.amazon.com/inspector/latest/userguide/inspector_slr.html">service-linked role</a> isn’t already registered, this action also creates and registers a service-linked role to grant Amazon Inspector access to AWS Services needed to perform security assessments.',
      operationId: 'CreateAssessmentTemplate',
    },
  })
