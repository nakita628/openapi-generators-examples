import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const BenchmarksResponseSchema = Schema.Struct({
  hero_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  result: Schema.optionalKey(
    Schema.Struct({
      gold_per_min: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            percentile: Schema.optionalKey(Schema.Number.annotate({ description: 'percentile' })),
            value: Schema.optionalKey(Schema.Number.annotate({ description: 'value' })),
          }),
        ),
      ),
      xp_per_min: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            percentile: Schema.optionalKey(Schema.Number.annotate({ description: 'percentile' })),
            value: Schema.optionalKey(Schema.Number.annotate({ description: 'value' })),
          }),
        ),
      ),
      kills_per_min: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            percentile: Schema.optionalKey(Schema.Number.annotate({ description: 'percentile' })),
            value: Schema.optionalKey(Schema.Number.annotate({ description: 'value' })),
          }),
        ),
      ),
      deaths_per_min: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            percentile: Schema.optionalKey(Schema.Number.annotate({ description: 'percentile' })),
            value: Schema.optionalKey(Schema.Number.annotate({ description: 'value' })),
          }),
        ),
      ),
      assists_per_min: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            percentile: Schema.optionalKey(Schema.Number.annotate({ description: 'percentile' })),
            value: Schema.optionalKey(Schema.Number.annotate({ description: 'value' })),
          }),
        ),
      ),
      last_hits_per_min: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            percentile: Schema.optionalKey(Schema.Number.annotate({ description: 'percentile' })),
            value: Schema.optionalKey(Schema.Number.annotate({ description: 'value' })),
          }),
        ),
      ),
      denies_per_min: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            percentile: Schema.optionalKey(Schema.Number.annotate({ description: 'percentile' })),
            value: Schema.optionalKey(Schema.Number.annotate({ description: 'value' })),
          }),
        ),
      ),
      hero_damage_per_min: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            percentile: Schema.optionalKey(Schema.Number.annotate({ description: 'percentile' })),
            value: Schema.optionalKey(Schema.Number.annotate({ description: 'value' })),
          }),
        ),
      ),
      hero_healing_per_min: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            percentile: Schema.optionalKey(Schema.Number.annotate({ description: 'percentile' })),
            value: Schema.optionalKey(Schema.Number.annotate({ description: 'value' })),
          }),
        ),
      ),
      tower_damage: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            percentile: Schema.optionalKey(Schema.Number.annotate({ description: 'percentile' })),
            value: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'value' }),
            ),
          }),
        ),
      ),
    }).annotate({ description: 'result' }),
  ),
})

export type BenchmarksResponse = Schema.Schema.Type<typeof BenchmarksResponseSchema>

export const DistributionsResponseSchema = Schema.Struct({
  ranks: Schema.optionalKey(
    Schema.Struct({
      rows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            bin: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'bin' }),
            ),
            bin_name: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'bin_name' }),
            ),
            count: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'count' }),
            ),
            cumulative_sum: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({ description: 'cumulative_sum' }),
            ),
          }),
        ).annotate({ description: 'rows' }),
      ),
      sum: Schema.optionalKey(
        Schema.Struct({
          count: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'count' }),
          ),
        }).annotate({ description: 'sum' }),
      ),
    }).annotate({ description: 'ranks' }),
  ),
})

export type DistributionsResponse = Schema.Schema.Type<typeof DistributionsResponseSchema>

export const HeroDurationsResponseSchema = Schema.Struct({
  duration_bin: Schema.optionalKey(
    Schema.String.annotate({ description: 'Lower bound of number of seconds the match lasted' }),
  ),
  games_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of games played' }),
  ),
  wins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of wins' }),
  ),
})

export type HeroDurationsResponse = Schema.Schema.Type<typeof HeroDurationsResponseSchema>

export const HeroItemPopularityResponseSchema = Schema.Struct({
  start_game_items: Schema.optionalKey(
    Schema.Struct({
      item: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of item bought' }),
      ),
    }).annotate({ description: 'Items bought before game started' }),
  ),
  early_game_items: Schema.optionalKey(
    Schema.Struct({
      item: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of item bought' }),
      ),
    }).annotate({
      description: 'Items bought in the first 10 min of the game, with cost at least 700',
    }),
  ),
  mid_game_items: Schema.optionalKey(
    Schema.Struct({
      item: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of item bought' }),
      ),
    }).annotate({
      description: 'Items bought between 10 and 25 min of the game, with cost at least 2000',
    }),
  ),
  late_game_items: Schema.optionalKey(
    Schema.Struct({
      item: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of item bought' }),
      ),
    }).annotate({
      description: 'Items bought at least 25 min after game started, with cost at least 4000',
    }),
  ),
})

export type HeroItemPopularityResponse = Schema.Schema.Type<typeof HeroItemPopularityResponseSchema>

export const HeroMatchupsResponseSchema = Schema.Struct({
  hero_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  games_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of games played' }),
  ),
  wins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of games won' }),
  ),
  advantage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Lower bound of the Wilson score interval for the win rate, as a percentage. What the hero matchups page sorts by',
    }),
  ),
})

export type HeroMatchupsResponse = Schema.Schema.Type<typeof HeroMatchupsResponseSchema>

export const HeroObjectResponseSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The ID value of the hero played',
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Dota hero command name',
      jsonSchemaExamples: ['npc_dota_hero_antimage'],
    }),
  ),
  localized_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hero name', jsonSchemaExamples: ['Anti-Mage'] }),
  ),
  primary_attr: Schema.optionalKey(
    Schema.String.annotate({ description: "Hero primary shorthand attribute name, e.g. 'agi'" }),
  ),
  attack_type: Schema.optionalKey(
    Schema.String.annotate({ description: "Hero attack type, either 'Melee' or 'Ranged'" }),
  ),
  roles: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "A hero's role in the game" })),
  ),
})

export type HeroObjectResponse = Schema.Schema.Type<typeof HeroObjectResponseSchema>

