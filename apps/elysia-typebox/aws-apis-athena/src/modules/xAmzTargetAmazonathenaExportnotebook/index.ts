import { Elysia } from 'elysia'
import {
  DateSchema,
  ExportNotebookInputSchema,
  ExportNotebookOutputSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  NotebookIdSchema,
  NotebookMetadataSchema,
  NotebookNameSchema,
  NotebookTypeSchema,
  PayloadSchema,
  TooManyRequestsExceptionSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaExportnotebookModel } from './model'

export const xAmzTargetAmazonathenaExportnotebook = new Elysia()
  .model({
    Date: DateSchema,
    ExportNotebookInput: ExportNotebookInputSchema,
    ExportNotebookOutput: ExportNotebookOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotebookId: NotebookIdSchema,
    NotebookMetadata: NotebookMetadataSchema,
    NotebookName: NotebookNameSchema,
    NotebookType: NotebookTypeSchema,
    Payload: PayloadSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ExportNotebook', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaExportnotebookModel.ExportNotebookHeaders,
    body: 'ExportNotebookInput',
    response: {
      200: 'ExportNotebookOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Exports the specified notebook and its metadata.',
      operationId: 'ExportNotebook',
    },
  })
