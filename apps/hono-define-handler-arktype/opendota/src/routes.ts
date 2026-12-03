import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BenchmarksResponseSchema = type({
  'hero_id?': type('number.integer').describe('The ID value of the hero played'),
  'result?': type({
    'gold_per_min?': type(
      type({
        'percentile?': type('number').describe('percentile'),
        'value?': type('number').describe('value'),
      }),
    ).array(),
    'xp_per_min?': type(
      type({
        'percentile?': type('number').describe('percentile'),
        'value?': type('number').describe('value'),
      }),
    ).array(),
    'kills_per_min?': type(
      type({
        'percentile?': type('number').describe('percentile'),
        'value?': type('number').describe('value'),
      }),
    ).array(),
    'deaths_per_min?': type(
      type({
        'percentile?': type('number').describe('percentile'),
        'value?': type('number').describe('value'),
      }),
    ).array(),
    'assists_per_min?': type(
      type({
        'percentile?': type('number').describe('percentile'),
        'value?': type('number').describe('value'),
      }),
    ).array(),
    'last_hits_per_min?': type(
      type({
        'percentile?': type('number').describe('percentile'),
        'value?': type('number').describe('value'),
      }),
    ).array(),
    'denies_per_min?': type(
      type({
        'percentile?': type('number').describe('percentile'),
        'value?': type('number').describe('value'),
      }),
    ).array(),
    'hero_damage_per_min?': type(
      type({
        'percentile?': type('number').describe('percentile'),
        'value?': type('number').describe('value'),
      }),
    ).array(),
    'hero_healing_per_min?': type(
      type({
        'percentile?': type('number').describe('percentile'),
        'value?': type('number').describe('value'),
      }),
    ).array(),
    'tower_damage?': type(
      type({
        'percentile?': type('number').describe('percentile'),
        'value?': type('number.integer').describe('value'),
      }),
    ).array(),
  }).describe('result'),
})

export type BenchmarksResponse = typeof BenchmarksResponseSchema.infer

export const DistributionsResponseSchema = type({
  'ranks?': type({
    'rows?': type(
      type({
        'bin?': type('number.integer').describe('bin'),
        'bin_name?': type('number.integer').describe('bin_name'),
        'count?': type('number.integer').describe('count'),
        'cumulative_sum?': type('number.integer').describe('cumulative_sum'),
      }),
    )
      .array()
      .describe('rows'),
    'sum?': type({ 'count?': type('number.integer').describe('count') }).describe('sum'),
  }).describe('ranks'),
})

export type DistributionsResponse = typeof DistributionsResponseSchema.infer

export const HeroDurationsResponseSchema = type({
  'duration_bin?': type('string').describe('Lower bound of number of seconds the match lasted'),
  'games_played?': type('number.integer').describe('Number of games played'),
  'wins?': type('number.integer').describe('Number of wins'),
})

export type HeroDurationsResponse = typeof HeroDurationsResponseSchema.infer

export const HeroItemPopularityResponseSchema = type({
  'start_game_items?': type({
    'item?': type('number.integer').describe('Number of item bought'),
  }).describe('Items bought before game started'),
  'early_game_items?': type({
    'item?': type('number.integer').describe('Number of item bought'),
  }).describe('Items bought in the first 10 min of the game, with cost at least 700'),
  'mid_game_items?': type({
    'item?': type('number.integer').describe('Number of item bought'),
  }).describe('Items bought between 10 and 25 min of the game, with cost at least 2000'),
  'late_game_items?': type({
    'item?': type('number.integer').describe('Number of item bought'),
  }).describe('Items bought at least 25 min after game started, with cost at least 4000'),
})

export type HeroItemPopularityResponse = typeof HeroItemPopularityResponseSchema.infer

export const HeroMatchupsResponseSchema = type({
  'hero_id?': type('number.integer').describe('The ID value of the hero played'),
  'games_played?': type('number.integer').describe('Number of games played'),
  'wins?': type('number.integer').describe('Number of games won'),
  'advantage?': type('number.integer').describe(
    'Lower bound of the Wilson score interval for the win rate, as a percentage. What the hero matchups page sorts by',
  ),
})

export type HeroMatchupsResponse = typeof HeroMatchupsResponseSchema.infer

export const HeroObjectResponseSchema = type({
  id: type('number.integer').describe('The ID value of the hero played'),
  'name?': type('string').describe('Dota hero command name'),
  'localized_name?': type('string').describe('Hero name'),
  'primary_attr?': type('string').describe("Hero primary shorthand attribute name, e.g. 'agi'"),
  'attack_type?': type('string').describe("Hero attack type, either 'Melee' or 'Ranged'"),
  'roles?': type(type('string').describe("A hero's role in the game")).array(),
})

export type HeroObjectResponse = typeof HeroObjectResponseSchema.infer

export const HeroStatsResponseSchema = type({
  'id?': type('number.integer').describe('The ID value of the hero played'),
  'name?': type('string').describe('Dota hero command name'),
  'localized_name?': type('string').describe('Hero name'),
  'primary_attr?': type('string').describe('primary_attr'),
  'attack_type?': type('string').describe('attack_type'),
  'roles?': type('string[]').describe('roles'),
  'img?': type('string').describe('img'),
  'icon?': type('string').describe('icon'),
  'base_health?': type('number.integer').describe('base_health'),
  'base_health_regen?': type('number').describe('base_health_regen'),
  'base_mana?': type('number.integer').describe('base_mana'),
  'base_mana_regen?': type('number.integer').describe('base_mana_regen'),
  'base_armor?': type('number.integer').describe('base_armor'),
  'base_mr?': type('number.integer').describe('base_mr'),
  'base_attack_min?': type('number.integer').describe('base_attack_min'),
  'base_attack_max?': type('number.integer').describe('base_attack_max'),
  'base_str?': type('number.integer').describe('base_str'),
  'base_agi?': type('number.integer').describe('base_agi'),
  'base_int?': type('number.integer').describe('base_int'),
  'str_gain?': type('number').describe('str_gain'),
  'agi_gain?': type('number').describe('agi_gain'),
  'int_gain?': type('number').describe('int_gain'),
  'attack_range?': type('number.integer').describe('attack_range'),
  'projectile_speed?': type('number.integer').describe('projectile_speed'),
  'attack_rate?': type('number').describe('attack_rate'),
  'base_attack_time?': type('number.integer').describe('base_attack_time'),
  'attack_point?': type('number').describe('attack_point'),
  'move_speed?': type('number.integer').describe('move_speed'),
  'turn_rate?': type('number').describe('turn_rate'),
  'cm_enabled?': type('boolean').describe('cm_enabled'),
  'legs?': type('number.integer').describe('legs'),
  'day_vision?': type('number.integer').describe('day_vision'),
  'night_vision?': type('number.integer').describe('night_vision'),
  'hero_id?': type('number.integer').describe('The ID value of the hero played'),
  'turbo_picks?': type('number.integer').describe('Picks in Turbo mode this month'),
  'turbo_wins?': type('number.integer').describe('Wins in Turbo mode this month'),
  'pro_ban?': type('number.integer').describe('pro_ban'),
  'pro_win?': type('number.integer').describe('pro_win'),
  'pro_pick?': type('number.integer').describe('pro_pick'),
  '1_pick?': type('number.integer').describe('Herald picks'),
  '1_win?': type('number.integer').describe('Herald wins'),
  '2_pick?': type('number.integer').describe('Guardian picks'),
  '2_win?': type('number.integer').describe('Guardian wins'),
  '3_pick?': type('number.integer').describe('Crusader picks'),
  '3_win?': type('number.integer').describe('Crusader wins'),
  '4_pick?': type('number.integer').describe('Archon picks'),
  '4_win?': type('number.integer').describe('Archon wins'),
  '5_pick?': type('number.integer').describe('Legend picks'),
  '5_win?': type('number.integer').describe('Legend wins'),
  '6_pick?': type('number.integer').describe('Ancient picks'),
  '6_win?': type('number.integer').describe('Ancient wins'),
  '7_pick?': type('number.integer').describe('Divine picks'),
  '7_win?': type('number.integer').describe('Divine wins'),
  '8_pick?': type('number.integer').describe('Immortal picks'),
  '8_win?': type('number.integer').describe('Immortal wins'),
})

