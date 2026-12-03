import { Elysia, t } from 'elysia'
import {
  ConferenceSPRatingSchema,
  TeamEloRatingSchema,
  TeamSPRatingSchema,
  TeamSRSRatingSchema,
} from '../../components/schemas'
import { RatingsModel } from './model'

export const ratings = new Elysia()
  .model({
    ConferenceSPRating: ConferenceSPRatingSchema,
    TeamEloRating: TeamEloRatingSchema,
    TeamSPRating: TeamSPRatingSchema,
    TeamSRSRating: TeamSRSRatingSchema,
  })
  .get('/ratings/elo', ({ query }) => { throw new Error('Not implemented') }, {
    query: RatingsModel.getEloRatingsQuery,
    response: { 200: RatingsModel.getEloRatingsResponse200, 400: t.Void() },
    detail: {
      tags: ['ratings'],
      summary: 'Historical Elo ratings',
      description: 'Elo rating data',
      operationId: 'getEloRatings',
    },
  })
  .get('/ratings/sp', ({ query }) => { throw new Error('Not implemented') }, {
    query: RatingsModel.getSPRatingsQuery,
    response: { 200: RatingsModel.getSPRatingsResponse200, 400: t.Void() },
    detail: {
      tags: ['ratings'],
      summary: 'Historical SP+ ratings',
      description: 'SP+ rating data',
      operationId: 'getSPRatings',
    },
  })
  .get('/ratings/sp/conferences', ({ query }) => { throw new Error('Not implemented') }, {
    query: RatingsModel.getConferenceSPRatingsQuery,
    response: { 200: RatingsModel.getConferenceSPRatingsResponse200, 400: t.Void() },
    detail: {
      tags: ['ratings'],
      summary: 'Historical SP+ ratings by conference',
      description: 'Get average SP+ historical rating data by conference',
      operationId: 'getConferenceSPRatings',
    },
  })
  .get('/ratings/srs', ({ query }) => { throw new Error('Not implemented') }, {
    query: RatingsModel.getSRSRatingsQuery,
    response: { 200: RatingsModel.getSRSRatingsResponse200, 400: t.Void() },
    detail: {
      tags: ['ratings'],
      summary: 'Historical SRS ratings',
      description: 'SRS rating data (requires either a year or team specified)',
      operationId: 'getSRSRatings',
    },
  })
