import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        search: v.optional(SearchOverLeaguesSchema),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
            ),
            v.minLength(1),
          ),
        ),
        range: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(LeagueModifiedAtSchema),
                  v.length(2),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(LeagueNameSchema),
                  v.length(2),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(LeagueSlugSchema),
                  v.length(2),
                ),
                url: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(LeagueURLSchema),
                  v.length(2),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        filter: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(LeagueModifiedAtSchema),
                  v.minLength(1),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(LeagueNameSchema),
                  v.minLength(1),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(LeagueSlugSchema),
                  v.minLength(1),
                ),
                url: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(LeagueURLSchema),
                  v.minLength(1),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        page: v.optional(
          v.union([
            v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            v.strictObject({
              number: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  '1',
                ),
                v.metadata({ default: 1 }),
              ),
              size: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(100),
                  ),
                  '50',
                ),
                v.metadata({ default: 50 }),
              ),
            }),
          ]),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
      v.object({
        league_id_or_slug: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            LeagueSlugSchema,
          ]),
          v.description('A league ID or slug'),
        ),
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
      v.object({
        league_id_or_slug: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            LeagueSlugSchema,
          ]),
          v.description('A league ID or slug'),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        filter: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                begin_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchBeginAtSchema),
                  v.minLength(1),
                ),
                detailed_stats: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether the match offers full stats'),
                ),
                draw: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether result of the match is a draw'),
                ),
                end_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchEndAtSchema),
                  v.minLength(1),
                ),
                finished: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                forfeit: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether match was forfeited'),
                ),
                future: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                league_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                match_type: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchTypeSchema),
                  v.minLength(1),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchModifiedAtSchema),
                  v.minLength(1),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchNameSchema),
                  v.minLength(1),
                ),
                not_started: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                number_of_games: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                      v.description('Number of games'),
                    ),
                  ),
                  v.minLength(1),
                ),
                opponent_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.union([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 1 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(1),
                        ),
                        TeamSlugSchema,
                      ]),
                      v.description('A team ID or slug'),
                    ),
                  ),
                  v.minLength(1),
                ),
                past: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                running: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                scheduled_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchScheduledAtSchema),
                  v.minLength(1),
                ),
                serie_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchSlugSchema),
                  v.minLength(1),
                ),
                status: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchStatusSchema),
                  v.minLength(1),
                ),
                tournament_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                unscheduled: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                videogame: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.union([
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              enum: [1, 3, 4, 14, 20, 22, 23, 24, 25, 26],
                            }),
                            v.transform((input) => Number(input)),
                            v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(4),
                              v.literal(14),
                              v.literal(20),
                              v.literal(22),
                              v.literal(23),
                              v.literal(24),
                              v.literal(25),
                              v.literal(26),
                            ]),
                          ),
                          v.description('A videogame ID'),
                        ),
                        VideogameSlugSchema,
                      ]),
                      v.description('A videogame ID or slug'),
                    ),
                  ),
                  v.minLength(1),
                ),
                winner_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    ]),
                  ),
                  v.minLength(1),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        search: v.optional(SearchOverMatchesSchema),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
            ),
            v.minLength(1),
          ),
        ),
        range: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                begin_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchBeginAtSchema),
                  v.length(2),
                ),
                detailed_stats: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Whether the match offers full stats'),
                    ),
                  ),
                  v.length(2),
                ),
                draw: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Whether result of the match is a draw'),
                    ),
                  ),
                  v.length(2),
                ),
                end_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchEndAtSchema),
                  v.length(2),
                ),
                forfeit: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Whether match was forfeited'),
                    ),
                  ),
                  v.length(2),
                ),
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                match_type: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchTypeSchema),
                  v.length(2),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchModifiedAtSchema),
                  v.length(2),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchNameSchema),
                  v.length(2),
                ),
                number_of_games: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                      v.description('Number of games'),
                    ),
                  ),
                  v.length(2),
                ),
                scheduled_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchScheduledAtSchema),
                  v.length(2),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchSlugSchema),
                  v.length(2),
                ),
                status: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchStatusSchema),
                  v.length(2),
                ),
                tournament_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                winner_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    ]),
                  ),
                  v.length(2),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        page: v.optional(
          v.union([
            v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            v.strictObject({
              number: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  '1',
                ),
                v.metadata({ default: 1 }),
              ),
              size: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(100),
                  ),
                  '50',
                ),
                v.metadata({ default: 50 }),
              ),
            }),
          ]),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
      v.object({
        league_id_or_slug: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            LeagueSlugSchema,
          ]),
          v.description('A league ID or slug'),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        filter: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                begin_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchBeginAtSchema),
                  v.minLength(1),
                ),
                detailed_stats: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether the match offers full stats'),
                ),
                draw: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether result of the match is a draw'),
                ),
                end_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchEndAtSchema),
                  v.minLength(1),
                ),
                finished: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                forfeit: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether match was forfeited'),
                ),
                future: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                league_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                match_type: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchTypeSchema),
                  v.minLength(1),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchModifiedAtSchema),
                  v.minLength(1),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchNameSchema),
                  v.minLength(1),
                ),
                not_started: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                number_of_games: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                      v.description('Number of games'),
                    ),
                  ),
                  v.minLength(1),
                ),
                opponent_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.union([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 1 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(1),
                        ),
                        TeamSlugSchema,
                      ]),
                      v.description('A team ID or slug'),
                    ),
                  ),
                  v.minLength(1),
                ),
                past: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                running: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                scheduled_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchScheduledAtSchema),
                  v.minLength(1),
                ),
                serie_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchSlugSchema),
                  v.minLength(1),
                ),
                status: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchStatusSchema),
                  v.minLength(1),
                ),
                tournament_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                unscheduled: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                videogame: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.union([
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              enum: [1, 3, 4, 14, 20, 22, 23, 24, 25, 26],
                            }),
                            v.transform((input) => Number(input)),
                            v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(4),
                              v.literal(14),
                              v.literal(20),
                              v.literal(22),
                              v.literal(23),
                              v.literal(24),
                              v.literal(25),
                              v.literal(26),
                            ]),
                          ),
                          v.description('A videogame ID'),
                        ),
                        VideogameSlugSchema,
                      ]),
                      v.description('A videogame ID or slug'),
                    ),
                  ),
                  v.minLength(1),
                ),
                winner_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    ]),
                  ),
                  v.minLength(1),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        search: v.optional(SearchOverMatchesSchema),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
            ),
            v.minLength(1),
          ),
        ),
        range: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                begin_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchBeginAtSchema),
                  v.length(2),
                ),
                detailed_stats: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Whether the match offers full stats'),
                    ),
                  ),
                  v.length(2),
                ),
                draw: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Whether result of the match is a draw'),
                    ),
                  ),
                  v.length(2),
                ),
                end_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchEndAtSchema),
                  v.length(2),
                ),
                forfeit: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Whether match was forfeited'),
                    ),
                  ),
                  v.length(2),
                ),
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                match_type: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchTypeSchema),
                  v.length(2),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchModifiedAtSchema),
                  v.length(2),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchNameSchema),
                  v.length(2),
                ),
                number_of_games: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                      v.description('Number of games'),
                    ),
                  ),
                  v.length(2),
                ),
                scheduled_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchScheduledAtSchema),
                  v.length(2),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchSlugSchema),
                  v.length(2),
                ),
                status: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchStatusSchema),
                  v.length(2),
                ),
                tournament_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                winner_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    ]),
                  ),
                  v.length(2),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        page: v.optional(
          v.union([
            v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            v.strictObject({
              number: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  '1',
                ),
                v.metadata({ default: 1 }),
              ),
              size: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(100),
                  ),
                  '50',
                ),
                v.metadata({ default: 50 }),
              ),
            }),
          ]),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
      v.object({
        league_id_or_slug: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            LeagueSlugSchema,
          ]),
          v.description('A league ID or slug'),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        filter: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                begin_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchBeginAtSchema),
                  v.minLength(1),
                ),
                detailed_stats: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether the match offers full stats'),
                ),
                draw: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether result of the match is a draw'),
                ),
                end_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchEndAtSchema),
                  v.minLength(1),
                ),
                finished: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                forfeit: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether match was forfeited'),
                ),
                future: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                league_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                match_type: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchTypeSchema),
                  v.minLength(1),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchModifiedAtSchema),
                  v.minLength(1),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchNameSchema),
                  v.minLength(1),
                ),
                not_started: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                number_of_games: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                      v.description('Number of games'),
                    ),
                  ),
                  v.minLength(1),
                ),
                opponent_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.union([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 1 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(1),
                        ),
                        TeamSlugSchema,
                      ]),
                      v.description('A team ID or slug'),
                    ),
                  ),
                  v.minLength(1),
                ),
                past: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                running: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                scheduled_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchScheduledAtSchema),
                  v.minLength(1),
                ),
                serie_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchSlugSchema),
                  v.minLength(1),
                ),
                status: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchStatusSchema),
                  v.minLength(1),
                ),
                tournament_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                unscheduled: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                videogame: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.union([
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              enum: [1, 3, 4, 14, 20, 22, 23, 24, 25, 26],
                            }),
                            v.transform((input) => Number(input)),
                            v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(4),
                              v.literal(14),
                              v.literal(20),
                              v.literal(22),
                              v.literal(23),
                              v.literal(24),
                              v.literal(25),
                              v.literal(26),
                            ]),
                          ),
                          v.description('A videogame ID'),
                        ),
                        VideogameSlugSchema,
                      ]),
                      v.description('A videogame ID or slug'),
                    ),
                  ),
                  v.minLength(1),
                ),
                winner_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    ]),
                  ),
                  v.minLength(1),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        search: v.optional(SearchOverMatchesSchema),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
            ),
            v.minLength(1),
          ),
        ),
        range: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                begin_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchBeginAtSchema),
                  v.length(2),
                ),
                detailed_stats: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Whether the match offers full stats'),
                    ),
                  ),
                  v.length(2),
                ),
                draw: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Whether result of the match is a draw'),
                    ),
                  ),
                  v.length(2),
                ),
                end_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchEndAtSchema),
                  v.length(2),
                ),
                forfeit: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Whether match was forfeited'),
                    ),
                  ),
                  v.length(2),
                ),
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                match_type: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchTypeSchema),
                  v.length(2),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchModifiedAtSchema),
                  v.length(2),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchNameSchema),
                  v.length(2),
                ),
                number_of_games: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                      v.description('Number of games'),
                    ),
                  ),
                  v.length(2),
                ),
                scheduled_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchScheduledAtSchema),
                  v.length(2),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchSlugSchema),
                  v.length(2),
                ),
                status: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchStatusSchema),
                  v.length(2),
                ),
                tournament_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                winner_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    ]),
                  ),
                  v.length(2),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        page: v.optional(
          v.union([
            v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            v.strictObject({
              number: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  '1',
                ),
                v.metadata({ default: 1 }),
              ),
              size: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(100),
                  ),
                  '50',
                ),
                v.metadata({ default: 50 }),
              ),
            }),
          ]),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
      v.object({
        league_id_or_slug: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            LeagueSlugSchema,
          ]),
          v.description('A league ID or slug'),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        filter: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                begin_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchBeginAtSchema),
                  v.minLength(1),
                ),
                detailed_stats: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether the match offers full stats'),
                ),
                draw: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether result of the match is a draw'),
                ),
                end_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchEndAtSchema),
                  v.minLength(1),
                ),
                finished: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                forfeit: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether match was forfeited'),
                ),
                future: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                league_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                match_type: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchTypeSchema),
                  v.minLength(1),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchModifiedAtSchema),
                  v.minLength(1),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchNameSchema),
                  v.minLength(1),
                ),
                not_started: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                number_of_games: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                      v.description('Number of games'),
                    ),
                  ),
                  v.minLength(1),
                ),
                opponent_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.union([
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                          v.metadata({ type: 'integer', minimum: 1 }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.safeInteger(),
                          v.minValue(1),
                        ),
                        TeamSlugSchema,
                      ]),
                      v.description('A team ID or slug'),
                    ),
                  ),
                  v.minLength(1),
                ),
                past: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                running: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                scheduled_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchScheduledAtSchema),
                  v.minLength(1),
                ),
                serie_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchSlugSchema),
                  v.minLength(1),
                ),
                status: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchStatusSchema),
                  v.minLength(1),
                ),
                tournament_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                unscheduled: v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                videogame: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.union([
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              enum: [1, 3, 4, 14, 20, 22, 23, 24, 25, 26],
                            }),
                            v.transform((input) => Number(input)),
                            v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(4),
                              v.literal(14),
                              v.literal(20),
                              v.literal(22),
                              v.literal(23),
                              v.literal(24),
                              v.literal(25),
                              v.literal(26),
                            ]),
                          ),
                          v.description('A videogame ID'),
                        ),
                        VideogameSlugSchema,
                      ]),
                      v.description('A videogame ID or slug'),
                    ),
                  ),
                  v.minLength(1),
                ),
                winner_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    ]),
                  ),
                  v.minLength(1),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        search: v.optional(SearchOverMatchesSchema),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
            ),
            v.minLength(1),
          ),
        ),
        range: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                begin_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchBeginAtSchema),
                  v.length(2),
                ),
                detailed_stats: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Whether the match offers full stats'),
                    ),
                  ),
                  v.length(2),
                ),
                draw: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Whether result of the match is a draw'),
                    ),
                  ),
                  v.length(2),
                ),
                end_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchEndAtSchema),
                  v.length(2),
                ),
                forfeit: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('Whether match was forfeited'),
                    ),
                  ),
                  v.length(2),
                ),
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                match_type: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchTypeSchema),
                  v.length(2),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchModifiedAtSchema),
                  v.length(2),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchNameSchema),
                  v.length(2),
                ),
                number_of_games: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 0 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(0),
                      ),
                      v.description('Number of games'),
                    ),
                  ),
                  v.length(2),
                ),
                scheduled_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchScheduledAtSchema),
                  v.length(2),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchSlugSchema),
                  v.length(2),
                ),
                status: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(MatchStatusSchema),
                  v.length(2),
                ),
                tournament_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                winner_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    ]),
                  ),
                  v.length(2),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        page: v.optional(
          v.union([
            v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            v.strictObject({
              number: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  '1',
                ),
                v.metadata({ default: 1 }),
              ),
              size: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(100),
                  ),
                  '50',
                ),
                v.metadata({ default: 50 }),
              ),
            }),
          ]),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
      v.object({
        league_id_or_slug: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            LeagueSlugSchema,
          ]),
          v.description('A league ID or slug'),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        filter: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                begin_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieBeginAtSchema),
                  v.minLength(1),
                ),
                description: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieDescriptionSchema),
                  v.minLength(1),
                ),
                end_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieEndAtSchema),
                  v.minLength(1),
                ),
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                league_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieModifiedAtSchema),
                  v.minLength(1),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieNameSchema),
                  v.minLength(1),
                ),
                season: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieSeasonSchema),
                  v.minLength(1),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieSlugSchema),
                  v.minLength(1),
                ),
                tier: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieTierSchema),
                  v.minLength(1),
                ),
                winner_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    ]),
                  ),
                  v.minLength(1),
                ),
                winner_type: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(OpponentTypeSchema),
                  v.minLength(1),
                ),
                year: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 2012 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(2012),
                    ),
                  ),
                  v.minLength(1),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        search: v.optional(SearchOverSeriesSchema),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
            ),
            v.minLength(1),
          ),
        ),
        range: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                begin_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieBeginAtSchema),
                  v.length(2),
                ),
                description: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieDescriptionSchema),
                  v.length(2),
                ),
                end_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieEndAtSchema),
                  v.length(2),
                ),
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                league_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieModifiedAtSchema),
                  v.length(2),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieNameSchema),
                  v.length(2),
                ),
                season: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieSeasonSchema),
                  v.length(2),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieSlugSchema),
                  v.length(2),
                ),
                tier: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(SerieTierSchema),
                  v.length(2),
                ),
                winner_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    ]),
                  ),
                  v.length(2),
                ),
                winner_type: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(OpponentTypeSchema),
                  v.length(2),
                ),
                year: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 2012 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(2012),
                    ),
                  ),
                  v.length(2),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        page: v.optional(
          v.union([
            v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            v.strictObject({
              number: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  '1',
                ),
                v.metadata({ default: 1 }),
              ),
              size: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(100),
                  ),
                  '50',
                ),
                v.metadata({ default: 50 }),
              ),
            }),
          ]),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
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
      v.object({
        league_id_or_slug: v.pipe(
          v.union([
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            LeagueSlugSchema,
          ]),
          v.description('A league ID or slug'),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        filter: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                begin_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TournamentBeginAtSchema),
                  v.minLength(1),
                ),
                end_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TournamentEndAtSchema),
                  v.minLength(1),
                ),
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                live_supported: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                  ),
                  v.description('Whether live is supported'),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TournamentModifiedAtSchema),
                  v.minLength(1),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TournamentNameSchema),
                  v.minLength(1),
                ),
                prizepool: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TournamentPrizepoolSchema),
                  v.minLength(1),
                ),
                serie_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.minLength(1),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TournamentSlugSchema),
                  v.minLength(1),
                ),
                winner_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    ]),
                  ),
                  v.minLength(1),
                ),
                winner_type: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(OpponentTypeSchema),
                  v.minLength(1),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        search: v.optional(SearchOverShortTournamentsSchema),
        sort: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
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
            ),
            v.minLength(1),
          ),
        ),
        range: v.optional(
          v.pipe(
            v.partial(
              v.strictObject({
                begin_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TournamentBeginAtSchema),
                  v.length(2),
                ),
                end_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TournamentEndAtSchema),
                  v.length(2),
                ),
                id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                modified_at: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TournamentModifiedAtSchema),
                  v.length(2),
                ),
                name: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TournamentNameSchema),
                  v.length(2),
                ),
                prizepool: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TournamentPrizepoolSchema),
                  v.length(2),
                ),
                serie_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer', minimum: 1 }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                      v.minValue(1),
                    ),
                  ),
                  v.length(2),
                ),
                slug: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(TournamentSlugSchema),
                  v.length(2),
                ),
                winner_id: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.union([
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: 1 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(1),
                      ),
                    ]),
                  ),
                  v.length(2),
                ),
                winner_type: v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(OpponentTypeSchema),
                  v.length(2),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
        ),
        page: v.optional(
          v.union([
            v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            v.strictObject({
              number: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                  ),
                  '1',
                ),
                v.metadata({ default: 1 }),
              ),
              size: v.pipe(
                v.optional(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(100),
                  ),
                  '50',
                ),
                v.metadata({ default: 50 }),
              ),
            }),
          ]),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
