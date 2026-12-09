import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BenchmarksResponseSchema = v.partial(
  v.object({
    hero_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID value of the hero played'),
    ),
    result: v.pipe(
      v.partial(
        v.object({
          gold_per_min: v.array(
            v.partial(
              v.object({
                percentile: v.pipe(v.number(), v.description('percentile')),
                value: v.pipe(v.number(), v.description('value')),
              }),
            ),
          ),
          xp_per_min: v.array(
            v.partial(
              v.object({
                percentile: v.pipe(v.number(), v.description('percentile')),
                value: v.pipe(v.number(), v.description('value')),
              }),
            ),
          ),
          kills_per_min: v.array(
            v.partial(
              v.object({
                percentile: v.pipe(v.number(), v.description('percentile')),
                value: v.pipe(v.number(), v.description('value')),
              }),
            ),
          ),
          deaths_per_min: v.array(
            v.partial(
              v.object({
                percentile: v.pipe(v.number(), v.description('percentile')),
                value: v.pipe(v.number(), v.description('value')),
              }),
            ),
          ),
          assists_per_min: v.array(
            v.partial(
              v.object({
                percentile: v.pipe(v.number(), v.description('percentile')),
                value: v.pipe(v.number(), v.description('value')),
              }),
            ),
          ),
          last_hits_per_min: v.array(
            v.partial(
              v.object({
                percentile: v.pipe(v.number(), v.description('percentile')),
                value: v.pipe(v.number(), v.description('value')),
              }),
            ),
          ),
          denies_per_min: v.array(
            v.partial(
              v.object({
                percentile: v.pipe(v.number(), v.description('percentile')),
                value: v.pipe(v.number(), v.description('value')),
              }),
            ),
          ),
          hero_damage_per_min: v.array(
            v.partial(
              v.object({
                percentile: v.pipe(v.number(), v.description('percentile')),
                value: v.pipe(v.number(), v.description('value')),
              }),
            ),
          ),
          hero_healing_per_min: v.array(
            v.partial(
              v.object({
                percentile: v.pipe(v.number(), v.description('percentile')),
                value: v.pipe(v.number(), v.description('value')),
              }),
            ),
          ),
          tower_damage: v.array(
            v.partial(
              v.object({
                percentile: v.pipe(v.number(), v.description('percentile')),
                value: v.pipe(v.pipe(v.number(), v.integer()), v.description('value')),
              }),
            ),
          ),
        }),
      ),
      v.description('result'),
    ),
  }),
)

export type BenchmarksResponse = v.InferOutput<typeof BenchmarksResponseSchema>

export const DistributionsResponseSchema = v.partial(
  v.object({
    ranks: v.pipe(
      v.partial(
        v.object({
          rows: v.pipe(
            v.array(
              v.partial(
                v.object({
                  bin: v.pipe(v.pipe(v.number(), v.integer()), v.description('bin')),
                  bin_name: v.pipe(v.pipe(v.number(), v.integer()), v.description('bin_name')),
                  count: v.pipe(v.pipe(v.number(), v.integer()), v.description('count')),
                  cumulative_sum: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('cumulative_sum'),
                  ),
                }),
              ),
            ),
            v.description('rows'),
          ),
          sum: v.pipe(
            v.partial(
              v.object({ count: v.pipe(v.pipe(v.number(), v.integer()), v.description('count')) }),
            ),
            v.description('sum'),
          ),
        }),
      ),
      v.description('ranks'),
    ),
  }),
)

export type DistributionsResponse = v.InferOutput<typeof DistributionsResponseSchema>

export const HeroDurationsResponseSchema = v.partial(
  v.object({
    duration_bin: v.pipe(
      v.string(),
      v.description('Lower bound of number of seconds the match lasted'),
    ),
    games_played: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of games played')),
    wins: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of wins')),
  }),
)

export type HeroDurationsResponse = v.InferOutput<typeof HeroDurationsResponseSchema>

export const HeroItemPopularityResponseSchema = v.partial(
  v.object({
    start_game_items: v.pipe(
      v.partial(
        v.object({
          item: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of item bought')),
        }),
      ),
      v.description('Items bought before game started'),
    ),
    early_game_items: v.pipe(
      v.partial(
        v.object({
          item: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of item bought')),
        }),
      ),
      v.description('Items bought in the first 10 min of the game, with cost at least 700'),
    ),
    mid_game_items: v.pipe(
      v.partial(
        v.object({
          item: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of item bought')),
        }),
      ),
      v.description('Items bought between 10 and 25 min of the game, with cost at least 2000'),
    ),
    late_game_items: v.pipe(
      v.partial(
        v.object({
          item: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of item bought')),
        }),
      ),
      v.description('Items bought at least 25 min after game started, with cost at least 4000'),
    ),
  }),
)

export type HeroItemPopularityResponse = v.InferOutput<typeof HeroItemPopularityResponseSchema>

export const HeroMatchupsResponseSchema = v.partial(
  v.object({
    hero_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID value of the hero played'),
    ),
    games_played: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of games played')),
    wins: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of games won')),
    advantage: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Lower bound of the Wilson score interval for the win rate, as a percentage. What the hero matchups page sorts by',
      ),
    ),
  }),
)

export type HeroMatchupsResponse = v.InferOutput<typeof HeroMatchupsResponseSchema>

export const HeroObjectResponseSchema = v.object({
  id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID value of the hero played')),
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('Dota hero command name'),
      v.metadata({ examples: ['npc_dota_hero_antimage'] }),
    ),
  ),
  localized_name: v.optional(
    v.pipe(v.string(), v.description('Hero name'), v.metadata({ examples: ['Anti-Mage'] })),
  ),
  primary_attr: v.optional(
    v.pipe(v.string(), v.description("Hero primary shorthand attribute name, e.g. 'agi'")),
  ),
  attack_type: v.optional(
    v.pipe(v.string(), v.description("Hero attack type, either 'Melee' or 'Ranged'")),
  ),
  roles: v.optional(v.array(v.pipe(v.string(), v.description("A hero's role in the game")))),
})

export type HeroObjectResponse = v.InferOutput<typeof HeroObjectResponseSchema>

export const HeroStatsResponseSchema = v.partial(
  v.object({
    id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID value of the hero played')),
    name: v.pipe(
      v.string(),
      v.description('Dota hero command name'),
      v.metadata({ examples: ['npc_dota_hero_antimage'] }),
    ),
    localized_name: v.pipe(
      v.string(),
      v.description('Hero name'),
      v.metadata({ examples: ['Anti-Mage'] }),
    ),
    primary_attr: v.pipe(v.string(), v.description('primary_attr')),
    attack_type: v.pipe(v.string(), v.description('attack_type')),
    roles: v.pipe(v.array(v.string()), v.description('roles')),
    img: v.pipe(v.string(), v.description('img')),
    icon: v.pipe(v.string(), v.description('icon')),
    base_health: v.pipe(v.pipe(v.number(), v.integer()), v.description('base_health')),
    base_health_regen: v.pipe(v.number(), v.description('base_health_regen')),
    base_mana: v.pipe(v.pipe(v.number(), v.integer()), v.description('base_mana')),
    base_mana_regen: v.pipe(v.pipe(v.number(), v.integer()), v.description('base_mana_regen')),
    base_armor: v.pipe(v.pipe(v.number(), v.integer()), v.description('base_armor')),
    base_mr: v.pipe(v.pipe(v.number(), v.integer()), v.description('base_mr')),
    base_attack_min: v.pipe(v.pipe(v.number(), v.integer()), v.description('base_attack_min')),
    base_attack_max: v.pipe(v.pipe(v.number(), v.integer()), v.description('base_attack_max')),
    base_str: v.pipe(v.pipe(v.number(), v.integer()), v.description('base_str')),
    base_agi: v.pipe(v.pipe(v.number(), v.integer()), v.description('base_agi')),
    base_int: v.pipe(v.pipe(v.number(), v.integer()), v.description('base_int')),
    str_gain: v.pipe(v.number(), v.description('str_gain')),
    agi_gain: v.pipe(v.number(), v.description('agi_gain')),
    int_gain: v.pipe(v.number(), v.description('int_gain')),
    attack_range: v.pipe(v.pipe(v.number(), v.integer()), v.description('attack_range')),
    projectile_speed: v.pipe(v.pipe(v.number(), v.integer()), v.description('projectile_speed')),
    attack_rate: v.pipe(v.number(), v.description('attack_rate')),
    base_attack_time: v.pipe(v.pipe(v.number(), v.integer()), v.description('base_attack_time')),
    attack_point: v.pipe(v.number(), v.description('attack_point')),
    move_speed: v.pipe(v.pipe(v.number(), v.integer()), v.description('move_speed')),
    turn_rate: v.pipe(v.number(), v.description('turn_rate')),
    cm_enabled: v.pipe(v.boolean(), v.description('cm_enabled')),
    legs: v.pipe(v.pipe(v.number(), v.integer()), v.description('legs')),
    day_vision: v.pipe(v.pipe(v.number(), v.integer()), v.description('day_vision')),
    night_vision: v.pipe(v.pipe(v.number(), v.integer()), v.description('night_vision')),
    hero_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID value of the hero played'),
    ),
    turbo_picks: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Picks in Turbo mode this month'),
    ),
    turbo_wins: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Wins in Turbo mode this month'),
    ),
    pro_ban: v.pipe(v.pipe(v.number(), v.integer()), v.description('pro_ban')),
    pro_win: v.pipe(v.pipe(v.number(), v.integer()), v.description('pro_win')),
    pro_pick: v.pipe(v.pipe(v.number(), v.integer()), v.description('pro_pick')),
    '1_pick': v.pipe(v.pipe(v.number(), v.integer()), v.description('Herald picks')),
    '1_win': v.pipe(v.pipe(v.number(), v.integer()), v.description('Herald wins')),
    '2_pick': v.pipe(v.pipe(v.number(), v.integer()), v.description('Guardian picks')),
    '2_win': v.pipe(v.pipe(v.number(), v.integer()), v.description('Guardian wins')),
    '3_pick': v.pipe(v.pipe(v.number(), v.integer()), v.description('Crusader picks')),
    '3_win': v.pipe(v.pipe(v.number(), v.integer()), v.description('Crusader wins')),
    '4_pick': v.pipe(v.pipe(v.number(), v.integer()), v.description('Archon picks')),
    '4_win': v.pipe(v.pipe(v.number(), v.integer()), v.description('Archon wins')),
    '5_pick': v.pipe(v.pipe(v.number(), v.integer()), v.description('Legend picks')),
    '5_win': v.pipe(v.pipe(v.number(), v.integer()), v.description('Legend wins')),
    '6_pick': v.pipe(v.pipe(v.number(), v.integer()), v.description('Ancient picks')),
    '6_win': v.pipe(v.pipe(v.number(), v.integer()), v.description('Ancient wins')),
    '7_pick': v.pipe(v.pipe(v.number(), v.integer()), v.description('Divine picks')),
    '7_win': v.pipe(v.pipe(v.number(), v.integer()), v.description('Divine wins')),
    '8_pick': v.pipe(v.pipe(v.number(), v.integer()), v.description('Immortal picks')),
    '8_win': v.pipe(v.pipe(v.number(), v.integer()), v.description('Immortal wins')),
  }),
)

