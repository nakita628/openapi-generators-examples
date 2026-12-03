import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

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

export const BenchmarksResponseSchema = Type.Object(
  {
    hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    result: Type.Optional(
      Type.Object(
        {
          gold_per_min: Type.Optional(
            Type.Array(
              Type.Object({
                percentile: Type.Optional(Type.Number({ description: 'percentile' })),
                value: Type.Optional(Type.Number({ description: 'value' })),
              }),
            ),
          ),
          xp_per_min: Type.Optional(
            Type.Array(
              Type.Object({
                percentile: Type.Optional(Type.Number({ description: 'percentile' })),
                value: Type.Optional(Type.Number({ description: 'value' })),
              }),
            ),
          ),
          kills_per_min: Type.Optional(
            Type.Array(
              Type.Object({
                percentile: Type.Optional(Type.Number({ description: 'percentile' })),
                value: Type.Optional(Type.Number({ description: 'value' })),
              }),
            ),
          ),
          deaths_per_min: Type.Optional(
            Type.Array(
              Type.Object({
                percentile: Type.Optional(Type.Number({ description: 'percentile' })),
                value: Type.Optional(Type.Number({ description: 'value' })),
              }),
            ),
          ),
          assists_per_min: Type.Optional(
            Type.Array(
              Type.Object({
                percentile: Type.Optional(Type.Number({ description: 'percentile' })),
                value: Type.Optional(Type.Number({ description: 'value' })),
              }),
            ),
          ),
          last_hits_per_min: Type.Optional(
            Type.Array(
              Type.Object({
                percentile: Type.Optional(Type.Number({ description: 'percentile' })),
                value: Type.Optional(Type.Number({ description: 'value' })),
              }),
            ),
          ),
          denies_per_min: Type.Optional(
            Type.Array(
              Type.Object({
                percentile: Type.Optional(Type.Number({ description: 'percentile' })),
                value: Type.Optional(Type.Number({ description: 'value' })),
              }),
            ),
          ),
          hero_damage_per_min: Type.Optional(
            Type.Array(
              Type.Object({
                percentile: Type.Optional(Type.Number({ description: 'percentile' })),
                value: Type.Optional(Type.Number({ description: 'value' })),
              }),
            ),
          ),
          hero_healing_per_min: Type.Optional(
            Type.Array(
              Type.Object({
                percentile: Type.Optional(Type.Number({ description: 'percentile' })),
                value: Type.Optional(Type.Number({ description: 'value' })),
              }),
            ),
          ),
          tower_damage: Type.Optional(
            Type.Array(
              Type.Object({
                percentile: Type.Optional(Type.Number({ description: 'percentile' })),
                value: Type.Optional(Type.Integer({ description: 'value' })),
              }),
            ),
          ),
        },
        { description: 'result' },
      ),
    ),
  },
  { ref: 'BenchmarksResponse' },
)

export type BenchmarksResponse = Static<typeof BenchmarksResponseSchema>

export const DistributionsResponseSchema = Type.Object(
  {
    ranks: Type.Optional(
      Type.Object(
        {
          rows: Type.Optional(
            Type.Array(
              Type.Object({
                bin: Type.Optional(Type.Integer({ description: 'bin' })),
                bin_name: Type.Optional(Type.Integer({ description: 'bin_name' })),
                count: Type.Optional(Type.Integer({ description: 'count' })),
                cumulative_sum: Type.Optional(Type.Integer({ description: 'cumulative_sum' })),
              }),
              { description: 'rows' },
            ),
          ),
          sum: Type.Optional(
            Type.Object(
              { count: Type.Optional(Type.Integer({ description: 'count' })) },
              { description: 'sum' },
            ),
          ),
        },
        { description: 'ranks' },
      ),
    ),
  },
  { ref: 'DistributionsResponse' },
)

export type DistributionsResponse = Static<typeof DistributionsResponseSchema>

export const HeroDurationsResponseSchema = Type.Object(
  {
    duration_bin: Type.Optional(
      Type.String({ description: 'Lower bound of number of seconds the match lasted' }),
    ),
    games_played: Type.Optional(Type.Integer({ description: 'Number of games played' })),
    wins: Type.Optional(Type.Integer({ description: 'Number of wins' })),
  },
  { ref: 'HeroDurationsResponse' },
)

export type HeroDurationsResponse = Static<typeof HeroDurationsResponseSchema>

export const HeroItemPopularityResponseSchema = Type.Object(
  {
    start_game_items: Type.Optional(
      Type.Object(
        { item: Type.Optional(Type.Integer({ description: 'Number of item bought' })) },
        { description: 'Items bought before game started' },
      ),
    ),
    early_game_items: Type.Optional(
      Type.Object(
        { item: Type.Optional(Type.Integer({ description: 'Number of item bought' })) },
        { description: 'Items bought in the first 10 min of the game, with cost at least 700' },
      ),
    ),
    mid_game_items: Type.Optional(
      Type.Object(
        { item: Type.Optional(Type.Integer({ description: 'Number of item bought' })) },
        { description: 'Items bought between 10 and 25 min of the game, with cost at least 2000' },
      ),
    ),
    late_game_items: Type.Optional(
      Type.Object(
        { item: Type.Optional(Type.Integer({ description: 'Number of item bought' })) },
        { description: 'Items bought at least 25 min after game started, with cost at least 4000' },
      ),
    ),
  },
  { ref: 'HeroItemPopularityResponse' },
)

export type HeroItemPopularityResponse = Static<typeof HeroItemPopularityResponseSchema>

export const HeroMatchupsResponseSchema = Type.Object(
  {
    hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    games_played: Type.Optional(Type.Integer({ description: 'Number of games played' })),
    wins: Type.Optional(Type.Integer({ description: 'Number of games won' })),
    advantage: Type.Optional(
      Type.Integer({
        description:
          'Lower bound of the Wilson score interval for the win rate, as a percentage. What the hero matchups page sorts by',
      }),
    ),
  },
  { ref: 'HeroMatchupsResponse' },
)

export type HeroMatchupsResponse = Static<typeof HeroMatchupsResponseSchema>

export const HeroObjectResponseSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The ID value of the hero played' }),
    name: Type.Optional(
      Type.String({ description: 'Dota hero command name', examples: ['npc_dota_hero_antimage'] }),
    ),
    localized_name: Type.Optional(
      Type.String({ description: 'Hero name', examples: ['Anti-Mage'] }),
    ),
    primary_attr: Type.Optional(
      Type.String({ description: "Hero primary shorthand attribute name, e.g. 'agi'" }),
    ),
    attack_type: Type.Optional(
      Type.String({ description: "Hero attack type, either 'Melee' or 'Ranged'" }),
    ),
    roles: Type.Optional(Type.Array(Type.String({ description: "A hero's role in the game" }))),
  },
  { ref: 'HeroObjectResponse' },
)

export type HeroObjectResponse = Static<typeof HeroObjectResponseSchema>

export const HeroStatsResponseSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    name: Type.Optional(
      Type.String({ description: 'Dota hero command name', examples: ['npc_dota_hero_antimage'] }),
    ),
    localized_name: Type.Optional(
      Type.String({ description: 'Hero name', examples: ['Anti-Mage'] }),
    ),
    primary_attr: Type.Optional(Type.String({ description: 'primary_attr' })),
    attack_type: Type.Optional(Type.String({ description: 'attack_type' })),
    roles: Type.Optional(Type.Array(Type.String(), { description: 'roles' })),
    img: Type.Optional(Type.String({ description: 'img' })),
    icon: Type.Optional(Type.String({ description: 'icon' })),
    base_health: Type.Optional(Type.Integer({ description: 'base_health' })),
    base_health_regen: Type.Optional(Type.Number({ description: 'base_health_regen' })),
    base_mana: Type.Optional(Type.Integer({ description: 'base_mana' })),
    base_mana_regen: Type.Optional(Type.Integer({ description: 'base_mana_regen' })),
    base_armor: Type.Optional(Type.Integer({ description: 'base_armor' })),
    base_mr: Type.Optional(Type.Integer({ description: 'base_mr' })),
    base_attack_min: Type.Optional(Type.Integer({ description: 'base_attack_min' })),
    base_attack_max: Type.Optional(Type.Integer({ description: 'base_attack_max' })),
    base_str: Type.Optional(Type.Integer({ description: 'base_str' })),
    base_agi: Type.Optional(Type.Integer({ description: 'base_agi' })),
    base_int: Type.Optional(Type.Integer({ description: 'base_int' })),
    str_gain: Type.Optional(Type.Number({ description: 'str_gain' })),
    agi_gain: Type.Optional(Type.Number({ description: 'agi_gain' })),
    int_gain: Type.Optional(Type.Number({ description: 'int_gain' })),
    attack_range: Type.Optional(Type.Integer({ description: 'attack_range' })),
    projectile_speed: Type.Optional(Type.Integer({ description: 'projectile_speed' })),
    attack_rate: Type.Optional(Type.Number({ description: 'attack_rate' })),
    base_attack_time: Type.Optional(Type.Integer({ description: 'base_attack_time' })),
    attack_point: Type.Optional(Type.Number({ description: 'attack_point' })),
    move_speed: Type.Optional(Type.Integer({ description: 'move_speed' })),
    turn_rate: Type.Optional(Type.Number({ description: 'turn_rate' })),
    cm_enabled: Type.Optional(Type.Boolean({ description: 'cm_enabled' })),
    legs: Type.Optional(Type.Integer({ description: 'legs' })),
    day_vision: Type.Optional(Type.Integer({ description: 'day_vision' })),
    night_vision: Type.Optional(Type.Integer({ description: 'night_vision' })),
    hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    turbo_picks: Type.Optional(Type.Integer({ description: 'Picks in Turbo mode this month' })),
    turbo_wins: Type.Optional(Type.Integer({ description: 'Wins in Turbo mode this month' })),
    pro_ban: Type.Optional(Type.Integer({ description: 'pro_ban' })),
    pro_win: Type.Optional(Type.Integer({ description: 'pro_win' })),
    pro_pick: Type.Optional(Type.Integer({ description: 'pro_pick' })),
    '1_pick': Type.Optional(Type.Integer({ description: 'Herald picks' })),
    '1_win': Type.Optional(Type.Integer({ description: 'Herald wins' })),
    '2_pick': Type.Optional(Type.Integer({ description: 'Guardian picks' })),
    '2_win': Type.Optional(Type.Integer({ description: 'Guardian wins' })),
    '3_pick': Type.Optional(Type.Integer({ description: 'Crusader picks' })),
    '3_win': Type.Optional(Type.Integer({ description: 'Crusader wins' })),
    '4_pick': Type.Optional(Type.Integer({ description: 'Archon picks' })),
    '4_win': Type.Optional(Type.Integer({ description: 'Archon wins' })),
    '5_pick': Type.Optional(Type.Integer({ description: 'Legend picks' })),
    '5_win': Type.Optional(Type.Integer({ description: 'Legend wins' })),
    '6_pick': Type.Optional(Type.Integer({ description: 'Ancient picks' })),
    '6_win': Type.Optional(Type.Integer({ description: 'Ancient wins' })),
    '7_pick': Type.Optional(Type.Integer({ description: 'Divine picks' })),
    '7_win': Type.Optional(Type.Integer({ description: 'Divine wins' })),
    '8_pick': Type.Optional(Type.Integer({ description: 'Immortal picks' })),
    '8_win': Type.Optional(Type.Integer({ description: 'Immortal wins' })),
  },
  { ref: 'HeroStatsResponse' },
)

