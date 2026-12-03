import { Elysia } from 'elysia'
import {
  DeleteNotebookInputSchema,
  DeleteNotebookOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NotebookIdSchema,
  TooManyRequestsExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaDeletenotebookModel } from './model'

export const xAmzTargetAmazonathenaDeletenotebook = new Elysia()
  .model({
    DeleteNotebookInput: DeleteNotebookInputSchema,
    DeleteNotebookOutput: DeleteNotebookOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotebookId: NotebookIdSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.DeleteNotebook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaDeletenotebookModel.DeleteNotebookHeaders,
    body: 'DeleteNotebookInput',
    response: {
      200: 'DeleteNotebookOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified notebook.',
      operationId: 'DeleteNotebook',
    },
  })