export const HeroStatsResponseSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Dota hero command name',
      jsonSchemaExamples: ['npc_dota_hero_antimage'],
    }),
  ),
  localized_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hero name', jsonSchemaExamples: ['Anti-Mage'] }),
  ),
  primary_attr: Schema.optionalKey(Schema.String.annotate({ description: 'primary_attr' })),
  attack_type: Schema.optionalKey(Schema.String.annotate({ description: 'attack_type' })),
  roles: Schema.optionalKey(Schema.Array(Schema.String).annotate({ description: 'roles' })),
  img: Schema.optionalKey(Schema.String.annotate({ description: 'img' })),
  icon: Schema.optionalKey(Schema.String.annotate({ description: 'icon' })),
  base_health: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'base_health' }),
  ),
  base_health_regen: Schema.optionalKey(
    Schema.Number.annotate({ description: 'base_health_regen' }),
  ),
  base_mana: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'base_mana' }),
  ),
  base_mana_regen: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'base_mana_regen' }),
  ),
  base_armor: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'base_armor' }),
  ),
  base_mr: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'base_mr' }),
  ),
  base_attack_min: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'base_attack_min' }),
  ),
  base_attack_max: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'base_attack_max' }),
  ),
  base_str: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'base_str' }),
  ),
  base_agi: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'base_agi' }),
  ),
  base_int: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'base_int' }),
  ),
  str_gain: Schema.optionalKey(Schema.Number.annotate({ description: 'str_gain' })),
  agi_gain: Schema.optionalKey(Schema.Number.annotate({ description: 'agi_gain' })),
  int_gain: Schema.optionalKey(Schema.Number.annotate({ description: 'int_gain' })),
  attack_range: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'attack_range' }),
  ),
  projectile_speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'projectile_speed' }),
  ),
  attack_rate: Schema.optionalKey(Schema.Number.annotate({ description: 'attack_rate' })),
  base_attack_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'base_attack_time' }),
  ),
  attack_point: Schema.optionalKey(Schema.Number.annotate({ description: 'attack_point' })),
  move_speed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'move_speed' }),
  ),
  turn_rate: Schema.optionalKey(Schema.Number.annotate({ description: 'turn_rate' })),
  cm_enabled: Schema.optionalKey(Schema.Boolean.annotate({ description: 'cm_enabled' })),
  legs: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'legs' })),
  day_vision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'day_vision' }),
  ),
  night_vision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'night_vision' }),
  ),
  hero_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  turbo_picks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Picks in Turbo mode this month' }),
  ),
  turbo_wins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Wins in Turbo mode this month' }),
  ),
  pro_ban: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'pro_ban' }),
  ),
  pro_win: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'pro_win' }),
  ),
  pro_pick: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'pro_pick' }),
  ),
  '1_pick': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Herald picks' }),
  ),
  '1_win': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Herald wins' }),
  ),
  '2_pick': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Guardian picks' }),
  ),
  '2_win': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Guardian wins' }),
  ),
  '3_pick': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Crusader picks' }),
  ),
  '3_win': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Crusader wins' }),
  ),
  '4_pick': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Archon picks' }),
  ),
  '4_win': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Archon wins' }),
  ),
  '5_pick': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Legend picks' }),
  ),
  '5_win': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Legend wins' }),
  ),
  '6_pick': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Ancient picks' }),
  ),
  '6_win': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Ancient wins' }),
  ),
  '7_pick': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Divine picks' }),
  ),
  '7_win': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Divine wins' }),
  ),
  '8_pick': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Immortal picks' }),
  ),
  '8_win': Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Immortal wins' }),
  ),
})

export type HeroStatsResponse = Schema.Schema.Type<typeof HeroStatsResponseSchema>

export const LeagueObjectResponseSchema = Schema.Struct({
  leagueid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'leagueid' }),
  ),
  ticket: Schema.optionalKey(Schema.String.annotate({ description: 'ticket' })),
  banner: Schema.optionalKey(Schema.String.annotate({ description: 'banner' })),
  tier: Schema.optionalKey(Schema.String.annotate({ description: 'tier' })),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'League name',
      jsonSchemaExamples: ['ASUS ROG DreamLeague Season 4'],
    }),
  ),
})

export type LeagueObjectResponse = Schema.Schema.Type<typeof LeagueObjectResponseSchema>

export const MatchObjectResponseSchema = Schema.Struct({
  match_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID number of the match assigned by Valve',
      jsonSchemaExamples: [3703866531],
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Duration of the game in seconds',
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Unix timestamp at which the game started',
    }),
  ),
  radiant_team_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "The Radiant's team_id" }),
  ),
  radiant_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The Radiant's team name" }),
  ),
  dire_team_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "The Dire's team_id" }),
  ),
  dire_name: Schema.optionalKey(Schema.String.annotate({ description: "The Dire's team name" })),
  leagueid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Identifier for the league the match took place in',
    }),
  ),
  league_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of league the match took place in' }),
  ),
  series_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Identifier for the series of the match',
    }),
  ),
  series_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Type of series the match was' }),
  ),
  radiant_score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of kills the Radiant team had when the match ended',
    }),
  ),
  dire_score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of kills the Dire team had when the match ended',
    }),
  ),
  radiant_win: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Boolean indicating whether Radiant won the match',
    }),
  ),
  radiant: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the team/player/hero was on Radiant' }),
  ),
})

export type MatchObjectResponse = Schema.Schema.Type<typeof MatchObjectResponseSchema>

