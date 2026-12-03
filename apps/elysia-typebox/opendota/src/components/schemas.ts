import { t } from 'elysia'

export const BenchmarksResponseSchema = t.Object(
  {
    hero_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    result: t.Optional(
      t.Object(
        {
          gold_per_min: t.Optional(
            t.Array(
              t.Object({
                percentile: t.Optional(t.Number({ description: 'percentile' })),
                value: t.Optional(t.Number({ description: 'value' })),
              }),
            ),
          ),
          xp_per_min: t.Optional(
            t.Array(
              t.Object({
                percentile: t.Optional(t.Number({ description: 'percentile' })),
                value: t.Optional(t.Number({ description: 'value' })),
              }),
            ),
          ),
          kills_per_min: t.Optional(
            t.Array(
              t.Object({
                percentile: t.Optional(t.Number({ description: 'percentile' })),
                value: t.Optional(t.Number({ description: 'value' })),
              }),
            ),
          ),
          deaths_per_min: t.Optional(
            t.Array(
              t.Object({
                percentile: t.Optional(t.Number({ description: 'percentile' })),
                value: t.Optional(t.Number({ description: 'value' })),
              }),
            ),
          ),
          assists_per_min: t.Optional(
            t.Array(
              t.Object({
                percentile: t.Optional(t.Number({ description: 'percentile' })),
                value: t.Optional(t.Number({ description: 'value' })),
              }),
            ),
          ),
          last_hits_per_min: t.Optional(
            t.Array(
              t.Object({
                percentile: t.Optional(t.Number({ description: 'percentile' })),
                value: t.Optional(t.Number({ description: 'value' })),
              }),
            ),
          ),
          denies_per_min: t.Optional(
            t.Array(
              t.Object({
                percentile: t.Optional(t.Number({ description: 'percentile' })),
                value: t.Optional(t.Number({ description: 'value' })),
              }),
            ),
          ),
          hero_damage_per_min: t.Optional(
            t.Array(
              t.Object({
                percentile: t.Optional(t.Number({ description: 'percentile' })),
                value: t.Optional(t.Number({ description: 'value' })),
              }),
            ),
          ),
          hero_healing_per_min: t.Optional(
            t.Array(
              t.Object({
                percentile: t.Optional(t.Number({ description: 'percentile' })),
                value: t.Optional(t.Number({ description: 'value' })),
              }),
            ),
          ),
          tower_damage: t.Optional(
            t.Array(
              t.Object({
                percentile: t.Optional(t.Number({ description: 'percentile' })),
                value: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'value' })),
              }),
            ),
          ),
        },
        { description: 'result' },
      ),
    ),
  },
  { title: 'BenchmarksResponse' },
)

export const DistributionsResponseSchema = t.Object(
  {
    ranks: t.Optional(
      t.Object(
        {
          rows: t.Optional(
            t.Array(
              t.Object({
                bin: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'bin' })),
                bin_name: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'bin_name' }),
                ),
                count: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'count' })),
                cumulative_sum: t.Optional(
                  t.Integer({ maximum: 9007199254740991, description: 'cumulative_sum' }),
                ),
              }),
              { description: 'rows' },
            ),
          ),
          sum: t.Optional(
            t.Object(
              { count: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'count' })) },
              { description: 'sum' },
            ),
          ),
        },
        { description: 'ranks' },
      ),
    ),
  },
  { title: 'DistributionsResponse' },
)

export const HeroDurationsResponseSchema = t.Object(
  {
    duration_bin: t.Optional(
      t.String({ description: 'Lower bound of number of seconds the match lasted' }),
    ),
    games_played: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of games played' }),
    ),
    wins: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Number of wins' })),
  },
  { title: 'HeroDurationsResponse' },
)

export const HeroItemPopularityResponseSchema = t.Object(
  {
    start_game_items: t.Optional(
      t.Object(
        {
          item: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of item bought' }),
          ),
        },
        { description: 'Items bought before game started' },
      ),
    ),
    early_game_items: t.Optional(
      t.Object(
        {
          item: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of item bought' }),
          ),
        },
        { description: 'Items bought in the first 10 min of the game, with cost at least 700' },
      ),
    ),
    mid_game_items: t.Optional(
      t.Object(
        {
          item: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of item bought' }),
          ),
        },
        { description: 'Items bought between 10 and 25 min of the game, with cost at least 2000' },
      ),
    ),
    late_game_items: t.Optional(
      t.Object(
        {
          item: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'Number of item bought' }),
          ),
        },
        { description: 'Items bought at least 25 min after game started, with cost at least 4000' },
      ),
    ),
  },
  { title: 'HeroItemPopularityResponse' },
)

export const HeroMatchupsResponseSchema = t.Object(
  {
    hero_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    games_played: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of games played' }),
    ),
    wins: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Number of games won' })),
    advantage: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Lower bound of the Wilson score interval for the win rate, as a percentage. What the hero matchups page sorts by',
      }),
    ),
  },
  { title: 'HeroMatchupsResponse' },
)

export const HeroObjectResponseSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    name: t.Optional(
      t.String({ example: 'npc_dota_hero_antimage', description: 'Dota hero command name' }),
    ),
    localized_name: t.Optional(t.String({ example: 'Anti-Mage', description: 'Hero name' })),
    primary_attr: t.Optional(
      t.String({ description: "Hero primary shorthand attribute name, e.g. 'agi'" }),
    ),
    attack_type: t.Optional(
      t.String({ description: "Hero attack type, either 'Melee' or 'Ranged'" }),
    ),
    roles: t.Optional(t.Array(t.String({ description: "A hero's role in the game" }))),
  },
  { title: 'HeroObjectResponse' },
)

export const HeroStatsResponseSchema = t.Object(
  {
    id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    name: t.Optional(
      t.String({ example: 'npc_dota_hero_antimage', description: 'Dota hero command name' }),
    ),
    localized_name: t.Optional(t.String({ example: 'Anti-Mage', description: 'Hero name' })),
    primary_attr: t.Optional(t.String({ description: 'primary_attr' })),
    attack_type: t.Optional(t.String({ description: 'attack_type' })),
    roles: t.Optional(t.Array(t.String(), { description: 'roles' })),
    img: t.Optional(t.String({ description: 'img' })),
    icon: t.Optional(t.String({ description: 'icon' })),
    base_health: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'base_health' })),
    base_health_regen: t.Optional(t.Number({ description: 'base_health_regen' })),
    base_mana: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'base_mana' })),
    base_mana_regen: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'base_mana_regen' }),
    ),
    base_armor: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'base_armor' })),
    base_mr: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'base_mr' })),
    base_attack_min: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'base_attack_min' }),
    ),
    base_attack_max: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'base_attack_max' }),
    ),
    base_str: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'base_str' })),
    base_agi: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'base_agi' })),
    base_int: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'base_int' })),
    str_gain: t.Optional(t.Number({ description: 'str_gain' })),
    agi_gain: t.Optional(t.Number({ description: 'agi_gain' })),
    int_gain: t.Optional(t.Number({ description: 'int_gain' })),
    attack_range: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'attack_range' })),
    projectile_speed: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'projectile_speed' }),
    ),
    attack_rate: t.Optional(t.Number({ description: 'attack_rate' })),
    base_attack_time: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'base_attack_time' }),
    ),
    attack_point: t.Optional(t.Number({ description: 'attack_point' })),
    move_speed: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'move_speed' })),
    turn_rate: t.Optional(t.Number({ description: 'turn_rate' })),
    cm_enabled: t.Optional(t.Boolean({ description: 'cm_enabled' })),
    legs: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'legs' })),
    day_vision: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'day_vision' })),
    night_vision: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'night_vision' })),
    hero_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    turbo_picks: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Picks in Turbo mode this month' }),
    ),
    turbo_wins: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Wins in Turbo mode this month' }),
    ),
    pro_ban: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'pro_ban' })),
    pro_win: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'pro_win' })),
    pro_pick: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'pro_pick' })),
    '1_pick': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Herald picks' })),
    '1_win': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Herald wins' })),
    '2_pick': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Guardian picks' })),
    '2_win': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Guardian wins' })),
    '3_pick': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Crusader picks' })),
    '3_win': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Crusader wins' })),
    '4_pick': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Archon picks' })),
    '4_win': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Archon wins' })),
    '5_pick': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Legend picks' })),
    '5_win': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Legend wins' })),
    '6_pick': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Ancient picks' })),
    '6_win': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Ancient wins' })),
    '7_pick': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Divine picks' })),
    '7_win': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Divine wins' })),
    '8_pick': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Immortal picks' })),
    '8_win': t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Immortal wins' })),
  },
  { title: 'HeroStatsResponse' },
)

