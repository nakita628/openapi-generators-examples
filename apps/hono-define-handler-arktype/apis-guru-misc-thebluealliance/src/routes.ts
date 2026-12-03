import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const APIStatusAppVersionSchema = type({
  latest_app_version: type('number.integer').describe(
    'Internal use - Latest application version available.',
  ),
  min_app_version: type('number.integer').describe(
    'Internal use - Minimum application version required to correctly connect and process data.',
  ),
})

export type APIStatusAppVersion = typeof APIStatusAppVersionSchema.infer

export const APIStatusSchema = type({
  android: APIStatusAppVersionSchema,
  current_season: type('number.integer').describe('Year of the current FRC season.'),
  down_events: type('string[]').describe(
    'An array of strings containing event keys of any active events that are no longer updating.',
  ),
  ios: APIStatusAppVersionSchema,
  is_datafeed_down: type('boolean').describe(
    'True if the entire FMS API provided by FIRST is down.',
  ),
  max_season: type('number.integer').describe('Maximum FRC season year for valid queries.'),
})

export type APIStatus = typeof APIStatusSchema.infer

export const AwardRecipientSchema = type({
  'awardee?': type('string').describe('The name of the individual given the award. May be null.'),
  'team_key?': type('string').describe(
    'The TBA team key for the team that was given the award. May be null.',
  ),
}).describe(
  'An `Award_Recipient` object represents the team and/or person who received an award at an event.',
)

export type AwardRecipient = typeof AwardRecipientSchema.infer

export const AwardSchema = type({
  award_type: type('number.integer').describe(
    'Type of award given. See https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/award_type.py#L6',
  ),
  event_key: type('string').describe('The event_key of the event the award was won at.'),
  name: type('string').describe(
    'The name of the award as provided by FIRST. May vary for the same award type.',
  ),
  recipient_list: type(AwardRecipientSchema)
    .array()
    .describe(
      "A list of recipients of the award at the event. May have either a team_key or an awardee, both, or neither (in the case the award wasn't awarded at the event).",
    ),
  year: type('number.integer').describe('The year this award was won.'),
})

export type Award = typeof AwardSchema.infer

export const DistrictListSchema = type({
  abbreviation: type('string').describe('The short identifier for the district.'),
  display_name: type('string').describe('The long name for the district.'),
  key: type('string').describe('Key for this district, e.g. `2016ne`.'),
  year: type('number.integer').describe('Year this district participated.'),
})

export type DistrictList = typeof DistrictListSchema.infer

export const DistrictRankingSchema = type({
  'event_points?': type(
    type({
      alliance_points: type('number.integer').describe('Points awarded for alliance selection.'),
      award_points: type('number.integer').describe('Points awarded for event awards.'),
      district_cmp: type('boolean').describe(
        '`true` if this event is a District Championship event.',
      ),
      elim_points: type('number.integer').describe(
        'Points awarded for elimination match performance.',
      ),
      event_key: type('string').describe('TBA Event key for this event.'),
      qual_points: type('number.integer').describe(
        'Points awarded for qualification match performance.',
      ),
      total: type('number.integer').describe('Total points awarded at this event.'),
    }),
  )
    .array()
    .describe('List of events that contributed to the point total for the team.'),
  point_total: type('number.integer').describe('Total district points for the team.'),
  rank: type('number.integer').describe('Numerical rank of the team, 1 being top rank.'),
  'rookie_bonus?': type('number.integer').describe(
    'Any points added to a team as a result of the rookie bonus.',
  ),
  team_key: type('string').describe('TBA team key for the team.'),
}).describe('Rank of a team in a district.')

export type DistrictRanking = typeof DistrictRankingSchema.infer

export const WLTRecordSchema = type({
  losses: type('number.integer').describe('Number of losses.'),
  ties: type('number.integer').describe('Number of ties.'),
  wins: type('number.integer').describe('Number of wins.'),
}).describe('A Win-Loss-Tie record for a team, or an alliance.')

export type WLTRecord = typeof WLTRecordSchema.infer

export const EliminationAllianceSchema = type({
  'backup?': type({
    'in?': type('string').describe('Team key that was called in as the backup.'),
    'out?': type('string').describe('Team key that was replaced by the backup team.'),
  }).describe('Backup team called in, may be null.'),
  'declines?': type(type('string').describe('Team key that declined the alliance.'))
    .array()
    .describe('List of teams that declined the alliance.'),
  'name?': type('string').describe('Alliance name, may be null.'),
  picks: type(type('string').describe('Team key picked for the alliance.'))
    .array()
    .describe('List of team keys picked for the alliance. First pick is captain.'),
  'status?': type({
    'current_level_record?': WLTRecordSchema,
    'level?': 'string',
    'playoff_average?': 'number',
    'record?': WLTRecordSchema,
    'status?': 'string',
  }),
})

export type EliminationAlliance = typeof EliminationAllianceSchema.infer

export const WebcastSchema = type({
  channel: type('string').describe(
    'Type specific channel information. May be the YouTube stream, or Twitch channel name. In the case of iframe types, contains HTML to embed the stream in an HTML iframe.',
  ),
  'date?': type('string').describe('The date for the webcast in `yyyy-mm-dd` format. May be null.'),
  'file?': type('string').describe(
    'File identification as may be required for some types. May be null.',
  ),
  type: type(
    "'youtube' | 'twitch' | 'ustream' | 'iframe' | 'html5' | 'rtmp' | 'livestream' | 'direct_link' | 'mms' | 'justin' | 'stemtv' | 'dacast'",
  ).describe('Type of webcast, typically descriptive of the streaming provider.'),
})

export type Webcast = typeof WebcastSchema.infer

export const EventSchema = type({
  'address?': type('string').describe("Address of the event's venue, if available."),
  'city?': type('string').describe('City, town, village, etc. the event is located in.'),
  'country?': type('string').describe('Country the event is located in.'),
  'district?': DistrictListSchema,
  'division_keys?': type('string[]').describe(
    'An array of event keys for the divisions at this event.',
  ),
  end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Event end date in `yyyy-mm-dd` format.'),
  event_code: type('string').describe('Event short code, as provided by FIRST.'),
  event_type: type('number.integer').describe(
    'Event Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/event_type.py#L2',
  ),
  event_type_string: type('string').describe('Event Type, eg Regional, District, or Offseason.'),
  'first_event_code?': type('string').describe(
    'Public facing event code used by FIRST (on frc-events.firstinspires.org, for example)',
  ),
  'first_event_id?': type('string').describe(
    'The FIRST internal Event ID, used to link to the event on the FRC webpage.',
  ),
  'gmaps_place_id?': type('string').describe('Google Maps Place ID for the event address.'),
  'gmaps_url?': type('string.url').describe('Link to address location on Google Maps.'),
  key: type('string').describe(
    'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
  ),
  'lat?': type('number').describe('Latitude for the event address.'),
  'lng?': type('number').describe('Longitude for the event address.'),
  'location_name?': type('string').describe(
    'Name of the location at the address for the event, eg. Blue Alliance High School.',
  ),
  name: type('string').describe(
    'Official name of event on record either provided by FIRST or organizers of offseason event.',
  ),
  'parent_event_key?': type('string').describe(
    "The TBA Event key that represents the event's parent. Used to link back to the event from a division event. It is also the inverse relation of `divison_keys`.",
  ),
  'playoff_type?': type('number.integer').describe(
    'Playoff Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/playoff_type.py#L4, or null.',
  ),
  'playoff_type_string?': type('string').describe(
    'String representation of the `playoff_type`, or null.',
  ),
  'postal_code?': type('string').describe('Postal code from the event address.'),
  'short_name?': type('string').describe(
    "Same as `name` but doesn't include event specifiers, such as 'Regional' or 'District'. May be null.",
  ),
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Event start date in `yyyy-mm-dd` format.'),
  'state_prov?': type('string').describe('State or Province the event is located in.'),
  'timezone?': type('string').describe('Timezone name.'),
  'webcasts?': type(WebcastSchema).array(),
  'website?': type('string').describe("The event's website, if any."),
  'week?': type('number.integer').describe(
    "Week of the event relative to the first official season event, zero-indexed. Only valid for Regionals, Districts, and District Championships. Null otherwise. (Eg. A season with a week 0 'preseason' event does not count, and week 1 events will show 0 here. Seasons with a week 0.5 regional event will show week 0 for those event(s) and week 1 for week 1 events and so on.)",
  ),
  year: type('number.integer').describe('Year the event data is for.'),
})