export type HeroStatsResponse = Static<typeof HeroStatsResponseSchema>

export const LeagueObjectResponseSchema = Type.Object(
  {
    leagueid: Type.Optional(Type.Integer({ description: 'leagueid' })),
    ticket: Type.Optional(Type.String({ description: 'ticket' })),
    banner: Type.Optional(Type.String({ description: 'banner' })),
    tier: Type.Optional(Type.String({ description: 'tier' })),
    name: Type.Optional(
      Type.String({ description: 'League name', examples: ['ASUS ROG DreamLeague Season 4'] }),
    ),
  },
  { ref: 'LeagueObjectResponse' },
)

export type LeagueObjectResponse = Static<typeof LeagueObjectResponseSchema>

export const MatchObjectResponseSchema = Type.Object(
  {
    match_id: Type.Optional(
      Type.Integer({
        description: 'The ID number of the match assigned by Valve',
        examples: [3703866531],
      }),
    ),
    duration: Type.Optional(Type.Integer({ description: 'Duration of the game in seconds' })),
    start_time: Type.Optional(
      Type.Integer({ description: 'The Unix timestamp at which the game started' }),
    ),
    radiant_team_id: Type.Optional(Type.Integer({ description: "The Radiant's team_id" })),
    radiant_name: Type.Optional(Type.String({ description: "The Radiant's team name" })),
    dire_team_id: Type.Optional(Type.Integer({ description: "The Dire's team_id" })),
    dire_name: Type.Optional(Type.String({ description: "The Dire's team name" })),
    leagueid: Type.Optional(
      Type.Integer({ description: 'Identifier for the league the match took place in' }),
    ),
    league_name: Type.Optional(
      Type.String({ description: 'Name of league the match took place in' }),
    ),
    series_id: Type.Optional(
      Type.Integer({ description: 'Identifier for the series of the match' }),
    ),
    series_type: Type.Optional(Type.Integer({ description: 'Type of series the match was' })),
    radiant_score: Type.Optional(
      Type.Integer({ description: 'Number of kills the Radiant team had when the match ended' }),
    ),
    dire_score: Type.Optional(
      Type.Integer({ description: 'Number of kills the Dire team had when the match ended' }),
    ),
    radiant_win: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
        Type.Null(),
      ]),
    ),
    radiant: Type.Optional(
      Type.Boolean({ description: 'Whether the team/player/hero was on Radiant' }),
    ),
  },
  { ref: 'MatchObjectResponse' },
)

export type MatchObjectResponse = Static<typeof MatchObjectResponseSchema>