export const LeagueObjectResponseSchema = t.Object(
  {
    leagueid: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'leagueid' })),
    ticket: t.Optional(t.String({ description: 'ticket' })),
    banner: t.Optional(t.String({ description: 'banner' })),
    tier: t.Optional(t.String({ description: 'tier' })),
    name: t.Optional(
      t.String({ example: 'ASUS ROG DreamLeague Season 4', description: 'League name' }),
    ),
  },
  { title: 'LeagueObjectResponse' },
)

export const MatchObjectResponseSchema = t.Object(
  {
    match_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3703866531,
        description: 'The ID number of the match assigned by Valve',
      }),
    ),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Duration of the game in seconds' }),
    ),
    start_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix timestamp at which the game started',
      }),
    ),
    radiant_team_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "The Radiant's team_id" }),
    ),
    radiant_name: t.Optional(t.String({ description: "The Radiant's team name" })),
    dire_team_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "The Dire's team_id" }),
    ),
    dire_name: t.Optional(t.String({ description: "The Dire's team name" })),
    leagueid: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Identifier for the league the match took place in',
      }),
    ),
    league_name: t.Optional(t.String({ description: 'Name of league the match took place in' })),
    series_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Identifier for the series of the match',
      }),
    ),
    series_type: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Type of series the match was' }),
    ),
    radiant_score: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of kills the Radiant team had when the match ended',
      }),
    ),
    dire_score: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of kills the Dire team had when the match ended',
      }),
    ),
    radiant_win: t.Optional(
      t.Union([
        t.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
        t.Null(),
      ]),
    ),
    radiant: t.Optional(t.Boolean({ description: 'Whether the team/player/hero was on Radiant' })),
  },
  { title: 'MatchObjectResponse' },
)