export type HeroStatsResponse = typeof HeroStatsResponseSchema.infer

export const LeagueObjectResponseSchema = type({
  'leagueid?': type('number.integer').describe('leagueid'),
  'ticket?': type('string').describe('ticket'),
  'banner?': type('string').describe('banner'),
  'tier?': type('string').describe('tier'),
  'name?': type('string').describe('League name'),
})

export type LeagueObjectResponse = typeof LeagueObjectResponseSchema.infer

export const MatchObjectResponseSchema = type({
  'match_id?': type('number.integer').describe('The ID number of the match assigned by Valve'),
  'duration?': type('number.integer').describe('Duration of the game in seconds'),
  'start_time?': type('number.integer').describe('The Unix timestamp at which the game started'),
  'radiant_team_id?': type('number.integer').describe("The Radiant's team_id"),
  'radiant_name?': type('string').describe("The Radiant's team name"),
  'dire_team_id?': type('number.integer').describe("The Dire's team_id"),
  'dire_name?': type('string').describe("The Dire's team name"),
  'leagueid?': type('number.integer').describe('Identifier for the league the match took place in'),
  'league_name?': type('string').describe('Name of league the match took place in'),
  'series_id?': type('number.integer').describe('Identifier for the series of the match'),
  'series_type?': type('number.integer').describe('Type of series the match was'),
  'radiant_score?': type('number.integer').describe(
    'Number of kills the Radiant team had when the match ended',
  ),
  'dire_score?': type('number.integer').describe(
    'Number of kills the Dire team had when the match ended',
  ),
  'radiant_win?': type('boolean | null').describe(
    'Boolean indicating whether Radiant won the match',
  ),
  'radiant?': type('boolean').describe('Whether the team/player/hero was on Radiant'),
})

export type MatchObjectResponse = typeof MatchObjectResponseSchema.infer

