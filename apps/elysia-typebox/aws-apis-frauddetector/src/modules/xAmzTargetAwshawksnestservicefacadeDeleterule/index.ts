import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  DeleteRuleRequestSchema,
  DeleteRuleResultSchema,
  InternalServerExceptionSchema,
  RuleSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  IdentifierSchema,
  WholeNumberVersionStringSchema,
} from '../../components/schemas'
import { XAmzTargetAwshawksnestservicefacadeDeleteruleModel } from './model'

export const xAmzTargetAwshawksnestservicefacadeDeleterule = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    DeleteRuleRequest: DeleteRuleRequestSchema,
    DeleteRuleResult: DeleteRuleResultSchema,
    InternalServerException: InternalServerExceptionSchema,
    Rule: RuleSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
    Identifier: IdentifierSchema,
    WholeNumberVersionString: WholeNumberVersionStringSchema,
  })
  .post('/#X-Amz-Target=AWSHawksNestServiceFacade.DeleteRule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwshawksnestservicefacadeDeleteruleModel.DeleteRuleHeaders,
    body: 'DeleteRuleRequest',
    response: {
      200: 'DeleteRuleResult',
      480: 'ConflictException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ThrottlingException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the rule. You cannot delete a rule if it is used by an <code>ACTIVE</code> or <code>INACTIVE</code> detector version.</p> <p>When you delete a rule, Amazon Fraud Detector permanently deletes that rule and the data is no longer stored in Amazon Fraud Detector.</p>',
      operationId: 'DeleteRule',
    },
  })