export type HeroStatsResponse = v.InferOutput<typeof HeroStatsResponseSchema>

export const LeagueObjectResponseSchema = v.partial(
  v.object({
    leagueid: v.pipe(v.pipe(v.number(), v.integer()), v.description('leagueid')),
    ticket: v.pipe(v.string(), v.description('ticket')),
    banner: v.pipe(v.string(), v.description('banner')),
    tier: v.pipe(v.string(), v.description('tier')),
    name: v.pipe(
      v.string(),
      v.description('League name'),
      v.metadata({ examples: ['ASUS ROG DreamLeague Season 4'] }),
    ),
  }),
)

export type LeagueObjectResponse = v.InferOutput<typeof LeagueObjectResponseSchema>

export const MatchObjectResponseSchema = v.partial(
  v.object({
    match_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID number of the match assigned by Valve'),
      v.metadata({ examples: [3703866531] }),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Duration of the game in seconds'),
    ),
    start_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Unix timestamp at which the game started'),
    ),
    radiant_team_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("The Radiant's team_id"),
    ),
    radiant_name: v.pipe(v.string(), v.description("The Radiant's team name")),
    dire_team_id: v.pipe(v.pipe(v.number(), v.integer()), v.description("The Dire's team_id")),
    dire_name: v.pipe(v.string(), v.description("The Dire's team name")),
    leagueid: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Identifier for the league the match took place in'),
    ),
    league_name: v.pipe(v.string(), v.description('Name of league the match took place in')),
    series_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Identifier for the series of the match'),
    ),
    series_type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Type of series the match was'),
    ),
    radiant_score: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of kills the Radiant team had when the match ended'),
    ),
    dire_score: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of kills the Dire team had when the match ended'),
    ),
    radiant_win: v.pipe(
      v.nullable(v.boolean()),
      v.description('Boolean indicating whether Radiant won the match'),
    ),
    radiant: v.pipe(v.boolean(), v.description('Whether the team/player/hero was on Radiant')),
  }),
)

export type MatchObjectResponse = v.InferOutput<typeof MatchObjectResponseSchema>