export const MatchResponseSchema = type({
  'match_id?': type('number.integer').describe('The ID number of the match assigned by Valve'),
  'barracks_status_dire?': type('number.integer').describe(
    'Bitmask. An integer that represents a binary of which barracks are still standing. 63 would mean all barracks still stand at the end of the game.',
  ),
  'barracks_status_radiant?': type('number.integer').describe(
    'Bitmask. An integer that represents a binary of which barracks are still standing. 63 would mean all barracks still stand at the end of the game.',
  ),
  'chat?': type(
    type({
      'time?': type('number.integer').describe('Time in seconds at which the message was said'),
      'unit?': type('string').describe('Name of the player who sent the message'),
      'key?': type('string').describe('The message the player sent'),
      'slot?': type('number.integer').describe('slot'),
      'player_slot?': type('number.integer | null').describe(
        'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
      ),
    }),
  )
    .array()
    .describe('Array containing information on the chat of the game'),
  'cluster?': type('number.integer').describe('cluster'),
  'cosmetics?': type({ '[string]': 'number.integer' }).describe('cosmetics'),
  'dire_score?': type('number.integer').describe(
    'Number of kills the Dire team had when the match ended',
  ),
  'draft_timings?': type(
    type({
      'order?': type('number.integer').describe('order'),
      'pick?': type('boolean').describe('pick'),
      'active_team?': type('number.integer').describe('active_team'),
      'hero_id?': type('number.integer').describe('The ID value of the hero played'),
      'player_slot?': type('number.integer | null').describe(
        'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
      ),
      'extra_time?': type('number.integer').describe('extra_time'),
      'total_time_taken?': type('number.integer').describe('total_time_taken'),
    }).describe('draft_stage'),
  )
    .array()
    .describe('draft_timings'),
  'duration?': type('number.integer').describe('Duration of the game in seconds'),
  'engine?': type('number.integer').describe('engine'),
  'first_blood_time?': type('number.integer').describe(
    'Time in seconds at which first blood occurred',
  ),
  'game_mode?': type('number.integer').describe(
    'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
  ),
  'human_players?': type('number.integer').describe('Number of human players in the game'),
  'leagueid?': type('number.integer').describe('leagueid'),
  'lobby_type?': type('number.integer').describe(
    'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
  ),
  'match_seq_num?': type('number.integer').describe('match_seq_num'),
  'negative_votes?': type('number.integer').describe(
    'Number of negative votes the replay received in the in-game client',
  ),
  'objectives?': type(type({})).array().describe('objectives'),
  'picks_bans?': type(
    type({
      'is_pick?': type('boolean').describe(
        'Boolean indicating whether the choice is a pick or a ban',
      ),
      'hero_id?': type('number.integer').describe('The ID value of the hero played'),
      'team?': type('number.integer').describe('The team that picked or banned the hero'),
      'order?': type('number.integer').describe('The order of the pick or ban'),
    }),
  )
    .array()
    .describe(
      'Array containing information on the draft. Each item contains a boolean relating to whether the choice is a pick or a ban, the hero ID, the team the picked or banned it, and the order.',
    ),
  'positive_votes?': type('number.integer').describe(
    'Number of positive votes the replay received in the in-game client',
  ),
  'radiant_gold_adv?': type('number[]').describe(
    'Array of the Radiant gold advantage at each minute in the game. A negative number means that Radiant is behind, and thus it is their gold disadvantage. ',
  ),
  'radiant_score?': type('number.integer').describe(
    'Number of kills the Radiant team had when the match ended',
  ),
  'radiant_win?': type('boolean | null').describe(
    'Boolean indicating whether Radiant won the match',
  ),
  'radiant_xp_adv?': type('number[]').describe(
    'Array of the Radiant experience advantage at each minute in the game. A negative number means that Radiant is behind, and thus it is their experience disadvantage. ',
  ),
  'start_time?': type('number.integer').describe('The Unix timestamp at which the game started'),
  'teamfights?': type(type(type({})).array())
    .or('null')
    .describe('teamfights'),
  'tower_status_dire?': type('number.integer').describe(
    'Bitmask. An integer that represents a binary of which Dire towers are still standing.',
  ),
  'tower_status_radiant?': type('number.integer').describe(
    'Bitmask. An integer that represents a binary of which Radiant towers are still standing.',
  ),
  'version?': type('number.integer').describe('Parse version, used internally by OpenDota'),
  'replay_salt?': type('number.integer').describe('replay_salt'),
  'series_id?': type('number.integer').describe('series_id'),
  'series_type?': type('number.integer').describe('series_type'),
  'radiant_team?': type({}).describe('radiant_team'),
  'dire_team?': type({}).describe('dire_team'),
  'league?': type({}).describe('league'),
  'skill?': type('number.integer | null').describe(
    'Skill bracket assigned by Valve (Normal, High, Very High)',
  ),
  'players?': type(
    type({
      'match_id?': type('number.integer').describe('The ID number of the match assigned by Valve'),
      'player_slot?': type('number.integer | null').describe(
        'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
      ),
      'ability_upgrades_arr?': type('number.integer[]').describe(
        'An array describing how abilities were upgraded',
      ),
      'ability_uses?': type({}).describe(
        'Object containing information on how many times the played used their abilities',
      ),
      'ability_targets?': type({}).describe(
        'Object containing information on who the player used their abilities on',
      ),
      'damage_targets?': type({}).describe(
        'Object containing information on how and how much damage the player dealt to other heroes',
      ),
      'account_id?': type('number.integer').describe('The player account ID'),
      'actions?': type({}).describe(
        'Object containing information on how many and what type of actions the player issued to their hero',
      ),
      'additional_units?': type(type(type({})).array())
        .or('null')
        .describe(
          'Object containing information on additional units the player had under their control',
        ),
      'assists?': type('number.integer').describe('Number of assists the player had'),
      'backpack_0?': type('number.integer').describe('Item in backpack slot 0'),
      'backpack_1?': type('number.integer').describe('Item in backpack slot 1'),
      'backpack_2?': type('number.integer').describe('Item in backpack slot 2'),
      'buyback_log?': type(
        type({
          'time?': type('number.integer').describe('Time in seconds the buyback occurred'),
          'slot?': type('number.integer').describe('slot'),
          'player_slot?': type('number.integer | null').describe(
            'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
          ),
        }),
      )
        .array()
        .describe('Array containing information about buybacks'),
      'camps_stacked?': type('number.integer').describe('Number of camps stacked'),
      'camps_stacked_t?': type('number.integer[]').describe(
        'Array containing number of camps stacked at different times of the match',
      ),
      'connection_log?': type(
        type({
          'time?': type('number.integer').describe('Game time in seconds the event ocurred'),
          'event?': type('string').describe('Event that occurred'),
          'player_slot?': type('number.integer | null').describe(
            'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
          ),
        }),
      )
        .array()
        .describe(
          "Array containing information about the player's disconnections and reconnections",
        ),
      'creeps_stacked?': type('number.integer').describe('Number of creeps stacked'),
      'damage?': type({}).describe(
        'Object containing information about damage dealt by the player to different units',
      ),
      'damage_inflictor?': type({}).describe(
        "Object containing information about about the sources of this player's damage to heroes",
      ),
      'damage_inflictor_received?': type({}).describe(
        'Object containing information about the sources of damage received by this player from heroes',
      ),
      'damage_taken?': type({}).describe(
        'Object containing information about from whom the player took damage',
      ),
      'deaths?': type('number.integer').describe('Number of deaths'),
      'denies?': type('number.integer').describe('Number of denies'),
      'dn_t?': type('number.integer[]').describe(
        'Array containing number of denies at different times of the match',
      ),
      'gold?': type('number.integer').describe('Gold at the end of the game'),
      'gold_per_min?': type('number.integer').describe('Gold Per Minute obtained by this player'),
      'gold_reasons?': type({}).describe(
        'Object containing information on how the player gainined gold over the course of the match',
      ),
      'gold_spent?': type('number.integer').describe('How much gold the player spent'),
      'gold_t?': type('number.integer[]').describe(
        'Array containing total gold at different times of the match',
      ),
      'hero_damage?': type('number.integer').describe('Hero Damage Dealt'),
      'hero_damage_t?': type('number.integer[]').describe(
        "Array containing cumulative damage dealt to enemy heroes at each minute of the match, taken from the game's own hero damage counter, the one hero_damage comes from, so the final value matches hero_damage up to the last minute boundary. Empty for replays without that counter",
      ),
      'hero_healing?': type('number.integer').describe('Hero Healing Done'),
      'hero_healing_t?': type('number.integer[]').describe(
        'Array containing cumulative healing done to other heroes at each minute of the match, as computed from the replay combat log. Follows the hero_healing scoreboard definition (self-healing excluded), so the final value matches hero_healing up to the last minute boundary',
      ),
      'tower_damage_t?': type('number.integer[]').describe(
        "Array containing cumulative damage dealt to towers at each minute of the match, taken from the game's own tower damage counter, the one tower_damage comes from, so the final value matches tower_damage up to the last minute boundary. Empty for replays without that counter",
      ),
      'hero_hits?': type({}).describe(
        'Object containing information on how many ticks of damages the hero inflicted with different spells and damage inflictors',
      ),
      'hero_id?': type('number.integer').describe('The ID value of the hero played'),
      'item_0?': type('number.integer').describe("Item in the player's first slot"),
      'item_1?': type('number.integer').describe("Item in the player's second slot"),
      'item_2?': type('number.integer').describe("Item in the player's third slot"),
      'item_3?': type('number.integer').describe("Item in the player's fourth slot"),
      'item_4?': type('number.integer').describe("Item in the player's fifth slot"),
      'item_5?': type('number.integer').describe("Item in the player's sixth slot"),
      'item_uses?': type({}).describe(
        'Object containing information about how many times a player used items',
      ),
      'kill_streaks?': type({}).describe(
        "Object containing information about the player's killstreaks",
      ),
      'killed?': type({}).describe(
        'Object containing information about what units the player killed',
      ),
      'killed_by?': type({}).describe('Object containing information about who killed the player'),
      'kills?': type('number.integer').describe('Number of kills'),
      'kills_log?': type(
        type({
          'time?': type('number.integer').describe('Time in seconds the player killed the hero'),
          'key?': type('string').describe('Hero killed'),
        }),
      )
        .array()
        .describe('Array containing information on which hero the player killed at what time'),
      'assists_log?': type(
        type({
          'time?': type('number.integer').describe(
            'Time in seconds of the death the player was credited for',
          ),
          'key?': type('string').describe(
            "Hero that died. Usually an enemy; the game also credits some assists on a death on the player's own side",
          ),
          'ambiguous?': type('boolean').describe(
            "Present and true when two heroes died on the same tick and the replay doesn't tell which of them the assist was for, so the hero named in key is one of them rather than a certainty. Only seen on old replays that predate the combat log assist list",
          ),
        }),
      )
        .array()
        .describe(
          'Array containing information on which hero the player assisted in killing at what time. Only present for matches parsed after the field was added',
        ),
      'deaths_log?': type(
        type({
          'time?': type('number.integer').describe('Time in seconds the player died'),
          'key?': type('string').describe('Name of the killing unit'),
          'gold_lost?': type('number.integer').describe(
            'Gold the player lost to this death. Sums to the negative gold_reasons bucket 1',
          ),
          'gold_fed?': type('number.integer').describe(
            "Gold the enemy team collected for this kill, split between the killer and the assisters. Sums to the enemy's gold_reasons bucket 12, and is larger than gold_lost because the bounty is not what the victim drops. 0 for deaths that pay no bounty, such as a suicide or a death with no enemy hero in range",
          ),
          'gold_fed_shared?': type('boolean').describe(
            'Present and true when another death on the same side claimed the same payout, so one of the two entries carries all of it and the other carries 0. Their sum is still what that side fed, but neither number stands on its own',
          ),
          'time_dead?': type('number.integer').describe(
            'Seconds spent dead after this death. Absent if the match ended before the respawn',
          ),
        }),
      )
        .array()
        .describe(
          "Array containing information on the player's deaths: when they died, to whom, the gold lost, the gold the enemy collected and the time spent dead. Only present for matches parsed after the field was added",
        ),
      'lane_pos?': type({}).describe('Object containing information on lane position'),
      'last_hits?': type('number.integer').describe('Number of last hits'),
      'leaver_status?': type('number.integer').describe(
        "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
      ),
      'level?': type('number.integer').describe('Level at the end of the game'),
      'lh_t?': type('number.integer[]').describe(
        'Array describing last hits at each minute in the game',
      ),
      'life_state?': type({}).describe('life_state'),
      'max_hero_hit?': type({}).describe(
        'Object with information on the highest damage instance the player inflicted',
      ),
      'multi_kills?': type({}).describe(
        'Object with information on the number of the number of multikills the player had',
      ),
      'obs?': type({}).describe(
        'Object with information on where the player placed observer wards. The location takes the form (outer number, inner number) and are from ~64-192.',
      ),
      'obs_left_log?': type(type({})).array().describe('obs_left_log'),
      'obs_log?': type(type({}))
        .array()
        .describe(
          'Object containing information on when and where the player placed observer wards',
        ),
      'obs_placed?': type('number.integer').describe('Total number of observer wards placed'),
      'party_id?': type('number.integer').describe('party_id'),
      'permanent_buffs?': type(type({}))
        .array()
        .describe(
          'Array describing permanent buffs the player had at the end of the game. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/permanent_buffs.json',
        ),
      'hero_variant?': type('number.integer').describe(
        '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
      ),
      'pings?': type('number.integer').describe('Total number of pings'),
      'purchase?': type({}).describe(
        'Object containing information on the items the player purchased',
      ),
      'purchase_log?': type(
        type({
          'time?': type('number.integer').describe('Time in seconds the item was bought'),
          'key?': type('string').describe('String item ID'),
          'charges?': type('number.integer').describe('Integer amount of charges'),
        }),
      )
        .array()
        .describe('Object containing information on when items were purchased'),
      'rune_pickups?': type('number.integer').describe('Number of runes picked up'),
      'runes?': type({ '[string]': 'number.integer' }).describe(
        'Object with information about which runes the player picked up',
      ),
      'runes_log?': type(
        type({
          'time?': type('number.integer').describe('Time in seconds rune picked up'),
          'key?': type('number.integer').describe('key'),
        }),
      )
        .array()
        .describe('Array with information on when runes were picked up'),
      'sen?': type({}).describe(
        'Object with information on where sentries were placed. The location takes the form (outer number, inner number) and are from ~64-192.',
      ),
      'sen_left_log?': type(type({}))
        .array()
        .describe('Array containing information on when and where the player placed sentries'),
      'sen_log?': type(type({}))
        .array()
        .describe('Array with information on when and where sentries were placed by the player'),
      'sen_placed?': type('number.integer').describe('How many sentries were placed by the player'),
      'stuns?': type('number').describe('Total stun duration of all stuns by the player'),
      'times?': type('number.integer[]').describe(
        'Time in seconds corresponding to the time of entries of other arrays in the match.',
      ),
      'tower_damage?': type('number.integer').describe('Total tower damage done by the player'),
      'xp_per_min?': type('number.integer').describe(
        'Experience Per Minute obtained by the player',
      ),
      'xp_reasons?': type({}).describe(
        "Object containing information on the sources of this player's experience",
      ),
      'xp_t?': type('number.integer[]').describe('Experience at each minute of the game'),
      'personaname?': type('string | null').describe("Player's Steam name"),
      'name?': type('string | null').describe('name'),
      'last_login?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe("Time of player's last login"),
      'radiant_win?': type('boolean | null').describe(
        'Boolean indicating whether Radiant won the match',
      ),
      'start_time?': type('number.integer').describe(
        'The Unix timestamp at which the game started',
      ),
      'duration?': type('number.integer').describe('Duration of the game in seconds'),
      'cluster?': type('number.integer').describe('cluster'),
      'lobby_type?': type('number.integer').describe(
        'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
      ),
      'game_mode?': type('number.integer').describe(
        'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
      ),
      'patch?': type('number.integer').describe('Patch ID, from dotaconstants'),
      'region?': type('number.integer').describe(
        'Integer corresponding to the region the game was played on',
      ),
      'isRadiant?': type('boolean').describe('Boolean for whether or not the player is on Radiant'),
      'win?': type('number.integer').describe(
        'Binary integer representing whether or not the player won',
      ),
      'lose?': type('number.integer').describe(
        'Binary integer representing whether or not the player lost',
      ),
      'total_gold?': type('number.integer').describe('Total gold at the end of the game'),
      'total_xp?': type('number.integer').describe('Total experience at the end of the game'),
      'kills_per_min?': type('number').describe('Number of kills per minute'),
      'kda?': type('number').describe('kda'),
      'abandons?': type('number.integer').describe('abandons'),
      'neutral_kills?': type('number.integer').describe('Total number of neutral creeps killed'),
      'tower_kills?': type('number.integer').describe('Total number of tower kills the player had'),
      'courier_kills?': type('number.integer').describe(
        'Total number of courier kills the player had',
      ),
      'lane_kills?': type('number.integer').describe(
        'Total number of lane creeps killed by the player',
      ),
      'hero_kills?': type('number.integer').describe('Total number of heroes killed by the player'),
      'observer_kills?': type('number.integer').describe(
        'Total number of observer wards killed by the player',
      ),
      'sentry_kills?': type('number.integer').describe(
        'Total number of sentry wards killed by the player',
      ),
      'roshan_kills?': type('number.integer').describe(
        'Total number of roshan kills (last hit on roshan) the player had',
      ),
      'necronomicon_kills?': type('number.integer').describe(
        'Total number of Necronomicon creeps killed by the player',
      ),
      'ancient_kills?': type('number.integer').describe(
        'Total number of Ancient creeps killed by the player',
      ),
      'buyback_count?': type('number.integer').describe('Total number of buyback the player used'),
      'observer_uses?': type('number.integer').describe('Number of observer wards used'),
      'sentry_uses?': type('number.integer').describe('Number of sentry wards used'),
      'lane_efficiency?': type('number').describe('lane_efficiency'),
      'lane_efficiency_pct?': type('number').describe('lane_efficiency_pct'),
      'lane?': type('number.integer | null').describe(
        'Integer referring to which lane the hero laned in',
      ),
      'lane_role?': type('number.integer | null').describe('lane_role'),
      'is_roaming?': type('boolean | null').describe(
        'Boolean referring to whether or not the player roamed',
      ),
      'position_est?': type('number.integer | null').describe(
        'Estimated position (1-5) of the player within their team, from early farm priority and lane data. Only present on parsed matches',
      ),
      'purchase_time?': type({}).describe(
        'Object with information on when the player last purchased an item',
      ),
      'first_purchase_time?': type({}).describe(
        'Object with information on when the player first puchased an item',
      ),
      'item_win?': type({}).describe('Object with information on whether or not the item won'),
      'item_usage?': type({}).describe(
        'Object containing binary integers the tell whether the item was purchased by the player (note: this is always 1)',
      ),
      'purchase_tpscroll?': type('number.integer').describe(
        'Total number of TP scrolls purchased by the player',
      ),
      'actions_per_min?': type('number.integer').describe('Actions per minute'),
      'life_state_dead?': type('number.integer').describe('life_state_dead'),
      'rank_tier?': type('number.integer').describe(
        'The rank tier of the player. Tens place indicates rank, ones place indicates stars.',
      ),
      'cosmetics?': type(
        type({
          'item_id?': 'number.integer',
          'name?': type('string | null').describe('name'),
          'prefab?': 'string',
          'creation_date?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'image_inventory?': 'string | null',
          'image_path?': 'string | null',
          'item_description?': 'string | null',
          'item_name?': 'string',
          'item_rarity?': 'string | null',
          'item_type_name?': 'string | null',
          'used_by_heroes?': 'string | null',
        }),
      )
        .array()
        .describe('cosmetics'),
      'benchmarks?': type({}).describe(
        'Object containing information on certain benchmarks like GPM, XPM, KDA, tower damage, etc',
      ),
      'neutral_tokens_log?': type(
        type({
          'time?': type('number.integer').describe(
            'Time in seconds at which the token was dropped',
          ),
          'key?': type('string').describe('Type of token dropped'),
        }),
      )
        .array()
        .describe('Object containing information on neutral tokens drops'),
      'neutral_item_history?': type(
        type({
          'time?': type('number.integer').describe('Time in seconds at which the item was crafted'),
          'item_neutral?': type('string').describe('Neutral item name'),
          'item_neutral_enhancement?': type('string').describe('Neutral enhancement name'),
        }),
      )
        .array()
        .describe('Object containing information on neutral item history'),
    }).describe('player'),
  )
    .array()
    .describe('Array of information on individual players'),
  'patch?': type('number.integer').describe('Patch ID, from dotaconstants'),
  'region?': type('number.integer').describe(
    'Integer corresponding to the region the game was played on',
  ),
  'all_word_counts?': type({}).describe(
    "Word counts of the all chat messages in the player's games",
  ),
  'my_word_counts?': type({}).describe("Word counts of the player's all chat messages"),
  'throw?': type('number.integer').describe(
    "Maximum gold advantage of the player's team if they lost the match",
  ),
  'comeback?': type('number.integer').describe(
    "Maximum gold disadvantage of the player's team if they won the match",
  ),
  'loss?': type('number.integer').describe(
    "Maximum gold disadvantage of the player's team if they lost the match",
  ),
  'win?': type('number.integer').describe(
    "Maximum gold advantage of the player's team if they won the match",
  ),
  'replay_url?': type('string').describe('replay_url'),
  'pauses?': type(
    type({
      'time?': type('number.integer').describe('Time in seconds at which pause started'),
      'duration?': type('number.integer').describe('The duration of the pause'),
    }),
  )
    .array()
    .describe(
      'Array containing information about pauses during the game. Each item contains the time and duration of the pause.',
    ),
})

