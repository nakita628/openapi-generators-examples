import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetRulesRequestSchema,
  GetRulesResultSchema,
  InternalServerExceptionSchema,
  LanguageSchema,
  NonEmptyListOfStringsSchema,
  ResourceNotFoundExceptionSchema,
  RuleDetailSchema,
  RuleDetailListSchema,
  RulesMaxResultsSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescriptionSchema,
  FraudDetectorArnSchema,
  IdentifierSchema,
  RuleExpressionSchema,
  StringSchema,
  TimeSchema,
  WholeNumberVersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeGetrulesModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeGetrules = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetRulesRequest: GetRulesRequestSchema,
    GetRulesResult: GetRulesResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    Language: LanguageSchema,
    NonEmptyListOfStrings: NonEmptyListOfStringsSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    RuleDetail: RuleDetailSchema,
    RuleDetailList: RuleDetailListSchema,
    RulesMaxResults: RulesMaxResultsSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Description: DescriptionSchema,
    FraudDetectorArn: FraudDetectorArnSchema,
    Identifier: IdentifierSchema,
    RuleExpression: RuleExpressionSchema,
    String: StringSchema,
    Time: TimeSchema,
    WholeNumberVersionString: WholeNumberVersionStringSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.GetRules', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAwshawksnestservicefacadeGetrulesModel.GetRulesQuery,
    headers: XAmzTargetAwshawksnestservicefacadeGetrulesModel.GetRulesHeaders,
    body: 'GetRulesRequest',
    response: {
      200: 'GetRulesResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Get all rules for a detector (paginated) if <code>ruleId</code> and <code>ruleVersion</code> are not specified. Gets all rules for the detector and the <code>ruleId</code> if present (paginated). Gets a specific rule if both the <code>ruleId</code> and the <code>ruleVersion</code> are specified.</p> <p>This is a paginated API. Providing null maxResults results in retrieving maximum of 100 records per page. If you provide maxResults the value must be between 50 and 100. To get the next page result, a provide a pagination token from GetRulesResult as part of your request. Null pagination token fetches the records from the beginning.</p>',
      operationId: 'GetRules',
    },
  })
