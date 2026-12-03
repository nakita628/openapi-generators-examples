import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  InternalServerExceptionSchema,
  LanguageSchema,
  NonEmptyListOfStringsSchema,
  ResourceNotFoundExceptionSchema,
  RuleSchema,
  TagSchema,
  ThrottlingExceptionSchema,
  UpdateRuleVersionRequestSchema,
  UpdateRuleVersionResultSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  IdentifierSchema,
  RuleExpressionSchema,
  StringSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
  WholeNumberVersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeUpdateruleversionModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeUpdateruleversion = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    Language: LanguageSchema,
    NonEmptyListOfStrings: NonEmptyListOfStringsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Rule: RuleSchema,
    Tag: TagSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateRuleVersionRequest: UpdateRuleVersionRequestSchema,
    UpdateRuleVersionResult: UpdateRuleVersionResultSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    Identifier: IdentifierSchema,
    RuleExpression: RuleExpressionSchema,
    String: StringSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
    WholeNumberVersionString: WholeNumberVersionStringSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.UpdateRuleVersion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeUpdateruleversionModel.UpdateRuleVersionHeaders,
    body: 'UpdateRuleVersionRequest',
    response: {
      200: 'UpdateRuleVersionResult',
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
        'Updates a rule version resulting in a new rule version. Updates a rule version resulting in a new rule version (version 1, 2, 3 ...). ',
      operationId: 'UpdateRuleVersion',
    },
  })
