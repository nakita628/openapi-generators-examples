import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const tftHandler = new Hono()
  .get(
    '/tft/league/v1/by-puuid/:puuid',
    tbValidator('param', Type.Object({ puuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/challenger',
    tbValidator(
      'query',
      Type.Object({
        queue: Type.Optional(
          Type.Union([Type.Literal('RANKED_TFT'), Type.Literal('RANKED_TFT_DOUBLE_UP')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/entries/:tier/:division',
    tbValidator(
      'param',
      Type.Object({
        tier: Type.Union([
          Type.Literal('DIAMOND'),
          Type.Literal('EMERALD'),
          Type.Literal('PLATINUM'),
          Type.Literal('GOLD'),
          Type.Literal('SILVER'),
          Type.Literal('BRONZE'),
          Type.Literal('IRON'),
        ]),
        division: Type.Union([
          Type.Literal('I'),
          Type.Literal('II'),
          Type.Literal('III'),
          Type.Literal('IV'),
        ]),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        queue: Type.Optional(
          Type.Union([Type.Literal('RANKED_TFT'), Type.Literal('RANKED_TFT_DOUBLE_UP')]),
        ),
        page: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/grandmaster',
    tbValidator(
      'query',
      Type.Object({
        queue: Type.Optional(
          Type.Union([Type.Literal('RANKED_TFT'), Type.Literal('RANKED_TFT_DOUBLE_UP')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/master',
    tbValidator(
      'query',
      Type.Object({
        queue: Type.Optional(
          Type.Union([Type.Literal('RANKED_TFT'), Type.Literal('RANKED_TFT_DOUBLE_UP')]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/league/v1/rated-ladders/:queue/top',
    tbValidator('param', Type.Object({ queue: Type.Literal('RANKED_TFT_TURBO') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/match/v1/matches/by-puuid/:puuid/ids',
    tbValidator('param', Type.Object({ puuid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        start: Type.Optional(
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
        endTime: Type.Optional(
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
        startTime: Type.Optional(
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
        count: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tft/match/v1/matches/:matchId',
    tbValidator('param', Type.Object({ matchId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tft/status/v1/platform-data', (c) => { throw new Error('Not implemented') })
  .get(
    '/tft/summoner/v1/summoners/by-puuid/:encryptedPUUID',
    tbValidator('param', Type.Object({ encryptedPUUID: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tft/summoner/v1/summoners/me', (c) => { throw new Error('Not implemented') })
