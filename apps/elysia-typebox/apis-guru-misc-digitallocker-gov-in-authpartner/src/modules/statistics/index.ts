import { Elysia } from 'elysia'
import { GetStatisticsResponseSchema } from '../../components/schemas'
import { StatisticsModel } from './model'

export const statistics = new Elysia()
  .model({ GetStatisticsResponse: GetStatisticsResponseSchema })
  .post('/statistics/1/counts', ({ body }) => { throw new Error('Not implemented') }, {
    body: StatisticsModel.GetStatisticsIdBody,
    response: {
      200: 'GetStatisticsResponse',
      400: StatisticsModel.GetStatisticsIdResponse400,
      401: StatisticsModel.GetStatisticsIdResponse401,
      500: StatisticsModel.GetStatisticsIdResponse500,
    },
    detail: {
      tags: ['DigiLocker Meta APIs'],
      summary: 'Get Statistics',
      description:
        'Returns DigiLocker statistics such as the count of users, authentic documents, issuers and requesters as on a specific date.',
      operationId: 'Get Statistics id',
      security: [{ oauthsecurity: [] }],
    },
  })
