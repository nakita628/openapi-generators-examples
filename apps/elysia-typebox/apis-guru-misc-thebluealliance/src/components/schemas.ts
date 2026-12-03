import { t } from 'elysia'

export const APIStatusAppVersionSchema = t.Object({
  latest_app_version: t.Integer({
    maximum: 9007199254740991,
    description: 'Internal use - Latest application version available.',
  }),
  min_app_version: t.Integer({
    maximum: 9007199254740991,
    description:
      'Internal use - Minimum application version required to correctly connect and process data.',
  }),
})

export const APIStatusSchema = t.Object({
  android: APIStatusAppVersionSchema,
  current_season: t.Integer({
    maximum: 9007199254740991,
    description: 'Year of the current FRC season.',
  }),
  down_events: t.Array(t.String(), {
    description:
      'An array of strings containing event keys of any active events that are no longer updating.',
  }),
  ios: APIStatusAppVersionSchema,
  is_datafeed_down: t.Boolean({
    description: 'True if the entire FMS API provided by FIRST is down.',
  }),
  max_season: t.Integer({
    maximum: 9007199254740991,
    description: 'Maximum FRC season year for valid queries.',
  }),
})

export const AwardRecipientSchema = t.Object(
  {
    awardee: t.Optional(
      t.String({ description: 'The name of the individual given the award. May be null.' }),
    ),
    team_key: t.Optional(
      t.String({
        description: 'The TBA team key for the team that was given the award. May be null.',
      }),
    ),
  },
  {
    description:
      'An `Award_Recipient` object represents the team and/or person who received an award at an event.',
  },
)

export const AwardSchema = t.Object({
  award_type: t.Integer({
    maximum: 9007199254740991,
    description:
      'Type of award given. See https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/award_type.py#L6',
  }),
  event_key: t.String({ description: 'The event_key of the event the award was won at.' }),
  name: t.String({
    description: 'The name of the award as provided by FIRST. May vary for the same award type.',
  }),
  recipient_list: t.Array(AwardRecipientSchema, {
    description:
      "A list of recipients of the award at the event. May have either a team_key or an awardee, both, or neither (in the case the award wasn't awarded at the event).",
  }),
  year: t.Integer({ maximum: 9007199254740991, description: 'The year this award was won.' }),
})

export const DistrictListSchema = t.Object({
  abbreviation: t.String({ description: 'The short identifier for the district.' }),
  display_name: t.String({ description: 'The long name for the district.' }),
  key: t.String({ description: 'Key for this district, e.g. `2016ne`.' }),
  year: t.Integer({ maximum: 9007199254740991, description: 'Year this district participated.' }),
})

export const DistrictRankingSchema = t.Object(
  {
    event_points: t.Optional(
      t.Array(
        t.Object({
          alliance_points: t.Integer({
            maximum: 9007199254740991,
            description: 'Points awarded for alliance selection.',
          }),
          award_points: t.Integer({
            maximum: 9007199254740991,
            description: 'Points awarded for event awards.',
          }),
          district_cmp: t.Boolean({
            description: '`true` if this event is a District Championship event.',
          }),
          elim_points: t.Integer({
            maximum: 9007199254740991,
            description: 'Points awarded for elimination match performance.',
          }),
          event_key: t.String({ description: 'TBA Event key for this event.' }),
          qual_points: t.Integer({
            maximum: 9007199254740991,
            description: 'Points awarded for qualification match performance.',
          }),
          total: t.Integer({
            maximum: 9007199254740991,
            description: 'Total points awarded at this event.',
          }),
        }),
        { description: 'List of events that contributed to the point total for the team.' },
      ),
    ),
    point_total: t.Integer({
      maximum: 9007199254740991,
      description: 'Total district points for the team.',
    }),
    rank: t.Integer({
      maximum: 9007199254740991,
      description: 'Numerical rank of the team, 1 being top rank.',
    }),
    rookie_bonus: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Any points added to a team as a result of the rookie bonus.',
      }),
    ),
    team_key: t.String({ description: 'TBA team key for the team.' }),
  },
  { description: 'Rank of a team in a district.' },
)

export const WLTRecordSchema = t.Object(
  {
    losses: t.Integer({ maximum: 9007199254740991, description: 'Number of losses.' }),
    ties: t.Integer({ maximum: 9007199254740991, description: 'Number of ties.' }),
    wins: t.Integer({ maximum: 9007199254740991, description: 'Number of wins.' }),
  },
  { description: 'A Win-Loss-Tie record for a team, or an alliance.' },
)

export const EliminationAllianceSchema = t.Object({
  backup: t.Optional(
    t.Object(
      {
        in: t.Optional(t.String({ description: 'Team key that was called in as the backup.' })),
        out: t.Optional(
          t.String({ description: 'Team key that was replaced by the backup team.' }),
        ),
      },
      { description: 'Backup team called in, may be null.' },
    ),
  ),
  declines: t.Optional(
    t.Array(t.String({ description: 'Team key that declined the alliance.' }), {
      description: 'List of teams that declined the alliance.',
    }),
  ),
  name: t.Optional(t.String({ description: 'Alliance name, may be null.' })),
  picks: t.Array(t.String({ description: 'Team key picked for the alliance.' }), {
    description: 'List of team keys picked for the alliance. First pick is captain.',
  }),
  status: t.Optional(
    t.Object({
      current_level_record: t.Optional(WLTRecordSchema),
      level: t.Optional(t.String()),
      playoff_average: t.Optional(t.Number({ format: 'double' })),
      record: t.Optional(WLTRecordSchema),
      status: t.Optional(t.String()),
    }),
  ),
})

export const WebcastSchema = t.Object({
  channel: t.String({
    description:
      'Type specific channel information. May be the YouTube stream, or Twitch channel name. In the case of iframe types, contains HTML to embed the stream in an HTML iframe.',
  }),
  date: t.Optional(
    t.String({ description: 'The date for the webcast in `yyyy-mm-dd` format. May be null.' }),
  ),
  file: t.Optional(
    t.String({
      description: 'File identification as may be required for some types. May be null.',
    }),
  ),
  type: t.UnionEnum(
    [
      'youtube',
      'twitch',
      'ustream',
      'iframe',
      'html5',
      'rtmp',
      'livestream',
      'direct_link',
      'mms',
      'justin',
      'stemtv',
      'dacast',
    ],
    {
      description: 'Type of webcast, typically descriptive of the streaming provider.',
      default: undefined,
    },
  ),
})

