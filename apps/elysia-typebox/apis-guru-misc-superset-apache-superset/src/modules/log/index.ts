import { Elysia } from 'elysia'
import {
  LogRestApiGetSchema,
  LogRestApiGetListSchema,
  LogRestApiPostSchema,
  Meta42Schema,
  Meta43Schema,
  GetItemSchemaSchema,
  GetListSchemaSchema,
} from '../../components/schemas'
import { LogModel } from './model'

export const log = new Elysia()
  .model({
    LogRestApiGet: LogRestApiGetSchema,
    LogRestApiGetList: LogRestApiGetListSchema,
    LogRestApiPost: LogRestApiPostSchema,
    Meta42: Meta42Schema,
    Meta43: Meta43Schema,
    GetItemSchema: GetItemSchemaSchema,
    GetListSchema: GetListSchemaSchema,
  })
  .get('/log', ({ query }) => { throw new Error('Not implemented') }, {
    query: LogModel.getLogQuery,
    response: {
      200: LogModel.getLogResponse200,
      400: LogModel.getLogResponse400,
      401: LogModel.getLogResponse401,
      422: LogModel.getLogResponse422,
      500: LogModel.getLogResponse500,
    },
    detail: {
      tags: ['LogRestApi'],
      description: 'Get a list of models',
      operationId: 'getLog',
      security: [{ jwt: [] }],
    },
  })
  .post('/log', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'LogRestApiPost',
    response: {
      201: LogModel.postLogResponse201,
      400: LogModel.postLogResponse400,
      401: LogModel.postLogResponse401,
      422: LogModel.postLogResponse422,
      500: LogModel.postLogResponse500,
    },
    detail: { tags: ['LogRestApi'], operationId: 'postLog', security: [{ jwt: [] }] },
  })
  .get('/log/:pk', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: LogModel.getLogByPkParams,
    query: LogModel.getLogByPkQuery,
    response: {
      200: LogModel.getLogByPkResponse200,
      400: LogModel.getLogByPkResponse400,
      401: LogModel.getLogByPkResponse401,
      404: LogModel.getLogByPkResponse404,
      422: LogModel.getLogByPkResponse422,
      500: LogModel.getLogByPkResponse500,
    },
    detail: {
      tags: ['LogRestApi'],
      description: 'Get an item model',
      operationId: 'getLogByPk',
      security: [{ jwt: [] }],
    },
  })