export const MatchResponseSchema = Schema.Struct({
  match_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID number of the match assigned by Valve',
      jsonSchemaExamples: [3703866531],
    }),
  ),
  barracks_status_dire: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Bitmask. An integer that represents a binary of which barracks are still standing. 63 would mean all barracks still stand at the end of the game.',
    }),
  ),
  barracks_status_radiant: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Bitmask. An integer that represents a binary of which barracks are still standing. 63 would mean all barracks still stand at the end of the game.',
    }),
  ),
  chat: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Time in seconds at which the message was said',
          }),
        ),
        unit: Schema.optionalKey(
          Schema.String.annotate({ description: 'Name of the player who sent the message' }),
        ),
        key: Schema.optionalKey(
          Schema.String.annotate({ description: 'The message the player sent' }),
        ),
        slot: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'slot' }),
        ),
        player_slot: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
          }),
        ),
      }),
    ).annotate({ description: 'Array containing information on the chat of the game' }),
  ),
  cluster: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'cluster' }),
  ),
  cosmetics: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
      description: 'cosmetics',
    }),
  ),
  dire_score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of kills the Dire team had when the match ended',
    }),
  ),
  draft_timings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        order: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'order' }),
        ),
        pick: Schema.optionalKey(Schema.Boolean.annotate({ description: 'pick' })),
        active_team: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'active_team' }),
        ),
        hero_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID value of the hero played',
          }),
        ),
        player_slot: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
          }),
        ),
        extra_time: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'extra_time' }),
        ),
        total_time_taken: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'total_time_taken' }),
        ),
      }).annotate({ description: 'draft_stage' }),
    ).annotate({ description: 'draft_timings' }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Duration of the game in seconds',
    }),
  ),
  engine: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'engine' }),
  ),
  first_blood_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Time in seconds at which first blood occurred',
    }),
  ),
  game_mode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
    }),
  ),
  human_players: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of human players in the game',
    }),
  ),
  leagueid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'leagueid' }),
  ),
  lobby_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
    }),
  ),
  match_seq_num: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'match_seq_num' }),
  ),
  negative_votes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of negative votes the replay received in the in-game client',
    }),
  ),
  objectives: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'objectives' }),
  ),
  picks_bans: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        is_pick: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Boolean indicating whether the choice is a pick or a ban',
          }),
        ),
        hero_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID value of the hero played',
          }),
        ),
        team: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The team that picked or banned the hero',
          }),
        ),
        order: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The order of the pick or ban',
          }),
        ),
      }),
    ).annotate({
      description:
        'Array containing information on the draft. Each item contains a boolean relating to whether the choice is a pick or a ban, the hero ID, the team the picked or banned it, and the order.',
    }),
  ),
  positive_votes: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of positive votes the replay received in the in-game client',
    }),
  ),
  radiant_gold_adv: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'Array of the Radiant gold advantage at each minute in the game. A negative number means that Radiant is behind, and thus it is their gold disadvantage. ',
    }),
  ),
  radiant_score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of kills the Radiant team had when the match ended',
    }),
  ),
  radiant_win: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Boolean indicating whether Radiant won the match',
    }),
  ),
  radiant_xp_adv: Schema.optionalKey(
    Schema.Array(Schema.Number).annotate({
      description:
        'Array of the Radiant experience advantage at each minute in the game. A negative number means that Radiant is behind, and thus it is their experience disadvantage. ',
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Unix timestamp at which the game started',
    }),
  ),
  teamfights: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.Struct({}))).annotate({ description: 'teamfights' }),
  ),
  tower_status_dire: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Bitmask. An integer that represents a binary of which Dire towers are still standing.',
    }),
  ),
  tower_status_radiant: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Bitmask. An integer that represents a binary of which Radiant towers are still standing.',
    }),
  ),
  version: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Parse version, used internally by OpenDota',
    }),
  ),
  replay_salt: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'replay_salt' }),
  ),
  series_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'series_id' }),
  ),
  series_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'series_type' }),
  ),
  radiant_team: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'radiant_team' })),
  dire_team: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'dire_team' })),
  league: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'league' })),
  skill: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Skill bracket assigned by Valve (Normal, High, Very High)',
    }),
  ),
  players: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        match_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID number of the match assigned by Valve',
            jsonSchemaExamples: [3703866531],
          }),
        ),
        player_slot: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
          }),
        ),
        ability_upgrades_arr: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'An array describing how abilities were upgraded',
          }),
        ),
        ability_uses: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object containing information on how many times the played used their abilities',
          }),
        ),
        ability_targets: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Object containing information on who the player used their abilities on',
          }),
        ),
        damage_targets: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object containing information on how and how much damage the player dealt to other heroes',
          }),
        ),
        account_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'The player account ID' }),
        ),
        actions: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object containing information on how many and what type of actions the player issued to their hero',
          }),
        ),
        additional_units: Schema.optionalKey(
          Schema.NullOr(Schema.Array(Schema.Struct({}))).annotate({
            description:
              'Object containing information on additional units the player had under their control',
          }),
        ),
        assists: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of assists the player had',
          }),
        ),
        backpack_0: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Item in backpack slot 0' }),
        ),
        backpack_1: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Item in backpack slot 1' }),
        ),
        backpack_2: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Item in backpack slot 2' }),
        ),
        buyback_log: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Time in seconds the buyback occurred',
                }),
              ),
              slot: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'slot' }),
              ),
              player_slot: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                }),
              ),
            }),
          ).annotate({ description: 'Array containing information about buybacks' }),
        ),
        camps_stacked: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of camps stacked' }),
        ),
        camps_stacked_t: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Array containing number of camps stacked at different times of the match',
          }),
        ),
        connection_log: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Game time in seconds the event ocurred',
                }),
              ),
              event: Schema.optionalKey(
                Schema.String.annotate({ description: 'Event that occurred' }),
              ),
              player_slot: Schema.optionalKey(
                Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                  description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                }),
              ),
            }),
          ).annotate({
            description:
              "Array containing information about the player's disconnections and reconnections",
          }),
        ),
        creeps_stacked: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of creeps stacked' }),
        ),
        damage: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object containing information about damage dealt by the player to different units',
          }),
        ),
        damage_inflictor: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              "Object containing information about about the sources of this player's damage to heroes",
          }),
        ),
        damage_inflictor_received: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object containing information about the sources of damage received by this player from heroes',
          }),
        ),
        damage_taken: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Object containing information about from whom the player took damage',
          }),
        ),
        deaths: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of deaths' }),
        ),
        denies: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of denies' }),
        ),
        dn_t: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Array containing number of denies at different times of the match',
          }),
        ),
        gold: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Gold at the end of the game',
          }),
        ),
        gold_per_min: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Gold Per Minute obtained by this player',
          }),
        ),
        gold_reasons: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object containing information on how the player gainined gold over the course of the match',
          }),
        ),
        gold_spent: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'How much gold the player spent',
          }),
        ),
        gold_t: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Array containing total gold at different times of the match',
          }),
        ),
        hero_damage: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Hero Damage Dealt' }),
        ),
        hero_damage_t: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description:
              "Array containing cumulative damage dealt to enemy heroes at each minute of the match, taken from the game's own hero damage counter, the one hero_damage comes from, so the final value matches hero_damage up to the last minute boundary. Empty for replays without that counter",
          }),
        ),
        hero_healing: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Hero Healing Done' }),
        ),
        hero_healing_t: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'Array containing cumulative healing done to other heroes at each minute of the match, as computed from the replay combat log. Follows the hero_healing scoreboard definition (self-healing excluded), so the final value matches hero_healing up to the last minute boundary',
          }),
        ),
        tower_damage_t: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description:
              "Array containing cumulative damage dealt to towers at each minute of the match, taken from the game's own tower damage counter, the one tower_damage comes from, so the final value matches tower_damage up to the last minute boundary. Empty for replays without that counter",
          }),
        ),
        hero_hits: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object containing information on how many ticks of damages the hero inflicted with different spells and damage inflictors',
          }),
        ),
        hero_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID value of the hero played',
          }),
        ),
        item_0: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "Item in the player's first slot",
          }),
        ),
        item_1: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "Item in the player's second slot",
          }),
        ),
        item_2: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "Item in the player's third slot",
          }),
        ),
        item_3: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "Item in the player's fourth slot",
          }),
        ),
        item_4: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "Item in the player's fifth slot",
          }),
        ),
        item_5: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: "Item in the player's sixth slot",
          }),
        ),
        item_uses: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Object containing information about how many times a player used items',
          }),
        ),
        kill_streaks: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: "Object containing information about the player's killstreaks",
          }),
        ),
        killed: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Object containing information about what units the player killed',
          }),
        ),
        killed_by: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Object containing information about who killed the player',
          }),
        ),
        kills: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of kills' }),
        ),
        kills_log: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Time in seconds the player killed the hero',
                }),
              ),
              key: Schema.optionalKey(Schema.String.annotate({ description: 'Hero killed' })),
            }),
          ).annotate({
            description:
              'Array containing information on which hero the player killed at what time',
          }),
        ),
        assists_log: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Time in seconds of the death the player was credited for',
                }),
              ),
              key: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "Hero that died. Usually an enemy; the game also credits some assists on a death on the player's own side",
                }),
              ),
              ambiguous: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    "Present and true when two heroes died on the same tick and the replay doesn't tell which of them the assist was for, so the hero named in key is one of them rather than a certainty. Only seen on old replays that predate the combat log assist list",
                }),
              ),
            }),
          ).annotate({
            description:
              'Array containing information on which hero the player assisted in killing at what time. Only present for matches parsed after the field was added',
          }),
        ),
        deaths_log: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Time in seconds the player died',
                }),
              ),
              key: Schema.optionalKey(
                Schema.String.annotate({ description: 'Name of the killing unit' }),
              ),
              gold_lost: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Gold the player lost to this death. Sums to the negative gold_reasons bucket 1',
                }),
              ),
              gold_fed: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    "Gold the enemy team collected for this kill, split between the killer and the assisters. Sums to the enemy's gold_reasons bucket 12, and is larger than gold_lost because the bounty is not what the victim drops. 0 for deaths that pay no bounty, such as a suicide or a death with no enemy hero in range",
                }),
              ),
              gold_fed_shared: Schema.optionalKey(
                Schema.Boolean.annotate({
                  description:
                    'Present and true when another death on the same side claimed the same payout, so one of the two entries carries all of it and the other carries 0. Their sum is still what that side fed, but neither number stands on its own',
                }),
              ),
              time_dead: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description:
                    'Seconds spent dead after this death. Absent if the match ended before the respawn',
                }),
              ),
            }),
          ).annotate({
            description:
              "Array containing information on the player's deaths: when they died, to whom, the gold lost, the gold the enemy collected and the time spent dead. Only present for matches parsed after the field was added",
          }),
        ),
        lane_pos: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Object containing information on lane position',
          }),
        ),
        last_hits: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of last hits' }),
        ),
        leaver_status: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
          }),
        ),
        level: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Level at the end of the game',
          }),
        ),
        lh_t: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Array describing last hits at each minute in the game',
          }),
        ),
        life_state: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'life_state' })),
        max_hero_hit: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object with information on the highest damage instance the player inflicted',
          }),
        ),
        multi_kills: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object with information on the number of the number of multikills the player had',
          }),
        ),
        obs: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object with information on where the player placed observer wards. The location takes the form (outer number, inner number) and are from ~64-192.',
          }),
        ),
        obs_left_log: Schema.optionalKey(
          Schema.Array(Schema.Struct({})).annotate({ description: 'obs_left_log' }),
        ),
        obs_log: Schema.optionalKey(
          Schema.Array(Schema.Struct({})).annotate({
            description:
              'Object containing information on when and where the player placed observer wards',
          }),
        ),
        obs_placed: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of observer wards placed',
          }),
        ),
        party_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'party_id' }),
        ),
        permanent_buffs: Schema.optionalKey(
          Schema.Array(Schema.Struct({})).annotate({
            description:
              'Array describing permanent buffs the player had at the end of the game. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/permanent_buffs.json',
          }),
        ),
        hero_variant: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
          }),
        ),
        pings: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Total number of pings' }),
        ),
        purchase: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Object containing information on the items the player purchased',
          }),
        ),
        purchase_log: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Time in seconds the item was bought',
                }),
              ),
              key: Schema.optionalKey(Schema.String.annotate({ description: 'String item ID' })),
              charges: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Integer amount of charges',
                }),
              ),
            }),
          ).annotate({ description: 'Object containing information on when items were purchased' }),
        ),
        rune_pickups: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of runes picked up',
          }),
        ),
        runes: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.Number.check(Schema.isInt())).annotate({
            description: 'Object with information about which runes the player picked up',
          }),
        ),
        runes_log: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Time in seconds rune picked up',
                }),
              ),
              key: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ description: 'key' }),
              ),
            }),
          ).annotate({ description: 'Array with information on when runes were picked up' }),
        ),
        sen: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object with information on where sentries were placed. The location takes the form (outer number, inner number) and are from ~64-192.',
          }),
        ),
        sen_left_log: Schema.optionalKey(
          Schema.Array(Schema.Struct({})).annotate({
            description:
              'Array containing information on when and where the player placed sentries',
          }),
        ),
        sen_log: Schema.optionalKey(
          Schema.Array(Schema.Struct({})).annotate({
            description:
              'Array with information on when and where sentries were placed by the player',
          }),
        ),
        sen_placed: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'How many sentries were placed by the player',
          }),
        ),
        stuns: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Total stun duration of all stuns by the player' }),
        ),
        times: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'Time in seconds corresponding to the time of entries of other arrays in the match.',
          }),
        ),
        tower_damage: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total tower damage done by the player',
          }),
        ),
        xp_per_min: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Experience Per Minute obtained by the player',
          }),
        ),
        xp_reasons: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: "Object containing information on the sources of this player's experience",
          }),
        ),
        xp_t: Schema.optionalKey(
          Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Experience at each minute of the game',
          }),
        ),
        personaname: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: "Player's Steam name",
            jsonSchemaExamples: ['420 booty wizard'],
          }),
        ),
        name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'name' })),
        last_login: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: "Time of player's last login" }),
        ),
        radiant_win: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Boolean indicating whether Radiant won the match',
          }),
        ),
        start_time: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The Unix timestamp at which the game started',
          }),
        ),
        duration: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Duration of the game in seconds',
          }),
        ),
        cluster: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'cluster' }),
        ),
        lobby_type: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
          }),
        ),
        game_mode: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
          }),
        ),
        patch: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Patch ID, from dotaconstants',
          }),
        ),
        region: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Integer corresponding to the region the game was played on',
          }),
        ),
        isRadiant: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Boolean for whether or not the player is on Radiant',
          }),
        ),
        win: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Binary integer representing whether or not the player won',
          }),
        ),
        lose: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Binary integer representing whether or not the player lost',
          }),
        ),
        total_gold: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total gold at the end of the game',
          }),
        ),
        total_xp: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total experience at the end of the game',
          }),
        ),
        kills_per_min: Schema.optionalKey(
          Schema.Number.annotate({ description: 'Number of kills per minute' }),
        ),
        kda: Schema.optionalKey(Schema.Number.annotate({ description: 'kda' })),
        abandons: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'abandons' }),
        ),
        neutral_kills: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of neutral creeps killed',
          }),
        ),
        tower_kills: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of tower kills the player had',
          }),
        ),
        courier_kills: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of courier kills the player had',
          }),
        ),
        lane_kills: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of lane creeps killed by the player',
          }),
        ),
        hero_kills: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of heroes killed by the player',
          }),
        ),
        observer_kills: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of observer wards killed by the player',
          }),
        ),
        sentry_kills: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of sentry wards killed by the player',
          }),
        ),
        roshan_kills: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of roshan kills (last hit on roshan) the player had',
          }),
        ),
        necronomicon_kills: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of Necronomicon creeps killed by the player',
          }),
        ),
        ancient_kills: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of Ancient creeps killed by the player',
          }),
        ),
        buyback_count: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of buyback the player used',
          }),
        ),
        observer_uses: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of observer wards used',
          }),
        ),
        sentry_uses: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Number of sentry wards used',
          }),
        ),
        lane_efficiency: Schema.optionalKey(
          Schema.Number.annotate({ description: 'lane_efficiency' }),
        ),
        lane_efficiency_pct: Schema.optionalKey(
          Schema.Number.annotate({ description: 'lane_efficiency_pct' }),
        ),
        lane: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description: 'Integer referring to which lane the hero laned in',
          }),
        ),
        lane_role: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'lane_role' }),
        ),
        is_roaming: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({
            description: 'Boolean referring to whether or not the player roamed',
          }),
        ),
        position_est: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
            description:
              'Estimated position (1-5) of the player within their team, from early farm priority and lane data. Only present on parsed matches',
          }),
        ),
        purchase_time: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Object with information on when the player last purchased an item',
          }),
        ),
        first_purchase_time: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Object with information on when the player first puchased an item',
          }),
        ),
        item_win: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Object with information on whether or not the item won',
          }),
        ),
        item_usage: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object containing binary integers the tell whether the item was purchased by the player (note: this is always 1)',
          }),
        ),
        purchase_tpscroll: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Total number of TP scrolls purchased by the player',
          }),
        ),
        actions_per_min: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'Actions per minute' }),
        ),
        life_state_dead: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'life_state_dead' }),
        ),
        rank_tier: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The rank tier of the player. Tens place indicates rank, ones place indicates stars.',
          }),
        ),
        cosmetics: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              item_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
              name: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ description: 'name' }),
              ),
              prefab: Schema.optionalKey(Schema.String),
              creation_date: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              ),
              image_inventory: Schema.optionalKey(Schema.NullOr(Schema.String)),
              image_path: Schema.optionalKey(Schema.NullOr(Schema.String)),
              item_description: Schema.optionalKey(Schema.NullOr(Schema.String)),
              item_name: Schema.optionalKey(Schema.String),
              item_rarity: Schema.optionalKey(Schema.NullOr(Schema.String)),
              item_type_name: Schema.optionalKey(Schema.NullOr(Schema.String)),
              used_by_heroes: Schema.optionalKey(Schema.NullOr(Schema.String)),
            }),
          ).annotate({ description: 'cosmetics' }),
        ),
        benchmarks: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'Object containing information on certain benchmarks like GPM, XPM, KDA, tower damage, etc',
          }),
        ),
        neutral_tokens_log: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Time in seconds at which the token was dropped',
                }),
              ),
              key: Schema.optionalKey(
                Schema.String.annotate({ description: 'Type of token dropped' }),
              ),
            }),
          ).annotate({ description: 'Object containing information on neutral tokens drops' }),
        ),
        neutral_item_history: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              time: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'Time in seconds at which the item was crafted',
                }),
              ),
              item_neutral: Schema.optionalKey(
                Schema.String.annotate({ description: 'Neutral item name' }),
              ),
              item_neutral_enhancement: Schema.optionalKey(
                Schema.String.annotate({ description: 'Neutral enhancement name' }),
              ),
            }),
          ).annotate({ description: 'Object containing information on neutral item history' }),
        ),
      }).annotate({ description: 'player' }),
    ).annotate({ description: 'Array of information on individual players' }),
  ),
  patch: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Patch ID, from dotaconstants' }),
  ),
  region: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Integer corresponding to the region the game was played on',
    }),
  ),
  all_word_counts: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "Word counts of the all chat messages in the player's games",
    }),
  ),
  my_word_counts: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "Word counts of the player's all chat messages" }),
  ),
  throw: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Maximum gold advantage of the player's team if they lost the match",
    }),
  ),
  comeback: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Maximum gold disadvantage of the player's team if they won the match",
    }),
  ),
  loss: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Maximum gold disadvantage of the player's team if they lost the match",
    }),
  ),
  win: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Maximum gold advantage of the player's team if they won the match",
    }),
  ),
  replay_url: Schema.optionalKey(Schema.String.annotate({ description: 'replay_url' })),
  pauses: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        time: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'Time in seconds at which pause started',
          }),
        ),
        duration: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description: 'The duration of the pause',
          }),
        ),
      }),
    ).annotate({
      description:
        'Array containing information about pauses during the game. Each item contains the time and duration of the pause.',
    }),
  ),
})

