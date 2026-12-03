import { Elysia, t } from 'elysia'
import { RecommendationsModel } from './model'

export const recommendations = new Elysia()
  .get('/recommendations/movies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RecommendationsModel.GetMovieRecommendationsQuery,
    headers: RecommendationsModel.GetMovieRecommendationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Recommendations'],
      summary: 'Get movie recommendations',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info\n\nMovie recommendations for a user. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page. Set `ignore_collected=true` to filter out movies the user has already collected or `ignore_watchlisted=true` to filter out movies the user has already watchlisted.',
      operationId: 'Get movie recommendations',
      security: [{ oauth2: [] }],
    },
  })
  .delete('/recommendations/movies/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RecommendationsModel.HideAMovieRecommendationParams,
    headers: RecommendationsModel.HideAMovieRecommendationHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Recommendations'],
      summary: 'Hide a movie recommendation',
      description:
        '#### &#128274; OAuth Required\n\nHide a movie from getting recommended anymore.',
      operationId: 'Hide a movie recommendation',
      security: [{ oauth2: [] }],
    },
  })
  .get('/recommendations/shows', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: RecommendationsModel.GetShowRecommendationsQuery,
    headers: RecommendationsModel.GetShowRecommendationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: ['Recommendations'],
      summary: 'Get show recommendations',
      description:
        '#### &#128274; OAuth Required &#10024; Extended Info\n\nTV show recommendations for a user. By default, `10` results are returned. You can send a `limit` to get up to `100` results per page. Set `ignore_collected=true` to filter out shows the user has already collected or `ignore_watchlisted=true` to filter out shows the user has already watchlisted.',
      operationId: 'Get show recommendations',
      security: [{ oauth2: [] }],
    },
  })
  .delete('/recommendations/shows/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: RecommendationsModel.HideAShowRecommendationParams,
    headers: RecommendationsModel.HideAShowRecommendationHeaders,
    response: { 204: t.Void() },
    detail: {
      tags: ['Recommendations'],
      summary: 'Hide a show recommendation',
      description: '#### &#128274; OAuth Required\n\nHide a show from getting recommended anymore.',
      operationId: 'Hide a show recommendation',
      security: [{ oauth2: [] }],
    },
  })