export const MatchResponseSchema = v.partial(
  v.object({
    match_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID number of the match assigned by Valve'),
      v.metadata({ examples: [3703866531] }),
    ),
    barracks_status_dire: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Bitmask. An integer that represents a binary of which barracks are still standing. 63 would mean all barracks still stand at the end of the game.',
      ),
    ),
    barracks_status_radiant: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Bitmask. An integer that represents a binary of which barracks are still standing. 63 would mean all barracks still stand at the end of the game.',
      ),
    ),
    chat: v.pipe(
      v.array(
        v.partial(
          v.object({
            time: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Time in seconds at which the message was said'),
            ),
            unit: v.pipe(v.string(), v.description('Name of the player who sent the message')),
            key: v.pipe(v.string(), v.description('The message the player sent')),
            slot: v.pipe(v.pipe(v.number(), v.integer()), v.description('slot')),
            player_slot: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('Which slot the player is in. 0-127 are Radiant, 128-255 are Dire'),
            ),
          }),
        ),
      ),
      v.description('Array containing information on the chat of the game'),
    ),
    cluster: v.pipe(v.pipe(v.number(), v.integer()), v.description('cluster')),
    cosmetics: v.pipe(
      v.record(v.string(), v.pipe(v.number(), v.integer())),
      v.description('cosmetics'),
    ),
    dire_score: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of kills the Dire team had when the match ended'),
    ),
    draft_timings: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              order: v.pipe(v.pipe(v.number(), v.integer()), v.description('order')),
              pick: v.pipe(v.boolean(), v.description('pick')),
              active_team: v.pipe(v.pipe(v.number(), v.integer()), v.description('active_team')),
              hero_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The ID value of the hero played'),
              ),
              player_slot: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('Which slot the player is in. 0-127 are Radiant, 128-255 are Dire'),
              ),
              extra_time: v.pipe(v.pipe(v.number(), v.integer()), v.description('extra_time')),
              total_time_taken: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('total_time_taken'),
              ),
            }),
          ),
          v.description('draft_stage'),
        ),
      ),
      v.description('draft_timings'),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Duration of the game in seconds'),
    ),
    engine: v.pipe(v.pipe(v.number(), v.integer()), v.description('engine')),
    first_blood_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Time in seconds at which first blood occurred'),
    ),
    game_mode: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
      ),
    ),
    human_players: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of human players in the game'),
    ),
    leagueid: v.pipe(v.pipe(v.number(), v.integer()), v.description('leagueid')),
    lobby_type: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
      ),
    ),
    match_seq_num: v.pipe(v.pipe(v.number(), v.integer()), v.description('match_seq_num')),
    negative_votes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of negative votes the replay received in the in-game client'),
    ),
    objectives: v.pipe(v.array(v.object({})), v.description('objectives')),
    picks_bans: v.pipe(
      v.array(
        v.partial(
          v.object({
            is_pick: v.pipe(
              v.boolean(),
              v.description('Boolean indicating whether the choice is a pick or a ban'),
            ),
            hero_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The ID value of the hero played'),
            ),
            team: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The team that picked or banned the hero'),
            ),
            order: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The order of the pick or ban'),
            ),
          }),
        ),
      ),
      v.description(
        'Array containing information on the draft. Each item contains a boolean relating to whether the choice is a pick or a ban, the hero ID, the team the picked or banned it, and the order.',
      ),
    ),
    positive_votes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of positive votes the replay received in the in-game client'),
    ),
    radiant_gold_adv: v.pipe(
      v.array(v.number()),
      v.description(
        'Array of the Radiant gold advantage at each minute in the game. A negative number means that Radiant is behind, and thus it is their gold disadvantage. ',
      ),
    ),
    radiant_score: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of kills the Radiant team had when the match ended'),
    ),
    radiant_win: v.pipe(
      v.nullable(v.boolean()),
      v.description('Boolean indicating whether Radiant won the match'),
    ),
    radiant_xp_adv: v.pipe(
      v.array(v.number()),
      v.description(
        'Array of the Radiant experience advantage at each minute in the game. A negative number means that Radiant is behind, and thus it is their experience disadvantage. ',
      ),
    ),
    start_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Unix timestamp at which the game started'),
    ),
    teamfights: v.pipe(v.nullable(v.array(v.object({}))), v.description('teamfights')),
    tower_status_dire: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Bitmask. An integer that represents a binary of which Dire towers are still standing.',
      ),
    ),
    tower_status_radiant: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Bitmask. An integer that represents a binary of which Radiant towers are still standing.',
      ),
    ),
    version: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Parse version, used internally by OpenDota'),
    ),
    replay_salt: v.pipe(v.pipe(v.number(), v.integer()), v.description('replay_salt')),
    series_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('series_id')),
    series_type: v.pipe(v.pipe(v.number(), v.integer()), v.description('series_type')),
    radiant_team: v.pipe(v.object({}), v.description('radiant_team')),
    dire_team: v.pipe(v.object({}), v.description('dire_team')),
    league: v.pipe(v.object({}), v.description('league')),
    skill: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Skill bracket assigned by Valve (Normal, High, Very High)'),
    ),
    players: v.pipe(
      v.array(
        v.pipe(
          v.partial(
            v.object({
              match_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The ID number of the match assigned by Valve'),
                v.metadata({ examples: [3703866531] }),
              ),
              player_slot: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('Which slot the player is in. 0-127 are Radiant, 128-255 are Dire'),
              ),
              ability_upgrades_arr: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description('An array describing how abilities were upgraded'),
              ),
              ability_uses: v.pipe(
                v.object({}),
                v.description(
                  'Object containing information on how many times the played used their abilities',
                ),
              ),
              ability_targets: v.pipe(
                v.object({}),
                v.description(
                  'Object containing information on who the player used their abilities on',
                ),
              ),
              damage_targets: v.pipe(
                v.object({}),
                v.description(
                  'Object containing information on how and how much damage the player dealt to other heroes',
                ),
              ),
              account_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The player account ID'),
              ),
              actions: v.pipe(
                v.object({}),
                v.description(
                  'Object containing information on how many and what type of actions the player issued to their hero',
                ),
              ),
              additional_units: v.pipe(
                v.nullable(v.array(v.object({}))),
                v.description(
                  'Object containing information on additional units the player had under their control',
                ),
              ),
              assists: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of assists the player had'),
              ),
              backpack_0: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Item in backpack slot 0'),
              ),
              backpack_1: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Item in backpack slot 1'),
              ),
              backpack_2: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Item in backpack slot 2'),
              ),
              buyback_log: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      time: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Time in seconds the buyback occurred'),
                      ),
                      slot: v.pipe(v.pipe(v.number(), v.integer()), v.description('slot')),
                      player_slot: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description(
                          'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('Array containing information about buybacks'),
              ),
              camps_stacked: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of camps stacked'),
              ),
              camps_stacked_t: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  'Array containing number of camps stacked at different times of the match',
                ),
              ),
              connection_log: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      time: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Game time in seconds the event ocurred'),
                      ),
                      event: v.pipe(v.string(), v.description('Event that occurred')),
                      player_slot: v.pipe(
                        v.nullable(v.pipe(v.number(), v.integer())),
                        v.description(
                          'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  "Array containing information about the player's disconnections and reconnections",
                ),
              ),
              creeps_stacked: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of creeps stacked'),
              ),
              damage: v.pipe(
                v.object({}),
                v.description(
                  'Object containing information about damage dealt by the player to different units',
                ),
              ),
              damage_inflictor: v.pipe(
                v.object({}),
                v.description(
                  "Object containing information about about the sources of this player's damage to heroes",
                ),
              ),
              damage_inflictor_received: v.pipe(
                v.object({}),
                v.description(
                  'Object containing information about the sources of damage received by this player from heroes',
                ),
              ),
              damage_taken: v.pipe(
                v.object({}),
                v.description(
                  'Object containing information about from whom the player took damage',
                ),
              ),
              deaths: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of deaths')),
              denies: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of denies')),
              dn_t: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description('Array containing number of denies at different times of the match'),
              ),
              gold: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Gold at the end of the game'),
              ),
              gold_per_min: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Gold Per Minute obtained by this player'),
              ),
              gold_reasons: v.pipe(
                v.object({}),
                v.description(
                  'Object containing information on how the player gainined gold over the course of the match',
                ),
              ),
              gold_spent: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('How much gold the player spent'),
              ),
              gold_t: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description('Array containing total gold at different times of the match'),
              ),
              hero_damage: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Hero Damage Dealt'),
              ),
              hero_damage_t: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  "Array containing cumulative damage dealt to enemy heroes at each minute of the match, taken from the game's own hero damage counter, the one hero_damage comes from, so the final value matches hero_damage up to the last minute boundary. Empty for replays without that counter",
                ),
              ),
              hero_healing: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Hero Healing Done'),
              ),
              hero_healing_t: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  'Array containing cumulative healing done to other heroes at each minute of the match, as computed from the replay combat log. Follows the hero_healing scoreboard definition (self-healing excluded), so the final value matches hero_healing up to the last minute boundary',
                ),
              ),
              tower_damage_t: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  "Array containing cumulative damage dealt to towers at each minute of the match, taken from the game's own tower damage counter, the one tower_damage comes from, so the final value matches tower_damage up to the last minute boundary. Empty for replays without that counter",
                ),
              ),
              hero_hits: v.pipe(
                v.object({}),
                v.description(
                  'Object containing information on how many ticks of damages the hero inflicted with different spells and damage inflictors',
                ),
              ),
              hero_id: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The ID value of the hero played'),
              ),
              item_0: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("Item in the player's first slot"),
              ),
              item_1: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("Item in the player's second slot"),
              ),
              item_2: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("Item in the player's third slot"),
              ),
              item_3: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("Item in the player's fourth slot"),
              ),
              item_4: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("Item in the player's fifth slot"),
              ),
              item_5: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description("Item in the player's sixth slot"),
              ),
              item_uses: v.pipe(
                v.object({}),
                v.description(
                  'Object containing information about how many times a player used items',
                ),
              ),
              kill_streaks: v.pipe(
                v.object({}),
                v.description("Object containing information about the player's killstreaks"),
              ),
              killed: v.pipe(
                v.object({}),
                v.description('Object containing information about what units the player killed'),
              ),
              killed_by: v.pipe(
                v.object({}),
                v.description('Object containing information about who killed the player'),
              ),
              kills: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of kills')),
              kills_log: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      time: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Time in seconds the player killed the hero'),
                      ),
                      key: v.pipe(v.string(), v.description('Hero killed')),
                    }),
                  ),
                ),
                v.description(
                  'Array containing information on which hero the player killed at what time',
                ),
              ),
              assists_log: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      time: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Time in seconds of the death the player was credited for'),
                      ),
                      key: v.pipe(
                        v.string(),
                        v.description(
                          "Hero that died. Usually an enemy; the game also credits some assists on a death on the player's own side",
                        ),
                      ),
                      ambiguous: v.pipe(
                        v.boolean(),
                        v.description(
                          "Present and true when two heroes died on the same tick and the replay doesn't tell which of them the assist was for, so the hero named in key is one of them rather than a certainty. Only seen on old replays that predate the combat log assist list",
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  'Array containing information on which hero the player assisted in killing at what time. Only present for matches parsed after the field was added',
                ),
              ),
              deaths_log: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      time: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Time in seconds the player died'),
                      ),
                      key: v.pipe(v.string(), v.description('Name of the killing unit')),
                      gold_lost: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Gold the player lost to this death. Sums to the negative gold_reasons bucket 1',
                        ),
                      ),
                      gold_fed: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          "Gold the enemy team collected for this kill, split between the killer and the assisters. Sums to the enemy's gold_reasons bucket 12, and is larger than gold_lost because the bounty is not what the victim drops. 0 for deaths that pay no bounty, such as a suicide or a death with no enemy hero in range",
                        ),
                      ),
                      gold_fed_shared: v.pipe(
                        v.boolean(),
                        v.description(
                          'Present and true when another death on the same side claimed the same payout, so one of the two entries carries all of it and the other carries 0. Their sum is still what that side fed, but neither number stands on its own',
                        ),
                      ),
                      time_dead: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'Seconds spent dead after this death. Absent if the match ended before the respawn',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description(
                  "Array containing information on the player's deaths: when they died, to whom, the gold lost, the gold the enemy collected and the time spent dead. Only present for matches parsed after the field was added",
                ),
              ),
              lane_pos: v.pipe(
                v.object({}),
                v.description('Object containing information on lane position'),
              ),
              last_hits: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of last hits'),
              ),
              leaver_status: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
                ),
              ),
              level: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Level at the end of the game'),
              ),
              lh_t: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description('Array describing last hits at each minute in the game'),
              ),
              life_state: v.pipe(v.object({}), v.description('life_state')),
              max_hero_hit: v.pipe(
                v.object({}),
                v.description(
                  'Object with information on the highest damage instance the player inflicted',
                ),
              ),
              multi_kills: v.pipe(
                v.object({}),
                v.description(
                  'Object with information on the number of the number of multikills the player had',
                ),
              ),
              obs: v.pipe(
                v.object({}),
                v.description(
                  'Object with information on where the player placed observer wards. The location takes the form (outer number, inner number) and are from ~64-192.',
                ),
              ),
              obs_left_log: v.pipe(v.array(v.object({})), v.description('obs_left_log')),
              obs_log: v.pipe(
                v.array(v.object({})),
                v.description(
                  'Object containing information on when and where the player placed observer wards',
                ),
              ),
              obs_placed: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of observer wards placed'),
              ),
              party_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('party_id')),
              permanent_buffs: v.pipe(
                v.array(v.object({})),
                v.description(
                  'Array describing permanent buffs the player had at the end of the game. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/permanent_buffs.json',
                ),
              ),
              hero_variant: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
                ),
              ),
              pings: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of pings'),
              ),
              purchase: v.pipe(
                v.object({}),
                v.description('Object containing information on the items the player purchased'),
              ),
              purchase_log: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      time: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Time in seconds the item was bought'),
                      ),
                      key: v.pipe(v.string(), v.description('String item ID')),
                      charges: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Integer amount of charges'),
                      ),
                    }),
                  ),
                ),
                v.description('Object containing information on when items were purchased'),
              ),
              rune_pickups: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of runes picked up'),
              ),
              runes: v.pipe(
                v.record(v.string(), v.pipe(v.number(), v.integer())),
                v.description('Object with information about which runes the player picked up'),
              ),
              runes_log: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      time: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Time in seconds rune picked up'),
                      ),
                      key: v.pipe(v.pipe(v.number(), v.integer()), v.description('key')),
                    }),
                  ),
                ),
                v.description('Array with information on when runes were picked up'),
              ),
              sen: v.pipe(
                v.object({}),
                v.description(
                  'Object with information on where sentries were placed. The location takes the form (outer number, inner number) and are from ~64-192.',
                ),
              ),
              sen_left_log: v.pipe(
                v.array(v.object({})),
                v.description(
                  'Array containing information on when and where the player placed sentries',
                ),
              ),
              sen_log: v.pipe(
                v.array(v.object({})),
                v.description(
                  'Array with information on when and where sentries were placed by the player',
                ),
              ),
              sen_placed: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('How many sentries were placed by the player'),
              ),
              stuns: v.pipe(
                v.number(),
                v.description('Total stun duration of all stuns by the player'),
              ),
              times: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description(
                  'Time in seconds corresponding to the time of entries of other arrays in the match.',
                ),
              ),
              tower_damage: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total tower damage done by the player'),
              ),
              xp_per_min: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Experience Per Minute obtained by the player'),
              ),
              xp_reasons: v.pipe(
                v.object({}),
                v.description(
                  "Object containing information on the sources of this player's experience",
                ),
              ),
              xp_t: v.pipe(
                v.array(v.pipe(v.number(), v.integer())),
                v.description('Experience at each minute of the game'),
              ),
              personaname: v.pipe(
                v.nullable(v.string()),
                v.description("Player's Steam name"),
                v.metadata({ examples: ['420 booty wizard'] }),
              ),
              name: v.pipe(v.nullable(v.string()), v.description('name')),
              last_login: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description("Time of player's last login"),
              ),
              radiant_win: v.pipe(
                v.nullable(v.boolean()),
                v.description('Boolean indicating whether Radiant won the match'),
              ),
              start_time: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('The Unix timestamp at which the game started'),
              ),
              duration: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Duration of the game in seconds'),
              ),
              cluster: v.pipe(v.pipe(v.number(), v.integer()), v.description('cluster')),
              lobby_type: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
                ),
              ),
              game_mode: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
                ),
              ),
              patch: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Patch ID, from dotaconstants'),
              ),
              region: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Integer corresponding to the region the game was played on'),
              ),
              isRadiant: v.pipe(
                v.boolean(),
                v.description('Boolean for whether or not the player is on Radiant'),
              ),
              win: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Binary integer representing whether or not the player won'),
              ),
              lose: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Binary integer representing whether or not the player lost'),
              ),
              total_gold: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total gold at the end of the game'),
              ),
              total_xp: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total experience at the end of the game'),
              ),
              kills_per_min: v.pipe(v.number(), v.description('Number of kills per minute')),
              kda: v.pipe(v.number(), v.description('kda')),
              abandons: v.pipe(v.pipe(v.number(), v.integer()), v.description('abandons')),
              neutral_kills: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of neutral creeps killed'),
              ),
              tower_kills: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of tower kills the player had'),
              ),
              courier_kills: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of courier kills the player had'),
              ),
              lane_kills: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of lane creeps killed by the player'),
              ),
              hero_kills: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of heroes killed by the player'),
              ),
              observer_kills: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of observer wards killed by the player'),
              ),
              sentry_kills: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of sentry wards killed by the player'),
              ),
              roshan_kills: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of roshan kills (last hit on roshan) the player had'),
              ),
              necronomicon_kills: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of Necronomicon creeps killed by the player'),
              ),
              ancient_kills: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of Ancient creeps killed by the player'),
              ),
              buyback_count: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of buyback the player used'),
              ),
              observer_uses: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of observer wards used'),
              ),
              sentry_uses: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Number of sentry wards used'),
              ),
              lane_efficiency: v.pipe(v.number(), v.description('lane_efficiency')),
              lane_efficiency_pct: v.pipe(v.number(), v.description('lane_efficiency_pct')),
              lane: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('Integer referring to which lane the hero laned in'),
              ),
              lane_role: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description('lane_role'),
              ),
              is_roaming: v.pipe(
                v.nullable(v.boolean()),
                v.description('Boolean referring to whether or not the player roamed'),
              ),
              position_est: v.pipe(
                v.nullable(v.pipe(v.number(), v.integer())),
                v.description(
                  'Estimated position (1-5) of the player within their team, from early farm priority and lane data. Only present on parsed matches',
                ),
              ),
              purchase_time: v.pipe(
                v.object({}),
                v.description('Object with information on when the player last purchased an item'),
              ),
              first_purchase_time: v.pipe(
                v.object({}),
                v.description('Object with information on when the player first puchased an item'),
              ),
              item_win: v.pipe(
                v.object({}),
                v.description('Object with information on whether or not the item won'),
              ),
              item_usage: v.pipe(
                v.object({}),
                v.description(
                  'Object containing binary integers the tell whether the item was purchased by the player (note: this is always 1)',
                ),
              ),
              purchase_tpscroll: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Total number of TP scrolls purchased by the player'),
              ),
              actions_per_min: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Actions per minute'),
              ),
              life_state_dead: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('life_state_dead'),
              ),
              rank_tier: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The rank tier of the player. Tens place indicates rank, ones place indicates stars.',
                ),
              ),
              cosmetics: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      item_id: v.pipe(v.number(), v.integer()),
                      name: v.pipe(v.nullable(v.string()), v.description('name')),
                      prefab: v.string(),
                      creation_date: v.nullable(
                        v.pipe(
                          v.string(),
                          v.regex(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                        ),
                      ),
                      image_inventory: v.nullable(v.string()),
                      image_path: v.nullable(v.string()),
                      item_description: v.nullable(v.string()),
                      item_name: v.string(),
                      item_rarity: v.nullable(v.string()),
                      item_type_name: v.nullable(v.string()),
                      used_by_heroes: v.nullable(v.string()),
                    }),
                  ),
                ),
                v.description('cosmetics'),
              ),
              benchmarks: v.pipe(
                v.object({}),
                v.description(
                  'Object containing information on certain benchmarks like GPM, XPM, KDA, tower damage, etc',
                ),
              ),
              neutral_tokens_log: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      time: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Time in seconds at which the token was dropped'),
                      ),
                      key: v.pipe(v.string(), v.description('Type of token dropped')),
                    }),
                  ),
                ),
                v.description('Object containing information on neutral tokens drops'),
              ),
              neutral_item_history: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      time: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('Time in seconds at which the item was crafted'),
                      ),
                      item_neutral: v.pipe(v.string(), v.description('Neutral item name')),
                      item_neutral_enhancement: v.pipe(
                        v.string(),
                        v.description('Neutral enhancement name'),
                      ),
                    }),
                  ),
                ),
                v.description('Object containing information on neutral item history'),
              ),
            }),
          ),
          v.description('player'),
        ),
      ),
      v.description('Array of information on individual players'),
    ),
    patch: v.pipe(v.pipe(v.number(), v.integer()), v.description('Patch ID, from dotaconstants')),
    region: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Integer corresponding to the region the game was played on'),
    ),
    all_word_counts: v.pipe(
      v.object({}),
      v.description("Word counts of the all chat messages in the player's games"),
    ),
    my_word_counts: v.pipe(
      v.object({}),
      v.description("Word counts of the player's all chat messages"),
    ),
    throw: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Maximum gold advantage of the player's team if they lost the match"),
    ),
    comeback: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Maximum gold disadvantage of the player's team if they won the match"),
    ),
    loss: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Maximum gold disadvantage of the player's team if they lost the match"),
    ),
    win: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Maximum gold advantage of the player's team if they won the match"),
    ),
    replay_url: v.pipe(v.string(), v.description('replay_url')),
    pauses: v.pipe(
      v.array(
        v.partial(
          v.object({
            time: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Time in seconds at which pause started'),
            ),
            duration: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The duration of the pause'),
            ),
          }),
        ),
      ),
      v.description(
        'Array containing information about pauses during the game. Each item contains the time and duration of the pause.',
      ),
    ),
  }),
)

