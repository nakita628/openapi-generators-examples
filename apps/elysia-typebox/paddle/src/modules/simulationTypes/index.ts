import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  EventTypeNameSchema,
  MetaSchema,
  SimulationKindSchema,
  SimulationTypeSchema,
} from '../../components/schemas'
import { SimulationTypesModel } from './model'

export const simulationTypes = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    EventTypeName: EventTypeNameSchema,
    Meta: MetaSchema,
    SimulationKind: SimulationKindSchema,
    SimulationType: SimulationTypeSchema,
  })
  .get('/simulation-types', () => { throw new Error('Not implemented') }, {
    response: {
      200: SimulationTypesModel.listSimulationTypesResponse200,
      default: 'ErrorResponse',
    },
    detail: {
      tags: ['Simulation types'],
      summary: 'List simulation types',
      description:
        'Returns a list of simulation types (events and scenarios) that you can choose from when creating simulations.',
      operationId: 'list-simulation-types',
    },
  })
