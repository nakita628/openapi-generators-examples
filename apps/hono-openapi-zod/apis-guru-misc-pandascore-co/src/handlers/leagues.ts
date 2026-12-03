import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  LeagueModifiedAtSchema,
  LeagueNameSchema,
  LeagueSlugSchema,
  LeagueURLSchema,
  MatchBeginAtSchema,
  MatchEndAtSchema,
  MatchModifiedAtSchema,
  MatchNameSchema,
  MatchScheduledAtSchema,
  MatchSlugSchema,
  MatchStatusSchema,
  MatchTypeSchema,
  OpponentTypeSchema,
  SerieBeginAtSchema,
  SerieDescriptionSchema,
  SerieEndAtSchema,
  SerieModifiedAtSchema,
  SerieNameSchema,
  SerieSeasonSchema,
  SerieSlugSchema,
  SerieTierSchema,
  TeamSlugSchema,
  TournamentBeginAtSchema,
  TournamentEndAtSchema,
  TournamentModifiedAtSchema,
  TournamentNameSchema,
  TournamentPrizepoolSchema,
  TournamentSlugSchema,
  VideogameSlugSchema,
  SearchOverLeaguesSchema,
  SearchOverMatchesSchema,
  SearchOverSeriesSchema,
  SearchOverShortTournamentsSchema,
  Error400Response,
  Error401Response,
  Error403Response,
  Error404Response,
  Error422Response,
  LeagueResponse,
  LeaguesResponse,
  MatchesResponse,
  SeriesResponse,
  ShortTournamentsResponse,
} from '../components'