export const EventSchema = t.Object({
  address: t.Optional(t.String({ description: "Address of the event's venue, if available." })),
  city: t.Optional(t.String({ description: 'City, town, village, etc. the event is located in.' })),
  country: t.Optional(t.String({ description: 'Country the event is located in.' })),
  district: t.Optional(DistrictListSchema),
  division_keys: t.Optional(
    t.Array(t.String(), { description: 'An array of event keys for the divisions at this event.' }),
  ),
  end_date: t.Date({ description: 'Event end date in `yyyy-mm-dd` format.' }),
  event_code: t.String({ description: 'Event short code, as provided by FIRST.' }),
  event_type: t.Integer({
    maximum: 9007199254740991,
    description:
      'Event Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/event_type.py#L2',
  }),
  event_type_string: t.String({ description: 'Event Type, eg Regional, District, or Offseason.' }),
  first_event_code: t.Optional(
    t.String({
      description:
        'Public facing event code used by FIRST (on frc-events.firstinspires.org, for example)',
    }),
  ),
  first_event_id: t.Optional(
    t.String({
      description: 'The FIRST internal Event ID, used to link to the event on the FRC webpage.',
    }),
  ),
  gmaps_place_id: t.Optional(
    t.String({ description: 'Google Maps Place ID for the event address.' }),
  ),
  gmaps_url: t.Optional(
    t.String({ format: 'url', description: 'Link to address location on Google Maps.' }),
  ),
  key: t.String({
    description:
      'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
  }),
  lat: t.Optional(t.Number({ format: 'double', description: 'Latitude for the event address.' })),
  lng: t.Optional(t.Number({ format: 'double', description: 'Longitude for the event address.' })),
  location_name: t.Optional(
    t.String({
      description:
        'Name of the location at the address for the event, eg. Blue Alliance High School.',
    }),
  ),
  name: t.String({
    description:
      'Official name of event on record either provided by FIRST or organizers of offseason event.',
  }),
  parent_event_key: t.Optional(
    t.String({
      description:
        "The TBA Event key that represents the event's parent. Used to link back to the event from a division event. It is also the inverse relation of `divison_keys`.",
    }),
  ),
  playoff_type: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Playoff Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/playoff_type.py#L4, or null.',
    }),
  ),
  playoff_type_string: t.Optional(
    t.String({ description: 'String representation of the `playoff_type`, or null.' }),
  ),
  postal_code: t.Optional(t.String({ description: 'Postal code from the event address.' })),
  short_name: t.Optional(
    t.String({
      description:
        "Same as `name` but doesn't include event specifiers, such as 'Regional' or 'District'. May be null.",
    }),
  ),
  start_date: t.Date({ description: 'Event start date in `yyyy-mm-dd` format.' }),
  state_prov: t.Optional(t.String({ description: 'State or Province the event is located in.' })),
  timezone: t.Optional(t.String({ description: 'Timezone name.' })),
  webcasts: t.Optional(t.Array(WebcastSchema)),
  website: t.Optional(t.String({ description: "The event's website, if any." })),
  week: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        "Week of the event relative to the first official season event, zero-indexed. Only valid for Regionals, Districts, and District Championships. Null otherwise. (Eg. A season with a week 0 'preseason' event does not count, and week 1 events will show 0 here. Seasons with a week 0.5 regional event will show week 0 for those event(s) and week 1 for week 1 events and so on.)",
    }),
  ),
  year: t.Integer({ maximum: 9007199254740991, description: 'Year the event data is for.' }),
})

export const EventDistrictPointsSchema = t.Object({
  points: t.Record(
    t.String(),
    t.Object({
      alliance_points: t.Integer({
        maximum: 9007199254740991,
        description: 'Points awarded for alliance selection',
      }),
      award_points: t.Integer({
        maximum: 9007199254740991,
        description: 'Points awarded for event awards.',
      }),
      elim_points: t.Integer({
        maximum: 9007199254740991,
        description: 'Points awarded for elimination match performance.',
      }),
      qual_points: t.Integer({
        maximum: 9007199254740991,
        description: 'Points awarded for qualification match performance.',
      }),
      total: t.Integer({
        maximum: 9007199254740991,
        description: 'Total points awarded at this event.',
      }),
    }),
    {
      description:
        'Points gained for each team at the event. Stored as a key-value pair with the team key as the key, and an object describing the points as its value.',
    },
  ),
  tiebreakers: t.Optional(
    t.Record(
      t.String(),
      t.Object({
        highest_qual_scores: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
        qual_wins: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      }),
      {
        description:
          'Tiebreaker values for each team at the event. Stored as a key-value pair with the team key as the key, and an object describing the tiebreaker elements as its value.',
      },
    ),
  ),
})

export const EventInsightsSchema = t.Object(
  {
    playoff: t.Optional(
      t.Object({}, { description: 'Insights for the playoff round of an event' }),
    ),
    qual: t.Optional(
      t.Object({}, { description: 'Inights for the qualification round of an event' }),
    ),
  },
  {
    description:
      'A year-specific event insight object expressed as a JSON string, separated in to `qual` and `playoff` fields. See also Event_Insights_2016, Event_Insights_2017, etc.',
  },
)

export const EventInsights2016Schema = t.Object(
  {
    A_ChevalDeFrise: t.Array(t.Number({ format: 'float' }), {
      description:
        'For the Cheval De Frise - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    A_Portcullis: t.Array(t.Number({ format: 'float' }), {
      description:
        'For the Portcullis - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    B_Moat: t.Array(t.Number({ format: 'float' }), {
      description:
        'For the Moat - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    B_Ramparts: t.Array(t.Number({ format: 'float' }), {
      description:
        'For the Ramparts - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    C_Drawbridge: t.Array(t.Number({ format: 'float' }), {
      description:
        'For the Drawbridge - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    C_SallyPort: t.Array(t.Number({ format: 'float' }), {
      description:
        'For the Sally Port - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    D_RockWall: t.Array(t.Number({ format: 'float' }), {
      description:
        'For the Rock Wall - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    D_RoughTerrain: t.Array(t.Number({ format: 'float' }), {
      description:
        'For the Rough Terrain - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    LowBar: t.Array(t.Number({ format: 'float' }), {
      description:
        'For the Low Bar - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    average_auto_score: t.Number({ format: 'float', description: 'Average autonomous score.' }),
    average_boulder_score: t.Number({ format: 'float', description: 'Average boulder score.' }),
    average_crossing_score: t.Number({ format: 'float', description: 'Average crossing score.' }),
    average_foul_score: t.Number({ format: 'float', description: 'Average foul score.' }),
    average_high_goals: t.Number({
      format: 'float',
      description: 'Average number of high goals scored.',
    }),
    average_low_goals: t.Number({
      format: 'float',
      description: 'Average number of low goals scored.',
    }),
    average_score: t.Number({ format: 'float', description: 'Average total score.' }),
    average_tower_score: t.Number({ format: 'float', description: 'Average tower score.' }),
    average_win_margin: t.Number({ format: 'float', description: 'Average margin of victory.' }),
    average_win_score: t.Number({ format: 'float', description: 'Average winning score.' }),
    breaches: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times breached, number of opportunities to breach, and percentage.',
    }),
    captures: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times captured, number of opportunities to capture, and percentage.',
    }),
    challenges: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times challenged, number of opportunities to challenge, and percentage.',
    }),
    high_score: t.Array(t.String(), {
      description:
        'An array with three values, high score, match key from the match with the high score, and the name of the match.',
    }),
    scales: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times scaled, number of opportunities to scale, and percentage.',
    }),
  },
  { description: 'Insights for FIRST Stronghold qualification and elimination matches.' },
)

