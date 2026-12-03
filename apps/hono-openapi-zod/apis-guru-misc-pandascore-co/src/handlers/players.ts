import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  MatchBeginAtSchema,
  MatchEndAtSchema,
  MatchModifiedAtSchema,
  MatchNameSchema,
  MatchScheduledAtSchema,
  MatchSlugSchema,
  MatchStatusSchema,
  MatchTypeSchema,
  PlayerBirthdaySchema,
  PlayerFirstNameSchema,
  PlayerHometownSchema,
  PlayerLastNameSchema,
  PlayerNameSchema,
  PlayerNationalitySchema,
  PlayerRoleSlugSchema,
  PlayerSlugSchema,
  TeamSlugSchema,
  VideogameSlugSchema,
  SearchOverMatchesSchema,
  SearchOverPlayersSchema,
  Error400Response,
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
  MatchesResponse,
  PlayerResponse,
  PlayersResponse,
} from '../components'

export const playersHandler = new Hono()
  .get(
    '/players',
    describeRoute({
      description: 'List players',
      operationId: 'get_players',
      responses: {
        '200': PlayersResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'List players',
      tags: ['Players'],
    }),
    validator(
      'query',
      z.object({
        filter: z
          .strictObject({
            birth_year: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0),
                      )
                      .meta({
                        description:
                          'Not present if the client did not subscribe to the appropriate plan.',
                      }),
                  )
                  .min(1),
              )
              .exactOptional(),
            birthday: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerBirthdaySchema).min(1),
              )
              .exactOptional(),
            first_name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerFirstNameSchema).min(1),
              )
              .exactOptional(),
            hometown: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerHometownSchema).min(1),
              )
              .exactOptional(),
            id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    ),
                  )
                  .min(1),
              )
              .exactOptional(),
            last_name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerLastNameSchema).min(1),
              )
              .exactOptional(),
            name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerNameSchema).min(1),
              )
              .exactOptional(),
            nationality: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerNationalitySchema).min(1),
              )
              .exactOptional(),
            role: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerRoleSlugSchema).min(1),
              )
              .exactOptional(),
            slug: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerSlugSchema).min(1),
              )
              .exactOptional(),
            team_id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    ),
                  )
                  .min(1),
              )
              .exactOptional(),
            videogame_id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.union([
                          z.literal(1),
                          z.literal(3),
                          z.literal(4),
                          z.literal(14),
                          z.literal(20),
                          z.literal(22),
                          z.literal(23),
                          z.literal(24),
                          z.literal(25),
                          z.literal(26),
                        ]),
                      )
                      .meta({ description: 'A videogame ID' }),
                  )
                  .min(1),
              )
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .exactOptional(),
        search: SearchOverPlayersSchema.exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'birth_year',
                  '-birth_year',
                  'birthday',
                  '-birthday',
                  'first_name',
                  '-first_name',
                  'hometown',
                  '-hometown',
                  'id',
                  '-id',
                  'last_name',
                  '-last_name',
                  'name',
                  '-name',
                  'nationality',
                  '-nationality',
                  'role',
                  '-role',
                  'slug',
                  '-slug',
                  'videogame_id',
                  '-videogame_id',
                  'team_id',
                  '-team_id',
                ]),
              )
              .min(1),
          )
          .exactOptional(),
        range: z
          .strictObject({
            birth_year: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().min(0),
                      )
                      .meta({
                        description:
                          'Not present if the client did not subscribe to the appropriate plan.',
                      }),
                  )
                  .length(2),
              )
              .exactOptional(),
            birthday: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerBirthdaySchema).length(2),
              )
              .exactOptional(),
            first_name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerFirstNameSchema).length(2),
              )
              .exactOptional(),
            hometown: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerHometownSchema).length(2),
              )
              .exactOptional(),
            id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    ),
                  )
                  .length(2),
              )
              .exactOptional(),
            last_name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerLastNameSchema).length(2),
              )
              .exactOptional(),
            name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerNameSchema).length(2),
              )
              .exactOptional(),
            nationality: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerNationalitySchema).length(2),
              )
              .exactOptional(),
            role: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerRoleSlugSchema).length(2),
              )
              .exactOptional(),
            slug: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(PlayerSlugSchema).length(2),
              )
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1),
            z.strictObject({
              number: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1),
                )
                .default(1)
                .exactOptional(),
              size: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(100),
                )
                .default(50)
                .exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/players/:player_id_or_slug',
    describeRoute({
      description: 'Get a single player by ID or by slug',
      operationId: 'get_players_playerIdOrSlug',
      responses: {
        '200': PlayerResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get a player',
      tags: ['Players'],
    }),
    validator(
      'param',
      z.object({
        player_id_or_slug: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            PlayerSlugSchema,
          ])
          .meta({ description: 'A player ID or slug' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/players/:player_id_or_slug/matches',
    describeRoute({
      description:
        'List matches for the given player. Only matches with detailed stats. Available with the plan _Historical data_.',
      operationId: 'get_players_playerIdOrSlug_matches',
      responses: {
        '200': MatchesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get matches for a player',
      tags: ['Players'],
    }),
    validator(
      'param',
      z.object({
        player_id_or_slug: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            PlayerSlugSchema,
          ])
          .meta({ description: 'A player ID or slug' }),
      }),
    ),
    validator(
      'query',
      z.object({
        filter: z
          .strictObject({
            begin_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchBeginAtSchema).min(1),
              )
              .exactOptional(),
            detailed_stats: z
              .stringbool()
              .meta({ description: 'Whether the match offers full stats' })
              .exactOptional(),
            draw: z
              .stringbool()
              .meta({ description: 'Whether result of the match is a draw' })
              .exactOptional(),
            end_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchEndAtSchema).min(1),
              )
              .exactOptional(),
            finished: z.stringbool().exactOptional(),
            forfeit: z
              .stringbool()
              .meta({ description: 'Whether match was forfeited' })
              .exactOptional(),
            future: z.stringbool().exactOptional(),
            id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    ),
                  )
                  .min(1),
              )
              .exactOptional(),
            league_id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    ),
                  )
                  .min(1),
              )
              .exactOptional(),
            match_type: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchTypeSchema).min(1),
              )
              .exactOptional(),
            modified_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchModifiedAtSchema).min(1),
              )
              .exactOptional(),
            name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchNameSchema).min(1),
              )
              .exactOptional(),
            not_started: z.stringbool().exactOptional(),
            number_of_games: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .meta({ description: 'Number of games' }),
                  )
                  .min(1),
              )
              .exactOptional(),
            opponent_id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .union([
                        z.preprocess(
                          (val) =>
                            typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                              ? Number(val)
                              : val,
                          z.number().int().min(1),
                        ),
                        TeamSlugSchema,
                      ])
                      .meta({ description: 'A team ID or slug' }),
                  )
                  .min(1),
              )
              .exactOptional(),
            past: z.stringbool().exactOptional(),
            running: z.stringbool().exactOptional(),
            scheduled_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchScheduledAtSchema).min(1),
              )
              .exactOptional(),
            serie_id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    ),
                  )
                  .min(1),
              )
              .exactOptional(),
            slug: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchSlugSchema).min(1),
              )
              .exactOptional(),
            status: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchStatusSchema).min(1),
              )
              .exactOptional(),
            tournament_id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    ),
                  )
                  .min(1),
              )
              .exactOptional(),
            unscheduled: z.stringbool().exactOptional(),
            videogame: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .union([
                        z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.union([
                              z.literal(1),
                              z.literal(3),
                              z.literal(4),
                              z.literal(14),
                              z.literal(20),
                              z.literal(22),
                              z.literal(23),
                              z.literal(24),
                              z.literal(25),
                              z.literal(26),
                            ]),
                          )
                          .meta({ description: 'A videogame ID' }),
                        VideogameSlugSchema,
                      ])
                      .meta({ description: 'A videogame ID or slug' }),
                  )
                  .min(1),
              )
              .exactOptional(),
            winner_id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.union([
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(1),
                      ),
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(1),
                      ),
                    ]),
                  )
                  .min(1),
              )
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .exactOptional(),
        search: SearchOverMatchesSchema.exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'begin_at',
                  '-begin_at',
                  'detailed_stats',
                  '-detailed_stats',
                  'draw',
                  '-draw',
                  'end_at',
                  '-end_at',
                  'forfeit',
                  '-forfeit',
                  'id',
                  '-id',
                  'match_type',
                  '-match_type',
                  'modified_at',
                  '-modified_at',
                  'name',
                  '-name',
                  'number_of_games',
                  '-number_of_games',
                  'scheduled_at',
                  '-scheduled_at',
                  'slug',
                  '-slug',
                  'status',
                  '-status',
                  'tournament_id',
                  '-tournament_id',
                  'winner_id',
                  '-winner_id',
                ]),
              )
              .min(1),
          )
          .exactOptional(),
        range: z
          .strictObject({
            begin_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchBeginAtSchema).length(2),
              )
              .exactOptional(),
            detailed_stats: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.stringbool().meta({ description: 'Whether the match offers full stats' }),
                  )
                  .length(2),
              )
              .exactOptional(),
            draw: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.stringbool().meta({ description: 'Whether result of the match is a draw' }),
                  )
                  .length(2),
              )
              .exactOptional(),
            end_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchEndAtSchema).length(2),
              )
              .exactOptional(),
            forfeit: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(z.stringbool().meta({ description: 'Whether match was forfeited' }))
                  .length(2),
              )
              .exactOptional(),
            id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    ),
                  )
                  .length(2),
              )
              .exactOptional(),
            match_type: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchTypeSchema).length(2),
              )
              .exactOptional(),
            modified_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchModifiedAtSchema).length(2),
              )
              .exactOptional(),
            name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchNameSchema).length(2),
              )
              .exactOptional(),
            number_of_games: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(0),
                      )
                      .meta({ description: 'Number of games' }),
                  )
                  .length(2),
              )
              .exactOptional(),
            scheduled_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchScheduledAtSchema).length(2),
              )
              .exactOptional(),
            slug: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchSlugSchema).length(2),
              )
              .exactOptional(),
            status: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(MatchStatusSchema).length(2),
              )
              .exactOptional(),
            tournament_id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1),
                    ),
                  )
                  .length(2),
              )
              .exactOptional(),
            winner_id: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.union([
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(1),
                      ),
                      z.preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.number().int().min(1),
                      ),
                    ]),
                  )
                  .length(2),
              )
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .exactOptional(),
        page: z
          .union([
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1),
              )
              .default(1),
            z.strictObject({
              number: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1),
                )
                .default(1)
                .exactOptional(),
              size: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.number().int().min(1).max(100),
                )
                .default(50)
                .exactOptional(),
            }),
          ])
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(50)
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