export type Event = typeof EventSchema.infer

export const EventDistrictPointsSchema = type({
  points: type({
    '[string]': type({
      alliance_points: type('number.integer').describe('Points awarded for alliance selection'),
      award_points: type('number.integer').describe('Points awarded for event awards.'),
      elim_points: type('number.integer').describe(
        'Points awarded for elimination match performance.',
      ),
      qual_points: type('number.integer').describe(
        'Points awarded for qualification match performance.',
      ),
      total: type('number.integer').describe('Total points awarded at this event.'),
    }),
  }).describe(
    'Points gained for each team at the event. Stored as a key-value pair with the team key as the key, and an object describing the points as its value.',
  ),
  'tiebreakers?': type({
    '[string]': type({
      'highest_qual_scores?': 'number.integer[]',
      'qual_wins?': 'number.integer',
    }),
  }).describe(
    'Tiebreaker values for each team at the event. Stored as a key-value pair with the team key as the key, and an object describing the tiebreaker elements as its value.',
  ),
})

export type EventDistrictPoints = typeof EventDistrictPointsSchema.infer

export const EventInsightsSchema = type({
  'playoff?': type({}).describe('Insights for the playoff round of an event'),
  'qual?': type({}).describe('Inights for the qualification round of an event'),
}).describe(
  'A year-specific event insight object expressed as a JSON string, separated in to `qual` and `playoff` fields. See also Event_Insights_2016, Event_Insights_2017, etc.',
)

export type EventInsights = typeof EventInsightsSchema.infer

export const EventInsights2016Schema = type({
  A_ChevalDeFrise: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'For the Cheval De Frise - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    ),
  A_Portcullis: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'For the Portcullis - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    ),
  B_Moat: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'For the Moat - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    ),
  B_Ramparts: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'For the Ramparts - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    ),
  C_Drawbridge: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'For the Drawbridge - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    ),
  C_SallyPort: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'For the Sally Port - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    ),
  D_RockWall: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'For the Rock Wall - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    ),
  D_RoughTerrain: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'For the Rough Terrain - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    ),
  LowBar: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'For the Low Bar - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    ),
  average_auto_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average autonomous score.'),
  average_boulder_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average boulder score.'),
  average_crossing_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average crossing score.'),
  average_foul_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average foul score.'),
  average_high_goals: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average number of high goals scored.'),
  average_low_goals: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average number of low goals scored.'),
  average_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average total score.'),
  average_tower_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average tower score.'),
  average_win_margin: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average margin of victory.'),
  average_win_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average winning score.'),
  breaches: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'An array with three values, number of times breached, number of opportunities to breach, and percentage.',
    ),
  captures: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'An array with three values, number of times captured, number of opportunities to capture, and percentage.',
    ),
  challenges: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'An array with three values, number of times challenged, number of opportunities to challenge, and percentage.',
    ),
  high_score: type('string[]').describe(
    'An array with three values, high score, match key from the match with the high score, and the name of the match.',
  ),
  scales: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'An array with three values, number of times scaled, number of opportunities to scale, and percentage.',
    ),
}).describe('Insights for FIRST Stronghold qualification and elimination matches.')

export type EventInsights2016 = typeof EventInsights2016Schema.infer

export const EventInsights2017Schema = type({
  average_foul_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average foul score.'),
  average_fuel_points: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average fuel points scored.'),
  average_fuel_points_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average fuel points scored during auto.'),
  average_fuel_points_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average fuel points scored during teleop.'),
  average_high_goals: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average points scored in the high goal.'),
  average_high_goals_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average points scored in the high goal during auto.'),
  average_high_goals_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average points scored in the high goal during teleop.'),
  average_low_goals: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average points scored in the low goal.'),
  average_low_goals_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average points scored in the low goal during auto.'),
  average_low_goals_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average points scored in the low goal during teleop.'),
  average_mobility_points_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average mobility points scored during auto.'),
  average_points_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average points scored during auto.'),
  average_points_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average points scored during teleop.'),
  average_rotor_points: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average rotor points scored.'),
  average_rotor_points_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average rotor points scored during auto.'),
  average_rotor_points_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average rotor points scored during teleop.'),
  average_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average score.'),
  average_takeoff_points_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average takeoff points scored during teleop.'),
  average_win_margin: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average margin of victory.'),
  average_win_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average winning score.'),
  high_kpa: type('string[]').describe(
    'An array with three values, kPa scored, match key from the match with the high kPa, and the name of the match',
  ),
  high_score: type('string[]').describe(
    'An array with three values, high score, match key from the match with the high score, and the name of the match',
  ),
  kpa_achieved: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'An array with three values, number of times kPa bonus achieved, number of opportunities to bonus, and percentage.',
    ),
  mobility_counts: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times mobility bonus achieved, number of opportunities to bonus, and percentage.',
    ),
  rotor_1_engaged: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times rotor 1 engaged, number of opportunities to engage, and percentage.',
    ),
  rotor_1_engaged_auto: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times rotor 1 engaged in auto, number of opportunities to engage in auto, and percentage.',
    ),
  rotor_2_engaged: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times rotor 2 engaged, number of opportunities to engage, and percentage.',
    ),
  rotor_2_engaged_auto: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times rotor 2 engaged in auto, number of opportunities to engage in auto, and percentage.',
    ),
  rotor_3_engaged: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times rotor 3 engaged, number of opportunities to engage, and percentage.',
    ),
  rotor_4_engaged: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times rotor 4 engaged, number of opportunities to engage, and percentage.',
    ),
  takeoff_counts: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'An array with three values, number of times takeoff was counted, number of opportunities to takeoff, and percentage.',
    ),
  unicorn_matches: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times a unicorn match (Win + kPa & Rotor Bonuses) occured, number of opportunities to have a unicorn match, and percentage.',
    ),
}).describe('Insights for FIRST STEAMWORKS qualification and elimination matches.')

export type EventInsights2017 = typeof EventInsights2017Schema.infer

export const EventInsights2018Schema = type({
  auto_quest_achieved: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times auto quest was completed, number of opportunities to complete the auto quest, and percentage.',
    ),
  average_boost_played: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average number of boost power up scored (out of 3).'),
  average_endgame_points: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average endgame points.'),
  average_force_played: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average number of force power up scored (out of 3).'),
  average_foul_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average foul score.'),
  average_points_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average points scored during auto.'),
  average_points_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average points scored during teleop.'),
  average_run_points_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average mobility points scored during auto.'),
  average_scale_ownership_points: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average scale ownership points scored.'),
  average_scale_ownership_points_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average scale ownership points scored during auto.'),
  average_scale_ownership_points_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average scale ownership points scored during teleop.'),
  average_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average score.'),
  average_switch_ownership_points: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average switch ownership points scored.'),
  average_switch_ownership_points_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average switch ownership points scored during auto.'),
  average_switch_ownership_points_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average switch ownership points scored during teleop.'),
  average_vault_points: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average value points scored.'),
  average_win_margin: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average margin of victory.'),
  average_win_score: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average winning score.'),
  boost_played_counts: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times a boost power up was played, number of opportunities to play a boost power up, and percentage.',
    ),
  climb_counts: type(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
    .array()
    .describe(
      'An array with three values, number of times a climb occurred, number of opportunities to climb, and percentage.',
    ),
  face_the_boss_achieved: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times an alliance faced the boss, number of opportunities to face the boss, and percentage.',
    ),
  force_played_counts: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times a force power up was played, number of opportunities to play a force power up, and percentage.',
    ),
  high_score: type('string[]').describe(
    'An array with three values, high score, match key from the match with the high score, and the name of the match',
  ),
  levitate_played_counts: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times a levitate power up was played, number of opportunities to play a levitate power up, and percentage.',
    ),
  run_counts_auto: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times a team scored mobility points in auto, number of opportunities to score mobility points in auto, and percentage.',
    ),
  scale_neutral_percentage: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average scale neutral percentage.'),
  scale_neutral_percentage_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average scale neutral percentage during auto.'),
  scale_neutral_percentage_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average scale neutral percentage during teleop.'),
  switch_owned_counts_auto: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times a switch was owned during auto, number of opportunities to own a switch during auto, and percentage.',
    ),
  unicorn_matches: type(
    type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  )
    .array()
    .describe(
      'An array with three values, number of times a unicorn match (Win + Auto Quest + Face the Boss) occurred, number of opportunities to have a unicorn match, and percentage.',
    ),
  winning_opp_switch_denial_percentage_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average opposing switch denail percentage for the winning alliance during teleop.'),
  winning_own_switch_ownership_percentage: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average own switch ownership percentage for the winning alliance.'),
  winning_own_switch_ownership_percentage_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average own switch ownership percentage for the winning alliance during auto.'),
  winning_own_switch_ownership_percentage_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average own switch ownership percentage for the winning alliance during teleop.'),
  winning_scale_ownership_percentage: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average scale ownership percentage for the winning alliance.'),
  winning_scale_ownership_percentage_auto: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average scale ownership percentage for the winning alliance during auto.'),
  winning_scale_ownership_percentage_teleop: type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Average scale ownership percentage for the winning alliance during teleop.'),
}).describe('Insights for FIRST Power Up qualification and elimination matches.')