export type MatchResponse = Schema.Schema.Type<typeof MatchResponseSchema>

export const MetadataResponseSchema = Schema.Struct({
  banner: Schema.optionalKey(Schema.NullOr(Schema.Struct({})).annotate({ description: 'banner' })),
})

export type MetadataResponse = Schema.Schema.Type<typeof MetadataResponseSchema>

export const ParsedMatchesResponseSchema = Schema.Struct({
  match_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID number of the match assigned by Valve',
      jsonSchemaExamples: [3703866531],
    }),
  ),
})

export type ParsedMatchesResponse = Schema.Schema.Type<typeof ParsedMatchesResponseSchema>

export const PlayerCountsResponseSchema = Schema.Struct({
  leaver_status: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
    }),
  ),
  game_mode: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
    }),
  ),
  lobby_type: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
    }),
  ),
  lane_role: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'lane_role' })),
  region: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Integer corresponding to the region the game was played on',
    }),
  ),
  patch: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Patch ID, from dotaconstants' }),
  ),
})

export type PlayerCountsResponse = Schema.Schema.Type<typeof PlayerCountsResponseSchema>

export const PlayerHeroesResponseSchema = Schema.Struct({
  hero_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  last_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'last_played' }),
  ),
  games: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'games' })),
  win: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'win' })),
  with_games: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'with_games' }),
  ),
  with_win: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'with_win' }),
  ),
  against_games: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'against_games' }),
  ),
  against_win: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'against_win' }),
  ),
}).annotate({ description: 'hero' })

