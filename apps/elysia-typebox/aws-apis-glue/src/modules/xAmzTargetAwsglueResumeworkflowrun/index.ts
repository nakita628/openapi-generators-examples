import { Elysia } from 'elysia'
import {
  ConcurrentRunsExceededExceptionSchema,
  EntityNotFoundExceptionSchema,
  IdStringSchema,
  IllegalWorkflowStateExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  NodeIdListSchema,
  OperationTimeoutExceptionSchema,
  ResumeWorkflowRunRequestSchema,
  ResumeWorkflowRunResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueResumeworkflowrunModel } from './model'

export const xAmzTargetAwsglueResumeworkflowrun = new Elysia()
  .model({
    ConcurrentRunsExceededException: ConcurrentRunsExceededExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    IdString: IdStringSchema,
    IllegalWorkflowStateException: IllegalWorkflowStateExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    NodeIdList: NodeIdListSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    ResumeWorkflowRunRequest: ResumeWorkflowRunRequestSchema,
    ResumeWorkflowRunResponse: ResumeWorkflowRunResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.ResumeWorkflowRun', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueResumeworkflowrunModel.ResumeWorkflowRunHeaders,
    body: 'ResumeWorkflowRunRequest',
    response: {
      200: 'ResumeWorkflowRunResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'ConcurrentRunsExceededException',
      485: 'IllegalWorkflowStateException',
    },
    detail: {
      tags: [],
      description:
        'Restarts selected nodes of a previous partially completed workflow run and resumes the workflow run. The selected nodes and all nodes that are downstream from the selected nodes are run.',
      operationId: 'ResumeWorkflowRun',
    },
  })