export const EventInsights2017Schema = t.Object(
  {
    average_foul_score: t.Number({ format: 'float', description: 'Average foul score.' }),
    average_fuel_points: t.Number({ format: 'float', description: 'Average fuel points scored.' }),
    average_fuel_points_auto: t.Number({
      format: 'float',
      description: 'Average fuel points scored during auto.',
    }),
    average_fuel_points_teleop: t.Number({
      format: 'float',
      description: 'Average fuel points scored during teleop.',
    }),
    average_high_goals: t.Number({
      format: 'float',
      description: 'Average points scored in the high goal.',
    }),
    average_high_goals_auto: t.Number({
      format: 'float',
      description: 'Average points scored in the high goal during auto.',
    }),
    average_high_goals_teleop: t.Number({
      format: 'float',
      description: 'Average points scored in the high goal during teleop.',
    }),
    average_low_goals: t.Number({
      format: 'float',
      description: 'Average points scored in the low goal.',
    }),
    average_low_goals_auto: t.Number({
      format: 'float',
      description: 'Average points scored in the low goal during auto.',
    }),
    average_low_goals_teleop: t.Number({
      format: 'float',
      description: 'Average points scored in the low goal during teleop.',
    }),
    average_mobility_points_auto: t.Number({
      format: 'float',
      description: 'Average mobility points scored during auto.',
    }),
    average_points_auto: t.Number({
      format: 'float',
      description: 'Average points scored during auto.',
    }),
    average_points_teleop: t.Number({
      format: 'float',
      description: 'Average points scored during teleop.',
    }),
    average_rotor_points: t.Number({
      format: 'float',
      description: 'Average rotor points scored.',
    }),
    average_rotor_points_auto: t.Number({
      format: 'float',
      description: 'Average rotor points scored during auto.',
    }),
    average_rotor_points_teleop: t.Number({
      format: 'float',
      description: 'Average rotor points scored during teleop.',
    }),
    average_score: t.Number({ format: 'float', description: 'Average score.' }),
    average_takeoff_points_teleop: t.Number({
      format: 'float',
      description: 'Average takeoff points scored during teleop.',
    }),
    average_win_margin: t.Number({ format: 'float', description: 'Average margin of victory.' }),
    average_win_score: t.Number({ format: 'float', description: 'Average winning score.' }),
    high_kpa: t.Array(t.String(), {
      description:
        'An array with three values, kPa scored, match key from the match with the high kPa, and the name of the match',
    }),
    high_score: t.Array(t.String(), {
      description:
        'An array with three values, high score, match key from the match with the high score, and the name of the match',
    }),
    kpa_achieved: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times kPa bonus achieved, number of opportunities to bonus, and percentage.',
    }),
    mobility_counts: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times mobility bonus achieved, number of opportunities to bonus, and percentage.',
    }),
    rotor_1_engaged: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times rotor 1 engaged, number of opportunities to engage, and percentage.',
    }),
    rotor_1_engaged_auto: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times rotor 1 engaged in auto, number of opportunities to engage in auto, and percentage.',
    }),
    rotor_2_engaged: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times rotor 2 engaged, number of opportunities to engage, and percentage.',
    }),
    rotor_2_engaged_auto: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times rotor 2 engaged in auto, number of opportunities to engage in auto, and percentage.',
    }),
    rotor_3_engaged: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times rotor 3 engaged, number of opportunities to engage, and percentage.',
    }),
    rotor_4_engaged: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times rotor 4 engaged, number of opportunities to engage, and percentage.',
    }),
    takeoff_counts: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times takeoff was counted, number of opportunities to takeoff, and percentage.',
    }),
    unicorn_matches: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times a unicorn match (Win + kPa & Rotor Bonuses) occured, number of opportunities to have a unicorn match, and percentage.',
    }),
  },
  { description: 'Insights for FIRST STEAMWORKS qualification and elimination matches.' },
)

export const EventInsights2018Schema = t.Object(
  {
    auto_quest_achieved: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times auto quest was completed, number of opportunities to complete the auto quest, and percentage.',
    }),
    average_boost_played: t.Number({
      format: 'float',
      description: 'Average number of boost power up scored (out of 3).',
    }),
    average_endgame_points: t.Number({ format: 'float', description: 'Average endgame points.' }),
    average_force_played: t.Number({
      format: 'float',
      description: 'Average number of force power up scored (out of 3).',
    }),
    average_foul_score: t.Number({ format: 'float', description: 'Average foul score.' }),
    average_points_auto: t.Number({
      format: 'float',
      description: 'Average points scored during auto.',
    }),
    average_points_teleop: t.Number({
      format: 'float',
      description: 'Average points scored during teleop.',
    }),
    average_run_points_auto: t.Number({
      format: 'float',
      description: 'Average mobility points scored during auto.',
    }),
    average_scale_ownership_points: t.Number({
      format: 'float',
      description: 'Average scale ownership points scored.',
    }),
    average_scale_ownership_points_auto: t.Number({
      format: 'float',
      description: 'Average scale ownership points scored during auto.',
    }),
    average_scale_ownership_points_teleop: t.Number({
      format: 'float',
      description: 'Average scale ownership points scored during teleop.',
    }),
    average_score: t.Number({ format: 'float', description: 'Average score.' }),
    average_switch_ownership_points: t.Number({
      format: 'float',
      description: 'Average switch ownership points scored.',
    }),
    average_switch_ownership_points_auto: t.Number({
      format: 'float',
      description: 'Average switch ownership points scored during auto.',
    }),
    average_switch_ownership_points_teleop: t.Number({
      format: 'float',
      description: 'Average switch ownership points scored during teleop.',
    }),
    average_vault_points: t.Number({
      format: 'float',
      description: 'Average value points scored.',
    }),
    average_win_margin: t.Number({ format: 'float', description: 'Average margin of victory.' }),
    average_win_score: t.Number({ format: 'float', description: 'Average winning score.' }),
    boost_played_counts: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times a boost power up was played, number of opportunities to play a boost power up, and percentage.',
    }),
    climb_counts: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times a climb occurred, number of opportunities to climb, and percentage.',
    }),
    face_the_boss_achieved: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times an alliance faced the boss, number of opportunities to face the boss, and percentage.',
    }),
    force_played_counts: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times a force power up was played, number of opportunities to play a force power up, and percentage.',
    }),
    high_score: t.Array(t.String(), {
      description:
        'An array with three values, high score, match key from the match with the high score, and the name of the match',
    }),
    levitate_played_counts: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times a levitate power up was played, number of opportunities to play a levitate power up, and percentage.',
    }),
    run_counts_auto: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times a team scored mobility points in auto, number of opportunities to score mobility points in auto, and percentage.',
    }),
    scale_neutral_percentage: t.Number({
      format: 'float',
      description: 'Average scale neutral percentage.',
    }),
    scale_neutral_percentage_auto: t.Number({
      format: 'float',
      description: 'Average scale neutral percentage during auto.',
    }),
    scale_neutral_percentage_teleop: t.Number({
      format: 'float',
      description: 'Average scale neutral percentage during teleop.',
    }),
    switch_owned_counts_auto: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times a switch was owned during auto, number of opportunities to own a switch during auto, and percentage.',
    }),
    unicorn_matches: t.Array(t.Number({ format: 'float' }), {
      description:
        'An array with three values, number of times a unicorn match (Win + Auto Quest + Face the Boss) occurred, number of opportunities to have a unicorn match, and percentage.',
    }),
    winning_opp_switch_denial_percentage_teleop: t.Number({
      format: 'float',
      description:
        'Average opposing switch denail percentage for the winning alliance during teleop.',
    }),
    winning_own_switch_ownership_percentage: t.Number({
      format: 'float',
      description: 'Average own switch ownership percentage for the winning alliance.',
    }),
    winning_own_switch_ownership_percentage_auto: t.Number({
      format: 'float',
      description: 'Average own switch ownership percentage for the winning alliance during auto.',
    }),
    winning_own_switch_ownership_percentage_teleop: t.Number({
      format: 'float',
      description:
        'Average own switch ownership percentage for the winning alliance during teleop.',
    }),
    winning_scale_ownership_percentage: t.Number({
      format: 'float',
      description: 'Average scale ownership percentage for the winning alliance.',
    }),
    winning_scale_ownership_percentage_auto: t.Number({
      format: 'float',
      description: 'Average scale ownership percentage for the winning alliance during auto.',
    }),
    winning_scale_ownership_percentage_teleop: t.Number({
      format: 'float',
      description: 'Average scale ownership percentage for the winning alliance during teleop.',
    }),
  },
  { description: 'Insights for FIRST Power Up qualification and elimination matches.' },
)

