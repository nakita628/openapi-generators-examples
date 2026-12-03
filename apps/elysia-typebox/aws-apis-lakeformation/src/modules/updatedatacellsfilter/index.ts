import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AllRowsWildcardSchema,
  CatalogIdStringSchema,
  ColumnNamesSchema,
  ColumnWildcardSchema,
  ConcurrentModificationExceptionSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PredicateStringSchema,
  RowFilterSchema,
  UpdateDataCellsFilterResponseSchema,
  VersionStringSchema,
} from '../../components/schemas'
import { UpdatedatacellsfilterModel } from './model'

export const updatedatacellsfilter = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AllRowsWildcard: AllRowsWildcardSchema,
    CatalogIdString: CatalogIdStringSchema,
    ColumnNames: ColumnNamesSchema,
    ColumnWildcard: ColumnWildcardSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PredicateString: PredicateStringSchema,
    RowFilter: RowFilterSchema,
    UpdateDataCellsFilterResponse: UpdateDataCellsFilterResponseSchema,
    VersionString: VersionStringSchema,
  })
  .post('/UpdateDataCellsFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdatedatacellsfilterModel.UpdateDataCellsFilterHeaders,
    body: UpdatedatacellsfilterModel.UpdateDataCellsFilterBody,
    response: {
      200: 'UpdateDataCellsFilterResponse',
      480: 'ConcurrentModificationException',
      481: 'InvalidInputException',
      482: 'EntityNotFoundException',
      483: 'InternalServiceException',
      484: 'OperationTimeoutException',
      485: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Updates a data cell filter.',
      operationId: 'UpdateDataCellsFilter',
    },
  })