export type MatchResponse = v.InferOutput<typeof MatchResponseSchema>

export const MetadataResponseSchema = v.partial(
  v.object({ banner: v.pipe(v.nullable(v.object({})), v.description('banner')) }),
)

export type MetadataResponse = v.InferOutput<typeof MetadataResponseSchema>

export const ParsedMatchesResponseSchema = v.partial(
  v.object({
    match_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID number of the match assigned by Valve'),
      v.metadata({ examples: [3703866531] }),
    ),
  }),
)

export type ParsedMatchesResponse = v.InferOutput<typeof ParsedMatchesResponseSchema>

export const PlayerCountsResponseSchema = v.partial(
  v.object({
    leaver_status: v.pipe(
      v.object({}),
      v.description(
        "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
      ),
    ),
    game_mode: v.pipe(
      v.object({}),
      v.description(
        'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
      ),
    ),
    lobby_type: v.pipe(
      v.object({}),
      v.description(
        'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
      ),
    ),
    lane_role: v.pipe(v.object({}), v.description('lane_role')),
    region: v.pipe(
      v.object({}),
      v.description('Integer corresponding to the region the game was played on'),
    ),
    patch: v.pipe(v.object({}), v.description('Patch ID, from dotaconstants')),
  }),
)

export type PlayerCountsResponse = v.InferOutput<typeof PlayerCountsResponseSchema>

