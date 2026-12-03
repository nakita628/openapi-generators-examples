import { Elysia, t } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AnalyzerArnSchema,
  AnalyzerStatusSchema,
  AnalyzerSummarySchema,
  AnalyzersListSchema,
  ArchiveRuleSummarySchema,
  ArchiveRulesListSchema,
  BooleanSchema,
  ConflictExceptionSchema,
  CreateAnalyzerResponseSchema,
  CriterionSchema,
  FilterCriteriaMapSchema,
  GetAnalyzerResponseSchema,
  GetArchiveRuleResponseSchema,
  InlineArchiveRuleSchema,
  InternalServerExceptionSchema,
  ListAnalyzersResponseSchema,
  ListArchiveRulesResponseSchema,
  NameSchema,
  ReasonCodeSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  StatusReasonSchema,
  StringSchema,
  TagsMapSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  TokenSchema,
  TypeSchema,
  ValidationExceptionSchema,
  ValueListSchema,
} from '../../components/schemas'
import { AnalyzerModel } from './model'

export const analyzer = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AnalyzerArn: AnalyzerArnSchema,
    AnalyzerStatus: AnalyzerStatusSchema,
    AnalyzerSummary: AnalyzerSummarySchema,
    AnalyzersList: AnalyzersListSchema,
    ArchiveRuleSummary: ArchiveRuleSummarySchema,
    ArchiveRulesList: ArchiveRulesListSchema,
    Boolean: BooleanSchema,
    ConflictException: ConflictExceptionSchema,
    CreateAnalyzerResponse: CreateAnalyzerResponseSchema,
    Criterion: CriterionSchema,
    FilterCriteriaMap: FilterCriteriaMapSchema,
    GetAnalyzerResponse: GetAnalyzerResponseSchema,
    GetArchiveRuleResponse: GetArchiveRuleResponseSchema,
    InlineArchiveRule: InlineArchiveRuleSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAnalyzersResponse: ListAnalyzersResponseSchema,
    ListArchiveRulesResponse: ListArchiveRulesResponseSchema,
    Name: NameSchema,
    ReasonCode: ReasonCodeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    StatusReason: StatusReasonSchema,
    String: StringSchema,
    TagsMap: TagsMapSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    Type: TypeSchema,
    ValidationException: ValidationExceptionSchema,
    ValueList: ValueListSchema,
  })
  .get('/analyzer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: AnalyzerModel.ListAnalyzersQuery,
    headers: AnalyzerModel.ListAnalyzersHeaders,
    response: {
      200: 'ListAnalyzersResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list of analyzers.',
      operationId: 'ListAnalyzers',
    },
  })
  .put('/analyzer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: AnalyzerModel.CreateAnalyzerHeaders,
    body: AnalyzerModel.CreateAnalyzerBody,
    response: {
      200: 'CreateAnalyzerResponse',
      480: 'ConflictException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ServiceQuotaExceededException',
      484: 'ThrottlingException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Creates an analyzer for your account.',
      operationId: 'CreateAnalyzer',
    },
  })
  .get('/analyzer/:analyzerName/archive-rule', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AnalyzerModel.ListArchiveRulesParams,
    query: AnalyzerModel.ListArchiveRulesQuery,
    headers: AnalyzerModel.ListArchiveRulesHeaders,
    response: {
      200: 'ListArchiveRulesResponse',
      480: 'ValidationException',
      481: 'InternalServerException',
      482: 'ThrottlingException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Retrieves a list of archive rules created for the specified analyzer.',
      operationId: 'ListArchiveRules',
    },
  })
  .put('/analyzer/:analyzerName/archive-rule', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AnalyzerModel.CreateArchiveRuleParams,
    headers: AnalyzerModel.CreateArchiveRuleHeaders,
    body: AnalyzerModel.CreateArchiveRuleBody,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'ConflictException',
      482: 'ValidationException',
      483: 'InternalServerException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
      486: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an archive rule for the specified analyzer. Archive rules automatically archive new findings that meet the criteria you define when you create the rule.</p> <p>To learn about filter keys that you can use to create an archive rule, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-reference-filter-keys.html">IAM Access Analyzer filter keys</a> in the <b>IAM User Guide</b>.</p>',
      operationId: 'CreateArchiveRule',
    },
  })
  .get('/analyzer/:analyzerName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AnalyzerModel.GetAnalyzerParams,
    headers: AnalyzerModel.GetAnalyzerHeaders,
    response: {
      200: 'GetAnalyzerResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Retrieves information about the specified analyzer.',
      operationId: 'GetAnalyzer',
    },
  })
  .delete('/analyzer/:analyzerName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AnalyzerModel.DeleteAnalyzerParams,
    query: AnalyzerModel.DeleteAnalyzerQuery,
    headers: AnalyzerModel.DeleteAnalyzerHeaders,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified analyzer. When you delete an analyzer, IAM Access Analyzer is disabled for the account or organization in the current or specific Region. All findings that were generated by the analyzer are deleted. You cannot undo this action.',
      operationId: 'DeleteAnalyzer',
    },
  })
  .get('/analyzer/:analyzerName/archive-rule/:ruleName', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: AnalyzerModel.GetArchiveRuleParams,
    headers: AnalyzerModel.GetArchiveRuleHeaders,
    response: {
      200: 'GetArchiveRuleResponse',
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves information about an archive rule.</p> <p>To learn about filter keys that you can use to create an archive rule, see <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/access-analyzer-reference-filter-keys.html">IAM Access Analyzer filter keys</a> in the <b>IAM User Guide</b>.</p>',
      operationId: 'GetArchiveRule',
    },
  })
  .put('/analyzer/:analyzerName/archive-rule/:ruleName', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: AnalyzerModel.UpdateArchiveRuleParams,
    headers: AnalyzerModel.UpdateArchiveRuleHeaders,
    body: AnalyzerModel.UpdateArchiveRuleBody,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Updates the criteria and values for the specified archive rule.',
      operationId: 'UpdateArchiveRule',
    },
  })
  .delete('/analyzer/:analyzerName/archive-rule/:ruleName', ({ params, query, headers }) => { throw new Error('Not implemented') }, {
    params: AnalyzerModel.DeleteArchiveRuleParams,
    query: AnalyzerModel.DeleteArchiveRuleQuery,
    headers: AnalyzerModel.DeleteArchiveRuleHeaders,
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified archive rule.',
      operationId: 'DeleteArchiveRule',
    },
  })
