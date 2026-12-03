import { Elysia, t } from 'elysia'
import { PlayWPSchema, PregameWPSchema } from '../../components/schemas'
import { MetricsModel } from './model'

export const metrics = new Elysia()
  .model({ PlayWP: PlayWPSchema, PregameWP: PregameWPSchema })
  .get('/metrics/wp', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getWinProbabilityDataQuery,
    response: { 200: MetricsModel.getWinProbabilityDataResponse200, 400: t.Void() },
    detail: {
      tags: ['metrics'],
      summary: 'Win probability chart data',
      description: 'Win probability data',
      operationId: 'getWinProbabilityData',
    },
  })
  .get('/metrics/wp/pregame', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.getPregameWinProbabilitiesQuery,
    response: { 200: MetricsModel.getPregameWinProbabilitiesResponse200, 400: t.Void() },
    detail: {
      tags: ['metrics'],
      summary: 'Pregame win probability data',
      description: 'Pregame win probabilities',
      operationId: 'getPregameWinProbabilities',
    },
  })
