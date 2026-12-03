import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  DeleteDataCellsFilterResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { DeletedatacellsfilterModel } from './model'

export const deletedatacellsfilter = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    DeleteDataCellsFilterResponse: DeleteDataCellsFilterResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/DeleteDataCellsFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DeletedatacellsfilterModel.DeleteDataCellsFilterHeaders,
    body: DeletedatacellsfilterModel.DeleteDataCellsFilterBody,
    response: {
      200: 'DeleteDataCellsFilterResponse',
      480: 'InvalidInputException',
      481: 'EntityNotFoundException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Deletes a data cell filter.',
      operationId: 'DeleteDataCellsFilter',
    },
  })
