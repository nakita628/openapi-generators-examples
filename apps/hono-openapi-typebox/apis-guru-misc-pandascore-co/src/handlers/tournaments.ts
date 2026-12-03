import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MatchBeginAtSchema,
  MatchEmbedLiveVideoURLDeprecatedSchema,
  MatchEndAtSchema,
  MatchModifiedAtSchema,
  MatchNameSchema,
  MatchOfficialStreamURLSchema,
  MatchOriginalScheduledAtSchema,
  MatchScheduledAtSchema,
  MatchSlugSchema,
  MatchStatusSchema,
  MatchTypeSchema,
  OpponentTypeSchema,
  PlayerBirthdaySchema,
  PlayerFirstNameSchema,
  PlayerHometownSchema,
  PlayerLastNameSchema,
  PlayerNameSchema,
  PlayerNationalitySchema,
  PlayerRoleSlugSchema,
  PlayerSlugSchema,
  TeamAcronymSchema,
  TeamLocationSchema,
  TeamModifiedAtSchema,
  TeamNameSchema,
  TeamSlugSchema,
  TournamentBeginAtSchema,
  TournamentEndAtSchema,
  TournamentModifiedAtSchema,
  TournamentNameSchema,
  TournamentPrizepoolSchema,
  TournamentSlugSchema,
  VideogameIDSchema,
  VideogameIDOrSlugSchema,
  SearchOverBracketsSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
  SearchOverShortTournamentsSchema,
  SearchOverTeamsSchema,
  SortOverBracketsSchema,
  SortOverMatchesSchema,
  SortOverPlayersSchema,
  SortOverShortTournamentsSchema,
  SortOverTeamsSchema,
  BracketsResponse,
  Error400Response,
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
  MatchesResponse,
  PlayersResponse,
  ShortTournamentsResponse,
  StandingsResponse,
  TeamsResponse,
  TournamentResponse,
  TournamentRostersResponse,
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

