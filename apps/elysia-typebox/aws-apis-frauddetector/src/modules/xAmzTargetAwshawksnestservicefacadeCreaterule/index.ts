import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CreateRuleRequestSchema,
  CreateRuleResultSchema,
  InternalServerExceptionSchema,
  LanguageSchema,
  NonEmptyListOfStringsSchema,
  RuleSchema,
  TagSchema,
  ThrottlingExceptionSchema,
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
import { XAmzTargetAwshawksnestservicefacadeCreateruleModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeCreaterule = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CreateRuleRequest: CreateRuleRequestSchema,
    CreateRuleResult: CreateRuleResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    Language: LanguageSchema,
    NonEmptyListOfStrings: NonEmptyListOfStringsSchema,
    Rule: RuleSchema,
    Tag: TagSchema,
    ThrottlingException: ThrottlingExceptionSchema,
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
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.CreateRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeCreateruleModel.CreateRuleHeaders,
    body: 'CreateRuleRequest',
    response: {
      200: 'CreateRuleResult',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Creates a rule for use with the specified detector. ',
      operationId: 'CreateRule',
    },
  })
