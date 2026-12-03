import { Elysia, t } from 'elysia'
import {
  AWSAccountIdSchema,
  DisassociateMemberAccountRequestSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetMacieserviceDisassociatememberaccountModel } from './model'

export const xAmzTargetMacieserviceDisassociatememberaccount = new Elysia()
  .model({
    AWSAccountId: AWSAccountIdSchema,
    DisassociateMemberAccountRequest: DisassociateMemberAccountRequestSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
  })
  .post('/#X-Amz-Target=MacieService.DisassociateMemberAccount', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMacieserviceDisassociatememberaccountModel.DisassociateMemberAccountHeaders,
    body: 'DisassociateMemberAccountRequest',
    response: { 200: t.Void(), 480: 'InvalidInputException', 481: 'InternalException' },
    detail: {
      tags: [],
      description: '(Discontinued) Removes the specified member account from Amazon Macie Classic.',
      operationId: 'DisassociateMemberAccount',
    },
  })
