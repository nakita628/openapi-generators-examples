import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MatchBeginAtSchema,
  MatchEndAtSchema,
  MatchModifiedAtSchema,
  MatchNameSchema,
  MatchScheduledAtSchema,
  MatchSlugSchema,
  MatchStatusSchema,
  MatchTypeSchema,
  TeamSlugSchema,
  VideogameIDOrSlugSchema,
  SearchOverMatchesSchema,
  SortOverMatchesSchema,
  Error400Response,
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
  MatchResponse,
  MatchOpponentsObjectResponse,
  MatchesResponse,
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

export const matchesHandler = new Hono()
  .get(
    '/matches',
    describeRoute({
      description: 'List matches',
      operationId: 'get_matches',
      responses: {
        '200': MatchesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'List matches',
      tags: ['Matches'],
    }),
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
    '/matches/past',
    describeRoute({
      description: 'List past matches',
      operationId: 'get_matches_past',
      responses: {
        '200': MatchesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get past matches',
      tags: ['Matches'],
    }),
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
    '/matches/running',
    describeRoute({
      description: 'List currently running matches',
      operationId: 'get_matches_running',
      responses: {
        '200': MatchesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get running matches',
      tags: ['Matches'],
    }),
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
    '/matches/upcoming',
    describeRoute({
      description: 'List upcoming matches',
      operationId: 'get_matches_upcoming',
      responses: {
        '200': MatchesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get upcoming matches',
      tags: ['Matches'],
    }),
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
    '/matches/:match_id_or_slug',
    describeRoute({
      description: 'Get a single match by ID or by slug',
      operationId: 'get_matches_matchIdOrSlug',
      responses: {
        '200': MatchResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get a match',
      tags: ['Matches'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          match_id_or_slug: Type.Union(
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
              MatchSlugSchema,
            ],
            { description: 'A match ID or slug' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/matches/:match_id_or_slug/opponents',
    describeRoute({
      description: 'List opponents (player or teams) for the given match',
      operationId: 'get_matches_matchIdOrSlug_opponents',
      responses: {
        '200': MatchOpponentsObjectResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: "Get match's opponents",
      tags: ['Matches'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          match_id_or_slug: Type.Union(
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
              MatchSlugSchema,
            ],
            { description: 'A match ID or slug' },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