export type PlayerHeroesResponse = Schema.Schema.Type<typeof PlayerHeroesResponseSchema>

export const PlayerMatchesResponseSchema = Schema.Struct({
  match_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID number of the match assigned by Valve',
      jsonSchemaExamples: [3703866531],
    }),
  ),
  player_slot: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
    }),
  ),
  radiant_win: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Boolean indicating whether Radiant won the match',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Duration of the game in seconds',
    }),
  ),
  game_mode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
    }),
  ),
  lobby_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
    }),
  ),
  hero_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Unix timestamp at which the game started',
    }),
  ),
  version: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'version' }),
  ),
  kills: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total kills the player had at the end of the game',
    }),
  ),
  deaths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total deaths the player had at the end of the game',
    }),
  ),
  assists: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total assists the player had at the end of the game',
    }),
  ),
  skill: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Skill bracket assigned by Valve (Normal, High, Very High)',
    }),
  ),
  average_rank: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Average rank of players with public match data',
    }),
  ),
  leaver_status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
    }),
  ),
  party_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: "Size of the player's party",
    }),
  ),
  hero_variant: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
    }),
  ),
}).annotate({ description: 'Object containing information on the match' })

export type PlayerMatchesResponse = Schema.Schema.Type<typeof PlayerMatchesResponseSchema>

export const PlayerObjectResponseSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The player account ID' }),
  ),
  steamid: Schema.optionalKey(Schema.String.annotate({ description: "Player's steam identifier" })),
  avatar: Schema.optionalKey(
    Schema.String.annotate({ description: 'Steam picture URL (small picture)' }),
  ),
  avatarmedium: Schema.optionalKey(
    Schema.String.annotate({ description: 'Steam picture URL (medium picture)' }),
  ),
  avatarfull: Schema.optionalKey(
    Schema.String.annotate({ description: 'Steam picture URL (full picture)' }),
  ),
  profileurl: Schema.optionalKey(Schema.String.annotate({ description: 'Steam profile URL' })),
  personaname: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "Player's Steam name",
      jsonSchemaExamples: ['420 booty wizard'],
    }),
  ),
  last_login: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time of last login to OpenDota' }),
  ),
  full_history_time: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "Date and time of last request to refresh player's match history" }),
  ),
  cheese: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Amount of dollars the player has donated to OpenDota',
    }),
  ),
  fh_unavailable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether the refresh of player' match history failed" }),
  ),
  loccountrycode: Schema.optionalKey(
    Schema.String.annotate({ description: "Player's country identifier, e.g. US" }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: "Verified player name, e.g. 'Miracle-'" }),
  ),
  country_code: Schema.optionalKey(
    Schema.String.annotate({ description: "Player's country code" }),
  ),
  fantasy_role: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: "Player's ingame role (core: 1 or support: 2)",
    }),
  ),
  team_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Player's team identifier" }),
  ),
  team_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Team name',
      jsonSchemaExamples: ['Newbee'],
    }),
  ),
  team_tag: Schema.optionalKey(
    Schema.String.annotate({ description: "Player's team shorthand tag, e.g. 'EG'" }),
  ),
  is_locked: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the roster lock is active' }),
  ),
  is_pro: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the player is professional or not' }),
  ),
  locked_until: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'When the roster lock will end' }),
  ),
  computed_mmr: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Rating estimate based on ranked matches',
    }),
  ),
})

export type PlayerObjectResponse = Schema.Schema.Type<typeof PlayerObjectResponseSchema>

