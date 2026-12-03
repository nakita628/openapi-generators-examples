import { Elysia } from 'elysia'
import {
  GameSchema,
  GamePersonListSchema,
  GamePlatformMetacriticSchema,
  GameSingleSchema,
  GameStoreFullSchema,
  MovieSchema,
  ParentAchievementSchema,
  RedditSchema,
  ScreenShotSchema,
  TwitchSchema,
  YoutubeSchema,
} from '../../components/schemas'
import { GamesModel } from './model'

export const games = new Elysia()
  .model({
    Game: GameSchema,
    GamePersonList: GamePersonListSchema,
    GamePlatformMetacritic: GamePlatformMetacriticSchema,
    GameSingle: GameSingleSchema,
    GameStoreFull: GameStoreFullSchema,
    Movie: MovieSchema,
    ParentAchievement: ParentAchievementSchema,
    Reddit: RedditSchema,
    ScreenShot: ScreenShotSchema,
    Twitch: TwitchSchema,
    Youtube: YoutubeSchema,
  })
  .get('/games', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.games_listQuery,
    response: { 200: GamesModel.games_listResponse200 },
    detail: { tags: ['games'], summary: 'Get a list of games.', operationId: 'games_list' },
  })
  .get('/games/:game_pk/additions', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.games_additions_listParams,
    query: GamesModel.games_additions_listQuery,
    response: { 200: GamesModel.games_additions_listResponse200 },
    detail: {
      tags: ['games'],
      summary: "Get a list of DLC's for the game, GOTY and other editions, companion apps, etc.",
      operationId: 'games_additions_list',
    },
  })
  .get('/games/:game_pk/development-team', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesDevelopmentTeamListParams,
    query: GamesModel.gamesDevelopmentTeamListQuery,
    response: { 200: GamesModel.gamesDevelopmentTeamListResponse200 },
    detail: {
      tags: ['games'],
      summary: 'Get a list of individual creators that were part of the development team.',
      operationId: 'games_development-team_list',
    },
  })
  .get('/games/:game_pk/game-series', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesGameSeriesListParams,
    query: GamesModel.gamesGameSeriesListQuery,
    response: { 200: GamesModel.gamesGameSeriesListResponse200 },
    detail: {
      tags: ['games'],
      summary: 'Get a list of games that are part of the same series.',
      operationId: 'games_game-series_list',
    },
  })
  .get('/games/:game_pk/parent-games', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesParentGamesListParams,
    query: GamesModel.gamesParentGamesListQuery,
    response: { 200: GamesModel.gamesParentGamesListResponse200 },
    detail: {
      tags: ['games'],
      summary: "Get a list of parent games for DLC's and editions.",
      operationId: 'games_parent-games_list',
    },
  })
  .get('/games/:game_pk/screenshots', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.games_screenshots_listParams,
    query: GamesModel.games_screenshots_listQuery,
    response: { 200: GamesModel.games_screenshots_listResponse200 },
    detail: {
      tags: ['games'],
      summary: 'Get screenshots for the game.',
      operationId: 'games_screenshots_list',
    },
  })
  .get('/games/:game_pk/stores', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.games_stores_listParams,
    query: GamesModel.games_stores_listQuery,
    response: { 200: GamesModel.games_stores_listResponse200 },
    detail: {
      tags: ['games'],
      summary: 'Get links to the stores that sell the game.',
      operationId: 'games_stores_list',
    },
  })
  .get('/games/:game_pk', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamesModel.games_readParams,
    response: { 200: 'GameSingle' },
    detail: { tags: ['games'], summary: 'Get details of the game.', operationId: 'games_read' },
  })
  .get('/games/:game_pk/achievements', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamesModel.games_achievements_readParams,
    response: { 200: 'ParentAchievement' },
    detail: {
      tags: ['games'],
      summary: 'Get a list of game achievements.',
      operationId: 'games_achievements_read',
    },
  })
  .get('/games/:game_pk/movies', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamesModel.games_movies_readParams,
    response: { 200: 'Movie' },
    detail: {
      tags: ['games'],
      summary: 'Get a list of game trailers.',
      operationId: 'games_movies_read',
    },
  })
  .get('/games/:game_pk/reddit', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamesModel.games_reddit_readParams,
    response: { 200: 'Reddit' },
    detail: {
      tags: ['games'],
      summary: "Get a list of most recent posts from the game's subreddit.",
      operationId: 'games_reddit_read',
    },
  })
  .get('/games/:game_pk/suggested', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamesModel.games_suggested_readParams,
    response: { 200: 'GameSingle' },
    detail: {
      tags: ['games'],
      summary:
        'Get a list of visually similar games, available only for business and enterprise API users.',
      operationId: 'games_suggested_read',
    },
  })
  .get('/games/:game_pk/twitch', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamesModel.games_twitch_readParams,
    response: { 200: 'Twitch' },
    detail: {
      tags: ['games'],
      summary:
        'Get streams on Twitch associated with the game, available only for business and enterprise API users.',
      operationId: 'games_twitch_read',
    },
  })
  .get('/games/:game_pk/youtube', ({ params }) => { throw new Error('Not implemented') }, {
    params: GamesModel.games_youtube_readParams,
    response: { 200: 'Youtube' },
    detail: {
      tags: ['games'],
      summary:
        'Get videos from YouTube associated with the game, available only for business and enterprise API users.',
      operationId: 'games_youtube_read',
    },
  })
