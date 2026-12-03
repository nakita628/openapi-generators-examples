import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  AllRowsWildcardSchema,
  AlreadyExistsExceptionSchema,
  CatalogIdStringSchema,
  ColumnNamesSchema,
  ColumnWildcardSchema,
  CreateDataCellsFilterResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  PredicateStringSchema,
  ResourceNumberLimitExceededExceptionSchema,
  RowFilterSchema,
  VersionStringSchema,
} from '../../components/schemas'
import { CreatedatacellsfilterModel } from './model'

export const createdatacellsfilter = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    AllRowsWildcard: AllRowsWildcardSchema,
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    CatalogIdString: CatalogIdStringSchema,
    ColumnNames: ColumnNamesSchema,
    ColumnWildcard: ColumnWildcardSchema,
    CreateDataCellsFilterResponse: CreateDataCellsFilterResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    PredicateString: PredicateStringSchema,
    ResourceNumberLimitExceededException: ResourceNumberLimitExceededExceptionSchema,
    RowFilter: RowFilterSchema,
    VersionString: VersionStringSchema,
  })
  .post('/CreateDataCellsFilter', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatedatacellsfilterModel.CreateDataCellsFilterHeaders,
    body: CreatedatacellsfilterModel.CreateDataCellsFilterBody,
    response: {
      200: 'CreateDataCellsFilterResponse',
      480: 'AlreadyExistsException',
      481: 'InvalidInputException',
      482: 'EntityNotFoundException',
      483: 'ResourceNumberLimitExceededException',
      484: 'InternalServiceException',
      485: 'OperationTimeoutException',
      486: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Creates a data cell filter to allow one to grant access to certain columns on certain rows.',
      operationId: 'CreateDataCellsFilter',
    },
  })