export const MatchResponseSchema = t.Object(
  {
    match_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3703866531,
        description: 'The ID number of the match assigned by Valve',
      }),
    ),
    barracks_status_dire: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Bitmask. An integer that represents a binary of which barracks are still standing. 63 would mean all barracks still stand at the end of the game.',
      }),
    ),
    barracks_status_radiant: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Bitmask. An integer that represents a binary of which barracks are still standing. 63 would mean all barracks still stand at the end of the game.',
      }),
    ),
    chat: t.Optional(
      t.Array(
        t.Object({
          time: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Time in seconds at which the message was said',
            }),
          ),
          unit: t.Optional(t.String({ description: 'Name of the player who sent the message' })),
          key: t.Optional(t.String({ description: 'The message the player sent' })),
          slot: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'slot' })),
          player_slot: t.Optional(
            t.Union([
              t.Integer({
                maximum: 9007199254740991,
                description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
              }),
              t.Null(),
            ]),
          ),
        }),
        { description: 'Array containing information on the chat of the game' },
      ),
    ),
    cluster: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'cluster' })),
    cosmetics: t.Optional(
      t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), { description: 'cosmetics' }),
    ),
    dire_score: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of kills the Dire team had when the match ended',
      }),
    ),
    draft_timings: t.Optional(
      t.Array(
        t.Object(
          {
            order: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'order' })),
            pick: t.Optional(t.Boolean({ description: 'pick' })),
            active_team: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'active_team' }),
            ),
            hero_id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The ID value of the hero played',
              }),
            ),
            player_slot: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                }),
                t.Null(),
              ]),
            ),
            extra_time: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'extra_time' }),
            ),
            total_time_taken: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'total_time_taken' }),
            ),
          },
          { description: 'draft_stage' },
        ),
        { description: 'draft_timings' },
      ),
    ),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Duration of the game in seconds' }),
    ),
    engine: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'engine' })),
    first_blood_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Time in seconds at which first blood occurred',
      }),
    ),
    game_mode: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
      }),
    ),
    human_players: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of human players in the game' }),
    ),
    leagueid: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'leagueid' })),
    lobby_type: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
      }),
    ),
    match_seq_num: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'match_seq_num' }),
    ),
    negative_votes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of negative votes the replay received in the in-game client',
      }),
    ),
    objectives: t.Optional(t.Array(t.Object({}), { description: 'objectives' })),
    picks_bans: t.Optional(
      t.Array(
        t.Object({
          is_pick: t.Optional(
            t.Boolean({ description: 'Boolean indicating whether the choice is a pick or a ban' }),
          ),
          hero_id: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The ID value of the hero played',
            }),
          ),
          team: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'The team that picked or banned the hero',
            }),
          ),
          order: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The order of the pick or ban' }),
          ),
        }),
        {
          description:
            'Array containing information on the draft. Each item contains a boolean relating to whether the choice is a pick or a ban, the hero ID, the team the picked or banned it, and the order.',
        },
      ),
    ),
    positive_votes: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of positive votes the replay received in the in-game client',
      }),
    ),
    radiant_gold_adv: t.Optional(
      t.Array(t.Number(), {
        description:
          'Array of the Radiant gold advantage at each minute in the game. A negative number means that Radiant is behind, and thus it is their gold disadvantage. ',
      }),
    ),
    radiant_score: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of kills the Radiant team had when the match ended',
      }),
    ),
    radiant_win: t.Optional(
      t.Union([
        t.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
        t.Null(),
      ]),
    ),
    radiant_xp_adv: t.Optional(
      t.Array(t.Number(), {
        description:
          'Array of the Radiant experience advantage at each minute in the game. A negative number means that Radiant is behind, and thus it is their experience disadvantage. ',
      }),
    ),
    start_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix timestamp at which the game started',
      }),
    ),
    teamfights: t.Optional(
      t.Union([t.Array(t.Object({}), { description: 'teamfights' }), t.Null()]),
    ),
    tower_status_dire: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Bitmask. An integer that represents a binary of which Dire towers are still standing.',
      }),
    ),
    tower_status_radiant: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Bitmask. An integer that represents a binary of which Radiant towers are still standing.',
      }),
    ),
    version: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Parse version, used internally by OpenDota',
      }),
    ),
    replay_salt: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'replay_salt' })),
    series_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'series_id' })),
    series_type: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'series_type' })),
    radiant_team: t.Optional(t.Object({}, { description: 'radiant_team' })),
    dire_team: t.Optional(t.Object({}, { description: 'dire_team' })),
    league: t.Optional(t.Object({}, { description: 'league' })),
    skill: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Skill bracket assigned by Valve (Normal, High, Very High)',
        }),
        t.Null(),
      ]),
    ),
    players: t.Optional(
      t.Array(
        t.Object(
          {
            match_id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                example: 3703866531,
                description: 'The ID number of the match assigned by Valve',
              }),
            ),
            player_slot: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                }),
                t.Null(),
              ]),
            ),
            ability_upgrades_arr: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description: 'An array describing how abilities were upgraded',
              }),
            ),
            ability_uses: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object containing information on how many times the played used their abilities',
                },
              ),
            ),
            ability_targets: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object containing information on who the player used their abilities on',
                },
              ),
            ),
            damage_targets: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object containing information on how and how much damage the player dealt to other heroes',
                },
              ),
            ),
            account_id: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'The player account ID' }),
            ),
            actions: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object containing information on how many and what type of actions the player issued to their hero',
                },
              ),
            ),
            additional_units: t.Optional(
              t.Union([
                t.Array(t.Object({}), {
                  description:
                    'Object containing information on additional units the player had under their control',
                }),
                t.Null(),
              ]),
            ),
            assists: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of assists the player had',
              }),
            ),
            backpack_0: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Item in backpack slot 0' }),
            ),
            backpack_1: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Item in backpack slot 1' }),
            ),
            backpack_2: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Item in backpack slot 2' }),
            ),
            buyback_log: t.Optional(
              t.Array(
                t.Object({
                  time: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Time in seconds the buyback occurred',
                    }),
                  ),
                  slot: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'slot' })),
                  player_slot: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
                { description: 'Array containing information about buybacks' },
              ),
            ),
            camps_stacked: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of camps stacked' }),
            ),
            camps_stacked_t: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  'Array containing number of camps stacked at different times of the match',
              }),
            ),
            connection_log: t.Optional(
              t.Array(
                t.Object({
                  time: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Game time in seconds the event ocurred',
                    }),
                  ),
                  event: t.Optional(t.String({ description: 'Event that occurred' })),
                  player_slot: t.Optional(
                    t.Union([
                      t.Integer({
                        maximum: 9007199254740991,
                        description:
                          'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
                      }),
                      t.Null(),
                    ]),
                  ),
                }),
                {
                  description:
                    "Array containing information about the player's disconnections and reconnections",
                },
              ),
            ),
            creeps_stacked: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of creeps stacked' }),
            ),
            damage: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object containing information about damage dealt by the player to different units',
                },
              ),
            ),
            damage_inflictor: t.Optional(
              t.Object(
                {},
                {
                  description:
                    "Object containing information about about the sources of this player's damage to heroes",
                },
              ),
            ),
            damage_inflictor_received: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object containing information about the sources of damage received by this player from heroes',
                },
              ),
            ),
            damage_taken: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object containing information about from whom the player took damage',
                },
              ),
            ),
            deaths: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of deaths' }),
            ),
            denies: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of denies' }),
            ),
            dn_t: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description: 'Array containing number of denies at different times of the match',
              }),
            ),
            gold: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Gold at the end of the game' }),
            ),
            gold_per_min: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Gold Per Minute obtained by this player',
              }),
            ),
            gold_reasons: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object containing information on how the player gainined gold over the course of the match',
                },
              ),
            ),
            gold_spent: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'How much gold the player spent',
              }),
            ),
            gold_t: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description: 'Array containing total gold at different times of the match',
              }),
            ),
            hero_damage: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Hero Damage Dealt' }),
            ),
            hero_damage_t: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  "Array containing cumulative damage dealt to enemy heroes at each minute of the match, taken from the game's own hero damage counter, the one hero_damage comes from, so the final value matches hero_damage up to the last minute boundary. Empty for replays without that counter",
              }),
            ),
            hero_healing: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Hero Healing Done' }),
            ),
            hero_healing_t: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  'Array containing cumulative healing done to other heroes at each minute of the match, as computed from the replay combat log. Follows the hero_healing scoreboard definition (self-healing excluded), so the final value matches hero_healing up to the last minute boundary',
              }),
            ),
            tower_damage_t: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  "Array containing cumulative damage dealt to towers at each minute of the match, taken from the game's own tower damage counter, the one tower_damage comes from, so the final value matches tower_damage up to the last minute boundary. Empty for replays without that counter",
              }),
            ),
            hero_hits: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object containing information on how many ticks of damages the hero inflicted with different spells and damage inflictors',
                },
              ),
            ),
            hero_id: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The ID value of the hero played',
              }),
            ),
            item_0: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: "Item in the player's first slot",
              }),
            ),
            item_1: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: "Item in the player's second slot",
              }),
            ),
            item_2: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: "Item in the player's third slot",
              }),
            ),
            item_3: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: "Item in the player's fourth slot",
              }),
            ),
            item_4: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: "Item in the player's fifth slot",
              }),
            ),
            item_5: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: "Item in the player's sixth slot",
              }),
            ),
            item_uses: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object containing information about how many times a player used items',
                },
              ),
            ),
            kill_streaks: t.Optional(
              t.Object(
                {},
                { description: "Object containing information about the player's killstreaks" },
              ),
            ),
            killed: t.Optional(
              t.Object(
                {},
                { description: 'Object containing information about what units the player killed' },
              ),
            ),
            killed_by: t.Optional(
              t.Object(
                {},
                { description: 'Object containing information about who killed the player' },
              ),
            ),
            kills: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of kills' }),
            ),
            kills_log: t.Optional(
              t.Array(
                t.Object({
                  time: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Time in seconds the player killed the hero',
                    }),
                  ),
                  key: t.Optional(t.String({ description: 'Hero killed' })),
                }),
                {
                  description:
                    'Array containing information on which hero the player killed at what time',
                },
              ),
            ),
            assists_log: t.Optional(
              t.Array(
                t.Object({
                  time: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Time in seconds of the death the player was credited for',
                    }),
                  ),
                  key: t.Optional(
                    t.String({
                      description:
                        "Hero that died. Usually an enemy; the game also credits some assists on a death on the player's own side",
                    }),
                  ),
                  ambiguous: t.Optional(
                    t.Boolean({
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
            deaths_log: t.Optional(
              t.Array(
                t.Object({
                  time: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Time in seconds the player died',
                    }),
                  ),
                  key: t.Optional(t.String({ description: 'Name of the killing unit' })),
                  gold_lost: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        'Gold the player lost to this death. Sums to the negative gold_reasons bucket 1',
                    }),
                  ),
                  gold_fed: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description:
                        "Gold the enemy team collected for this kill, split between the killer and the assisters. Sums to the enemy's gold_reasons bucket 12, and is larger than gold_lost because the bounty is not what the victim drops. 0 for deaths that pay no bounty, such as a suicide or a death with no enemy hero in range",
                    }),
                  ),
                  gold_fed_shared: t.Optional(
                    t.Boolean({
                      description:
                        'Present and true when another death on the same side claimed the same payout, so one of the two entries carries all of it and the other carries 0. Their sum is still what that side fed, but neither number stands on its own',
                    }),
                  ),
                  time_dead: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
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
            lane_pos: t.Optional(
              t.Object({}, { description: 'Object containing information on lane position' }),
            ),
            last_hits: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of last hits' }),
            ),
            leaver_status: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
              }),
            ),
            level: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Level at the end of the game' }),
            ),
            lh_t: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description: 'Array describing last hits at each minute in the game',
              }),
            ),
            life_state: t.Optional(t.Object({}, { description: 'life_state' })),
            max_hero_hit: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object with information on the highest damage instance the player inflicted',
                },
              ),
            ),
            multi_kills: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object with information on the number of the number of multikills the player had',
                },
              ),
            ),
            obs: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object with information on where the player placed observer wards. The location takes the form (outer number, inner number) and are from ~64-192.',
                },
              ),
            ),
            obs_left_log: t.Optional(t.Array(t.Object({}), { description: 'obs_left_log' })),
            obs_log: t.Optional(
              t.Array(t.Object({}), {
                description:
                  'Object containing information on when and where the player placed observer wards',
              }),
            ),
            obs_placed: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of observer wards placed',
              }),
            ),
            party_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'party_id' })),
            permanent_buffs: t.Optional(
              t.Array(t.Object({}), {
                description:
                  'Array describing permanent buffs the player had at the end of the game. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/permanent_buffs.json',
              }),
            ),
            hero_variant: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
              }),
            ),
            pings: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Total number of pings' }),
            ),
            purchase: t.Optional(
              t.Object(
                {},
                { description: 'Object containing information on the items the player purchased' },
              ),
            ),
            purchase_log: t.Optional(
              t.Array(
                t.Object({
                  time: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Time in seconds the item was bought',
                    }),
                  ),
                  key: t.Optional(t.String({ description: 'String item ID' })),
                  charges: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Integer amount of charges',
                    }),
                  ),
                }),
                { description: 'Object containing information on when items were purchased' },
              ),
            ),
            rune_pickups: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of runes picked up' }),
            ),
            runes: t.Optional(
              t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }), {
                description: 'Object with information about which runes the player picked up',
              }),
            ),
            runes_log: t.Optional(
              t.Array(
                t.Object({
                  time: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Time in seconds rune picked up',
                    }),
                  ),
                  key: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'key' })),
                }),
                { description: 'Array with information on when runes were picked up' },
              ),
            ),
            sen: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object with information on where sentries were placed. The location takes the form (outer number, inner number) and are from ~64-192.',
                },
              ),
            ),
            sen_left_log: t.Optional(
              t.Array(t.Object({}), {
                description:
                  'Array containing information on when and where the player placed sentries',
              }),
            ),
            sen_log: t.Optional(
              t.Array(t.Object({}), {
                description:
                  'Array with information on when and where sentries were placed by the player',
              }),
            ),
            sen_placed: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'How many sentries were placed by the player',
              }),
            ),
            stuns: t.Optional(
              t.Number({ description: 'Total stun duration of all stuns by the player' }),
            ),
            times: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description:
                  'Time in seconds corresponding to the time of entries of other arrays in the match.',
              }),
            ),
            tower_damage: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total tower damage done by the player',
              }),
            ),
            xp_per_min: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Experience Per Minute obtained by the player',
              }),
            ),
            xp_reasons: t.Optional(
              t.Object(
                {},
                {
                  description:
                    "Object containing information on the sources of this player's experience",
                },
              ),
            ),
            xp_t: t.Optional(
              t.Array(t.Integer({ maximum: 9007199254740991 }), {
                description: 'Experience at each minute of the game',
              }),
            ),
            personaname: t.Optional(
              t.Union([
                t.String({ example: '420 booty wizard', description: "Player's Steam name" }),
                t.Null(),
              ]),
            ),
            name: t.Optional(t.Union([t.String({ description: 'name' }), t.Null()])),
            last_login: t.Optional(
              t.Union([t.Date({ description: "Time of player's last login" }), t.Null()]),
            ),
            radiant_win: t.Optional(
              t.Union([
                t.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
                t.Null(),
              ]),
            ),
            start_time: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'The Unix timestamp at which the game started',
              }),
            ),
            duration: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Duration of the game in seconds',
              }),
            ),
            cluster: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'cluster' })),
            lobby_type: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
              }),
            ),
            game_mode: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
              }),
            ),
            patch: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Patch ID, from dotaconstants' }),
            ),
            region: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Integer corresponding to the region the game was played on',
              }),
            ),
            isRadiant: t.Optional(
              t.Boolean({ description: 'Boolean for whether or not the player is on Radiant' }),
            ),
            win: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Binary integer representing whether or not the player won',
              }),
            ),
            lose: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Binary integer representing whether or not the player lost',
              }),
            ),
            total_gold: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total gold at the end of the game',
              }),
            ),
            total_xp: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total experience at the end of the game',
              }),
            ),
            kills_per_min: t.Optional(t.Number({ description: 'Number of kills per minute' })),
            kda: t.Optional(t.Number({ description: 'kda' })),
            abandons: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'abandons' })),
            neutral_kills: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of neutral creeps killed',
              }),
            ),
            tower_kills: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of tower kills the player had',
              }),
            ),
            courier_kills: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of courier kills the player had',
              }),
            ),
            lane_kills: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of lane creeps killed by the player',
              }),
            ),
            hero_kills: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of heroes killed by the player',
              }),
            ),
            observer_kills: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of observer wards killed by the player',
              }),
            ),
            sentry_kills: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of sentry wards killed by the player',
              }),
            ),
            roshan_kills: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of roshan kills (last hit on roshan) the player had',
              }),
            ),
            necronomicon_kills: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of Necronomicon creeps killed by the player',
              }),
            ),
            ancient_kills: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of Ancient creeps killed by the player',
              }),
            ),
            buyback_count: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of buyback the player used',
              }),
            ),
            observer_uses: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Number of observer wards used',
              }),
            ),
            sentry_uses: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of sentry wards used' }),
            ),
            lane_efficiency: t.Optional(t.Number({ description: 'lane_efficiency' })),
            lane_efficiency_pct: t.Optional(t.Number({ description: 'lane_efficiency_pct' })),
            lane: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description: 'Integer referring to which lane the hero laned in',
                }),
                t.Null(),
              ]),
            ),
            lane_role: t.Optional(
              t.Union([
                t.Integer({ maximum: 9007199254740991, description: 'lane_role' }),
                t.Null(),
              ]),
            ),
            is_roaming: t.Optional(
              t.Union([
                t.Boolean({ description: 'Boolean referring to whether or not the player roamed' }),
                t.Null(),
              ]),
            ),
            position_est: t.Optional(
              t.Union([
                t.Integer({
                  maximum: 9007199254740991,
                  description:
                    'Estimated position (1-5) of the player within their team, from early farm priority and lane data. Only present on parsed matches',
                }),
                t.Null(),
              ]),
            ),
            purchase_time: t.Optional(
              t.Object(
                {},
                {
                  description: 'Object with information on when the player last purchased an item',
                },
              ),
            ),
            first_purchase_time: t.Optional(
              t.Object(
                {},
                {
                  description: 'Object with information on when the player first puchased an item',
                },
              ),
            ),
            item_win: t.Optional(
              t.Object(
                {},
                { description: 'Object with information on whether or not the item won' },
              ),
            ),
            item_usage: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object containing binary integers the tell whether the item was purchased by the player (note: this is always 1)',
                },
              ),
            ),
            purchase_tpscroll: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: 'Total number of TP scrolls purchased by the player',
              }),
            ),
            actions_per_min: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Actions per minute' }),
            ),
            life_state_dead: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'life_state_dead' }),
            ),
            rank_tier: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The rank tier of the player. Tens place indicates rank, ones place indicates stars.',
              }),
            ),
            cosmetics: t.Optional(
              t.Array(
                t.Object({
                  item_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                  name: t.Optional(t.Union([t.String({ description: 'name' }), t.Null()])),
                  prefab: t.Optional(t.String()),
                  creation_date: t.Optional(t.Union([t.Date(), t.Null()])),
                  image_inventory: t.Optional(t.Union([t.String(), t.Null()])),
                  image_path: t.Optional(t.Union([t.String(), t.Null()])),
                  item_description: t.Optional(t.Union([t.String(), t.Null()])),
                  item_name: t.Optional(t.String()),
                  item_rarity: t.Optional(t.Union([t.String(), t.Null()])),
                  item_type_name: t.Optional(t.Union([t.String(), t.Null()])),
                  used_by_heroes: t.Optional(t.Union([t.String(), t.Null()])),
                }),
                { description: 'cosmetics' },
              ),
            ),
            benchmarks: t.Optional(
              t.Object(
                {},
                {
                  description:
                    'Object containing information on certain benchmarks like GPM, XPM, KDA, tower damage, etc',
                },
              ),
            ),
            neutral_tokens_log: t.Optional(
              t.Array(
                t.Object({
                  time: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Time in seconds at which the token was dropped',
                    }),
                  ),
                  key: t.Optional(t.String({ description: 'Type of token dropped' })),
                }),
                { description: 'Object containing information on neutral tokens drops' },
              ),
            ),
            neutral_item_history: t.Optional(
              t.Array(
                t.Object({
                  time: t.Optional(
                    t.Integer({
                      maximum: 9007199254740991,
                      description: 'Time in seconds at which the item was crafted',
                    }),
                  ),
                  item_neutral: t.Optional(t.String({ description: 'Neutral item name' })),
                  item_neutral_enhancement: t.Optional(
                    t.String({ description: 'Neutral enhancement name' }),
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
    patch: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Patch ID, from dotaconstants' }),
    ),
    region: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Integer corresponding to the region the game was played on',
      }),
    ),
    all_word_counts: t.Optional(
      t.Object({}, { description: "Word counts of the all chat messages in the player's games" }),
    ),
    my_word_counts: t.Optional(
      t.Object({}, { description: "Word counts of the player's all chat messages" }),
    ),
    throw: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "Maximum gold advantage of the player's team if they lost the match",
      }),
    ),
    comeback: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "Maximum gold disadvantage of the player's team if they won the match",
      }),
    ),
    loss: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "Maximum gold disadvantage of the player's team if they lost the match",
      }),
    ),
    win: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "Maximum gold advantage of the player's team if they won the match",
      }),
    ),
    replay_url: t.Optional(t.String({ description: 'replay_url' })),
    pauses: t.Optional(
      t.Array(
        t.Object({
          time: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Time in seconds at which pause started',
            }),
          ),
          duration: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The duration of the pause' }),
          ),
        }),
        {
          description:
            'Array containing information about pauses during the game. Each item contains the time and duration of the pause.',
        },
      ),
    ),
  },
  { title: 'MatchResponse' },
)

