import { Elysia, t } from 'elysia'
import {
  BadRequestSchema,
  NotFoundSchema,
  PaginationSchema,
  PaginationLinkSchema,
  PlayerSchema,
  PlayerCreationPayloadSchema,
  PlayerUpdatePayloadSchema,
  PlayerinputSchema,
  PlayersListResponseSchema,
} from '../../components/schemas'
import { PlayersModel } from './model'

export const players = new Elysia()
  .model({
    BadRequest: BadRequestSchema,
    NotFound: NotFoundSchema,
    Pagination: PaginationSchema,
    PaginationLink: PaginationLinkSchema,
    Player: PlayerSchema,
    PlayerCreationPayload: PlayerCreationPayloadSchema,
    PlayerUpdatePayload: PlayerUpdatePayloadSchema,
    Playerinput: PlayerinputSchema,
    PlayersListResponse: PlayersListResponseSchema,
  })
  .get('/players', ({ query }) => { throw new Error('Not implemented') }, {
    query: PlayersModel.GET_playersQuery,
    response: { 200: 'PlayersListResponse', 400: 'BadRequest' },
    detail: {
      tags: ['Players'],
      summary: 'List all players',
      description:
        'Retrieve a list of all the players you created, as well as details about each one.\nTutorials that use the [player endpoint](https://api.video/blog/endpoints/player).',
      operationId: 'GET_players',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/players', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlayerCreationPayload',
    response: { 201: 'Player' },
    detail: {
      tags: ['Players'],
      summary: 'Create a player',
      description: 'Create a player for your video, and customise it.',
      operationId: 'POST_players',
      security: [{ bearerAuth: [] }],
    },
  })
  .get('/players/:playerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.GETPlayersPlayerIdParams,
    response: { 200: 'Player', 404: 'NotFound' },
    detail: {
      tags: ['Players'],
      summary: 'Show a player',
      description:
        'Use a player ID to retrieve details about the player and display it for viewers.',
      operationId: 'GET_players-playerId',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/players/:playerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.DELETEPlayersPlayerIdParams,
    response: { 204: t.Void(), 404: 'NotFound' },
    detail: {
      tags: ['Players'],
      summary: 'Delete a player',
      description:
        'Delete a player if you no longer need it. You can delete any player that you have the player ID for.',
      operationId: 'DELETE_players-playerId',
      security: [{ bearerAuth: [] }],
    },
  })
  .patch('/players/:playerId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.PATCHPlayersPlayerIdParams,
    body: 'PlayerUpdatePayload',
    response: { 200: 'Player', 404: 'NotFound' },
    detail: {
      tags: ['Players'],
      summary: 'Update a player',
      description:
        'Use a player ID to update specific details for a player. NOTE: It may take up to 10 min before the new player configuration is available from our CDN.',
      operationId: 'PATCH_players-playerId',
      security: [{ bearerAuth: [] }],
    },
  })
  .post('/players/:playerId/logo', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.POSTPlayersPlayerIdLogoParams,
    body: PlayersModel.POSTPlayersPlayerIdLogoBody,
    response: { 201: 'Player', 400: 'BadRequest', 404: 'NotFound' },
    detail: {
      tags: ['Players'],
      summary: 'Upload a logo',
      description:
        'The uploaded image maximum size should be 200x100 and its weight should be 200KB.  It will be scaled down to 30px height and converted to PNG to be displayed in the player.',
      operationId: 'POST_players-playerId-logo',
      security: [{ bearerAuth: [] }],
    },
  })
  .delete('/players/:playerId/logo', ({ params }) => { throw new Error('Not implemented') }, {
    params: PlayersModel.DELETEPlayersPlayerIdLogoParams,
    response: { 204: PlayersModel.DELETEPlayersPlayerIdLogoResponse204, 404: 'NotFound' },
    detail: {
      tags: ['Players'],
      summary: 'Delete logo',
      operationId: 'DELETE_players-playerId-logo',
      security: [{ bearerAuth: [] }],
    },
  })
