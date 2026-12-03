import { Elysia, t } from 'elysia'
import {
  MatchSchema,
  MatchSimpleSchema,
  MatchAllianceSchema,
  ZebraSchema,
  ZebraTeamSchema,
} from '../../components/schemas'
import { MatchModel } from './model'

export const match = new Elysia()
  .model({
    Match: MatchSchema,
    MatchSimple: MatchSimpleSchema,
    MatchAlliance: MatchAllianceSchema,
    Zebra: ZebraSchema,
    ZebraTeam: ZebraTeamSchema,
  })
  .get('/match/:match_key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MatchModel.getMatchParams,
    headers: MatchModel.getMatchHeaders,
    response: { 200: 'Match', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['match'],
      description: 'Gets a `Match` object for the given match key.',
      operationId: 'getMatch',
      security: [{ apiKey: [] }],
    },
  })
  .get('/match/:match_key/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MatchModel.getMatchSimpleParams,
    headers: MatchModel.getMatchSimpleHeaders,
    response: { 200: 'MatchSimple', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['match'],
      description: 'Gets a short-form `Match` object for the given match key.',
      operationId: 'getMatchSimple',
      security: [{ apiKey: [] }],
    },
  })
  .get('/match/:match_key/timeseries', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MatchModel.getMatchTimeseriesParams,
    headers: MatchModel.getMatchTimeseriesHeaders,
    response: { 200: MatchModel.getMatchTimeseriesResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['match'],
      description:
        'Gets an array of game-specific Match Timeseries objects for the given match key or an empty array if not available.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This endpoint and corresponding data models are under *active development* and may change at any time, including in breaking ways.',
      operationId: 'getMatchTimeseries',
      security: [{ apiKey: [] }],
    },
  })
  .get('/match/:match_key/zebra_motionworks', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: MatchModel.getMatchZebraParams,
    headers: MatchModel.getMatchZebraHeaders,
    response: { 200: 'Zebra', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['match'],
      description: 'Gets Zebra MotionWorks data for a Match for the given match key.',
      operationId: 'getMatchZebra',
      security: [{ apiKey: [] }],
    },
  })
