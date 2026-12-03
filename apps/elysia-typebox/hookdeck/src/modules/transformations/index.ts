import { Elysia } from 'elysia'
import {
  APIErrorResponseSchema,
  ConsoleLineSchema,
  OperatorsSchema,
  OrderByDirectionSchema,
  SeekPaginationSchema,
  ShortEventDataSchema,
  TransformationSchema,
  TransformationExecutionSchema,
  TransformationExecutionLogLevelSchema,
  TransformationExecutionPaginatedResultSchema,
  TransformationExecutorOutputSchema,
  TransformationPaginatedResultSchema,
} from '../../components/schemas'
import { TransformationsModel } from './model'

export const transformations = new Elysia()
  .model({
    APIErrorResponse: APIErrorResponseSchema,
    ConsoleLine: ConsoleLineSchema,
    Operators: OperatorsSchema,
    OrderByDirection: OrderByDirectionSchema,
    SeekPagination: SeekPaginationSchema,
    ShortEventData: ShortEventDataSchema,
    Transformation: TransformationSchema,
    TransformationExecution: TransformationExecutionSchema,
    TransformationExecutionLogLevel: TransformationExecutionLogLevelSchema,
    TransformationExecutionPaginatedResult: TransformationExecutionPaginatedResultSchema,
    TransformationExecutorOutput: TransformationExecutorOutputSchema,
    TransformationPaginatedResult: TransformationPaginatedResultSchema,
  })
  .get('/transformations', ({ query }) => { throw new Error('Not implemented') }, {
    query: TransformationsModel.getTransformationsQuery,
    response: {
      200: 'TransformationPaginatedResult',
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Transformations'],
      summary: 'Get transformations',
      operationId: 'getTransformations',
    },
  })
  .put('/transformations', ({ body }) => { throw new Error('Not implemented') }, {
    body: TransformationsModel.upsertTransformationBody,
    response: { 200: 'Transformation', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: {
      tags: ['Transformations'],
      summary: 'Update or create a transformation',
      operationId: 'upsertTransformation',
    },
  })
  .post('/transformations', ({ body }) => { throw new Error('Not implemented') }, {
    body: TransformationsModel.createTransformationBody,
    response: { 200: 'Transformation', 400: 'APIErrorResponse', 422: 'APIErrorResponse' },
    detail: {
      tags: ['Transformations'],
      summary: 'Create a transformation',
      operationId: 'createTransformation',
    },
  })
  .get('/transformations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransformationsModel.getTransformationParams,
    response: { 200: 'Transformation', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Transformations'],
      summary: 'Get a transformation',
      operationId: 'getTransformation',
    },
  })
  .put('/transformations/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TransformationsModel.updateTransformationParams,
    body: TransformationsModel.updateTransformationBody,
    response: {
      200: 'Transformation',
      400: 'APIErrorResponse',
      404: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Transformations'],
      summary: 'Update a transformation',
      operationId: 'updateTransformation',
    },
  })
  .delete('/transformations/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransformationsModel.deleteTransformationParams,
    response: {
      200: TransformationsModel.deleteTransformationResponse200,
      404: 'APIErrorResponse',
    },
    detail: {
      tags: ['Transformations'],
      summary: 'Delete a transformation',
      operationId: 'deleteTransformation',
    },
  })
  .put('/transformations/run', ({ body }) => { throw new Error('Not implemented') }, {
    body: TransformationsModel.testTransformationBody,
    response: {
      200: 'TransformationExecutorOutput',
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Transformations'],
      summary: 'Test a transformation code',
      operationId: 'testTransformation',
    },
  })
  .get('/transformations/:id/executions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: TransformationsModel.getTransformationExecutionsParams,
    query: TransformationsModel.getTransformationExecutionsQuery,
    response: {
      200: 'TransformationExecutionPaginatedResult',
      400: 'APIErrorResponse',
      422: 'APIErrorResponse',
    },
    detail: {
      tags: ['Transformations'],
      summary: 'Get transformation executions',
      operationId: 'getTransformationExecutions',
    },
  })
  .get('/transformations/:id/executions/:execution_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TransformationsModel.getTransformationExecutionParams,
    response: { 200: 'TransformationExecution', 404: 'APIErrorResponse' },
    detail: {
      tags: ['Transformations'],
      summary: 'Get a transformation execution',
      operationId: 'getTransformationExecution',
    },
  })