export const MatchResponseSchema = Type.Object(
  {
    match_id: Type.Optional(
      Type.Integer({
        description: 'The ID number of the match assigned by Valve',
        examples: [3703866531],
      }),
    ),
    barracks_status_dire: Type.Optional(
      Type.Integer({
        description:
          'Bitmask. An integer that represents a binary of which barracks are still standing. 63 would mean all barracks still stand at the end of the game.',
      }),
    ),
    barracks_status_radiant: Type.Optional(
      Type.Integer({
        description:
          'Bitmask. An integer that represents a binary of which barracks are still standing. 63 would mean all barracks still stand at the end of the game.',
      }),
    ),
    chat: Type.Optional(
      Type.Array(
        Type.Object({
          time: Type.Optional(
            Type.Integer({ description: 'Time in seconds at which the message was said' }),
          ),
          unit: Type.Optional(
            Type.String({ description: 'Name of the player who sent the message' }),
          ),
          key: Type.Optional(Type.String({ description: 'The message the player sent' })),
          slot: Type.Optional(Type.Integer({ description: 'slot' })),
          player_slot: Type.Optional(
            Type.Union([
              Type.Integer({
                description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
              }),
              Type.Null(),
            ]),
          ),
        }),
        { description: 'Array containing information on the chat of the game' },
      ),
    ),
    cluster: Type.Optional(Type.Integer({ description: 'cluster' })),
    cosmetics: Type.Optional(
      Type.Record(Type.String(), Type.Integer(), { description: 'cosmetics' }),
    ),
    dire_score: Type.Optional(
      Type.Integer({ description: 'Number of kills the Dire team had when the match ended' }),
    ),
    draft_timings: Type.Optional(
      Type.Array(
        Type.Object(
          {
            order: Type.Optional(Type.Integer({ description: 'order' })),
            pick: Type.Optional(Type.Boolean({ description: 'pick' })),
            active_team: Type.Optional(Type.Integer({ description: 'active_team' })),
            hero_id: Type.Optional(
              Type.Integer({ description: 'The ID value of the hero played' }),
            ),
            player_slot: Type.Optional(
              Type.Union([
                Type.Integer({
                  description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                }),
                Type.Null(),
              ]),
            ),
            extra_time: Type.Optional(Type.Integer({ description: 'extra_time' })),
            total_time_taken: Type.Optional(Type.Integer({ description: 'total_time_taken' })),
          },
          { description: 'draft_stage' },
        ),
        { description: 'draft_timings' },
      ),
    ),
    duration: Type.Optional(Type.Integer({ description: 'Duration of the game in seconds' })),
    engine: Type.Optional(Type.Integer({ description: 'engine' })),
    first_blood_time: Type.Optional(
      Type.Integer({ description: 'Time in seconds at which first blood occurred' }),
    ),
    game_mode: Type.Optional(
      Type.Integer({
        description:
          'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
      }),
    ),
    human_players: Type.Optional(
      Type.Integer({ description: 'Number of human players in the game' }),
    ),
    leagueid: Type.Optional(Type.Integer({ description: 'leagueid' })),
    lobby_type: Type.Optional(
      Type.Integer({
        description:
          'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
      }),
    ),
    match_seq_num: Type.Optional(Type.Integer({ description: 'match_seq_num' })),
    negative_votes: Type.Optional(
      Type.Integer({
        description: 'Number of negative votes the replay received in the in-game client',
      }),
    ),
    objectives: Type.Optional(Type.Array(Type.Object({}), { description: 'objectives' })),
    picks_bans: Type.Optional(
      Type.Array(
        Type.Object({
          is_pick: Type.Optional(
            Type.Boolean({
              description: 'Boolean indicating whether the choice is a pick or a ban',
            }),
          ),
          hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
          team: Type.Optional(
            Type.Integer({ description: 'The team that picked or banned the hero' }),
          ),
          order: Type.Optional(Type.Integer({ description: 'The order of the pick or ban' })),
        }),
        {
          description:
            'Array containing information on the draft. Each item contains a boolean relating to whether the choice is a pick or a ban, the hero ID, the team the picked or banned it, and the order.',
        },
      ),
    ),
    positive_votes: Type.Optional(
      Type.Integer({
        description: 'Number of positive votes the replay received in the in-game client',
      }),
    ),
    radiant_gold_adv: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Array of the Radiant gold advantage at each minute in the game. A negative number means that Radiant is behind, and thus it is their gold disadvantage. ',
      }),
    ),
    radiant_score: Type.Optional(
      Type.Integer({ description: 'Number of kills the Radiant team had when the match ended' }),
    ),
    radiant_win: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
        Type.Null(),
      ]),
    ),
    radiant_xp_adv: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Array of the Radiant experience advantage at each minute in the game. A negative number means that Radiant is behind, and thus it is their experience disadvantage. ',
      }),
    ),
    start_time: Type.Optional(
      Type.Integer({ description: 'The Unix timestamp at which the game started' }),
    ),
    teamfights: Type.Optional(
      Type.Union([Type.Array(Type.Object({}), { description: 'teamfights' }), Type.Null()]),
    ),
    tower_status_dire: Type.Optional(
      Type.Integer({
        description:
          'Bitmask. An integer that represents a binary of which Dire towers are still standing.',
      }),
    ),
    tower_status_radiant: Type.Optional(
      Type.Integer({
        description:
          'Bitmask. An integer that represents a binary of which Radiant towers are still standing.',
      }),
    ),
    version: Type.Optional(
      Type.Integer({ description: 'Parse version, used internally by OpenDota' }),
    ),
    replay_salt: Type.Optional(Type.Integer({ description: 'replay_salt' })),
    series_id: Type.Optional(Type.Integer({ description: 'series_id' })),
    series_type: Type.Optional(Type.Integer({ description: 'series_type' })),
    radiant_team: Type.Optional(Type.Object({}, { description: 'radiant_team' })),
    dire_team: Type.Optional(Type.Object({}, { description: 'dire_team' })),
    league: Type.Optional(Type.Object({}, { description: 'league' })),
    skill: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Skill bracket assigned by Valve (Normal, High, Very High)' }),
        Type.Null(),
      ]),
    ),
    players: Type.Optional(
      Type.Array(
        Type.Object(
          {
            match_id: Type.Optional(
              Type.Integer({
                description: 'The ID number of the match assigned by Valve',
                examples: [3703866531],
              }),
            ),
            player_slot: Type.Optional(
              Type.Union([
                Type.Integer({
                  description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                }),
                Type.Null(),
              ]),
            ),
            ability_upgrades_arr: Type.Optional(
              Type.Array(Type.Integer(), {
                description: 'An array describing how abilities were upgraded',
              }),
            ),
            ability_uses: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object containing information on how many times the played used their abilities',
                },
              ),
            ),
            ability_targets: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object containing information on who the player used their abilities on',
                },
              ),
            ),
            damage_targets: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object containing information on how and how much damage the player dealt to other heroes',
                },
              ),
            ),
            account_id: Type.Optional(Type.Integer({ description: 'The player account ID' })),
            actions: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object containing information on how many and what type of actions the player issued to their hero',
                },
              ),
            ),
            additional_units: Type.Optional(
              Type.Union([
                Type.Array(Type.Object({}), {
                  description:
                    'Object containing information on additional units the player had under their control',
                }),
                Type.Null(),
              ]),
            ),
            assists: Type.Optional(
              Type.Integer({ description: 'Number of assists the player had' }),
            ),
            backpack_0: Type.Optional(Type.Integer({ description: 'Item in backpack slot 0' })),
            backpack_1: Type.Optional(Type.Integer({ description: 'Item in backpack slot 1' })),
            backpack_2: Type.Optional(Type.Integer({ description: 'Item in backpack slot 2' })),
            buyback_log: Type.Optional(
              Type.Array(
                Type.Object({
                  time: Type.Optional(
                    Type.Integer({ description: 'Time in seconds the buyback occurred' }),
                  ),
                  slot: Type.Optional(Type.Integer({ description: 'slot' })),
                  player_slot: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        description:
                          'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                      }),
                      Type.Null(),
                    ]),
                  ),
                }),
                { description: 'Array containing information about buybacks' },
              ),
            ),
            camps_stacked: Type.Optional(Type.Integer({ description: 'Number of camps stacked' })),
            camps_stacked_t: Type.Optional(
              Type.Array(Type.Integer(), {
                description:
                  'Array containing number of camps stacked at different times of the match',
              }),
            ),
            connection_log: Type.Optional(
              Type.Array(
                Type.Object({
                  time: Type.Optional(
                    Type.Integer({ description: 'Game time in seconds the event ocurred' }),
                  ),
                  event: Type.Optional(Type.String({ description: 'Event that occurred' })),
                  player_slot: Type.Optional(
                    Type.Union([
                      Type.Integer({
                        description:
                          'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                      }),
                      Type.Null(),
                    ]),
                  ),
                }),
                {
                  description:
                    "Array containing information about the player's disconnections and reconnections",
                },
              ),
            ),
            creeps_stacked: Type.Optional(
              Type.Integer({ description: 'Number of creeps stacked' }),
            ),
            damage: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object containing information about damage dealt by the player to different units',
                },
              ),
            ),
            damage_inflictor: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    "Object containing information about about the sources of this player's damage to heroes",
                },
              ),
            ),
            damage_inflictor_received: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object containing information about the sources of damage received by this player from heroes',
                },
              ),
            ),
            damage_taken: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object containing information about from whom the player took damage',
                },
              ),
            ),
            deaths: Type.Optional(Type.Integer({ description: 'Number of deaths' })),
            denies: Type.Optional(Type.Integer({ description: 'Number of denies' })),
            dn_t: Type.Optional(
              Type.Array(Type.Integer(), {
                description: 'Array containing number of denies at different times of the match',
              }),
            ),
            gold: Type.Optional(Type.Integer({ description: 'Gold at the end of the game' })),
            gold_per_min: Type.Optional(
              Type.Integer({ description: 'Gold Per Minute obtained by this player' }),
            ),
            gold_reasons: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object containing information on how the player gainined gold over the course of the match',
                },
              ),
            ),
            gold_spent: Type.Optional(
              Type.Integer({ description: 'How much gold the player spent' }),
            ),
            gold_t: Type.Optional(
              Type.Array(Type.Integer(), {
                description: 'Array containing total gold at different times of the match',
              }),
            ),
            hero_damage: Type.Optional(Type.Integer({ description: 'Hero Damage Dealt' })),
            hero_damage_t: Type.Optional(
              Type.Array(Type.Integer(), {
                description:
                  "Array containing cumulative damage dealt to enemy heroes at each minute of the match, taken from the game's own hero damage counter, the one hero_damage comes from, so the final value matches hero_damage up to the last minute boundary. Empty for replays without that counter",
              }),
            ),
            hero_healing: Type.Optional(Type.Integer({ description: 'Hero Healing Done' })),
            hero_healing_t: Type.Optional(
              Type.Array(Type.Integer(), {
                description:
                  'Array containing cumulative healing done to other heroes at each minute of the match, as computed from the replay combat log. Follows the hero_healing scoreboard definition (self-healing excluded), so the final value matches hero_healing up to the last minute boundary',
              }),
            ),
            tower_damage_t: Type.Optional(
              Type.Array(Type.Integer(), {
                description:
                  "Array containing cumulative damage dealt to towers at each minute of the match, taken from the game's own tower damage counter, the one tower_damage comes from, so the final value matches tower_damage up to the last minute boundary. Empty for replays without that counter",
              }),
            ),
            hero_hits: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object containing information on how many ticks of damages the hero inflicted with different spells and damage inflictors',
                },
              ),
            ),
            hero_id: Type.Optional(
              Type.Integer({ description: 'The ID value of the hero played' }),
            ),
            item_0: Type.Optional(Type.Integer({ description: "Item in the player's first slot" })),
            item_1: Type.Optional(
              Type.Integer({ description: "Item in the player's second slot" }),
            ),
            item_2: Type.Optional(Type.Integer({ description: "Item in the player's third slot" })),
            item_3: Type.Optional(
              Type.Integer({ description: "Item in the player's fourth slot" }),
            ),
            item_4: Type.Optional(Type.Integer({ description: "Item in the player's fifth slot" })),
            item_5: Type.Optional(Type.Integer({ description: "Item in the player's sixth slot" })),
            item_uses: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object containing information about how many times a player used items',
                },
              ),
            ),
            kill_streaks: Type.Optional(
              Type.Object(
                {},
                { description: "Object containing information about the player's killstreaks" },
              ),
            ),
            killed: Type.Optional(
              Type.Object(
                {},
                { description: 'Object containing information about what units the player killed' },
              ),
            ),
            killed_by: Type.Optional(
              Type.Object(
                {},
                { description: 'Object containing information about who killed the player' },
              ),
            ),
            kills: Type.Optional(Type.Integer({ description: 'Number of kills' })),
            kills_log: Type.Optional(
              Type.Array(
                Type.Object({
                  time: Type.Optional(
                    Type.Integer({ description: 'Time in seconds the player killed the hero' }),
                  ),
                  key: Type.Optional(Type.String({ description: 'Hero killed' })),
                }),
                {
                  description:
                    'Array containing information on which hero the player killed at what time',
                },
              ),
            ),
            assists_log: Type.Optional(
              Type.Array(
                Type.Object({
                  time: Type.Optional(
                    Type.Integer({
                      description: 'Time in seconds of the death the player was credited for',
                    }),
                  ),
                  key: Type.Optional(
                    Type.String({
                      description:
                        "Hero that died. Usually an enemy; the game also credits some assists on a death on the player's own side",
                    }),
                  ),
                  ambiguous: Type.Optional(
                    Type.Boolean({
                      description:
                        "Present and true when two heroes died on the same tick and the replay doesn't tell which of them the assist was for, so the hero named in key is one of them rather than a certainty. Only seen on old replays that predate the combat log assist list",
                    }),
                  ),
                }),
                {
                  description:
                    'Array containing information on which hero the player assisted in killing at what time. Only present for matches parsed after the field was added',
                },
              ),
            ),
            deaths_log: Type.Optional(
              Type.Array(
                Type.Object({
                  time: Type.Optional(
                    Type.Integer({ description: 'Time in seconds the player died' }),
                  ),
                  key: Type.Optional(Type.String({ description: 'Name of the killing unit' })),
                  gold_lost: Type.Optional(
                    Type.Integer({
                      description:
                        'Gold the player lost to this death. Sums to the negative gold_reasons bucket 1',
                    }),
                  ),
                  gold_fed: Type.Optional(
                    Type.Integer({
                      description:
                        "Gold the enemy team collected for this kill, split between the killer and the assisters. Sums to the enemy's gold_reasons bucket 12, and is larger than gold_lost because the bounty is not what the victim drops. 0 for deaths that pay no bounty, such as a suicide or a death with no enemy hero in range",
                    }),
                  ),
                  gold_fed_shared: Type.Optional(
                    Type.Boolean({
                      description:
                        'Present and true when another death on the same side claimed the same payout, so one of the two entries carries all of it and the other carries 0. Their sum is still what that side fed, but neither number stands on its own',
                    }),
                  ),
                  time_dead: Type.Optional(
                    Type.Integer({
                      description:
                        'Seconds spent dead after this death. Absent if the match ended before the respawn',
                    }),
                  ),
                }),
                {
                  description:
                    "Array containing information on the player's deaths: when they died, to whom, the gold lost, the gold the enemy collected and the time spent dead. Only present for matches parsed after the field was added",
                },
              ),
            ),
            lane_pos: Type.Optional(
              Type.Object({}, { description: 'Object containing information on lane position' }),
            ),
            last_hits: Type.Optional(Type.Integer({ description: 'Number of last hits' })),
            leaver_status: Type.Optional(
              Type.Integer({
                description:
                  "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
              }),
            ),
            level: Type.Optional(Type.Integer({ description: 'Level at the end of the game' })),
            lh_t: Type.Optional(
              Type.Array(Type.Integer(), {
                description: 'Array describing last hits at each minute in the game',
              }),
            ),
            life_state: Type.Optional(Type.Object({}, { description: 'life_state' })),
            max_hero_hit: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object with information on the highest damage instance the player inflicted',
                },
              ),
            ),
            multi_kills: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object with information on the number of the number of multikills the player had',
                },
              ),
            ),
            obs: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object with information on where the player placed observer wards. The location takes the form (outer number, inner number) and are from ~64-192.',
                },
              ),
            ),
            obs_left_log: Type.Optional(
              Type.Array(Type.Object({}), { description: 'obs_left_log' }),
            ),
            obs_log: Type.Optional(
              Type.Array(Type.Object({}), {
                description:
                  'Object containing information on when and where the player placed observer wards',
              }),
            ),
            obs_placed: Type.Optional(
              Type.Integer({ description: 'Total number of observer wards placed' }),
            ),
            party_id: Type.Optional(Type.Integer({ description: 'party_id' })),
            permanent_buffs: Type.Optional(
              Type.Array(Type.Object({}), {
                description:
                  'Array describing permanent buffs the player had at the end of the game. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/permanent_buffs.json',
              }),
            ),
            hero_variant: Type.Optional(
              Type.Integer({
                description:
                  '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
              }),
            ),
            pings: Type.Optional(Type.Integer({ description: 'Total number of pings' })),
            purchase: Type.Optional(
              Type.Object(
                {},
                { description: 'Object containing information on the items the player purchased' },
              ),
            ),
            purchase_log: Type.Optional(
              Type.Array(
                Type.Object({
                  time: Type.Optional(
                    Type.Integer({ description: 'Time in seconds the item was bought' }),
                  ),
                  key: Type.Optional(Type.String({ description: 'String item ID' })),
                  charges: Type.Optional(
                    Type.Integer({ description: 'Integer amount of charges' }),
                  ),
                }),
                { description: 'Object containing information on when items were purchased' },
              ),
            ),
            rune_pickups: Type.Optional(Type.Integer({ description: 'Number of runes picked up' })),
            runes: Type.Optional(
              Type.Record(Type.String(), Type.Integer(), {
                description: 'Object with information about which runes the player picked up',
              }),
            ),
            runes_log: Type.Optional(
              Type.Array(
                Type.Object({
                  time: Type.Optional(
                    Type.Integer({ description: 'Time in seconds rune picked up' }),
                  ),
                  key: Type.Optional(Type.Integer({ description: 'key' })),
                }),
                { description: 'Array with information on when runes were picked up' },
              ),
            ),
            sen: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object with information on where sentries were placed. The location takes the form (outer number, inner number) and are from ~64-192.',
                },
              ),
            ),
            sen_left_log: Type.Optional(
              Type.Array(Type.Object({}), {
                description:
                  'Array containing information on when and where the player placed sentries',
              }),
            ),
            sen_log: Type.Optional(
              Type.Array(Type.Object({}), {
                description:
                  'Array with information on when and where sentries were placed by the player',
              }),
            ),
            sen_placed: Type.Optional(
              Type.Integer({ description: 'How many sentries were placed by the player' }),
            ),
            stuns: Type.Optional(
              Type.Number({ description: 'Total stun duration of all stuns by the player' }),
            ),
            times: Type.Optional(
              Type.Array(Type.Integer(), {
                description:
                  'Time in seconds corresponding to the time of entries of other arrays in the match.',
              }),
            ),
            tower_damage: Type.Optional(
              Type.Integer({ description: 'Total tower damage done by the player' }),
            ),
            xp_per_min: Type.Optional(
              Type.Integer({ description: 'Experience Per Minute obtained by the player' }),
            ),
            xp_reasons: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    "Object containing information on the sources of this player's experience",
                },
              ),
            ),
            xp_t: Type.Optional(
              Type.Array(Type.Integer(), { description: 'Experience at each minute of the game' }),
            ),
            personaname: Type.Optional(
              Type.Union([
                Type.String({ description: "Player's Steam name", examples: ['420 booty wizard'] }),
                Type.Null(),
              ]),
            ),
            name: Type.Optional(Type.Union([Type.String({ description: 'name' }), Type.Null()])),
            last_login: Type.Optional(
              Type.Union([
                Type.String({ format: 'date-time', description: "Time of player's last login" }),
                Type.Null(),
              ]),
            ),
            radiant_win: Type.Optional(
              Type.Union([
                Type.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
                Type.Null(),
              ]),
            ),
            start_time: Type.Optional(
              Type.Integer({ description: 'The Unix timestamp at which the game started' }),
            ),
            duration: Type.Optional(
              Type.Integer({ description: 'Duration of the game in seconds' }),
            ),
            cluster: Type.Optional(Type.Integer({ description: 'cluster' })),
            lobby_type: Type.Optional(
              Type.Integer({
                description:
                  'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
              }),
            ),
            game_mode: Type.Optional(
              Type.Integer({
                description:
                  'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
              }),
            ),
            patch: Type.Optional(Type.Integer({ description: 'Patch ID, from dotaconstants' })),
            region: Type.Optional(
              Type.Integer({
                description: 'Integer corresponding to the region the game was played on',
              }),
            ),
            isRadiant: Type.Optional(
              Type.Boolean({ description: 'Boolean for whether or not the player is on Radiant' }),
            ),
            win: Type.Optional(
              Type.Integer({
                description: 'Binary integer representing whether or not the player won',
              }),
            ),
            lose: Type.Optional(
              Type.Integer({
                description: 'Binary integer representing whether or not the player lost',
              }),
            ),
            total_gold: Type.Optional(
              Type.Integer({ description: 'Total gold at the end of the game' }),
            ),
            total_xp: Type.Optional(
              Type.Integer({ description: 'Total experience at the end of the game' }),
            ),
            kills_per_min: Type.Optional(
              Type.Number({ description: 'Number of kills per minute' }),
            ),
            kda: Type.Optional(Type.Number({ description: 'kda' })),
            abandons: Type.Optional(Type.Integer({ description: 'abandons' })),
            neutral_kills: Type.Optional(
              Type.Integer({ description: 'Total number of neutral creeps killed' }),
            ),
            tower_kills: Type.Optional(
              Type.Integer({ description: 'Total number of tower kills the player had' }),
            ),
            courier_kills: Type.Optional(
              Type.Integer({ description: 'Total number of courier kills the player had' }),
            ),
            lane_kills: Type.Optional(
              Type.Integer({ description: 'Total number of lane creeps killed by the player' }),
            ),
            hero_kills: Type.Optional(
              Type.Integer({ description: 'Total number of heroes killed by the player' }),
            ),
            observer_kills: Type.Optional(
              Type.Integer({ description: 'Total number of observer wards killed by the player' }),
            ),
            sentry_kills: Type.Optional(
              Type.Integer({ description: 'Total number of sentry wards killed by the player' }),
            ),
            roshan_kills: Type.Optional(
              Type.Integer({
                description: 'Total number of roshan kills (last hit on roshan) the player had',
              }),
            ),
            necronomicon_kills: Type.Optional(
              Type.Integer({
                description: 'Total number of Necronomicon creeps killed by the player',
              }),
            ),
            ancient_kills: Type.Optional(
              Type.Integer({ description: 'Total number of Ancient creeps killed by the player' }),
            ),
            buyback_count: Type.Optional(
              Type.Integer({ description: 'Total number of buyback the player used' }),
            ),
            observer_uses: Type.Optional(
              Type.Integer({ description: 'Number of observer wards used' }),
            ),
            sentry_uses: Type.Optional(
              Type.Integer({ description: 'Number of sentry wards used' }),
            ),
            lane_efficiency: Type.Optional(Type.Number({ description: 'lane_efficiency' })),
            lane_efficiency_pct: Type.Optional(Type.Number({ description: 'lane_efficiency_pct' })),
            lane: Type.Optional(
              Type.Union([
                Type.Integer({ description: 'Integer referring to which lane the hero laned in' }),
                Type.Null(),
              ]),
            ),
            lane_role: Type.Optional(
              Type.Union([Type.Integer({ description: 'lane_role' }), Type.Null()]),
            ),
            is_roaming: Type.Optional(
              Type.Union([
                Type.Boolean({
                  description: 'Boolean referring to whether or not the player roamed',
                }),
                Type.Null(),
              ]),
            ),
            position_est: Type.Optional(
              Type.Union([
                Type.Integer({
                  description:
                    'Estimated position (1-5) of the player within their team, from early farm priority and lane data. Only present on parsed matches',
                }),
                Type.Null(),
              ]),
            ),
            purchase_time: Type.Optional(
              Type.Object(
                {},
                {
                  description: 'Object with information on when the player last purchased an item',
                },
              ),
            ),
            first_purchase_time: Type.Optional(
              Type.Object(
                {},
                {
                  description: 'Object with information on when the player first puchased an item',
                },
              ),
            ),
            item_win: Type.Optional(
              Type.Object(
                {},
                { description: 'Object with information on whether or not the item won' },
              ),
            ),
            item_usage: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object containing binary integers the tell whether the item was purchased by the player (note: this is always 1)',
                },
              ),
            ),
            purchase_tpscroll: Type.Optional(
              Type.Integer({ description: 'Total number of TP scrolls purchased by the player' }),
            ),
            actions_per_min: Type.Optional(Type.Integer({ description: 'Actions per minute' })),
            life_state_dead: Type.Optional(Type.Integer({ description: 'life_state_dead' })),
            rank_tier: Type.Optional(
              Type.Integer({
                description:
                  'The rank tier of the player. Tens place indicates rank, ones place indicates stars.',
              }),
            ),
            cosmetics: Type.Optional(
              Type.Array(
                Type.Object({
                  item_id: Type.Optional(Type.Integer()),
                  name: Type.Optional(
                    Type.Union([Type.String({ description: 'name' }), Type.Null()]),
                  ),
                  prefab: Type.Optional(Type.String()),
                  creation_date: Type.Optional(
                    Type.Union([Type.String({ format: 'date-time' }), Type.Null()]),
                  ),
                  image_inventory: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  image_path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  item_description: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  item_name: Type.Optional(Type.String()),
                  item_rarity: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  item_type_name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  used_by_heroes: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                }),
                { description: 'cosmetics' },
              ),
            ),
            benchmarks: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'Object containing information on certain benchmarks like GPM, XPM, KDA, tower damage, etc',
                },
              ),
            ),
            neutral_tokens_log: Type.Optional(
              Type.Array(
                Type.Object({
                  time: Type.Optional(
                    Type.Integer({ description: 'Time in seconds at which the token was dropped' }),
                  ),
                  key: Type.Optional(Type.String({ description: 'Type of token dropped' })),
                }),
                { description: 'Object containing information on neutral tokens drops' },
              ),
            ),
            neutral_item_history: Type.Optional(
              Type.Array(
                Type.Object({
                  time: Type.Optional(
                    Type.Integer({ description: 'Time in seconds at which the item was crafted' }),
                  ),
                  item_neutral: Type.Optional(Type.String({ description: 'Neutral item name' })),
                  item_neutral_enhancement: Type.Optional(
                    Type.String({ description: 'Neutral enhancement name' }),
                  ),
                }),
                { description: 'Object containing information on neutral item history' },
              ),
            ),
          },
          { description: 'player' },
        ),
        { description: 'Array of information on individual players' },
      ),
    ),
    patch: Type.Optional(Type.Integer({ description: 'Patch ID, from dotaconstants' })),
    region: Type.Optional(
      Type.Integer({ description: 'Integer corresponding to the region the game was played on' }),
    ),
    all_word_counts: Type.Optional(
      Type.Object(
        {},
        { description: "Word counts of the all chat messages in the player's games" },
      ),
    ),
    my_word_counts: Type.Optional(
      Type.Object({}, { description: "Word counts of the player's all chat messages" }),
    ),
    throw: Type.Optional(
      Type.Integer({
        description: "Maximum gold advantage of the player's team if they lost the match",
      }),
    ),
    comeback: Type.Optional(
      Type.Integer({
        description: "Maximum gold disadvantage of the player's team if they won the match",
      }),
    ),
    loss: Type.Optional(
      Type.Integer({
        description: "Maximum gold disadvantage of the player's team if they lost the match",
      }),
    ),
    win: Type.Optional(
      Type.Integer({
        description: "Maximum gold advantage of the player's team if they won the match",
      }),
    ),
    replay_url: Type.Optional(Type.String({ description: 'replay_url' })),
    pauses: Type.Optional(
      Type.Array(
        Type.Object({
          time: Type.Optional(
            Type.Integer({ description: 'Time in seconds at which pause started' }),
          ),
          duration: Type.Optional(Type.Integer({ description: 'The duration of the pause' })),
        }),
        {
          description:
            'Array containing information about pauses during the game. Each item contains the time and duration of the pause.',
        },
      ),
    ),
  },
  { ref: 'MatchResponse' },
)

