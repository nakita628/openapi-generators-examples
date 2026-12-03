import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  GameSchema,
  GameMediaSchema,
  GameWeatherSchema,
  PlayerGameSchema,
  TeamGameSchema,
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

export const gamesHandler = new Hono()
  .get(
    '/games',
    describeRoute({
      description: 'Get game results',
      operationId: 'getGames',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(GameSchema))) },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Games and results',
      tags: ['games'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1869,
              () => 'must be >= 1869',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          week: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 16,
                () => 'must be <= 16',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          seasonType: Type.Optional(Type.String({ default: 'regular' })),
          team: Type.Optional(Type.String()),
          home: Type.Optional(Type.String()),
          away: Type.Optional(Type.String()),
          conference: Type.Optional(Type.String()),
          division: Type.Optional(Type.String()),
          id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/media',
    describeRoute({
      description: 'Game media information (TV, radio, etc)',
      operationId: 'getGameMedia',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GameMediaSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Game media information and schedules',
      tags: ['games'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 2001,
              () => 'must be >= 2001',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          week: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 16,
                () => 'must be <= 16',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          seasonType: Type.Optional(Type.String()),
          team: Type.Optional(Type.String()),
          conference: Type.Optional(Type.String()),
          mediaType: Type.Optional(Type.String()),
          classification: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/players',
    describeRoute({
      description: 'Player stats broken down by game',
      operationId: 'getPlayerGameStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(PlayerGameSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Player game stats',
      tags: ['games'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 2001,
              () => 'must be >= 2001',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          week: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 16,
                () => 'must be <= 16',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          seasonType: Type.Optional(Type.String({ default: 'regular' })),
          team: Type.Optional(Type.String()),
          conference: Type.Optional(Type.String()),
          category: Type.Optional(Type.String()),
          gameId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/teams',
    describeRoute({
      description: 'Team stats broken down by game',
      operationId: 'getTeamGameStats',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(TeamGameSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Team game stats',
      tags: ['games'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          year: Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 2001,
              () => 'must be >= 2001',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          week: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 16,
                () => 'must be <= 16',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          seasonType: Type.Optional(Type.String({ default: 'regular' })),
          team: Type.Optional(Type.String()),
          conference: Type.Optional(Type.String()),
          gameId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          classification: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/weather',
    describeRoute({
      description: 'Weather information for the hour of kickoff',
      operationId: 'getGameWeather',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(GameWeatherSchema))),
            },
          },
          description: 'successful operation',
        },
        '400': { description: 'error' },
      },
      summary: 'Game weather information (Patreon only)',
      tags: ['games'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          gameId: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          year: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 2001,
                () => 'must be >= 2001',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          week: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 16,
                () => 'must be <= 16',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          seasonType: Type.Optional(Type.String()),
          team: Type.Optional(Type.String()),
          conference: Type.Optional(Type.String()),
          classification: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