export const PlayerHeroesResponseSchema = v.pipe(
  v.partial(
    v.object({
      hero_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID value of the hero played'),
      ),
      last_played: v.pipe(v.pipe(v.number(), v.integer()), v.description('last_played')),
      games: v.pipe(v.pipe(v.number(), v.integer()), v.description('games')),
      win: v.pipe(v.pipe(v.number(), v.integer()), v.description('win')),
      with_games: v.pipe(v.pipe(v.number(), v.integer()), v.description('with_games')),
      with_win: v.pipe(v.pipe(v.number(), v.integer()), v.description('with_win')),
      against_games: v.pipe(v.pipe(v.number(), v.integer()), v.description('against_games')),
      against_win: v.pipe(v.pipe(v.number(), v.integer()), v.description('against_win')),
    }),
  ),
  v.description('hero'),
)

export type PlayerHeroesResponse = v.InferOutput<typeof PlayerHeroesResponseSchema>

export const PlayerMatchesResponseSchema = v.pipe(
  v.partial(
    v.object({
      match_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID number of the match assigned by Valve'),
        v.metadata({ examples: [3703866531] }),
      ),
      player_slot: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Which slot the player is in. 0-127 are Radiant, 128-255 are Dire'),
      ),
      radiant_win: v.pipe(
        v.nullable(v.boolean()),
        v.description('Boolean indicating whether Radiant won the match'),
      ),
      duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Duration of the game in seconds'),
      ),
      game_mode: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
        ),
      ),
      lobby_type: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
        ),
      ),
      hero_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID value of the hero played'),
      ),
      start_time: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The Unix timestamp at which the game started'),
      ),
      version: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('version')),
      kills: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total kills the player had at the end of the game'),
      ),
      deaths: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total deaths the player had at the end of the game'),
      ),
      assists: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total assists the player had at the end of the game'),
      ),
      skill: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Skill bracket assigned by Valve (Normal, High, Very High)'),
      ),
      average_rank: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Average rank of players with public match data'),
      ),
      leaver_status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
        ),
      ),
      party_size: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description("Size of the player's party"),
      ),
      hero_variant: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
        ),
      ),
    }),
  ),
  v.description('Object containing information on the match'),
)

export type PlayerMatchesResponse = v.InferOutput<typeof PlayerMatchesResponseSchema>

export const PlayerObjectResponseSchema = v.partial(
  v.object({
    account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The player account ID')),
    steamid: v.pipe(v.string(), v.description("Player's steam identifier")),
    avatar: v.pipe(v.string(), v.description('Steam picture URL (small picture)')),
    avatarmedium: v.pipe(v.string(), v.description('Steam picture URL (medium picture)')),
    avatarfull: v.pipe(v.string(), v.description('Steam picture URL (full picture)')),
    profileurl: v.pipe(v.string(), v.description('Steam profile URL')),
    personaname: v.pipe(
      v.nullable(v.string()),
      v.description("Player's Steam name"),
      v.metadata({ examples: ['420 booty wizard'] }),
    ),
    last_login: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time of last login to OpenDota'),
    ),
    full_history_time: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description("Date and time of last request to refresh player's match history"),
    ),
    cheese: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Amount of dollars the player has donated to OpenDota'),
    ),
    fh_unavailable: v.pipe(
      v.boolean(),
      v.description("Whether the refresh of player' match history failed"),
    ),
    loccountrycode: v.pipe(v.string(), v.description("Player's country identifier, e.g. US")),
    name: v.pipe(v.string(), v.description("Verified player name, e.g. 'Miracle-'")),
    country_code: v.pipe(v.string(), v.description("Player's country code")),
    fantasy_role: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description("Player's ingame role (core: 1 or support: 2)"),
    ),
    team_id: v.pipe(v.pipe(v.number(), v.integer()), v.description("Player's team identifier")),
    team_name: v.pipe(
      v.nullable(v.string()),
      v.description('Team name'),
      v.metadata({ examples: ['Newbee'] }),
    ),
    team_tag: v.pipe(v.string(), v.description("Player's team shorthand tag, e.g. 'EG'")),
    is_locked: v.pipe(v.boolean(), v.description('Whether the roster lock is active')),
    is_pro: v.pipe(v.boolean(), v.description('Whether the player is professional or not')),
    locked_until: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('When the roster lock will end'),
    ),
    computed_mmr: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Rating estimate based on ranked matches'),
    ),
  }),
)

export type PlayerObjectResponse = v.InferOutput<typeof PlayerObjectResponseSchema>

export const HeroPlayersResponseSchema = v.partial(
  v.object({
    account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The player account ID')),
    name: v.pipe(v.nullable(v.string()), v.description("Verified player name, e.g. 'Miracle-'")),
    team_id: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description("Player's team identifier"),
    ),
    team_name: v.pipe(
      v.nullable(v.string()),
      v.description('Team name'),
      v.metadata({ examples: ['Newbee'] }),
    ),
    team_tag: v.pipe(
      v.nullable(v.string()),
      v.description("Player's team shorthand tag, e.g. 'EG'"),
    ),
    games_played: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of games played')),
    wins: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of games won')),
  }),
)

export type HeroPlayersResponse = v.InferOutput<typeof HeroPlayersResponseSchema>

export const PlayerPeersResponseSchema = v.partial(
  v.object({
    account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The player account ID')),
    last_played: v.pipe(v.pipe(v.number(), v.integer()), v.description('last_played')),
    win: v.pipe(v.pipe(v.number(), v.integer()), v.description('win')),
    games: v.pipe(v.pipe(v.number(), v.integer()), v.description('games')),
    with_win: v.pipe(v.pipe(v.number(), v.integer()), v.description('with_win')),
    with_games: v.pipe(v.pipe(v.number(), v.integer()), v.description('with_games')),
    against_win: v.pipe(v.pipe(v.number(), v.integer()), v.description('against_win')),
    against_games: v.pipe(v.pipe(v.number(), v.integer()), v.description('against_games')),
    with_gpm_sum: v.pipe(v.pipe(v.number(), v.integer()), v.description('with_gpm_sum')),
    with_xpm_sum: v.pipe(v.pipe(v.number(), v.integer()), v.description('with_xpm_sum')),
    personaname: v.pipe(
      v.nullable(v.string()),
      v.description("Player's Steam name"),
      v.metadata({ examples: ['420 booty wizard'] }),
    ),
    name: v.pipe(v.nullable(v.string()), v.description('name')),
    is_contributor: v.pipe(v.boolean(), v.description('is_contributor')),
    is_subscriber: v.pipe(v.boolean(), v.description('is_subscriber')),
    last_login: v.pipe(v.nullable(v.string()), v.description('last_login')),
    avatar: v.pipe(v.nullable(v.string()), v.description('avatar')),
    avatarfull: v.pipe(v.nullable(v.string()), v.description('avatarfull')),
  }),
)