export const HeroPlayersResponseSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The player account ID' }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: "Verified player name, e.g. 'Miracle-'" }),
  ),
  team_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: "Player's team identifier",
    }),
  ),
  team_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Team name',
      jsonSchemaExamples: ['Newbee'],
    }),
  ),
  team_tag: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "Player's team shorthand tag, e.g. 'EG'",
    }),
  ),
  games_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of games played' }),
  ),
  wins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of games won' }),
  ),
})

export type HeroPlayersResponse = Schema.Schema.Type<typeof HeroPlayersResponseSchema>

export const PlayerPeersResponseSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The player account ID' }),
  ),
  last_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'last_played' }),
  ),
  win: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'win' })),
  games: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'games' })),
  with_win: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'with_win' }),
  ),
  with_games: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'with_games' }),
  ),
  against_win: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'against_win' }),
  ),
  against_games: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'against_games' }),
  ),
  with_gpm_sum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'with_gpm_sum' }),
  ),
  with_xpm_sum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'with_xpm_sum' }),
  ),
  personaname: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "Player's Steam name",
      jsonSchemaExamples: ['420 booty wizard'],
    }),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'name' })),
  is_contributor: Schema.optionalKey(Schema.Boolean.annotate({ description: 'is_contributor' })),
  is_subscriber: Schema.optionalKey(Schema.Boolean.annotate({ description: 'is_subscriber' })),
  last_login: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'last_login' }),
  ),
  avatar: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'avatar' })),
  avatarfull: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'avatarfull' }),
  ),
})

export type PlayerPeersResponse = Schema.Schema.Type<typeof PlayerPeersResponseSchema>

export const PlayerProsResponseSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The player account ID' }),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'name' })),
  country_code: Schema.optionalKey(Schema.String.annotate({ description: 'country_code' })),
  fantasy_role: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'fantasy_role' }),
  ),
  team_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'team_id' }),
  ),
  team_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Team name',
      jsonSchemaExamples: ['Newbee'],
    }),
  ),
  team_tag: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'team_tag' })),
  is_locked: Schema.optionalKey(Schema.Boolean.annotate({ description: 'is_locked' })),
  is_pro: Schema.optionalKey(Schema.Boolean.annotate({ description: 'is_pro' })),
  locked_until: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'locked_until' }),
  ),
  steamid: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'steamid' })),
  avatar: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'avatar' })),
  avatarmedium: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'avatarmedium' }),
  ),
  avatarfull: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'avatarfull' }),
  ),
  profileurl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'profileurl' }),
  ),
  last_login: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'last_login' }),
  ),
  full_history_time: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'full_history_time' }),
  ),
  cheese: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'cheese' }),
  ),
  fh_unavailable: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({ description: 'fh_unavailable' }),
  ),
  loccountrycode: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'loccountrycode' }),
  ),
  last_played: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'last_played' }),
  ),
  win: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'win' })),
  games: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'games' })),
  with_win: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'with_win' }),
  ),
  with_games: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'with_games' }),
  ),
  against_win: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'against_win' }),
  ),
  against_games: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'against_games' }),
  ),
  with_gpm_sum: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'with_gpm_sum' }),
  ),
  with_xpm_sum: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'with_xpm_sum' }),
  ),
})

export type PlayerProsResponse = Schema.Schema.Type<typeof PlayerProsResponseSchema>

export const PlayerRankingsResponseSchema = Schema.Struct({
  hero_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  score: Schema.optionalKey(Schema.Number.annotate({ description: 'Hero score' })),
  percent_rank: Schema.optionalKey(Schema.Number.annotate({ description: 'percent_rank' })),
  card: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'numeric_rank' }),
  ),
})

export type PlayerRankingsResponse = Schema.Schema.Type<typeof PlayerRankingsResponseSchema>

export const PlayerRatingsResponseSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The player account ID' }),
  ),
  match_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID number of the match assigned by Valve',
      jsonSchemaExamples: [3703866531],
    }),
  ),
  rank_tier: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Rank tier/medal of the player' }),
  ),
  time: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'time' })),
})

export type PlayerRatingsResponse = Schema.Schema.Type<typeof PlayerRatingsResponseSchema>

export const PlayerRecentMatchesResponseSchema = Schema.Struct({
  match_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID number of the match assigned by Valve',
      jsonSchemaExamples: [3703866531],
    }),
  ),
  player_slot: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
    }),
  ),
  radiant_win: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Boolean indicating whether Radiant won the match',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Duration of the game in seconds',
    }),
  ),
  game_mode: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
    }),
  ),
  lobby_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
    }),
  ),
  hero_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Unix timestamp at which the game started',
    }),
  ),
  version: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'version' }),
  ),
  kills: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total kills the player had at the end of the match',
    }),
  ),
  deaths: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total deaths the player had at the end of the match',
    }),
  ),
  assists: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total assists the player had at the end of the match',
    }),
  ),
  skill: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Skill bracket assigned by Valve (Normal, High, Very High). If the skill is unknown, will return null.',
    }),
  ),
  average_rank: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Average rank of players with public match data',
    }),
  ),
  xp_per_min: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Experience Per Minute obtained by the player',
    }),
  ),
  gold_per_min: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Average gold per minute of the player',
    }),
  ),
  hero_damage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total hero damage to enemy heroes',
    }),
  ),
  hero_healing: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Total healing of ally heroes' }),
  ),
  last_hits: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total last hits the player had at the end of the match',
    }),
  ),
  lane: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Integer corresponding to which lane the player laned in for the match',
    }),
  ),
  lane_role: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'lane_role' }),
  ),
  is_roaming: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Boolean describing whether or not the player roamed',
    }),
  ),
  cluster: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'cluster' }),
  ),
  leaver_status: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
    }),
  ),
  party_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Size of the players party. If not in a party, will return 1.',
    }),
  ),
  hero_variant: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
    }),
  ),
}).annotate({ description: 'match' })

export type PlayerRecentMatchesResponse = Schema.Schema.Type<
  typeof PlayerRecentMatchesResponseSchema
>

export const PlayersResponseSchema = Schema.Struct({
  rank_tier: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({ description: "The player's Dota medal/rank" }),
  ),
  leaderboard_rank: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: "The player's rank on the Dota leaderboard (if Immortal)",
    }),
  ),
  computed_mmr: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Rating estimate based on ranked matches',
    }),
  ),
  computed_mmr_turbo: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Rating estimate based on turbo matches',
    }),
  ),
  aliases: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        personaname: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name used by the player' }),
        ),
        name_since: Schema.optionalKey(
          Schema.String.annotate({ description: 'The date the name was used since' }),
        ),
      }),
    ).annotate({ description: 'List of names the player has used on Steam' }),
  ),
  profile: Schema.Struct({
    account_id: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ description: 'The player account ID' }),
    ),
    personaname: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "Player's Steam name",
        jsonSchemaExamples: ['420 booty wizard'],
      }),
    ),
    name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'name' })),
    plus: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Boolean indicating status of current Dota Plus subscription',
      }),
    ),
    cheese: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'cheese' }),
    ),
    steamid: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'steamid' })),
    avatar: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'avatar' })),
    avatarmedium: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'avatarmedium' }),
    ),
    avatarfull: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'avatarfull' }),
    ),
    profileurl: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'profileurl' }),
    ),
    last_login: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'last_login' }),
    ),
    loccountrycode: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'loccountrycode' }),
    ),
    is_contributor: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
      { description: 'Boolean indicating if the user contributed to the development of OpenDota' },
    ),
    is_subscriber: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Boolean indicating if the user subscribed to OpenDota',
    }),
  }).annotate({ description: 'profile' }),
})

