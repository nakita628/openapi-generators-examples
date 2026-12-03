import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountV1AccountDtoSchema,
  AccountV1AccountRegionDTOSchema,
  AccountV1ActiveShardDtoSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': { schema: resolver(toStandardSchemaV1(AccountV1AccountDtoSchema)) },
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
    validator('param', toStandardSchemaV1(Type.Object({ puuid: Type.String() }))),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AccountV1AccountDtoSchema)) },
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
      toStandardSchemaV1(Type.Object({ tagLine: Type.String(), gameName: Type.String() })),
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
            'application/json': { schema: resolver(toStandardSchemaV1(AccountV1AccountDtoSchema)) },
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
              schema: resolver(toStandardSchemaV1(AccountV1ActiveShardDtoSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          game: Type.Union([Type.Literal('val'), Type.Literal('lor'), Type.Literal('2xko')]),
          puuid: Type.String(),
        }),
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
              schema: resolver(toStandardSchemaV1(AccountV1AccountRegionDTOSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          puuid: Type.String(),
          game: Type.Union([Type.Literal('lol'), Type.Literal('tft')]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