export const MetadataResponseSchema = t.Object(
  { banner: t.Optional(t.Union([t.Object({}, { description: 'banner' }), t.Null()])) },
  { title: 'MetadataResponse' },
)

export const ParsedMatchesResponseSchema = t.Object(
  {
    match_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3703866531,
        description: 'The ID number of the match assigned by Valve',
      }),
    ),
  },
  { title: 'ParsedMatchesResponse' },
)

export const PlayerCountsResponseSchema = t.Object(
  {
    leaver_status: t.Optional(
      t.Object(
        {},
        {
          description:
            "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
        },
      ),
    ),
    game_mode: t.Optional(
      t.Object(
        {},
        {
          description:
            'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
        },
      ),
    ),
    lobby_type: t.Optional(
      t.Object(
        {},
        {
          description:
            'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
        },
      ),
    ),
    lane_role: t.Optional(t.Object({}, { description: 'lane_role' })),
    region: t.Optional(
      t.Object({}, { description: 'Integer corresponding to the region the game was played on' }),
    ),
    patch: t.Optional(t.Object({}, { description: 'Patch ID, from dotaconstants' })),
  },
  { title: 'PlayerCountsResponse' },
)

export const PlayerHeroesResponseSchema = t.Object(
  {
    hero_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    last_played: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'last_played' })),
    games: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'games' })),
    win: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'win' })),
    with_games: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'with_games' })),
    with_win: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'with_win' })),
    against_games: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'against_games' }),
    ),
    against_win: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'against_win' })),
  },
  { title: 'PlayerHeroesResponse', description: 'hero' },
)