export type MatchResponse = Static<typeof MatchResponseSchema>

export const MetadataResponseSchema = Type.Object(
  { banner: Type.Optional(Type.Union([Type.Object({}, { description: 'banner' }), Type.Null()])) },
  { ref: 'MetadataResponse' },
)

export type MetadataResponse = Static<typeof MetadataResponseSchema>

export const ParsedMatchesResponseSchema = Type.Object(
  {
    match_id: Type.Optional(
      Type.Integer({
        description: 'The ID number of the match assigned by Valve',
        examples: [3703866531],
      }),
    ),
  },
  { ref: 'ParsedMatchesResponse' },
)

export type ParsedMatchesResponse = Static<typeof ParsedMatchesResponseSchema>

export const PlayerCountsResponseSchema = Type.Object(
  {
    leaver_status: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
        },
      ),
    ),
    game_mode: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
        },
      ),
    ),
    lobby_type: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
        },
      ),
    ),
    lane_role: Type.Optional(Type.Object({}, { description: 'lane_role' })),
    region: Type.Optional(
      Type.Object(
        {},
        { description: 'Integer corresponding to the region the game was played on' },
      ),
    ),
    patch: Type.Optional(Type.Object({}, { description: 'Patch ID, from dotaconstants' })),
  },
  { ref: 'PlayerCountsResponse' },
)

