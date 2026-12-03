import { Elysia } from 'elysia'
import {
  CreateTopicOptionsSchema,
  CreateTopicResponseSuccessSchema,
  GetTopicResponseSuccessSchema,
  ListTopicsResponseSuccessSchema,
  RemoveTopicResponseSuccessSchema,
  UpdateTopicOptionsSchema,
  UpdateTopicResponseSuccessSchema,
} from '../../components/schemas'
import { TopicsModel } from './model'

export const topics = new Elysia()
  .model({
    CreateTopicOptions: CreateTopicOptionsSchema,
    CreateTopicResponseSuccess: CreateTopicResponseSuccessSchema,
    GetTopicResponseSuccess: GetTopicResponseSuccessSchema,
    ListTopicsResponseSuccess: ListTopicsResponseSuccessSchema,
    RemoveTopicResponseSuccess: RemoveTopicResponseSuccessSchema,
    UpdateTopicOptions: UpdateTopicOptionsSchema,
    UpdateTopicResponseSuccess: UpdateTopicResponseSuccessSchema,
  })
  .get('/topics', ({ query }) => { throw new Error('Not implemented') }, {
    query: TopicsModel.topicsListQuery,
    response: { 200: 'ListTopicsResponseSuccess' },
    detail: { tags: ['Topics'], summary: 'Retrieve a list of topics', operationId: 'topics/list' },
  })
  .post('/topics', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CreateTopicOptions',
    response: { 201: 'CreateTopicResponseSuccess' },
    detail: { tags: ['Topics'], summary: 'Create a new topic', operationId: 'topics/create' },
  })
  .get('/topics/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TopicsModel.topicsGetParams,
    response: { 200: 'GetTopicResponseSuccess' },
    detail: { tags: ['Topics'], summary: 'Retrieve a single topic', operationId: 'topics/get' },
  })
  .delete('/topics/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TopicsModel.topicsRemoveParams,
    response: { 200: 'RemoveTopicResponseSuccess' },
    detail: { tags: ['Topics'], summary: 'Remove an existing topic', operationId: 'topics/remove' },
  })
  .patch('/topics/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: TopicsModel.topicsUpdateParams,
    body: 'UpdateTopicOptions',
    response: { 200: 'UpdateTopicResponseSuccess' },
    detail: { tags: ['Topics'], summary: 'Update an existing topic', operationId: 'topics/update' },
  })