export const PlayerMatchesResponseSchema = t.Object(
  {
    match_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3703866531,
        description: 'The ID number of the match assigned by Valve',
      }),
    ),
    player_slot: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
        }),
        t.Null(),
      ]),
    ),
    radiant_win: t.Optional(
      t.Union([
        t.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
        t.Null(),
      ]),
    ),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Duration of the game in seconds' }),
    ),
    game_mode: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
      }),
    ),
    lobby_type: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
      }),
    ),
    hero_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    start_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix timestamp at which the game started',
      }),
    ),
    version: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'version' }), t.Null()]),
    ),
    kills: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total kills the player had at the end of the game',
      }),
    ),
    deaths: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total deaths the player had at the end of the game',
      }),
    ),
    assists: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total assists the player had at the end of the game',
      }),
    ),
    skill: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Skill bracket assigned by Valve (Normal, High, Very High)',
        }),
        t.Null(),
      ]),
    ),
    average_rank: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Average rank of players with public match data',
        }),
        t.Null(),
      ]),
    ),
    leaver_status: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
      }),
    ),
    party_size: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: "Size of the player's party" }),
        t.Null(),
      ]),
    ),
    hero_variant: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
      }),
    ),
  },
  { title: 'PlayerMatchesResponse', description: 'Object containing information on the match' },
)

