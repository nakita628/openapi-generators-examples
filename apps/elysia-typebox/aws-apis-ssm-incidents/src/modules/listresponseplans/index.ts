import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  InternalServerExceptionSchema,
  ListResponsePlansOutputSchema,
  NextTokenSchema,
  ResponsePlanDisplayNameSchema,
  ResponsePlanNameSchema,
  ResponsePlanSummarySchema,
  ResponsePlanSummaryListSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListresponseplansModel } from './model'

export const listresponseplans = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListResponsePlansOutput: ListResponsePlansOutputSchema,
    NextToken: NextTokenSchema,
    ResponsePlanDisplayName: ResponsePlanDisplayNameSchema,
    ResponsePlanName: ResponsePlanNameSchema,
    ResponsePlanSummary: ResponsePlanSummarySchema,
    ResponsePlanSummaryList: ResponsePlanSummaryListSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/listResponsePlans', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListresponseplansModel.ListResponsePlansQuery,
    headers: ListresponseplansModel.ListResponsePlansHeaders,
    body: ListresponseplansModel.ListResponsePlansBody,
    response: {
      200: 'ListResponsePlansOutput',
      480: 'ThrottlingException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Lists all response plans in your account.',
      operationId: 'ListResponsePlans',
    },
  })
