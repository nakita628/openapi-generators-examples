import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  AccountV1AccountDtoSchema,
  AccountV1AccountRegionDTOSchema,
  AccountV1ActiveShardDtoSchema,
} from '../components'

export const riotHandler = new Hono()
  .get(
    '/riot/account/v1/accounts/by-puuid/:puuid',
    describeRoute({
      tags: ['account-v1'],
      summary: 'Get account by puuid',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#account-v1/GET_getByPuuid',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountV1AccountDtoSchema)),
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
      operationId: 'account-v1.getByPuuid',
      description: 'Get account by puuid',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ puuid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/accounts/by-riot-id/:gameName/:tagLine',
    describeRoute({
      tags: ['account-v1'],
      summary: 'Get account by riot id',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#account-v1/GET_getByRiotId',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountV1AccountDtoSchema)),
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
      operationId: 'account-v1.getByRiotId',
      description: 'Get account by riot id',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ tagLine: Schema.String, gameName: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/accounts/me',
    describeRoute({
      tags: ['account-v1'],
      summary: 'Get account by access token',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#account-v1/GET_getByAccessToken',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountV1AccountDtoSchema)),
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
      operationId: 'account-v1.getByAccessToken',
      security: [{ rso: ['openid'] }],
      description: 'Get account by access token',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/active-shards/by-game/:game/by-puuid/:puuid',
    describeRoute({
      tags: ['account-v1'],
      summary: 'Get active shard for a player',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#account-v1/GET_getActiveShard',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountV1ActiveShardDtoSchema)),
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
      operationId: 'account-v1.getActiveShard',
      description: 'Get active shard for a player',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ game: Schema.Literals(['val', 'lor', '2xko']), puuid: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riot/account/v1/region/by-game/:game/by-puuid/:puuid',
    describeRoute({
      tags: ['account-v1'],
      summary: 'Get active region (lol and tft)',
      externalDocs: {
        description: 'Official API Reference',
        url: 'https://developer.riotgames.com/api-methods/#account-v1/GET_getActiveRegion',
      },
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountV1AccountRegionDTOSchema)),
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
      operationId: 'account-v1.getActiveRegion',
      description: 'Get active region (lol and tft)',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ puuid: Schema.String, game: Schema.Literals(['lol', 'tft']) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
