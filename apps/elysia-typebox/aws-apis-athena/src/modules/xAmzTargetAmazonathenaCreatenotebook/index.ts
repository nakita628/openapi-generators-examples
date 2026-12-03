import { Elysia } from 'elysia'
import {
  ClientRequestTokenSchema,
  CreateNotebookInputSchema,
  CreateNotebookOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NotebookIdSchema,
  NotebookNameSchema,
  TooManyRequestsExceptionSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaCreatenotebookModel } from './model'

export const xAmzTargetAmazonathenaCreatenotebook = new Elysia()
  .model({
    ClientRequestToken: ClientRequestTokenSchema,
    CreateNotebookInput: CreateNotebookInputSchema,
    CreateNotebookOutput: CreateNotebookOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotebookId: NotebookIdSchema,
    NotebookName: NotebookNameSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.CreateNotebook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaCreatenotebookModel.CreateNotebookHeaders,
    body: 'CreateNotebookInput',
    response: {
      200: 'CreateNotebookOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Creates an empty <code>ipynb</code> file in the specified Apache Spark enabled workgroup. Throws an error if a file in the workgroup with the same name already exists.',
      operationId: 'CreateNotebook',
    },
  })
