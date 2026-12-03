import { Elysia } from 'elysia'
import { ActivitiesSchema, ActivitySchema, ErrorSchema } from '../../components/schemas'
import { HistoryModel } from './model'

export const history = new Elysia()
  .model({ Activities: ActivitiesSchema, Activity: ActivitySchema, Error: ErrorSchema })
  .get('/history', ({ query }) => { throw new Error('Not implemented') }, {
    query: HistoryModel.getHistoryQuery,
    response: { 200: 'Activities', default: 'Error' },
    detail: {
      tags: ['User'],
      summary: 'User Activity',
      description:
        "The User Activity endpoint returns data about a user's lifetime activity with Uber. The response will include pickup locations and times, dropoff locations and times, the distance of past requests, and information about which products were requested.<br><br>The history array in the response will have a maximum length based on the limit parameter. The response value count may exceed limit, therefore subsequent API requests may be necessary.",
      operationId: 'getHistory',
    },
  })