export type EventInsights2018 = typeof EventInsights2018Schema.infer

export const EventOPRsSchema = type({
  'ccwms?': type({
    '[string]': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('CCWM for team.'),
  }).describe('A key-value pair with team key (eg `frc254`) as key and CCWM as value.'),
  'dprs?': type({
    '[string]': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('DPR for team.'),
  }).describe('A key-value pair with team key (eg `frc254`) as key and DPR as value.'),
  'oprs?': type({
    '[string]': type('number')
      .atLeast(-3.4028234663852886e38)
      .atMost(3.4028234663852886e38)
      .describe('OPR for team.'),
  }).describe('A key-value pair with team key (eg `frc254`) as key and OPR as value.'),
}).describe('OPR, DPR, and CCWM for teams at the event.')

export type EventOPRs = typeof EventOPRsSchema.infer

export const EventPredictionsSchema = type({}).describe(
  'JSON Object containing prediction information for the event. Contains year-specific information and is subject to change.',
)

export type EventPredictions = typeof EventPredictionsSchema.infer

export const EventRankingSchema = type({
  'extra_stats_info?': type(
    type({
      name: type('string').describe('Name of the field used in the `extra_stats` array.'),
      precision: type('number').describe(
        'Integer expressing the number of digits of precision in the number provided in `sort_orders`.',
      ),
    }),
  )
    .array()
    .describe(
      'List of special TBA-generated values provided in the `extra_stats` array for each item.',
    ),
  rankings: type(
    type({
      dq: type('number.integer').describe('Number of times disqualified.'),
      'extra_stats?': type('number[]').describe(
        "Additional special data on the team's performance calculated by TBA.",
      ),
      matches_played: type('number.integer').describe('Number of matches played by this team.'),
      'qual_average?': type('number.integer').describe(
        'The average match score during qualifications. Year specific. May be null if not relevant for a given year.',
      ),
      rank: type('number.integer').describe("The team's rank at the event as provided by FIRST."),
      record: WLTRecordSchema,
      'sort_orders?': type('number[]').describe(
        'Additional year-specific information, may be null. See parent `sort_order_info` for details.',
      ),
      team_key: type('string').describe('The team with this rank.'),
    }),
  )
    .array()
    .describe('List of rankings at the event.'),
  sort_order_info: type(
    type({
      name: type('string').describe('Name of the field used in the `sort_order` array.'),
      precision: type('number.integer').describe(
        'Integer expressing the number of digits of precision in the number provided in `sort_orders`.',
      ),
    }),
  )
    .array()
    .describe('List of year-specific values provided in the `sort_orders` array for each team.'),
})

export type EventRanking = typeof EventRankingSchema.infer

export const EventSimpleSchema = type({
  'city?': type('string').describe('City, town, village, etc. the event is located in.'),
  'country?': type('string').describe('Country the event is located in.'),
  'district?': DistrictListSchema,
  end_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Event end date in `yyyy-mm-dd` format.'),
  event_code: type('string').describe('Event short code, as provided by FIRST.'),
  event_type: type('number.integer').describe(
    'Event Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/event_type.py#L2',
  ),
  key: type('string').describe(
    'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
  ),
  name: type('string').describe(
    'Official name of event on record either provided by FIRST or organizers of offseason event.',
  ),
  start_date: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Event start date in `yyyy-mm-dd` format.'),
  'state_prov?': type('string').describe('State or Province the event is located in.'),
  year: type('number.integer').describe('Year the event data is for.'),
})

export type EventSimple = typeof EventSimpleSchema.infer

export const MatchAllianceSchema = type({
  'dq_team_keys?': type(type('string').describe('Team key of a disqualified team.'))
    .array()
    .describe('TBA team keys (eg `frc254`) of any disqualified teams.'),
  score: type('number.integer').describe(
    'Score for this alliance. Will be null or -1 for an unplayed match.',
  ),
  'surrogate_team_keys?': type(type('string').describe('Team key of a surrogate team.'))
    .array()
    .describe('TBA team keys (eg `frc254`) of any teams playing as a surrogate.'),
  team_keys: type(
    type('string').describe('TBA Team keys (eg `frc254`) for teams on this alliance.'),
  ).array(),
})

export type MatchAlliance = typeof MatchAllianceSchema.infer

export const MatchSchema = type({
  'actual_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of actual match start time.'),
  'alliances?': type({ 'blue?': MatchAllianceSchema, 'red?': MatchAllianceSchema }).describe(
    'A list of alliances, the teams on the alliances, and their score.',
  ),
  comp_level: type("'qm' | 'ef' | 'qf' | 'sf' | 'f'").describe(
    'The competition level the match was played at.',
  ),
  event_key: type('string').describe('Event key of the event the match was played at.'),
  key: type('string').describe(
    'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may be appended to the competition level if more than one match in required per set.',
  ),
  match_number: type('number.integer').describe(
    'The match number of the match in the competition level.',
  ),
  'post_result_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) when the match result was posted.',
    ),
  'predicted_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the TBA predicted match start time.',
    ),
  'score_breakdown?': type({}).describe(
    'Score breakdown for auto, teleop, etc. points. Varies from year to year. May be null.',
  ),
  set_number: type('number.integer').describe(
    'The set number in a series of matches where more than one match is required in the match series.',
  ),
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the scheduled match time, as taken from the published schedule.',
    ),
  'videos?': type(
    type({
      'key?': type('string').describe('Unique key representing this video'),
      'type?': type('string').describe("Can be one of 'youtube' or 'tba'"),
    }),
  )
    .array()
    .describe('Array of video objects associated with this match.'),
  'winning_alliance?': type("'red' | 'blue' | ''").describe(
    'The color (red/blue) of the winning alliance. Will contain an empty string in the event of no winner, or a tie.',
  ),
})

export type Match = typeof MatchSchema.infer

export const MatchScoreBreakdown2015AllianceSchema = type({
  'adjust_points?': 'number.integer',
  'auto_points?': 'number.integer',
  'container_count_level1?': 'number.integer',
  'container_count_level2?': 'number.integer',
  'container_count_level3?': 'number.integer',
  'container_count_level4?': 'number.integer',
  'container_count_level5?': 'number.integer',
  'container_count_level6?': 'number.integer',
  'container_points?': 'number.integer',
  'container_set?': 'boolean',
  'foul_count?': 'number.integer',
  'foul_points?': 'number.integer',
  'litter_count_container?': 'number.integer',
  'litter_count_landfill?': 'number.integer',
  'litter_count_unprocessed?': 'number.integer',
  'litter_points?': 'number.integer',
  'robot_set?': 'boolean',
  'teleop_points?': 'number.integer',
  'total_points?': 'number.integer',
  'tote_count_far?': 'number.integer',
  'tote_count_near?': 'number.integer',
  'tote_points?': 'number.integer',
  'tote_set?': 'boolean',
  'tote_stack?': 'boolean',
})