export type PlayerCountsResponse = Static<typeof PlayerCountsResponseSchema>

export const PlayerHeroesResponseSchema = Type.Object(
  {
    hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    last_played: Type.Optional(Type.Integer({ description: 'last_played' })),
    games: Type.Optional(Type.Integer({ description: 'games' })),
    win: Type.Optional(Type.Integer({ description: 'win' })),
    with_games: Type.Optional(Type.Integer({ description: 'with_games' })),
    with_win: Type.Optional(Type.Integer({ description: 'with_win' })),
    against_games: Type.Optional(Type.Integer({ description: 'against_games' })),
    against_win: Type.Optional(Type.Integer({ description: 'against_win' })),
  },
  { ref: 'PlayerHeroesResponse', description: 'hero' },
)

export type PlayerHeroesResponse = Static<typeof PlayerHeroesResponseSchema>

export const PlayerMatchesResponseSchema = Type.Object(
  {
    match_id: Type.Optional(
      Type.Integer({
        description: 'The ID number of the match assigned by Valve',
        examples: [3703866531],
      }),
    ),
    player_slot: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
        }),
        Type.Null(),
      ]),
    ),
    radiant_win: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
        Type.Null(),
      ]),
    ),
    duration: Type.Optional(Type.Integer({ description: 'Duration of the game in seconds' })),
    game_mode: Type.Optional(
      Type.Integer({
        description:
          'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
      }),
    ),
    lobby_type: Type.Optional(
      Type.Integer({
        description:
          'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
      }),
    ),
    hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    start_time: Type.Optional(
      Type.Integer({ description: 'The Unix timestamp at which the game started' }),
    ),
    version: Type.Optional(Type.Union([Type.Integer({ description: 'version' }), Type.Null()])),
    kills: Type.Optional(
      Type.Integer({ description: 'Total kills the player had at the end of the game' }),
    ),
    deaths: Type.Optional(
      Type.Integer({ description: 'Total deaths the player had at the end of the game' }),
    ),
    assists: Type.Optional(
      Type.Integer({ description: 'Total assists the player had at the end of the game' }),
    ),
    skill: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Skill bracket assigned by Valve (Normal, High, Very High)' }),
        Type.Null(),
      ]),
    ),
    average_rank: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Average rank of players with public match data' }),
        Type.Null(),
      ]),
    ),
    leaver_status: Type.Optional(
      Type.Integer({
        description:
          "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
      }),
    ),
    party_size: Type.Optional(
      Type.Union([Type.Integer({ description: "Size of the player's party" }), Type.Null()]),
    ),
    hero_variant: Type.Optional(
      Type.Integer({
        description:
          '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
      }),
    ),
  },
  { ref: 'PlayerMatchesResponse', description: 'Object containing information on the match' },
)

export type PlayerMatchesResponse = Static<typeof PlayerMatchesResponseSchema>

