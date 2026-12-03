import { Elysia, t } from 'elysia'
import {
  AccountV1AccountDtoSchema,
  AccountV1AccountRegionDTOSchema,
  AccountV1ActiveShardDtoSchema,
} from '../../components/schemas'
import { RiotModel } from './model'

export const riot = new Elysia()
  .model({
    AccountV1AccountDto: AccountV1AccountDtoSchema,
    AccountV1AccountRegionDTO: AccountV1AccountRegionDTOSchema,
    AccountV1ActiveShardDto: AccountV1ActiveShardDtoSchema,
  })
  .get('/riot/account/v1/accounts/by-puuid/:puuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RiotModel.accountV1GetByPuuidParams,
    response: {
      200: 'AccountV1AccountDto',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      429: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['account-v1'],
      summary: 'Get account by puuid',
      description: 'Get account by puuid',
      operationId: 'account-v1.getByPuuid',
    },
  })
  .get('/riot/account/v1/accounts/by-riot-id/:gameName/:tagLine', ({ params }) => { throw new Error('Not implemented') }, {
    params: RiotModel.accountV1GetByRiotIdParams,
    response: {
      200: 'AccountV1AccountDto',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      429: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['account-v1'],
      summary: 'Get account by riot id',
      description: 'Get account by riot id',
      operationId: 'account-v1.getByRiotId',
    },
  })
  .get('/riot/account/v1/accounts/me', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AccountV1AccountDto',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      429: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['account-v1'],
      summary: 'Get account by access token',
      description: 'Get account by access token',
      operationId: 'account-v1.getByAccessToken',
      security: [{ rso: ['openid'] }],
    },
  })
  .get('/riot/account/v1/active-shards/by-game/:game/by-puuid/:puuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RiotModel.accountV1GetActiveShardParams,
    response: {
      200: 'AccountV1ActiveShardDto',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      429: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['account-v1'],
      summary: 'Get active shard for a player',
      description: 'Get active shard for a player',
      operationId: 'account-v1.getActiveShard',
    },
  })
  .get('/riot/account/v1/region/by-game/:game/by-puuid/:puuid', ({ params }) => { throw new Error('Not implemented') }, {
    params: RiotModel.accountV1GetActiveRegionParams,
    response: {
      200: 'AccountV1AccountRegionDTO',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      415: t.Void(),
      429: t.Void(),
      500: t.Void(),
      502: t.Void(),
      503: t.Void(),
      504: t.Void(),
    },
    detail: {
      tags: ['account-v1'],
      summary: 'Get active region (lol and tft)',
      description: 'Get active region (lol and tft)',
      operationId: 'account-v1.getActiveRegion',
    },
  })
