import { Elysia } from 'elysia'
import {
  CreateALimitParametersSchema,
  ErrorSchema,
  LimitSchema,
  LimitListSchema,
  UpdateALimitParametersSchema,
} from '../../components/schemas'
import { LimitsModel } from './model'

export const limits = new Elysia()
  .model({
    CreateALimitParameters: CreateALimitParametersSchema,
    Error: ErrorSchema,
    Limit: LimitSchema,
    LimitList: LimitListSchema,
    UpdateALimitParameters: UpdateALimitParametersSchema,
  })
  .get('/limits', ({ query }) => { throw new Error('Not implemented') }, {
    query: LimitsModel.list_limitsQuery,
    response: { 200: 'LimitList', default: 'Error' },
    detail: { tags: [], summary: 'List Limits', operationId: 'list_limits' },
  })
  .post('/limits', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateALimitParameters',
    response: { 200: 'Limit', default: 'Error' },
    detail: { tags: [], summary: 'Create a Limit', operationId: 'create_a_limit' },
  })
  .get('/limits/:limit_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: LimitsModel.retrieve_a_limitParams,
    response: { 200: 'Limit', default: 'Error' },
    detail: { tags: [], summary: 'Retrieve a Limit', operationId: 'retrieve_a_limit' },
  })
  .patch('/limits/:limit_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: LimitsModel.update_a_limitParams,
    body: 'UpdateALimitParameters',
    response: { 200: 'Limit', default: 'Error' },
    detail: { tags: [], summary: 'Update a Limit', operationId: 'update_a_limit' },
  })