export type MatchResponse = typeof MatchResponseSchema.infer

export const MetadataResponseSchema = type({
  'banner?': type(type({})).or('null').describe('banner'),
})

export type MetadataResponse = typeof MetadataResponseSchema.infer

export const ParsedMatchesResponseSchema = type({
  'match_id?': type('number.integer').describe('The ID number of the match assigned by Valve'),
})

export type ParsedMatchesResponse = typeof ParsedMatchesResponseSchema.infer

export const PlayerCountsResponseSchema = type({
  'leaver_status?': type({}).describe(
    "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
  ),
  'game_mode?': type({}).describe(
    'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
  ),
  'lobby_type?': type({}).describe(
    'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
  ),
  'lane_role?': type({}).describe('lane_role'),
  'region?': type({}).describe('Integer corresponding to the region the game was played on'),
  'patch?': type({}).describe('Patch ID, from dotaconstants'),
})

export type PlayerCountsResponse = typeof PlayerCountsResponseSchema.infer

export const PlayerHeroesResponseSchema = type({
  'hero_id?': type('number.integer').describe('The ID value of the hero played'),
  'last_played?': type('number.integer').describe('last_played'),
  'games?': type('number.integer').describe('games'),
  'win?': type('number.integer').describe('win'),
  'with_games?': type('number.integer').describe('with_games'),
  'with_win?': type('number.integer').describe('with_win'),
  'against_games?': type('number.integer').describe('against_games'),
  'against_win?': type('number.integer').describe('against_win'),
}).describe('hero')