export type MatchScoreBreakdown2015Alliance = typeof MatchScoreBreakdown2015AllianceSchema.infer

export const MatchScoreBreakdown2015Schema = type({
  'blue?': MatchScoreBreakdown2015AllianceSchema,
  'coopertition?': "'None' | 'Unknown' | 'Stack'",
  'coopertition_points?': 'number.integer',
  'red?': MatchScoreBreakdown2015AllianceSchema,
}).describe('See the 2015 FMS API documentation for a description of each value')

export type MatchScoreBreakdown2015 = typeof MatchScoreBreakdown2015Schema.infer

export const MatchScoreBreakdown2016AllianceSchema = type({
  'adjustPoints?': 'number.integer',
  'autoBoulderPoints?': 'number.integer',
  'autoBouldersHigh?': 'number.integer',
  'autoBouldersLow?': 'number.integer',
  'autoCrossingPoints?': 'number.integer',
  'autoPoints?': 'number.integer',
  'autoReachPoints?': 'number.integer',
  'breachPoints?': 'number.integer',
  'capturePoints?': 'number.integer',
  'foulCount?': 'number.integer',
  'foulPoints?': 'number.integer',
  'position1crossings?': 'number.integer',
  'position2?': 'string',
  'position2crossings?': 'number.integer',
  'position3?': 'string',
  'position3crossings?': 'number.integer',
  'position4?': 'string',
  'position4crossings?': 'number.integer',
  'position5?': 'string',
  'position5crossings?': 'number.integer',
  'robot1Auto?': "'Crossed' | 'Reached' | 'None'",
  'robot2Auto?': "'Crossed' | 'Reached' | 'None'",
  'robot3Auto?': "'Crossed' | 'Reached' | 'None'",
  'techFoulCount?': 'number.integer',
  'teleopBoulderPoints?': 'number.integer',
  'teleopBouldersHigh?': 'number.integer',
  'teleopBouldersLow?': 'number.integer',
  'teleopChallengePoints?': 'number.integer',
  'teleopCrossingPoints?': 'number.integer',
  'teleopDefensesBreached?': 'boolean',
  'teleopPoints?': 'number.integer',
  'teleopScalePoints?': 'number.integer',
  'teleopTowerCaptured?': 'number.integer',
  'totalPoints?': 'number.integer',
  'towerEndStrength?': 'number.integer',
  'towerFaceA?': 'string',
  'towerFaceB?': 'string',
  'towerFaceC?': 'string',
})

export type MatchScoreBreakdown2016Alliance = typeof MatchScoreBreakdown2016AllianceSchema.infer

export const MatchScoreBreakdown2016Schema = type({
  'blue?': MatchScoreBreakdown2016AllianceSchema,
  'red?': MatchScoreBreakdown2016AllianceSchema,
}).describe('See the 2016 FMS API documentation for a description of each value.')

export type MatchScoreBreakdown2016 = typeof MatchScoreBreakdown2016Schema.infer

export const MatchScoreBreakdown2017AllianceSchema = type({
  'adjustPoints?': 'number.integer',
  'autoFuelHigh?': 'number.integer',
  'autoFuelLow?': 'number.integer',
  'autoFuelPoints?': 'number.integer',
  'autoMobilityPoints?': 'number.integer',
  'autoPoints?': 'number.integer',
  'autoRotorPoints?': 'number.integer',
  'foulCount?': 'number.integer',
  'foulPoints?': 'number.integer',
  'kPaBonusPoints?': 'number.integer',
  'kPaRankingPointAchieved?': 'boolean',
  'robot1Auto?': "'Unknown' | 'Mobility' | 'None'",
  'robot2Auto?': "'Unknown' | 'Mobility' | 'None'",
  'robot3Auto?': "'Unknown' | 'Mobility' | 'None'",
  'rotor1Auto?': 'boolean',
  'rotor1Engaged?': 'boolean',
  'rotor2Auto?': 'boolean',
  'rotor2Engaged?': 'boolean',
  'rotor3Engaged?': 'boolean',
  'rotor4Engaged?': 'boolean',
  'rotorBonusPoints?': 'number.integer',
  'rotorRankingPointAchieved?': 'boolean',
  'techFoulCount?': 'number.integer',
  'teleopFuelHigh?': 'number.integer',
  'teleopFuelLow?': 'number.integer',
  'teleopFuelPoints?': 'number.integer',
  'teleopPoints?': 'number.integer',
  'teleopRotorPoints?': 'number.integer',
  'teleopTakeoffPoints?': 'number.integer',
  'totalPoints?': 'number.integer',
  'touchpadFar?': 'string',
  'touchpadMiddle?': 'string',
  'touchpadNear?': 'string',
})

export type MatchScoreBreakdown2017Alliance = typeof MatchScoreBreakdown2017AllianceSchema.infer

export const MatchScoreBreakdown2017Schema = type({
  'blue?': MatchScoreBreakdown2017AllianceSchema,
  'red?': MatchScoreBreakdown2017AllianceSchema,
}).describe('See the 2017 FMS API documentation for a description of each value.')

export type MatchScoreBreakdown2017 = typeof MatchScoreBreakdown2017Schema.infer

export const MatchScoreBreakdown2018AllianceSchema = type({
  'adjustPoints?': 'number.integer',
  'autoOwnershipPoints?': 'number.integer',
  'autoPoints?': 'number.integer',
  'autoQuestRankingPoint?': 'boolean',
  'autoRobot1?': 'string',
  'autoRobot2?': 'string',
  'autoRobot3?': 'string',
  'autoRunPoints?': 'number.integer',
  'autoScaleOwnershipSec?': 'number.integer',
  'autoSwitchAtZero?': 'boolean',
  'autoSwitchOwnershipSec?': 'number.integer',
  'endgamePoints?': 'number.integer',
  'endgameRobot1?': 'string',
  'endgameRobot2?': 'string',
  'endgameRobot3?': 'string',
  'faceTheBossRankingPoint?': 'boolean',
  'foulCount?': 'number.integer',
  'foulPoints?': 'number.integer',
  'rp?': 'number.integer',
  'tba_gameData?': type('string').describe(
    "Unofficial TBA-computed value of the FMS provided GameData given to the alliance teams at the start of the match. 3 Character String containing `L` and `R` only. The first character represents the near switch, the 2nd the scale, and the 3rd the far, opposing, switch from the alliance's perspective. An `L` in a position indicates the platform on the left will be lit for the alliance while an `R` will indicate the right platform will be lit for the alliance. See also [WPI Screen Steps](https://wpilib.screenstepslive.com/s/currentCS/m/getting_started/l/826278-2018-game-data-details).",
  ),
  'techFoulCount?': 'number.integer',
  'teleopOwnershipPoints?': 'number.integer',
  'teleopPoints?': 'number.integer',
  'teleopScaleBoostSec?': 'number.integer',
  'teleopScaleForceSec?': 'number.integer',
  'teleopScaleOwnershipSec?': 'number.integer',
  'teleopSwitchBoostSec?': 'number.integer',
  'teleopSwitchForceSec?': 'number.integer',
  'teleopSwitchOwnershipSec?': 'number.integer',
  'totalPoints?': 'number.integer',
  'vaultBoostPlayed?': 'number.integer',
  'vaultBoostTotal?': 'number.integer',
  'vaultForcePlayed?': 'number.integer',
  'vaultForceTotal?': 'number.integer',
  'vaultLevitatePlayed?': 'number.integer',
  'vaultLevitateTotal?': 'number.integer',
  'vaultPoints?': 'number.integer',
})

export type MatchScoreBreakdown2018Alliance = typeof MatchScoreBreakdown2018AllianceSchema.infer