export const EventOPRsSchema = t.Object(
  {
    ccwms: t.Optional(
      t.Record(t.String(), t.Number({ format: 'float', description: 'CCWM for team.' }), {
        description: 'A key-value pair with team key (eg `frc254`) as key and CCWM as value.',
      }),
    ),
    dprs: t.Optional(
      t.Record(t.String(), t.Number({ format: 'float', description: 'DPR for team.' }), {
        description: 'A key-value pair with team key (eg `frc254`) as key and DPR as value.',
      }),
    ),
    oprs: t.Optional(
      t.Record(t.String(), t.Number({ format: 'float', description: 'OPR for team.' }), {
        description: 'A key-value pair with team key (eg `frc254`) as key and OPR as value.',
      }),
    ),
  },
  { description: 'OPR, DPR, and CCWM for teams at the event.' },
)

export const EventPredictionsSchema = t.Object(
  {},
  {
    description:
      'JSON Object containing prediction information for the event. Contains year-specific information and is subject to change.',
  },
)

export const EventRankingSchema = t.Object({
  extra_stats_info: t.Optional(
    t.Array(
      t.Object({
        name: t.String({ description: 'Name of the field used in the `extra_stats` array.' }),
        precision: t.Number({
          description:
            'Integer expressing the number of digits of precision in the number provided in `sort_orders`.',
        }),
      }),
      {
        description:
          'List of special TBA-generated values provided in the `extra_stats` array for each item.',
      },
    ),
  ),
  rankings: t.Array(
    t.Object({
      dq: t.Integer({ maximum: 9007199254740991, description: 'Number of times disqualified.' }),
      extra_stats: t.Optional(
        t.Array(t.Number(), {
          description: "Additional special data on the team's performance calculated by TBA.",
        }),
      ),
      matches_played: t.Integer({
        maximum: 9007199254740991,
        description: 'Number of matches played by this team.',
      }),
      qual_average: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description:
            'The average match score during qualifications. Year specific. May be null if not relevant for a given year.',
        }),
      ),
      rank: t.Integer({
        maximum: 9007199254740991,
        description: "The team's rank at the event as provided by FIRST.",
      }),
      record: WLTRecordSchema,
      sort_orders: t.Optional(
        t.Array(t.Number(), {
          description:
            'Additional year-specific information, may be null. See parent `sort_order_info` for details.',
        }),
      ),
      team_key: t.String({ description: 'The team with this rank.' }),
    }),
    { description: 'List of rankings at the event.' },
  ),
  sort_order_info: t.Array(
    t.Object({
      name: t.String({ description: 'Name of the field used in the `sort_order` array.' }),
      precision: t.Integer({
        maximum: 9007199254740991,
        description:
          'Integer expressing the number of digits of precision in the number provided in `sort_orders`.',
      }),
    }),
    {
      description:
        'List of year-specific values provided in the `sort_orders` array for each team.',
    },
  ),
})

export const EventSimpleSchema = t.Object({
  city: t.Optional(t.String({ description: 'City, town, village, etc. the event is located in.' })),
  country: t.Optional(t.String({ description: 'Country the event is located in.' })),
  district: t.Optional(DistrictListSchema),
  end_date: t.Date({ description: 'Event end date in `yyyy-mm-dd` format.' }),
  event_code: t.String({ description: 'Event short code, as provided by FIRST.' }),
  event_type: t.Integer({
    maximum: 9007199254740991,
    description:
      'Event Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/event_type.py#L2',
  }),
  key: t.String({
    description:
      'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
  }),
  name: t.String({
    description:
      'Official name of event on record either provided by FIRST or organizers of offseason event.',
  }),
  start_date: t.Date({ description: 'Event start date in `yyyy-mm-dd` format.' }),
  state_prov: t.Optional(t.String({ description: 'State or Province the event is located in.' })),
  year: t.Integer({ maximum: 9007199254740991, description: 'Year the event data is for.' }),
})

export const MatchAllianceSchema = t.Object({
  dq_team_keys: t.Optional(
    t.Array(t.String({ description: 'Team key of a disqualified team.' }), {
      description: 'TBA team keys (eg `frc254`) of any disqualified teams.',
    }),
  ),
  score: t.Integer({
    maximum: 9007199254740991,
    description: 'Score for this alliance. Will be null or -1 for an unplayed match.',
  }),
  surrogate_team_keys: t.Optional(
    t.Array(t.String({ description: 'Team key of a surrogate team.' }), {
      description: 'TBA team keys (eg `frc254`) of any teams playing as a surrogate.',
    }),
  ),
  team_keys: t.Array(
    t.String({ description: 'TBA Team keys (eg `frc254`) for teams on this alliance.' }),
  ),
})

export const MatchSchema = t.Object({
  actual_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of actual match start time.',
    }),
  ),
  alliances: t.Optional(
    t.Object(
      { blue: t.Optional(MatchAllianceSchema), red: t.Optional(MatchAllianceSchema) },
      { description: 'A list of alliances, the teams on the alliances, and their score.' },
    ),
  ),
  comp_level: t.UnionEnum(['qm', 'ef', 'qf', 'sf', 'f'], {
    description: 'The competition level the match was played at.',
    default: undefined,
  }),
  event_key: t.String({ description: 'Event key of the event the match was played at.' }),
  key: t.String({
    description:
      'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may be appended to the competition level if more than one match in required per set.',
  }),
  match_number: t.Integer({
    maximum: 9007199254740991,
    description: 'The match number of the match in the competition level.',
  }),
  post_result_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) when the match result was posted.',
    }),
  ),
  predicted_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the TBA predicted match start time.',
    }),
  ),
  score_breakdown: t.Optional(
    t.Object(
      {},
      {
        description:
          'Score breakdown for auto, teleop, etc. points. Varies from year to year. May be null.',
      },
    ),
  ),
  set_number: t.Integer({
    maximum: 9007199254740991,
    description:
      'The set number in a series of matches where more than one match is required in the match series.',
  }),
  time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the scheduled match time, as taken from the published schedule.',
    }),
  ),
  videos: t.Optional(
    t.Array(
      t.Object({
        key: t.Optional(t.String({ description: 'Unique key representing this video' })),
        type: t.Optional(t.String({ description: "Can be one of 'youtube' or 'tba'" })),
      }),
      { description: 'Array of video objects associated with this match.' },
    ),
  ),
  winning_alliance: t.Optional(
    t.UnionEnum(['red', 'blue', ''], {
      description:
        'The color (red/blue) of the winning alliance. Will contain an empty string in the event of no winner, or a tie.',
      default: undefined,
    }),
  ),
})