export type PlayerHeroesResponse = typeof PlayerHeroesResponseSchema.infer

export const PlayerMatchesResponseSchema = type({
  'match_id?': type('number.integer').describe('The ID number of the match assigned by Valve'),
  'player_slot?': type('number.integer | null').describe(
    'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
  ),
  'radiant_win?': type('boolean | null').describe(
    'Boolean indicating whether Radiant won the match',
  ),
  'duration?': type('number.integer').describe('Duration of the game in seconds'),
  'game_mode?': type('number.integer').describe(
    'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
  ),
  'lobby_type?': type('number.integer').describe(
    'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
  ),
  'hero_id?': type('number.integer').describe('The ID value of the hero played'),
  'start_time?': type('number.integer').describe('The Unix timestamp at which the game started'),
  'version?': type('number.integer | null').describe('version'),
  'kills?': type('number.integer').describe('Total kills the player had at the end of the game'),
  'deaths?': type('number.integer').describe('Total deaths the player had at the end of the game'),
  'assists?': type('number.integer').describe(
    'Total assists the player had at the end of the game',
  ),
  'skill?': type('number.integer | null').describe(
    'Skill bracket assigned by Valve (Normal, High, Very High)',
  ),
  'average_rank?': type('number.integer | null').describe(
    'Average rank of players with public match data',
  ),
  'leaver_status?': type('number.integer').describe(
    "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
  ),
  'party_size?': type('number.integer | null').describe("Size of the player's party"),
  'hero_variant?': type('number.integer').describe(
    '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
  ),
}).describe('Object containing information on the match')

export type PlayerMatchesResponse = typeof PlayerMatchesResponseSchema.infer

export const PlayerObjectResponseSchema = type({
  'account_id?': type('number.integer').describe('The player account ID'),
  'steamid?': type('string').describe("Player's steam identifier"),
  'avatar?': type('string').describe('Steam picture URL (small picture)'),
  'avatarmedium?': type('string').describe('Steam picture URL (medium picture)'),
  'avatarfull?': type('string').describe('Steam picture URL (full picture)'),
  'profileurl?': type('string').describe('Steam profile URL'),
  'personaname?': type('string | null').describe("Player's Steam name"),
  'last_login?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time of last login to OpenDota'),
  'full_history_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("Date and time of last request to refresh player's match history"),
  'cheese?': type('number.integer').describe(
    'Amount of dollars the player has donated to OpenDota',
  ),
  'fh_unavailable?': type('boolean').describe(
    "Whether the refresh of player' match history failed",
  ),
  'loccountrycode?': type('string').describe("Player's country identifier, e.g. US"),
  'name?': type('string').describe("Verified player name, e.g. 'Miracle-'"),
  'country_code?': type('string').describe("Player's country code"),
  'fantasy_role?': type('number.integer').describe("Player's ingame role (core: 1 or support: 2)"),
  'team_id?': type('number.integer').describe("Player's team identifier"),
  'team_name?': type('string | null').describe('Team name'),
  'team_tag?': type('string').describe("Player's team shorthand tag, e.g. 'EG'"),
  'is_locked?': type('boolean').describe('Whether the roster lock is active'),
  'is_pro?': type('boolean').describe('Whether the player is professional or not'),
  'locked_until?': type('number.integer').describe('When the roster lock will end'),
  'computed_mmr?': type('number.integer | null').describe(
    'Rating estimate based on ranked matches',
  ),
})

export type PlayerObjectResponse = typeof PlayerObjectResponseSchema.infer

export const HeroPlayersResponseSchema = type({
  'account_id?': type('number.integer').describe('The player account ID'),
  'name?': type('string | null').describe("Verified player name, e.g. 'Miracle-'"),
  'team_id?': type('number.integer | null').describe("Player's team identifier"),
  'team_name?': type('string | null').describe('Team name'),
  'team_tag?': type('string | null').describe("Player's team shorthand tag, e.g. 'EG'"),
  'games_played?': type('number.integer').describe('Number of games played'),
  'wins?': type('number.integer').describe('Number of games won'),
})

export type HeroPlayersResponse = typeof HeroPlayersResponseSchema.infer

export const PlayerPeersResponseSchema = type({
  'account_id?': type('number.integer').describe('The player account ID'),
  'last_played?': type('number.integer').describe('last_played'),
  'win?': type('number.integer').describe('win'),
  'games?': type('number.integer').describe('games'),
  'with_win?': type('number.integer').describe('with_win'),
  'with_games?': type('number.integer').describe('with_games'),
  'against_win?': type('number.integer').describe('against_win'),
  'against_games?': type('number.integer').describe('against_games'),
  'with_gpm_sum?': type('number.integer').describe('with_gpm_sum'),
  'with_xpm_sum?': type('number.integer').describe('with_xpm_sum'),
  'personaname?': type('string | null').describe("Player's Steam name"),
  'name?': type('string | null').describe('name'),
  'is_contributor?': type('boolean').describe('is_contributor'),
  'is_subscriber?': type('boolean').describe('is_subscriber'),
  'last_login?': type('string | null').describe('last_login'),
  'avatar?': type('string | null').describe('avatar'),
  'avatarfull?': type('string | null').describe('avatarfull'),
})