export const MatchScoreBreakdown2018Schema = type({
  'blue?': MatchScoreBreakdown2018AllianceSchema,
  'red?': MatchScoreBreakdown2018AllianceSchema,
}).describe(
  'See the 2018 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
)

export type MatchScoreBreakdown2018 = typeof MatchScoreBreakdown2018Schema.infer

export const MatchScoreBreakdown2019AllianceSchema = type({
  'adjustPoints?': 'number.integer',
  'autoPoints?': 'number.integer',
  'bay1?': 'string',
  'bay2?': 'string',
  'bay3?': 'string',
  'bay4?': 'string',
  'bay5?': 'string',
  'bay6?': 'string',
  'bay7?': 'string',
  'bay8?': 'string',
  'cargoPoints?': 'number.integer',
  'completeRocketRankingPoint?': 'boolean',
  'completedRocketFar?': 'boolean',
  'completedRocketNear?': 'boolean',
  'endgameRobot1?': 'string',
  'endgameRobot2?': 'string',
  'endgameRobot3?': 'string',
  'foulCount?': 'number.integer',
  'foulPoints?': 'number.integer',
  'habClimbPoints?': 'number.integer',
  'habDockingRankingPoint?': 'boolean',
  'habLineRobot1?': 'string',
  'habLineRobot2?': 'string',
  'habLineRobot3?': 'string',
  'hatchPanelPoints?': 'number.integer',
  'lowLeftRocketFar?': 'string',
  'lowLeftRocketNear?': 'string',
  'lowRightRocketFar?': 'string',
  'lowRightRocketNear?': 'string',
  'midLeftRocketFar?': 'string',
  'midLeftRocketNear?': 'string',
  'midRightRocketFar?': 'string',
  'midRightRocketNear?': 'string',
  'preMatchBay1?': 'string',
  'preMatchBay2?': 'string',
  'preMatchBay3?': 'string',
  'preMatchBay6?': 'string',
  'preMatchBay7?': 'string',
  'preMatchBay8?': 'string',
  'preMatchLevelRobot1?': 'string',
  'preMatchLevelRobot2?': 'string',
  'preMatchLevelRobot3?': 'string',
  'rp?': 'number.integer',
  'sandStormBonusPoints?': 'number.integer',
  'techFoulCount?': 'number.integer',
  'teleopPoints?': 'number.integer',
  'topLeftRocketFar?': 'string',
  'topLeftRocketNear?': 'string',
  'topRightRocketFar?': 'string',
  'topRightRocketNear?': 'string',
  'totalPoints?': 'number.integer',
})

export type MatchScoreBreakdown2019Alliance = typeof MatchScoreBreakdown2019AllianceSchema.infer

export const MatchScoreBreakdown2019Schema = type({
  'blue?': MatchScoreBreakdown2019AllianceSchema,
  'red?': MatchScoreBreakdown2019AllianceSchema,
}).describe(
  'See the 2019 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
)

export type MatchScoreBreakdown2019 = typeof MatchScoreBreakdown2019Schema.infer

export const MatchScoreBreakdown2020AllianceSchema = type({
  'adjustPoints?': 'number.integer',
  'autoCellPoints?': 'number.integer',
  'autoCellsBottom?': 'number.integer',
  'autoCellsInner?': 'number.integer',
  'autoCellsOuter?': 'number.integer',
  'autoInitLinePoints?': 'number.integer',
  'autoPoints?': 'number.integer',
  'controlPanelPoints?': 'number.integer',
  'endgamePoints?': 'number.integer',
  'endgameRobot1?': 'string',
  'endgameRobot2?': 'string',
  'endgameRobot3?': 'string',
  'endgameRungIsLevel?': 'string',
  'foulCount?': 'number.integer',
  'foulPoints?': 'number.integer',
  'initLineRobot1?': 'string',
  'initLineRobot2?': 'string',
  'initLineRobot3?': 'string',
  'rp?': 'number.integer',
  'shieldEnergizedRankingPoint?': 'boolean',
  'shieldOperationalRankingPoint?': 'boolean',
  'stage1Activated?': 'boolean',
  'stage2Activated?': 'boolean',
  'stage3Activated?': 'boolean',
  'stage3TargetColor?': 'string',
  'tba_numRobotsHanging?': type('number.integer').describe(
    'Unofficial TBA-computed value that counts the number of robots who were hanging at the end of the match.',
  ),
  'tba_shieldEnergizedRankingPointFromFoul?': type('boolean').describe(
    'Unofficial TBA-computed value that indicates whether the shieldEnergizedRankingPoint was earned normally or awarded due to a foul.',
  ),
  'techFoulCount?': 'number.integer',
  'teleopCellPoints?': 'number.integer',
  'teleopCellsBottom?': 'number.integer',
  'teleopCellsInner?': 'number.integer',
  'teleopCellsOuter?': 'number.integer',
  'teleopPoints?': 'number.integer',
  'totalPoints?': 'number.integer',
})

export type MatchScoreBreakdown2020Alliance = typeof MatchScoreBreakdown2020AllianceSchema.infer

export const MatchScoreBreakdown2020Schema = type({
  'blue?': MatchScoreBreakdown2020AllianceSchema,
  'red?': MatchScoreBreakdown2020AllianceSchema,
}).describe(
  'See the 2020 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
)

export type MatchScoreBreakdown2020 = typeof MatchScoreBreakdown2020Schema.infer

export const MatchScoreBreakdown2022AllianceSchema = type({
  'adjustPoints?': 'number.integer',
  'autoCargoLowerBlue?': 'number.integer',
  'autoCargoLowerFar?': 'number.integer',
  'autoCargoLowerNear?': 'number.integer',
  'autoCargoLowerRed?': 'number.integer',
  'autoCargoPoints?': 'number.integer',
  'autoCargoTotal?': 'number.integer',
  'autoCargoUpperBlue?': 'number.integer',
  'autoCargoUpperFar?': 'number.integer',
  'autoCargoUpperNear?': 'number.integer',
  'autoCargoUpperRed?': 'number.integer',
  'autoPoints?': 'number.integer',
  'autoTaxiPoints?': 'number.integer',
  'cargoBonusRankingPoint?': 'boolean',
  'endgamePoints?': 'number.integer',
  'endgameRobot1?': "'Traversal' | 'High' | 'Mid' | 'Low' | 'None'",
  'endgameRobot2?': "'Traversal' | 'High' | 'Mid' | 'Low' | 'None'",
  'endgameRobot3?': "'Traversal' | 'High' | 'Mid' | 'Low' | 'None'",
  'foulCount?': 'number.integer',
  'foulPoints?': 'number.integer',
  'hangarBonusRankingPoint?': 'boolean',
  'matchCargoTotal?': 'number.integer',
  'quintetAchieved?': 'boolean',
  'rp?': 'number.integer',
  'taxiRobot1?': "'Yes' | 'No'",
  'taxiRobot2?': "'Yes' | 'No'",
  'taxiRobot3?': "'Yes' | 'No'",
  'techFoulCount?': 'number.integer',
  'teleopCargoLowerBlue?': 'number.integer',
  'teleopCargoLowerFar?': 'number.integer',
  'teleopCargoLowerNear?': 'number.integer',
  'teleopCargoLowerRed?': 'number.integer',
  'teleopCargoPoints?': 'number.integer',
  'teleopCargoTotal?': 'number.integer',
  'teleopCargoUpperBlue?': 'number.integer',
  'teleopCargoUpperFar?': 'number.integer',
  'teleopCargoUpperNear?': 'number.integer',
  'teleopCargoUpperRed?': 'number.integer',
  'teleopPoints?': 'number.integer',
  'totalPoints?': 'number.integer',
})

export type MatchScoreBreakdown2022Alliance = typeof MatchScoreBreakdown2022AllianceSchema.infer

export const MatchScoreBreakdown2022Schema = type({
  'blue?': MatchScoreBreakdown2022AllianceSchema,
  'red?': MatchScoreBreakdown2022AllianceSchema,
}).describe(
  'See the 2022 FMS API documentation for a description of each value. https://frc-api-docs.firstinspires.org',
)

