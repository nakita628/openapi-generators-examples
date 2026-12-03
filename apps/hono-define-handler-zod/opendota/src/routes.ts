import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BenchmarksResponseSchema = z.object({
  hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
  result: z
    .object({
      gold_per_min: z
        .array(
          z.object({
            percentile: z.number().meta({ description: 'percentile' }).exactOptional(),
            value: z.number().meta({ description: 'value' }).exactOptional(),
          }),
        )
        .exactOptional(),
      xp_per_min: z
        .array(
          z.object({
            percentile: z.number().meta({ description: 'percentile' }).exactOptional(),
            value: z.number().meta({ description: 'value' }).exactOptional(),
          }),
        )
        .exactOptional(),
      kills_per_min: z
        .array(
          z.object({
            percentile: z.number().meta({ description: 'percentile' }).exactOptional(),
            value: z.number().meta({ description: 'value' }).exactOptional(),
          }),
        )
        .exactOptional(),
      deaths_per_min: z
        .array(
          z.object({
            percentile: z.number().meta({ description: 'percentile' }).exactOptional(),
            value: z.number().meta({ description: 'value' }).exactOptional(),
          }),
        )
        .exactOptional(),
      assists_per_min: z
        .array(
          z.object({
            percentile: z.number().meta({ description: 'percentile' }).exactOptional(),
            value: z.number().meta({ description: 'value' }).exactOptional(),
          }),
        )
        .exactOptional(),
      last_hits_per_min: z
        .array(
          z.object({
            percentile: z.number().meta({ description: 'percentile' }).exactOptional(),
            value: z.number().meta({ description: 'value' }).exactOptional(),
          }),
        )
        .exactOptional(),
      denies_per_min: z
        .array(
          z.object({
            percentile: z.number().meta({ description: 'percentile' }).exactOptional(),
            value: z.number().meta({ description: 'value' }).exactOptional(),
          }),
        )
        .exactOptional(),
      hero_damage_per_min: z
        .array(
          z.object({
            percentile: z.number().meta({ description: 'percentile' }).exactOptional(),
            value: z.number().meta({ description: 'value' }).exactOptional(),
          }),
        )
        .exactOptional(),
      hero_healing_per_min: z
        .array(
          z.object({
            percentile: z.number().meta({ description: 'percentile' }).exactOptional(),
            value: z.number().meta({ description: 'value' }).exactOptional(),
          }),
        )
        .exactOptional(),
      tower_damage: z
        .array(
          z.object({
            percentile: z.number().meta({ description: 'percentile' }).exactOptional(),
            value: z.int().meta({ description: 'value' }).exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .meta({ description: 'result' })
    .exactOptional(),
})

export type BenchmarksResponse = z.infer<typeof BenchmarksResponseSchema>

export const DistributionsResponseSchema = z.object({
  ranks: z
    .object({
      rows: z
        .array(
          z.object({
            bin: z.int().meta({ description: 'bin' }).exactOptional(),
            bin_name: z.int().meta({ description: 'bin_name' }).exactOptional(),
            count: z.int().meta({ description: 'count' }).exactOptional(),
            cumulative_sum: z.int().meta({ description: 'cumulative_sum' }).exactOptional(),
          }),
        )
        .meta({ description: 'rows' })
        .exactOptional(),
      sum: z
        .object({ count: z.int().meta({ description: 'count' }).exactOptional() })
        .meta({ description: 'sum' })
        .exactOptional(),
    })
    .meta({ description: 'ranks' })
    .exactOptional(),
})

export type DistributionsResponse = z.infer<typeof DistributionsResponseSchema>

export const HeroDurationsResponseSchema = z.object({
  duration_bin: z
    .string()
    .meta({ description: 'Lower bound of number of seconds the match lasted' })
    .exactOptional(),
  games_played: z.int().meta({ description: 'Number of games played' }).exactOptional(),
  wins: z.int().meta({ description: 'Number of wins' }).exactOptional(),
})

export type HeroDurationsResponse = z.infer<typeof HeroDurationsResponseSchema>

export const HeroItemPopularityResponseSchema = z.object({
  start_game_items: z
    .object({ item: z.int().meta({ description: 'Number of item bought' }).exactOptional() })
    .meta({ description: 'Items bought before game started' })
    .exactOptional(),
  early_game_items: z
    .object({ item: z.int().meta({ description: 'Number of item bought' }).exactOptional() })
    .meta({ description: 'Items bought in the first 10 min of the game, with cost at least 700' })
    .exactOptional(),
  mid_game_items: z
    .object({ item: z.int().meta({ description: 'Number of item bought' }).exactOptional() })
    .meta({
      description: 'Items bought between 10 and 25 min of the game, with cost at least 2000',
    })
    .exactOptional(),
  late_game_items: z
    .object({ item: z.int().meta({ description: 'Number of item bought' }).exactOptional() })
    .meta({
      description: 'Items bought at least 25 min after game started, with cost at least 4000',
    })
    .exactOptional(),
})

export type HeroItemPopularityResponse = z.infer<typeof HeroItemPopularityResponseSchema>

export const HeroMatchupsResponseSchema = z.object({
  hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
  games_played: z.int().meta({ description: 'Number of games played' }).exactOptional(),
  wins: z.int().meta({ description: 'Number of games won' }).exactOptional(),
  advantage: z
    .int()
    .meta({
      description:
        'Lower bound of the Wilson score interval for the win rate, as a percentage. What the hero matchups page sorts by',
    })
    .exactOptional(),
})

export type HeroMatchupsResponse = z.infer<typeof HeroMatchupsResponseSchema>

export const HeroObjectResponseSchema = z.object({
  id: z.int().meta({ description: 'The ID value of the hero played' }),
  name: z
    .string()
    .meta({ description: 'Dota hero command name', examples: ['npc_dota_hero_antimage'] })
    .exactOptional(),
  localized_name: z
    .string()
    .meta({ description: 'Hero name', examples: ['Anti-Mage'] })
    .exactOptional(),
  primary_attr: z
    .string()
    .meta({ description: "Hero primary shorthand attribute name, e.g. 'agi'" })
    .exactOptional(),
  attack_type: z
    .string()
    .meta({ description: "Hero attack type, either 'Melee' or 'Ranged'" })
    .exactOptional(),
  roles: z.array(z.string().meta({ description: "A hero's role in the game" })).exactOptional(),
})

export type HeroObjectResponse = z.infer<typeof HeroObjectResponseSchema>

export const HeroStatsResponseSchema = z.object({
  id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'Dota hero command name', examples: ['npc_dota_hero_antimage'] })
    .exactOptional(),
  localized_name: z
    .string()
    .meta({ description: 'Hero name', examples: ['Anti-Mage'] })
    .exactOptional(),
  primary_attr: z.string().meta({ description: 'primary_attr' }).exactOptional(),
  attack_type: z.string().meta({ description: 'attack_type' }).exactOptional(),
  roles: z.array(z.string()).meta({ description: 'roles' }).exactOptional(),
  img: z.string().meta({ description: 'img' }).exactOptional(),
  icon: z.string().meta({ description: 'icon' }).exactOptional(),
  base_health: z.int().meta({ description: 'base_health' }).exactOptional(),
  base_health_regen: z.number().meta({ description: 'base_health_regen' }).exactOptional(),
  base_mana: z.int().meta({ description: 'base_mana' }).exactOptional(),
  base_mana_regen: z.int().meta({ description: 'base_mana_regen' }).exactOptional(),
  base_armor: z.int().meta({ description: 'base_armor' }).exactOptional(),
  base_mr: z.int().meta({ description: 'base_mr' }).exactOptional(),
  base_attack_min: z.int().meta({ description: 'base_attack_min' }).exactOptional(),
  base_attack_max: z.int().meta({ description: 'base_attack_max' }).exactOptional(),
  base_str: z.int().meta({ description: 'base_str' }).exactOptional(),
  base_agi: z.int().meta({ description: 'base_agi' }).exactOptional(),
  base_int: z.int().meta({ description: 'base_int' }).exactOptional(),
  str_gain: z.number().meta({ description: 'str_gain' }).exactOptional(),
  agi_gain: z.number().meta({ description: 'agi_gain' }).exactOptional(),
  int_gain: z.number().meta({ description: 'int_gain' }).exactOptional(),
  attack_range: z.int().meta({ description: 'attack_range' }).exactOptional(),
  projectile_speed: z.int().meta({ description: 'projectile_speed' }).exactOptional(),
  attack_rate: z.number().meta({ description: 'attack_rate' }).exactOptional(),
  base_attack_time: z.int().meta({ description: 'base_attack_time' }).exactOptional(),
  attack_point: z.number().meta({ description: 'attack_point' }).exactOptional(),
  move_speed: z.int().meta({ description: 'move_speed' }).exactOptional(),
  turn_rate: z.number().meta({ description: 'turn_rate' }).exactOptional(),
  cm_enabled: z.boolean().meta({ description: 'cm_enabled' }).exactOptional(),
  legs: z.int().meta({ description: 'legs' }).exactOptional(),
  day_vision: z.int().meta({ description: 'day_vision' }).exactOptional(),
  night_vision: z.int().meta({ description: 'night_vision' }).exactOptional(),
  hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
  turbo_picks: z.int().meta({ description: 'Picks in Turbo mode this month' }).exactOptional(),
  turbo_wins: z.int().meta({ description: 'Wins in Turbo mode this month' }).exactOptional(),
  pro_ban: z.int().meta({ description: 'pro_ban' }).exactOptional(),
  pro_win: z.int().meta({ description: 'pro_win' }).exactOptional(),
  pro_pick: z.int().meta({ description: 'pro_pick' }).exactOptional(),
  '1_pick': z.int().meta({ description: 'Herald picks' }).exactOptional(),
  '1_win': z.int().meta({ description: 'Herald wins' }).exactOptional(),
  '2_pick': z.int().meta({ description: 'Guardian picks' }).exactOptional(),
  '2_win': z.int().meta({ description: 'Guardian wins' }).exactOptional(),
  '3_pick': z.int().meta({ description: 'Crusader picks' }).exactOptional(),
  '3_win': z.int().meta({ description: 'Crusader wins' }).exactOptional(),
  '4_pick': z.int().meta({ description: 'Archon picks' }).exactOptional(),
  '4_win': z.int().meta({ description: 'Archon wins' }).exactOptional(),
  '5_pick': z.int().meta({ description: 'Legend picks' }).exactOptional(),
  '5_win': z.int().meta({ description: 'Legend wins' }).exactOptional(),
  '6_pick': z.int().meta({ description: 'Ancient picks' }).exactOptional(),
  '6_win': z.int().meta({ description: 'Ancient wins' }).exactOptional(),
  '7_pick': z.int().meta({ description: 'Divine picks' }).exactOptional(),
  '7_win': z.int().meta({ description: 'Divine wins' }).exactOptional(),
  '8_pick': z.int().meta({ description: 'Immortal picks' }).exactOptional(),
  '8_win': z.int().meta({ description: 'Immortal wins' }).exactOptional(),
})

export type HeroStatsResponse = z.infer<typeof HeroStatsResponseSchema>

export const LeagueObjectResponseSchema = z.object({
  leagueid: z.int().meta({ description: 'leagueid' }).exactOptional(),
  ticket: z.string().meta({ description: 'ticket' }).exactOptional(),
  banner: z.string().meta({ description: 'banner' }).exactOptional(),
  tier: z.string().meta({ description: 'tier' }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'League name', examples: ['ASUS ROG DreamLeague Season 4'] })
    .exactOptional(),
})

export type LeagueObjectResponse = z.infer<typeof LeagueObjectResponseSchema>

export const MatchObjectResponseSchema = z.object({
  match_id: z
    .int()
    .meta({ description: 'The ID number of the match assigned by Valve', examples: [3703866531] })
    .exactOptional(),
  duration: z.int().meta({ description: 'Duration of the game in seconds' }).exactOptional(),
  start_time: z
    .int()
    .meta({ description: 'The Unix timestamp at which the game started' })
    .exactOptional(),
  radiant_team_id: z.int().meta({ description: "The Radiant's team_id" }).exactOptional(),
  radiant_name: z.string().meta({ description: "The Radiant's team name" }).exactOptional(),
  dire_team_id: z.int().meta({ description: "The Dire's team_id" }).exactOptional(),
  dire_name: z.string().meta({ description: "The Dire's team name" }).exactOptional(),
  leagueid: z
    .int()
    .meta({ description: 'Identifier for the league the match took place in' })
    .exactOptional(),
  league_name: z
    .string()
    .meta({ description: 'Name of league the match took place in' })
    .exactOptional(),
  series_id: z
    .int()
    .meta({ description: 'Identifier for the series of the match' })
    .exactOptional(),
  series_type: z.int().meta({ description: 'Type of series the match was' }).exactOptional(),
  radiant_score: z
    .int()
    .meta({ description: 'Number of kills the Radiant team had when the match ended' })
    .exactOptional(),
  dire_score: z
    .int()
    .meta({ description: 'Number of kills the Dire team had when the match ended' })
    .exactOptional(),
  radiant_win: z
    .boolean()
    .nullable()
    .meta({ description: 'Boolean indicating whether Radiant won the match' })
    .exactOptional(),
  radiant: z
    .boolean()
    .meta({ description: 'Whether the team/player/hero was on Radiant' })
    .exactOptional(),
})

export type MatchObjectResponse = z.infer<typeof MatchObjectResponseSchema>

export const MatchResponseSchema = z.object({
  match_id: z
    .int()
    .meta({ description: 'The ID number of the match assigned by Valve', examples: [3703866531] })
    .exactOptional(),
  barracks_status_dire: z
    .int()
    .meta({
      description:
        'Bitmask. An integer that represents a binary of which barracks are still standing. 63 would mean all barracks still stand at the end of the game.',
    })
    .exactOptional(),
  barracks_status_radiant: z
    .int()
    .meta({
      description:
        'Bitmask. An integer that represents a binary of which barracks are still standing. 63 would mean all barracks still stand at the end of the game.',
    })
    .exactOptional(),
  chat: z
    .array(
      z.object({
        time: z
          .int()
          .meta({ description: 'Time in seconds at which the message was said' })
          .exactOptional(),
        unit: z
          .string()
          .meta({ description: 'Name of the player who sent the message' })
          .exactOptional(),
        key: z.string().meta({ description: 'The message the player sent' }).exactOptional(),
        slot: z.int().meta({ description: 'slot' }).exactOptional(),
        player_slot: z
          .int()
          .nullable()
          .meta({ description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Array containing information on the chat of the game' })
    .exactOptional(),
  cluster: z.int().meta({ description: 'cluster' }).exactOptional(),
  cosmetics: z.record(z.string(), z.int()).meta({ description: 'cosmetics' }).exactOptional(),
  dire_score: z
    .int()
    .meta({ description: 'Number of kills the Dire team had when the match ended' })
    .exactOptional(),
  draft_timings: z
    .array(
      z
        .object({
          order: z.int().meta({ description: 'order' }).exactOptional(),
          pick: z.boolean().meta({ description: 'pick' }).exactOptional(),
          active_team: z.int().meta({ description: 'active_team' }).exactOptional(),
          hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
          player_slot: z
            .int()
            .nullable()
            .meta({
              description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
            })
            .exactOptional(),
          extra_time: z.int().meta({ description: 'extra_time' }).exactOptional(),
          total_time_taken: z.int().meta({ description: 'total_time_taken' }).exactOptional(),
        })
        .meta({ description: 'draft_stage' }),
    )
    .meta({ description: 'draft_timings' })
    .exactOptional(),
  duration: z.int().meta({ description: 'Duration of the game in seconds' }).exactOptional(),
  engine: z.int().meta({ description: 'engine' }).exactOptional(),
  first_blood_time: z
    .int()
    .meta({ description: 'Time in seconds at which first blood occurred' })
    .exactOptional(),
  game_mode: z
    .int()
    .meta({
      description:
        'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
    })
    .exactOptional(),
  human_players: z
    .int()
    .meta({ description: 'Number of human players in the game' })
    .exactOptional(),
  leagueid: z.int().meta({ description: 'leagueid' }).exactOptional(),
  lobby_type: z
    .int()
    .meta({
      description:
        'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
    })
    .exactOptional(),
  match_seq_num: z.int().meta({ description: 'match_seq_num' }).exactOptional(),
  negative_votes: z
    .int()
    .meta({ description: 'Number of negative votes the replay received in the in-game client' })
    .exactOptional(),
  objectives: z.array(z.object({})).meta({ description: 'objectives' }).exactOptional(),
  picks_bans: z
    .array(
      z.object({
        is_pick: z
          .boolean()
          .meta({ description: 'Boolean indicating whether the choice is a pick or a ban' })
          .exactOptional(),
        hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
        team: z
          .int()
          .meta({ description: 'The team that picked or banned the hero' })
          .exactOptional(),
        order: z.int().meta({ description: 'The order of the pick or ban' }).exactOptional(),
      }),
    )
    .meta({
      description:
        'Array containing information on the draft. Each item contains a boolean relating to whether the choice is a pick or a ban, the hero ID, the team the picked or banned it, and the order.',
    })
    .exactOptional(),
  positive_votes: z
    .int()
    .meta({ description: 'Number of positive votes the replay received in the in-game client' })
    .exactOptional(),
  radiant_gold_adv: z
    .array(z.number())
    .meta({
      description:
        'Array of the Radiant gold advantage at each minute in the game. A negative number means that Radiant is behind, and thus it is their gold disadvantage. ',
    })
    .exactOptional(),
  radiant_score: z
    .int()
    .meta({ description: 'Number of kills the Radiant team had when the match ended' })
    .exactOptional(),
  radiant_win: z
    .boolean()
    .nullable()
    .meta({ description: 'Boolean indicating whether Radiant won the match' })
    .exactOptional(),
  radiant_xp_adv: z
    .array(z.number())
    .meta({
      description:
        'Array of the Radiant experience advantage at each minute in the game. A negative number means that Radiant is behind, and thus it is their experience disadvantage. ',
    })
    .exactOptional(),
  start_time: z
    .int()
    .meta({ description: 'The Unix timestamp at which the game started' })
    .exactOptional(),
  teamfights: z.array(z.object({})).nullable().meta({ description: 'teamfights' }).exactOptional(),
  tower_status_dire: z
    .int()
    .meta({
      description:
        'Bitmask. An integer that represents a binary of which Dire towers are still standing.',
    })
    .exactOptional(),
  tower_status_radiant: z
    .int()
    .meta({
      description:
        'Bitmask. An integer that represents a binary of which Radiant towers are still standing.',
    })
    .exactOptional(),
  version: z
    .int()
    .meta({ description: 'Parse version, used internally by OpenDota' })
    .exactOptional(),
  replay_salt: z.int().meta({ description: 'replay_salt' }).exactOptional(),
  series_id: z.int().meta({ description: 'series_id' }).exactOptional(),
  series_type: z.int().meta({ description: 'series_type' }).exactOptional(),
  radiant_team: z.object({}).meta({ description: 'radiant_team' }).exactOptional(),
  dire_team: z.object({}).meta({ description: 'dire_team' }).exactOptional(),
  league: z.object({}).meta({ description: 'league' }).exactOptional(),
  skill: z
    .int()
    .nullable()
    .meta({ description: 'Skill bracket assigned by Valve (Normal, High, Very High)' })
    .exactOptional(),
  players: z
    .array(
      z
        .object({
          match_id: z
            .int()
            .meta({
              description: 'The ID number of the match assigned by Valve',
              examples: [3703866531],
            })
            .exactOptional(),
          player_slot: z
            .int()
            .nullable()
            .meta({
              description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
            })
            .exactOptional(),
          ability_upgrades_arr: z
            .array(z.int())
            .meta({ description: 'An array describing how abilities were upgraded' })
            .exactOptional(),
          ability_uses: z
            .object({})
            .meta({
              description:
                'Object containing information on how many times the played used their abilities',
            })
            .exactOptional(),
          ability_targets: z
            .object({})
            .meta({
              description:
                'Object containing information on who the player used their abilities on',
            })
            .exactOptional(),
          damage_targets: z
            .object({})
            .meta({
              description:
                'Object containing information on how and how much damage the player dealt to other heroes',
            })
            .exactOptional(),
          account_id: z.int().meta({ description: 'The player account ID' }).exactOptional(),
          actions: z
            .object({})
            .meta({
              description:
                'Object containing information on how many and what type of actions the player issued to their hero',
            })
            .exactOptional(),
          additional_units: z
            .array(z.object({}))
            .nullable()
            .meta({
              description:
                'Object containing information on additional units the player had under their control',
            })
            .exactOptional(),
          assists: z
            .int()
            .meta({ description: 'Number of assists the player had' })
            .exactOptional(),
          backpack_0: z.int().meta({ description: 'Item in backpack slot 0' }).exactOptional(),
          backpack_1: z.int().meta({ description: 'Item in backpack slot 1' }).exactOptional(),
          backpack_2: z.int().meta({ description: 'Item in backpack slot 2' }).exactOptional(),
          buyback_log: z
            .array(
              z.object({
                time: z
                  .int()
                  .meta({ description: 'Time in seconds the buyback occurred' })
                  .exactOptional(),
                slot: z.int().meta({ description: 'slot' }).exactOptional(),
                player_slot: z
                  .int()
                  .nullable()
                  .meta({
                    description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                  })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Array containing information about buybacks' })
            .exactOptional(),
          camps_stacked: z.int().meta({ description: 'Number of camps stacked' }).exactOptional(),
          camps_stacked_t: z
            .array(z.int())
            .meta({
              description:
                'Array containing number of camps stacked at different times of the match',
            })
            .exactOptional(),
          connection_log: z
            .array(
              z.object({
                time: z
                  .int()
                  .meta({ description: 'Game time in seconds the event ocurred' })
                  .exactOptional(),
                event: z.string().meta({ description: 'Event that occurred' }).exactOptional(),
                player_slot: z
                  .int()
                  .nullable()
                  .meta({
                    description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "Array containing information about the player's disconnections and reconnections",
            })
            .exactOptional(),
          creeps_stacked: z.int().meta({ description: 'Number of creeps stacked' }).exactOptional(),
          damage: z
            .object({})
            .meta({
              description:
                'Object containing information about damage dealt by the player to different units',
            })
            .exactOptional(),
          damage_inflictor: z
            .object({})
            .meta({
              description:
                "Object containing information about about the sources of this player's damage to heroes",
            })
            .exactOptional(),
          damage_inflictor_received: z
            .object({})
            .meta({
              description:
                'Object containing information about the sources of damage received by this player from heroes',
            })
            .exactOptional(),
          damage_taken: z
            .object({})
            .meta({
              description: 'Object containing information about from whom the player took damage',
            })
            .exactOptional(),
          deaths: z.int().meta({ description: 'Number of deaths' }).exactOptional(),
          denies: z.int().meta({ description: 'Number of denies' }).exactOptional(),
          dn_t: z
            .array(z.int())
            .meta({
              description: 'Array containing number of denies at different times of the match',
            })
            .exactOptional(),
          gold: z.int().meta({ description: 'Gold at the end of the game' }).exactOptional(),
          gold_per_min: z
            .int()
            .meta({ description: 'Gold Per Minute obtained by this player' })
            .exactOptional(),
          gold_reasons: z
            .object({})
            .meta({
              description:
                'Object containing information on how the player gainined gold over the course of the match',
            })
            .exactOptional(),
          gold_spent: z
            .int()
            .meta({ description: 'How much gold the player spent' })
            .exactOptional(),
          gold_t: z
            .array(z.int())
            .meta({ description: 'Array containing total gold at different times of the match' })
            .exactOptional(),
          hero_damage: z.int().meta({ description: 'Hero Damage Dealt' }).exactOptional(),
          hero_damage_t: z
            .array(z.int())
            .meta({
              description:
                "Array containing cumulative damage dealt to enemy heroes at each minute of the match, taken from the game's own hero damage counter, the one hero_damage comes from, so the final value matches hero_damage up to the last minute boundary. Empty for replays without that counter",
            })
            .exactOptional(),
          hero_healing: z.int().meta({ description: 'Hero Healing Done' }).exactOptional(),
          hero_healing_t: z
            .array(z.int())
            .meta({
              description:
                'Array containing cumulative healing done to other heroes at each minute of the match, as computed from the replay combat log. Follows the hero_healing scoreboard definition (self-healing excluded), so the final value matches hero_healing up to the last minute boundary',
            })
            .exactOptional(),
          tower_damage_t: z
            .array(z.int())
            .meta({
              description:
                "Array containing cumulative damage dealt to towers at each minute of the match, taken from the game's own tower damage counter, the one tower_damage comes from, so the final value matches tower_damage up to the last minute boundary. Empty for replays without that counter",
            })
            .exactOptional(),
          hero_hits: z
            .object({})
            .meta({
              description:
                'Object containing information on how many ticks of damages the hero inflicted with different spells and damage inflictors',
            })
            .exactOptional(),
          hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
          item_0: z.int().meta({ description: "Item in the player's first slot" }).exactOptional(),
          item_1: z.int().meta({ description: "Item in the player's second slot" }).exactOptional(),
          item_2: z.int().meta({ description: "Item in the player's third slot" }).exactOptional(),
          item_3: z.int().meta({ description: "Item in the player's fourth slot" }).exactOptional(),
          item_4: z.int().meta({ description: "Item in the player's fifth slot" }).exactOptional(),
          item_5: z.int().meta({ description: "Item in the player's sixth slot" }).exactOptional(),
          item_uses: z
            .object({})
            .meta({
              description: 'Object containing information about how many times a player used items',
            })
            .exactOptional(),
          kill_streaks: z
            .object({})
            .meta({ description: "Object containing information about the player's killstreaks" })
            .exactOptional(),
          killed: z
            .object({})
            .meta({
              description: 'Object containing information about what units the player killed',
            })
            .exactOptional(),
          killed_by: z
            .object({})
            .meta({ description: 'Object containing information about who killed the player' })
            .exactOptional(),
          kills: z.int().meta({ description: 'Number of kills' }).exactOptional(),
          kills_log: z
            .array(
              z.object({
                time: z
                  .int()
                  .meta({ description: 'Time in seconds the player killed the hero' })
                  .exactOptional(),
                key: z.string().meta({ description: 'Hero killed' }).exactOptional(),
              }),
            )
            .meta({
              description:
                'Array containing information on which hero the player killed at what time',
            })
            .exactOptional(),
          assists_log: z
            .array(
              z.object({
                time: z
                  .int()
                  .meta({ description: 'Time in seconds of the death the player was credited for' })
                  .exactOptional(),
                key: z
                  .string()
                  .meta({
                    description:
                      "Hero that died. Usually an enemy; the game also credits some assists on a death on the player's own side",
                  })
                  .exactOptional(),
                ambiguous: z
                  .boolean()
                  .meta({
                    description:
                      "Present and true when two heroes died on the same tick and the replay doesn't tell which of them the assist was for, so the hero named in key is one of them rather than a certainty. Only seen on old replays that predate the combat log assist list",
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                'Array containing information on which hero the player assisted in killing at what time. Only present for matches parsed after the field was added',
            })
            .exactOptional(),
          deaths_log: z
            .array(
              z.object({
                time: z
                  .int()
                  .meta({ description: 'Time in seconds the player died' })
                  .exactOptional(),
                key: z.string().meta({ description: 'Name of the killing unit' }).exactOptional(),
                gold_lost: z
                  .int()
                  .meta({
                    description:
                      'Gold the player lost to this death. Sums to the negative gold_reasons bucket 1',
                  })
                  .exactOptional(),
                gold_fed: z
                  .int()
                  .meta({
                    description:
                      "Gold the enemy team collected for this kill, split between the killer and the assisters. Sums to the enemy's gold_reasons bucket 12, and is larger than gold_lost because the bounty is not what the victim drops. 0 for deaths that pay no bounty, such as a suicide or a death with no enemy hero in range",
                  })
                  .exactOptional(),
                gold_fed_shared: z
                  .boolean()
                  .meta({
                    description:
                      'Present and true when another death on the same side claimed the same payout, so one of the two entries carries all of it and the other carries 0. Their sum is still what that side fed, but neither number stands on its own',
                  })
                  .exactOptional(),
                time_dead: z
                  .int()
                  .meta({
                    description:
                      'Seconds spent dead after this death. Absent if the match ended before the respawn',
                  })
                  .exactOptional(),
              }),
            )
            .meta({
              description:
                "Array containing information on the player's deaths: when they died, to whom, the gold lost, the gold the enemy collected and the time spent dead. Only present for matches parsed after the field was added",
            })
            .exactOptional(),
          lane_pos: z
            .object({})
            .meta({ description: 'Object containing information on lane position' })
            .exactOptional(),
          last_hits: z.int().meta({ description: 'Number of last hits' }).exactOptional(),
          leaver_status: z
            .int()
            .meta({
              description:
                "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
            })
            .exactOptional(),
          level: z.int().meta({ description: 'Level at the end of the game' }).exactOptional(),
          lh_t: z
            .array(z.int())
            .meta({ description: 'Array describing last hits at each minute in the game' })
            .exactOptional(),
          life_state: z.object({}).meta({ description: 'life_state' }).exactOptional(),
          max_hero_hit: z
            .object({})
            .meta({
              description:
                'Object with information on the highest damage instance the player inflicted',
            })
            .exactOptional(),
          multi_kills: z
            .object({})
            .meta({
              description:
                'Object with information on the number of the number of multikills the player had',
            })
            .exactOptional(),
          obs: z
            .object({})
            .meta({
              description:
                'Object with information on where the player placed observer wards. The location takes the form (outer number, inner number) and are from ~64-192.',
            })
            .exactOptional(),
          obs_left_log: z.array(z.object({})).meta({ description: 'obs_left_log' }).exactOptional(),
          obs_log: z
            .array(z.object({}))
            .meta({
              description:
                'Object containing information on when and where the player placed observer wards',
            })
            .exactOptional(),
          obs_placed: z
            .int()
            .meta({ description: 'Total number of observer wards placed' })
            .exactOptional(),
          party_id: z.int().meta({ description: 'party_id' }).exactOptional(),
          permanent_buffs: z
            .array(z.object({}))
            .meta({
              description:
                'Array describing permanent buffs the player had at the end of the game. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/permanent_buffs.json',
            })
            .exactOptional(),
          hero_variant: z
            .int()
            .meta({
              description:
                '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
            })
            .exactOptional(),
          pings: z.int().meta({ description: 'Total number of pings' }).exactOptional(),
          purchase: z
            .object({})
            .meta({
              description: 'Object containing information on the items the player purchased',
            })
            .exactOptional(),
          purchase_log: z
            .array(
              z.object({
                time: z
                  .int()
                  .meta({ description: 'Time in seconds the item was bought' })
                  .exactOptional(),
                key: z.string().meta({ description: 'String item ID' }).exactOptional(),
                charges: z.int().meta({ description: 'Integer amount of charges' }).exactOptional(),
              }),
            )
            .meta({ description: 'Object containing information on when items were purchased' })
            .exactOptional(),
          rune_pickups: z.int().meta({ description: 'Number of runes picked up' }).exactOptional(),
          runes: z
            .record(z.string(), z.int())
            .meta({ description: 'Object with information about which runes the player picked up' })
            .exactOptional(),
          runes_log: z
            .array(
              z.object({
                time: z
                  .int()
                  .meta({ description: 'Time in seconds rune picked up' })
                  .exactOptional(),
                key: z.int().meta({ description: 'key' }).exactOptional(),
              }),
            )
            .meta({ description: 'Array with information on when runes were picked up' })
            .exactOptional(),
          sen: z
            .object({})
            .meta({
              description:
                'Object with information on where sentries were placed. The location takes the form (outer number, inner number) and are from ~64-192.',
            })
            .exactOptional(),
          sen_left_log: z
            .array(z.object({}))
            .meta({
              description:
                'Array containing information on when and where the player placed sentries',
            })
            .exactOptional(),
          sen_log: z
            .array(z.object({}))
            .meta({
              description:
                'Array with information on when and where sentries were placed by the player',
            })
            .exactOptional(),
          sen_placed: z
            .int()
            .meta({ description: 'How many sentries were placed by the player' })
            .exactOptional(),
          stuns: z
            .number()
            .meta({ description: 'Total stun duration of all stuns by the player' })
            .exactOptional(),
          times: z
            .array(z.int())
            .meta({
              description:
                'Time in seconds corresponding to the time of entries of other arrays in the match.',
            })
            .exactOptional(),
          tower_damage: z
            .int()
            .meta({ description: 'Total tower damage done by the player' })
            .exactOptional(),
          xp_per_min: z
            .int()
            .meta({ description: 'Experience Per Minute obtained by the player' })
            .exactOptional(),
          xp_reasons: z
            .object({})
            .meta({
              description:
                "Object containing information on the sources of this player's experience",
            })
            .exactOptional(),
          xp_t: z
            .array(z.int())
            .meta({ description: 'Experience at each minute of the game' })
            .exactOptional(),
          personaname: z
            .string()
            .nullable()
            .meta({ description: "Player's Steam name", examples: ['420 booty wizard'] })
            .exactOptional(),
          name: z.string().nullable().meta({ description: 'name' }).exactOptional(),
          last_login: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({ description: "Time of player's last login" })
            .exactOptional(),
          radiant_win: z
            .boolean()
            .nullable()
            .meta({ description: 'Boolean indicating whether Radiant won the match' })
            .exactOptional(),
          start_time: z
            .int()
            .meta({ description: 'The Unix timestamp at which the game started' })
            .exactOptional(),
          duration: z
            .int()
            .meta({ description: 'Duration of the game in seconds' })
            .exactOptional(),
          cluster: z.int().meta({ description: 'cluster' }).exactOptional(),
          lobby_type: z
            .int()
            .meta({
              description:
                'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
            })
            .exactOptional(),
          game_mode: z
            .int()
            .meta({
              description:
                'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
            })
            .exactOptional(),
          patch: z.int().meta({ description: 'Patch ID, from dotaconstants' }).exactOptional(),
          region: z
            .int()
            .meta({ description: 'Integer corresponding to the region the game was played on' })
            .exactOptional(),
          isRadiant: z
            .boolean()
            .meta({ description: 'Boolean for whether or not the player is on Radiant' })
            .exactOptional(),
          win: z
            .int()
            .meta({ description: 'Binary integer representing whether or not the player won' })
            .exactOptional(),
          lose: z
            .int()
            .meta({ description: 'Binary integer representing whether or not the player lost' })
            .exactOptional(),
          total_gold: z
            .int()
            .meta({ description: 'Total gold at the end of the game' })
            .exactOptional(),
          total_xp: z
            .int()
            .meta({ description: 'Total experience at the end of the game' })
            .exactOptional(),
          kills_per_min: z
            .number()
            .meta({ description: 'Number of kills per minute' })
            .exactOptional(),
          kda: z.number().meta({ description: 'kda' }).exactOptional(),
          abandons: z.int().meta({ description: 'abandons' }).exactOptional(),
          neutral_kills: z
            .int()
            .meta({ description: 'Total number of neutral creeps killed' })
            .exactOptional(),
          tower_kills: z
            .int()
            .meta({ description: 'Total number of tower kills the player had' })
            .exactOptional(),
          courier_kills: z
            .int()
            .meta({ description: 'Total number of courier kills the player had' })
            .exactOptional(),
          lane_kills: z
            .int()
            .meta({ description: 'Total number of lane creeps killed by the player' })
            .exactOptional(),
          hero_kills: z
            .int()
            .meta({ description: 'Total number of heroes killed by the player' })
            .exactOptional(),
          observer_kills: z
            .int()
            .meta({ description: 'Total number of observer wards killed by the player' })
            .exactOptional(),
          sentry_kills: z
            .int()
            .meta({ description: 'Total number of sentry wards killed by the player' })
            .exactOptional(),
          roshan_kills: z
            .int()
            .meta({
              description: 'Total number of roshan kills (last hit on roshan) the player had',
            })
            .exactOptional(),
          necronomicon_kills: z
            .int()
            .meta({ description: 'Total number of Necronomicon creeps killed by the player' })
            .exactOptional(),
          ancient_kills: z
            .int()
            .meta({ description: 'Total number of Ancient creeps killed by the player' })
            .exactOptional(),
          buyback_count: z
            .int()
            .meta({ description: 'Total number of buyback the player used' })
            .exactOptional(),
          observer_uses: z
            .int()
            .meta({ description: 'Number of observer wards used' })
            .exactOptional(),
          sentry_uses: z.int().meta({ description: 'Number of sentry wards used' }).exactOptional(),
          lane_efficiency: z.number().meta({ description: 'lane_efficiency' }).exactOptional(),
          lane_efficiency_pct: z
            .number()
            .meta({ description: 'lane_efficiency_pct' })
            .exactOptional(),
          lane: z
            .int()
            .nullable()
            .meta({ description: 'Integer referring to which lane the hero laned in' })
            .exactOptional(),
          lane_role: z.int().nullable().meta({ description: 'lane_role' }).exactOptional(),
          is_roaming: z
            .boolean()
            .nullable()
            .meta({ description: 'Boolean referring to whether or not the player roamed' })
            .exactOptional(),
          position_est: z
            .int()
            .nullable()
            .meta({
              description:
                'Estimated position (1-5) of the player within their team, from early farm priority and lane data. Only present on parsed matches',
            })
            .exactOptional(),
          purchase_time: z
            .object({})
            .meta({
              description: 'Object with information on when the player last purchased an item',
            })
            .exactOptional(),
          first_purchase_time: z
            .object({})
            .meta({
              description: 'Object with information on when the player first puchased an item',
            })
            .exactOptional(),
          item_win: z
            .object({})
            .meta({ description: 'Object with information on whether or not the item won' })
            .exactOptional(),
          item_usage: z
            .object({})
            .meta({
              description:
                'Object containing binary integers the tell whether the item was purchased by the player (note: this is always 1)',
            })
            .exactOptional(),
          purchase_tpscroll: z
            .int()
            .meta({ description: 'Total number of TP scrolls purchased by the player' })
            .exactOptional(),
          actions_per_min: z.int().meta({ description: 'Actions per minute' }).exactOptional(),
          life_state_dead: z.int().meta({ description: 'life_state_dead' }).exactOptional(),
          rank_tier: z
            .int()
            .meta({
              description:
                'The rank tier of the player. Tens place indicates rank, ones place indicates stars.',
            })
            .exactOptional(),
          cosmetics: z
            .array(
              z.object({
                item_id: z.int().exactOptional(),
                name: z.string().nullable().meta({ description: 'name' }).exactOptional(),
                prefab: z.string().exactOptional(),
                creation_date: z.iso.datetime({ offset: true }).nullable().exactOptional(),
                image_inventory: z.string().nullable().exactOptional(),
                image_path: z.string().nullable().exactOptional(),
                item_description: z.string().nullable().exactOptional(),
                item_name: z.string().exactOptional(),
                item_rarity: z.string().nullable().exactOptional(),
                item_type_name: z.string().nullable().exactOptional(),
                used_by_heroes: z.string().nullable().exactOptional(),
              }),
            )
            .meta({ description: 'cosmetics' })
            .exactOptional(),
          benchmarks: z
            .object({})
            .meta({
              description:
                'Object containing information on certain benchmarks like GPM, XPM, KDA, tower damage, etc',
            })
            .exactOptional(),
          neutral_tokens_log: z
            .array(
              z.object({
                time: z
                  .int()
                  .meta({ description: 'Time in seconds at which the token was dropped' })
                  .exactOptional(),
                key: z.string().meta({ description: 'Type of token dropped' }).exactOptional(),
              }),
            )
            .meta({ description: 'Object containing information on neutral tokens drops' })
            .exactOptional(),
          neutral_item_history: z
            .array(
              z.object({
                time: z
                  .int()
                  .meta({ description: 'Time in seconds at which the item was crafted' })
                  .exactOptional(),
                item_neutral: z.string().meta({ description: 'Neutral item name' }).exactOptional(),
                item_neutral_enhancement: z
                  .string()
                  .meta({ description: 'Neutral enhancement name' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Object containing information on neutral item history' })
            .exactOptional(),
        })
        .meta({ description: 'player' }),
    )
    .meta({ description: 'Array of information on individual players' })
    .exactOptional(),
  patch: z.int().meta({ description: 'Patch ID, from dotaconstants' }).exactOptional(),
  region: z
    .int()
    .meta({ description: 'Integer corresponding to the region the game was played on' })
    .exactOptional(),
  all_word_counts: z
    .object({})
    .meta({ description: "Word counts of the all chat messages in the player's games" })
    .exactOptional(),
  my_word_counts: z
    .object({})
    .meta({ description: "Word counts of the player's all chat messages" })
    .exactOptional(),
  throw: z
    .int()
    .meta({ description: "Maximum gold advantage of the player's team if they lost the match" })
    .exactOptional(),
  comeback: z
    .int()
    .meta({ description: "Maximum gold disadvantage of the player's team if they won the match" })
    .exactOptional(),
  loss: z
    .int()
    .meta({ description: "Maximum gold disadvantage of the player's team if they lost the match" })
    .exactOptional(),
  win: z
    .int()
    .meta({ description: "Maximum gold advantage of the player's team if they won the match" })
    .exactOptional(),
  replay_url: z.string().meta({ description: 'replay_url' }).exactOptional(),
  pauses: z
    .array(
      z.object({
        time: z
          .int()
          .meta({ description: 'Time in seconds at which pause started' })
          .exactOptional(),
        duration: z.int().meta({ description: 'The duration of the pause' }).exactOptional(),
      }),
    )
    .meta({
      description:
        'Array containing information about pauses during the game. Each item contains the time and duration of the pause.',
    })
    .exactOptional(),
})

export type MatchResponse = z.infer<typeof MatchResponseSchema>

export const MetadataResponseSchema = z.object({
  banner: z.object({}).nullable().meta({ description: 'banner' }).exactOptional(),
})

export type MetadataResponse = z.infer<typeof MetadataResponseSchema>

export const ParsedMatchesResponseSchema = z.object({
  match_id: z
    .int()
    .meta({ description: 'The ID number of the match assigned by Valve', examples: [3703866531] })
    .exactOptional(),
})

export type ParsedMatchesResponse = z.infer<typeof ParsedMatchesResponseSchema>

export const PlayerCountsResponseSchema = z.object({
  leaver_status: z
    .object({})
    .meta({
      description:
        "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
    })
    .exactOptional(),
  game_mode: z
    .object({})
    .meta({
      description:
        'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
    })
    .exactOptional(),
  lobby_type: z
    .object({})
    .meta({
      description:
        'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
    })
    .exactOptional(),
  lane_role: z.object({}).meta({ description: 'lane_role' }).exactOptional(),
  region: z
    .object({})
    .meta({ description: 'Integer corresponding to the region the game was played on' })
    .exactOptional(),
  patch: z.object({}).meta({ description: 'Patch ID, from dotaconstants' }).exactOptional(),
})

export type PlayerCountsResponse = z.infer<typeof PlayerCountsResponseSchema>

export const PlayerHeroesResponseSchema = z
  .object({
    hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
    last_played: z.int().meta({ description: 'last_played' }).exactOptional(),
    games: z.int().meta({ description: 'games' }).exactOptional(),
    win: z.int().meta({ description: 'win' }).exactOptional(),
    with_games: z.int().meta({ description: 'with_games' }).exactOptional(),
    with_win: z.int().meta({ description: 'with_win' }).exactOptional(),
    against_games: z.int().meta({ description: 'against_games' }).exactOptional(),
    against_win: z.int().meta({ description: 'against_win' }).exactOptional(),
  })
  .meta({ description: 'hero' })

export type PlayerHeroesResponse = z.infer<typeof PlayerHeroesResponseSchema>

export const PlayerMatchesResponseSchema = z
  .object({
    match_id: z
      .int()
      .meta({ description: 'The ID number of the match assigned by Valve', examples: [3703866531] })
      .exactOptional(),
    player_slot: z
      .int()
      .nullable()
      .meta({ description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire' })
      .exactOptional(),
    radiant_win: z
      .boolean()
      .nullable()
      .meta({ description: 'Boolean indicating whether Radiant won the match' })
      .exactOptional(),
    duration: z.int().meta({ description: 'Duration of the game in seconds' }).exactOptional(),
    game_mode: z
      .int()
      .meta({
        description:
          'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
      })
      .exactOptional(),
    lobby_type: z
      .int()
      .meta({
        description:
          'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
      })
      .exactOptional(),
    hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
    start_time: z
      .int()
      .meta({ description: 'The Unix timestamp at which the game started' })
      .exactOptional(),
    version: z.int().nullable().meta({ description: 'version' }).exactOptional(),
    kills: z
      .int()
      .meta({ description: 'Total kills the player had at the end of the game' })
      .exactOptional(),
    deaths: z
      .int()
      .meta({ description: 'Total deaths the player had at the end of the game' })
      .exactOptional(),
    assists: z
      .int()
      .meta({ description: 'Total assists the player had at the end of the game' })
      .exactOptional(),
    skill: z
      .int()
      .nullable()
      .meta({ description: 'Skill bracket assigned by Valve (Normal, High, Very High)' })
      .exactOptional(),
    average_rank: z
      .int()
      .nullable()
      .meta({ description: 'Average rank of players with public match data' })
      .exactOptional(),
    leaver_status: z
      .int()
      .meta({
        description:
          "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
      })
      .exactOptional(),
    party_size: z
      .int()
      .nullable()
      .meta({ description: "Size of the player's party" })
      .exactOptional(),
    hero_variant: z
      .int()
      .meta({
        description:
          '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
      })
      .exactOptional(),
  })
  .meta({ description: 'Object containing information on the match' })

export type PlayerMatchesResponse = z.infer<typeof PlayerMatchesResponseSchema>

export const PlayerObjectResponseSchema = z.object({
  account_id: z.int().meta({ description: 'The player account ID' }).exactOptional(),
  steamid: z.string().meta({ description: "Player's steam identifier" }).exactOptional(),
  avatar: z.string().meta({ description: 'Steam picture URL (small picture)' }).exactOptional(),
  avatarmedium: z
    .string()
    .meta({ description: 'Steam picture URL (medium picture)' })
    .exactOptional(),
  avatarfull: z.string().meta({ description: 'Steam picture URL (full picture)' }).exactOptional(),
  profileurl: z.string().meta({ description: 'Steam profile URL' }).exactOptional(),
  personaname: z
    .string()
    .nullable()
    .meta({ description: "Player's Steam name", examples: ['420 booty wizard'] })
    .exactOptional(),
  last_login: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Date and time of last login to OpenDota' })
    .exactOptional(),
  full_history_time: z.iso
    .datetime({ offset: true })
    .meta({ description: "Date and time of last request to refresh player's match history" })
    .exactOptional(),
  cheese: z
    .int()
    .meta({ description: 'Amount of dollars the player has donated to OpenDota' })
    .exactOptional(),
  fh_unavailable: z
    .boolean()
    .meta({ description: "Whether the refresh of player' match history failed" })
    .exactOptional(),
  loccountrycode: z
    .string()
    .meta({ description: "Player's country identifier, e.g. US" })
    .exactOptional(),
  name: z.string().meta({ description: "Verified player name, e.g. 'Miracle-'" }).exactOptional(),
  country_code: z.string().meta({ description: "Player's country code" }).exactOptional(),
  fantasy_role: z
    .int()
    .meta({ description: "Player's ingame role (core: 1 or support: 2)" })
    .exactOptional(),
  team_id: z.int().meta({ description: "Player's team identifier" }).exactOptional(),
  team_name: z
    .string()
    .nullable()
    .meta({ description: 'Team name', examples: ['Newbee'] })
    .exactOptional(),
  team_tag: z
    .string()
    .meta({ description: "Player's team shorthand tag, e.g. 'EG'" })
    .exactOptional(),
  is_locked: z.boolean().meta({ description: 'Whether the roster lock is active' }).exactOptional(),
  is_pro: z
    .boolean()
    .meta({ description: 'Whether the player is professional or not' })
    .exactOptional(),
  locked_until: z.int().meta({ description: 'When the roster lock will end' }).exactOptional(),
  computed_mmr: z
    .int()
    .nullable()
    .meta({ description: 'Rating estimate based on ranked matches' })
    .exactOptional(),
})

export type PlayerObjectResponse = z.infer<typeof PlayerObjectResponseSchema>

export const HeroPlayersResponseSchema = z.object({
  account_id: z.int().meta({ description: 'The player account ID' }).exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: "Verified player name, e.g. 'Miracle-'" })
    .exactOptional(),
  team_id: z.int().nullable().meta({ description: "Player's team identifier" }).exactOptional(),
  team_name: z
    .string()
    .nullable()
    .meta({ description: 'Team name', examples: ['Newbee'] })
    .exactOptional(),
  team_tag: z
    .string()
    .nullable()
    .meta({ description: "Player's team shorthand tag, e.g. 'EG'" })
    .exactOptional(),
  games_played: z.int().meta({ description: 'Number of games played' }).exactOptional(),
  wins: z.int().meta({ description: 'Number of games won' }).exactOptional(),
})

export type HeroPlayersResponse = z.infer<typeof HeroPlayersResponseSchema>

export const PlayerPeersResponseSchema = z.object({
  account_id: z.int().meta({ description: 'The player account ID' }).exactOptional(),
  last_played: z.int().meta({ description: 'last_played' }).exactOptional(),
  win: z.int().meta({ description: 'win' }).exactOptional(),
  games: z.int().meta({ description: 'games' }).exactOptional(),
  with_win: z.int().meta({ description: 'with_win' }).exactOptional(),
  with_games: z.int().meta({ description: 'with_games' }).exactOptional(),
  against_win: z.int().meta({ description: 'against_win' }).exactOptional(),
  against_games: z.int().meta({ description: 'against_games' }).exactOptional(),
  with_gpm_sum: z.int().meta({ description: 'with_gpm_sum' }).exactOptional(),
  with_xpm_sum: z.int().meta({ description: 'with_xpm_sum' }).exactOptional(),
  personaname: z
    .string()
    .nullable()
    .meta({ description: "Player's Steam name", examples: ['420 booty wizard'] })
    .exactOptional(),
  name: z.string().nullable().meta({ description: 'name' }).exactOptional(),
  is_contributor: z.boolean().meta({ description: 'is_contributor' }).exactOptional(),
  is_subscriber: z.boolean().meta({ description: 'is_subscriber' }).exactOptional(),
  last_login: z.string().nullable().meta({ description: 'last_login' }).exactOptional(),
  avatar: z.string().nullable().meta({ description: 'avatar' }).exactOptional(),
  avatarfull: z.string().nullable().meta({ description: 'avatarfull' }).exactOptional(),
})

export type PlayerPeersResponse = z.infer<typeof PlayerPeersResponseSchema>

export const PlayerProsResponseSchema = z.object({
  account_id: z.int().meta({ description: 'The player account ID' }).exactOptional(),
  name: z.string().nullable().meta({ description: 'name' }).exactOptional(),
  country_code: z.string().meta({ description: 'country_code' }).exactOptional(),
  fantasy_role: z.int().meta({ description: 'fantasy_role' }).exactOptional(),
  team_id: z.int().meta({ description: 'team_id' }).exactOptional(),
  team_name: z
    .string()
    .nullable()
    .meta({ description: 'Team name', examples: ['Newbee'] })
    .exactOptional(),
  team_tag: z.string().nullable().meta({ description: 'team_tag' }).exactOptional(),
  is_locked: z.boolean().meta({ description: 'is_locked' }).exactOptional(),
  is_pro: z.boolean().meta({ description: 'is_pro' }).exactOptional(),
  locked_until: z.int().nullable().meta({ description: 'locked_until' }).exactOptional(),
  steamid: z.string().nullable().meta({ description: 'steamid' }).exactOptional(),
  avatar: z.string().nullable().meta({ description: 'avatar' }).exactOptional(),
  avatarmedium: z.string().nullable().meta({ description: 'avatarmedium' }).exactOptional(),
  avatarfull: z.string().nullable().meta({ description: 'avatarfull' }).exactOptional(),
  profileurl: z.string().nullable().meta({ description: 'profileurl' }).exactOptional(),
  last_login: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'last_login' })
    .exactOptional(),
  full_history_time: z.iso
    .datetime({ offset: true })
    .nullable()
    .meta({ description: 'full_history_time' })
    .exactOptional(),
  cheese: z.int().nullable().meta({ description: 'cheese' }).exactOptional(),
  fh_unavailable: z.boolean().nullable().meta({ description: 'fh_unavailable' }).exactOptional(),
  loccountrycode: z.string().nullable().meta({ description: 'loccountrycode' }).exactOptional(),
  last_played: z.int().nullable().meta({ description: 'last_played' }).exactOptional(),
  win: z.int().meta({ description: 'win' }).exactOptional(),
  games: z.int().meta({ description: 'games' }).exactOptional(),
  with_win: z.int().meta({ description: 'with_win' }).exactOptional(),
  with_games: z.int().meta({ description: 'with_games' }).exactOptional(),
  against_win: z.int().meta({ description: 'against_win' }).exactOptional(),
  against_games: z.int().meta({ description: 'against_games' }).exactOptional(),
  with_gpm_sum: z.int().nullable().meta({ description: 'with_gpm_sum' }).exactOptional(),
  with_xpm_sum: z.int().nullable().meta({ description: 'with_xpm_sum' }).exactOptional(),
})

export type PlayerProsResponse = z.infer<typeof PlayerProsResponseSchema>

export const PlayerRankingsResponseSchema = z.object({
  hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
  score: z.number().meta({ description: 'Hero score' }).exactOptional(),
  percent_rank: z.number().meta({ description: 'percent_rank' }).exactOptional(),
  card: z.int().meta({ description: 'numeric_rank' }).exactOptional(),
})

export type PlayerRankingsResponse = z.infer<typeof PlayerRankingsResponseSchema>

export const PlayerRatingsResponseSchema = z.object({
  account_id: z.int().meta({ description: 'The player account ID' }).exactOptional(),
  match_id: z
    .int()
    .meta({ description: 'The ID number of the match assigned by Valve', examples: [3703866531] })
    .exactOptional(),
  rank_tier: z.int().meta({ description: 'Rank tier/medal of the player' }).exactOptional(),
  time: z.int().meta({ description: 'time' }).exactOptional(),
})

export type PlayerRatingsResponse = z.infer<typeof PlayerRatingsResponseSchema>

export const PlayerRecentMatchesResponseSchema = z
  .object({
    match_id: z
      .int()
      .meta({ description: 'The ID number of the match assigned by Valve', examples: [3703866531] })
      .exactOptional(),
    player_slot: z
      .int()
      .nullable()
      .meta({ description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire' })
      .exactOptional(),
    radiant_win: z
      .boolean()
      .nullable()
      .meta({ description: 'Boolean indicating whether Radiant won the match' })
      .exactOptional(),
    duration: z.int().meta({ description: 'Duration of the game in seconds' }).exactOptional(),
    game_mode: z
      .int()
      .meta({
        description:
          'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
      })
      .exactOptional(),
    lobby_type: z
      .int()
      .meta({
        description:
          'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
      })
      .exactOptional(),
    hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
    start_time: z
      .int()
      .meta({ description: 'The Unix timestamp at which the game started' })
      .exactOptional(),
    version: z.int().nullable().meta({ description: 'version' }).exactOptional(),
    kills: z
      .int()
      .meta({ description: 'Total kills the player had at the end of the match' })
      .exactOptional(),
    deaths: z
      .int()
      .meta({ description: 'Total deaths the player had at the end of the match' })
      .exactOptional(),
    assists: z
      .int()
      .meta({ description: 'Total assists the player had at the end of the match' })
      .exactOptional(),
    skill: z
      .int()
      .nullable()
      .meta({
        description:
          'Skill bracket assigned by Valve (Normal, High, Very High). If the skill is unknown, will return null.',
      })
      .exactOptional(),
    average_rank: z
      .int()
      .nullable()
      .meta({ description: 'Average rank of players with public match data' })
      .exactOptional(),
    xp_per_min: z
      .int()
      .meta({ description: 'Experience Per Minute obtained by the player' })
      .exactOptional(),
    gold_per_min: z
      .int()
      .meta({ description: 'Average gold per minute of the player' })
      .exactOptional(),
    hero_damage: z.int().meta({ description: 'Total hero damage to enemy heroes' }).exactOptional(),
    hero_healing: z.int().meta({ description: 'Total healing of ally heroes' }).exactOptional(),
    last_hits: z
      .int()
      .meta({ description: 'Total last hits the player had at the end of the match' })
      .exactOptional(),
    lane: z
      .int()
      .nullable()
      .meta({
        description: 'Integer corresponding to which lane the player laned in for the match',
      })
      .exactOptional(),
    lane_role: z.int().nullable().meta({ description: 'lane_role' }).exactOptional(),
    is_roaming: z
      .boolean()
      .nullable()
      .meta({ description: 'Boolean describing whether or not the player roamed' })
      .exactOptional(),
    cluster: z.int().meta({ description: 'cluster' }).exactOptional(),
    leaver_status: z
      .int()
      .meta({
        description:
          "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
      })
      .exactOptional(),
    party_size: z
      .int()
      .nullable()
      .meta({ description: 'Size of the players party. If not in a party, will return 1.' })
      .exactOptional(),
    hero_variant: z
      .int()
      .meta({
        description:
          '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
      })
      .exactOptional(),
  })
  .meta({ description: 'match' })

export type PlayerRecentMatchesResponse = z.infer<typeof PlayerRecentMatchesResponseSchema>

export const PlayersResponseSchema = z.object({
  rank_tier: z
    .number()
    .nullable()
    .meta({ description: "The player's Dota medal/rank" })
    .exactOptional(),
  leaderboard_rank: z
    .number()
    .nullable()
    .meta({ description: "The player's rank on the Dota leaderboard (if Immortal)" })
    .exactOptional(),
  computed_mmr: z
    .number()
    .nullable()
    .meta({ description: 'Rating estimate based on ranked matches' })
    .exactOptional(),
  computed_mmr_turbo: z
    .int()
    .nullable()
    .meta({ description: 'Rating estimate based on turbo matches' })
    .exactOptional(),
  aliases: z
    .array(
      z.object({
        personaname: z
          .string()
          .meta({ description: 'The name used by the player' })
          .exactOptional(),
        name_since: z
          .string()
          .meta({ description: 'The date the name was used since' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'List of names the player has used on Steam' })
    .exactOptional(),
  profile: z
    .object({
      account_id: z.int().meta({ description: 'The player account ID' }).exactOptional(),
      personaname: z
        .string()
        .nullable()
        .meta({ description: "Player's Steam name", examples: ['420 booty wizard'] })
        .exactOptional(),
      name: z.string().nullable().meta({ description: 'name' }).exactOptional(),
      plus: z
        .boolean()
        .meta({ description: 'Boolean indicating status of current Dota Plus subscription' })
        .exactOptional(),
      cheese: z.int().nullable().meta({ description: 'cheese' }).exactOptional(),
      steamid: z.string().nullable().meta({ description: 'steamid' }).exactOptional(),
      avatar: z.string().nullable().meta({ description: 'avatar' }).exactOptional(),
      avatarmedium: z.string().nullable().meta({ description: 'avatarmedium' }).exactOptional(),
      avatarfull: z.string().nullable().meta({ description: 'avatarfull' }).exactOptional(),
      profileurl: z.string().nullable().meta({ description: 'profileurl' }).exactOptional(),
      last_login: z.string().nullable().meta({ description: 'last_login' }).exactOptional(),
      loccountrycode: z.string().nullable().meta({ description: 'loccountrycode' }).exactOptional(),
      is_contributor: z
        .boolean()
        .default(false)
        .meta({
          description: 'Boolean indicating if the user contributed to the development of OpenDota',
        })
        .exactOptional(),
      is_subscriber: z
        .boolean()
        .default(false)
        .meta({ description: 'Boolean indicating if the user subscribed to OpenDota' })
        .exactOptional(),
    })
    .meta({ description: 'profile' })
    .exactOptional(),
})

export type PlayersResponse = z.infer<typeof PlayersResponseSchema>

export const PlayerTotalsResponseSchema = z.object({
  field: z.string().meta({ description: 'field' }).exactOptional(),
  n: z.int().meta({ description: 'number' }).exactOptional(),
  sum: z.number().meta({ description: 'sum' }).exactOptional(),
})

export type PlayerTotalsResponse = z.infer<typeof PlayerTotalsResponseSchema>

export const PlayerWardMapResponseSchema = z.object({
  obs: z.object({}).meta({ description: 'obs' }).exactOptional(),
  sen: z.object({}).meta({ description: 'sen' }).exactOptional(),
})

export type PlayerWardMapResponse = z.infer<typeof PlayerWardMapResponseSchema>

export const PlayerWinLossResponseSchema = z.object({
  win: z.int().meta({ description: 'Number of wins' }).exactOptional(),
  lose: z.int().meta({ description: 'Number of loses' }).exactOptional(),
})

export type PlayerWinLossResponse = z.infer<typeof PlayerWinLossResponseSchema>

export const PlayerWordCloudResponseSchema = z.object({
  my_word_counts: z.object({}).meta({ description: 'my_word_counts' }).exactOptional(),
  all_word_counts: z.object({}).meta({ description: 'all_word_counts' }).exactOptional(),
})

export type PlayerWordCloudResponse = z.infer<typeof PlayerWordCloudResponseSchema>

export const PublicMatchesResponseSchema = z.object({
  match_id: z
    .int()
    .meta({ description: 'The ID number of the match assigned by Valve', examples: [3703866531] })
    .exactOptional(),
  match_seq_num: z.int().meta({ description: 'match_seq_num' }).exactOptional(),
  radiant_win: z
    .boolean()
    .nullable()
    .meta({ description: 'Boolean indicating whether Radiant won the match' })
    .exactOptional(),
  start_time: z
    .int()
    .meta({ description: 'The Unix timestamp at which the game started' })
    .exactOptional(),
  duration: z.int().meta({ description: 'Duration of the game in seconds' }).exactOptional(),
  lobby_type: z.int().exactOptional(),
  game_mode: z.int().exactOptional(),
  avg_rank_tier: z.int().exactOptional(),
  num_rank_tier: z.int().exactOptional(),
  cluster: z.int().exactOptional(),
  radiant_team: z.array(z.int()).meta({ description: 'radiant_team' }).exactOptional(),
  dire_team: z.array(z.int()).meta({ description: 'dire_team' }).exactOptional(),
})

export type PublicMatchesResponse = z.infer<typeof PublicMatchesResponseSchema>

export const RankingsResponseSchema = z.object({
  hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
  rankings: z
    .array(
      z.object({
        account_id: z.int().meta({ description: 'The player account ID' }).exactOptional(),
        score: z.number().meta({ description: 'Score' }).exactOptional(),
        steamid: z.string().nullable().meta({ description: 'steamid' }).exactOptional(),
        avatar: z.string().nullable().meta({ description: 'avatar' }).exactOptional(),
        avatarmedium: z.string().nullable().meta({ description: 'avatarmedium' }).exactOptional(),
        avatarfull: z.string().nullable().meta({ description: 'avatarfull' }).exactOptional(),
        profileurl: z.string().nullable().meta({ description: 'profileurl' }).exactOptional(),
        personaname: z
          .string()
          .nullable()
          .meta({ description: "Player's Steam name", examples: ['420 booty wizard'] })
          .exactOptional(),
        last_login: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ description: 'last_login' })
          .exactOptional(),
        full_history_time: z.iso
          .datetime({ offset: true })
          .meta({ description: 'full_history_time' })
          .exactOptional(),
        cheese: z.int().nullable().meta({ description: 'cheese' }).exactOptional(),
        fh_unavailable: z
          .boolean()
          .nullable()
          .meta({ description: 'fh_unavailable' })
          .exactOptional(),
        loccountrycode: z
          .string()
          .nullable()
          .meta({ description: 'loccountrycode' })
          .exactOptional(),
        rank_tier: z.int().nullable().meta({ description: 'rank_tier' }).exactOptional(),
      }),
    )
    .meta({ description: 'rankings' })
    .exactOptional(),
})

export type RankingsResponse = z.infer<typeof RankingsResponseSchema>

export const RecordsResponseSchema = z.object({
  match_id: z
    .int()
    .meta({ description: 'The ID number of the match assigned by Valve', examples: [3703866531] })
    .exactOptional(),
  start_time: z
    .int()
    .meta({ description: 'The Unix timestamp at which the game started' })
    .exactOptional(),
  hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
  score: z.int().meta({ description: 'Record score' }).exactOptional(),
})

export type RecordsResponse = z.infer<typeof RecordsResponseSchema>

export const ScenarioItemTimingsResponseSchema = z.object({
  hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
  item: z.string().meta({ description: 'Purchased item' }).exactOptional(),
  time: z
    .int()
    .meta({ description: 'Ingame time in seconds before the item was purchased' })
    .exactOptional(),
  games: z
    .string()
    .meta({ description: 'The number of games where the hero bought this item before this time' })
    .exactOptional(),
  wins: z
    .string()
    .meta({
      description: 'The number of games won where the hero bought this item before this time',
    })
    .exactOptional(),
})

export type ScenarioItemTimingsResponse = z.infer<typeof ScenarioItemTimingsResponseSchema>

export const ScenarioLaneRolesResponseSchema = z.object({
  hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
  lane_role: z.int().meta({ description: "The hero's lane role" }).exactOptional(),
  time: z.int().meta({ description: 'Maximum game length in seconds' }).exactOptional(),
  games: z
    .string()
    .meta({ description: 'The number of games where the hero played in this lane role' })
    .exactOptional(),
  wins: z
    .string()
    .meta({ description: 'The number of games won where the hero played in this lane role' })
    .exactOptional(),
})

export type ScenarioLaneRolesResponse = z.infer<typeof ScenarioLaneRolesResponseSchema>

export const ScenarioMiscResponseSchema = z.object({
  scenario: z.string().meta({ description: "The scenario's name or description" }).exactOptional(),
  is_radiant: z
    .boolean()
    .meta({ description: 'Boolean indicating whether Radiant executed this scenario' })
    .exactOptional(),
  region: z.int().meta({ description: 'Region the game was played in' }).exactOptional(),
  games: z
    .string()
    .meta({ description: 'The number of games where this scenario occurred' })
    .exactOptional(),
  wins: z
    .string()
    .meta({ description: 'The number of games won where this scenario occured' })
    .exactOptional(),
})

export type ScenarioMiscResponse = z.infer<typeof ScenarioMiscResponseSchema>

export const SchemaResponseSchema = z.object({
  table_name: z.string().meta({ description: 'table_name' }).exactOptional(),
  column_name: z.string().meta({ description: 'column_name' }).exactOptional(),
  data_type: z.string().meta({ description: 'data_type' }).exactOptional(),
})

export type SchemaResponse = z.infer<typeof SchemaResponseSchema>

export const SearchResponseSchema = z.object({
  account_id: z.int().meta({ description: 'The player account ID' }).exactOptional(),
  avatarfull: z.string().nullable().meta({ description: 'avatarfull' }).exactOptional(),
  personaname: z
    .string()
    .nullable()
    .meta({ description: "Player's Steam name", examples: ['420 booty wizard'] })
    .exactOptional(),
  last_match_time: z
    .string()
    .meta({ description: 'last_match_time. May not be present or null.' })
    .exactOptional(),
  similarity: z.number().meta({ description: 'similarity' }).exactOptional(),
})

export type SearchResponse = z.infer<typeof SearchResponseSchema>

export const TeamHeroesResponseSchema = z.object({
  hero_id: z.int().meta({ description: 'The ID value of the hero played' }).exactOptional(),
  name: z
    .string()
    .meta({ description: 'Hero name', examples: ['Anti-Mage'] })
    .exactOptional(),
  games_played: z.int().meta({ description: 'Number of games played' }).exactOptional(),
  wins: z.int().meta({ description: 'Number of wins' }).exactOptional(),
})

export type TeamHeroesResponse = z.infer<typeof TeamHeroesResponseSchema>

export const TeamMatchObjectResponseSchema = z.object({
  match_id: z
    .int()
    .meta({ description: 'The ID number of the match assigned by Valve', examples: [3703866531] })
    .exactOptional(),
  radiant: z
    .boolean()
    .meta({ description: 'Whether the team/player/hero was on Radiant' })
    .exactOptional(),
  radiant_win: z
    .boolean()
    .nullable()
    .meta({ description: 'Boolean indicating whether Radiant won the match' })
    .exactOptional(),
  radiant_score: z
    .int()
    .meta({ description: 'Number of kills the Radiant team had when the match ended' })
    .exactOptional(),
  dire_score: z
    .int()
    .meta({ description: 'Number of kills the Dire team had when the match ended' })
    .exactOptional(),
  duration: z.int().meta({ description: 'Duration of the game in seconds' }).exactOptional(),
  start_time: z
    .int()
    .meta({ description: 'The Unix timestamp at which the game started' })
    .exactOptional(),
  leagueid: z
    .int()
    .meta({ description: 'Identifier for the league the match took place in' })
    .exactOptional(),
  league_name: z
    .string()
    .meta({ description: 'Name of league the match took place in' })
    .exactOptional(),
  cluster: z.int().meta({ description: 'cluster' }).exactOptional(),
  opposing_team_id: z.int().meta({ description: 'Opposing team identifier' }).exactOptional(),
  opposing_team_name: z
    .string()
    .nullable()
    .meta({ description: "Opposing team name, e.g. 'Evil Geniuses'" })
    .exactOptional(),
  opposing_team_logo: z.string().meta({ description: 'Opposing team logo url' }).exactOptional(),
})

export type TeamMatchObjectResponse = z.infer<typeof TeamMatchObjectResponseSchema>

export const TeamObjectResponseSchema = z.object({
  team_id: z.int().meta({ description: "Team's identifier" }).exactOptional(),
  rating: z.number().meta({ description: 'The Elo rating of the team' }).exactOptional(),
  wins: z.int().meta({ description: 'The number of games won by this team' }).exactOptional(),
  losses: z.int().meta({ description: 'The number of losses by this team' }).exactOptional(),
  last_match_time: z
    .int()
    .meta({ description: 'The Unix timestamp of the last match played by this team' })
    .exactOptional(),
  name: z
    .string()
    .nullable()
    .meta({ description: 'Team name', examples: ['Newbee'] })
    .exactOptional(),
  tag: z.string().meta({ description: 'The team tag/abbreviation' }).exactOptional(),
})

export type TeamObjectResponse = z.infer<typeof TeamObjectResponseSchema>

export const TeamPlayersResponseSchema = z.object({
  account_id: z.int().meta({ description: 'The player account ID' }).exactOptional(),
  name: z.string().nullable().meta({ description: 'name' }).exactOptional(),
  games_played: z.int().meta({ description: 'Number of games played' }).exactOptional(),
  wins: z.int().meta({ description: 'Number of wins' }).exactOptional(),
  is_current_team_member: z
    .boolean()
    .meta({ description: 'If this player is on the current roster' })
    .exactOptional(),
})

export type TeamPlayersResponse = z.infer<typeof TeamPlayersResponseSchema>

export const HeroIdPathParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const LeagueIdPathParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const MatchIdParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const LessThanMatchIdParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const MinRankParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const MaxRankParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const AccountIdParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const FieldParamParamsSchema = z.string()
export const ProjectParamParamsSchema = z.string()
export const LimitParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const OffsetParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const WinParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const PatchParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const GameModeParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const LobbyTypeParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const RegionParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const DateParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const LaneRoleParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const HeroIdParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const IsRadiantParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const IncludedAccountIdParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const ExcludedAccountIdParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const WithHeroIdParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const AgainstHeroIdParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const SignificantParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const HavingParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const SortParamParamsSchema = z.string()
export const ScenarioParamParamsSchema = z.string()
export const TeamIdPathParamParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)

export const ApiKeySecurityScheme = {
  type: 'apiKey',
  name: 'api_key',
  description:
    'Use an API key to remove monthly call limits and to receive higher rate limits. [Learn more and get your API key](https://www.opendota.com/api-keys).\n        Usage example: https://api.opendota.com/api/matches/271145478?api_key=YOUR-API-KEY\n        \n        API key can also be sent using the authorization header "Authorization: Bearer YOUR-API-KEY"\n        ',
  in: 'query',
}

export const getMatchesMatchIdHandler = defineHandler({
  param: z.object({
    match_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getPlayersAccountIdHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getPlayersAccountIdWlHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    win: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    patch: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    game_mode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lobby_type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    date: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lane_role: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_radiant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    included_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    excluded_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    with_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    against_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    significant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    having: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getPlayersAccountIdRecentMatchesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getPlayersAccountIdMatchesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    win: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    patch: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    game_mode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lobby_type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    date: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lane_role: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_radiant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    included_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    excluded_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    with_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    against_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    significant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    having: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
    project: z.string().exactOptional(),
  }),
})

export const getPlayersAccountIdHeroesHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    win: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    patch: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    game_mode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lobby_type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    date: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lane_role: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_radiant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    included_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    excluded_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    with_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    against_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    significant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    having: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getPlayersAccountIdPeersHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    win: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    patch: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    game_mode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lobby_type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    date: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lane_role: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_radiant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    included_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    excluded_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    with_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    against_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    significant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    having: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getPlayersAccountIdProsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    win: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    patch: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    game_mode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lobby_type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    date: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lane_role: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_radiant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    included_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    excluded_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    with_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    against_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    significant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    having: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getPlayersAccountIdTotalsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    win: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    patch: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    game_mode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lobby_type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    date: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lane_role: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_radiant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    included_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    excluded_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    with_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    against_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    significant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    having: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getPlayersAccountIdCountsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    win: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    patch: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    game_mode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lobby_type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    date: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lane_role: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_radiant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    included_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    excluded_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    with_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    against_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    significant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    having: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getPlayersAccountIdHistogramsFieldHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    field: z.string(),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    win: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    patch: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    game_mode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lobby_type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    date: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lane_role: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_radiant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    included_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    excluded_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    with_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    against_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    significant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    having: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getPlayersAccountIdWardmapHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    win: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    patch: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    game_mode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lobby_type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    date: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lane_role: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_radiant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    included_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    excluded_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    with_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    against_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    significant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    having: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getPlayersAccountIdWordcloudHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    win: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    patch: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    game_mode: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lobby_type: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    region: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    date: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    lane_role: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    is_radiant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    included_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    excluded_account_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    with_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    against_hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    significant: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    having: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.string().exactOptional(),
  }),
})

export const getPlayersAccountIdRatingsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getPlayersAccountIdRankingsHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const postPlayersAccountIdRefreshHandler = defineHandler({
  param: z.object({
    account_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getTopPlayersHandler = defineHandler({
  query: z.object({
    turbo: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getProPlayersHandler = defineHandler({})

export const getProMatchesHandler = defineHandler({
  query: z.object({
    less_than_match_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getPublicMatchesHandler = defineHandler({
  query: z.object({
    less_than_match_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    min_rank: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    max_rank: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getParsedMatchesHandler = defineHandler({
  query: z.object({
    less_than_match_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getExplorerHandler = defineHandler({
  query: z.object({ sql: z.string().exactOptional() }),
})

export const getMetadataHandler = defineHandler({})

export const getDistributionsHandler = defineHandler({})

export const getSearchHandler = defineHandler({ query: z.object({ q: z.string() }) })

export const getRankingsHandler = defineHandler({ query: z.object({ hero_id: z.string() }) })

export const getBenchmarksHandler = defineHandler({
  query: z.object({
    hero_id: z.string(),
    bracket: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    role: z.enum(['core', 'support']).exactOptional(),
  }),
})

export const getHealthHandler = defineHandler({})

export const getRequestJobIdHandler = defineHandler({ param: z.object({ jobId: z.string() }) })

export const postRequestMatchIdHandler = defineHandler({
  param: z.object({
    match_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getFindMatchesHandler = defineHandler({
  query: z.object({
    teamA: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    teamB: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
  }),
})

export const getHeroesHandler = defineHandler({})

export const getHeroesHeroIdMatchesHandler = defineHandler({
  param: z.object({
    hero_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getHeroesHeroIdMatchupsHandler = defineHandler({
  param: z.object({
    hero_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getHeroesHeroIdDurationsHandler = defineHandler({
  param: z.object({
    hero_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getHeroesHeroIdPlayersHandler = defineHandler({
  param: z.object({
    hero_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getHeroesHeroIdItemPopularityHandler = defineHandler({
  param: z.object({
    hero_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getHeroStatsHandler = defineHandler({})

export const getLeaguesHandler = defineHandler({})

export const getLeaguesLeagueIdHandler = defineHandler({
  param: z.object({
    league_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getLeaguesLeagueIdMatchesHandler = defineHandler({
  param: z.object({
    league_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getLeaguesLeagueIdMatchIdsHandler = defineHandler({
  param: z.object({
    league_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getLeaguesLeagueIdTeamsHandler = defineHandler({
  param: z.object({
    league_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getTeamsHandler = defineHandler({
  query: z.object({
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getTeamsTeamIdHandler = defineHandler({
  param: z.object({
    team_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getTeamsTeamIdMatchesHandler = defineHandler({
  param: z.object({
    team_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getTeamsTeamIdPlayersHandler = defineHandler({
  param: z.object({
    team_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getTeamsTeamIdHeroesHandler = defineHandler({
  param: z.object({
    team_id: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
})

export const getRecordsFieldHandler = defineHandler({ param: z.object({ field: z.string() }) })

export const getLiveHandler = defineHandler({})

export const getScenariosItemTimingsHandler = defineHandler({
  query: z.object({
    item: z.string().exactOptional(),
    hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getScenariosLaneRolesHandler = defineHandler({
  query: z.object({
    lane_role: z.string().exactOptional(),
    hero_id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
})

export const getScenariosMiscHandler = defineHandler({
  query: z.object({ scenario: z.string().exactOptional() }),
})

export const getSchemaHandler = defineHandler({})

export const getConstantsResourceHandler = defineHandler({
  param: z.object({ resource: z.string() }),
})
