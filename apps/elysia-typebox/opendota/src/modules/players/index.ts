import { Elysia, t } from 'elysia'
import { PlayersModel } from './model'

export const players = new Elysia()
  .get('/players/:account_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_idParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}',
      description: 'Player data',
      operationId: 'get_players_by_account_id',
    },
  })
  .get('/players/:account_id/wl', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_select_wlParams,
    query: PlayersModel.get_players_by_account_id_select_wlQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/wl',
      description: 'Win/Loss count',
      operationId: 'get_players_by_account_id_select_wl',
    },
  })
  .get('/players/:account_id/recentMatches', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_select_recent_matchesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/recentMatches',
      description: 'Recent matches played (limited number of results)',
      operationId: 'get_players_by_account_id_select_recent_matches',
    },
  })
  .get('/players/:account_id/matches', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_select_matchesParams,
    query: PlayersModel.get_players_by_account_id_select_matchesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/matches',
      description: 'Matches played (full history, and supports column selection)',
      operationId: 'get_players_by_account_id_select_matches',
    },
  })
  .get('/players/:account_id/heroes', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_select_heroesParams,
    query: PlayersModel.get_players_by_account_id_select_heroesQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/heroes',
      description: 'Heroes played',
      operationId: 'get_players_by_account_id_select_heroes',
    },
  })
  .get('/players/:account_id/peers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_select_peersParams,
    query: PlayersModel.get_players_by_account_id_select_peersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/peers',
      description: 'Players played with',
      operationId: 'get_players_by_account_id_select_peers',
    },
  })
  .get('/players/:account_id/pros', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_select_prosParams,
    query: PlayersModel.get_players_by_account_id_select_prosQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/pros',
      description: 'Pro players played with',
      operationId: 'get_players_by_account_id_select_pros',
    },
  })
  .get('/players/:account_id/totals', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_select_totalsParams,
    query: PlayersModel.get_players_by_account_id_select_totalsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/totals',
      description: 'Totals in stats',
      operationId: 'get_players_by_account_id_select_totals',
    },
  })
  .get('/players/:account_id/counts', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_select_countsParams,
    query: PlayersModel.get_players_by_account_id_select_countsQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/counts',
      description: 'Counts in categories',
      operationId: 'get_players_by_account_id_select_counts',
    },
  })
  .get('/players/:account_id/histograms/:field', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_histograms_by_fieldParams,
    query: PlayersModel.get_players_by_account_id_histograms_by_fieldQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/histograms',
      description: 'Distribution of matches in a single stat',
      operationId: 'get_players_by_account_id_histograms_by_field',
    },
  })
  .get('/players/:account_id/wardmap', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_select_wardmapParams,
    query: PlayersModel.get_players_by_account_id_select_wardmapQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/wardmap',
      description: 'Wards placed in matches played',
      operationId: 'get_players_by_account_id_select_wardmap',
    },
  })
  .get('/players/:account_id/wordcloud', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_select_wordcloudParams,
    query: PlayersModel.get_players_by_account_id_select_wordcloudQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/wordcloud',
      description: 'Words said/read in matches played',
      operationId: 'get_players_by_account_id_select_wordcloud',
    },
  })
  .get('/players/:account_id/ratings', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_select_ratingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/ratings',
      description: 'Returns a history of the player rank tier/medal changes (replaces MMR)',
      operationId: 'get_players_by_account_id_select_ratings',
    },
  })
  .get('/players/:account_id/rankings', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.get_players_by_account_id_select_rankingsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'GET /players/{account_id}/rankings',
      description: 'Player hero rankings',
      operationId: 'get_players_by_account_id_select_rankings',
    },
  })
  .post('/players/:account_id/refresh', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.post_refreshParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['players'],
      summary: 'POST /players/{account_id}/refresh',
      description: 'Refresh player match history (up to 500), medal (rank), and profile name',
      operationId: 'post_refresh',
    },
  })
