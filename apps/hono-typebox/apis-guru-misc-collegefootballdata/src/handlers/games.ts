import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const gamesHandler = new Hono()
  .get(
    '/games',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/media',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/players',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/teams',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/games/weather',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