export type PlayersResponse = Schema.Schema.Type<typeof PlayersResponseSchema>

export const PlayerTotalsResponseSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String.annotate({ description: 'field' })),
  n: Schema.optionalKey(Schema.Number.check(Schema.isInt()).annotate({ description: 'number' })),
  sum: Schema.optionalKey(Schema.Number.annotate({ description: 'sum' })),
})

export type PlayerTotalsResponse = Schema.Schema.Type<typeof PlayerTotalsResponseSchema>

export const PlayerWardMapResponseSchema = Schema.Struct({
  obs: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'obs' })),
  sen: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'sen' })),
})

export type PlayerWardMapResponse = Schema.Schema.Type<typeof PlayerWardMapResponseSchema>

export const PlayerWinLossResponseSchema = Schema.Struct({
  win: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of wins' }),
  ),
  lose: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of loses' }),
  ),
})

export type PlayerWinLossResponse = Schema.Schema.Type<typeof PlayerWinLossResponseSchema>

export const PlayerWordCloudResponseSchema = Schema.Struct({
  my_word_counts: Schema.optionalKey(Schema.Struct({}).annotate({ description: 'my_word_counts' })),
  all_word_counts: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'all_word_counts' }),
  ),
})

export type PlayerWordCloudResponse = Schema.Schema.Type<typeof PlayerWordCloudResponseSchema>

export const PublicMatchesResponseSchema = Schema.Struct({
  match_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID number of the match assigned by Valve',
      jsonSchemaExamples: [3703866531],
    }),
  ),
  match_seq_num: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'match_seq_num' }),
  ),
  radiant_win: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Boolean indicating whether Radiant won the match',
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Unix timestamp at which the game started',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Duration of the game in seconds',
    }),
  ),
  lobby_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  game_mode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  avg_rank_tier: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  num_rank_tier: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cluster: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  radiant_team: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: 'radiant_team' }),
  ),
  dire_team: Schema.optionalKey(
    Schema.Array(Schema.Number.check(Schema.isInt())).annotate({ description: 'dire_team' }),
  ),
})

export type PublicMatchesResponse = Schema.Schema.Type<typeof PublicMatchesResponseSchema>

export const RankingsResponseSchema = Schema.Struct({
  hero_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  rankings: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        account_id: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({ description: 'The player account ID' }),
        ),
        score: Schema.optionalKey(Schema.Number.annotate({ description: 'Score' })),
        steamid: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'steamid' }),
        ),
        avatar: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'avatar' }),
        ),
        avatarmedium: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'avatarmedium' }),
        ),
        avatarfull: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'avatarfull' }),
        ),
        profileurl: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'profileurl' }),
        ),
        personaname: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: "Player's Steam name",
            jsonSchemaExamples: ['420 booty wizard'],
          }),
        ),
        last_login: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ).annotate({ description: 'last_login' }),
        ),
        full_history_time: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({ description: 'full_history_time' }),
        ),
        cheese: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'cheese' }),
        ),
        fh_unavailable: Schema.optionalKey(
          Schema.NullOr(Schema.Boolean).annotate({ description: 'fh_unavailable' }),
        ),
        loccountrycode: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'loccountrycode' }),
        ),
        rank_tier: Schema.optionalKey(
          Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'rank_tier' }),
        ),
      }),
    ).annotate({ description: 'rankings' }),
  ),
})

export type RankingsResponse = Schema.Schema.Type<typeof RankingsResponseSchema>

export const RecordsResponseSchema = Schema.Struct({
  match_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID number of the match assigned by Valve',
      jsonSchemaExamples: [3703866531],
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Unix timestamp at which the game started',
    }),
  ),
  hero_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Record score' }),
  ),
})

export type RecordsResponse = Schema.Schema.Type<typeof RecordsResponseSchema>

export const ScenarioItemTimingsResponseSchema = Schema.Struct({
  hero_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  item: Schema.optionalKey(Schema.String.annotate({ description: 'Purchased item' })),
  time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ingame time in seconds before the item was purchased',
    }),
  ),
  games: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of games where the hero bought this item before this time',
    }),
  ),
  wins: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of games won where the hero bought this item before this time',
    }),
  ),
})

export type ScenarioItemTimingsResponse = Schema.Schema.Type<
  typeof ScenarioItemTimingsResponseSchema
>

export const ScenarioLaneRolesResponseSchema = Schema.Struct({
  hero_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  lane_role: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "The hero's lane role" }),
  ),
  time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Maximum game length in seconds' }),
  ),
  games: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of games where the hero played in this lane role',
    }),
  ),
  wins: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of games won where the hero played in this lane role',
    }),
  ),
})

export type ScenarioLaneRolesResponse = Schema.Schema.Type<typeof ScenarioLaneRolesResponseSchema>

export const ScenarioMiscResponseSchema = Schema.Struct({
  scenario: Schema.optionalKey(
    Schema.String.annotate({ description: "The scenario's name or description" }),
  ),
  is_radiant: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean indicating whether Radiant executed this scenario',
    }),
  ),
  region: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Region the game was played in' }),
  ),
  games: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of games where this scenario occurred' }),
  ),
  wins: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of games won where this scenario occured' }),
  ),
})

export type ScenarioMiscResponse = Schema.Schema.Type<typeof ScenarioMiscResponseSchema>

export const SchemaResponseSchema = Schema.Struct({
  table_name: Schema.optionalKey(Schema.String.annotate({ description: 'table_name' })),
  column_name: Schema.optionalKey(Schema.String.annotate({ description: 'column_name' })),
  data_type: Schema.optionalKey(Schema.String.annotate({ description: 'data_type' })),
})

export type SchemaResponse = Schema.Schema.Type<typeof SchemaResponseSchema>

export const SearchResponseSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The player account ID' }),
  ),
  avatarfull: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'avatarfull' }),
  ),
  personaname: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "Player's Steam name",
      jsonSchemaExamples: ['420 booty wizard'],
    }),
  ),
  last_match_time: Schema.optionalKey(
    Schema.String.annotate({ description: 'last_match_time. May not be present or null.' }),
  ),
  similarity: Schema.optionalKey(Schema.Number.annotate({ description: 'similarity' })),
})

export type SearchResponse = Schema.Schema.Type<typeof SearchResponseSchema>

export const TeamHeroesResponseSchema = Schema.Struct({
  hero_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID value of the hero played',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hero name', jsonSchemaExamples: ['Anti-Mage'] }),
  ),
  games_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of games played' }),
  ),
  wins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of wins' }),
  ),
})

export type TeamHeroesResponse = Schema.Schema.Type<typeof TeamHeroesResponseSchema>

export const TeamMatchObjectResponseSchema = Schema.Struct({
  match_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The ID number of the match assigned by Valve',
      jsonSchemaExamples: [3703866531],
    }),
  ),
  radiant: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the team/player/hero was on Radiant' }),
  ),
  radiant_win: Schema.optionalKey(
    Schema.NullOr(Schema.Boolean).annotate({
      description: 'Boolean indicating whether Radiant won the match',
    }),
  ),
  radiant_score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of kills the Radiant team had when the match ended',
    }),
  ),
  dire_score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of kills the Dire team had when the match ended',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Duration of the game in seconds',
    }),
  ),
  start_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Unix timestamp at which the game started',
    }),
  ),
  leagueid: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Identifier for the league the match took place in',
    }),
  ),
  league_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of league the match took place in' }),
  ),
  cluster: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'cluster' }),
  ),
  opposing_team_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Opposing team identifier' }),
  ),
  opposing_team_name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: "Opposing team name, e.g. 'Evil Geniuses'",
    }),
  ),
  opposing_team_logo: Schema.optionalKey(
    Schema.String.annotate({ description: 'Opposing team logo url' }),
  ),
})

