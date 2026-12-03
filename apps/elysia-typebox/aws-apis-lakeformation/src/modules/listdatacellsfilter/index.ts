import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AllRowsWildcardSchema,
  CatalogIdStringSchema,
  ColumnNamesSchema,
  ColumnWildcardSchema,
  DataCellsFilterSchema,
  DataCellsFilterListSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  ListDataCellsFilterResponseSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PredicateStringSchema,
  RowFilterSchema,
  TableWildcardSchema,
  TokenSchema,
  VersionStringSchema,
} from '../../components/schemas'
import { ListdatacellsfilterModel } from './model'

export const listdatacellsfilter = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AllRowsWildcard: AllRowsWildcardSchema,
    CatalogIdString: CatalogIdStringSchema,
    ColumnNames: ColumnNamesSchema,
    ColumnWildcard: ColumnWildcardSchema,
    DataCellsFilter: DataCellsFilterSchema,
    DataCellsFilterList: DataCellsFilterListSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListDataCellsFilterResponse: ListDataCellsFilterResponseSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PredicateString: PredicateStringSchema,
    RowFilter: RowFilterSchema,
    TableWildcard: TableWildcardSchema,
    Token: TokenSchema,
    VersionString: VersionStringSchema,
  })
  .post('/ListDataCellsFilter', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListdatacellsfilterModel.ListDataCellsFilterQuery,
    headers: ListdatacellsfilterModel.ListDataCellsFilterHeaders,
    body: ListdatacellsfilterModel.ListDataCellsFilterBody,
    response: {
      200: 'ListDataCellsFilterResponse',
      480: 'InvalidInputException',
      481: 'OperationTimeoutException',
      482: 'InternalServiceException',
      483: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description: 'Lists all the data cell filters on a table.',
      operationId: 'ListDataCellsFilter',
    },
  })