export const MatchScoreBreakdown2015AllianceSchema = t.Object({
  adjust_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  auto_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  container_count_level1: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  container_count_level2: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  container_count_level3: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  container_count_level4: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  container_count_level5: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  container_count_level6: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  container_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  container_set: t.Optional(t.Boolean()),
  foul_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  foul_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  litter_count_container: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  litter_count_landfill: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  litter_count_unprocessed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  litter_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  robot_set: t.Optional(t.Boolean()),
  teleop_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  total_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tote_count_far: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tote_count_near: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tote_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tote_set: t.Optional(t.Boolean()),
  tote_stack: t.Optional(t.Boolean()),
})

export const MatchScoreBreakdown2015Schema = t.Object(
  {
    blue: t.Optional(MatchScoreBreakdown2015AllianceSchema),
    coopertition: t.Optional(t.UnionEnum(['None', 'Unknown', 'Stack'], { default: undefined })),
    coopertition_points: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    red: t.Optional(MatchScoreBreakdown2015AllianceSchema),
  },
  { description: 'See the 2015 FMS API documentation for a description of each value' },
)

export const MatchScoreBreakdown2016AllianceSchema = t.Object({
  adjustPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoBoulderPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoBouldersHigh: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoBouldersLow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCrossingPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoReachPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  breachPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  capturePoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  foulCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  foulPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  position1crossings: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  position2: t.Optional(t.String()),
  position2crossings: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  position3: t.Optional(t.String()),
  position3crossings: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  position4: t.Optional(t.String()),
  position4crossings: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  position5: t.Optional(t.String()),
  position5crossings: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  robot1Auto: t.Optional(t.UnionEnum(['Crossed', 'Reached', 'None'], { default: undefined })),
  robot2Auto: t.Optional(t.UnionEnum(['Crossed', 'Reached', 'None'], { default: undefined })),
  robot3Auto: t.Optional(t.UnionEnum(['Crossed', 'Reached', 'None'], { default: undefined })),
  techFoulCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopBoulderPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopBouldersHigh: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopBouldersLow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopChallengePoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCrossingPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopDefensesBreached: t.Optional(t.Boolean()),
  teleopPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopScalePoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopTowerCaptured: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  totalPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  towerEndStrength: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  towerFaceA: t.Optional(t.String()),
  towerFaceB: t.Optional(t.String()),
  towerFaceC: t.Optional(t.String()),
})

export const MatchScoreBreakdown2016Schema = t.Object(
  {
    blue: t.Optional(MatchScoreBreakdown2016AllianceSchema),
    red: t.Optional(MatchScoreBreakdown2016AllianceSchema),
  },
  { description: 'See the 2016 FMS API documentation for a description of each value.' },
)

export const MatchScoreBreakdown2017AllianceSchema = t.Object({
  adjustPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoFuelHigh: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoFuelLow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoFuelPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoMobilityPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoRotorPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  foulCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  foulPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  kPaBonusPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  kPaRankingPointAchieved: t.Optional(t.Boolean()),
  robot1Auto: t.Optional(t.UnionEnum(['Unknown', 'Mobility', 'None'], { default: undefined })),
  robot2Auto: t.Optional(t.UnionEnum(['Unknown', 'Mobility', 'None'], { default: undefined })),
  robot3Auto: t.Optional(t.UnionEnum(['Unknown', 'Mobility', 'None'], { default: undefined })),
  rotor1Auto: t.Optional(t.Boolean()),
  rotor1Engaged: t.Optional(t.Boolean()),
  rotor2Auto: t.Optional(t.Boolean()),
  rotor2Engaged: t.Optional(t.Boolean()),
  rotor3Engaged: t.Optional(t.Boolean()),
  rotor4Engaged: t.Optional(t.Boolean()),
  rotorBonusPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rotorRankingPointAchieved: t.Optional(t.Boolean()),
  techFoulCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopFuelHigh: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopFuelLow: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopFuelPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopRotorPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopTakeoffPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  totalPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  touchpadFar: t.Optional(t.String()),
  touchpadMiddle: t.Optional(t.String()),
  touchpadNear: t.Optional(t.String()),
})

export const MatchScoreBreakdown2017Schema = t.Object(
  {
    blue: t.Optional(MatchScoreBreakdown2017AllianceSchema),
    red: t.Optional(MatchScoreBreakdown2017AllianceSchema),
  },
  { description: 'See the 2017 FMS API documentation for a description of each value.' },
)

