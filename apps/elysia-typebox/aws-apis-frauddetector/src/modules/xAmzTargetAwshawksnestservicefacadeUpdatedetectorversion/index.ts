import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  ListOfModelVersionsSchema,
  ListOfStringsSchema,
  ModelTypeEnumSchema,
  ModelVersionSchema,
  ResourceNotFoundExceptionSchema,
  RuleSchema,
  RuleExecutionModeSchema,
  RuleListSchema,
  ThrottlingExceptionSchema,
  UpdateDetectorVersionRequestSchema,
  UpdateDetectorVersionResultSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  FloatVersionStringSchema,
  FraudDetectorArnSchema,
  IdentifierSchema,
  ModelIdentifierSchema,
  StringSchema,
  WholeNumberVersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeUpdatedetectorversionModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeUpdatedetectorversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListOfModelVersions: ListOfModelVersionsSchema,
    ListOfStrings: ListOfStringsSchema,
    ModelTypeEnum: ModelTypeEnumSchema,
    ModelVersion: ModelVersionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rule: RuleSchema,
    RuleExecutionMode: RuleExecutionModeSchema,
    RuleList: RuleListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateDetectorVersionRequest: UpdateDetectorVersionRequestSchema,
    UpdateDetectorVersionResult: UpdateDetectorVersionResultSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    FloatVersionString: FloatVersionStringSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    Identifier: IdentifierSchema,
    ModelIdentifier: ModelIdentifierSchema,
    String: StringSchema,
    WholeNumberVersionString: WholeNumberVersionStringSchema,
  })
  .post(
    '/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateDetectorVersion',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwshawksnestservicefacadeUpdatedetectorversionModel.UpdateDetectorVersionHeaders,
      body: 'UpdateDetectorVersionRequest',
      response: {
        200: 'UpdateDetectorVersionResult',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'InternalServerException',
        483: 'ThrottlingException',
        484: 'AccessDeniedException',
        485: 'ConflictException',
      },
      detail: {
        tags: [],
        description:
          ' Updates a detector version. The detector version attributes that you can update include models, external model endpoints, rules, rule execution mode, and description. You can only update a <code>DRAFT</code> detector version.',
        operationId: 'UpdateDetectorVersion',
      },
    },
  )
