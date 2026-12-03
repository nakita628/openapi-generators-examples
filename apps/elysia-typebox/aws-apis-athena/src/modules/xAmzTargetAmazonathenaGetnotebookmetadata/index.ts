import { Elysia } from 'elysia'
import {
  DateSchema,
  GetNotebookMetadataInputSchema,
  GetNotebookMetadataOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NotebookIdSchema,
  NotebookMetadataSchema,
  NotebookNameSchema,
  NotebookTypeSchema,
  TooManyRequestsExceptionSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaGetnotebookmetadataModel } from './model'

export const xAmzTargetAmazonathenaGetnotebookmetadata = new Elysia()
  .model({
    Date: DateSchema,
    GetNotebookMetadataInput: GetNotebookMetadataInputSchema,
    GetNotebookMetadataOutput: GetNotebookMetadataOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotebookId: NotebookIdSchema,
    NotebookMetadata: NotebookMetadataSchema,
    NotebookName: NotebookNameSchema,
    NotebookType: NotebookTypeSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.GetNotebookMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaGetnotebookmetadataModel.GetNotebookMetadataHeaders,
    body: 'GetNotebookMetadataInput',
    response: {
      200: 'GetNotebookMetadataOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Retrieves notebook metadata for the specified notebook ID.',
      operationId: 'GetNotebookMetadata',
    },
  })
