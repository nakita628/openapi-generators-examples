import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  CatalogIdStringSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  QueryIdStringSchema,
  QueryParameterMapSchema,
  QueryPlanningContextDatabaseNameStringSchema,
  StartQueryPlanningResponseSchema,
  StringSchema,
  ThrottledExceptionSchema,
  TimestampSchema,
  TransactionIdStringSchema,
} from '../../components/schemas'
import { StartqueryplanningModel } from './model'

export const startqueryplanning = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    CatalogIdString: CatalogIdStringSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    QueryIdString: QueryIdStringSchema,
    QueryParameterMap: QueryParameterMapSchema,
    QueryPlanningContextDatabaseNameString: QueryPlanningContextDatabaseNameStringSchema,
    StartQueryPlanningResponse: StartQueryPlanningResponseSchema,
    String: StringSchema,
    ThrottledException: ThrottledExceptionSchema,
    Timestamp: TimestampSchema,
    TransactionIdString: TransactionIdStringSchema,
  })
  .post('/StartQueryPlanning', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: StartqueryplanningModel.StartQueryPlanningHeaders,
    body: StartqueryplanningModel.StartQueryPlanningBody,
    response: {
      200: 'StartQueryPlanningResponse',
      480: 'InternalServiceException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'ThrottledException',
    },
    detail: {
      tags: [],
      description:
        '<p>Submits a request to process a query statement.</p> <p>This operation generates work units that can be retrieved with the <code>GetWorkUnits</code> operation as soon as the query state is WORKUNITS_AVAILABLE or FINISHED.</p>',
      operationId: 'StartQueryPlanning',
    },
  })
