import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { GetStreamIdModel } from './model'

export const getStreamId = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .get('/get_stream_id', ({ query }) => { throw new Error('Not implemented') }, {
    query: GetStreamIdModel.getStreamIdQuery,
    response: {
      200: GetStreamIdModel.getStreamIdResponse200,
      400: GetStreamIdModel.getStreamIdResponse400,
    },
    detail: {
      tags: ['channels'],
      summary: 'Get channel ID',
      description: 'Get the unique ID of a given channel.\n',
      operationId: 'get-stream-id',
    },
  })
