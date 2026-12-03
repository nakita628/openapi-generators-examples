import { Elysia, t } from 'elysia'
import { HeroesModel } from './model'

export const heroes = new Elysia()
  .get('/heroes', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['heroes'],
      summary: 'GET /heroes',
      description: 'Get hero data',
      operationId: 'get_heroes',
    },
  })
  .get('/heroes/:hero_id/matches', ({ params }) => { throw new Error('Not implemented') }, {
    params: HeroesModel.get_heroes_by_hero_id_select_matchesParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['heroes'],
      summary: 'GET /heroes/{hero_id}/matches',
      description: 'Get recent matches with a hero',
      operationId: 'get_heroes_by_hero_id_select_matches',
    },
  })
  .get('/heroes/:hero_id/matchups', ({ params }) => { throw new Error('Not implemented') }, {
    params: HeroesModel.get_heroes_by_hero_id_select_matchupsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['heroes'],
      summary: 'GET /heroes/{hero_id}/matchups',
      description: 'Get results against other heroes for a hero',
      operationId: 'get_heroes_by_hero_id_select_matchups',
    },
  })
  .get('/heroes/:hero_id/durations', ({ params }) => { throw new Error('Not implemented') }, {
    params: HeroesModel.get_heroes_by_hero_id_select_durationsParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['heroes'],
      summary: 'GET /heroes/{hero_id}/durations',
      description: 'Get hero performance over a range of match durations',
      operationId: 'get_heroes_by_hero_id_select_durations',
    },
  })
  .get('/heroes/:hero_id/players', ({ params }) => { throw new Error('Not implemented') }, {
    params: HeroesModel.get_heroes_by_hero_id_select_playersParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['heroes'],
      summary: 'GET /heroes/{hero_id}/players',
      description: 'Get players who have played this hero',
      operationId: 'get_heroes_by_hero_id_select_players',
    },
  })
  .get('/heroes/:hero_id/itemPopularity', ({ params }) => { throw new Error('Not implemented') }, {
    params: HeroesModel.get_heroes_by_hero_id_select_item_popularityParams,
    response: { 200: t.Void() },
    detail: {
      tags: ['heroes'],
      summary: 'GET /heroes/{hero_id}/itemPopularity',
      description:
        'Get item popularity of hero categoried by start, early, mid and late game, analyzed from professional games',
      operationId: 'get_heroes_by_hero_id_select_item_popularity',
    },
  })