export const MatchScoreBreakdown2018AllianceSchema = t.Object({
  adjustPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoOwnershipPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoQuestRankingPoint: t.Optional(t.Boolean()),
  autoRobot1: t.Optional(t.String()),
  autoRobot2: t.Optional(t.String()),
  autoRobot3: t.Optional(t.String()),
  autoRunPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoScaleOwnershipSec: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoSwitchAtZero: t.Optional(t.Boolean()),
  autoSwitchOwnershipSec: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  endgamePoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  endgameRobot1: t.Optional(t.String()),
  endgameRobot2: t.Optional(t.String()),
  endgameRobot3: t.Optional(t.String()),
  faceTheBossRankingPoint: t.Optional(t.Boolean()),
  foulCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  foulPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  tba_gameData: t.Optional(
    t.String({
      description:
        "Unofficial TBA-computed value of the FMS provided GameData given to the alliance teams at the start of the match. 3 Character String containing `L` and `R` only. The first character represents the near switch, the 2nd the scale, and the 3rd the far, opposing, switch from the alliance's perspective. An `L` in a position indicates the platform on the left will be lit for the alliance while an `R` will indicate the right platform will be lit for the alliance. See also [WPI Screen Steps](https://wpilib.screenstepslive.com/s/currentCS/m/getting_started/l/826278-2018-game-data-details).",
    }),
  ),
  techFoulCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopOwnershipPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopScaleBoostSec: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopScaleForceSec: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopScaleOwnershipSec: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopSwitchBoostSec: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopSwitchForceSec: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopSwitchOwnershipSec: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  totalPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  vaultBoostPlayed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  vaultBoostTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  vaultForcePlayed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  vaultForceTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  vaultLevitatePlayed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  vaultLevitateTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  vaultPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MatchScoreBreakdown2018Schema = t.Object(
  {
    blue: t.Optional(MatchScoreBreakdown2018AllianceSchema),
    red: t.Optional(MatchScoreBreakdown2018AllianceSchema),
  },
  {
    description:
      'See the 2018 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
  },
)

export const MatchScoreBreakdown2019AllianceSchema = t.Object({
  adjustPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  bay1: t.Optional(t.String()),
  bay2: t.Optional(t.String()),
  bay3: t.Optional(t.String()),
  bay4: t.Optional(t.String()),
  bay5: t.Optional(t.String()),
  bay6: t.Optional(t.String()),
  bay7: t.Optional(t.String()),
  bay8: t.Optional(t.String()),
  cargoPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  completeRocketRankingPoint: t.Optional(t.Boolean()),
  completedRocketFar: t.Optional(t.Boolean()),
  completedRocketNear: t.Optional(t.Boolean()),
  endgameRobot1: t.Optional(t.String()),
  endgameRobot2: t.Optional(t.String()),
  endgameRobot3: t.Optional(t.String()),
  foulCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  foulPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  habClimbPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  habDockingRankingPoint: t.Optional(t.Boolean()),
  habLineRobot1: t.Optional(t.String()),
  habLineRobot2: t.Optional(t.String()),
  habLineRobot3: t.Optional(t.String()),
  hatchPanelPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  lowLeftRocketFar: t.Optional(t.String()),
  lowLeftRocketNear: t.Optional(t.String()),
  lowRightRocketFar: t.Optional(t.String()),
  lowRightRocketNear: t.Optional(t.String()),
  midLeftRocketFar: t.Optional(t.String()),
  midLeftRocketNear: t.Optional(t.String()),
  midRightRocketFar: t.Optional(t.String()),
  midRightRocketNear: t.Optional(t.String()),
  preMatchBay1: t.Optional(t.String()),
  preMatchBay2: t.Optional(t.String()),
  preMatchBay3: t.Optional(t.String()),
  preMatchBay6: t.Optional(t.String()),
  preMatchBay7: t.Optional(t.String()),
  preMatchBay8: t.Optional(t.String()),
  preMatchLevelRobot1: t.Optional(t.String()),
  preMatchLevelRobot2: t.Optional(t.String()),
  preMatchLevelRobot3: t.Optional(t.String()),
  rp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sandStormBonusPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  techFoulCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  topLeftRocketFar: t.Optional(t.String()),
  topLeftRocketNear: t.Optional(t.String()),
  topRightRocketFar: t.Optional(t.String()),
  topRightRocketNear: t.Optional(t.String()),
  totalPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MatchScoreBreakdown2019Schema = t.Object(
  {
    blue: t.Optional(MatchScoreBreakdown2019AllianceSchema),
    red: t.Optional(MatchScoreBreakdown2019AllianceSchema),
  },
  {
    description:
      'See the 2019 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
  },
)

export const MatchScoreBreakdown2020AllianceSchema = t.Object({
  adjustPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCellPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCellsBottom: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCellsInner: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCellsOuter: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoInitLinePoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  controlPanelPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  endgamePoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  endgameRobot1: t.Optional(t.String()),
  endgameRobot2: t.Optional(t.String()),
  endgameRobot3: t.Optional(t.String()),
  endgameRungIsLevel: t.Optional(t.String()),
  foulCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  foulPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  initLineRobot1: t.Optional(t.String()),
  initLineRobot2: t.Optional(t.String()),
  initLineRobot3: t.Optional(t.String()),
  rp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  shieldEnergizedRankingPoint: t.Optional(t.Boolean()),
  shieldOperationalRankingPoint: t.Optional(t.Boolean()),
  stage1Activated: t.Optional(t.Boolean()),
  stage2Activated: t.Optional(t.Boolean()),
  stage3Activated: t.Optional(t.Boolean()),
  stage3TargetColor: t.Optional(t.String()),
  tba_numRobotsHanging: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Unofficial TBA-computed value that counts the number of robots who were hanging at the end of the match.',
    }),
  ),
  tba_shieldEnergizedRankingPointFromFoul: t.Optional(
    t.Boolean({
      description:
        'Unofficial TBA-computed value that indicates whether the shieldEnergizedRankingPoint was earned normally or awarded due to a foul.',
    }),
  ),
  techFoulCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCellPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCellsBottom: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCellsInner: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCellsOuter: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  totalPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MatchScoreBreakdown2020Schema = t.Object(
  {
    blue: t.Optional(MatchScoreBreakdown2020AllianceSchema),
    red: t.Optional(MatchScoreBreakdown2020AllianceSchema),
  },
  {
    description:
      'See the 2020 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
  },
)

export const MatchScoreBreakdown2022AllianceSchema = t.Object({
  adjustPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCargoLowerBlue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCargoLowerFar: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCargoLowerNear: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCargoLowerRed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCargoPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCargoTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCargoUpperBlue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCargoUpperFar: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCargoUpperNear: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoCargoUpperRed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  autoTaxiPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  cargoBonusRankingPoint: t.Optional(t.Boolean()),
  endgamePoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  endgameRobot1: t.Optional(
    t.UnionEnum(['Traversal', 'High', 'Mid', 'Low', 'None'], { default: undefined }),
  ),
  endgameRobot2: t.Optional(
    t.UnionEnum(['Traversal', 'High', 'Mid', 'Low', 'None'], { default: undefined }),
  ),
  endgameRobot3: t.Optional(
    t.UnionEnum(['Traversal', 'High', 'Mid', 'Low', 'None'], { default: undefined }),
  ),
  foulCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  foulPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  hangarBonusRankingPoint: t.Optional(t.Boolean()),
  matchCargoTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  quintetAchieved: t.Optional(t.Boolean()),
  rp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  taxiRobot1: t.Optional(t.UnionEnum(['Yes', 'No'], { default: undefined })),
  taxiRobot2: t.Optional(t.UnionEnum(['Yes', 'No'], { default: undefined })),
  taxiRobot3: t.Optional(t.UnionEnum(['Yes', 'No'], { default: undefined })),
  techFoulCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCargoLowerBlue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCargoLowerFar: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCargoLowerNear: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCargoLowerRed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCargoPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCargoTotal: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCargoUpperBlue: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCargoUpperFar: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCargoUpperNear: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopCargoUpperRed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  teleopPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  totalPoints: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MatchScoreBreakdown2022Schema = t.Object(
  {
    blue: t.Optional(MatchScoreBreakdown2022AllianceSchema),
    red: t.Optional(MatchScoreBreakdown2022AllianceSchema),
  },
  {
    description:
      'See the 2022 FMS API documentation for a description of each value. https://frc-api-docs.firstinspires.org',
  },
)

export const MatchSimpleSchema = t.Object({
  actual_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of actual match start time.',
    }),
  ),
  alliances: t.Optional(
    t.Object(
      { blue: t.Optional(MatchAllianceSchema), red: t.Optional(MatchAllianceSchema) },
      { description: 'A list of alliances, the teams on the alliances, and their score.' },
    ),
  ),
  comp_level: t.UnionEnum(['qm', 'ef', 'qf', 'sf', 'f'], {
    description: 'The competition level the match was played at.',
    default: undefined,
  }),
  event_key: t.String({ description: 'Event key of the event the match was played at.' }),
  key: t.String({
    description:
      'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may append the competition level if more than one match in required per set.',
  }),
  match_number: t.Integer({
    maximum: 9007199254740991,
    description: 'The match number of the match in the competition level.',
  }),
  predicted_time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the TBA predicted match start time.',
    }),
  ),
  set_number: t.Integer({
    maximum: 9007199254740991,
    description:
      'The set number in a series of matches where more than one match is required in the match series.',
  }),
  time: t.Optional(
    t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the scheduled match time, as taken from the published schedule.',
    }),
  ),
  winning_alliance: t.Optional(
    t.UnionEnum(['red', 'blue', ''], {
      description:
        'The color (red/blue) of the winning alliance. Will contain an empty string in the event of no winner, or a tie.',
      default: undefined,
    }),
  ),
})