export type PlayerPeersResponse = v.InferOutput<typeof PlayerPeersResponseSchema>

export const PlayerProsResponseSchema = v.partial(
  v.object({
    account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The player account ID')),
    name: v.pipe(v.nullable(v.string()), v.description('name')),
    country_code: v.pipe(v.string(), v.description('country_code')),
    fantasy_role: v.pipe(v.pipe(v.number(), v.integer()), v.description('fantasy_role')),
    team_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('team_id')),
    team_name: v.pipe(
      v.nullable(v.string()),
      v.description('Team name'),
      v.metadata({ examples: ['Newbee'] }),
    ),
    team_tag: v.pipe(v.nullable(v.string()), v.description('team_tag')),
    is_locked: v.pipe(v.boolean(), v.description('is_locked')),
    is_pro: v.pipe(v.boolean(), v.description('is_pro')),
    locked_until: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('locked_until'),
    ),
    steamid: v.pipe(v.nullable(v.string()), v.description('steamid')),
    avatar: v.pipe(v.nullable(v.string()), v.description('avatar')),
    avatarmedium: v.pipe(v.nullable(v.string()), v.description('avatarmedium')),
    avatarfull: v.pipe(v.nullable(v.string()), v.description('avatarfull')),
    profileurl: v.pipe(v.nullable(v.string()), v.description('profileurl')),
    last_login: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('last_login'),
    ),
    full_history_time: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('full_history_time'),
    ),
    cheese: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('cheese')),
    fh_unavailable: v.pipe(v.nullable(v.boolean()), v.description('fh_unavailable')),
    loccountrycode: v.pipe(v.nullable(v.string()), v.description('loccountrycode')),
    last_played: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('last_played')),
    win: v.pipe(v.pipe(v.number(), v.integer()), v.description('win')),
    games: v.pipe(v.pipe(v.number(), v.integer()), v.description('games')),
    with_win: v.pipe(v.pipe(v.number(), v.integer()), v.description('with_win')),
    with_games: v.pipe(v.pipe(v.number(), v.integer()), v.description('with_games')),
    against_win: v.pipe(v.pipe(v.number(), v.integer()), v.description('against_win')),
    against_games: v.pipe(v.pipe(v.number(), v.integer()), v.description('against_games')),
    with_gpm_sum: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('with_gpm_sum'),
    ),
    with_xpm_sum: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('with_xpm_sum'),
    ),
  }),
)

export type PlayerProsResponse = v.InferOutput<typeof PlayerProsResponseSchema>

export const PlayerRankingsResponseSchema = v.partial(
  v.object({
    hero_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID value of the hero played'),
    ),
    score: v.pipe(v.number(), v.description('Hero score')),
    percent_rank: v.pipe(v.number(), v.description('percent_rank')),
    card: v.pipe(v.pipe(v.number(), v.integer()), v.description('numeric_rank')),
  }),
)

export type PlayerRankingsResponse = v.InferOutput<typeof PlayerRankingsResponseSchema>

export const PlayerRatingsResponseSchema = v.partial(
  v.object({
    account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The player account ID')),
    match_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID number of the match assigned by Valve'),
      v.metadata({ examples: [3703866531] }),
    ),
    rank_tier: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Rank tier/medal of the player'),
    ),
    time: v.pipe(v.pipe(v.number(), v.integer()), v.description('time')),
  }),
)

export type PlayerRatingsResponse = v.InferOutput<typeof PlayerRatingsResponseSchema>

export const PlayerRecentMatchesResponseSchema = v.pipe(
  v.partial(
    v.object({
      match_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID number of the match assigned by Valve'),
        v.metadata({ examples: [3703866531] }),
      ),
      player_slot: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Which slot the player is in. 0-127 are Radiant, 128-255 are Dire'),
      ),
      radiant_win: v.pipe(
        v.nullable(v.boolean()),
        v.description('Boolean indicating whether Radiant won the match'),
      ),
      duration: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Duration of the game in seconds'),
      ),
      game_mode: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
        ),
      ),
      lobby_type: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
        ),
      ),
      hero_id: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The ID value of the hero played'),
      ),
      start_time: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The Unix timestamp at which the game started'),
      ),
      version: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('version')),
      kills: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total kills the player had at the end of the match'),
      ),
      deaths: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total deaths the player had at the end of the match'),
      ),
      assists: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total assists the player had at the end of the match'),
      ),
      skill: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description(
          'Skill bracket assigned by Valve (Normal, High, Very High). If the skill is unknown, will return null.',
        ),
      ),
      average_rank: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Average rank of players with public match data'),
      ),
      xp_per_min: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Experience Per Minute obtained by the player'),
      ),
      gold_per_min: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Average gold per minute of the player'),
      ),
      hero_damage: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total hero damage to enemy heroes'),
      ),
      hero_healing: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total healing of ally heroes'),
      ),
      last_hits: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total last hits the player had at the end of the match'),
      ),
      lane: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Integer corresponding to which lane the player laned in for the match'),
      ),
      lane_role: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('lane_role')),
      is_roaming: v.pipe(
        v.nullable(v.boolean()),
        v.description('Boolean describing whether or not the player roamed'),
      ),
      cluster: v.pipe(v.pipe(v.number(), v.integer()), v.description('cluster')),
      leaver_status: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
        ),
      ),
      party_size: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Size of the players party. If not in a party, will return 1.'),
      ),
      hero_variant: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
        ),
      ),
    }),
  ),
  v.description('match'),
)

export type PlayerRecentMatchesResponse = v.InferOutput<typeof PlayerRecentMatchesResponseSchema>

export const PlayersResponseSchema = v.partial(
  v.object({
    rank_tier: v.pipe(v.nullable(v.number()), v.description("The player's Dota medal/rank")),
    leaderboard_rank: v.pipe(
      v.nullable(v.number()),
      v.description("The player's rank on the Dota leaderboard (if Immortal)"),
    ),
    computed_mmr: v.pipe(
      v.nullable(v.number()),
      v.description('Rating estimate based on ranked matches'),
    ),
    computed_mmr_turbo: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description('Rating estimate based on turbo matches'),
    ),
    aliases: v.pipe(
      v.array(
        v.partial(
          v.object({
            personaname: v.pipe(v.string(), v.description('The name used by the player')),
            name_since: v.pipe(v.string(), v.description('The date the name was used since')),
          }),
        ),
      ),
      v.description('List of names the player has used on Steam'),
    ),
    profile: v.pipe(
      v.object({
        account_id: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('The player account ID')),
        ),
        personaname: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description("Player's Steam name"),
            v.metadata({ examples: ['420 booty wizard'] }),
          ),
        ),
        name: v.optional(v.pipe(v.nullable(v.string()), v.description('name'))),
        plus: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Boolean indicating status of current Dota Plus subscription'),
          ),
        ),
        cheese: v.optional(
          v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('cheese')),
        ),
        steamid: v.optional(v.pipe(v.nullable(v.string()), v.description('steamid'))),
        avatar: v.optional(v.pipe(v.nullable(v.string()), v.description('avatar'))),
        avatarmedium: v.optional(v.pipe(v.nullable(v.string()), v.description('avatarmedium'))),
        avatarfull: v.optional(v.pipe(v.nullable(v.string()), v.description('avatarfull'))),
        profileurl: v.optional(v.pipe(v.nullable(v.string()), v.description('profileurl'))),
        last_login: v.optional(v.pipe(v.nullable(v.string()), v.description('last_login'))),
        loccountrycode: v.optional(v.pipe(v.nullable(v.string()), v.description('loccountrycode'))),
        is_contributor: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Boolean indicating if the user contributed to the development of OpenDota',
          ),
        ),
        is_subscriber: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Boolean indicating if the user subscribed to OpenDota'),
        ),
      }),
      v.description('profile'),
    ),
  }),
)

export type PlayersResponse = v.InferOutput<typeof PlayersResponseSchema>

export const PlayerTotalsResponseSchema = v.partial(
  v.object({
    field: v.pipe(v.string(), v.description('field')),
    n: v.pipe(v.pipe(v.number(), v.integer()), v.description('number')),
    sum: v.pipe(v.number(), v.description('sum')),
  }),
)

export type PlayerTotalsResponse = v.InferOutput<typeof PlayerTotalsResponseSchema>

