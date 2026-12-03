import { Elysia, t } from 'elysia'
import {
  BulkResponseSchema,
  EpisodeSchema,
  MarkTypeSchema,
  MarkedEpisodeSchema,
} from '../../components/schemas'
import { ScrobbleModel } from './model'

export const scrobble = new Elysia()
  .model({
    BulkResponse: BulkResponseSchema,
    Episode: EpisodeSchema,
    MarkType: MarkTypeSchema,
    MarkedEpisode: MarkedEpisodeSchema,
  })
  .post('/scrobble/episodes', ({ body }) => { throw new Error('Not implemented') }, {
    body: ScrobbleModel.postScrobbleEpisodesBody,
    response: { 200: 'BulkResponse', 207: 'BulkResponse', 422: 'BulkResponse' },
    detail: {
      tags: ['scrobbling'],
      summary: 'Mark episodes as acquired or watched based on their IDs',
      description: 'This endpoint can be used by all users, even without premium',
      operationId: 'postScrobbleEpisodes',
    },
  })
  .put('/scrobble/episodes/:episode_id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ScrobbleModel.putScrobbleEpisodesByEpisode_idParams,
    body: 'MarkedEpisode',
    response: { 200: 'MarkedEpisode', 404: t.Void(), 422: t.Void() },
    detail: {
      tags: ['scrobbling'],
      summary: 'Mark an episode as acquired or watched based on its ID',
      description: 'This endpoint can be used by all users, even without premium',
      operationId: 'putScrobbleEpisodesByEpisode_id',
    },
  })
  .post('/scrobble/shows', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ScrobbleModel.postScrobbleShowsQuery,
    body: ScrobbleModel.postScrobbleShowsBody,
    response: { 200: 'BulkResponse', 207: 'BulkResponse', 422: 'BulkResponse' },
    detail: {
      tags: ['scrobbling'],
      summary: 'Mark episodes within a show as acquired or watched based on their attributes',
      description:
        'To specify a show, supply either `tvmaze_id`, `thetvdb_id` or `imdb_id`. To specify an episode, supply either both `season` and `episode`, or `airdate`.\n\nThis endpoint can be used by all users, even without premium.\n',
      operationId: 'postScrobbleShows',
    },
  })
  .get('/scrobble/shows/:show_id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ScrobbleModel.getScrobbleShowsByShow_idParams,
    query: ScrobbleModel.getScrobbleShowsByShow_idQuery,
    response: { 200: ScrobbleModel.getScrobbleShowsByShow_idResponse200 },
    detail: {
      tags: ['scrobbling'],
      summary: 'List watched and acquired episodes for a show',
      description: 'This endpoint can be used by all users, even without premium',
      operationId: 'getScrobbleShowsByShow_id',
    },
  })
