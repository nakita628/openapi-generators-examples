import { Elysia } from 'elysia'
import {
  ClientRequestTokenSchema,
  ImportNotebookInputSchema,
  ImportNotebookOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NotebookIdSchema,
  NotebookNameSchema,
  NotebookTypeSchema,
  PayloadSchema,
  TooManyRequestsExceptionSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaImportnotebookModel } from './model'

export const xAmzTargetAmazonathenaImportnotebook = new Elysia()
  .model({
    ClientRequestToken: ClientRequestTokenSchema,
    ImportNotebookInput: ImportNotebookInputSchema,
    ImportNotebookOutput: ImportNotebookOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotebookId: NotebookIdSchema,
    NotebookName: NotebookNameSchema,
    NotebookType: NotebookTypeSchema,
    Payload: PayloadSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ImportNotebook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaImportnotebookModel.ImportNotebookHeaders,
    body: 'ImportNotebookInput',
    response: {
      200: 'ImportNotebookOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description:
        'Imports a single <code>ipynb</code> file to a Spark enabled workgroup. The maximum file size that can be imported is 10 megabytes. If an <code>ipynb</code> file with the same name already exists in the workgroup, throws an error.',
      operationId: 'ImportNotebook',
    },
  })