export type PlayerPeersResponse = typeof PlayerPeersResponseSchema.infer

export const PlayerProsResponseSchema = type({
  'account_id?': type('number.integer').describe('The player account ID'),
  'name?': type('string | null').describe('name'),
  'country_code?': type('string').describe('country_code'),
  'fantasy_role?': type('number.integer').describe('fantasy_role'),
  'team_id?': type('number.integer').describe('team_id'),
  'team_name?': type('string | null').describe('Team name'),
  'team_tag?': type('string | null').describe('team_tag'),
  'is_locked?': type('boolean').describe('is_locked'),
  'is_pro?': type('boolean').describe('is_pro'),
  'locked_until?': type('number.integer | null').describe('locked_until'),
  'steamid?': type('string | null').describe('steamid'),
  'avatar?': type('string | null').describe('avatar'),
  'avatarmedium?': type('string | null').describe('avatarmedium'),
  'avatarfull?': type('string | null').describe('avatarfull'),
  'profileurl?': type('string | null').describe('profileurl'),
  'last_login?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('last_login'),
  'full_history_time?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  )
    .or('null')
    .describe('full_history_time'),
  'cheese?': type('number.integer | null').describe('cheese'),
  'fh_unavailable?': type('boolean | null').describe('fh_unavailable'),
  'loccountrycode?': type('string | null').describe('loccountrycode'),
  'last_played?': type('number.integer | null').describe('last_played'),
  'win?': type('number.integer').describe('win'),
  'games?': type('number.integer').describe('games'),
  'with_win?': type('number.integer').describe('with_win'),
  'with_games?': type('number.integer').describe('with_games'),
  'against_win?': type('number.integer').describe('against_win'),
  'against_games?': type('number.integer').describe('against_games'),
  'with_gpm_sum?': type('number.integer | null').describe('with_gpm_sum'),
  'with_xpm_sum?': type('number.integer | null').describe('with_xpm_sum'),
})

export type PlayerProsResponse = typeof PlayerProsResponseSchema.infer

export const PlayerRankingsResponseSchema = type({
  'hero_id?': type('number.integer').describe('The ID value of the hero played'),
  'score?': type('number').describe('Hero score'),
  'percent_rank?': type('number').describe('percent_rank'),
  'card?': type('number.integer').describe('numeric_rank'),
})

export type PlayerRankingsResponse = typeof PlayerRankingsResponseSchema.infer

export const PlayerRatingsResponseSchema = type({
  'account_id?': type('number.integer').describe('The player account ID'),
  'match_id?': type('number.integer').describe('The ID number of the match assigned by Valve'),
  'rank_tier?': type('number.integer').describe('Rank tier/medal of the player'),
  'time?': type('number.integer').describe('time'),
})

export type PlayerRatingsResponse = typeof PlayerRatingsResponseSchema.infer

export const PlayerRecentMatchesResponseSchema = type({
  'match_id?': type('number.integer').describe('The ID number of the match assigned by Valve'),
  'player_slot?': type('number.integer | null').describe(
    'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
  ),
  'radiant_win?': type('boolean | null').describe(
    'Boolean indicating whether Radiant won the match',
  ),
  'duration?': type('number.integer').describe('Duration of the game in seconds'),
  'game_mode?': type('number.integer').describe(
    'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
  ),
  'lobby_type?': type('number.integer').describe(
    'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
  ),
  'hero_id?': type('number.integer').describe('The ID value of the hero played'),
  'start_time?': type('number.integer').describe('The Unix timestamp at which the game started'),
  'version?': type('number.integer | null').describe('version'),
  'kills?': type('number.integer').describe('Total kills the player had at the end of the match'),
  'deaths?': type('number.integer').describe('Total deaths the player had at the end of the match'),
  'assists?': type('number.integer').describe(
    'Total assists the player had at the end of the match',
  ),
  'skill?': type('number.integer | null').describe(
    'Skill bracket assigned by Valve (Normal, High, Very High). If the skill is unknown, will return null.',
  ),
  'average_rank?': type('number.integer | null').describe(
    'Average rank of players with public match data',
  ),
  'xp_per_min?': type('number.integer').describe('Experience Per Minute obtained by the player'),
  'gold_per_min?': type('number.integer').describe('Average gold per minute of the player'),
  'hero_damage?': type('number.integer').describe('Total hero damage to enemy heroes'),
  'hero_healing?': type('number.integer').describe('Total healing of ally heroes'),
  'last_hits?': type('number.integer').describe(
    'Total last hits the player had at the end of the match',
  ),
  'lane?': type('number.integer | null').describe(
    'Integer corresponding to which lane the player laned in for the match',
  ),
  'lane_role?': type('number.integer | null').describe('lane_role'),
  'is_roaming?': type('boolean | null').describe(
    'Boolean describing whether or not the player roamed',
  ),
  'cluster?': type('number.integer').describe('cluster'),
  'leaver_status?': type('number.integer').describe(
    "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
  ),
  'party_size?': type('number.integer | null').describe(
    'Size of the players party. If not in a party, will return 1.',
  ),
  'hero_variant?': type('number.integer').describe(
    '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
  ),
}).describe('match')

export type PlayerRecentMatchesResponse = typeof PlayerRecentMatchesResponseSchema.infer

export const PlayersResponseSchema = type({
  'rank_tier?': type('number | null').describe("The player's Dota medal/rank"),
  'leaderboard_rank?': type('number | null').describe(
    "The player's rank on the Dota leaderboard (if Immortal)",
  ),
  'computed_mmr?': type('number | null').describe('Rating estimate based on ranked matches'),
  'computed_mmr_turbo?': type('number.integer | null').describe(
    'Rating estimate based on turbo matches',
  ),
  'aliases?': type(
    type({
      'personaname?': type('string').describe('The name used by the player'),
      'name_since?': type('string').describe('The date the name was used since'),
    }),
  )
    .array()
    .describe('List of names the player has used on Steam'),
  'profile?': type({
    'account_id?': type('number.integer').describe('The player account ID'),
    'personaname?': type('string | null').describe("Player's Steam name"),
    'name?': type('string | null').describe('name'),
    'plus?': type('boolean').describe(
      'Boolean indicating status of current Dota Plus subscription',
    ),
    'cheese?': type('number.integer | null').describe('cheese'),
    'steamid?': type('string | null').describe('steamid'),
    'avatar?': type('string | null').describe('avatar'),
    'avatarmedium?': type('string | null').describe('avatarmedium'),
    'avatarfull?': type('string | null').describe('avatarfull'),
    'profileurl?': type('string | null').describe('profileurl'),
    'last_login?': type('string | null').describe('last_login'),
    'loccountrycode?': type('string | null').describe('loccountrycode'),
    'is_contributor?': type('boolean').describe(
      'Boolean indicating if the user contributed to the development of OpenDota',
    ),
    'is_subscriber?': type('boolean').describe(
      'Boolean indicating if the user subscribed to OpenDota',
    ),
  }).describe('profile'),
})

export type PlayersResponse = typeof PlayersResponseSchema.infer

export const PlayerTotalsResponseSchema = type({
  'field?': type('string').describe('field'),
  'n?': type('number.integer').describe('number'),
  'sum?': type('number').describe('sum'),
})

export type PlayerTotalsResponse = typeof PlayerTotalsResponseSchema.infer

export const PlayerWardMapResponseSchema = type({
  'obs?': type({}).describe('obs'),
  'sen?': type({}).describe('sen'),
})

export type PlayerWardMapResponse = typeof PlayerWardMapResponseSchema.infer

