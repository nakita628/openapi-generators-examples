import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AllRowsWildcardSchema,
  CatalogIdStringSchema,
  ColumnNamesSchema,
  ColumnWildcardSchema,
  DataCellsFilterSchema,
  EntityNotFoundExceptionSchema,
  GetDataCellsFilterResponseSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PredicateStringSchema,
  RowFilterSchema,
  VersionStringSchema,
} from '../../components/schemas'
import { GetdatacellsfilterModel } from './model'

export const getdatacellsfilter = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AllRowsWildcard: AllRowsWildcardSchema,
    CatalogIdString: CatalogIdStringSchema,
    ColumnNames: ColumnNamesSchema,
    ColumnWildcard: ColumnWildcardSchema,
    DataCellsFilter: DataCellsFilterSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    GetDataCellsFilterResponse: GetDataCellsFilterResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PredicateString: PredicateStringSchema,
    RowFilter: RowFilterSchema,
    VersionString: VersionStringSchema,
  })
  .post('/GetDataCellsFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: GetdatacellsfilterModel.GetDataCellsFilterHeaders,
    body: GetdatacellsfilterModel.GetDataCellsFilterBody,
    response: {
      200: 'GetDataCellsFilterResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'OperationTimeoutException',
      483: 'InternalServiceException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Returns a data cells filter.',
      operationId: 'GetDataCellsFilter',
    },
  })