export const leaguesHandler = new Hono()
  .get(
    '/leagues',
    describeRoute({
      description: 'List leagues',
      operationId: 'get_leagues',
      responses: {
        '200': LeaguesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'List leagues',
      tags: ['Leagues'],
    }),
    validator(
      'query',
      z.object({
        search: SearchOverLeaguesSchema.exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'id',
                  '-id',
                  'modified_at',
                  '-modified_at',
                  'name',
                  '-name',
                  'slug',
                  '-slug',
                  'url',
                  '-url',
                ]),
              )
              .min(1),
          )
          .exactOptional(),
        range: z
          .strictObject({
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
            modified_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LeagueModifiedAtSchema).length(2),
              )
              .exactOptional(),
            name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LeagueNameSchema).length(2),
              )
              .exactOptional(),
            slug: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LeagueSlugSchema).length(2),
              )
              .exactOptional(),
            url: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LeagueURLSchema).length(2),
              )
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .exactOptional(),
        filter: z
          .strictObject({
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
            modified_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LeagueModifiedAtSchema).min(1),
              )
              .exactOptional(),
            name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LeagueNameSchema).min(1),
              )
              .exactOptional(),
            slug: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LeagueSlugSchema).min(1),
              )
              .exactOptional(),
            url: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(LeagueURLSchema).min(1),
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
    '/leagues/:league_id_or_slug',
    describeRoute({
      description: 'Get a single league by ID or by slug',
      operationId: 'get_leagues_leagueIdOrSlug',
      responses: {
        '200': LeagueResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get a league',
      tags: ['Leagues'],
    }),
    validator(
      'param',
      z.object({
        league_id_or_slug: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            LeagueSlugSchema,
          ])
          .meta({ description: 'A league ID or slug' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/leagues/:league_id_or_slug/matches',
    describeRoute({
      description: 'List matches of the given league',
      operationId: 'get_leagues_leagueIdOrSlug_matches',
      responses: {
        '200': MatchesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get matches for a league',
      tags: ['Leagues'],
    }),
    validator(
      'param',
      z.object({
        league_id_or_slug: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            LeagueSlugSchema,
          ])
          .meta({ description: 'A league ID or slug' }),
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
  .get(
    '/leagues/:league_id_or_slug/matches/past',
    describeRoute({
      description: 'List past matches for the given league',
      operationId: 'get_leagues_leagueIdOrSlug_matches_past',
      responses: {
        '200': MatchesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get past matches for league',
      tags: ['Leagues'],
    }),
    validator(
      'param',
      z.object({
        league_id_or_slug: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            LeagueSlugSchema,
          ])
          .meta({ description: 'A league ID or slug' }),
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
  .get(
    '/leagues/:league_id_or_slug/matches/running',
    describeRoute({
      description: 'List currently running matches for the given league',
      operationId: 'get_leagues_leagueIdOrSlug_matches_running',
      responses: {
        '200': MatchesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get running matches for league',
      tags: ['Leagues'],
    }),
    validator(
      'param',
      z.object({
        league_id_or_slug: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            LeagueSlugSchema,
          ])
          .meta({ description: 'A league ID or slug' }),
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
  .get(
    '/leagues/:league_id_or_slug/matches/upcoming',
    describeRoute({
      description: 'List upcoming matches for the given league',
      operationId: 'get_leagues_leagueIdOrSlug_matches_upcoming',
      responses: {
        '200': MatchesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get upcoming matches for league',
      tags: ['Leagues'],
    }),
    validator(
      'param',
      z.object({
        league_id_or_slug: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            LeagueSlugSchema,
          ])
          .meta({ description: 'A league ID or slug' }),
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
  .get(
    '/leagues/:league_id_or_slug/series',
    describeRoute({
      description: 'List series for the given league',
      operationId: 'get_leagues_leagueIdOrSlug_series',
      responses: {
        '200': SeriesResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'List series of a league',
      tags: ['Leagues'],
    }),
    validator(
      'param',
      z.object({
        league_id_or_slug: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            LeagueSlugSchema,
          ])
          .meta({ description: 'A league ID or slug' }),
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
                z.array(SerieBeginAtSchema).min(1),
              )
              .exactOptional(),
            description: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieDescriptionSchema).min(1),
              )
              .exactOptional(),
            end_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieEndAtSchema).min(1),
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
            modified_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieModifiedAtSchema).min(1),
              )
              .exactOptional(),
            name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieNameSchema).min(1),
              )
              .exactOptional(),
            season: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieSeasonSchema).min(1),
              )
              .exactOptional(),
            slug: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieSlugSchema).min(1),
              )
              .exactOptional(),
            tier: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieTierSchema).min(1),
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
            winner_type: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(OpponentTypeSchema).min(1),
              )
              .exactOptional(),
            year: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(2012),
                    ),
                  )
                  .min(1),
              )
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .exactOptional(),
        search: SearchOverSeriesSchema.exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'begin_at',
                  '-begin_at',
                  'description',
                  '-description',
                  'end_at',
                  '-end_at',
                  'id',
                  '-id',
                  'league_id',
                  '-league_id',
                  'modified_at',
                  '-modified_at',
                  'name',
                  '-name',
                  'season',
                  '-season',
                  'slug',
                  '-slug',
                  'tier',
                  '-tier',
                  'winner_id',
                  '-winner_id',
                  'winner_type',
                  '-winner_type',
                  'year',
                  '-year',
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
                z.array(SerieBeginAtSchema).length(2),
              )
              .exactOptional(),
            description: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieDescriptionSchema).length(2),
              )
              .exactOptional(),
            end_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieEndAtSchema).length(2),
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
                  .length(2),
              )
              .exactOptional(),
            modified_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieModifiedAtSchema).length(2),
              )
              .exactOptional(),
            name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieNameSchema).length(2),
              )
              .exactOptional(),
            season: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieSeasonSchema).length(2),
              )
              .exactOptional(),
            slug: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieSlugSchema).length(2),
              )
              .exactOptional(),
            tier: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(SerieTierSchema).length(2),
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
            winner_type: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(OpponentTypeSchema).length(2),
              )
              .exactOptional(),
            year: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z
                  .array(
                    z.preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(2012),
                    ),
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
  .get(
    '/leagues/:league_id_or_slug/tournaments',
    describeRoute({
      description: 'List tournaments of the given league',
      operationId: 'get_leagues_leagueIdOrSlug_tournaments',
      responses: {
        '200': ShortTournamentsResponse,
        '400': Error400Response,
        '401': Error401Response,
        '403': Error403Response,
        '404': Error404Response,
        '422': Error422Response,
      },
      summary: 'Get tournaments for a league',
      tags: ['Leagues'],
    }),
    validator(
      'param',
      z.object({
        league_id_or_slug: z
          .union([
            z.preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.number().int().min(1),
            ),
            LeagueSlugSchema,
          ])
          .meta({ description: 'A league ID or slug' }),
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
                z.array(TournamentBeginAtSchema).min(1),
              )
              .exactOptional(),
            end_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TournamentEndAtSchema).min(1),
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
            live_supported: z
              .stringbool()
              .meta({ description: 'Whether live is supported' })
              .exactOptional(),
            modified_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TournamentModifiedAtSchema).min(1),
              )
              .exactOptional(),
            name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TournamentNameSchema).min(1),
              )
              .exactOptional(),
            prizepool: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TournamentPrizepoolSchema).min(1),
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
                z.array(TournamentSlugSchema).min(1),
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
            winner_type: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(OpponentTypeSchema).min(1),
              )
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .exactOptional(),
        search: SearchOverShortTournamentsSchema.exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z
              .array(
                z.enum([
                  'begin_at',
                  '-begin_at',
                  'end_at',
                  '-end_at',
                  'id',
                  '-id',
                  'modified_at',
                  '-modified_at',
                  'name',
                  '-name',
                  'prizepool',
                  '-prizepool',
                  'serie_id',
                  '-serie_id',
                  'slug',
                  '-slug',
                  'winner_id',
                  '-winner_id',
                  'winner_type',
                  '-winner_type',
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
                z.array(TournamentBeginAtSchema).length(2),
              )
              .exactOptional(),
            end_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TournamentEndAtSchema).length(2),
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
            modified_at: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TournamentModifiedAtSchema).length(2),
              )
              .exactOptional(),
            name: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TournamentNameSchema).length(2),
              )
              .exactOptional(),
            prizepool: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TournamentPrizepoolSchema).length(2),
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
                  .length(2),
              )
              .exactOptional(),
            slug: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TournamentSlugSchema).length(2),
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
            winner_type: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(OpponentTypeSchema).length(2),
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
