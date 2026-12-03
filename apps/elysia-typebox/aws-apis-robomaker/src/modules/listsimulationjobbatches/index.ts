import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreatedAtSchema,
  FilterSchema,
  FilterValuesSchema,
  IntegerSchema,
  InternalServerExceptionSchema,
  InvalidParameterExceptionSchema,
  LastUpdatedAtSchema,
  ListSimulationJobBatchesResponseSchema,
  NameSchema,
  PaginationTokenSchema,
  SimulationJobBatchStatusSchema,
  SimulationJobBatchSummariesSchema,
  SimulationJobBatchSummarySchema,
} from '../../components/schemas'
import { ListsimulationjobbatchesModel } from './model'

export const listsimulationjobbatches = new Elysia()
  .model({
    Arn: ArnSchema,
    CreatedAt: CreatedAtSchema,
    Filter: FilterSchema,
    FilterValues: FilterValuesSchema,
    Integer: IntegerSchema,
    InternalServerException: InternalServerExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    LastUpdatedAt: LastUpdatedAtSchema,
    ListSimulationJobBatchesResponse: ListSimulationJobBatchesResponseSchema,
    Name: NameSchema,
    PaginationToken: PaginationTokenSchema,
    SimulationJobBatchStatus: SimulationJobBatchStatusSchema,
    SimulationJobBatchSummaries: SimulationJobBatchSummariesSchema,
    SimulationJobBatchSummary: SimulationJobBatchSummarySchema,
  })
  .post('/listSimulationJobBatches', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListsimulationjobbatchesModel.ListSimulationJobBatchesQuery,
    headers: ListsimulationjobbatchesModel.ListSimulationJobBatchesHeaders,
    body: ListsimulationjobbatchesModel.ListSimulationJobBatchesBody,
    response: {
      200: 'ListSimulationJobBatchesResponse',
      480: 'InvalidParameterException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list simulation job batches. You can optionally provide filters to retrieve specific simulation batch jobs. ',
      operationId: 'ListSimulationJobBatches',
    },
  })
