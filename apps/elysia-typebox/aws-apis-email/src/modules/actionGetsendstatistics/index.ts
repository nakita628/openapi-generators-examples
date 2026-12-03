import { Elysia, t } from 'elysia'
import { ActionGetsendstatisticsModel } from './model'

export const actionGetsendstatistics = new Elysia()
  .get('/#Action=GetSendStatistics', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsendstatisticsModel.GET_GetSendStatisticsQuery,
    headers: ActionGetsendstatisticsModel.GET_GetSendStatisticsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Provides sending statistics for the current AWS Region. The result is a list of data points, representing the last two weeks of sending activity. Each data point in the list contains statistics for a 15-minute period of time.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_GetSendStatistics',
    },
  })
  .post('/#Action=GetSendStatistics', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetsendstatisticsModel.POST_GetSendStatisticsQuery,
    headers: ActionGetsendstatisticsModel.POST_GetSendStatisticsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Provides sending statistics for the current AWS Region. The result is a list of data points, representing the last two weeks of sending activity. Each data point in the list contains statistics for a 15-minute period of time.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_GetSendStatistics',
    },
  })
