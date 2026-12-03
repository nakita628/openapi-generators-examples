import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  ChannelTypeConfigSchema,
  CommandSchema,
  CreateChannelTypeRequestSchema,
  CreateChannelTypeResponseSchema,
  LabelThresholdsSchema,
  LabelThresholdsRequestSchema,
  ListChannelTypesResponseSchema,
  PolicyRequestSchema,
  PolicyRequest1Schema,
  ResponseSchema,
  ThresholdsSchema,
  ThresholdsRequestSchema,
  UpdateChannelTypeRequestSchema,
  UpdateChannelTypeResponseSchema,
} from '../../components/schemas'
import { ChanneltypesModel } from './model'

export const channeltypes = new Elysia()
  .model({
    APIError: APIErrorSchema,
    ChannelTypeConfig: ChannelTypeConfigSchema,
    Command: CommandSchema,
    CreateChannelTypeRequest: CreateChannelTypeRequestSchema,
    CreateChannelTypeResponse: CreateChannelTypeResponseSchema,
    LabelThresholds: LabelThresholdsSchema,
    LabelThresholdsRequest: LabelThresholdsRequestSchema,
    ListChannelTypesResponse: ListChannelTypesResponseSchema,
    PolicyRequest: PolicyRequestSchema,
    PolicyRequest1: PolicyRequest1Schema,
    Response: ResponseSchema,
    Thresholds: ThresholdsSchema,
    ThresholdsRequest: ThresholdsRequestSchema,
    UpdateChannelTypeRequest: UpdateChannelTypeRequestSchema,
    UpdateChannelTypeResponse: UpdateChannelTypeResponseSchema,
  })
  .get('/channeltypes', () => { throw new Error('Not implemented') }, {
    response: { 200: 'ListChannelTypesResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings', 'Channel types'],
      summary: 'List channel types',
      description: 'Lists all available channel types',
      operationId: 'ListChannelTypes',
    },
  })
  .post('/channeltypes', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateChannelTypeRequest',
    response: { 201: 'CreateChannelTypeResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings', 'Channel types'],
      summary: 'Create channel type',
      description: 'Creates new channel type',
      operationId: 'CreateChannelType',
    },
  })
  .get('/channeltypes/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChanneltypesModel.GetChannelTypeParams,
    response: { 200: 'Response', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings', 'Channel types'],
      summary: 'Get channel type',
      description: 'Gets channel type',
      operationId: 'GetChannelType',
    },
  })
  .put('/channeltypes/:name', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ChanneltypesModel.UpdateChannelTypeParams,
    body: 'UpdateChannelTypeRequest',
    response: { 201: 'UpdateChannelTypeResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings', 'Channel types'],
      summary: 'Update channel type',
      description: 'Updates channel type',
      operationId: 'UpdateChannelType',
    },
  })
  .delete('/channeltypes/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: ChanneltypesModel.DeleteChannelTypeParams,
    response: { 200: 'Response', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings', 'Channel types'],
      summary: 'Delete channel type',
      description: 'Deletes channel type',
      operationId: 'DeleteChannelType',
    },
  })
