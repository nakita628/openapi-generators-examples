import { Elysia } from 'elysia'
import {
  ConsumptionHistoryPerAccountResponseSchema,
  ConsumptionHistoryPerPeriodSchema,
  ConsumptionHistoryPerProjectSchema,
  ConsumptionHistoryPerProjectResponseSchema,
  ConsumptionHistoryPerTimeframeSchema,
  ErrorCodeSchema,
  GeneralErrorSchema,
  PaginationSchema,
  PaginationResponseSchema,
} from '../../components/schemas'
import { ConsumptionHistoryModel } from './model'

export const consumptionHistory = new Elysia()
  .model({
    ConsumptionHistoryPerAccountResponse: ConsumptionHistoryPerAccountResponseSchema,
    ConsumptionHistoryPerPeriod: ConsumptionHistoryPerPeriodSchema,
    ConsumptionHistoryPerProject: ConsumptionHistoryPerProjectSchema,
    ConsumptionHistoryPerProjectResponse: ConsumptionHistoryPerProjectResponseSchema,
    ConsumptionHistoryPerTimeframe: ConsumptionHistoryPerTimeframeSchema,
    ErrorCode: ErrorCodeSchema,
    GeneralError: GeneralErrorSchema,
    Pagination: PaginationSchema,
    PaginationResponse: PaginationResponseSchema,
  })
  .get('/consumption_history/account', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConsumptionHistoryModel.getConsumptionHistoryPerAccountQuery,
    response: {
      200: 'ConsumptionHistoryPerAccountResponse',
      403: 'GeneralError',
      404: 'GeneralError',
      406: 'GeneralError',
      429: 'GeneralError',
      default: 'GeneralError',
    },
    detail: {
      tags: ['Consumption'],
      summary: 'Get account consumption metrics',
      description:
        'Retrieves consumption metrics for Scale and Business plan accounts. History begins at the time of upgrade.\nAvailable for Scale and Business plan users only.\n',
      operationId: 'getConsumptionHistoryPerAccount',
    },
  })
  .get('/consumption_history/projects', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConsumptionHistoryModel.getConsumptionHistoryPerProjectQuery,
    response: {
      200: ConsumptionHistoryModel.getConsumptionHistoryPerProjectResponse200,
      403: 'GeneralError',
      404: 'GeneralError',
      406: 'GeneralError',
      429: 'GeneralError',
      default: 'GeneralError',
    },
    detail: {
      tags: ['Consumption'],
      summary: 'Get consumption metrics for each project',
      description:
        "Retrieves consumption metrics for Scale and Business plan projects. History begins at the time of upgrade.\nAvailable for Scale and Business plan users only.\nIssuing a call to this API does not wake a project's compute endpoint.\n",
      operationId: 'getConsumptionHistoryPerProject',
    },
  })
