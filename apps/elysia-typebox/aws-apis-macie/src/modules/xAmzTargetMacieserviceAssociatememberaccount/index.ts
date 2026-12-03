import { Elysia, t } from 'elysia'
import {
  AWSAccountIdSchema,
  AssociateMemberAccountRequestSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  LimitExceededExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetMacieserviceAssociatememberaccountModel } from './model'

export const xAmzTargetMacieserviceAssociatememberaccount = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    AssociateMemberAccountRequest: AssociateMemberAccountRequestSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
  })
  .post('/#X-Amz-Target=MacieService.AssociateMemberAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMacieserviceAssociatememberaccountModel.AssociateMemberAccountHeaders,
    body: 'AssociateMemberAccountRequest',
    response: {
      200: t.Void(),
      480: 'InvalidInputException',
      481: 'LimitExceededException',
      482: 'InternalException',
    },
    detail: {
      tags: [],
      description:
        '(Discontinued) Associates a specified Amazon Web Services account with Amazon Macie Classic as a member account.',
      operationId: 'AssociateMemberAccount',
    },
  })