export const PlayerWardMapResponseSchema = v.partial(
  v.object({
    obs: v.pipe(v.object({}), v.description('obs')),
    sen: v.pipe(v.object({}), v.description('sen')),
  }),
)

export type PlayerWardMapResponse = v.InferOutput<typeof PlayerWardMapResponseSchema>

export const PlayerWinLossResponseSchema = v.partial(
  v.object({
    win: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of wins')),
    lose: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of loses')),
  }),
)

export type PlayerWinLossResponse = v.InferOutput<typeof PlayerWinLossResponseSchema>

export const PlayerWordCloudResponseSchema = v.partial(
  v.object({
    my_word_counts: v.pipe(v.object({}), v.description('my_word_counts')),
    all_word_counts: v.pipe(v.object({}), v.description('all_word_counts')),
  }),
)

export type PlayerWordCloudResponse = v.InferOutput<typeof PlayerWordCloudResponseSchema>

export const PublicMatchesResponseSchema = v.partial(
  v.object({
    match_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID number of the match assigned by Valve'),
      v.metadata({ examples: [3703866531] }),
    ),
    match_seq_num: v.pipe(v.pipe(v.number(), v.integer()), v.description('match_seq_num')),
    radiant_win: v.pipe(
      v.nullable(v.boolean()),
      v.description('Boolean indicating whether Radiant won the match'),
    ),
    start_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Unix timestamp at which the game started'),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Duration of the game in seconds'),
    ),
    lobby_type: v.pipe(v.number(), v.integer()),
    game_mode: v.pipe(v.number(), v.integer()),
    avg_rank_tier: v.pipe(v.number(), v.integer()),
    num_rank_tier: v.pipe(v.number(), v.integer()),
    cluster: v.pipe(v.number(), v.integer()),
    radiant_team: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('radiant_team')),
    dire_team: v.pipe(v.array(v.pipe(v.number(), v.integer())), v.description('dire_team')),
  }),
)

export type PublicMatchesResponse = v.InferOutput<typeof PublicMatchesResponseSchema>

export const RankingsResponseSchema = v.partial(
  v.object({
    hero_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID value of the hero played'),
    ),
    rankings: v.pipe(
      v.array(
        v.partial(
          v.object({
            account_id: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The player account ID'),
            ),
            score: v.pipe(v.number(), v.description('Score')),
            steamid: v.pipe(v.nullable(v.string()), v.description('steamid')),
            avatar: v.pipe(v.nullable(v.string()), v.description('avatar')),
            avatarmedium: v.pipe(v.nullable(v.string()), v.description('avatarmedium')),
            avatarfull: v.pipe(v.nullable(v.string()), v.description('avatarfull')),
            profileurl: v.pipe(v.nullable(v.string()), v.description('profileurl')),
            personaname: v.pipe(
              v.nullable(v.string()),
              v.description("Player's Steam name"),
              v.metadata({ examples: ['420 booty wizard'] }),
            ),
            last_login: v.pipe(
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              v.description('last_login'),
            ),
            full_history_time: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('full_history_time'),
            ),
            cheese: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('cheese')),
            fh_unavailable: v.pipe(v.nullable(v.boolean()), v.description('fh_unavailable')),
            loccountrycode: v.pipe(v.nullable(v.string()), v.description('loccountrycode')),
            rank_tier: v.pipe(
              v.nullable(v.pipe(v.number(), v.integer())),
              v.description('rank_tier'),
            ),
          }),
        ),
      ),
      v.description('rankings'),
    ),
  }),
)

export type RankingsResponse = v.InferOutput<typeof RankingsResponseSchema>

export const RecordsResponseSchema = v.partial(
  v.object({
    match_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID number of the match assigned by Valve'),
      v.metadata({ examples: [3703866531] }),
    ),
    start_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Unix timestamp at which the game started'),
    ),
    hero_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID value of the hero played'),
    ),
    score: v.pipe(v.pipe(v.number(), v.integer()), v.description('Record score')),
  }),
)

export type RecordsResponse = v.InferOutput<typeof RecordsResponseSchema>

export const ScenarioItemTimingsResponseSchema = v.partial(
  v.object({
    hero_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID value of the hero played'),
    ),
    item: v.pipe(v.string(), v.description('Purchased item')),
    time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Ingame time in seconds before the item was purchased'),
    ),
    games: v.pipe(
      v.string(),
      v.description('The number of games where the hero bought this item before this time'),
    ),
    wins: v.pipe(
      v.string(),
      v.description('The number of games won where the hero bought this item before this time'),
    ),
  }),
)

export type ScenarioItemTimingsResponse = v.InferOutput<typeof ScenarioItemTimingsResponseSchema>

export const ScenarioLaneRolesResponseSchema = v.partial(
  v.object({
    hero_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID value of the hero played'),
    ),
    lane_role: v.pipe(v.pipe(v.number(), v.integer()), v.description("The hero's lane role")),
    time: v.pipe(v.pipe(v.number(), v.integer()), v.description('Maximum game length in seconds')),
    games: v.pipe(
      v.string(),
      v.description('The number of games where the hero played in this lane role'),
    ),
    wins: v.pipe(
      v.string(),
      v.description('The number of games won where the hero played in this lane role'),
    ),
  }),
)

export type ScenarioLaneRolesResponse = v.InferOutput<typeof ScenarioLaneRolesResponseSchema>

export const ScenarioMiscResponseSchema = v.partial(
  v.object({
    scenario: v.pipe(v.string(), v.description("The scenario's name or description")),
    is_radiant: v.pipe(
      v.boolean(),
      v.description('Boolean indicating whether Radiant executed this scenario'),
    ),
    region: v.pipe(v.pipe(v.number(), v.integer()), v.description('Region the game was played in')),
    games: v.pipe(v.string(), v.description('The number of games where this scenario occurred')),
    wins: v.pipe(v.string(), v.description('The number of games won where this scenario occured')),
  }),
)

export type ScenarioMiscResponse = v.InferOutput<typeof ScenarioMiscResponseSchema>

export const SchemaResponseSchema = v.partial(
  v.object({
    table_name: v.pipe(v.string(), v.description('table_name')),
    column_name: v.pipe(v.string(), v.description('column_name')),
    data_type: v.pipe(v.string(), v.description('data_type')),
  }),
)

export type SchemaResponse = v.InferOutput<typeof SchemaResponseSchema>

export const SearchResponseSchema = v.partial(
  v.object({
    account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The player account ID')),
    avatarfull: v.pipe(v.nullable(v.string()), v.description('avatarfull')),
    personaname: v.pipe(
      v.nullable(v.string()),
      v.description("Player's Steam name"),
      v.metadata({ examples: ['420 booty wizard'] }),
    ),
    last_match_time: v.pipe(
      v.string(),
      v.description('last_match_time. May not be present or null.'),
    ),
    similarity: v.pipe(v.number(), v.description('similarity')),
  }),
)

export type SearchResponse = v.InferOutput<typeof SearchResponseSchema>

export const TeamHeroesResponseSchema = v.partial(
  v.object({
    hero_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID value of the hero played'),
    ),
    name: v.pipe(v.string(), v.description('Hero name'), v.metadata({ examples: ['Anti-Mage'] })),
    games_played: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of games played')),
    wins: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of wins')),
  }),
)

export type TeamHeroesResponse = v.InferOutput<typeof TeamHeroesResponseSchema>

export const TeamMatchObjectResponseSchema = v.partial(
  v.object({
    match_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The ID number of the match assigned by Valve'),
      v.metadata({ examples: [3703866531] }),
    ),
    radiant: v.pipe(v.boolean(), v.description('Whether the team/player/hero was on Radiant')),
    radiant_win: v.pipe(
      v.nullable(v.boolean()),
      v.description('Boolean indicating whether Radiant won the match'),
    ),
    radiant_score: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of kills the Radiant team had when the match ended'),
    ),
    dire_score: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of kills the Dire team had when the match ended'),
    ),
    duration: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Duration of the game in seconds'),
    ),
    start_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Unix timestamp at which the game started'),
    ),
    leagueid: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Identifier for the league the match took place in'),
    ),
    league_name: v.pipe(v.string(), v.description('Name of league the match took place in')),
    cluster: v.pipe(v.pipe(v.number(), v.integer()), v.description('cluster')),
    opposing_team_id: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Opposing team identifier'),
    ),
    opposing_team_name: v.pipe(
      v.nullable(v.string()),
      v.description("Opposing team name, e.g. 'Evil Geniuses'"),
    ),
    opposing_team_logo: v.pipe(v.string(), v.description('Opposing team logo url')),
  }),
)

export type TeamMatchObjectResponse = v.InferOutput<typeof TeamMatchObjectResponseSchema>