export const PlayerObjectResponseSchema = t.Object(
  {
    account_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The player account ID' }),
    ),
    steamid: t.Optional(t.String({ description: "Player's steam identifier" })),
    avatar: t.Optional(t.String({ description: 'Steam picture URL (small picture)' })),
    avatarmedium: t.Optional(t.String({ description: 'Steam picture URL (medium picture)' })),
    avatarfull: t.Optional(t.String({ description: 'Steam picture URL (full picture)' })),
    profileurl: t.Optional(t.String({ description: 'Steam profile URL' })),
    personaname: t.Optional(
      t.Union([
        t.String({ example: '420 booty wizard', description: "Player's Steam name" }),
        t.Null(),
      ]),
    ),
    last_login: t.Optional(t.Date({ description: 'Date and time of last login to OpenDota' })),
    full_history_time: t.Optional(
      t.Date({ description: "Date and time of last request to refresh player's match history" }),
    ),
    cheese: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Amount of dollars the player has donated to OpenDota',
      }),
    ),
    fh_unavailable: t.Optional(
      t.Boolean({ description: "Whether the refresh of player' match history failed" }),
    ),
    loccountrycode: t.Optional(t.String({ description: "Player's country identifier, e.g. US" })),
    name: t.Optional(t.String({ description: "Verified player name, e.g. 'Miracle-'" })),
    country_code: t.Optional(t.String({ description: "Player's country code" })),
    fantasy_role: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: "Player's ingame role (core: 1 or support: 2)",
      }),
    ),
    team_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "Player's team identifier" }),
    ),
    team_name: t.Optional(
      t.Union([t.String({ example: 'Newbee', description: 'Team name' }), t.Null()]),
    ),
    team_tag: t.Optional(t.String({ description: "Player's team shorthand tag, e.g. 'EG'" })),
    is_locked: t.Optional(t.Boolean({ description: 'Whether the roster lock is active' })),
    is_pro: t.Optional(t.Boolean({ description: 'Whether the player is professional or not' })),
    locked_until: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'When the roster lock will end' }),
    ),
    computed_mmr: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Rating estimate based on ranked matches',
        }),
        t.Null(),
      ]),
    ),
  },
  { title: 'PlayerObjectResponse' },
)

export const HeroPlayersResponseSchema = t.Object(
  {
    account_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The player account ID' }),
    ),
    name: t.Optional(
      t.Union([t.String({ description: "Verified player name, e.g. 'Miracle-'" }), t.Null()]),
    ),
    team_id: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: "Player's team identifier" }),
        t.Null(),
      ]),
    ),
    team_name: t.Optional(
      t.Union([t.String({ example: 'Newbee', description: 'Team name' }), t.Null()]),
    ),
    team_tag: t.Optional(
      t.Union([t.String({ description: "Player's team shorthand tag, e.g. 'EG'" }), t.Null()]),
    ),
    games_played: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of games played' }),
    ),
    wins: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Number of games won' })),
  },
  { title: 'HeroPlayersResponse' },
)

export const PlayerPeersResponseSchema = t.Object(
  {
    account_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The player account ID' }),
    ),
    last_played: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'last_played' })),
    win: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'win' })),
    games: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'games' })),
    with_win: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'with_win' })),
    with_games: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'with_games' })),
    against_win: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'against_win' })),
    against_games: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'against_games' }),
    ),
    with_gpm_sum: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'with_gpm_sum' })),
    with_xpm_sum: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'with_xpm_sum' })),
    personaname: t.Optional(
      t.Union([
        t.String({ example: '420 booty wizard', description: "Player's Steam name" }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.Union([t.String({ description: 'name' }), t.Null()])),
    is_contributor: t.Optional(t.Boolean({ description: 'is_contributor' })),
    is_subscriber: t.Optional(t.Boolean({ description: 'is_subscriber' })),
    last_login: t.Optional(t.Union([t.String({ description: 'last_login' }), t.Null()])),
    avatar: t.Optional(t.Union([t.String({ description: 'avatar' }), t.Null()])),
    avatarfull: t.Optional(t.Union([t.String({ description: 'avatarfull' }), t.Null()])),
  },
  { title: 'PlayerPeersResponse' },
)

export const PlayerProsResponseSchema = t.Object(
  {
    account_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The player account ID' }),
    ),
    name: t.Optional(t.Union([t.String({ description: 'name' }), t.Null()])),
    country_code: t.Optional(t.String({ description: 'country_code' })),
    fantasy_role: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'fantasy_role' })),
    team_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'team_id' })),
    team_name: t.Optional(
      t.Union([t.String({ example: 'Newbee', description: 'Team name' }), t.Null()]),
    ),
    team_tag: t.Optional(t.Union([t.String({ description: 'team_tag' }), t.Null()])),
    is_locked: t.Optional(t.Boolean({ description: 'is_locked' })),
    is_pro: t.Optional(t.Boolean({ description: 'is_pro' })),
    locked_until: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'locked_until' }), t.Null()]),
    ),
    steamid: t.Optional(t.Union([t.String({ description: 'steamid' }), t.Null()])),
    avatar: t.Optional(t.Union([t.String({ description: 'avatar' }), t.Null()])),
    avatarmedium: t.Optional(t.Union([t.String({ description: 'avatarmedium' }), t.Null()])),
    avatarfull: t.Optional(t.Union([t.String({ description: 'avatarfull' }), t.Null()])),
    profileurl: t.Optional(t.Union([t.String({ description: 'profileurl' }), t.Null()])),
    last_login: t.Optional(t.Union([t.Date({ description: 'last_login' }), t.Null()])),
    full_history_time: t.Optional(
      t.Union([t.Date({ description: 'full_history_time' }), t.Null()]),
    ),
    cheese: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'cheese' }), t.Null()]),
    ),
    fh_unavailable: t.Optional(t.Union([t.Boolean({ description: 'fh_unavailable' }), t.Null()])),
    loccountrycode: t.Optional(t.Union([t.String({ description: 'loccountrycode' }), t.Null()])),
    last_played: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'last_played' }), t.Null()]),
    ),
    win: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'win' })),
    games: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'games' })),
    with_win: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'with_win' })),
    with_games: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'with_games' })),
    against_win: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'against_win' })),
    against_games: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'against_games' }),
    ),
    with_gpm_sum: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'with_gpm_sum' }), t.Null()]),
    ),
    with_xpm_sum: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'with_xpm_sum' }), t.Null()]),
    ),
  },
  { title: 'PlayerProsResponse' },
)

export const PlayerRankingsResponseSchema = t.Object(
  {
    hero_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    score: t.Optional(t.Number({ description: 'Hero score' })),
    percent_rank: t.Optional(t.Number({ description: 'percent_rank' })),
    card: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'numeric_rank' })),
  },
  { title: 'PlayerRankingsResponse' },
)

export const PlayerRatingsResponseSchema = t.Object(
  {
    account_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The player account ID' }),
    ),
    match_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3703866531,
        description: 'The ID number of the match assigned by Valve',
      }),
    ),
    rank_tier: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Rank tier/medal of the player' }),
    ),
    time: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'time' })),
  },
  { title: 'PlayerRatingsResponse' },
)