export const MatchTimeseries2018Schema = t.Object(
  {
    blue_auto_quest: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '1 if the blue alliance is credited with the AUTO QUEST, 0 if not.',
      }),
    ),
    blue_boost_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of POWER CUBES in the BOOST section of the blue alliance VAULT.',
      }),
    ),
    blue_boost_played: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Returns 1 if the blue alliance BOOST was played, or 0 if not played.',
      }),
    ),
    blue_current_powerup: t.Optional(
      t.String({
        description: 'Name of the current blue alliance POWER UP being played, or `null`.',
      }),
    ),
    blue_face_the_boss: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '1 if the blue alliance is credited with FACING THE BOSS, 0 if not.',
      }),
    ),
    blue_force_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of POWER CUBES in the FORCE section of the blue alliance VAULT.',
      }),
    ),
    blue_force_played: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Returns 1 if the blue alliance FORCE was played, or 0 if not played.',
      }),
    ),
    blue_levitate_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of POWER CUBES in the LEVITATE section of the blue alliance VAULT.',
      }),
    ),
    blue_levitate_played: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Returns 1 if the blue alliance LEVITATE was played, or 0 if not played.',
      }),
    ),
    blue_powerup_time_remaining: t.Optional(
      t.String({
        description:
          'Number of seconds remaining in the blue alliance POWER UP time, or 0 if none is active.',
      }),
    ),
    blue_scale_owned: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '1 if the blue alliance owns the SCALE, 0 if not.',
      }),
    ),
    blue_score: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current score for the blue alliance.' }),
    ),
    blue_switch_owned: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '1 if the blue alliance owns their SWITCH, 0 if not.',
      }),
    ),
    event_key: t.Optional(
      t.String({
        description:
          'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
      }),
    ),
    match_id: t.Optional(
      t.String({
        description:
          'Match ID consisting of the level, match number, and set number, eg `qm45` or `f1m1`.',
      }),
    ),
    mode: t.Optional(
      t.String({
        description: 'Current mode of play, can be `pre_match`, `auto`, `telop`, or `post_match`.',
      }),
    ),
    play: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    red_auto_quest: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '1 if the red alliance is credited with the AUTO QUEST, 0 if not.',
      }),
    ),
    red_boost_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of POWER CUBES in the BOOST section of the red alliance VAULT.',
      }),
    ),
    red_boost_played: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Returns 1 if the red alliance BOOST was played, or 0 if not played.',
      }),
    ),
    red_current_powerup: t.Optional(
      t.String({
        description: 'Name of the current red alliance POWER UP being played, or `null`.',
      }),
    ),
    red_face_the_boss: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '1 if the red alliance is credited with FACING THE BOSS, 0 if not.',
      }),
    ),
    red_force_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of POWER CUBES in the FORCE section of the red alliance VAULT.',
      }),
    ),
    red_force_played: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Returns 1 if the red alliance FORCE was played, or 0 if not played.',
      }),
    ),
    red_levitate_count: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of POWER CUBES in the LEVITATE section of the red alliance VAULT.',
      }),
    ),
    red_levitate_played: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: 'Returns 1 if the red alliance LEVITATE was played, or 0 if not played.',
      }),
    ),
    red_powerup_time_remaining: t.Optional(
      t.String({
        description:
          'Number of seconds remaining in the red alliance POWER UP time, or 0 if none is active.',
      }),
    ),
    red_scale_owned: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '1 if the red alliance owns the SCALE, 0 if not.',
      }),
    ),
    red_score: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Current score for the red alliance.' }),
    ),
    red_switch_owned: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description: '1 if the red alliance owns their SWITCH, 0 if not.',
      }),
    ),
    time_remaining: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Amount of time remaining in the match, only valid during `auto` and `teleop` modes.',
      }),
    ),
  },
  {
    description:
      'Timeseries data for the 2018 game *FIRST* POWER UP.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This model is currently under active development and may change at any time, including in breaking ways.',
  },
)

export const MediaSchema = t.Object(
  {
    details: t.Optional(
      t.Object({}, { description: 'If required, a JSON dict of additional media information.' }),
    ),
    direct_url: t.Optional(t.String({ description: 'Direct URL to the media.' })),
    foreign_key: t.String({
      description: 'The key used to identify this media on the media site.',
    }),
    preferred: t.Optional(t.Boolean({ description: 'True if the media is of high quality.' })),
    type: t.UnionEnum(
      [
        'youtube',
        'cdphotothread',
        'imgur',
        'facebook-profile',
        'youtube-channel',
        'twitter-profile',
        'github-profile',
        'instagram-profile',
        'periscope-profile',
        'grabcad',
        'instagram-image',
        'external-link',
        'avatar',
      ],
      { description: 'String type of the media element.', default: undefined },
    ),
    view_url: t.Optional(
      t.String({
        description: 'The URL that leads to the full web page for the media, if one exists.',
      }),
    ),
  },
  {
    description:
      'The `Media` object contains a reference for most any media associated with a team or event on TBA.',
  },
)

export const TeamSchema = t.Object({
  address: t.Optional(t.String({ description: 'Will be NULL, for future development.' })),
  city: t.Optional(
    t.String({
      description: 'City of team derived from parsing the address registered with FIRST.',
    }),
  ),
  country: t.Optional(
    t.String({
      description: 'Country of team derived from parsing the address registered with FIRST.',
    }),
  ),
  gmaps_place_id: t.Optional(t.String({ description: 'Will be NULL, for future development.' })),
  gmaps_url: t.Optional(
    t.String({ format: 'url', description: 'Will be NULL, for future development.' }),
  ),
  home_championship: t.Optional(
    t.Object(
      {},
      {
        description:
          "Location of the team's home championship each year as a key-value pair. The year (as a string) is the key, and the city is the value.",
      },
    ),
  ),
  key: t.String({
    description: 'TBA team key with the format `frcXXXX` with `XXXX` representing the team number.',
  }),
  lat: t.Optional(
    t.Number({ format: 'double', description: 'Will be NULL, for future development.' }),
  ),
  lng: t.Optional(
    t.Number({ format: 'double', description: 'Will be NULL, for future development.' }),
  ),
  location_name: t.Optional(t.String({ description: 'Will be NULL, for future development.' })),
  motto: t.Optional(
    t.String({
      description:
        "Team's motto as provided by FIRST. This field is deprecated and will return null - will be removed at end-of-season in 2019.",
    }),
  ),
  name: t.String({ description: 'Official long name registered with FIRST.' }),
  nickname: t.Optional(t.String({ description: 'Team nickname provided by FIRST.' })),
  postal_code: t.Optional(t.String({ description: 'Postal code from the team address.' })),
  rookie_year: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'First year the team officially competed.',
    }),
  ),
  school_name: t.Optional(
    t.String({ description: 'Name of team school or affilited group registered with FIRST.' }),
  ),
  state_prov: t.Optional(
    t.String({
      description: 'State of team derived from parsing the address registered with FIRST.',
    }),
  ),
  team_number: t.Integer({
    maximum: 9007199254740991,
    description: 'Official team number issued by FIRST.',
  }),
  website: t.Optional(
    t.String({ format: 'url', description: 'Official website associated with the team.' }),
  ),
})

