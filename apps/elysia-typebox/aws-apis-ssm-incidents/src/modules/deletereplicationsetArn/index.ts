import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteReplicationSetOutputSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { DeletereplicationsetArnModel } from './model'

export const deletereplicationsetArn = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteReplicationSetOutput: DeleteReplicationSetOutputSchema,
    InternalServerException: InternalServerExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/deleteReplicationSet#arn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeletereplicationsetArnModel.DeleteReplicationSetQuery,
    headers: DeletereplicationsetArnModel.DeleteReplicationSetHeaders,
    response: {
      204: 'DeleteReplicationSetOutput',
      480: 'ThrottlingException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'ValidationException',
      484: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Deletes all Regions in your replication set. Deleting the replication set deletes all Incident Manager data.',
      operationId: 'DeleteReplicationSet',
    },
  })