export const PlayerWinLossResponseSchema = type({
  'win?': type('number.integer').describe('Number of wins'),
  'lose?': type('number.integer').describe('Number of loses'),
})

export type PlayerWinLossResponse = typeof PlayerWinLossResponseSchema.infer

export const PlayerWordCloudResponseSchema = type({
  'my_word_counts?': type({}).describe('my_word_counts'),
  'all_word_counts?': type({}).describe('all_word_counts'),
})

export type PlayerWordCloudResponse = typeof PlayerWordCloudResponseSchema.infer

export const PublicMatchesResponseSchema = type({
  'match_id?': type('number.integer').describe('The ID number of the match assigned by Valve'),
  'match_seq_num?': type('number.integer').describe('match_seq_num'),
  'radiant_win?': type('boolean | null').describe(
    'Boolean indicating whether Radiant won the match',
  ),
  'start_time?': type('number.integer').describe('The Unix timestamp at which the game started'),
  'duration?': type('number.integer').describe('Duration of the game in seconds'),
  'lobby_type?': 'number.integer',
  'game_mode?': 'number.integer',
  'avg_rank_tier?': 'number.integer',
  'num_rank_tier?': 'number.integer',
  'cluster?': 'number.integer',
  'radiant_team?': type('number.integer[]').describe('radiant_team'),
  'dire_team?': type('number.integer[]').describe('dire_team'),
})

export type PublicMatchesResponse = typeof PublicMatchesResponseSchema.infer

export const RankingsResponseSchema = type({
  'hero_id?': type('number.integer').describe('The ID value of the hero played'),
  'rankings?': type(
    type({
      'account_id?': type('number.integer').describe('The player account ID'),
      'score?': type('number').describe('Score'),
      'steamid?': type('string | null').describe('steamid'),
      'avatar?': type('string | null').describe('avatar'),
      'avatarmedium?': type('string | null').describe('avatarmedium'),
      'avatarfull?': type('string | null').describe('avatarfull'),
      'profileurl?': type('string | null').describe('profileurl'),
      'personaname?': type('string | null').describe("Player's Steam name"),
      'last_login?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      )
        .or('null')
        .describe('last_login'),
      'full_history_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('full_history_time'),
      'cheese?': type('number.integer | null').describe('cheese'),
      'fh_unavailable?': type('boolean | null').describe('fh_unavailable'),
      'loccountrycode?': type('string | null').describe('loccountrycode'),
      'rank_tier?': type('number.integer | null').describe('rank_tier'),
    }),
  )
    .array()
    .describe('rankings'),
})

export type RankingsResponse = typeof RankingsResponseSchema.infer

export const RecordsResponseSchema = type({
  'match_id?': type('number.integer').describe('The ID number of the match assigned by Valve'),
  'start_time?': type('number.integer').describe('The Unix timestamp at which the game started'),
  'hero_id?': type('number.integer').describe('The ID value of the hero played'),
  'score?': type('number.integer').describe('Record score'),
})

export type RecordsResponse = typeof RecordsResponseSchema.infer

export const ScenarioItemTimingsResponseSchema = type({
  'hero_id?': type('number.integer').describe('The ID value of the hero played'),
  'item?': type('string').describe('Purchased item'),
  'time?': type('number.integer').describe('Ingame time in seconds before the item was purchased'),
  'games?': type('string').describe(
    'The number of games where the hero bought this item before this time',
  ),
  'wins?': type('string').describe(
    'The number of games won where the hero bought this item before this time',
  ),
})

export type ScenarioItemTimingsResponse = typeof ScenarioItemTimingsResponseSchema.infer

export const ScenarioLaneRolesResponseSchema = type({
  'hero_id?': type('number.integer').describe('The ID value of the hero played'),
  'lane_role?': type('number.integer').describe("The hero's lane role"),
  'time?': type('number.integer').describe('Maximum game length in seconds'),
  'games?': type('string').describe('The number of games where the hero played in this lane role'),
  'wins?': type('string').describe(
    'The number of games won where the hero played in this lane role',
  ),
})

export type ScenarioLaneRolesResponse = typeof ScenarioLaneRolesResponseSchema.infer

export const ScenarioMiscResponseSchema = type({
  'scenario?': type('string').describe("The scenario's name or description"),
  'is_radiant?': type('boolean').describe(
    'Boolean indicating whether Radiant executed this scenario',
  ),
  'region?': type('number.integer').describe('Region the game was played in'),
  'games?': type('string').describe('The number of games where this scenario occurred'),
  'wins?': type('string').describe('The number of games won where this scenario occured'),
})

export type ScenarioMiscResponse = typeof ScenarioMiscResponseSchema.infer

export const SchemaResponseSchema = type({
  'table_name?': type('string').describe('table_name'),
  'column_name?': type('string').describe('column_name'),
  'data_type?': type('string').describe('data_type'),
})

export type SchemaResponse = typeof SchemaResponseSchema.infer

export const SearchResponseSchema = type({
  'account_id?': type('number.integer').describe('The player account ID'),
  'avatarfull?': type('string | null').describe('avatarfull'),
  'personaname?': type('string | null').describe("Player's Steam name"),
  'last_match_time?': type('string').describe('last_match_time. May not be present or null.'),
  'similarity?': type('number').describe('similarity'),
})

export type SearchResponse = typeof SearchResponseSchema.infer

export const TeamHeroesResponseSchema = type({
  'hero_id?': type('number.integer').describe('The ID value of the hero played'),
  'name?': type('string').describe('Hero name'),
  'games_played?': type('number.integer').describe('Number of games played'),
  'wins?': type('number.integer').describe('Number of wins'),
})

export type TeamHeroesResponse = typeof TeamHeroesResponseSchema.infer

export const TeamMatchObjectResponseSchema = type({
  'match_id?': type('number.integer').describe('The ID number of the match assigned by Valve'),
  'radiant?': type('boolean').describe('Whether the team/player/hero was on Radiant'),
  'radiant_win?': type('boolean | null').describe(
    'Boolean indicating whether Radiant won the match',
  ),
  'radiant_score?': type('number.integer').describe(
    'Number of kills the Radiant team had when the match ended',
  ),
  'dire_score?': type('number.integer').describe(
    'Number of kills the Dire team had when the match ended',
  ),
  'duration?': type('number.integer').describe('Duration of the game in seconds'),
  'start_time?': type('number.integer').describe('The Unix timestamp at which the game started'),
  'leagueid?': type('number.integer').describe('Identifier for the league the match took place in'),
  'league_name?': type('string').describe('Name of league the match took place in'),
  'cluster?': type('number.integer').describe('cluster'),
  'opposing_team_id?': type('number.integer').describe('Opposing team identifier'),
  'opposing_team_name?': type('string | null').describe("Opposing team name, e.g. 'Evil Geniuses'"),
  'opposing_team_logo?': type('string').describe('Opposing team logo url'),
})

export type TeamMatchObjectResponse = typeof TeamMatchObjectResponseSchema.infer

export const TeamObjectResponseSchema = type({
  'team_id?': type('number.integer').describe("Team's identifier"),
  'rating?': type('number').describe('The Elo rating of the team'),
  'wins?': type('number.integer').describe('The number of games won by this team'),
  'losses?': type('number.integer').describe('The number of losses by this team'),
  'last_match_time?': type('number.integer').describe(
    'The Unix timestamp of the last match played by this team',
  ),
  'name?': type('string | null').describe('Team name'),
  'tag?': type('string').describe('The team tag/abbreviation'),
})

export type TeamObjectResponse = typeof TeamObjectResponseSchema.infer