export const TeamEventStatusAllianceBackupSchema = t.Object(
  {
    in: t.Optional(t.String({ description: 'TBA key for the backup team called in.' })),
    out: t.Optional(t.String({ description: 'TBA key for the team replaced by the backup.' })),
  },
  { description: 'Backup status, may be null.' },
)

export const TeamEventStatusAllianceSchema = t.Object({
  backup: t.Optional(TeamEventStatusAllianceBackupSchema),
  name: t.Optional(t.String({ description: 'Alliance name, may be null.' })),
  number: t.Integer({ maximum: 9007199254740991, description: 'Alliance number.' }),
  pick: t.Integer({
    maximum: 9007199254740991,
    description:
      'Order the team was picked in the alliance from 0-2, with 0 being alliance captain.',
  }),
})

export const TeamEventStatusPlayoffSchema = t.Object(
  {
    current_level_record: t.Optional(WLTRecordSchema),
    level: t.Optional(
      t.UnionEnum(['qm', 'ef', 'qf', 'sf', 'f'], {
        description: 'The highest playoff level the team reached.',
        default: undefined,
      }),
    ),
    playoff_average: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The average match score during playoffs. Year specific. May be null if not relevant for a given year.',
      }),
    ),
    record: t.Optional(WLTRecordSchema),
    status: t.Optional(
      t.UnionEnum(['won', 'eliminated', 'playing'], {
        description: 'Current competition status for the playoffs.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Playoff status for this team, may be null if the team did not make playoffs, or playoffs have not begun.',
  },
)

export const TeamEventStatusRankSchema = t.Object({
  num_teams: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Number of teams ranked.' }),
  ),
  ranking: t.Optional(
    t.Object({
      dq: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          description: 'Number of matches the team was disqualified for.',
        }),
      ),
      matches_played: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Number of matches played.' }),
      ),
      qual_average: t.Optional(
        t.Number({
          format: 'double',
          description: 'For some years, average qualification score. Can be null.',
        }),
      ),
      rank: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Relative rank of this team.' }),
      ),
      record: t.Optional(WLTRecordSchema),
      sort_orders: t.Optional(
        t.Array(t.Number(), {
          description:
            'Ordered list of values used to determine the rank. See the `sort_order_info` property for the name of each value.',
        }),
      ),
      team_key: t.Optional(t.String({ description: 'TBA team key for this rank.' })),
    }),
  ),
  sort_order_info: t.Optional(
    t.Array(
      t.Object({
        name: t.Optional(
          t.String({ description: 'The descriptive name of the value used to sort the ranking.' }),
        ),
        precision: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The number of digits of precision used for this value, eg `2` would correspond to a value of `101.11` while `0` would correspond to `101`.',
          }),
        ),
      }),
      {
        description:
          'Ordered list of names corresponding to the elements of the `sort_orders` array.',
      },
    ),
  ),
  status: t.Optional(t.String()),
})

export const TeamEventStatusSchema = t.Object({
  alliance: t.Optional(TeamEventStatusAllianceSchema),
  alliance_status_str: t.Optional(
    t.String({
      description:
        "An HTML formatted string suitable for display to the user containing the team's alliance pick status.",
    }),
  ),
  last_match_key: t.Optional(
    t.String({
      description: 'TBA match key for the last match the team played in at this event, or null.',
    }),
  ),
  next_match_key: t.Optional(
    t.String({
      description:
        'TBA match key for the next match the team is scheduled to play in at this event, or null.',
    }),
  ),
  overall_status_str: t.Optional(
    t.String({
      description:
        "An HTML formatted string suitable for display to the user containing the team's overall status summary of the event.",
    }),
  ),
  playoff: t.Optional(TeamEventStatusPlayoffSchema),
  playoff_status_str: t.Optional(
    t.String({
      description:
        "An HTML formatter string suitable for display to the user containing the team's playoff status.",
    }),
  ),
  qual: t.Optional(TeamEventStatusRankSchema),
})

export const TeamRobotSchema = t.Object({
  key: t.String({ description: 'Internal TBA identifier for this robot.' }),
  robot_name: t.String({ description: 'Name of the robot as provided by the team.' }),
  team_key: t.String({ description: 'TBA team key for this robot.' }),
  year: t.Integer({ maximum: 9007199254740991, description: 'Year this robot competed in.' }),
})

export const TeamSimpleSchema = t.Object({
  city: t.Optional(
    t.String({
      description: 'City of team derived from parsing the address registered with FIRST.',
    }),
  ),
  country: t.Optional(
    t.String({
      description: 'Country of team derived from parsing the address registered with FIRST.',
    }),
  ),
  key: t.String({
    description: 'TBA team key with the format `frcXXXX` with `XXXX` representing the team number.',
  }),
  name: t.String({ description: 'Official long name registered with FIRST.' }),
  nickname: t.Optional(t.String({ description: 'Team nickname provided by FIRST.' })),
  state_prov: t.Optional(
    t.String({
      description: 'State of team derived from parsing the address registered with FIRST.',
    }),
  ),
  team_number: t.Integer({
    maximum: 9007199254740991,
    description: 'Official team number issued by FIRST.',
  }),
})

export const ZebraTeamSchema = t.Object({
  team_key: t.String({
    example: 'frc7332',
    description: 'The TBA team key for the Zebra MotionWorks data.',
  }),
  xs: t.Array(t.Number({ format: 'double', example: [2.73, 2.7, null] }), {
    description:
      'A list containing doubles and nulls representing a teams X position in feet at the corresponding timestamp. A null value represents no tracking data for a given timestamp.',
  }),
  ys: t.Array(t.Number({ format: 'double', example: [2.73, 2.7, null] }), {
    description:
      'A list containing doubles and nulls representing a teams Y position in feet at the corresponding timestamp. A null value represents no tracking data for a given timestamp.',
  }),
})

export const ZebraSchema = t.Object({
  alliances: t.Object({
    blue: t.Optional(
      t.Array(ZebraTeamSchema, { description: 'Zebra data for teams on the blue alliance' }),
    ),
    red: t.Optional(
      t.Array(ZebraTeamSchema, {
        description: 'Zebra MotionWorks data for teams on the red alliance',
      }),
    ),
  }),
  key: t.String({
    description:
      'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may be appended to the competition level if more than one match in required per set.',
  }),
  times: t.Array(t.Number({ format: 'double', example: [0, 0.1, 0.2] }), {
    description:
      'A list of relative timestamps for each data point. Each timestamp will correspond to the X and Y value at the same index in a team xs and ys arrays. `times`, all teams `xs` and all teams `ys` are guarenteed to be the same length.',
  }),
})