export const PlayerObjectResponseSchema = Type.Object(
  {
    account_id: Type.Optional(Type.Integer({ description: 'The player account ID' })),
    steamid: Type.Optional(Type.String({ description: "Player's steam identifier" })),
    avatar: Type.Optional(Type.String({ description: 'Steam picture URL (small picture)' })),
    avatarmedium: Type.Optional(Type.String({ description: 'Steam picture URL (medium picture)' })),
    avatarfull: Type.Optional(Type.String({ description: 'Steam picture URL (full picture)' })),
    profileurl: Type.Optional(Type.String({ description: 'Steam profile URL' })),
    personaname: Type.Optional(
      Type.Union([
        Type.String({ description: "Player's Steam name", examples: ['420 booty wizard'] }),
        Type.Null(),
      ]),
    ),
    last_login: Type.Optional(
      Type.String({ format: 'date-time', description: 'Date and time of last login to OpenDota' }),
    ),
    full_history_time: Type.Optional(
      Type.String({
        format: 'date-time',
        description: "Date and time of last request to refresh player's match history",
      }),
    ),
    cheese: Type.Optional(
      Type.Integer({ description: 'Amount of dollars the player has donated to OpenDota' }),
    ),
    fh_unavailable: Type.Optional(
      Type.Boolean({ description: "Whether the refresh of player' match history failed" }),
    ),
    loccountrycode: Type.Optional(
      Type.String({ description: "Player's country identifier, e.g. US" }),
    ),
    name: Type.Optional(Type.String({ description: "Verified player name, e.g. 'Miracle-'" })),
    country_code: Type.Optional(Type.String({ description: "Player's country code" })),
    fantasy_role: Type.Optional(
      Type.Integer({ description: "Player's ingame role (core: 1 or support: 2)" }),
    ),
    team_id: Type.Optional(Type.Integer({ description: "Player's team identifier" })),
    team_name: Type.Optional(
      Type.Union([Type.String({ description: 'Team name', examples: ['Newbee'] }), Type.Null()]),
    ),
    team_tag: Type.Optional(Type.String({ description: "Player's team shorthand tag, e.g. 'EG'" })),
    is_locked: Type.Optional(Type.Boolean({ description: 'Whether the roster lock is active' })),
    is_pro: Type.Optional(
      Type.Boolean({ description: 'Whether the player is professional or not' }),
    ),
    locked_until: Type.Optional(Type.Integer({ description: 'When the roster lock will end' })),
    computed_mmr: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Rating estimate based on ranked matches' }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'PlayerObjectResponse' },
)

export type PlayerObjectResponse = Static<typeof PlayerObjectResponseSchema>

export const HeroPlayersResponseSchema = Type.Object(
  {
    account_id: Type.Optional(Type.Integer({ description: 'The player account ID' })),
    name: Type.Optional(
      Type.Union([
        Type.String({ description: "Verified player name, e.g. 'Miracle-'" }),
        Type.Null(),
      ]),
    ),
    team_id: Type.Optional(
      Type.Union([Type.Integer({ description: "Player's team identifier" }), Type.Null()]),
    ),
    team_name: Type.Optional(
      Type.Union([Type.String({ description: 'Team name', examples: ['Newbee'] }), Type.Null()]),
    ),
    team_tag: Type.Optional(
      Type.Union([
        Type.String({ description: "Player's team shorthand tag, e.g. 'EG'" }),
        Type.Null(),
      ]),
    ),
    games_played: Type.Optional(Type.Integer({ description: 'Number of games played' })),
    wins: Type.Optional(Type.Integer({ description: 'Number of games won' })),
  },
  { ref: 'HeroPlayersResponse' },
)

export type HeroPlayersResponse = Static<typeof HeroPlayersResponseSchema>

export const PlayerPeersResponseSchema = Type.Object(
  {
    account_id: Type.Optional(Type.Integer({ description: 'The player account ID' })),
    last_played: Type.Optional(Type.Integer({ description: 'last_played' })),
    win: Type.Optional(Type.Integer({ description: 'win' })),
    games: Type.Optional(Type.Integer({ description: 'games' })),
    with_win: Type.Optional(Type.Integer({ description: 'with_win' })),
    with_games: Type.Optional(Type.Integer({ description: 'with_games' })),
    against_win: Type.Optional(Type.Integer({ description: 'against_win' })),
    against_games: Type.Optional(Type.Integer({ description: 'against_games' })),
    with_gpm_sum: Type.Optional(Type.Integer({ description: 'with_gpm_sum' })),
    with_xpm_sum: Type.Optional(Type.Integer({ description: 'with_xpm_sum' })),
    personaname: Type.Optional(
      Type.Union([
        Type.String({ description: "Player's Steam name", examples: ['420 booty wizard'] }),
        Type.Null(),
      ]),
    ),
    name: Type.Optional(Type.Union([Type.String({ description: 'name' }), Type.Null()])),
    is_contributor: Type.Optional(Type.Boolean({ description: 'is_contributor' })),
    is_subscriber: Type.Optional(Type.Boolean({ description: 'is_subscriber' })),
    last_login: Type.Optional(
      Type.Union([Type.String({ description: 'last_login' }), Type.Null()]),
    ),
    avatar: Type.Optional(Type.Union([Type.String({ description: 'avatar' }), Type.Null()])),
    avatarfull: Type.Optional(
      Type.Union([Type.String({ description: 'avatarfull' }), Type.Null()]),
    ),
  },
  { ref: 'PlayerPeersResponse' },
)

export type PlayerPeersResponse = Static<typeof PlayerPeersResponseSchema>

export const PlayerProsResponseSchema = Type.Object(
  {
    account_id: Type.Optional(Type.Integer({ description: 'The player account ID' })),
    name: Type.Optional(Type.Union([Type.String({ description: 'name' }), Type.Null()])),
    country_code: Type.Optional(Type.String({ description: 'country_code' })),
    fantasy_role: Type.Optional(Type.Integer({ description: 'fantasy_role' })),
    team_id: Type.Optional(Type.Integer({ description: 'team_id' })),
    team_name: Type.Optional(
      Type.Union([Type.String({ description: 'Team name', examples: ['Newbee'] }), Type.Null()]),
    ),
    team_tag: Type.Optional(Type.Union([Type.String({ description: 'team_tag' }), Type.Null()])),
    is_locked: Type.Optional(Type.Boolean({ description: 'is_locked' })),
    is_pro: Type.Optional(Type.Boolean({ description: 'is_pro' })),
    locked_until: Type.Optional(
      Type.Union([Type.Integer({ description: 'locked_until' }), Type.Null()]),
    ),
    steamid: Type.Optional(Type.Union([Type.String({ description: 'steamid' }), Type.Null()])),
    avatar: Type.Optional(Type.Union([Type.String({ description: 'avatar' }), Type.Null()])),
    avatarmedium: Type.Optional(
      Type.Union([Type.String({ description: 'avatarmedium' }), Type.Null()]),
    ),
    avatarfull: Type.Optional(
      Type.Union([Type.String({ description: 'avatarfull' }), Type.Null()]),
    ),
    profileurl: Type.Optional(
      Type.Union([Type.String({ description: 'profileurl' }), Type.Null()]),
    ),
    last_login: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', description: 'last_login' }), Type.Null()]),
    ),
    full_history_time: Type.Optional(
      Type.Union([
        Type.String({ format: 'date-time', description: 'full_history_time' }),
        Type.Null(),
      ]),
    ),
    cheese: Type.Optional(Type.Union([Type.Integer({ description: 'cheese' }), Type.Null()])),
    fh_unavailable: Type.Optional(
      Type.Union([Type.Boolean({ description: 'fh_unavailable' }), Type.Null()]),
    ),
    loccountrycode: Type.Optional(
      Type.Union([Type.String({ description: 'loccountrycode' }), Type.Null()]),
    ),
    last_played: Type.Optional(
      Type.Union([Type.Integer({ description: 'last_played' }), Type.Null()]),
    ),
    win: Type.Optional(Type.Integer({ description: 'win' })),
    games: Type.Optional(Type.Integer({ description: 'games' })),
    with_win: Type.Optional(Type.Integer({ description: 'with_win' })),
    with_games: Type.Optional(Type.Integer({ description: 'with_games' })),
    against_win: Type.Optional(Type.Integer({ description: 'against_win' })),
    against_games: Type.Optional(Type.Integer({ description: 'against_games' })),
    with_gpm_sum: Type.Optional(
      Type.Union([Type.Integer({ description: 'with_gpm_sum' }), Type.Null()]),
    ),
    with_xpm_sum: Type.Optional(
      Type.Union([Type.Integer({ description: 'with_xpm_sum' }), Type.Null()]),
    ),
  },
  { ref: 'PlayerProsResponse' },
)

export type PlayerProsResponse = Static<typeof PlayerProsResponseSchema>

export const PlayerRankingsResponseSchema = Type.Object(
  {
    hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    score: Type.Optional(Type.Number({ description: 'Hero score' })),
    percent_rank: Type.Optional(Type.Number({ description: 'percent_rank' })),
    card: Type.Optional(Type.Integer({ description: 'numeric_rank' })),
  },
  { ref: 'PlayerRankingsResponse' },
)

export type PlayerRankingsResponse = Static<typeof PlayerRankingsResponseSchema>

export const PlayerRatingsResponseSchema = Type.Object(
  {
    account_id: Type.Optional(Type.Integer({ description: 'The player account ID' })),
    match_id: Type.Optional(
      Type.Integer({
        description: 'The ID number of the match assigned by Valve',
        examples: [3703866531],
      }),
    ),
    rank_tier: Type.Optional(Type.Integer({ description: 'Rank tier/medal of the player' })),
    time: Type.Optional(Type.Integer({ description: 'time' })),
  },
  { ref: 'PlayerRatingsResponse' },
)

export type PlayerRatingsResponse = Static<typeof PlayerRatingsResponseSchema>

