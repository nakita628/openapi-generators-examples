import { Elysia } from 'elysia'
import {
  ClickModelSchema,
  ClickModelPgSchema,
  ClicksFilterModelSchema,
  GetClicksModelSchema,
} from '../../components/schemas'
import { ClicksModel } from './model'

export const clicks = new Elysia()
  .model({
    ClickModel: ClickModelSchema,
    ClickModelPg: ClickModelPgSchema,
    ClicksFilterModel: ClicksFilterModelSchema,
    GetClicksModel: GetClicksModelSchema,
  })
  .get('/clicks', ({ query }) => { throw new Error('Not implemented') }, {
    query: ClicksModel.GetClicksQuery,
    response: { 200: 'GetClicksModel' },
    detail: {
      tags: ['Click'],
      summary: 'Get clicks',
      description:
        'Retrieve the raw click data for your account. Clicks are retrieved by creation date in descending order. \n\n If there are more results than the limit for the request the response will return you a value in lastId property you can specify it in the continueFrom query parameter to get the next batch of records.',
      operationId: 'GetClicks',
      security: [{ ApiKeyAuth: [] }],
    },
  })
  .post('/clicks/pg', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'ClicksFilterModel',
    response: { 200: 'ClickModelPg' },
    detail: {
      tags: ['Statistics'],
      summary: 'Get clicks statistics',
      description:
        'Retrieve the raw click statistics for your account. Clicks are retrieved by creation date in descending order.',
      operationId: 'GetStatistics',
      security: [{ ApiKeyAuth: [] }],
    },
  })
