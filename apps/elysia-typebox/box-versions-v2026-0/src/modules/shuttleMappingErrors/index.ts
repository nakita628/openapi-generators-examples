import { Elysia } from 'elysia'
import {
  ClientErrorSchema,
  ShuttleMappingErrorSchema,
  ShuttleMappingErrorsSchema,
} from '../../components/schemas'
import { ShuttleMappingErrorsModel } from './model'

export const shuttleMappingErrors = new Elysia()
  .model({
    ClientError: ClientErrorSchema,
    ShuttleMappingError: ShuttleMappingErrorSchema,
    ShuttleMappingErrors: ShuttleMappingErrorsSchema,
  })
  .get('/shuttle_mapping_errors', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ShuttleMappingErrorsModel.getShuttleMappingErrorsV20260Query,
    headers: ShuttleMappingErrorsModel.getShuttleMappingErrorsV20260Headers,
    response: {
      200: 'ShuttleMappingErrors',
      400: 'ClientError',
      401: 'ClientError',
      403: 'ClientError',
      404: 'ClientError',
      429: 'ClientError',
      default: 'ClientError',
    },
    detail: {
      tags: ['Shuttle'],
      summary: 'List shuttle mapping errors',
      description:
        'Returns a paginated list of mapping errors for a shuttle job. Only the latest\nrecord for each error is returned. The revision field identifies the mapping\nrevision in which that error was generated.',
      operationId: 'get_shuttle_mapping_errors_v2026.0',
    },
  })
