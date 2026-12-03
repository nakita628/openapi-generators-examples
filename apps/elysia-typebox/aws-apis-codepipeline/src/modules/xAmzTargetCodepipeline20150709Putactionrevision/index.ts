import { Elysia } from 'elysia'
import {
  ActionNameSchema,
  ActionNotFoundExceptionSchema,
  ActionRevisionSchema,
  BooleanSchema,
  PipelineExecutionIdSchema,
  PipelineNameSchema,
  PipelineNotFoundExceptionSchema,
  PutActionRevisionInputSchema,
  PutActionRevisionOutputSchema,
  RevisionSchema,
  RevisionChangeIdentifierSchema,
  StageNameSchema,
  StageNotFoundExceptionSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodepipeline20150709PutactionrevisionModel } from './model'

export const xAmzTargetCodepipeline20150709Putactionrevision = new Elysia()
  .model({
    ActionName: ActionNameSchema,
    ActionNotFoundException: ActionNotFoundExceptionSchema,
    ActionRevision: ActionRevisionSchema,
    Boolean: BooleanSchema,
    PipelineExecutionId: PipelineExecutionIdSchema,
    PipelineName: PipelineNameSchema,
    PipelineNotFoundException: PipelineNotFoundExceptionSchema,
    PutActionRevisionInput: PutActionRevisionInputSchema,
    PutActionRevisionOutput: PutActionRevisionOutputSchema,
    Revision: RevisionSchema,
    RevisionChangeIdentifier: RevisionChangeIdentifierSchema,
    StageName: StageNameSchema,
    StageNotFoundException: StageNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=CodePipeline_20150709.PutActionRevision', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodepipeline20150709PutactionrevisionModel.PutActionRevisionHeaders,
    body: 'PutActionRevisionInput',
    response: {
      200: 'PutActionRevisionOutput',
      480: 'PipelineNotFoundException',
      481: 'StageNotFoundException',
      482: 'ActionNotFoundException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Provides information to CodePipeline about new revisions to a source.',
      operationId: 'PutActionRevision',
    },
  })
