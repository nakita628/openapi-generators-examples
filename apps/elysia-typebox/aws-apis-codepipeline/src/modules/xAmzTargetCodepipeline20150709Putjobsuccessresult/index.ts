import { Elysia, t } from 'elysia'
import {
  ContinuationTokenSchema,
  CurrentRevisionSchema,
  ExecutionDetailsSchema,
  ExecutionIdSchema,
  ExecutionSummarySchema,
  InvalidJobStateExceptionSchema,
  JobIdSchema,
  JobNotFoundExceptionSchema,
  OutputVariablesMapSchema,
  OutputVariablesSizeExceededExceptionSchema,
  OutputVariablesValueSchema,
  PercentageSchema,
  PutJobSuccessResultInputSchema,
  RevisionSchema,
  RevisionChangeIdentifierSchema,
  RevisionSummarySchema,
  TimeSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709PutjobsuccessresultModel } from './model'

export const xAmzTargetCodepipeline20150709Putjobsuccessresult = new Elysia()
  .model({
    ContinuationToken: ContinuationTokenSchema,
    CurrentRevision: CurrentRevisionSchema,
    ExecutionDetails: ExecutionDetailsSchema,
    ExecutionId: ExecutionIdSchema,
    ExecutionSummary: ExecutionSummarySchema,
    InvalidJobStateException: InvalidJobStateExceptionSchema,
    JobId: JobIdSchema,
    JobNotFoundException: JobNotFoundExceptionSchema,
    OutputVariablesMap: OutputVariablesMapSchema,
    OutputVariablesSizeExceededException: OutputVariablesSizeExceededExceptionSchema,
    OutputVariablesValue: OutputVariablesValueSchema,
    Percentage: PercentageSchema,
    PutJobSuccessResultInput: PutJobSuccessResultInputSchema,
    Revision: RevisionSchema,
    RevisionChangeIdentifier: RevisionChangeIdentifierSchema,
    RevisionSummary: RevisionSummarySchema,
    Time: TimeSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.PutJobSuccessResult', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709PutjobsuccessresultModel.PutJobSuccessResultHeaders,
    body: 'PutJobSuccessResultInput',
    response: {
      200: t.Void(),
      480: 'ValidationException',
      481: 'JobNotFoundException',
      482: 'InvalidJobStateException',
      483: 'OutputVariablesSizeExceededException',
    },
    detail: {
      tags: [],
      description:
        'Represents the success of a job as returned to the pipeline by a job worker. Used for custom actions only.',
      operationId: 'PutJobSuccessResult',
    },
  })