export const TeamObjectResponseSchema = v.partial(
  v.object({
    team_id: v.pipe(v.pipe(v.number(), v.integer()), v.description("Team's identifier")),
    rating: v.pipe(v.number(), v.description('The Elo rating of the team')),
    wins: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of games won by this team'),
    ),
    losses: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of losses by this team'),
    ),
    last_match_time: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The Unix timestamp of the last match played by this team'),
    ),
    name: v.pipe(
      v.nullable(v.string()),
      v.description('Team name'),
      v.metadata({ examples: ['Newbee'] }),
    ),
    tag: v.pipe(v.string(), v.description('The team tag/abbreviation')),
  }),
)

export type TeamObjectResponse = v.InferOutput<typeof TeamObjectResponseSchema>

export const TeamPlayersResponseSchema = v.partial(
  v.object({
    account_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The player account ID')),
    name: v.pipe(v.nullable(v.string()), v.description('name')),
    games_played: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of games played')),
    wins: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of wins')),
    is_current_team_member: v.pipe(
      v.boolean(),
      v.description('If this player is on the current roster'),
    ),
  }),
)

export type TeamPlayersResponse = v.InferOutput<typeof TeamPlayersResponseSchema>

export const HeroIdPathParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const LeagueIdPathParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const MatchIdParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const LessThanMatchIdParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const MinRankParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const MaxRankParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const AccountIdParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const FieldParamParamsSchema = v.string()
export const ProjectParamParamsSchema = v.string()
export const LimitParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const OffsetParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const WinParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const PatchParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const GameModeParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const LobbyTypeParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const RegionParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const DateParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const LaneRoleParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const HeroIdParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const IsRadiantParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const IncludedAccountIdParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const ExcludedAccountIdParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const WithHeroIdParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const AgainstHeroIdParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const SignificantParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const HavingParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const SortParamParamsSchema = v.string()
export const ScenarioParamParamsSchema = v.string()
export const TeamIdPathParamParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  name: 'api_key',
  description:
    'Use an API key to remove monthly call limits and to receive higher rate limits. [Learn more and get your API key](https://www.opendota.com/api-keys).\n        Usage example: https://api.opendota.com/api/matches/271145478?api_key=YOUR-API-KEY\n        \n        API key can also be sent using the authorization header "Authorization: Bearer YOUR-API-KEY"\n        ',
  in: 'query',
}

export const getMatchesMatchIdHandler = defineHandler({
  param: v.object({
    match_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getPlayersAccountIdHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getPlayersAccountIdWlHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      win: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      patch: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      game_mode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lobby_type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      region: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      date: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lane_role: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_radiant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      included_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      excluded_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      with_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      against_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      significant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      having: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
    }),
  ),
})

export const getPlayersAccountIdRecentMatchesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getPlayersAccountIdMatchesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      win: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      patch: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      game_mode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lobby_type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      region: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      date: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lane_role: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_radiant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      included_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      excluded_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      with_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      against_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      significant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      having: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
      project: v.string(),
    }),
  ),
})

export const getPlayersAccountIdHeroesHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      win: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      patch: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      game_mode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lobby_type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      region: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      date: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lane_role: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_radiant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      included_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      excluded_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      with_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      against_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      significant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      having: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
    }),
  ),
})

export const getPlayersAccountIdPeersHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      win: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      patch: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      game_mode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lobby_type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      region: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      date: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lane_role: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_radiant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      included_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      excluded_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      with_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      against_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      significant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      having: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
    }),
  ),
})

export const getPlayersAccountIdProsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      win: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      patch: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      game_mode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lobby_type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      region: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      date: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lane_role: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_radiant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      included_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      excluded_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      with_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      against_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      significant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      having: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
    }),
  ),
})

export const getPlayersAccountIdTotalsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      win: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      patch: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      game_mode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lobby_type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      region: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      date: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lane_role: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_radiant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      included_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      excluded_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      with_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      against_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      significant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      having: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
    }),
  ),
})

export const getPlayersAccountIdCountsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      win: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      patch: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      game_mode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lobby_type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      region: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      date: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lane_role: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_radiant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      included_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      excluded_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      with_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      against_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      significant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      having: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
    }),
  ),
})

export const getPlayersAccountIdHistogramsFieldHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    field: v.string(),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      win: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      patch: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      game_mode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lobby_type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      region: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      date: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lane_role: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_radiant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      included_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      excluded_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      with_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      against_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      significant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      having: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
    }),
  ),
})

export const getPlayersAccountIdWardmapHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      win: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      patch: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      game_mode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lobby_type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      region: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      date: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lane_role: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_radiant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      included_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      excluded_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      with_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      against_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      significant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      having: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
    }),
  ),
})

export const getPlayersAccountIdWordcloudHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      win: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      patch: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      game_mode: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lobby_type: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      region: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      date: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      lane_role: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      is_radiant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      included_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      excluded_account_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      with_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      against_hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      significant: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      having: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.string(),
    }),
  ),
})

export const getPlayersAccountIdRatingsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getPlayersAccountIdRankingsHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const postPlayersAccountIdRefreshHandler = defineHandler({
  param: v.object({
    account_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getTopPlayersHandler = defineHandler({
  query: v.partial(
    v.object({
      turbo: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getProPlayersHandler = defineHandler({})

export const getProMatchesHandler = defineHandler({
  query: v.partial(
    v.object({
      less_than_match_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getPublicMatchesHandler = defineHandler({
  query: v.partial(
    v.object({
      less_than_match_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      min_rank: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      max_rank: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getParsedMatchesHandler = defineHandler({
  query: v.partial(
    v.object({
      less_than_match_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getExplorerHandler = defineHandler({ query: v.partial(v.object({ sql: v.string() })) })

export const getMetadataHandler = defineHandler({})

export const getDistributionsHandler = defineHandler({})

export const getSearchHandler = defineHandler({ query: v.object({ q: v.string() }) })

export const getRankingsHandler = defineHandler({ query: v.object({ hero_id: v.string() }) })

export const getBenchmarksHandler = defineHandler({
  query: v.object({
    hero_id: v.string(),
    bracket: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    role: v.optional(v.picklist(['core', 'support'])),
  }),
})

export const getHealthHandler = defineHandler({})

export const getRequestJobIdHandler = defineHandler({ param: v.object({ jobId: v.string() }) })

export const postRequestMatchIdHandler = defineHandler({
  param: v.object({
    match_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getFindMatchesHandler = defineHandler({
  query: v.partial(
    v.object({
      teamA: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'integer' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      teamB: v.pipe(
        v.unknown(),
        v.metadata({ type: 'array', items: { type: 'integer' } }),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
    }),
  ),
})

export const getHeroesHandler = defineHandler({})

export const getHeroesHeroIdMatchesHandler = defineHandler({
  param: v.object({
    hero_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getHeroesHeroIdMatchupsHandler = defineHandler({
  param: v.object({
    hero_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getHeroesHeroIdDurationsHandler = defineHandler({
  param: v.object({
    hero_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getHeroesHeroIdPlayersHandler = defineHandler({
  param: v.object({
    hero_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getHeroesHeroIdItemPopularityHandler = defineHandler({
  param: v.object({
    hero_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getHeroStatsHandler = defineHandler({})

export const getLeaguesHandler = defineHandler({})

export const getLeaguesLeagueIdHandler = defineHandler({
  param: v.object({
    league_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getLeaguesLeagueIdMatchesHandler = defineHandler({
  param: v.object({
    league_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getLeaguesLeagueIdMatchIdsHandler = defineHandler({
  param: v.object({
    league_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getLeaguesLeagueIdTeamsHandler = defineHandler({
  param: v.object({
    league_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getTeamsHandler = defineHandler({
  query: v.partial(
    v.object({
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getTeamsTeamIdHandler = defineHandler({
  param: v.object({
    team_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getTeamsTeamIdMatchesHandler = defineHandler({
  param: v.object({
    team_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getTeamsTeamIdPlayersHandler = defineHandler({
  param: v.object({
    team_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getTeamsTeamIdHeroesHandler = defineHandler({
  param: v.object({
    team_id: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
})

export const getRecordsFieldHandler = defineHandler({ param: v.object({ field: v.string() }) })

export const getLiveHandler = defineHandler({})

export const getScenariosItemTimingsHandler = defineHandler({
  query: v.partial(
    v.object({
      item: v.string(),
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getScenariosLaneRolesHandler = defineHandler({
  query: v.partial(
    v.object({
      lane_role: v.string(),
      hero_id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
})

export const getScenariosMiscHandler = defineHandler({
  query: v.partial(v.object({ scenario: v.string() })),
})

export const getSchemaHandler = defineHandler({})

export const getConstantsResourceHandler = defineHandler({
  param: v.object({ resource: v.string() }),
})