export type TeamMatchObjectResponse = Schema.Schema.Type<typeof TeamMatchObjectResponseSchema>

export const TeamObjectResponseSchema = Schema.Struct({
  team_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: "Team's identifier" }),
  ),
  rating: Schema.optionalKey(Schema.Number.annotate({ description: 'The Elo rating of the team' })),
  wins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of games won by this team',
    }),
  ),
  losses: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of losses by this team',
    }),
  ),
  last_match_time: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The Unix timestamp of the last match played by this team',
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'Team name',
      jsonSchemaExamples: ['Newbee'],
    }),
  ),
  tag: Schema.optionalKey(Schema.String.annotate({ description: 'The team tag/abbreviation' })),
})

export type TeamObjectResponse = Schema.Schema.Type<typeof TeamObjectResponseSchema>

export const TeamPlayersResponseSchema = Schema.Struct({
  account_id: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'The player account ID' }),
  ),
  name: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ description: 'name' })),
  games_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of games played' }),
  ),
  wins: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of wins' }),
  ),
  is_current_team_member: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If this player is on the current roster' }),
  ),
})

export type TeamPlayersResponse = Schema.Schema.Type<typeof TeamPlayersResponseSchema>

export const HeroIdPathParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const LeagueIdPathParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const MatchIdParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const LessThanMatchIdParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const MinRankParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const MaxRankParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const AccountIdParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const FieldParamParamsSchema = Schema.String
export const ProjectParamParamsSchema = Schema.String
export const LimitParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const OffsetParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const WinParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const PatchParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const GameModeParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const LobbyTypeParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const RegionParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const DateParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const LaneRoleParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const HeroIdParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const IsRadiantParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const IncludedAccountIdParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const ExcludedAccountIdParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const WithHeroIdParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const AgainstHeroIdParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const SignificantParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const HavingParamParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())
export const SortParamParamsSchema = Schema.String
export const ScenarioParamParamsSchema = Schema.String
export const TeamIdPathParamParamsSchema = Schema.String.check(
  Schema.isPattern(/^-?(?:0|[1-9]\d*)$/),
)
  .pipe(
    Schema.decodeTo(
      Schema.Finite,
      SchemaTransformation.transform({
        decode: (input) => Number(input),
        encode: (output) => String(output),
      }),
    ),
  )
  .check(Schema.isInt())

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  name: 'api_key',
  description:
    'Use an API key to remove monthly call limits and to receive higher rate limits. [Learn more and get your API key](https://www.opendota.com/api-keys).\n        Usage example: https://api.opendota.com/api/matches/271145478?api_key=YOUR-API-KEY\n        \n        API key can also be sent using the authorization header "Authorization: Bearer YOUR-API-KEY"\n        ',
  in: 'query',
}

export const getMatchesMatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      match_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getPlayersAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getPlayersAccountIdWlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      win: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      patch: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      game_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lobby_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      region: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lane_role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      is_radiant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      included_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      excluded_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      with_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      against_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      significant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      having: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPlayersAccountIdRecentMatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getPlayersAccountIdMatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      win: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      patch: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      game_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lobby_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      region: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lane_role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      is_radiant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      included_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      excluded_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      with_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      against_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      significant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      having: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
      project: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPlayersAccountIdHeroesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      win: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      patch: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      game_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lobby_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      region: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lane_role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      is_radiant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      included_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      excluded_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      with_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      against_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      significant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      having: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPlayersAccountIdPeersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      win: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      patch: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      game_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lobby_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      region: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lane_role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      is_radiant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      included_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      excluded_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      with_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      against_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      significant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      having: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPlayersAccountIdProsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      win: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      patch: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      game_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lobby_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      region: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lane_role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      is_radiant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      included_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      excluded_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      with_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      against_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      significant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      having: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPlayersAccountIdTotalsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      win: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      patch: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      game_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lobby_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      region: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lane_role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      is_radiant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      included_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      excluded_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      with_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      against_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      significant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      having: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPlayersAccountIdCountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      win: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      patch: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      game_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lobby_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      region: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lane_role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      is_radiant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      included_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      excluded_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      with_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      against_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      significant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      having: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPlayersAccountIdHistogramsFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      field: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      win: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      patch: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      game_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lobby_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      region: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lane_role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      is_radiant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      included_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      excluded_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      with_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      against_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      significant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      having: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPlayersAccountIdWardmapHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      win: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      patch: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      game_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lobby_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      region: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lane_role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      is_radiant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      included_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      excluded_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      with_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      against_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      significant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      having: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPlayersAccountIdWordcloudHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      win: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      patch: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      game_mode: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lobby_type: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      region: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      date: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      lane_role: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      is_radiant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      included_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      excluded_account_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      with_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      against_hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      significant: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      having: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getPlayersAccountIdRatingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getPlayersAccountIdRankingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const postPlayersAccountIdRefreshHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getTopPlayersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      turbo: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getProPlayersHandler = defineHandler({})

export const getProMatchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      less_than_match_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getPublicMatchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      less_than_match_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      min_rank: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      max_rank: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getParsedMatchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      less_than_match_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getExplorerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ sql: Schema.optionalKey(Schema.String) })),
})

export const getMetadataHandler = defineHandler({})

export const getDistributionsHandler = defineHandler({})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ q: Schema.String })),
})

export const getRankingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ hero_id: Schema.String })),
})

export const getBenchmarksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      hero_id: Schema.String,
      bracket: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      role: Schema.optionalKey(Schema.Literals(['core', 'support'])),
    }),
  ),
})

export const getHealthHandler = defineHandler({})

export const getRequestJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String })),
})

export const postRequestMatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      match_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getFindMatchesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      teamA: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      teamB: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
    }),
  ),
})

export const getHeroesHandler = defineHandler({})

export const getHeroesHeroIdMatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      hero_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getHeroesHeroIdMatchupsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      hero_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getHeroesHeroIdDurationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      hero_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getHeroesHeroIdPlayersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      hero_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getHeroesHeroIdItemPopularityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      hero_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getHeroStatsHandler = defineHandler({})

export const getLeaguesHandler = defineHandler({})

export const getLeaguesLeagueIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      league_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getLeaguesLeagueIdMatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      league_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getLeaguesLeagueIdMatchIdsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      league_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getLeaguesLeagueIdTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      league_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getTeamsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getTeamsTeamIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getTeamsTeamIdMatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getTeamsTeamIdPlayersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getTeamsTeamIdHeroesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
})

export const getRecordsFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ field: Schema.String })),
})

export const getLiveHandler = defineHandler({})

export const getScenariosItemTimingsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      item: Schema.optionalKey(Schema.String),
      hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getScenariosLaneRolesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      lane_role: Schema.optionalKey(Schema.String),
      hero_id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
})

export const getScenariosMiscHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ scenario: Schema.optionalKey(Schema.String) })),
})

export const getSchemaHandler = defineHandler({})

export const getConstantsResourceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ resource: Schema.String })),
})
