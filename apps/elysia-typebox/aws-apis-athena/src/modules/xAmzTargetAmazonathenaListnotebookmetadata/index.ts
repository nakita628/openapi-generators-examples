import { Elysia } from 'elysia'
import {
  DateSchema,
  FilterDefinitionSchema,
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListNotebookMetadataInputSchema,
  ListNotebookMetadataOutputSchema,
  MaxNotebooksCountSchema,
  NotebookIdSchema,
  NotebookMetadataSchema,
  NotebookMetadataArraySchema,
  NotebookNameSchema,
  NotebookTypeSchema,
  TokenSchema,
  TooManyRequestsExceptionSchema,
  WorkGroupNameSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonathenaListnotebookmetadataModel } from './model'

export const xAmzTargetAmazonathenaListnotebookmetadata = new Elysia()
  .model({
    Date: DateSchema,
    FilterDefinition: FilterDefinitionSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListNotebookMetadataInput: ListNotebookMetadataInputSchema,
    ListNotebookMetadataOutput: ListNotebookMetadataOutputSchema,
    MaxNotebooksCount: MaxNotebooksCountSchema,
    NotebookId: NotebookIdSchema,
    NotebookMetadata: NotebookMetadataSchema,
    NotebookMetadataArray: NotebookMetadataArraySchema,
    NotebookName: NotebookNameSchema,
    NotebookType: NotebookTypeSchema,
    Token: TokenSchema,
    TooManyRequestsException: TooManyRequestsExceptionSchema,
    WorkGroupName: WorkGroupNameSchema,
  })
  .post('/#X-Amz-Target=AmazonAthena.ListNotebookMetadata', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonathenaListnotebookmetadataModel.ListNotebookMetadataHeaders,
    body: 'ListNotebookMetadataInput',
    response: {
      200: 'ListNotebookMetadataOutput',
      480: 'InternalServerException',
      481: 'InvalidRequestException',
      482: 'TooManyRequestsException',
    },
    detail: {
      tags: [],
      description: 'Displays the notebook files for the specified workgroup in paginated format.',
      operationId: 'ListNotebookMetadata',
    },
  })
