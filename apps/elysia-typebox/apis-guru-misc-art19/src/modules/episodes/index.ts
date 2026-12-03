import { Elysia, t } from 'elysia'
import { EpisodesModel } from './model'

export const episodes = new Elysia()
  .get('/episodes', ({ query }) => { throw new Error('Not implemented') }, {
    query: EpisodesModel.getEpisodesQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Episode'],
      summary: 'Get a list of episodes',
      description:
        'One initial filter must be provided (`ids`, `series_id`, or `season_id`), otherwise a `400 Bad Request` response\nwill be returned. Additional filters are allowed.\n\nThis API will only return episodes that your credential has permission to access, which may not be exclusive to\nyour account, depending on the filter(s) being used. Be careful to filter the results as needed.\n',
      operationId: 'getEpisodes',
      security: [{ api_key: [] }],
    },
  })
  .get('/episodes/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EpisodesModel.getEpisodesByIdParams,
    response: {
      200: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Episode'],
      summary: 'Get a specific episode',
      operationId: 'getEpisodesById',
      security: [{ api_key: [] }],
    },
  })
  .get('/episodes/:id/next_sibling', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpisodesModel.getEpisodesByIdNext_siblingParams,
    query: EpisodesModel.getEpisodesByIdNext_siblingQuery,
    response: {
      200: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Episode'],
      summary: 'Get the episode released right after the specified one',
      operationId: 'getEpisodesByIdNext_sibling',
      security: [{ api_key: [] }],
    },
  })
  .get('/episodes/:id/previous_sibling', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EpisodesModel.getEpisodesByIdPrevious_siblingParams,
    query: EpisodesModel.getEpisodesByIdPrevious_siblingQuery,
    response: {
      200: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      406: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['Episode'],
      summary: 'Get the episode released right before the specified one',
      operationId: 'getEpisodesByIdPrevious_sibling',
      security: [{ api_key: [] }],
    },
  })