export type MatchScoreBreakdown2022 = typeof MatchScoreBreakdown2022Schema.infer

export const MatchSimpleSchema = type({
  'actual_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of actual match start time.'),
  'alliances?': type({ 'blue?': MatchAllianceSchema, 'red?': MatchAllianceSchema }).describe(
    'A list of alliances, the teams on the alliances, and their score.',
  ),
  comp_level: type("'qm' | 'ef' | 'qf' | 'sf' | 'f'").describe(
    'The competition level the match was played at.',
  ),
  event_key: type('string').describe('Event key of the event the match was played at.'),
  key: type('string').describe(
    'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may append the competition level if more than one match in required per set.',
  ),
  match_number: type('number.integer').describe(
    'The match number of the match in the competition level.',
  ),
  'predicted_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the TBA predicted match start time.',
    ),
  set_number: type('number.integer').describe(
    'The set number in a series of matches where more than one match is required in the match series.',
  ),
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the scheduled match time, as taken from the published schedule.',
    ),
  'winning_alliance?': type("'red' | 'blue' | ''").describe(
    'The color (red/blue) of the winning alliance. Will contain an empty string in the event of no winner, or a tie.',
  ),
})

export type MatchSimple = typeof MatchSimpleSchema.infer

export const MatchTimeseries2018Schema = type({
  'blue_auto_quest?': type('number.integer').describe(
    '1 if the blue alliance is credited with the AUTO QUEST, 0 if not.',
  ),
  'blue_boost_count?': type('number.integer').describe(
    'Number of POWER CUBES in the BOOST section of the blue alliance VAULT.',
  ),
  'blue_boost_played?': type('number.integer').describe(
    'Returns 1 if the blue alliance BOOST was played, or 0 if not played.',
  ),
  'blue_current_powerup?': type('string').describe(
    'Name of the current blue alliance POWER UP being played, or `null`.',
  ),
  'blue_face_the_boss?': type('number.integer').describe(
    '1 if the blue alliance is credited with FACING THE BOSS, 0 if not.',
  ),
  'blue_force_count?': type('number.integer').describe(
    'Number of POWER CUBES in the FORCE section of the blue alliance VAULT.',
  ),
  'blue_force_played?': type('number.integer').describe(
    'Returns 1 if the blue alliance FORCE was played, or 0 if not played.',
  ),
  'blue_levitate_count?': type('number.integer').describe(
    'Number of POWER CUBES in the LEVITATE section of the blue alliance VAULT.',
  ),
  'blue_levitate_played?': type('number.integer').describe(
    'Returns 1 if the blue alliance LEVITATE was played, or 0 if not played.',
  ),
  'blue_powerup_time_remaining?': type('string').describe(
    'Number of seconds remaining in the blue alliance POWER UP time, or 0 if none is active.',
  ),
  'blue_scale_owned?': type('number.integer').describe(
    '1 if the blue alliance owns the SCALE, 0 if not.',
  ),
  'blue_score?': type('number.integer').describe('Current score for the blue alliance.'),
  'blue_switch_owned?': type('number.integer').describe(
    '1 if the blue alliance owns their SWITCH, 0 if not.',
  ),
  'event_key?': type('string').describe(
    'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
  ),
  'match_id?': type('string').describe(
    'Match ID consisting of the level, match number, and set number, eg `qm45` or `f1m1`.',
  ),
  'mode?': type('string').describe(
    'Current mode of play, can be `pre_match`, `auto`, `telop`, or `post_match`.',
  ),
  'play?': 'number.integer',
  'red_auto_quest?': type('number.integer').describe(
    '1 if the red alliance is credited with the AUTO QUEST, 0 if not.',
  ),
  'red_boost_count?': type('number.integer').describe(
    'Number of POWER CUBES in the BOOST section of the red alliance VAULT.',
  ),
  'red_boost_played?': type('number.integer').describe(
    'Returns 1 if the red alliance BOOST was played, or 0 if not played.',
  ),
  'red_current_powerup?': type('string').describe(
    'Name of the current red alliance POWER UP being played, or `null`.',
  ),
  'red_face_the_boss?': type('number.integer').describe(
    '1 if the red alliance is credited with FACING THE BOSS, 0 if not.',
  ),
  'red_force_count?': type('number.integer').describe(
    'Number of POWER CUBES in the FORCE section of the red alliance VAULT.',
  ),
  'red_force_played?': type('number.integer').describe(
    'Returns 1 if the red alliance FORCE was played, or 0 if not played.',
  ),
  'red_levitate_count?': type('number.integer').describe(
    'Number of POWER CUBES in the LEVITATE section of the red alliance VAULT.',
  ),
  'red_levitate_played?': type('number.integer').describe(
    'Returns 1 if the red alliance LEVITATE was played, or 0 if not played.',
  ),
  'red_powerup_time_remaining?': type('string').describe(
    'Number of seconds remaining in the red alliance POWER UP time, or 0 if none is active.',
  ),
  'red_scale_owned?': type('number.integer').describe(
    '1 if the red alliance owns the SCALE, 0 if not.',
  ),
  'red_score?': type('number.integer').describe('Current score for the red alliance.'),
  'red_switch_owned?': type('number.integer').describe(
    '1 if the red alliance owns their SWITCH, 0 if not.',
  ),
  'time_remaining?': type('number.integer').describe(
    'Amount of time remaining in the match, only valid during `auto` and `teleop` modes.',
  ),
}).describe(
  'Timeseries data for the 2018 game *FIRST* POWER UP.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This model is currently under active development and may change at any time, including in breaking ways.',
)

export type MatchTimeseries2018 = typeof MatchTimeseries2018Schema.infer

export const MediaSchema = type({
  'details?': type({}).describe('If required, a JSON dict of additional media information.'),
  'direct_url?': type('string').describe('Direct URL to the media.'),
  foreign_key: type('string').describe('The key used to identify this media on the media site.'),
  'preferred?': type('boolean').describe('True if the media is of high quality.'),
  type: type(
    "'youtube' | 'cdphotothread' | 'imgur' | 'facebook-profile' | 'youtube-channel' | 'twitter-profile' | 'github-profile' | 'instagram-profile' | 'periscope-profile' | 'grabcad' | 'instagram-image' | 'external-link' | 'avatar'",
  ).describe('String type of the media element.'),
  'view_url?': type('string').describe(
    'The URL that leads to the full web page for the media, if one exists.',
  ),
}).describe(
  'The `Media` object contains a reference for most any media associated with a team or event on TBA.',
)

export type Media = typeof MediaSchema.infer

export const TeamSchema = type({
  'address?': type('string').describe('Will be NULL, for future development.'),
  'city?': type('string').describe(
    'City of team derived from parsing the address registered with FIRST.',
  ),
  'country?': type('string').describe(
    'Country of team derived from parsing the address registered with FIRST.',
  ),
  'gmaps_place_id?': type('string').describe('Will be NULL, for future development.'),
  'gmaps_url?': type('string.url').describe('Will be NULL, for future development.'),
  'home_championship?': type({}).describe(
    "Location of the team's home championship each year as a key-value pair. The year (as a string) is the key, and the city is the value.",
  ),
  key: type('string').describe(
    'TBA team key with the format `frcXXXX` with `XXXX` representing the team number.',
  ),
  'lat?': type('number').describe('Will be NULL, for future development.'),
  'lng?': type('number').describe('Will be NULL, for future development.'),
  'location_name?': type('string').describe('Will be NULL, for future development.'),
  'motto?': type('string').describe(
    "Team's motto as provided by FIRST. This field is deprecated and will return null - will be removed at end-of-season in 2019.",
  ),
  name: type('string').describe('Official long name registered with FIRST.'),
  'nickname?': type('string').describe('Team nickname provided by FIRST.'),
  'postal_code?': type('string').describe('Postal code from the team address.'),
  'rookie_year?': type('number.integer').describe('First year the team officially competed.'),
  'school_name?': type('string').describe(
    'Name of team school or affilited group registered with FIRST.',
  ),
  'state_prov?': type('string').describe(
    'State of team derived from parsing the address registered with FIRST.',
  ),
  team_number: type('number.integer').describe('Official team number issued by FIRST.'),
  'website?': type('string.url').describe('Official website associated with the team.'),
})