export const TeamPlayersResponseSchema = type({
  'account_id?': type('number.integer').describe('The player account ID'),
  'name?': type('string | null').describe('name'),
  'games_played?': type('number.integer').describe('Number of games played'),
  'wins?': type('number.integer').describe('Number of wins'),
  'is_current_team_member?': type('boolean').describe('If this player is on the current roster'),
})

export type TeamPlayersResponse = typeof TeamPlayersResponseSchema.infer

export const HeroIdPathParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const LeagueIdPathParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const MatchIdParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const LessThanMatchIdParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const MinRankParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const MaxRankParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const AccountIdParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const FieldParamParamsSchema = type('string')
export const ProjectParamParamsSchema = type('string')
export const LimitParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const OffsetParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const WinParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const PatchParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const GameModeParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const LobbyTypeParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const RegionParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const DateParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const LaneRoleParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const HeroIdParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const IsRadiantParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const IncludedAccountIdParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const ExcludedAccountIdParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const WithHeroIdParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const AgainstHeroIdParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SignificantParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const HavingParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const SortParamParamsSchema = type('string')
export const ScenarioParamParamsSchema = type('string')
export const TeamIdPathParamParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  name: 'api_key',
  description:
    'Use an API key to remove monthly call limits and to receive higher rate limits. [Learn more and get your API key](https://www.opendota.com/api-keys).\n        Usage example: https://api.opendota.com/api/matches/271145478?api_key=YOUR-API-KEY\n        \n        API key can also be sent using the authorization header "Authorization: Bearer YOUR-API-KEY"\n        ',
  in: 'query',
}

export const getMatchesMatchIdHandler = defineHandler({
  param: {
    '~standard': type({
      match_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getPlayersAccountIdHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getPlayersAccountIdWlHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'win?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'patch?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'game_mode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lobby_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lane_role?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_radiant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'included_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'excluded_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'with_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'against_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'significant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'having?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPlayersAccountIdRecentMatchesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getPlayersAccountIdMatchesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'win?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'patch?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'game_mode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lobby_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lane_role?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_radiant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'included_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'excluded_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'with_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'against_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'significant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'having?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
      'project?': 'string',
    })['~standard'],
  },
})

export const getPlayersAccountIdHeroesHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'win?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'patch?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'game_mode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lobby_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lane_role?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_radiant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'included_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'excluded_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'with_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'against_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'significant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'having?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPlayersAccountIdPeersHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'win?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'patch?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'game_mode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lobby_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lane_role?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_radiant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'included_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'excluded_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'with_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'against_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'significant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'having?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPlayersAccountIdProsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'win?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'patch?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'game_mode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lobby_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lane_role?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_radiant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'included_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'excluded_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'with_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'against_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'significant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'having?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPlayersAccountIdTotalsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'win?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'patch?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'game_mode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lobby_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lane_role?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_radiant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'included_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'excluded_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'with_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'against_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'significant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'having?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPlayersAccountIdCountsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'win?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'patch?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'game_mode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lobby_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lane_role?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_radiant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'included_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'excluded_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'with_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'against_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'significant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'having?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPlayersAccountIdHistogramsFieldHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      field: 'string',
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'win?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'patch?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'game_mode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lobby_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lane_role?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_radiant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'included_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'excluded_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'with_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'against_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'significant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'having?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPlayersAccountIdWardmapHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'win?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'patch?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'game_mode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lobby_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lane_role?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_radiant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'included_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'excluded_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'with_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'against_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'significant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'having?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPlayersAccountIdWordcloudHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'win?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'patch?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'game_mode?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lobby_type?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'region?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'date?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lane_role?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'is_radiant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'included_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'excluded_account_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'with_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'against_hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'significant?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'having?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': 'string',
    })['~standard'],
  },
})

export const getPlayersAccountIdRatingsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getPlayersAccountIdRankingsHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const postPlayersAccountIdRefreshHandler = defineHandler({
  param: {
    '~standard': type({
      account_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTopPlayersHandler = defineHandler({
  query: {
    '~standard': type({
      'turbo?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getProPlayersHandler = defineHandler({})

export const getProMatchesHandler = defineHandler({
  query: {
    '~standard': type({
      'less_than_match_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getPublicMatchesHandler = defineHandler({
  query: {
    '~standard': type({
      'less_than_match_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'min_rank?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'max_rank?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getParsedMatchesHandler = defineHandler({
  query: {
    '~standard': type({
      'less_than_match_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getExplorerHandler = defineHandler({
  query: { '~standard': type({ 'sql?': 'string' })['~standard'] },
})

export const getMetadataHandler = defineHandler({})

export const getDistributionsHandler = defineHandler({})

export const getSearchHandler = defineHandler({
  query: { '~standard': type({ q: 'string' })['~standard'] },
})

export const getRankingsHandler = defineHandler({
  query: { '~standard': type({ hero_id: 'string' })['~standard'] },
})

export const getBenchmarksHandler = defineHandler({
  query: {
    '~standard': type({
      hero_id: 'string',
      'bracket?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'role?': "'core' | 'support'",
    })['~standard'],
  },
})

export const getHealthHandler = defineHandler({})

export const getRequestJobIdHandler = defineHandler({
  param: { '~standard': type({ jobId: 'string' })['~standard'] },
})

export const postRequestMatchIdHandler = defineHandler({
  param: {
    '~standard': type({
      match_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getFindMatchesHandler = defineHandler({
  query: {
    '~standard': type({
      'teamA?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
      'teamB?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
        ).array(),
      ),
    })['~standard'],
  },
})

export const getHeroesHandler = defineHandler({})

export const getHeroesHeroIdMatchesHandler = defineHandler({
  param: {
    '~standard': type({
      hero_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getHeroesHeroIdMatchupsHandler = defineHandler({
  param: {
    '~standard': type({
      hero_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getHeroesHeroIdDurationsHandler = defineHandler({
  param: {
    '~standard': type({
      hero_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getHeroesHeroIdPlayersHandler = defineHandler({
  param: {
    '~standard': type({
      hero_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getHeroesHeroIdItemPopularityHandler = defineHandler({
  param: {
    '~standard': type({
      hero_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getHeroStatsHandler = defineHandler({})

export const getLeaguesHandler = defineHandler({})

export const getLeaguesLeagueIdHandler = defineHandler({
  param: {
    '~standard': type({
      league_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getLeaguesLeagueIdMatchesHandler = defineHandler({
  param: {
    '~standard': type({
      league_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getLeaguesLeagueIdMatchIdsHandler = defineHandler({
  param: {
    '~standard': type({
      league_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getLeaguesLeagueIdTeamsHandler = defineHandler({
  param: {
    '~standard': type({
      league_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTeamsHandler = defineHandler({
  query: {
    '~standard': type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTeamsTeamIdHandler = defineHandler({
  param: {
    '~standard': type({
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTeamsTeamIdMatchesHandler = defineHandler({
  param: {
    '~standard': type({
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTeamsTeamIdPlayersHandler = defineHandler({
  param: {
    '~standard': type({
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getTeamsTeamIdHeroesHandler = defineHandler({
  param: {
    '~standard': type({
      team_id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getRecordsFieldHandler = defineHandler({
  param: { '~standard': type({ field: 'string' })['~standard'] },
})

export const getLiveHandler = defineHandler({})

export const getScenariosItemTimingsHandler = defineHandler({
  query: {
    '~standard': type({
      'item?': 'string',
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getScenariosLaneRolesHandler = defineHandler({
  query: {
    '~standard': type({
      'lane_role?': 'string',
      'hero_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
})

export const getScenariosMiscHandler = defineHandler({
  query: { '~standard': type({ 'scenario?': 'string' })['~standard'] },
})

export const getSchemaHandler = defineHandler({})

export const getConstantsResourceHandler = defineHandler({
  param: { '~standard': type({ resource: 'string' })['~standard'] },
})