export const PlayerRecentMatchesResponseSchema = Type.Object(
  {
    match_id: Type.Optional(
      Type.Integer({
        description: 'The ID number of the match assigned by Valve',
        examples: [3703866531],
      }),
    ),
    player_slot: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
        }),
        Type.Null(),
      ]),
    ),
    radiant_win: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
        Type.Null(),
      ]),
    ),
    duration: Type.Optional(Type.Integer({ description: 'Duration of the game in seconds' })),
    game_mode: Type.Optional(
      Type.Integer({
        description:
          'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
      }),
    ),
    lobby_type: Type.Optional(
      Type.Integer({
        description:
          'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
      }),
    ),
    hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    start_time: Type.Optional(
      Type.Integer({ description: 'The Unix timestamp at which the game started' }),
    ),
    version: Type.Optional(Type.Union([Type.Integer({ description: 'version' }), Type.Null()])),
    kills: Type.Optional(
      Type.Integer({ description: 'Total kills the player had at the end of the match' }),
    ),
    deaths: Type.Optional(
      Type.Integer({ description: 'Total deaths the player had at the end of the match' }),
    ),
    assists: Type.Optional(
      Type.Integer({ description: 'Total assists the player had at the end of the match' }),
    ),
    skill: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Skill bracket assigned by Valve (Normal, High, Very High). If the skill is unknown, will return null.',
        }),
        Type.Null(),
      ]),
    ),
    average_rank: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Average rank of players with public match data' }),
        Type.Null(),
      ]),
    ),
    xp_per_min: Type.Optional(
      Type.Integer({ description: 'Experience Per Minute obtained by the player' }),
    ),
    gold_per_min: Type.Optional(
      Type.Integer({ description: 'Average gold per minute of the player' }),
    ),
    hero_damage: Type.Optional(Type.Integer({ description: 'Total hero damage to enemy heroes' })),
    hero_healing: Type.Optional(Type.Integer({ description: 'Total healing of ally heroes' })),
    last_hits: Type.Optional(
      Type.Integer({ description: 'Total last hits the player had at the end of the match' }),
    ),
    lane: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Integer corresponding to which lane the player laned in for the match',
        }),
        Type.Null(),
      ]),
    ),
    lane_role: Type.Optional(Type.Union([Type.Integer({ description: 'lane_role' }), Type.Null()])),
    is_roaming: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Boolean describing whether or not the player roamed' }),
        Type.Null(),
      ]),
    ),
    cluster: Type.Optional(Type.Integer({ description: 'cluster' })),
    leaver_status: Type.Optional(
      Type.Integer({
        description:
          "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
      }),
    ),
    party_size: Type.Optional(
      Type.Union([
        Type.Integer({
          description: 'Size of the players party. If not in a party, will return 1.',
        }),
        Type.Null(),
      ]),
    ),
    hero_variant: Type.Optional(
      Type.Integer({
        description:
          '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
      }),
    ),
  },
  { ref: 'PlayerRecentMatchesResponse', description: 'match' },
)

export type PlayerRecentMatchesResponse = Static<typeof PlayerRecentMatchesResponseSchema>

export const PlayersResponseSchema = Type.Object(
  {
    rank_tier: Type.Optional(
      Type.Union([Type.Number({ description: "The player's Dota medal/rank" }), Type.Null()]),
    ),
    leaderboard_rank: Type.Optional(
      Type.Union([
        Type.Number({ description: "The player's rank on the Dota leaderboard (if Immortal)" }),
        Type.Null(),
      ]),
    ),
    computed_mmr: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Rating estimate based on ranked matches' }),
        Type.Null(),
      ]),
    ),
    computed_mmr_turbo: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Rating estimate based on turbo matches' }),
        Type.Null(),
      ]),
    ),
    aliases: Type.Optional(
      Type.Array(
        Type.Object({
          personaname: Type.Optional(Type.String({ description: 'The name used by the player' })),
          name_since: Type.Optional(
            Type.String({ description: 'The date the name was used since' }),
          ),
        }),
        { description: 'List of names the player has used on Steam' },
      ),
    ),
    profile: Type.Optional(
      Type.Object(
        {
          account_id: Type.Optional(Type.Integer({ description: 'The player account ID' })),
          personaname: Type.Optional(
            Type.Union([
              Type.String({ description: "Player's Steam name", examples: ['420 booty wizard'] }),
              Type.Null(),
            ]),
          ),
          name: Type.Optional(Type.Union([Type.String({ description: 'name' }), Type.Null()])),
          plus: Type.Optional(
            Type.Boolean({
              description: 'Boolean indicating status of current Dota Plus subscription',
            }),
          ),
          cheese: Type.Optional(Type.Union([Type.Integer({ description: 'cheese' }), Type.Null()])),
          steamid: Type.Optional(
            Type.Union([Type.String({ description: 'steamid' }), Type.Null()]),
          ),
          avatar: Type.Optional(Type.Union([Type.String({ description: 'avatar' }), Type.Null()])),
          avatarmedium: Type.Optional(
            Type.Union([Type.String({ description: 'avatarmedium' }), Type.Null()]),
          ),
          avatarfull: Type.Optional(
            Type.Union([Type.String({ description: 'avatarfull' }), Type.Null()]),
          ),
          profileurl: Type.Optional(
            Type.Union([Type.String({ description: 'profileurl' }), Type.Null()]),
          ),
          last_login: Type.Optional(
            Type.Union([Type.String({ description: 'last_login' }), Type.Null()]),
          ),
          loccountrycode: Type.Optional(
            Type.Union([Type.String({ description: 'loccountrycode' }), Type.Null()]),
          ),
          is_contributor: Type.Optional(
            Type.Boolean({
              description:
                'Boolean indicating if the user contributed to the development of OpenDota',
              default: false,
            }),
          ),
          is_subscriber: Type.Optional(
            Type.Boolean({
              description: 'Boolean indicating if the user subscribed to OpenDota',
              default: false,
            }),
          ),
        },
        { description: 'profile' },
      ),
    ),
  },
  { ref: 'PlayersResponse' },
)

export type PlayersResponse = Static<typeof PlayersResponseSchema>

export const PlayerTotalsResponseSchema = Type.Object(
  {
    field: Type.Optional(Type.String({ description: 'field' })),
    n: Type.Optional(Type.Integer({ description: 'number' })),
    sum: Type.Optional(Type.Number({ description: 'sum' })),
  },
  { ref: 'PlayerTotalsResponse' },
)

export type PlayerTotalsResponse = Static<typeof PlayerTotalsResponseSchema>

export const PlayerWardMapResponseSchema = Type.Object(
  {
    obs: Type.Optional(Type.Object({}, { description: 'obs' })),
    sen: Type.Optional(Type.Object({}, { description: 'sen' })),
  },
  { ref: 'PlayerWardMapResponse' },
)

export type PlayerWardMapResponse = Static<typeof PlayerWardMapResponseSchema>

export const PlayerWinLossResponseSchema = Type.Object(
  {
    win: Type.Optional(Type.Integer({ description: 'Number of wins' })),
    lose: Type.Optional(Type.Integer({ description: 'Number of loses' })),
  },
  { ref: 'PlayerWinLossResponse' },
)

export type PlayerWinLossResponse = Static<typeof PlayerWinLossResponseSchema>

export const PlayerWordCloudResponseSchema = Type.Object(
  {
    my_word_counts: Type.Optional(Type.Object({}, { description: 'my_word_counts' })),
    all_word_counts: Type.Optional(Type.Object({}, { description: 'all_word_counts' })),
  },
  { ref: 'PlayerWordCloudResponse' },
)

export type PlayerWordCloudResponse = Static<typeof PlayerWordCloudResponseSchema>

export const PublicMatchesResponseSchema = Type.Object(
  {
    match_id: Type.Optional(
      Type.Integer({
        description: 'The ID number of the match assigned by Valve',
        examples: [3703866531],
      }),
    ),
    match_seq_num: Type.Optional(Type.Integer({ description: 'match_seq_num' })),
    radiant_win: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
        Type.Null(),
      ]),
    ),
    start_time: Type.Optional(
      Type.Integer({ description: 'The Unix timestamp at which the game started' }),
    ),
    duration: Type.Optional(Type.Integer({ description: 'Duration of the game in seconds' })),
    lobby_type: Type.Optional(Type.Integer()),
    game_mode: Type.Optional(Type.Integer()),
    avg_rank_tier: Type.Optional(Type.Integer()),
    num_rank_tier: Type.Optional(Type.Integer()),
    cluster: Type.Optional(Type.Integer()),
    radiant_team: Type.Optional(Type.Array(Type.Integer(), { description: 'radiant_team' })),
    dire_team: Type.Optional(Type.Array(Type.Integer(), { description: 'dire_team' })),
  },
  { ref: 'PublicMatchesResponse' },
)

export type PublicMatchesResponse = Static<typeof PublicMatchesResponseSchema>

export const RankingsResponseSchema = Type.Object(
  {
    hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    rankings: Type.Optional(
      Type.Array(
        Type.Object({
          account_id: Type.Optional(Type.Integer({ description: 'The player account ID' })),
          score: Type.Optional(Type.Number({ description: 'Score' })),
          steamid: Type.Optional(
            Type.Union([Type.String({ description: 'steamid' }), Type.Null()]),
          ),
          avatar: Type.Optional(Type.Union([Type.String({ description: 'avatar' }), Type.Null()])),
          avatarmedium: Type.Optional(
            Type.Union([Type.String({ description: 'avatarmedium' }), Type.Null()]),
          ),
          avatarfull: Type.Optional(
            Type.Union([Type.String({ description: 'avatarfull' }), Type.Null()]),
          ),
          profileurl: Type.Optional(
            Type.Union([Type.String({ description: 'profileurl' }), Type.Null()]),
          ),
          personaname: Type.Optional(
            Type.Union([
              Type.String({ description: "Player's Steam name", examples: ['420 booty wizard'] }),
              Type.Null(),
            ]),
          ),
          last_login: Type.Optional(
            Type.Union([
              Type.String({ format: 'date-time', description: 'last_login' }),
              Type.Null(),
            ]),
          ),
          full_history_time: Type.Optional(
            Type.String({ format: 'date-time', description: 'full_history_time' }),
          ),
          cheese: Type.Optional(Type.Union([Type.Integer({ description: 'cheese' }), Type.Null()])),
          fh_unavailable: Type.Optional(
            Type.Union([Type.Boolean({ description: 'fh_unavailable' }), Type.Null()]),
          ),
          loccountrycode: Type.Optional(
            Type.Union([Type.String({ description: 'loccountrycode' }), Type.Null()]),
          ),
          rank_tier: Type.Optional(
            Type.Union([Type.Integer({ description: 'rank_tier' }), Type.Null()]),
          ),
        }),
        { description: 'rankings' },
      ),
    ),
  },
  { ref: 'RankingsResponse' },
)

