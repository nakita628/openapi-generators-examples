import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const valHandler = new Hono()
  .get(
    '/val/match/console/v1/matches/:matchId',
    tbValidator('param', Type.Object({ matchId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/console/v1/matchlists/by-puuid/:puuid',
    tbValidator('param', Type.Object({ puuid: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        platformType: Type.Union([Type.Literal('playstation'), Type.Literal('xbox')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/console/v1/recent-matches/by-queue/:queue',
    tbValidator(
      'param',
      Type.Object({
        queue: Type.Union([
          Type.Literal('console_unrated'),
          Type.Literal('console_swiftplay'),
          Type.Literal('console_hurm'),
          Type.Literal('console_deathmatch'),
          Type.Literal('console_competitive'),
          Type.Literal('console_skirmish2v2'),
          Type.Literal('console_skirmishascension1v1'),
          Type.Literal('console_skirmishascension2v2'),
          Type.Literal('console_abilitydraftarena'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/console/ranked/v1/leaderboards/by-act/:actId',
    tbValidator('param', Type.Object({ actId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        platformType: Type.Union([Type.Literal('playstation'), Type.Literal('xbox')]),
        startIndex: Type.Optional(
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
        size: Type.Optional(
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
    '/val/content/v1/contents',
    tbValidator('query', Type.Object({ locale: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/v1/matches/:matchId',
    tbValidator('param', Type.Object({ matchId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/v1/matchlists/by-puuid/:puuid',
    tbValidator('param', Type.Object({ puuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/match/v1/recent-matches/by-queue/:queue',
    tbValidator(
      'param',
      Type.Object({
        queue: Type.Union([
          Type.Literal('competitive'),
          Type.Literal('unrated'),
          Type.Literal('spikerush'),
          Type.Literal('tournamentmode'),
          Type.Literal('deathmatch'),
          Type.Literal('onefa'),
          Type.Literal('ggteam'),
          Type.Literal('hurm'),
          Type.Literal('swiftplay'),
          Type.Literal('skirmish2v2'),
          Type.Literal('skirmishascension1v1'),
          Type.Literal('skirmishascension2v2'),
          Type.Literal('test'),
          Type.Literal('abilitydraftarena'),
        ]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/val/ranked/v1/leaderboards/by-act/:actId',
    tbValidator('param', Type.Object({ actId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        size: Type.Optional(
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
        startIndex: Type.Optional(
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
  .get('/val/status/v1/platform-data', (c) => { throw new Error('Not implemented') })
