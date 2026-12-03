import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  LorDeckV1DeckDtoSchema,
  LorDeckV1NewDeckDtoSchema,
  LorInventoryV1CardDtoSchema,
  LorMatchV1MatchDtoSchema,
  LorRankedV1LeaderboardDtoSchema,
  LorStatusV1PlatformDataDtoSchema,
} from '../components'

export const lorHandler = new Hono()
  .get(
    '/lor/deck/v1/decks/me',
    describeRoute({
      tags: ['lor-deck-v1'],
      summary: "Get a list of the calling user's decks.",
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lor-deck-v1/GET_getDecks',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(LorDeckV1DeckDtoSchema))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lor-deck-v1.getDecks',
      security: [{ rso: ['openid'] }],
      description: "Get a list of the calling user's decks.",
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lor/deck/v1/decks/me',
    describeRoute({
      tags: ['lor-deck-v1'],
      summary: 'Create a new deck for the calling user.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lor-deck-v1/POST_createDeck',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.String)) },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lor-deck-v1.createDeck',
      security: [{ rso: ['openid'] }],
      description: 'Create a new deck for the calling user.',
    }),
    validator('json', Schema.toStandardSchemaV1(LorDeckV1NewDeckDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lor/inventory/v1/cards/me',
    describeRoute({
      tags: ['lor-inventory-v1'],
      summary: 'Return a list of cards owned by the calling user.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lor-inventory-v1/GET_getCards',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(LorInventoryV1CardDtoSchema)),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lor-inventory-v1.getCards',
      security: [{ rso: ['openid'] }],
      description: 'Return a list of cards owned by the calling user.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lor/match/v1/matches/by-puuid/:puuid/ids',
    describeRoute({
      tags: ['lor-match-v1'],
      summary: 'Get a list of match ids by PUUID',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lor-match-v1/GET_getMatchIdsByPUUID',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(Schema.String))),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lor-match-v1.getMatchIdsByPUUID',
      description: 'Get a list of match ids by PUUID',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lor/match/v1/matches/:matchId',
    describeRoute({
      tags: ['lor-match-v1'],
      summary: 'Get match by id',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lor-match-v1/GET_getMatch',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LorMatchV1MatchDtoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lor-match-v1.getMatch',
      description: 'Get match by id',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ matchId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lor/ranked/v1/leaderboards',
    describeRoute({
      tags: ['lor-ranked-v1'],
      summary: 'Get the players in Master tier.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lor-ranked-v1/GET_getLeaderboards',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LorRankedV1LeaderboardDtoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lor-ranked-v1.getLeaderboards',
      description: 'Get the players in Master tier.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lor/status/v1/platform-data',
    describeRoute({
      tags: ['lor-status-v1'],
      summary: 'Get Legends of Runeterra status for the given platform.',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#lor-status-v1/GET_getPlatformData',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(LorStatusV1PlatformDataDtoSchema)),
            },
          },
        },
        '400': { description: 'Bad request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Data not found' },
        '405': { description: 'Method not allowed' },
        '415': { description: 'Unsupported media type' },
        '429': { description: 'Rate limit exceeded' },
        '500': { description: 'Internal server error' },
        '502': { description: 'Bad gateway' },
        '503': { description: 'Service unavailable' },
        '504': { description: 'Gateway timeout' },
      },
      operationId: 'lor-status-v1.getPlatformData',
      description: 'Get Legends of Runeterra status for the given platform.',
    }),
    (c) => { throw new Error('Not implemented') },
  )
