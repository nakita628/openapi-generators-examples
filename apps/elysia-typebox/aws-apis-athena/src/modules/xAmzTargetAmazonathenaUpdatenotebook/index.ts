import { Elysia } from 'elysia'
import {
  ClientRequestTokenSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NotebookIdSchema,
  NotebookTypeSchema,
  PayloadSchema,
  SessionIdSchema,
  TooManyRequestsExceptionSchema,
  UpdateNotebookInputSchema,
  UpdateNotebookOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaUpdatenotebookModel } from './model'

export const xAmzTargetAmazonathenaUpdatenotebook = new Elysia()
  .model({
    ClientRequestToken: ClientRequestTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotebookId: NotebookIdSchema,
    NotebookType: NotebookTypeSchema,
    Payload: PayloadSchema,
    SessionId: SessionIdSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateNotebookInput: UpdateNotebookInputSchema,
    UpdateNotebookOutput: UpdateNotebookOutputSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.UpdateNotebook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaUpdatenotebookModel.UpdateNotebookHeaders,
    body: 'UpdateNotebookInput',
    response: {
      200: 'UpdateNotebookOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates the contents of a Spark notebook.',
      operationId: 'UpdateNotebook',
    },
  })
