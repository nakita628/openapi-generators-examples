import { Elysia } from 'elysia'
import {
  ActionNameSchema,
  ActionNotFoundExceptionSchema,
  ApprovalAlreadyCompletedExceptionSchema,
  ApprovalResultSchema,
  ApprovalStatusSchema,
  ApprovalSummarySchema,
  ApprovalTokenSchema,
  InvalidApprovalTokenExceptionSchema,
  PipelineNameSchema,
  PipelineNotFoundExceptionSchema,
  PutApprovalResultInputSchema,
  PutApprovalResultOutputSchema,
  StageNameSchema,
  StageNotFoundExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709PutapprovalresultModel } from './model'

export const xAmzTargetCodepipeline20150709Putapprovalresult = new Elysia()
  .model({
    ActionName: ActionNameSchema,
    ActionNotFoundException: ActionNotFoundExceptionSchema,
    ApprovalAlreadyCompletedException: ApprovalAlreadyCompletedExceptionSchema,
    ApprovalResult: ApprovalResultSchema,
    ApprovalStatus: ApprovalStatusSchema,
    ApprovalSummary: ApprovalSummarySchema,
    ApprovalToken: ApprovalTokenSchema,
    InvalidApprovalTokenException: InvalidApprovalTokenExceptionSchema,
    PipelineName: PipelineNameSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    PutApprovalResultInput: PutApprovalResultInputSchema,
    PutApprovalResultOutput: PutApprovalResultOutputSchema,
    StageName: StageNameSchema,
    StageNotFoundException: StageNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.PutApprovalResult', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709PutapprovalresultModel.PutApprovalResultHeaders,
    body: 'PutApprovalResultInput',
    response: {
      200: 'PutApprovalResultOutput',
      480: 'InvalidApprovalTokenException',
      481: 'ApprovalAlreadyCompletedException',
      482: 'PipelineNotFoundException',
      483: 'StageNotFoundException',
      484: 'ActionNotFoundException',
      485: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Provides the response to a manual approval request to CodePipeline. Valid responses include Approved and Rejected.',
      operationId: 'PutApprovalResult',
    },
  })