export type RankingsResponse = Static<typeof RankingsResponseSchema>

export const RecordsResponseSchema = Type.Object(
  {
    match_id: Type.Optional(
      Type.Integer({
        description: 'The ID number of the match assigned by Valve',
        examples: [3703866531],
      }),
    ),
    start_time: Type.Optional(
      Type.Integer({ description: 'The Unix timestamp at which the game started' }),
    ),
    hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    score: Type.Optional(Type.Integer({ description: 'Record score' })),
  },
  { ref: 'RecordsResponse' },
)

export type RecordsResponse = Static<typeof RecordsResponseSchema>

export const ScenarioItemTimingsResponseSchema = Type.Object(
  {
    hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    item: Type.Optional(Type.String({ description: 'Purchased item' })),
    time: Type.Optional(
      Type.Integer({ description: 'Ingame time in seconds before the item was purchased' }),
    ),
    games: Type.Optional(
      Type.String({
        description: 'The number of games where the hero bought this item before this time',
      }),
    ),
    wins: Type.Optional(
      Type.String({
        description: 'The number of games won where the hero bought this item before this time',
      }),
    ),
  },
  { ref: 'ScenarioItemTimingsResponse' },
)

export type ScenarioItemTimingsResponse = Static<typeof ScenarioItemTimingsResponseSchema>

export const ScenarioLaneRolesResponseSchema = Type.Object(
  {
    hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    lane_role: Type.Optional(Type.Integer({ description: "The hero's lane role" })),
    time: Type.Optional(Type.Integer({ description: 'Maximum game length in seconds' })),
    games: Type.Optional(
      Type.String({ description: 'The number of games where the hero played in this lane role' }),
    ),
    wins: Type.Optional(
      Type.String({
        description: 'The number of games won where the hero played in this lane role',
      }),
    ),
  },
  { ref: 'ScenarioLaneRolesResponse' },
)

export type ScenarioLaneRolesResponse = Static<typeof ScenarioLaneRolesResponseSchema>

export const ScenarioMiscResponseSchema = Type.Object(
  {
    scenario: Type.Optional(Type.String({ description: "The scenario's name or description" })),
    is_radiant: Type.Optional(
      Type.Boolean({ description: 'Boolean indicating whether Radiant executed this scenario' }),
    ),
    region: Type.Optional(Type.Integer({ description: 'Region the game was played in' })),
    games: Type.Optional(
      Type.String({ description: 'The number of games where this scenario occurred' }),
    ),
    wins: Type.Optional(
      Type.String({ description: 'The number of games won where this scenario occured' }),
    ),
  },
  { ref: 'ScenarioMiscResponse' },
)

export type ScenarioMiscResponse = Static<typeof ScenarioMiscResponseSchema>

export const SchemaResponseSchema = Type.Object(
  {
    table_name: Type.Optional(Type.String({ description: 'table_name' })),
    column_name: Type.Optional(Type.String({ description: 'column_name' })),
    data_type: Type.Optional(Type.String({ description: 'data_type' })),
  },
  { ref: 'SchemaResponse' },
)

export type SchemaResponse = Static<typeof SchemaResponseSchema>

export const SearchResponseSchema = Type.Object(
  {
    account_id: Type.Optional(Type.Integer({ description: 'The player account ID' })),
    avatarfull: Type.Optional(
      Type.Union([Type.String({ description: 'avatarfull' }), Type.Null()]),
    ),
    personaname: Type.Optional(
      Type.Union([
        Type.String({ description: "Player's Steam name", examples: ['420 booty wizard'] }),
        Type.Null(),
      ]),
    ),
    last_match_time: Type.Optional(
      Type.String({ description: 'last_match_time. May not be present or null.' }),
    ),
    similarity: Type.Optional(Type.Number({ description: 'similarity' })),
  },
  { ref: 'SearchResponse' },
)

export type SearchResponse = Static<typeof SearchResponseSchema>

export const TeamHeroesResponseSchema = Type.Object(
  {
    hero_id: Type.Optional(Type.Integer({ description: 'The ID value of the hero played' })),
    name: Type.Optional(Type.String({ description: 'Hero name', examples: ['Anti-Mage'] })),
    games_played: Type.Optional(Type.Integer({ description: 'Number of games played' })),
    wins: Type.Optional(Type.Integer({ description: 'Number of wins' })),
  },
  { ref: 'TeamHeroesResponse' },
)

export type TeamHeroesResponse = Static<typeof TeamHeroesResponseSchema>

export const TeamMatchObjectResponseSchema = Type.Object(
  {
    match_id: Type.Optional(
      Type.Integer({
        description: 'The ID number of the match assigned by Valve',
        examples: [3703866531],
      }),
    ),
    radiant: Type.Optional(
      Type.Boolean({ description: 'Whether the team/player/hero was on Radiant' }),
    ),
    radiant_win: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
        Type.Null(),
      ]),
    ),
    radiant_score: Type.Optional(
      Type.Integer({ description: 'Number of kills the Radiant team had when the match ended' }),
    ),
    dire_score: Type.Optional(
      Type.Integer({ description: 'Number of kills the Dire team had when the match ended' }),
    ),
    duration: Type.Optional(Type.Integer({ description: 'Duration of the game in seconds' })),
    start_time: Type.Optional(
      Type.Integer({ description: 'The Unix timestamp at which the game started' }),
    ),
    leagueid: Type.Optional(
      Type.Integer({ description: 'Identifier for the league the match took place in' }),
    ),
    league_name: Type.Optional(
      Type.String({ description: 'Name of league the match took place in' }),
    ),
    cluster: Type.Optional(Type.Integer({ description: 'cluster' })),
    opposing_team_id: Type.Optional(Type.Integer({ description: 'Opposing team identifier' })),
    opposing_team_name: Type.Optional(
      Type.Union([
        Type.String({ description: "Opposing team name, e.g. 'Evil Geniuses'" }),
        Type.Null(),
      ]),
    ),
    opposing_team_logo: Type.Optional(Type.String({ description: 'Opposing team logo url' })),
  },
  { ref: 'TeamMatchObjectResponse' },
)

export type TeamMatchObjectResponse = Static<typeof TeamMatchObjectResponseSchema>

export const TeamObjectResponseSchema = Type.Object(
  {
    team_id: Type.Optional(Type.Integer({ description: "Team's identifier" })),
    rating: Type.Optional(Type.Number({ description: 'The Elo rating of the team' })),
    wins: Type.Optional(Type.Integer({ description: 'The number of games won by this team' })),
    losses: Type.Optional(Type.Integer({ description: 'The number of losses by this team' })),
    last_match_time: Type.Optional(
      Type.Integer({ description: 'The Unix timestamp of the last match played by this team' }),
    ),
    name: Type.Optional(
      Type.Union([Type.String({ description: 'Team name', examples: ['Newbee'] }), Type.Null()]),
    ),
    tag: Type.Optional(Type.String({ description: 'The team tag/abbreviation' })),
  },
  { ref: 'TeamObjectResponse' },
)

export type TeamObjectResponse = Static<typeof TeamObjectResponseSchema>

export const TeamPlayersResponseSchema = Type.Object(
  {
    account_id: Type.Optional(Type.Integer({ description: 'The player account ID' })),
    name: Type.Optional(Type.Union([Type.String({ description: 'name' }), Type.Null()])),
    games_played: Type.Optional(Type.Integer({ description: 'Number of games played' })),
    wins: Type.Optional(Type.Integer({ description: 'Number of wins' })),
    is_current_team_member: Type.Optional(
      Type.Boolean({ description: 'If this player is on the current roster' }),
    ),
  },
  { ref: 'TeamPlayersResponse' },
)

export type TeamPlayersResponse = Static<typeof TeamPlayersResponseSchema>

export const HeroIdPathParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const LeagueIdPathParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const MatchIdParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const LessThanMatchIdParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const MinRankParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const MaxRankParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const AccountIdParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const FieldParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProjectParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const OffsetParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const WinParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const PatchParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const GameModeParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const LobbyTypeParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const RegionParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const DateParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const LaneRoleParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const HeroIdParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const IsRadiantParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const IncludedAccountIdParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const ExcludedAccountIdParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const WithHeroIdParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const AgainstHeroIdParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const SignificantParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const HavingParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)
export const SortParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ScenarioParamParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const TeamIdPathParamParamsSchema = resolver(
  toStandardSchemaV1(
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
)

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  name: 'api_key',
  description:
    'Use an API key to remove monthly call limits and to receive higher rate limits. [Learn more and get your API key](https://www.opendota.com/api-keys).\n        Usage example: https://api.opendota.com/api/matches/271145478?api_key=YOUR-API-KEY\n        \n        API key can also be sent using the authorization header "Authorization: Bearer YOUR-API-KEY"\n        ',
  in: 'query',
}