export type Team = typeof TeamSchema.infer

export const TeamEventStatusAllianceBackupSchema = type({
  'in?': type('string').describe('TBA key for the backup team called in.'),
  'out?': type('string').describe('TBA key for the team replaced by the backup.'),
}).describe('Backup status, may be null.')

export type TeamEventStatusAllianceBackup = typeof TeamEventStatusAllianceBackupSchema.infer

export const TeamEventStatusAllianceSchema = type({
  'backup?': TeamEventStatusAllianceBackupSchema,
  'name?': type('string').describe('Alliance name, may be null.'),
  number: type('number.integer').describe('Alliance number.'),
  pick: type('number.integer').describe(
    'Order the team was picked in the alliance from 0-2, with 0 being alliance captain.',
  ),
})

export type TeamEventStatusAlliance = typeof TeamEventStatusAllianceSchema.infer

export const TeamEventStatusPlayoffSchema = type({
  'current_level_record?': WLTRecordSchema,
  'level?': type("'qm' | 'ef' | 'qf' | 'sf' | 'f'").describe(
    'The highest playoff level the team reached.',
  ),
  'playoff_average?': type('number.integer').describe(
    'The average match score during playoffs. Year specific. May be null if not relevant for a given year.',
  ),
  'record?': WLTRecordSchema,
  'status?': type("'won' | 'eliminated' | 'playing'").describe(
    'Current competition status for the playoffs.',
  ),
}).describe(
  'Playoff status for this team, may be null if the team did not make playoffs, or playoffs have not begun.',
)

export type TeamEventStatusPlayoff = typeof TeamEventStatusPlayoffSchema.infer

export const TeamEventStatusRankSchema = type({
  'num_teams?': type('number.integer').describe('Number of teams ranked.'),
  'ranking?': type({
    'dq?': type('number.integer').describe('Number of matches the team was disqualified for.'),
    'matches_played?': type('number.integer').describe('Number of matches played.'),
    'qual_average?': type('number').describe(
      'For some years, average qualification score. Can be null.',
    ),
    'rank?': type('number.integer').describe('Relative rank of this team.'),
    'record?': WLTRecordSchema,
    'sort_orders?': type('number[]').describe(
      'Ordered list of values used to determine the rank. See the `sort_order_info` property for the name of each value.',
    ),
    'team_key?': type('string').describe('TBA team key for this rank.'),
  }),
  'sort_order_info?': type(
    type({
      'name?': type('string').describe(
        'The descriptive name of the value used to sort the ranking.',
      ),
      'precision?': type('number.integer').describe(
        'The number of digits of precision used for this value, eg `2` would correspond to a value of `101.11` while `0` would correspond to `101`.',
      ),
    }),
  )
    .array()
    .describe('Ordered list of names corresponding to the elements of the `sort_orders` array.'),
  'status?': 'string',
})

export type TeamEventStatusRank = typeof TeamEventStatusRankSchema.infer

export const TeamEventStatusSchema = type({
  'alliance?': TeamEventStatusAllianceSchema,
  'alliance_status_str?': type('string').describe(
    "An HTML formatted string suitable for display to the user containing the team's alliance pick status.",
  ),
  'last_match_key?': type('string').describe(
    'TBA match key for the last match the team played in at this event, or null.',
  ),
  'next_match_key?': type('string').describe(
    'TBA match key for the next match the team is scheduled to play in at this event, or null.',
  ),
  'overall_status_str?': type('string').describe(
    "An HTML formatted string suitable for display to the user containing the team's overall status summary of the event.",
  ),
  'playoff?': TeamEventStatusPlayoffSchema,
  'playoff_status_str?': type('string').describe(
    "An HTML formatter string suitable for display to the user containing the team's playoff status.",
  ),
  'qual?': TeamEventStatusRankSchema,
})

export type TeamEventStatus = typeof TeamEventStatusSchema.infer

export const TeamRobotSchema = type({
  key: type('string').describe('Internal TBA identifier for this robot.'),
  robot_name: type('string').describe('Name of the robot as provided by the team.'),
  team_key: type('string').describe('TBA team key for this robot.'),
  year: type('number.integer').describe('Year this robot competed in.'),
})

export type TeamRobot = typeof TeamRobotSchema.infer

export const TeamSimpleSchema = type({
  'city?': type('string').describe(
    'City of team derived from parsing the address registered with FIRST.',
  ),
  'country?': type('string').describe(
    'Country of team derived from parsing the address registered with FIRST.',
  ),
  key: type('string').describe(
    'TBA team key with the format `frcXXXX` with `XXXX` representing the team number.',
  ),
  name: type('string').describe('Official long name registered with FIRST.'),
  'nickname?': type('string').describe('Team nickname provided by FIRST.'),
  'state_prov?': type('string').describe(
    'State of team derived from parsing the address registered with FIRST.',
  ),
  team_number: type('number.integer').describe('Official team number issued by FIRST.'),
})

export type TeamSimple = typeof TeamSimpleSchema.infer

export const ZebraTeamSchema = type({
  team_key: type('string').describe('The TBA team key for the Zebra MotionWorks data.'),
  xs: type('number[]').describe(
    'A list containing doubles and nulls representing a teams X position in feet at the corresponding timestamp. A null value represents no tracking data for a given timestamp.',
  ),
  ys: type('number[]').describe(
    'A list containing doubles and nulls representing a teams Y position in feet at the corresponding timestamp. A null value represents no tracking data for a given timestamp.',
  ),
})

export type ZebraTeam = typeof ZebraTeamSchema.infer

export const ZebraSchema = type({
  alliances: type({
    'blue?': type(ZebraTeamSchema).array().describe('Zebra data for teams on the blue alliance'),
    'red?': type(ZebraTeamSchema)
      .array()
      .describe('Zebra MotionWorks data for teams on the red alliance'),
  }),
  key: type('string').describe(
    'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may be appended to the competition level if more than one match in required per set.',
  ),
  times: type('number[]').describe(
    'A list of relative timestamps for each data point. Each timestamp will correspond to the X and Y value at the same index in a team xs and ys arrays. `times`, all teams `xs` and all teams `ys` are guarenteed to be the same length.',
  ),
})

export type Zebra = typeof ZebraSchema.infer

export const IfNoneMatchParamsSchema = type('string')
export const DistrictKeyParamsSchema = type('string')
export const EventKeyParamsSchema = type('string')
export const MatchKeyParamsSchema = type('string')
export const MediaTagParamsSchema = type('string')
export const PageNumParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const TeamKeyParamsSchema = type('string')
export const YearParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})

export const ApiKeySecurityScheme = {
  description:
    'Your TBA v3 API Key can be obtained from your [Account Page](/account) on the TBA website.',
  in: 'header',
  name: 'X-TBA-Auth-Key',
  type: 'apiKey',
}

export const NotModifiedResponse = { description: 'Not Modified - Use Local Cached Value' }
export const UnauthorizedResponse = { description: '' }

export const getDistrictDistrictKeyEventsHandler = defineHandler({
  param: { '~standard': type({ district_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(EventSchema).array()['~standard'] },
})

export const getDistrictDistrictKeyEventsKeysHandler = defineHandler({
  param: { '~standard': type({ district_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type('string[]').describe('Array of Event Keys')['~standard'] },
})

export const getDistrictDistrictKeyEventsSimpleHandler = defineHandler({
  param: { '~standard': type({ district_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(EventSimpleSchema).array()['~standard'] },
})

export const getDistrictDistrictKeyRankingsHandler = defineHandler({
  param: { '~standard': type({ district_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(DistrictRankingSchema).array()['~standard'] },
})

export const getDistrictDistrictKeyTeamsHandler = defineHandler({
  param: { '~standard': type({ district_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(TeamSchema).array()['~standard'] },
})

export const getDistrictDistrictKeyTeamsKeysHandler = defineHandler({
  param: { '~standard': type({ district_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type('string[]').describe('Array of Team Keys')['~standard'] },
})

export const getDistrictDistrictKeyTeamsSimpleHandler = defineHandler({
  param: { '~standard': type({ district_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(TeamSimpleSchema).array()['~standard'] },
})

export const getDistrictsYearHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(DistrictListSchema).array()['~standard'] },
})

export const getEventEventKeyHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': EventSchema['~standard'] },
})

export const getEventEventKeyAlliancesHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(EliminationAllianceSchema).array()['~standard'] },
})

export const getEventEventKeyAwardsHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(AwardSchema).array()['~standard'] },
})

export const getEventEventKeyDistrictPointsHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': EventDistrictPointsSchema['~standard'] },
})

export const getEventEventKeyInsightsHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': EventInsightsSchema['~standard'] },
})

export const getEventEventKeyMatchesHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(MatchSchema).array()['~standard'] },
})

export const getEventEventKeyMatchesKeysHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type('string[]').describe('Array of Match Keys')['~standard'] },
})

export const getEventEventKeyMatchesSimpleHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(MatchSimpleSchema).array()['~standard'] },
})

export const getEventEventKeyMatchesTimeseriesHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(type('string').describe('Match Key')).array()['~standard'] },
})

export const getEventEventKeyOprsHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': EventOPRsSchema['~standard'] },
})

export const getEventEventKeyPredictionsHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': EventPredictionsSchema['~standard'] },
})

export const getEventEventKeyRankingsHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': EventRankingSchema['~standard'] },
})

export const getEventEventKeySimpleHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': EventSimpleSchema['~standard'] },
})

export const getEventEventKeyTeamsHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(TeamSchema).array()['~standard'] },
})

export const getEventEventKeyTeamsKeysHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type('string[]').describe('Array of Team Keys')['~standard'] },
})

export const getEventEventKeyTeamsSimpleHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(TeamSimpleSchema).array()['~standard'] },
})

export const getEventEventKeyTeamsStatusesHandler = defineHandler({
  param: { '~standard': type({ event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: {
    '~standard': type({ '[string]': TeamEventStatusSchema }).describe(
      'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
    )['~standard'],
  },
})

export const getEventsYearHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(EventSchema).array()['~standard'] },
})

export const getEventsYearKeysHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type('string[]').describe('Array of Event Keys')['~standard'] },
})

export const getEventsYearSimpleHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(EventSimpleSchema).array()['~standard'] },
})

export const getMatchMatchKeyHandler = defineHandler({
  param: { '~standard': type({ match_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': MatchSchema['~standard'] },
})

export const getMatchMatchKeySimpleHandler = defineHandler({
  param: { '~standard': type({ match_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': MatchSimpleSchema['~standard'] },
})

export const getMatchMatchKeyTimeseriesHandler = defineHandler({
  param: { '~standard': type({ match_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(type({})).array()['~standard'] },
})

export const getMatchMatchKeyZebraMotionworksHandler = defineHandler({
  param: { '~standard': type({ match_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': ZebraSchema['~standard'] },
})

export const getStatusHandler = defineHandler({
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': APIStatusSchema['~standard'] },
})

export const getTeamTeamKeyHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': TeamSchema['~standard'] },
})

export const getTeamTeamKeyAwardsHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(AwardSchema).array()['~standard'] },
})

export const getTeamTeamKeyAwardsYearHandler = defineHandler({
  param: {
    '~standard': type({
      team_key: 'string',
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(AwardSchema).array()['~standard'] },
})

export const getTeamTeamKeyDistrictsHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(DistrictListSchema).array()['~standard'] },
})

export const getTeamTeamKeyEventEventKeyAwardsHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string', event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(AwardSchema).array()['~standard'] },
})

export const getTeamTeamKeyEventEventKeyMatchesHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string', event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(MatchSchema).array()['~standard'] },
})

export const getTeamTeamKeyEventEventKeyMatchesKeysHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string', event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type('string[]').describe('Array of Match Keys')['~standard'] },
})

export const getTeamTeamKeyEventEventKeyMatchesSimpleHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string', event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(MatchSchema).array()['~standard'] },
})

export const getTeamTeamKeyEventEventKeyStatusHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string', event_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': TeamEventStatusSchema['~standard'] },
})

export const getTeamTeamKeyEventsHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(EventSchema).array()['~standard'] },
})

export const getTeamTeamKeyEventsKeysHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type('string[]').describe('Array of Event Keys')['~standard'] },
})

export const getTeamTeamKeyEventsSimpleHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(EventSimpleSchema).array()['~standard'] },
})

export const getTeamTeamKeyEventsYearHandler = defineHandler({
  param: {
    '~standard': type({
      team_key: 'string',
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(EventSchema).array()['~standard'] },
})

export const getTeamTeamKeyEventsYearKeysHandler = defineHandler({
  param: {
    '~standard': type({
      team_key: 'string',
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type('string[]').describe('Array of Event Keys')['~standard'] },
})

export const getTeamTeamKeyEventsYearSimpleHandler = defineHandler({
  param: {
    '~standard': type({
      team_key: 'string',
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(EventSimpleSchema).array()['~standard'] },
})

export const getTeamTeamKeyEventsYearStatusesHandler = defineHandler({
  param: {
    '~standard': type({
      team_key: 'string',
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: {
    '~standard': type({ '[string]': TeamEventStatusSchema }).describe(
      'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
    )['~standard'],
  },
})

export const getTeamTeamKeyMatchesYearHandler = defineHandler({
  param: {
    '~standard': type({
      team_key: 'string',
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(MatchSchema).array()['~standard'] },
})

export const getTeamTeamKeyMatchesYearKeysHandler = defineHandler({
  param: {
    '~standard': type({
      team_key: 'string',
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type('string[]').describe('Array of Match Keys')['~standard'] },
})

export const getTeamTeamKeyMatchesYearSimpleHandler = defineHandler({
  param: {
    '~standard': type({
      team_key: 'string',
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(MatchSimpleSchema).array()['~standard'] },
})

export const getTeamTeamKeyMediaTagMediaTagHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string', media_tag: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(MediaSchema).array()['~standard'] },
})

export const getTeamTeamKeyMediaTagMediaTagYearHandler = defineHandler({
  param: {
    '~standard': type({
      team_key: 'string',
      media_tag: 'string',
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(MediaSchema).array()['~standard'] },
})

export const getTeamTeamKeyMediaYearHandler = defineHandler({
  param: {
    '~standard': type({
      team_key: 'string',
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(MediaSchema).array()['~standard'] },
})

export const getTeamTeamKeyRobotsHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(TeamRobotSchema).array()['~standard'] },
})

export const getTeamTeamKeySimpleHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': TeamSimpleSchema['~standard'] },
})

export const getTeamTeamKeySocialMediaHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(MediaSchema).array()['~standard'] },
})

export const getTeamTeamKeyYearsParticipatedHandler = defineHandler({
  param: { '~standard': type({ team_key: 'string' })['~standard'] },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type('number.integer[]')['~standard'] },
})

export const getTeamsPageNumHandler = defineHandler({
  param: {
    '~standard': type({
      page_num: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(TeamSchema).array()['~standard'] },
})

export const getTeamsPageNumKeysHandler = defineHandler({
  param: {
    '~standard': type({
      page_num: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type('string[]')['~standard'] },
})

export const getTeamsPageNumSimpleHandler = defineHandler({
  param: {
    '~standard': type({
      page_num: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(TeamSimpleSchema).array()['~standard'] },
})

export const getTeamsYearPageNumHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      page_num: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(TeamSchema).array()['~standard'] },
})

export const getTeamsYearPageNumKeysHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      page_num: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type('string[]').describe('Array of Team Keys')['~standard'] },
})

export const getTeamsYearPageNumSimpleHandler = defineHandler({
  param: {
    '~standard': type({
      year: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      page_num: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  header: { '~standard': type({ 'if-none-match?': 'string' })['~standard'] },
  response: { '~standard': type(TeamSimpleSchema).array()['~standard'] },
})