export const PlayerRecentMatchesResponseSchema = t.Object(
  {
    match_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3703866531,
        description: 'The ID number of the match assigned by Valve',
      }),
    ),
    player_slot: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Which slot the player is in. 0-127 are Radiant, 128-255 are Dire',
        }),
        t.Null(),
      ]),
    ),
    radiant_win: t.Optional(
      t.Union([
        t.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
        t.Null(),
      ]),
    ),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Duration of the game in seconds' }),
    ),
    game_mode: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Integer corresponding to game mode played. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/game_mode.json',
      }),
    ),
    lobby_type: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Integer corresponding to lobby type of match. List of constants can be found here: https://github.com/odota/dotaconstants/blob/master/json/lobby_type.json',
      }),
    ),
    hero_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    start_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix timestamp at which the game started',
      }),
    ),
    version: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'version' }), t.Null()]),
    ),
    kills: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total kills the player had at the end of the match',
      }),
    ),
    deaths: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total deaths the player had at the end of the match',
      }),
    ),
    assists: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total assists the player had at the end of the match',
      }),
    ),
    skill: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Skill bracket assigned by Valve (Normal, High, Very High). If the skill is unknown, will return null.',
        }),
        t.Null(),
      ]),
    ),
    average_rank: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Average rank of players with public match data',
        }),
        t.Null(),
      ]),
    ),
    xp_per_min: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Experience Per Minute obtained by the player',
      }),
    ),
    gold_per_min: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Average gold per minute of the player',
      }),
    ),
    hero_damage: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total hero damage to enemy heroes' }),
    ),
    hero_healing: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Total healing of ally heroes' }),
    ),
    last_hits: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Total last hits the player had at the end of the match',
      }),
    ),
    lane: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Integer corresponding to which lane the player laned in for the match',
        }),
        t.Null(),
      ]),
    ),
    lane_role: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991, description: 'lane_role' }), t.Null()]),
    ),
    is_roaming: t.Optional(
      t.Union([
        t.Boolean({ description: 'Boolean describing whether or not the player roamed' }),
        t.Null(),
      ]),
    ),
    cluster: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'cluster' })),
    leaver_status: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "Integer describing whether or not the player left the game. 0: didn't leave. 1: left safely. 2+: Abandoned",
      }),
    ),
    party_size: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Size of the players party. If not in a party, will return 1.',
        }),
        t.Null(),
      ]),
    ),
    hero_variant: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          '1-indexed facet, see https://github.com/odota/dotaconstants/blob/master/build/hero_abilities.json',
      }),
    ),
  },
  { title: 'PlayerRecentMatchesResponse', description: 'match' },
)

export const PlayersResponseSchema = t.Object(
  {
    rank_tier: t.Optional(
      t.Union([t.Number({ description: "The player's Dota medal/rank" }), t.Null()]),
    ),
    leaderboard_rank: t.Optional(
      t.Union([
        t.Number({ description: "The player's rank on the Dota leaderboard (if Immortal)" }),
        t.Null(),
      ]),
    ),
    computed_mmr: t.Optional(
      t.Union([t.Number({ description: 'Rating estimate based on ranked matches' }), t.Null()]),
    ),
    computed_mmr_turbo: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Rating estimate based on turbo matches',
        }),
        t.Null(),
      ]),
    ),
    aliases: t.Optional(
      t.Array(
        t.Object({
          personaname: t.Optional(t.String({ description: 'The name used by the player' })),
          name_since: t.Optional(t.String({ description: 'The date the name was used since' })),
        }),
        { description: 'List of names the player has used on Steam' },
      ),
    ),
    profile: t.Optional(
      t.Object(
        {
          account_id: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The player account ID' }),
          ),
          personaname: t.Optional(
            t.Union([
              t.String({ example: '420 booty wizard', description: "Player's Steam name" }),
              t.Null(),
            ]),
          ),
          name: t.Optional(t.Union([t.String({ description: 'name' }), t.Null()])),
          plus: t.Optional(
            t.Boolean({
              description: 'Boolean indicating status of current Dota Plus subscription',
            }),
          ),
          cheese: t.Optional(
            t.Union([t.Integer({ maximum: 9007199254740991, description: 'cheese' }), t.Null()]),
          ),
          steamid: t.Optional(t.Union([t.String({ description: 'steamid' }), t.Null()])),
          avatar: t.Optional(t.Union([t.String({ description: 'avatar' }), t.Null()])),
          avatarmedium: t.Optional(t.Union([t.String({ description: 'avatarmedium' }), t.Null()])),
          avatarfull: t.Optional(t.Union([t.String({ description: 'avatarfull' }), t.Null()])),
          profileurl: t.Optional(t.Union([t.String({ description: 'profileurl' }), t.Null()])),
          last_login: t.Optional(t.Union([t.String({ description: 'last_login' }), t.Null()])),
          loccountrycode: t.Optional(
            t.Union([t.String({ description: 'loccountrycode' }), t.Null()]),
          ),
          is_contributor: t.Optional(
            t.Boolean({
              description:
                'Boolean indicating if the user contributed to the development of OpenDota',
              default: false,
            }),
          ),
          is_subscriber: t.Optional(
            t.Boolean({
              description: 'Boolean indicating if the user subscribed to OpenDota',
              default: false,
            }),
          ),
        },
        { description: 'profile' },
      ),
    ),
  },
  { title: 'PlayerResponse' },
)

export const PlayerTotalsResponseSchema = t.Object(
  {
    field: t.Optional(t.String({ description: 'field' })),
    n: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'number' })),
    sum: t.Optional(t.Number({ description: 'sum' })),
  },
  { title: 'PlayerTotalsResponse' },
)

export const PlayerWardMapResponseSchema = t.Object(
  {
    obs: t.Optional(t.Object({}, { description: 'obs' })),
    sen: t.Optional(t.Object({}, { description: 'sen' })),
  },
  { title: 'PlayerWardMapResponse' },
)

export const PlayerWinLossResponseSchema = t.Object(
  {
    win: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Number of wins' })),
    lose: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Number of loses' })),
  },
  { title: 'PlayerWinLossResponse' },
)

export const PlayerWordCloudResponseSchema = t.Object(
  {
    my_word_counts: t.Optional(t.Object({}, { description: 'my_word_counts' })),
    all_word_counts: t.Optional(t.Object({}, { description: 'all_word_counts' })),
  },
  { title: 'PlayerWordCloudResponse' },
)

export const PublicMatchesResponseSchema = t.Object(
  {
    match_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3703866531,
        description: 'The ID number of the match assigned by Valve',
      }),
    ),
    match_seq_num: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'match_seq_num' }),
    ),
    radiant_win: t.Optional(
      t.Union([
        t.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
        t.Null(),
      ]),
    ),
    start_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix timestamp at which the game started',
      }),
    ),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Duration of the game in seconds' }),
    ),
    lobby_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    game_mode: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    avg_rank_tier: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    num_rank_tier: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    cluster: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    radiant_team: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'radiant_team' }),
    ),
    dire_team: t.Optional(
      t.Array(t.Integer({ maximum: 9007199254740991 }), { description: 'dire_team' }),
    ),
  },
  { title: 'PublicMatchesResponse' },
)

