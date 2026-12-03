import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  LeagueModifiedAtSchema,
  LeagueNameSchema,
  LeagueSlugSchema,
  LeagueURLSchema,
  OpponentTypeSchema,
  SerieBeginAtSchema,
  SerieDescriptionSchema,
  SerieEndAtSchema,
  SerieModifiedAtSchema,
  SerieNameSchema,
  SerieSeasonSchema,
  SerieSlugSchema,
  SerieTierSchema,
  TournamentBeginAtSchema,
  TournamentEndAtSchema,
  TournamentModifiedAtSchema,
  TournamentNameSchema,
  TournamentPrizepoolSchema,
  TournamentSlugSchema,
  VideogameIDOrSlugSchema,
  VideogameVersionSchema,
  SearchOverLeaguesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  SearchOverShortVideogameVersionsSchema,
  SortOverLeaguesSchema,
  SortOverSeriesSchema,
  SortOverShortTournamentsSchema,
  SortOverShortVideogameVersionsSchema,
} from '../components'

export const videogamesHandler = new Hono()
  .get(
    '/videogames',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Type.Union([
            Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Type.Object(
              {
                number: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                      (value) => Number(value) <= 100,
                      () => 'must be <= 100',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/videogames/:videogame_id_or_slug',
    tbValidator('param', Type.Object({ videogame_id_or_slug: VideogameIDOrSlugSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/videogames/:videogame_id_or_slug/leagues',
    tbValidator('param', Type.Object({ videogame_id_or_slug: VideogameIDOrSlugSchema })),
    tbValidator(
      'query',
      Type.Object({
        search: Type.Optional(SearchOverLeaguesSchema),
        sort: Type.Optional(SortOverLeaguesSchema),
        range: Type.Optional(
          Type.Object(
            {
              id: Type.Optional(
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { minItems: 2, maxItems: 2 },
                ),
              ),
              modified_at: Type.Optional(
                Type.Array(LeagueModifiedAtSchema, { minItems: 2, maxItems: 2 }),
              ),
              name: Type.Optional(Type.Array(LeagueNameSchema, { minItems: 2, maxItems: 2 })),
              slug: Type.Optional(Type.Array(LeagueSlugSchema, { minItems: 2, maxItems: 2 })),
              url: Type.Optional(Type.Array(LeagueURLSchema, { minItems: 2, maxItems: 2 })),
            },
            { additionalProperties: false, minProperties: 1 },
          ),
        ),
        filter: Type.Optional(
          Type.Object(
            {
              id: Type.Optional(
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { minItems: 1 },
                ),
              ),
              modified_at: Type.Optional(Type.Array(LeagueModifiedAtSchema, { minItems: 1 })),
              name: Type.Optional(Type.Array(LeagueNameSchema, { minItems: 1 })),
              slug: Type.Optional(Type.Array(LeagueSlugSchema, { minItems: 1 })),
              url: Type.Optional(Type.Array(LeagueURLSchema, { minItems: 1 })),
            },
            { additionalProperties: false, minProperties: 1 },
          ),
        ),
        page: Type.Optional(
          Type.Union([
            Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Type.Object(
              {
                number: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                      (value) => Number(value) <= 100,
                      () => 'must be <= 100',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/videogames/:videogame_id_or_slug/series',
    tbValidator('param', Type.Object({ videogame_id_or_slug: VideogameIDOrSlugSchema })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Object(
            {
              begin_at: Type.Optional(Type.Array(SerieBeginAtSchema, { minItems: 1 })),
              description: Type.Optional(Type.Array(SerieDescriptionSchema, { minItems: 1 })),
              end_at: Type.Optional(Type.Array(SerieEndAtSchema, { minItems: 1 })),
              id: Type.Optional(
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { minItems: 1 },
                ),
              ),
              league_id: Type.Optional(
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { minItems: 1 },
                ),
              ),
              modified_at: Type.Optional(Type.Array(SerieModifiedAtSchema, { minItems: 1 })),
              name: Type.Optional(Type.Array(SerieNameSchema, { minItems: 1 })),
              season: Type.Optional(Type.Array(SerieSeasonSchema, { minItems: 1 })),
              slug: Type.Optional(Type.Array(SerieSlugSchema, { minItems: 1 })),
              tier: Type.Optional(Type.Array(SerieTierSchema, { minItems: 1 })),
              winner_id: Type.Optional(
                Type.Array(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ]),
                  { minItems: 1 },
                ),
              ),
              winner_type: Type.Optional(Type.Array(OpponentTypeSchema, { minItems: 1 })),
              year: Type.Optional(
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 2012,
                      () => 'must be >= 2012',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { minItems: 1 },
                ),
              ),
            },
            { additionalProperties: false, minProperties: 1 },
          ),
        ),
        search: Type.Optional(SearchOverSeriesSchema),
        sort: Type.Optional(SortOverSeriesSchema),
        range: Type.Optional(
          Type.Object(
            {
              begin_at: Type.Optional(Type.Array(SerieBeginAtSchema, { minItems: 2, maxItems: 2 })),
              description: Type.Optional(
                Type.Array(SerieDescriptionSchema, { minItems: 2, maxItems: 2 }),
              ),
              end_at: Type.Optional(Type.Array(SerieEndAtSchema, { minItems: 2, maxItems: 2 })),
              id: Type.Optional(
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { minItems: 2, maxItems: 2 },
                ),
              ),
              league_id: Type.Optional(
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { minItems: 2, maxItems: 2 },
                ),
              ),
              modified_at: Type.Optional(
                Type.Array(SerieModifiedAtSchema, { minItems: 2, maxItems: 2 }),
              ),
              name: Type.Optional(Type.Array(SerieNameSchema, { minItems: 2, maxItems: 2 })),
              season: Type.Optional(Type.Array(SerieSeasonSchema, { minItems: 2, maxItems: 2 })),
              slug: Type.Optional(Type.Array(SerieSlugSchema, { minItems: 2, maxItems: 2 })),
              tier: Type.Optional(Type.Array(SerieTierSchema, { minItems: 2, maxItems: 2 })),
              winner_id: Type.Optional(
                Type.Array(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ]),
                  { minItems: 2, maxItems: 2 },
                ),
              ),
              winner_type: Type.Optional(
                Type.Array(OpponentTypeSchema, { minItems: 2, maxItems: 2 }),
              ),
              year: Type.Optional(
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 2012,
                      () => 'must be >= 2012',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { minItems: 2, maxItems: 2 },
                ),
              ),
            },
            { additionalProperties: false, minProperties: 1 },
          ),
        ),
        page: Type.Optional(
          Type.Union([
            Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Type.Object(
              {
                number: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                      (value) => Number(value) <= 100,
                      () => 'must be <= 100',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/videogames/:videogame_id_or_slug/tournaments',
    tbValidator('param', Type.Object({ videogame_id_or_slug: VideogameIDOrSlugSchema })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Object(
            {
              begin_at: Type.Optional(Type.Array(TournamentBeginAtSchema, { minItems: 1 })),
              end_at: Type.Optional(Type.Array(TournamentEndAtSchema, { minItems: 1 })),
              id: Type.Optional(
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { minItems: 1 },
                ),
              ),
              live_supported: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              modified_at: Type.Optional(Type.Array(TournamentModifiedAtSchema, { minItems: 1 })),
              name: Type.Optional(Type.Array(TournamentNameSchema, { minItems: 1 })),
              prizepool: Type.Optional(Type.Array(TournamentPrizepoolSchema, { minItems: 1 })),
              serie_id: Type.Optional(
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { minItems: 1 },
                ),
              ),
              slug: Type.Optional(Type.Array(TournamentSlugSchema, { minItems: 1 })),
              winner_id: Type.Optional(
                Type.Array(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ]),
                  { minItems: 1 },
                ),
              ),
              winner_type: Type.Optional(Type.Array(OpponentTypeSchema, { minItems: 1 })),
            },
            { additionalProperties: false, minProperties: 1 },
          ),
        ),
        range: Type.Optional(
          Type.Object(
            {
              begin_at: Type.Optional(
                Type.Array(TournamentBeginAtSchema, { minItems: 2, maxItems: 2 }),
              ),
              end_at: Type.Optional(
                Type.Array(TournamentEndAtSchema, { minItems: 2, maxItems: 2 }),
              ),
              id: Type.Optional(
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { minItems: 2, maxItems: 2 },
                ),
              ),
              modified_at: Type.Optional(
                Type.Array(TournamentModifiedAtSchema, { minItems: 2, maxItems: 2 }),
              ),
              name: Type.Optional(Type.Array(TournamentNameSchema, { minItems: 2, maxItems: 2 })),
              prizepool: Type.Optional(
                Type.Array(TournamentPrizepoolSchema, { minItems: 2, maxItems: 2 }),
              ),
              serie_id: Type.Optional(
                Type.Array(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  { minItems: 2, maxItems: 2 },
                ),
              ),
              slug: Type.Optional(Type.Array(TournamentSlugSchema, { minItems: 2, maxItems: 2 })),
              winner_id: Type.Optional(
                Type.Array(
                  Type.Union([
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                  ]),
                  { minItems: 2, maxItems: 2 },
                ),
              ),
              winner_type: Type.Optional(
                Type.Array(OpponentTypeSchema, { minItems: 2, maxItems: 2 }),
              ),
            },
            { additionalProperties: false, minProperties: 1 },
          ),
        ),
        sort: Type.Optional(SortOverShortTournamentsSchema),
        search: Type.Optional(SearchOverShortTournamentsSchema),
        page: Type.Optional(
          Type.Union([
            Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Type.Object(
              {
                number: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                      (value) => Number(value) <= 100,
                      () => 'must be <= 100',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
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
    '/videogames/:videogame_id_or_slug/versions',
    tbValidator('param', Type.Object({ videogame_id_or_slug: VideogameIDOrSlugSchema })),
    tbValidator(
      'query',
      Type.Object({
        filter: Type.Optional(
          Type.Object(
            {
              current: Type.Optional(
                Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              ),
              name: Type.Optional(Type.Array(VideogameVersionSchema, { minItems: 1 })),
            },
            { additionalProperties: false, minProperties: 1 },
          ),
        ),
        range: Type.Optional(
          Type.Object(
            {
              current: Type.Optional(
                Type.Array(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                  { minItems: 2, maxItems: 2 },
                ),
              ),
              name: Type.Optional(Type.Array(VideogameVersionSchema, { minItems: 2, maxItems: 2 })),
            },
            { additionalProperties: false, minProperties: 1 },
          ),
        ),
        sort: Type.Optional(SortOverShortVideogameVersionsSchema),
        search: Type.Optional(SearchOverShortVideogameVersionsSchema),
        page: Type.Optional(
          Type.Union([
            Type.Optional(
              Codec(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
            Type.Object(
              {
                number: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
                size: Type.Optional(
                  Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 1,
                        () => 'must be >= 1',
                      ),
                      (value) => Number(value) <= 100,
                      () => 'must be <= 100',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                ),
              },
              { additionalProperties: false },
            ),
          ]),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