export const tournamentsHandler = new Hono()
  .get(
    '/tournaments',
    describeRoute({
      description: 'List tournaments',
      operationId: 'get_tournaments',
      responses: {
        '200': ShortTournamentsResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'List tournaments',
      tags: ['Tournaments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          search: Type.Optional(SearchOverShortTournamentsSchema),
          sort: Type.Optional(SortOverShortTournamentsSchema),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tournaments/past',
    describeRoute({
      description: 'List past tournaments',
      operationId: 'get_tournaments_past',
      responses: {
        '200': ShortTournamentsResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get past tournaments',
      tags: ['Tournaments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          search: Type.Optional(SearchOverShortTournamentsSchema),
          sort: Type.Optional(SortOverShortTournamentsSchema),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tournaments/running',
    describeRoute({
      description: 'List currently running tournaments',
      operationId: 'get_tournaments_running',
      responses: {
        '200': ShortTournamentsResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get running tournaments',
      tags: ['Tournaments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          search: Type.Optional(SearchOverShortTournamentsSchema),
          sort: Type.Optional(SortOverShortTournamentsSchema),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tournaments/upcoming',
    describeRoute({
      description: 'List upcoming tournaments',
      operationId: 'get_tournaments_upcoming',
      responses: {
        '200': ShortTournamentsResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get upcoming tournaments',
      tags: ['Tournaments'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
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
          search: Type.Optional(SearchOverShortTournamentsSchema),
          sort: Type.Optional(SortOverShortTournamentsSchema),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tournaments/:tournament_id_or_slug',
    describeRoute({
      description: 'Get a single tournament by ID or by slug',
      operationId: 'get_tournaments_tournamentIdOrSlug',
      responses: {
        '200': TournamentResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get a tournament',
      tags: ['Tournaments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tournament_id_or_slug: Type.Union(
            [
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
              TournamentSlugSchema,
            ],
            { description: 'A tournament ID or slug' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tournaments/:tournament_id_or_slug/brackets',
    describeRoute({
      description: 'Get the brackets of the given tournament',
      operationId: 'get_tournaments_tournamentIdOrSlug_brackets',
      responses: {
        '200': BracketsResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: "Get a tournament's brackets",
      tags: ['Tournaments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tournament_id_or_slug: Type.Union(
            [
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
              TournamentSlugSchema,
            ],
            { description: 'A tournament ID or slug' },
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(
            Type.Object(
              {
                begin_at: Type.Optional(Type.Array(MatchBeginAtSchema, { minItems: 1 })),
                detailed_stats: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                draw: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                end_at: Type.Optional(Type.Array(MatchEndAtSchema, { minItems: 1 })),
                forfeit: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                game_advantage: Type.Optional(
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
                live_embed_url: Type.Optional(
                  Type.Array(MatchEmbedLiveVideoURLDeprecatedSchema, { minItems: 1 }),
                ),
                match_type: Type.Optional(Type.Array(MatchTypeSchema, { minItems: 1 })),
                modified_at: Type.Optional(Type.Array(MatchModifiedAtSchema, { minItems: 1 })),
                name: Type.Optional(Type.Array(MatchNameSchema, { minItems: 1 })),
                number_of_games: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { minItems: 1 },
                  ),
                ),
                official_stream_url: Type.Optional(
                  Type.Array(MatchOfficialStreamURLSchema, { minItems: 1 }),
                ),
                original_scheduled_at: Type.Optional(
                  Type.Array(MatchOriginalScheduledAtSchema, { minItems: 1 }),
                ),
                scheduled_at: Type.Optional(Type.Array(MatchScheduledAtSchema, { minItems: 1 })),
                slug: Type.Optional(Type.Array(MatchSlugSchema, { minItems: 1 })),
                status: Type.Optional(Type.Array(MatchStatusSchema, { minItems: 1 })),
                tournament_id: Type.Optional(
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
              },
              { additionalProperties: false, minProperties: 1 },
            ),
          ),
          range: Type.Optional(
            Type.Object(
              {
                begin_at: Type.Optional(
                  Type.Array(MatchBeginAtSchema, { minItems: 2, maxItems: 2 }),
                ),
                detailed_stats: Type.Optional(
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
                draw: Type.Optional(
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
                end_at: Type.Optional(Type.Array(MatchEndAtSchema, { minItems: 2, maxItems: 2 })),
                forfeit: Type.Optional(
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
                game_advantage: Type.Optional(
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
                live_embed_url: Type.Optional(
                  Type.Array(MatchEmbedLiveVideoURLDeprecatedSchema, { minItems: 2, maxItems: 2 }),
                ),
                match_type: Type.Optional(
                  Type.Array(MatchTypeSchema, { minItems: 2, maxItems: 2 }),
                ),
                modified_at: Type.Optional(
                  Type.Array(MatchModifiedAtSchema, { minItems: 2, maxItems: 2 }),
                ),
                name: Type.Optional(Type.Array(MatchNameSchema, { minItems: 2, maxItems: 2 })),
                number_of_games: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { minItems: 2, maxItems: 2 },
                  ),
                ),
                official_stream_url: Type.Optional(
                  Type.Array(MatchOfficialStreamURLSchema, { minItems: 2, maxItems: 2 }),
                ),
                original_scheduled_at: Type.Optional(
                  Type.Array(MatchOriginalScheduledAtSchema, { minItems: 2, maxItems: 2 }),
                ),
                scheduled_at: Type.Optional(
                  Type.Array(MatchScheduledAtSchema, { minItems: 2, maxItems: 2 }),
                ),
                slug: Type.Optional(Type.Array(MatchSlugSchema, { minItems: 2, maxItems: 2 })),
                status: Type.Optional(Type.Array(MatchStatusSchema, { minItems: 2, maxItems: 2 })),
                tournament_id: Type.Optional(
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
              },
              { additionalProperties: false, minProperties: 1 },
            ),
          ),
          sort: Type.Optional(SortOverBracketsSchema),
          search: Type.Optional(SearchOverBracketsSchema),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tournaments/:tournament_id_or_slug/matches',
    describeRoute({
      description: 'List matches for the given tournament',
      operationId: 'get_tournaments_tournamentIdOrSlug_matches',
      responses: {
        '200': MatchesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get matches for tournament',
      tags: ['Tournaments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tournament_id_or_slug: Type.Union(
            [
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
              TournamentSlugSchema,
            ],
            { description: 'A tournament ID or slug' },
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(
            Type.Object(
              {
                begin_at: Type.Optional(Type.Array(MatchBeginAtSchema, { minItems: 1 })),
                detailed_stats: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                draw: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                end_at: Type.Optional(Type.Array(MatchEndAtSchema, { minItems: 1 })),
                finished: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                forfeit: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                future: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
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
                match_type: Type.Optional(Type.Array(MatchTypeSchema, { minItems: 1 })),
                modified_at: Type.Optional(Type.Array(MatchModifiedAtSchema, { minItems: 1 })),
                name: Type.Optional(Type.Array(MatchNameSchema, { minItems: 1 })),
                not_started: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                number_of_games: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { minItems: 1 },
                  ),
                ),
                opponent_id: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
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
                        TeamSlugSchema,
                      ],
                      { description: 'A team ID or slug' },
                    ),
                    { minItems: 1 },
                  ),
                ),
                past: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                running: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                scheduled_at: Type.Optional(Type.Array(MatchScheduledAtSchema, { minItems: 1 })),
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
                slug: Type.Optional(Type.Array(MatchSlugSchema, { minItems: 1 })),
                status: Type.Optional(Type.Array(MatchStatusSchema, { minItems: 1 })),
                tournament_id: Type.Optional(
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
                unscheduled: Type.Optional(
                  Codec(
                    Type.String({
                      pattern:
                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                    }),
                  )
                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                    .Encode((value) => (value ? 'true' : 'false')),
                ),
                videogame: Type.Optional(Type.Array(VideogameIDOrSlugSchema, { minItems: 1 })),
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
              },
              { additionalProperties: false, minProperties: 1 },
            ),
          ),
          search: Type.Optional(SearchOverMatchesSchema),
          sort: Type.Optional(SortOverMatchesSchema),
          range: Type.Optional(
            Type.Object(
              {
                begin_at: Type.Optional(
                  Type.Array(MatchBeginAtSchema, { minItems: 2, maxItems: 2 }),
                ),
                detailed_stats: Type.Optional(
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
                draw: Type.Optional(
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
                end_at: Type.Optional(Type.Array(MatchEndAtSchema, { minItems: 2, maxItems: 2 })),
                forfeit: Type.Optional(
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
                match_type: Type.Optional(
                  Type.Array(MatchTypeSchema, { minItems: 2, maxItems: 2 }),
                ),
                modified_at: Type.Optional(
                  Type.Array(MatchModifiedAtSchema, { minItems: 2, maxItems: 2 }),
                ),
                name: Type.Optional(Type.Array(MatchNameSchema, { minItems: 2, maxItems: 2 })),
                number_of_games: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { minItems: 2, maxItems: 2 },
                  ),
                ),
                scheduled_at: Type.Optional(
                  Type.Array(MatchScheduledAtSchema, { minItems: 2, maxItems: 2 }),
                ),
                slug: Type.Optional(Type.Array(MatchSlugSchema, { minItems: 2, maxItems: 2 })),
                status: Type.Optional(Type.Array(MatchStatusSchema, { minItems: 2, maxItems: 2 })),
                tournament_id: Type.Optional(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tournaments/:tournament_id_or_slug/players',
    describeRoute({
      description: 'List players for the given tournament',
      operationId: 'get_tournaments_tournamentIdOrSlug_players',
      responses: {
        '200': PlayersResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get players for a tournament',
      tags: ['Tournaments'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ tournament_id_or_slug: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(
            Type.Object(
              {
                birth_year: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { minItems: 1 },
                  ),
                ),
                birthday: Type.Optional(Type.Array(PlayerBirthdaySchema, { minItems: 1 })),
                first_name: Type.Optional(Type.Array(PlayerFirstNameSchema, { minItems: 1 })),
                hometown: Type.Optional(Type.Array(PlayerHometownSchema, { minItems: 1 })),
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
                last_name: Type.Optional(Type.Array(PlayerLastNameSchema, { minItems: 1 })),
                name: Type.Optional(Type.Array(PlayerNameSchema, { minItems: 1 })),
                nationality: Type.Optional(Type.Array(PlayerNationalitySchema, { minItems: 1 })),
                role: Type.Optional(Type.Array(PlayerRoleSlugSchema, { minItems: 1 })),
                slug: Type.Optional(Type.Array(PlayerSlugSchema, { minItems: 1 })),
                team_id: Type.Optional(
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
                videogame_id: Type.Optional(Type.Array(VideogameIDSchema, { minItems: 1 })),
              },
              { additionalProperties: false, minProperties: 1 },
            ),
          ),
          search: Type.Optional(SearchOverPlayersSchema),
          sort: Type.Optional(SortOverPlayersSchema),
          range: Type.Optional(
            Type.Object(
              {
                birth_year: Type.Optional(
                  Type.Array(
                    Codec(
                      Type.Refine(
                        Type.Refine(
                          Type.String({
                            pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                          }),
                          (value) => Number.isFinite(Number(value)),
                          () => 'must be a finite number',
                        ),
                        (value) => Number(value) >= 0,
                        () => 'must be >= 0',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    { minItems: 2, maxItems: 2 },
                  ),
                ),
                birthday: Type.Optional(
                  Type.Array(PlayerBirthdaySchema, { minItems: 2, maxItems: 2 }),
                ),
                first_name: Type.Optional(
                  Type.Array(PlayerFirstNameSchema, { minItems: 2, maxItems: 2 }),
                ),
                hometown: Type.Optional(
                  Type.Array(PlayerHometownSchema, { minItems: 2, maxItems: 2 }),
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
                last_name: Type.Optional(
                  Type.Array(PlayerLastNameSchema, { minItems: 2, maxItems: 2 }),
                ),
                name: Type.Optional(Type.Array(PlayerNameSchema, { minItems: 2, maxItems: 2 })),
                nationality: Type.Optional(
                  Type.Array(PlayerNationalitySchema, { minItems: 2, maxItems: 2 }),
                ),
                role: Type.Optional(Type.Array(PlayerRoleSlugSchema, { minItems: 2, maxItems: 2 })),
                slug: Type.Optional(Type.Array(PlayerSlugSchema, { minItems: 2, maxItems: 2 })),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tournaments/:tournament_id_or_slug/rosters',
    describeRoute({
      description: 'List participants (player or team) for a given tournament.',
      operationId: 'get_tournaments_tournamentIdOrSlug_rosters',
      responses: {
        '200': TournamentRostersResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get rosters for a tournament',
      tags: ['Tournaments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tournament_id_or_slug: Type.Union(
            [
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
              TournamentSlugSchema,
            ],
            { description: 'A tournament ID or slug' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tournaments/:tournament_id_or_slug/standings',
    describeRoute({
      description: 'Get the current standings for a given tournament',
      operationId: 'get_tournaments_tournamentIdOrSlug_standings',
      responses: {
        '200': StandingsResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get tournament standings',
      tags: ['Tournaments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tournament_id_or_slug: Type.Union(
            [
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
              TournamentSlugSchema,
            ],
            { description: 'A tournament ID or slug' },
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tournaments/:tournament_id_or_slug/teams',
    describeRoute({
      description: 'List teams for the given tournament',
      operationId: 'get_tournaments_tournamentIdOrSlug_teams',
      responses: {
        '200': TeamsResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get teams for a tournament',
      tags: ['tournaments'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          tournament_id_or_slug: Type.Union(
            [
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
              TournamentSlugSchema,
            ],
            { description: 'A tournament ID or slug' },
          ),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          filter: Type.Optional(
            Type.Object(
              {
                acronym: Type.Optional(Type.Array(TeamAcronymSchema, { minItems: 1 })),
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
                location: Type.Optional(Type.Array(TeamLocationSchema, { minItems: 1 })),
                modified_at: Type.Optional(Type.Array(TeamModifiedAtSchema, { minItems: 1 })),
                name: Type.Optional(Type.Array(TeamNameSchema, { minItems: 1 })),
                slug: Type.Optional(Type.Array(TeamSlugSchema, { minItems: 1 })),
                videogame_id: Type.Optional(Type.Array(VideogameIDSchema, { minItems: 1 })),
              },
              { additionalProperties: false, minProperties: 1 },
            ),
          ),
          search: Type.Optional(SearchOverTeamsSchema),
          sort: Type.Optional(SortOverTeamsSchema),
          range: Type.Optional(
            Type.Object(
              {
                acronym: Type.Optional(Type.Array(TeamAcronymSchema, { minItems: 2, maxItems: 2 })),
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
                location: Type.Optional(
                  Type.Array(TeamLocationSchema, { minItems: 2, maxItems: 2 }),
                ),
                modified_at: Type.Optional(
                  Type.Array(TeamModifiedAtSchema, { minItems: 2, maxItems: 2 }),
                ),
                name: Type.Optional(Type.Array(TeamNameSchema, { minItems: 2, maxItems: 2 })),
                slug: Type.Optional(Type.Array(TeamSlugSchema, { minItems: 2, maxItems: 2 })),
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
