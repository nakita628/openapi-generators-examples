import { Elysia } from 'elysia'
import {
  ArtifactNameSchema,
  ArtifactRevisionSchema,
  ArtifactRevisionListSchema,
  GetPipelineExecutionInputSchema,
  GetPipelineExecutionOutputSchema,
  PipelineExecutionSchema,
  PipelineExecutionIdSchema,
  PipelineExecutionNotFoundExceptionSchema,
  PipelineExecutionStatusSchema,
  PipelineExecutionStatusSummarySchema,
  PipelineNameSchema,
  PipelineNotFoundExceptionSchema,
  PipelineVersionSchema,
  RevisionSchema,
  RevisionChangeIdentifierSchema,
  RevisionSummarySchema,
  TimestampSchema,
  UrlSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709GetpipelineexecutionModel } from './model'

export const xAmzTargetCodepipeline20150709Getpipelineexecution = new Elysia()
  .model({
    ArtifactName: ArtifactNameSchema,
    ArtifactRevision: ArtifactRevisionSchema,
    ArtifactRevisionList: ArtifactRevisionListSchema,
    GetPipelineExecutionInput: GetPipelineExecutionInputSchema,
    GetPipelineExecutionOutput: GetPipelineExecutionOutputSchema,
    PipelineExecution: PipelineExecutionSchema,
    PipelineExecutionId: PipelineExecutionIdSchema,
    PipelineExecutionNotFoundException: PipelineExecutionNotFoundExceptionSchema,
    PipelineExecutionStatus: PipelineExecutionStatusSchema,
    PipelineExecutionStatusSummary: PipelineExecutionStatusSummarySchema,
    PipelineName: PipelineNameSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    PipelineVersion: PipelineVersionSchema,
    Revision: RevisionSchema,
    RevisionChangeIdentifier: RevisionChangeIdentifierSchema,
    RevisionSummary: RevisionSummarySchema,
    Timestamp: TimestampSchema,
    Url: UrlSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.GetPipelineExecution', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709GetpipelineexecutionModel.GetPipelineExecutionHeaders,
    body: 'GetPipelineExecutionInput',
    response: {
      200: 'GetPipelineExecutionOutput',
      480: 'ValidationException',
      481: 'PipelineNotFoundException',
      482: 'PipelineExecutionNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about an execution of a pipeline, including details about artifacts, the pipeline execution ID, and the name, version, and status of the pipeline.',
      operationId: 'GetPipelineExecution',
    },
  })