export const RankingsResponseSchema = t.Object(
  {
    hero_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    rankings: t.Optional(
      t.Array(
        t.Object({
          account_id: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The player account ID' }),
          ),
          score: t.Optional(t.Number({ description: 'Score' })),
          steamid: t.Optional(t.Union([t.String({ description: 'steamid' }), t.Null()])),
          avatar: t.Optional(t.Union([t.String({ description: 'avatar' }), t.Null()])),
          avatarmedium: t.Optional(t.Union([t.String({ description: 'avatarmedium' }), t.Null()])),
          avatarfull: t.Optional(t.Union([t.String({ description: 'avatarfull' }), t.Null()])),
          profileurl: t.Optional(t.Union([t.String({ description: 'profileurl' }), t.Null()])),
          personaname: t.Optional(
            t.Union([
              t.String({ example: '420 booty wizard', description: "Player's Steam name" }),
              t.Null(),
            ]),
          ),
          last_login: t.Optional(t.Union([t.Date({ description: 'last_login' }), t.Null()])),
          full_history_time: t.Optional(t.Date({ description: 'full_history_time' })),
          cheese: t.Optional(
            t.Union([t.Integer({ maximum: 9007199254740991, description: 'cheese' }), t.Null()]),
          ),
          fh_unavailable: t.Optional(
            t.Union([t.Boolean({ description: 'fh_unavailable' }), t.Null()]),
          ),
          loccountrycode: t.Optional(
            t.Union([t.String({ description: 'loccountrycode' }), t.Null()]),
          ),
          rank_tier: t.Optional(
            t.Union([t.Integer({ maximum: 9007199254740991, description: 'rank_tier' }), t.Null()]),
          ),
        }),
        { description: 'rankings' },
      ),
    ),
  },
  { title: 'RankingsResponse' },
)

export const RecordsResponseSchema = t.Object(
  {
    match_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3703866531,
        description: 'The ID number of the match assigned by Valve',
      }),
    ),
    start_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix timestamp at which the game started',
      }),
    ),
    hero_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    score: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Record score' })),
  },
  { title: 'RecordsResponse' },
)

export const ScenarioItemTimingsResponseSchema = t.Object(
  {
    hero_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    item: t.Optional(t.String({ description: 'Purchased item' })),
    time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Ingame time in seconds before the item was purchased',
      }),
    ),
    games: t.Optional(
      t.String({
        description: 'The number of games where the hero bought this item before this time',
      }),
    ),
    wins: t.Optional(
      t.String({
        description: 'The number of games won where the hero bought this item before this time',
      }),
    ),
  },
  { title: 'ScenarioItemTimingsResponse' },
)

export const ScenarioLaneRolesResponseSchema = t.Object(
  {
    hero_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    lane_role: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: "The hero's lane role" }),
    ),
    time: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Maximum game length in seconds' }),
    ),
    games: t.Optional(
      t.String({ description: 'The number of games where the hero played in this lane role' }),
    ),
    wins: t.Optional(
      t.String({ description: 'The number of games won where the hero played in this lane role' }),
    ),
  },
  { title: 'ScenarioLaneRolesResponse' },
)

export const ScenarioMiscResponseSchema = t.Object(
  {
    scenario: t.Optional(t.String({ description: "The scenario's name or description" })),
    is_radiant: t.Optional(
      t.Boolean({ description: 'Boolean indicating whether Radiant executed this scenario' }),
    ),
    region: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Region the game was played in' }),
    ),
    games: t.Optional(
      t.String({ description: 'The number of games where this scenario occurred' }),
    ),
    wins: t.Optional(
      t.String({ description: 'The number of games won where this scenario occured' }),
    ),
  },
  { title: 'ScenarioMiscResponse' },
)

export const SchemaResponseSchema = t.Object(
  {
    table_name: t.Optional(t.String({ description: 'table_name' })),
    column_name: t.Optional(t.String({ description: 'column_name' })),
    data_type: t.Optional(t.String({ description: 'data_type' })),
  },
  { title: 'SchemaResponse' },
)

export const SearchResponseSchema = t.Object(
  {
    account_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The player account ID' }),
    ),
    avatarfull: t.Optional(t.Union([t.String({ description: 'avatarfull' }), t.Null()])),
    personaname: t.Optional(
      t.Union([
        t.String({ example: '420 booty wizard', description: "Player's Steam name" }),
        t.Null(),
      ]),
    ),
    last_match_time: t.Optional(
      t.String({ description: 'last_match_time. May not be present or null.' }),
    ),
    similarity: t.Optional(t.Number({ description: 'similarity' })),
  },
  { title: 'SearchResponse' },
)

export const TeamHeroesResponseSchema = t.Object(
  {
    hero_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The ID value of the hero played' }),
    ),
    name: t.Optional(t.String({ example: 'Anti-Mage', description: 'Hero name' })),
    games_played: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of games played' }),
    ),
    wins: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Number of wins' })),
  },
  { title: 'TeamHeroesResponse' },
)

export const TeamMatchObjectResponseSchema = t.Object(
  {
    match_id: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 3703866531,
        description: 'The ID number of the match assigned by Valve',
      }),
    ),
    radiant: t.Optional(t.Boolean({ description: 'Whether the team/player/hero was on Radiant' })),
    radiant_win: t.Optional(
      t.Union([
        t.Boolean({ description: 'Boolean indicating whether Radiant won the match' }),
        t.Null(),
      ]),
    ),
    radiant_score: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of kills the Radiant team had when the match ended',
      }),
    ),
    dire_score: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of kills the Dire team had when the match ended',
      }),
    ),
    duration: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Duration of the game in seconds' }),
    ),
    start_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix timestamp at which the game started',
      }),
    ),
    leagueid: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Identifier for the league the match took place in',
      }),
    ),
    league_name: t.Optional(t.String({ description: 'Name of league the match took place in' })),
    cluster: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'cluster' })),
    opposing_team_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Opposing team identifier' }),
    ),
    opposing_team_name: t.Optional(
      t.Union([t.String({ description: "Opposing team name, e.g. 'Evil Geniuses'" }), t.Null()]),
    ),
    opposing_team_logo: t.Optional(t.String({ description: 'Opposing team logo url' })),
  },
  { title: 'TeamMatchObjectResponse' },
)

export const TeamObjectResponseSchema = t.Object(
  {
    team_id: t.Optional(t.Integer({ maximum: 9007199254740991, description: "Team's identifier" })),
    rating: t.Optional(t.Number({ description: 'The Elo rating of the team' })),
    wins: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of games won by this team' }),
    ),
    losses: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of losses by this team' }),
    ),
    last_match_time: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'The Unix timestamp of the last match played by this team',
      }),
    ),
    name: t.Optional(
      t.Union([t.String({ example: 'Newbee', description: 'Team name' }), t.Null()]),
    ),
    tag: t.Optional(t.String({ description: 'The team tag/abbreviation' })),
  },
  { title: 'TeamObjectResponse' },
)

export const TeamPlayersResponseSchema = t.Object(
  {
    account_id: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The player account ID' }),
    ),
    name: t.Optional(t.Union([t.String({ description: 'name' }), t.Null()])),
    games_played: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Number of games played' }),
    ),
    wins: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Number of wins' })),
    is_current_team_member: t.Optional(
      t.Boolean({ description: 'If this player is on the current roster' }),
    ),
  },
  { title: 'TeamPlayersResponse' },
)
