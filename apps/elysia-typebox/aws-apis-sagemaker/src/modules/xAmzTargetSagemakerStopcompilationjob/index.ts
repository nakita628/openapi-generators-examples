import { Elysia, t } from 'elysia'
import {
  EntityNameSchema,
  ResourceNotFoundSchema,
  StopCompilationJobRequestSchema,
} from '../../components/schemas'
import { XAmzTargetSagemakerStopcompilationjobModel } from './model'

export const xAmzTargetSagemakerStopcompilationjob = new Elysia()
  .model({
    EntityName: EntityNameSchema,
    ResourceNotFound: ResourceNotFoundSchema,
    StopCompilationJobRequest: StopCompilationJobRequestSchema,
  })
  .post('/#X-Amz-Target=SageMaker.StopCompilationJob', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetSagemakerStopcompilationjobModel.StopCompilationJobHeaders,
    body: 'StopCompilationJobRequest',
    response: { 200: t.Void(), 480: 'ResourceNotFound' },
    detail: {
      tags: [],
      description:
        "<p>Stops a model compilation job.</p> <p> To stop a job, Amazon SageMaker sends the algorithm the SIGTERM signal. This gracefully shuts the job down. If the job hasn't stopped, it sends the SIGKILL signal.</p> <p>When it receives a <code>StopCompilationJob</code> request, Amazon SageMaker changes the <code>CompilationJobStatus</code> of the job to <code>Stopping</code>. After Amazon SageMaker stops the job, it sets the <code>CompilationJobStatus</code> to <code>Stopped</code>. </p>",
      operationId: 'StopCompilationJob',
    },
  })
