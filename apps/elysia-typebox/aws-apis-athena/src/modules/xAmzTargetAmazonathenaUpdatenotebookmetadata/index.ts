import { Elysia } from 'elysia'
import {
  ClientRequestTokenSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NotebookIdSchema,
  NotebookNameSchema,
  TooManyRequestsExceptionSchema,
  UpdateNotebookMetadataInputSchema,
  UpdateNotebookMetadataOutputSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaUpdatenotebookmetadataModel } from './model'

export const xAmzTargetAmazonathenaUpdatenotebookmetadata = new Elysia()
  .model({
    ClientRequestToken: ClientRequestTokenSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotebookId: NotebookIdSchema,
    NotebookName: NotebookNameSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    UpdateNotebookMetadataInput: UpdateNotebookMetadataInputSchema,
    UpdateNotebookMetadataOutput: UpdateNotebookMetadataOutputSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.UpdateNotebookMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaUpdatenotebookmetadataModel.UpdateNotebookMetadataHeaders,
    body: 'UpdateNotebookMetadataInput',
    response: {
      200: 'UpdateNotebookMetadataOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Updates the metadata for a notebook.',
      operationId: 'UpdateNotebookMetadata',
    },
  })
