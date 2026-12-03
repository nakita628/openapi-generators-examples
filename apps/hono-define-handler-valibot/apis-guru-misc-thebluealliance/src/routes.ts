import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const APIStatusAppVersionSchema = v.object({
  latest_app_version: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Internal use - Latest application version available.'),
  ),
  min_app_version: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Internal use - Minimum application version required to correctly connect and process data.',
    ),
  ),
})

export type APIStatusAppVersion = v.InferOutput<typeof APIStatusAppVersionSchema>

export const APIStatusSchema = v.object({
  android: APIStatusAppVersionSchema,
  current_season: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Year of the current FRC season.'),
  ),
  down_events: v.pipe(
    v.array(v.string()),
    v.description(
      'An array of strings containing event keys of any active events that are no longer updating.',
    ),
  ),
  ios: APIStatusAppVersionSchema,
  is_datafeed_down: v.pipe(
    v.boolean(),
    v.description('True if the entire FMS API provided by FIRST is down.'),
  ),
  max_season: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Maximum FRC season year for valid queries.'),
  ),
})

export type APIStatus = v.InferOutput<typeof APIStatusSchema>

export const AwardRecipientSchema = v.pipe(
  v.partial(
    v.object({
      awardee: v.pipe(
        v.string(),
        v.description('The name of the individual given the award. May be null.'),
      ),
      team_key: v.pipe(
        v.string(),
        v.description('The TBA team key for the team that was given the award. May be null.'),
      ),
    }),
  ),
  v.description(
    'An `Award_Recipient` object represents the team and/or person who received an award at an event.',
  ),
)

export type AwardRecipient = v.InferOutput<typeof AwardRecipientSchema>

export const AwardSchema = v.object({
  award_type: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Type of award given. See https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/award_type.py#L6',
    ),
  ),
  event_key: v.pipe(v.string(), v.description('The event_key of the event the award was won at.')),
  name: v.pipe(
    v.string(),
    v.description('The name of the award as provided by FIRST. May vary for the same award type.'),
  ),
  recipient_list: v.pipe(
    v.array(AwardRecipientSchema),
    v.description(
      "A list of recipients of the award at the event. May have either a team_key or an awardee, both, or neither (in the case the award wasn't awarded at the event).",
    ),
  ),
  year: v.pipe(v.pipe(v.number(), v.integer()), v.description('The year this award was won.')),
})

export type Award = v.InferOutput<typeof AwardSchema>

export const DistrictListSchema = v.object({
  abbreviation: v.pipe(v.string(), v.description('The short identifier for the district.')),
  display_name: v.pipe(v.string(), v.description('The long name for the district.')),
  key: v.pipe(v.string(), v.description('Key for this district, e.g. `2016ne`.')),
  year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year this district participated.')),
})

export type DistrictList = v.InferOutput<typeof DistrictListSchema>

export const DistrictRankingSchema = v.pipe(
  v.object({
    event_points: v.optional(
      v.pipe(
        v.array(
          v.object({
            alliance_points: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Points awarded for alliance selection.'),
            ),
            award_points: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Points awarded for event awards.'),
            ),
            district_cmp: v.pipe(
              v.boolean(),
              v.description('`true` if this event is a District Championship event.'),
            ),
            elim_points: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Points awarded for elimination match performance.'),
            ),
            event_key: v.pipe(v.string(), v.description('TBA Event key for this event.')),
            qual_points: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Points awarded for qualification match performance.'),
            ),
            total: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total points awarded at this event.'),
            ),
          }),
        ),
        v.description('List of events that contributed to the point total for the team.'),
      ),
    ),
    point_total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total district points for the team.'),
    ),
    rank: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Numerical rank of the team, 1 being top rank.'),
    ),
    rookie_bonus: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Any points added to a team as a result of the rookie bonus.'),
      ),
    ),
    team_key: v.pipe(v.string(), v.description('TBA team key for the team.')),
  }),
  v.description('Rank of a team in a district.'),
)

export type DistrictRanking = v.InferOutput<typeof DistrictRankingSchema>

export const WLTRecordSchema = v.pipe(
  v.object({
    losses: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of losses.')),
    ties: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of ties.')),
    wins: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of wins.')),
  }),
  v.description('A Win-Loss-Tie record for a team, or an alliance.'),
)

export type WLTRecord = v.InferOutput<typeof WLTRecordSchema>

export const EliminationAllianceSchema = v.object({
  backup: v.optional(
    v.pipe(
      v.partial(
        v.object({
          in: v.pipe(v.string(), v.description('Team key that was called in as the backup.')),
          out: v.pipe(v.string(), v.description('Team key that was replaced by the backup team.')),
        }),
      ),
      v.description('Backup team called in, may be null.'),
    ),
  ),
  declines: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.description('Team key that declined the alliance.'))),
      v.description('List of teams that declined the alliance.'),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.description('Alliance name, may be null.'))),
  picks: v.pipe(
    v.array(v.pipe(v.string(), v.description('Team key picked for the alliance.'))),
    v.description('List of team keys picked for the alliance. First pick is captain.'),
  ),
  status: v.optional(
    v.partial(
      v.object({
        current_level_record: WLTRecordSchema,
        level: v.string(),
        playoff_average: v.number(),
        record: WLTRecordSchema,
        status: v.string(),
      }),
    ),
  ),
})

export type EliminationAlliance = v.InferOutput<typeof EliminationAllianceSchema>

export const WebcastSchema = v.object({
  channel: v.pipe(
    v.string(),
    v.description(
      'Type specific channel information. May be the YouTube stream, or Twitch channel name. In the case of iframe types, contains HTML to embed the stream in an HTML iframe.',
    ),
  ),
  date: v.optional(
    v.pipe(
      v.string(),
      v.description('The date for the webcast in `yyyy-mm-dd` format. May be null.'),
    ),
  ),
  file: v.optional(
    v.pipe(
      v.string(),
      v.description('File identification as may be required for some types. May be null.'),
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description('Type of webcast, typically descriptive of the streaming provider.'),
  ),
})

export type Webcast = v.InferOutput<typeof WebcastSchema>

export const EventSchema = v.object({
  address: v.optional(
    v.pipe(v.string(), v.description("Address of the event's venue, if available.")),
  ),
  city: v.optional(
    v.pipe(v.string(), v.description('City, town, village, etc. the event is located in.')),
  ),
  country: v.optional(v.pipe(v.string(), v.description('Country the event is located in.'))),
  district: v.optional(DistrictListSchema),
  division_keys: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('An array of event keys for the divisions at this event.'),
    ),
  ),
  end_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Event end date in `yyyy-mm-dd` format.'),
  ),
  event_code: v.pipe(v.string(), v.description('Event short code, as provided by FIRST.')),
  event_type: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Event Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/event_type.py#L2',
    ),
  ),
  event_type_string: v.pipe(
    v.string(),
    v.description('Event Type, eg Regional, District, or Offseason.'),
  ),
  first_event_code: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Public facing event code used by FIRST (on frc-events.firstinspires.org, for example)',
      ),
    ),
  ),
  first_event_id: v.optional(
    v.pipe(
      v.string(),
      v.description('The FIRST internal Event ID, used to link to the event on the FRC webpage.'),
    ),
  ),
  gmaps_place_id: v.optional(
    v.pipe(v.string(), v.description('Google Maps Place ID for the event address.')),
  ),
  gmaps_url: v.optional(
    v.pipe(v.pipe(v.string(), v.url()), v.description('Link to address location on Google Maps.')),
  ),
  key: v.pipe(
    v.string(),
    v.description(
      'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
    ),
  ),
  lat: v.optional(v.pipe(v.number(), v.description('Latitude for the event address.'))),
  lng: v.optional(v.pipe(v.number(), v.description('Longitude for the event address.'))),
  location_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Name of the location at the address for the event, eg. Blue Alliance High School.',
      ),
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'Official name of event on record either provided by FIRST or organizers of offseason event.',
    ),
  ),
  parent_event_key: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "The TBA Event key that represents the event's parent. Used to link back to the event from a division event. It is also the inverse relation of `divison_keys`.",
      ),
    ),
  ),
  playoff_type: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Playoff Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/playoff_type.py#L4, or null.',
      ),
    ),
  ),
  playoff_type_string: v.optional(
    v.pipe(v.string(), v.description('String representation of the `playoff_type`, or null.')),
  ),
  postal_code: v.optional(v.pipe(v.string(), v.description('Postal code from the event address.'))),
  short_name: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Same as `name` but doesn't include event specifiers, such as 'Regional' or 'District'. May be null.",
      ),
    ),
  ),
  start_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Event start date in `yyyy-mm-dd` format.'),
  ),
  state_prov: v.optional(
    v.pipe(v.string(), v.description('State or Province the event is located in.')),
  ),
  timezone: v.optional(v.pipe(v.string(), v.description('Timezone name.'))),
  webcasts: v.optional(v.array(WebcastSchema)),
  website: v.optional(v.pipe(v.string(), v.description("The event's website, if any."))),
  week: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        "Week of the event relative to the first official season event, zero-indexed. Only valid for Regionals, Districts, and District Championships. Null otherwise. (Eg. A season with a week 0 'preseason' event does not count, and week 1 events will show 0 here. Seasons with a week 0.5 regional event will show week 0 for those event(s) and week 1 for week 1 events and so on.)",
      ),
    ),
  ),
  year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the event data is for.')),
})

export type Event = v.InferOutput<typeof EventSchema>

export const EventDistrictPointsSchema = v.object({
  points: v.pipe(
    v.record(
      v.string(),
      v.object({
        alliance_points: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Points awarded for alliance selection'),
        ),
        award_points: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Points awarded for event awards.'),
        ),
        elim_points: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Points awarded for elimination match performance.'),
        ),
        qual_points: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Points awarded for qualification match performance.'),
        ),
        total: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Total points awarded at this event.'),
        ),
      }),
    ),
    v.description(
      'Points gained for each team at the event. Stored as a key-value pair with the team key as the key, and an object describing the points as its value.',
    ),
  ),
  tiebreakers: v.optional(
    v.pipe(
      v.record(
        v.string(),
        v.partial(
          v.object({
            highest_qual_scores: v.array(v.pipe(v.number(), v.integer())),
            qual_wins: v.pipe(v.number(), v.integer()),
          }),
        ),
      ),
      v.description(
        'Tiebreaker values for each team at the event. Stored as a key-value pair with the team key as the key, and an object describing the tiebreaker elements as its value.',
      ),
    ),
  ),
})

export type EventDistrictPoints = v.InferOutput<typeof EventDistrictPointsSchema>

export const EventInsightsSchema = v.pipe(
  v.partial(
    v.object({
      playoff: v.pipe(
        v.partial(v.object({})),
        v.description('Insights for the playoff round of an event'),
      ),
      qual: v.pipe(
        v.partial(v.object({})),
        v.description('Inights for the qualification round of an event'),
      ),
    }),
  ),
  v.description(
    'A year-specific event insight object expressed as a JSON string, separated in to `qual` and `playoff` fields. See also Event_Insights_2016, Event_Insights_2017, etc.',
  ),
)

export type EventInsights = v.InferOutput<typeof EventInsightsSchema>

export const EventInsights2016Schema = v.pipe(
  v.object({
    A_ChevalDeFrise: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'For the Cheval De Frise - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      ),
    ),
    A_Portcullis: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'For the Portcullis - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      ),
    ),
    B_Moat: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'For the Moat - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      ),
    ),
    B_Ramparts: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'For the Ramparts - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      ),
    ),
    C_Drawbridge: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'For the Drawbridge - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      ),
    ),
    C_SallyPort: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'For the Sally Port - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      ),
    ),
    D_RockWall: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'For the Rock Wall - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      ),
    ),
    D_RoughTerrain: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'For the Rough Terrain - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      ),
    ),
    LowBar: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'For the Low Bar - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      ),
    ),
    average_auto_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average autonomous score.'),
    ),
    average_boulder_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average boulder score.'),
    ),
    average_crossing_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average crossing score.'),
    ),
    average_foul_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average foul score.'),
    ),
    average_high_goals: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average number of high goals scored.'),
    ),
    average_low_goals: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average number of low goals scored.'),
    ),
    average_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average total score.'),
    ),
    average_tower_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average tower score.'),
    ),
    average_win_margin: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average margin of victory.'),
    ),
    average_win_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average winning score.'),
    ),
    breaches: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times breached, number of opportunities to breach, and percentage.',
      ),
    ),
    captures: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times captured, number of opportunities to capture, and percentage.',
      ),
    ),
    challenges: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times challenged, number of opportunities to challenge, and percentage.',
      ),
    ),
    high_score: v.pipe(
      v.array(v.string()),
      v.description(
        'An array with three values, high score, match key from the match with the high score, and the name of the match.',
      ),
    ),
    scales: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times scaled, number of opportunities to scale, and percentage.',
      ),
    ),
  }),
  v.description('Insights for FIRST Stronghold qualification and elimination matches.'),
)

export type EventInsights2016 = v.InferOutput<typeof EventInsights2016Schema>

export const EventInsights2017Schema = v.pipe(
  v.object({
    average_foul_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average foul score.'),
    ),
    average_fuel_points: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average fuel points scored.'),
    ),
    average_fuel_points_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average fuel points scored during auto.'),
    ),
    average_fuel_points_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average fuel points scored during teleop.'),
    ),
    average_high_goals: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average points scored in the high goal.'),
    ),
    average_high_goals_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average points scored in the high goal during auto.'),
    ),
    average_high_goals_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average points scored in the high goal during teleop.'),
    ),
    average_low_goals: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average points scored in the low goal.'),
    ),
    average_low_goals_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average points scored in the low goal during auto.'),
    ),
    average_low_goals_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average points scored in the low goal during teleop.'),
    ),
    average_mobility_points_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average mobility points scored during auto.'),
    ),
    average_points_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average points scored during auto.'),
    ),
    average_points_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average points scored during teleop.'),
    ),
    average_rotor_points: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average rotor points scored.'),
    ),
    average_rotor_points_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average rotor points scored during auto.'),
    ),
    average_rotor_points_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average rotor points scored during teleop.'),
    ),
    average_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average score.'),
    ),
    average_takeoff_points_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average takeoff points scored during teleop.'),
    ),
    average_win_margin: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average margin of victory.'),
    ),
    average_win_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average winning score.'),
    ),
    high_kpa: v.pipe(
      v.array(v.string()),
      v.description(
        'An array with three values, kPa scored, match key from the match with the high kPa, and the name of the match',
      ),
    ),
    high_score: v.pipe(
      v.array(v.string()),
      v.description(
        'An array with three values, high score, match key from the match with the high score, and the name of the match',
      ),
    ),
    kpa_achieved: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times kPa bonus achieved, number of opportunities to bonus, and percentage.',
      ),
    ),
    mobility_counts: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times mobility bonus achieved, number of opportunities to bonus, and percentage.',
      ),
    ),
    rotor_1_engaged: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times rotor 1 engaged, number of opportunities to engage, and percentage.',
      ),
    ),
    rotor_1_engaged_auto: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times rotor 1 engaged in auto, number of opportunities to engage in auto, and percentage.',
      ),
    ),
    rotor_2_engaged: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times rotor 2 engaged, number of opportunities to engage, and percentage.',
      ),
    ),
    rotor_2_engaged_auto: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times rotor 2 engaged in auto, number of opportunities to engage in auto, and percentage.',
      ),
    ),
    rotor_3_engaged: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times rotor 3 engaged, number of opportunities to engage, and percentage.',
      ),
    ),
    rotor_4_engaged: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times rotor 4 engaged, number of opportunities to engage, and percentage.',
      ),
    ),
    takeoff_counts: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times takeoff was counted, number of opportunities to takeoff, and percentage.',
      ),
    ),
    unicorn_matches: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times a unicorn match (Win + kPa & Rotor Bonuses) occured, number of opportunities to have a unicorn match, and percentage.',
      ),
    ),
  }),
  v.description('Insights for FIRST STEAMWORKS qualification and elimination matches.'),
)

export type EventInsights2017 = v.InferOutput<typeof EventInsights2017Schema>

export const EventInsights2018Schema = v.pipe(
  v.object({
    auto_quest_achieved: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times auto quest was completed, number of opportunities to complete the auto quest, and percentage.',
      ),
    ),
    average_boost_played: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average number of boost power up scored (out of 3).'),
    ),
    average_endgame_points: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average endgame points.'),
    ),
    average_force_played: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average number of force power up scored (out of 3).'),
    ),
    average_foul_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average foul score.'),
    ),
    average_points_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average points scored during auto.'),
    ),
    average_points_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average points scored during teleop.'),
    ),
    average_run_points_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average mobility points scored during auto.'),
    ),
    average_scale_ownership_points: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average scale ownership points scored.'),
    ),
    average_scale_ownership_points_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average scale ownership points scored during auto.'),
    ),
    average_scale_ownership_points_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average scale ownership points scored during teleop.'),
    ),
    average_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average score.'),
    ),
    average_switch_ownership_points: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average switch ownership points scored.'),
    ),
    average_switch_ownership_points_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average switch ownership points scored during auto.'),
    ),
    average_switch_ownership_points_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average switch ownership points scored during teleop.'),
    ),
    average_vault_points: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average value points scored.'),
    ),
    average_win_margin: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average margin of victory.'),
    ),
    average_win_score: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average winning score.'),
    ),
    boost_played_counts: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times a boost power up was played, number of opportunities to play a boost power up, and percentage.',
      ),
    ),
    climb_counts: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times a climb occurred, number of opportunities to climb, and percentage.',
      ),
    ),
    face_the_boss_achieved: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times an alliance faced the boss, number of opportunities to face the boss, and percentage.',
      ),
    ),
    force_played_counts: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times a force power up was played, number of opportunities to play a force power up, and percentage.',
      ),
    ),
    high_score: v.pipe(
      v.array(v.string()),
      v.description(
        'An array with three values, high score, match key from the match with the high score, and the name of the match',
      ),
    ),
    levitate_played_counts: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times a levitate power up was played, number of opportunities to play a levitate power up, and percentage.',
      ),
    ),
    run_counts_auto: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times a team scored mobility points in auto, number of opportunities to score mobility points in auto, and percentage.',
      ),
    ),
    scale_neutral_percentage: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average scale neutral percentage.'),
    ),
    scale_neutral_percentage_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average scale neutral percentage during auto.'),
    ),
    scale_neutral_percentage_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average scale neutral percentage during teleop.'),
    ),
    switch_owned_counts_auto: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times a switch was owned during auto, number of opportunities to own a switch during auto, and percentage.',
      ),
    ),
    unicorn_matches: v.pipe(
      v.array(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      ),
      v.description(
        'An array with three values, number of times a unicorn match (Win + Auto Quest + Face the Boss) occurred, number of opportunities to have a unicorn match, and percentage.',
      ),
    ),
    winning_opp_switch_denial_percentage_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Average opposing switch denail percentage for the winning alliance during teleop.',
      ),
    ),
    winning_own_switch_ownership_percentage: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average own switch ownership percentage for the winning alliance.'),
    ),
    winning_own_switch_ownership_percentage_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Average own switch ownership percentage for the winning alliance during auto.',
      ),
    ),
    winning_own_switch_ownership_percentage_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description(
        'Average own switch ownership percentage for the winning alliance during teleop.',
      ),
    ),
    winning_scale_ownership_percentage: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average scale ownership percentage for the winning alliance.'),
    ),
    winning_scale_ownership_percentage_auto: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average scale ownership percentage for the winning alliance during auto.'),
    ),
    winning_scale_ownership_percentage_teleop: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.description('Average scale ownership percentage for the winning alliance during teleop.'),
    ),
  }),
  v.description('Insights for FIRST Power Up qualification and elimination matches.'),
)

export type EventInsights2018 = v.InferOutput<typeof EventInsights2018Schema>

export const EventOPRsSchema = v.pipe(
  v.partial(
    v.object({
      ccwms: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('CCWM for team.'),
          ),
        ),
        v.description('A key-value pair with team key (eg `frc254`) as key and CCWM as value.'),
      ),
      dprs: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('DPR for team.'),
          ),
        ),
        v.description('A key-value pair with team key (eg `frc254`) as key and DPR as value.'),
      ),
      oprs: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('OPR for team.'),
          ),
        ),
        v.description('A key-value pair with team key (eg `frc254`) as key and OPR as value.'),
      ),
    }),
  ),
  v.description('OPR, DPR, and CCWM for teams at the event.'),
)

export type EventOPRs = v.InferOutput<typeof EventOPRsSchema>

export const EventPredictionsSchema = v.pipe(
  v.object({}),
  v.description(
    'JSON Object containing prediction information for the event. Contains year-specific information and is subject to change.',
  ),
)

export type EventPredictions = v.InferOutput<typeof EventPredictionsSchema>

export const EventRankingSchema = v.object({
  extra_stats_info: v.optional(
    v.pipe(
      v.array(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('Name of the field used in the `extra_stats` array.'),
          ),
          precision: v.pipe(
            v.number(),
            v.description(
              'Integer expressing the number of digits of precision in the number provided in `sort_orders`.',
            ),
          ),
        }),
      ),
      v.description(
        'List of special TBA-generated values provided in the `extra_stats` array for each item.',
      ),
    ),
  ),
  rankings: v.pipe(
    v.array(
      v.object({
        dq: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of times disqualified.')),
        extra_stats: v.optional(
          v.pipe(
            v.array(v.number()),
            v.description("Additional special data on the team's performance calculated by TBA."),
          ),
        ),
        matches_played: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of matches played by this team.'),
        ),
        qual_average: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The average match score during qualifications. Year specific. May be null if not relevant for a given year.',
            ),
          ),
        ),
        rank: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description("The team's rank at the event as provided by FIRST."),
        ),
        record: WLTRecordSchema,
        sort_orders: v.optional(
          v.pipe(
            v.array(v.number()),
            v.description(
              'Additional year-specific information, may be null. See parent `sort_order_info` for details.',
            ),
          ),
        ),
        team_key: v.pipe(v.string(), v.description('The team with this rank.')),
      }),
    ),
    v.description('List of rankings at the event.'),
  ),
  sort_order_info: v.pipe(
    v.array(
      v.object({
        name: v.pipe(
          v.string(),
          v.description('Name of the field used in the `sort_order` array.'),
        ),
        precision: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Integer expressing the number of digits of precision in the number provided in `sort_orders`.',
          ),
        ),
      }),
    ),
    v.description(
      'List of year-specific values provided in the `sort_orders` array for each team.',
    ),
  ),
})

export type EventRanking = v.InferOutput<typeof EventRankingSchema>

export const EventSimpleSchema = v.object({
  city: v.optional(
    v.pipe(v.string(), v.description('City, town, village, etc. the event is located in.')),
  ),
  country: v.optional(v.pipe(v.string(), v.description('Country the event is located in.'))),
  district: v.optional(DistrictListSchema),
  end_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Event end date in `yyyy-mm-dd` format.'),
  ),
  event_code: v.pipe(v.string(), v.description('Event short code, as provided by FIRST.')),
  event_type: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Event Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/event_type.py#L2',
    ),
  ),
  key: v.pipe(
    v.string(),
    v.description(
      'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
    ),
  ),
  name: v.pipe(
    v.string(),
    v.description(
      'Official name of event on record either provided by FIRST or organizers of offseason event.',
    ),
  ),
  start_date: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description('Event start date in `yyyy-mm-dd` format.'),
  ),
  state_prov: v.optional(
    v.pipe(v.string(), v.description('State or Province the event is located in.')),
  ),
  year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year the event data is for.')),
})

export type EventSimple = v.InferOutput<typeof EventSimpleSchema>

export const MatchAllianceSchema = v.object({
  dq_team_keys: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.description('Team key of a disqualified team.'))),
      v.description('TBA team keys (eg `frc254`) of any disqualified teams.'),
    ),
  ),
  score: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Score for this alliance. Will be null or -1 for an unplayed match.'),
  ),
  surrogate_team_keys: v.optional(
    v.pipe(
      v.array(v.pipe(v.string(), v.description('Team key of a surrogate team.'))),
      v.description('TBA team keys (eg `frc254`) of any teams playing as a surrogate.'),
    ),
  ),
  team_keys: v.array(
    v.pipe(v.string(), v.description('TBA Team keys (eg `frc254`) for teams on this alliance.')),
  ),
})

export type MatchAlliance = v.InferOutput<typeof MatchAllianceSchema>

export const MatchSchema = v.object({
  actual_time: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of actual match start time.',
      ),
    ),
  ),
  alliances: v.optional(
    v.pipe(
      v.partial(v.object({ blue: MatchAllianceSchema, red: MatchAllianceSchema })),
      v.description('A list of alliances, the teams on the alliances, and their score.'),
    ),
  ),
  comp_level: v.pipe(
    v.picklist(['qm', 'ef', 'qf', 'sf', 'f']),
    v.description('The competition level the match was played at.'),
  ),
  event_key: v.pipe(v.string(), v.description('Event key of the event the match was played at.')),
  key: v.pipe(
    v.string(),
    v.description(
      'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may be appended to the competition level if more than one match in required per set.',
    ),
  ),
  match_number: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The match number of the match in the competition level.'),
  ),
  post_result_time: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) when the match result was posted.',
      ),
    ),
  ),
  predicted_time: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the TBA predicted match start time.',
      ),
    ),
  ),
  score_breakdown: v.optional(
    v.pipe(
      v.partial(v.object({})),
      v.description(
        'Score breakdown for auto, teleop, etc. points. Varies from year to year. May be null.',
      ),
    ),
  ),
  set_number: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The set number in a series of matches where more than one match is required in the match series.',
    ),
  ),
  time: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the scheduled match time, as taken from the published schedule.',
      ),
    ),
  ),
  videos: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            key: v.pipe(v.string(), v.description('Unique key representing this video')),
            type: v.pipe(v.string(), v.description("Can be one of 'youtube' or 'tba'")),
          }),
        ),
      ),
      v.description('Array of video objects associated with this match.'),
    ),
  ),
  winning_alliance: v.optional(
    v.pipe(
      v.picklist(['red', 'blue', '']),
      v.description(
        'The color (red/blue) of the winning alliance. Will contain an empty string in the event of no winner, or a tie.',
      ),
    ),
  ),
})

export type Match = v.InferOutput<typeof MatchSchema>

export const MatchScoreBreakdown2015AllianceSchema = v.partial(
  v.object({
    adjust_points: v.pipe(v.number(), v.integer()),
    auto_points: v.pipe(v.number(), v.integer()),
    container_count_level1: v.pipe(v.number(), v.integer()),
    container_count_level2: v.pipe(v.number(), v.integer()),
    container_count_level3: v.pipe(v.number(), v.integer()),
    container_count_level4: v.pipe(v.number(), v.integer()),
    container_count_level5: v.pipe(v.number(), v.integer()),
    container_count_level6: v.pipe(v.number(), v.integer()),
    container_points: v.pipe(v.number(), v.integer()),
    container_set: v.boolean(),
    foul_count: v.pipe(v.number(), v.integer()),
    foul_points: v.pipe(v.number(), v.integer()),
    litter_count_container: v.pipe(v.number(), v.integer()),
    litter_count_landfill: v.pipe(v.number(), v.integer()),
    litter_count_unprocessed: v.pipe(v.number(), v.integer()),
    litter_points: v.pipe(v.number(), v.integer()),
    robot_set: v.boolean(),
    teleop_points: v.pipe(v.number(), v.integer()),
    total_points: v.pipe(v.number(), v.integer()),
    tote_count_far: v.pipe(v.number(), v.integer()),
    tote_count_near: v.pipe(v.number(), v.integer()),
    tote_points: v.pipe(v.number(), v.integer()),
    tote_set: v.boolean(),
    tote_stack: v.boolean(),
  }),
)

export type MatchScoreBreakdown2015Alliance = v.InferOutput<
  typeof MatchScoreBreakdown2015AllianceSchema
>

export const MatchScoreBreakdown2015Schema = v.pipe(
  v.partial(
    v.object({
      blue: MatchScoreBreakdown2015AllianceSchema,
      coopertition: v.picklist(['None', 'Unknown', 'Stack']),
      coopertition_points: v.pipe(v.number(), v.integer()),
      red: MatchScoreBreakdown2015AllianceSchema,
    }),
  ),
  v.description('See the 2015 FMS API documentation for a description of each value'),
)

export type MatchScoreBreakdown2015 = v.InferOutput<typeof MatchScoreBreakdown2015Schema>

export const MatchScoreBreakdown2016AllianceSchema = v.partial(
  v.object({
    adjustPoints: v.pipe(v.number(), v.integer()),
    autoBoulderPoints: v.pipe(v.number(), v.integer()),
    autoBouldersHigh: v.pipe(v.number(), v.integer()),
    autoBouldersLow: v.pipe(v.number(), v.integer()),
    autoCrossingPoints: v.pipe(v.number(), v.integer()),
    autoPoints: v.pipe(v.number(), v.integer()),
    autoReachPoints: v.pipe(v.number(), v.integer()),
    breachPoints: v.pipe(v.number(), v.integer()),
    capturePoints: v.pipe(v.number(), v.integer()),
    foulCount: v.pipe(v.number(), v.integer()),
    foulPoints: v.pipe(v.number(), v.integer()),
    position1crossings: v.pipe(v.number(), v.integer()),
    position2: v.string(),
    position2crossings: v.pipe(v.number(), v.integer()),
    position3: v.string(),
    position3crossings: v.pipe(v.number(), v.integer()),
    position4: v.string(),
    position4crossings: v.pipe(v.number(), v.integer()),
    position5: v.string(),
    position5crossings: v.pipe(v.number(), v.integer()),
    robot1Auto: v.picklist(['Crossed', 'Reached', 'None']),
    robot2Auto: v.picklist(['Crossed', 'Reached', 'None']),
    robot3Auto: v.picklist(['Crossed', 'Reached', 'None']),
    techFoulCount: v.pipe(v.number(), v.integer()),
    teleopBoulderPoints: v.pipe(v.number(), v.integer()),
    teleopBouldersHigh: v.pipe(v.number(), v.integer()),
    teleopBouldersLow: v.pipe(v.number(), v.integer()),
    teleopChallengePoints: v.pipe(v.number(), v.integer()),
    teleopCrossingPoints: v.pipe(v.number(), v.integer()),
    teleopDefensesBreached: v.boolean(),
    teleopPoints: v.pipe(v.number(), v.integer()),
    teleopScalePoints: v.pipe(v.number(), v.integer()),
    teleopTowerCaptured: v.pipe(v.number(), v.integer()),
    totalPoints: v.pipe(v.number(), v.integer()),
    towerEndStrength: v.pipe(v.number(), v.integer()),
    towerFaceA: v.string(),
    towerFaceB: v.string(),
    towerFaceC: v.string(),
  }),
)

export type MatchScoreBreakdown2016Alliance = v.InferOutput<
  typeof MatchScoreBreakdown2016AllianceSchema
>

export const MatchScoreBreakdown2016Schema = v.pipe(
  v.partial(
    v.object({
      blue: MatchScoreBreakdown2016AllianceSchema,
      red: MatchScoreBreakdown2016AllianceSchema,
    }),
  ),
  v.description('See the 2016 FMS API documentation for a description of each value.'),
)

export type MatchScoreBreakdown2016 = v.InferOutput<typeof MatchScoreBreakdown2016Schema>

export const MatchScoreBreakdown2017AllianceSchema = v.partial(
  v.object({
    adjustPoints: v.pipe(v.number(), v.integer()),
    autoFuelHigh: v.pipe(v.number(), v.integer()),
    autoFuelLow: v.pipe(v.number(), v.integer()),
    autoFuelPoints: v.pipe(v.number(), v.integer()),
    autoMobilityPoints: v.pipe(v.number(), v.integer()),
    autoPoints: v.pipe(v.number(), v.integer()),
    autoRotorPoints: v.pipe(v.number(), v.integer()),
    foulCount: v.pipe(v.number(), v.integer()),
    foulPoints: v.pipe(v.number(), v.integer()),
    kPaBonusPoints: v.pipe(v.number(), v.integer()),
    kPaRankingPointAchieved: v.boolean(),
    robot1Auto: v.picklist(['Unknown', 'Mobility', 'None']),
    robot2Auto: v.picklist(['Unknown', 'Mobility', 'None']),
    robot3Auto: v.picklist(['Unknown', 'Mobility', 'None']),
    rotor1Auto: v.boolean(),
    rotor1Engaged: v.boolean(),
    rotor2Auto: v.boolean(),
    rotor2Engaged: v.boolean(),
    rotor3Engaged: v.boolean(),
    rotor4Engaged: v.boolean(),
    rotorBonusPoints: v.pipe(v.number(), v.integer()),
    rotorRankingPointAchieved: v.boolean(),
    techFoulCount: v.pipe(v.number(), v.integer()),
    teleopFuelHigh: v.pipe(v.number(), v.integer()),
    teleopFuelLow: v.pipe(v.number(), v.integer()),
    teleopFuelPoints: v.pipe(v.number(), v.integer()),
    teleopPoints: v.pipe(v.number(), v.integer()),
    teleopRotorPoints: v.pipe(v.number(), v.integer()),
    teleopTakeoffPoints: v.pipe(v.number(), v.integer()),
    totalPoints: v.pipe(v.number(), v.integer()),
    touchpadFar: v.string(),
    touchpadMiddle: v.string(),
    touchpadNear: v.string(),
  }),
)

export type MatchScoreBreakdown2017Alliance = v.InferOutput<
  typeof MatchScoreBreakdown2017AllianceSchema
>

export const MatchScoreBreakdown2017Schema = v.pipe(
  v.partial(
    v.object({
      blue: MatchScoreBreakdown2017AllianceSchema,
      red: MatchScoreBreakdown2017AllianceSchema,
    }),
  ),
  v.description('See the 2017 FMS API documentation for a description of each value.'),
)

export type MatchScoreBreakdown2017 = v.InferOutput<typeof MatchScoreBreakdown2017Schema>

export const MatchScoreBreakdown2018AllianceSchema = v.partial(
  v.object({
    adjustPoints: v.pipe(v.number(), v.integer()),
    autoOwnershipPoints: v.pipe(v.number(), v.integer()),
    autoPoints: v.pipe(v.number(), v.integer()),
    autoQuestRankingPoint: v.boolean(),
    autoRobot1: v.string(),
    autoRobot2: v.string(),
    autoRobot3: v.string(),
    autoRunPoints: v.pipe(v.number(), v.integer()),
    autoScaleOwnershipSec: v.pipe(v.number(), v.integer()),
    autoSwitchAtZero: v.boolean(),
    autoSwitchOwnershipSec: v.pipe(v.number(), v.integer()),
    endgamePoints: v.pipe(v.number(), v.integer()),
    endgameRobot1: v.string(),
    endgameRobot2: v.string(),
    endgameRobot3: v.string(),
    faceTheBossRankingPoint: v.boolean(),
    foulCount: v.pipe(v.number(), v.integer()),
    foulPoints: v.pipe(v.number(), v.integer()),
    rp: v.pipe(v.number(), v.integer()),
    tba_gameData: v.pipe(
      v.string(),
      v.description(
        "Unofficial TBA-computed value of the FMS provided GameData given to the alliance teams at the start of the match. 3 Character String containing `L` and `R` only. The first character represents the near switch, the 2nd the scale, and the 3rd the far, opposing, switch from the alliance's perspective. An `L` in a position indicates the platform on the left will be lit for the alliance while an `R` will indicate the right platform will be lit for the alliance. See also [WPI Screen Steps](https://wpilib.screenstepslive.com/s/currentCS/m/getting_started/l/826278-2018-game-data-details).",
      ),
    ),
    techFoulCount: v.pipe(v.number(), v.integer()),
    teleopOwnershipPoints: v.pipe(v.number(), v.integer()),
    teleopPoints: v.pipe(v.number(), v.integer()),
    teleopScaleBoostSec: v.pipe(v.number(), v.integer()),
    teleopScaleForceSec: v.pipe(v.number(), v.integer()),
    teleopScaleOwnershipSec: v.pipe(v.number(), v.integer()),
    teleopSwitchBoostSec: v.pipe(v.number(), v.integer()),
    teleopSwitchForceSec: v.pipe(v.number(), v.integer()),
    teleopSwitchOwnershipSec: v.pipe(v.number(), v.integer()),
    totalPoints: v.pipe(v.number(), v.integer()),
    vaultBoostPlayed: v.pipe(v.number(), v.integer()),
    vaultBoostTotal: v.pipe(v.number(), v.integer()),
    vaultForcePlayed: v.pipe(v.number(), v.integer()),
    vaultForceTotal: v.pipe(v.number(), v.integer()),
    vaultLevitatePlayed: v.pipe(v.number(), v.integer()),
    vaultLevitateTotal: v.pipe(v.number(), v.integer()),
    vaultPoints: v.pipe(v.number(), v.integer()),
  }),
)

export type MatchScoreBreakdown2018Alliance = v.InferOutput<
  typeof MatchScoreBreakdown2018AllianceSchema
>

export const MatchScoreBreakdown2018Schema = v.pipe(
  v.partial(
    v.object({
      blue: MatchScoreBreakdown2018AllianceSchema,
      red: MatchScoreBreakdown2018AllianceSchema,
    }),
  ),
  v.description(
    'See the 2018 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
  ),
)

export type MatchScoreBreakdown2018 = v.InferOutput<typeof MatchScoreBreakdown2018Schema>

export const MatchScoreBreakdown2019AllianceSchema = v.partial(
  v.object({
    adjustPoints: v.pipe(v.number(), v.integer()),
    autoPoints: v.pipe(v.number(), v.integer()),
    bay1: v.string(),
    bay2: v.string(),
    bay3: v.string(),
    bay4: v.string(),
    bay5: v.string(),
    bay6: v.string(),
    bay7: v.string(),
    bay8: v.string(),
    cargoPoints: v.pipe(v.number(), v.integer()),
    completeRocketRankingPoint: v.boolean(),
    completedRocketFar: v.boolean(),
    completedRocketNear: v.boolean(),
    endgameRobot1: v.string(),
    endgameRobot2: v.string(),
    endgameRobot3: v.string(),
    foulCount: v.pipe(v.number(), v.integer()),
    foulPoints: v.pipe(v.number(), v.integer()),
    habClimbPoints: v.pipe(v.number(), v.integer()),
    habDockingRankingPoint: v.boolean(),
    habLineRobot1: v.string(),
    habLineRobot2: v.string(),
    habLineRobot3: v.string(),
    hatchPanelPoints: v.pipe(v.number(), v.integer()),
    lowLeftRocketFar: v.string(),
    lowLeftRocketNear: v.string(),
    lowRightRocketFar: v.string(),
    lowRightRocketNear: v.string(),
    midLeftRocketFar: v.string(),
    midLeftRocketNear: v.string(),
    midRightRocketFar: v.string(),
    midRightRocketNear: v.string(),
    preMatchBay1: v.string(),
    preMatchBay2: v.string(),
    preMatchBay3: v.string(),
    preMatchBay6: v.string(),
    preMatchBay7: v.string(),
    preMatchBay8: v.string(),
    preMatchLevelRobot1: v.string(),
    preMatchLevelRobot2: v.string(),
    preMatchLevelRobot3: v.string(),
    rp: v.pipe(v.number(), v.integer()),
    sandStormBonusPoints: v.pipe(v.number(), v.integer()),
    techFoulCount: v.pipe(v.number(), v.integer()),
    teleopPoints: v.pipe(v.number(), v.integer()),
    topLeftRocketFar: v.string(),
    topLeftRocketNear: v.string(),
    topRightRocketFar: v.string(),
    topRightRocketNear: v.string(),
    totalPoints: v.pipe(v.number(), v.integer()),
  }),
)

export type MatchScoreBreakdown2019Alliance = v.InferOutput<
  typeof MatchScoreBreakdown2019AllianceSchema
>

export const MatchScoreBreakdown2019Schema = v.pipe(
  v.partial(
    v.object({
      blue: MatchScoreBreakdown2019AllianceSchema,
      red: MatchScoreBreakdown2019AllianceSchema,
    }),
  ),
  v.description(
    'See the 2019 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
  ),
)

export type MatchScoreBreakdown2019 = v.InferOutput<typeof MatchScoreBreakdown2019Schema>

export const MatchScoreBreakdown2020AllianceSchema = v.partial(
  v.object({
    adjustPoints: v.pipe(v.number(), v.integer()),
    autoCellPoints: v.pipe(v.number(), v.integer()),
    autoCellsBottom: v.pipe(v.number(), v.integer()),
    autoCellsInner: v.pipe(v.number(), v.integer()),
    autoCellsOuter: v.pipe(v.number(), v.integer()),
    autoInitLinePoints: v.pipe(v.number(), v.integer()),
    autoPoints: v.pipe(v.number(), v.integer()),
    controlPanelPoints: v.pipe(v.number(), v.integer()),
    endgamePoints: v.pipe(v.number(), v.integer()),
    endgameRobot1: v.string(),
    endgameRobot2: v.string(),
    endgameRobot3: v.string(),
    endgameRungIsLevel: v.string(),
    foulCount: v.pipe(v.number(), v.integer()),
    foulPoints: v.pipe(v.number(), v.integer()),
    initLineRobot1: v.string(),
    initLineRobot2: v.string(),
    initLineRobot3: v.string(),
    rp: v.pipe(v.number(), v.integer()),
    shieldEnergizedRankingPoint: v.boolean(),
    shieldOperationalRankingPoint: v.boolean(),
    stage1Activated: v.boolean(),
    stage2Activated: v.boolean(),
    stage3Activated: v.boolean(),
    stage3TargetColor: v.string(),
    tba_numRobotsHanging: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'Unofficial TBA-computed value that counts the number of robots who were hanging at the end of the match.',
      ),
    ),
    tba_shieldEnergizedRankingPointFromFoul: v.pipe(
      v.boolean(),
      v.description(
        'Unofficial TBA-computed value that indicates whether the shieldEnergizedRankingPoint was earned normally or awarded due to a foul.',
      ),
    ),
    techFoulCount: v.pipe(v.number(), v.integer()),
    teleopCellPoints: v.pipe(v.number(), v.integer()),
    teleopCellsBottom: v.pipe(v.number(), v.integer()),
    teleopCellsInner: v.pipe(v.number(), v.integer()),
    teleopCellsOuter: v.pipe(v.number(), v.integer()),
    teleopPoints: v.pipe(v.number(), v.integer()),
    totalPoints: v.pipe(v.number(), v.integer()),
  }),
)

export type MatchScoreBreakdown2020Alliance = v.InferOutput<
  typeof MatchScoreBreakdown2020AllianceSchema
>

export const MatchScoreBreakdown2020Schema = v.pipe(
  v.partial(
    v.object({
      blue: MatchScoreBreakdown2020AllianceSchema,
      red: MatchScoreBreakdown2020AllianceSchema,
    }),
  ),
  v.description(
    'See the 2020 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
  ),
)

export type MatchScoreBreakdown2020 = v.InferOutput<typeof MatchScoreBreakdown2020Schema>

export const MatchScoreBreakdown2022AllianceSchema = v.partial(
  v.object({
    adjustPoints: v.pipe(v.number(), v.integer()),
    autoCargoLowerBlue: v.pipe(v.number(), v.integer()),
    autoCargoLowerFar: v.pipe(v.number(), v.integer()),
    autoCargoLowerNear: v.pipe(v.number(), v.integer()),
    autoCargoLowerRed: v.pipe(v.number(), v.integer()),
    autoCargoPoints: v.pipe(v.number(), v.integer()),
    autoCargoTotal: v.pipe(v.number(), v.integer()),
    autoCargoUpperBlue: v.pipe(v.number(), v.integer()),
    autoCargoUpperFar: v.pipe(v.number(), v.integer()),
    autoCargoUpperNear: v.pipe(v.number(), v.integer()),
    autoCargoUpperRed: v.pipe(v.number(), v.integer()),
    autoPoints: v.pipe(v.number(), v.integer()),
    autoTaxiPoints: v.pipe(v.number(), v.integer()),
    cargoBonusRankingPoint: v.boolean(),
    endgamePoints: v.pipe(v.number(), v.integer()),
    endgameRobot1: v.picklist(['Traversal', 'High', 'Mid', 'Low', 'None']),
    endgameRobot2: v.picklist(['Traversal', 'High', 'Mid', 'Low', 'None']),
    endgameRobot3: v.picklist(['Traversal', 'High', 'Mid', 'Low', 'None']),
    foulCount: v.pipe(v.number(), v.integer()),
    foulPoints: v.pipe(v.number(), v.integer()),
    hangarBonusRankingPoint: v.boolean(),
    matchCargoTotal: v.pipe(v.number(), v.integer()),
    quintetAchieved: v.boolean(),
    rp: v.pipe(v.number(), v.integer()),
    taxiRobot1: v.picklist(['Yes', 'No']),
    taxiRobot2: v.picklist(['Yes', 'No']),
    taxiRobot3: v.picklist(['Yes', 'No']),
    techFoulCount: v.pipe(v.number(), v.integer()),
    teleopCargoLowerBlue: v.pipe(v.number(), v.integer()),
    teleopCargoLowerFar: v.pipe(v.number(), v.integer()),
    teleopCargoLowerNear: v.pipe(v.number(), v.integer()),
    teleopCargoLowerRed: v.pipe(v.number(), v.integer()),
    teleopCargoPoints: v.pipe(v.number(), v.integer()),
    teleopCargoTotal: v.pipe(v.number(), v.integer()),
    teleopCargoUpperBlue: v.pipe(v.number(), v.integer()),
    teleopCargoUpperFar: v.pipe(v.number(), v.integer()),
    teleopCargoUpperNear: v.pipe(v.number(), v.integer()),
    teleopCargoUpperRed: v.pipe(v.number(), v.integer()),
    teleopPoints: v.pipe(v.number(), v.integer()),
    totalPoints: v.pipe(v.number(), v.integer()),
  }),
)

export type MatchScoreBreakdown2022Alliance = v.InferOutput<
  typeof MatchScoreBreakdown2022AllianceSchema
>

export const MatchScoreBreakdown2022Schema = v.pipe(
  v.partial(
    v.object({
      blue: MatchScoreBreakdown2022AllianceSchema,
      red: MatchScoreBreakdown2022AllianceSchema,
    }),
  ),
  v.description(
    'See the 2022 FMS API documentation for a description of each value. https://frc-api-docs.firstinspires.org',
  ),
)

export type MatchScoreBreakdown2022 = v.InferOutput<typeof MatchScoreBreakdown2022Schema>

export const MatchSimpleSchema = v.object({
  actual_time: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of actual match start time.',
      ),
    ),
  ),
  alliances: v.optional(
    v.pipe(
      v.partial(v.object({ blue: MatchAllianceSchema, red: MatchAllianceSchema })),
      v.description('A list of alliances, the teams on the alliances, and their score.'),
    ),
  ),
  comp_level: v.pipe(
    v.picklist(['qm', 'ef', 'qf', 'sf', 'f']),
    v.description('The competition level the match was played at.'),
  ),
  event_key: v.pipe(v.string(), v.description('Event key of the event the match was played at.')),
  key: v.pipe(
    v.string(),
    v.description(
      'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may append the competition level if more than one match in required per set.',
    ),
  ),
  match_number: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('The match number of the match in the competition level.'),
  ),
  predicted_time: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the TBA predicted match start time.',
      ),
    ),
  ),
  set_number: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'The set number in a series of matches where more than one match is required in the match series.',
    ),
  ),
  time: v.optional(
    v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the scheduled match time, as taken from the published schedule.',
      ),
    ),
  ),
  winning_alliance: v.optional(
    v.pipe(
      v.picklist(['red', 'blue', '']),
      v.description(
        'The color (red/blue) of the winning alliance. Will contain an empty string in the event of no winner, or a tie.',
      ),
    ),
  ),
})

export type MatchSimple = v.InferOutput<typeof MatchSimpleSchema>

export const MatchTimeseries2018Schema = v.pipe(
  v.partial(
    v.object({
      blue_auto_quest: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('1 if the blue alliance is credited with the AUTO QUEST, 0 if not.'),
      ),
      blue_boost_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of POWER CUBES in the BOOST section of the blue alliance VAULT.'),
      ),
      blue_boost_played: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Returns 1 if the blue alliance BOOST was played, or 0 if not played.'),
      ),
      blue_current_powerup: v.pipe(
        v.string(),
        v.description('Name of the current blue alliance POWER UP being played, or `null`.'),
      ),
      blue_face_the_boss: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('1 if the blue alliance is credited with FACING THE BOSS, 0 if not.'),
      ),
      blue_force_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of POWER CUBES in the FORCE section of the blue alliance VAULT.'),
      ),
      blue_force_played: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Returns 1 if the blue alliance FORCE was played, or 0 if not played.'),
      ),
      blue_levitate_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of POWER CUBES in the LEVITATE section of the blue alliance VAULT.'),
      ),
      blue_levitate_played: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Returns 1 if the blue alliance LEVITATE was played, or 0 if not played.'),
      ),
      blue_powerup_time_remaining: v.pipe(
        v.string(),
        v.description(
          'Number of seconds remaining in the blue alliance POWER UP time, or 0 if none is active.',
        ),
      ),
      blue_scale_owned: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('1 if the blue alliance owns the SCALE, 0 if not.'),
      ),
      blue_score: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Current score for the blue alliance.'),
      ),
      blue_switch_owned: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('1 if the blue alliance owns their SWITCH, 0 if not.'),
      ),
      event_key: v.pipe(
        v.string(),
        v.description(
          'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
        ),
      ),
      match_id: v.pipe(
        v.string(),
        v.description(
          'Match ID consisting of the level, match number, and set number, eg `qm45` or `f1m1`.',
        ),
      ),
      mode: v.pipe(
        v.string(),
        v.description(
          'Current mode of play, can be `pre_match`, `auto`, `telop`, or `post_match`.',
        ),
      ),
      play: v.pipe(v.number(), v.integer()),
      red_auto_quest: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('1 if the red alliance is credited with the AUTO QUEST, 0 if not.'),
      ),
      red_boost_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of POWER CUBES in the BOOST section of the red alliance VAULT.'),
      ),
      red_boost_played: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Returns 1 if the red alliance BOOST was played, or 0 if not played.'),
      ),
      red_current_powerup: v.pipe(
        v.string(),
        v.description('Name of the current red alliance POWER UP being played, or `null`.'),
      ),
      red_face_the_boss: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('1 if the red alliance is credited with FACING THE BOSS, 0 if not.'),
      ),
      red_force_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of POWER CUBES in the FORCE section of the red alliance VAULT.'),
      ),
      red_force_played: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Returns 1 if the red alliance FORCE was played, or 0 if not played.'),
      ),
      red_levitate_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Number of POWER CUBES in the LEVITATE section of the red alliance VAULT.'),
      ),
      red_levitate_played: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Returns 1 if the red alliance LEVITATE was played, or 0 if not played.'),
      ),
      red_powerup_time_remaining: v.pipe(
        v.string(),
        v.description(
          'Number of seconds remaining in the red alliance POWER UP time, or 0 if none is active.',
        ),
      ),
      red_scale_owned: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('1 if the red alliance owns the SCALE, 0 if not.'),
      ),
      red_score: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Current score for the red alliance.'),
      ),
      red_switch_owned: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('1 if the red alliance owns their SWITCH, 0 if not.'),
      ),
      time_remaining: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'Amount of time remaining in the match, only valid during `auto` and `teleop` modes.',
        ),
      ),
    }),
  ),
  v.description(
    'Timeseries data for the 2018 game *FIRST* POWER UP.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This model is currently under active development and may change at any time, including in breaking ways.',
  ),
)

export type MatchTimeseries2018 = v.InferOutput<typeof MatchTimeseries2018Schema>

export const MediaSchema = v.pipe(
  v.object({
    details: v.optional(
      v.pipe(
        v.partial(v.object({})),
        v.description('If required, a JSON dict of additional media information.'),
      ),
    ),
    direct_url: v.optional(v.pipe(v.string(), v.description('Direct URL to the media.'))),
    foreign_key: v.pipe(
      v.string(),
      v.description('The key used to identify this media on the media site.'),
    ),
    preferred: v.optional(
      v.pipe(v.boolean(), v.description('True if the media is of high quality.')),
    ),
    type: v.pipe(
      v.picklist([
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
      ]),
      v.description('String type of the media element.'),
    ),
    view_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL that leads to the full web page for the media, if one exists.'),
      ),
    ),
  }),
  v.description(
    'The `Media` object contains a reference for most any media associated with a team or event on TBA.',
  ),
)

export type Media = v.InferOutput<typeof MediaSchema>

export const TeamSchema = v.object({
  address: v.optional(v.pipe(v.string(), v.description('Will be NULL, for future development.'))),
  city: v.optional(
    v.pipe(
      v.string(),
      v.description('City of team derived from parsing the address registered with FIRST.'),
    ),
  ),
  country: v.optional(
    v.pipe(
      v.string(),
      v.description('Country of team derived from parsing the address registered with FIRST.'),
    ),
  ),
  gmaps_place_id: v.optional(
    v.pipe(v.string(), v.description('Will be NULL, for future development.')),
  ),
  gmaps_url: v.optional(
    v.pipe(v.pipe(v.string(), v.url()), v.description('Will be NULL, for future development.')),
  ),
  home_championship: v.optional(
    v.pipe(
      v.partial(v.object({})),
      v.description(
        "Location of the team's home championship each year as a key-value pair. The year (as a string) is the key, and the city is the value.",
      ),
    ),
  ),
  key: v.pipe(
    v.string(),
    v.description(
      'TBA team key with the format `frcXXXX` with `XXXX` representing the team number.',
    ),
  ),
  lat: v.optional(v.pipe(v.number(), v.description('Will be NULL, for future development.'))),
  lng: v.optional(v.pipe(v.number(), v.description('Will be NULL, for future development.'))),
  location_name: v.optional(
    v.pipe(v.string(), v.description('Will be NULL, for future development.')),
  ),
  motto: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "Team's motto as provided by FIRST. This field is deprecated and will return null - will be removed at end-of-season in 2019.",
      ),
    ),
  ),
  name: v.pipe(v.string(), v.description('Official long name registered with FIRST.')),
  nickname: v.optional(v.pipe(v.string(), v.description('Team nickname provided by FIRST.'))),
  postal_code: v.optional(v.pipe(v.string(), v.description('Postal code from the team address.'))),
  rookie_year: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('First year the team officially competed.'),
    ),
  ),
  school_name: v.optional(
    v.pipe(
      v.string(),
      v.description('Name of team school or affilited group registered with FIRST.'),
    ),
  ),
  state_prov: v.optional(
    v.pipe(
      v.string(),
      v.description('State of team derived from parsing the address registered with FIRST.'),
    ),
  ),
  team_number: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Official team number issued by FIRST.'),
  ),
  website: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Official website associated with the team.'),
    ),
  ),
})

export type Team = v.InferOutput<typeof TeamSchema>

export const TeamEventStatusAllianceBackupSchema = v.pipe(
  v.partial(
    v.object({
      in: v.pipe(v.string(), v.description('TBA key for the backup team called in.')),
      out: v.pipe(v.string(), v.description('TBA key for the team replaced by the backup.')),
    }),
  ),
  v.description('Backup status, may be null.'),
)

export type TeamEventStatusAllianceBackup = v.InferOutput<
  typeof TeamEventStatusAllianceBackupSchema
>

export const TeamEventStatusAllianceSchema = v.object({
  backup: v.optional(TeamEventStatusAllianceBackupSchema),
  name: v.optional(v.pipe(v.string(), v.description('Alliance name, may be null.'))),
  number: v.pipe(v.pipe(v.number(), v.integer()), v.description('Alliance number.')),
  pick: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Order the team was picked in the alliance from 0-2, with 0 being alliance captain.',
    ),
  ),
})

export type TeamEventStatusAlliance = v.InferOutput<typeof TeamEventStatusAllianceSchema>

export const TeamEventStatusPlayoffSchema = v.pipe(
  v.partial(
    v.object({
      current_level_record: WLTRecordSchema,
      level: v.pipe(
        v.picklist(['qm', 'ef', 'qf', 'sf', 'f']),
        v.description('The highest playoff level the team reached.'),
      ),
      playoff_average: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          'The average match score during playoffs. Year specific. May be null if not relevant for a given year.',
        ),
      ),
      record: WLTRecordSchema,
      status: v.pipe(
        v.picklist(['won', 'eliminated', 'playing']),
        v.description('Current competition status for the playoffs.'),
      ),
    }),
  ),
  v.description(
    'Playoff status for this team, may be null if the team did not make playoffs, or playoffs have not begun.',
  ),
)

export type TeamEventStatusPlayoff = v.InferOutput<typeof TeamEventStatusPlayoffSchema>

export const TeamEventStatusRankSchema = v.partial(
  v.object({
    num_teams: v.pipe(v.pipe(v.number(), v.integer()), v.description('Number of teams ranked.')),
    ranking: v.partial(
      v.object({
        dq: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of matches the team was disqualified for.'),
        ),
        matches_played: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of matches played.'),
        ),
        qual_average: v.pipe(
          v.number(),
          v.description('For some years, average qualification score. Can be null.'),
        ),
        rank: v.pipe(v.pipe(v.number(), v.integer()), v.description('Relative rank of this team.')),
        record: WLTRecordSchema,
        sort_orders: v.pipe(
          v.array(v.number()),
          v.description(
            'Ordered list of values used to determine the rank. See the `sort_order_info` property for the name of each value.',
          ),
        ),
        team_key: v.pipe(v.string(), v.description('TBA team key for this rank.')),
      }),
    ),
    sort_order_info: v.pipe(
      v.array(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('The descriptive name of the value used to sort the ranking.'),
            ),
            precision: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'The number of digits of precision used for this value, eg `2` would correspond to a value of `101.11` while `0` would correspond to `101`.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'Ordered list of names corresponding to the elements of the `sort_orders` array.',
      ),
    ),
    status: v.string(),
  }),
)

export type TeamEventStatusRank = v.InferOutput<typeof TeamEventStatusRankSchema>

export const TeamEventStatusSchema = v.partial(
  v.object({
    alliance: TeamEventStatusAllianceSchema,
    alliance_status_str: v.pipe(
      v.string(),
      v.description(
        "An HTML formatted string suitable for display to the user containing the team's alliance pick status.",
      ),
    ),
    last_match_key: v.pipe(
      v.string(),
      v.description('TBA match key for the last match the team played in at this event, or null.'),
    ),
    next_match_key: v.pipe(
      v.string(),
      v.description(
        'TBA match key for the next match the team is scheduled to play in at this event, or null.',
      ),
    ),
    overall_status_str: v.pipe(
      v.string(),
      v.description(
        "An HTML formatted string suitable for display to the user containing the team's overall status summary of the event.",
      ),
    ),
    playoff: TeamEventStatusPlayoffSchema,
    playoff_status_str: v.pipe(
      v.string(),
      v.description(
        "An HTML formatter string suitable for display to the user containing the team's playoff status.",
      ),
    ),
    qual: TeamEventStatusRankSchema,
  }),
)

export type TeamEventStatus = v.InferOutput<typeof TeamEventStatusSchema>

export const TeamRobotSchema = v.object({
  key: v.pipe(v.string(), v.description('Internal TBA identifier for this robot.')),
  robot_name: v.pipe(v.string(), v.description('Name of the robot as provided by the team.')),
  team_key: v.pipe(v.string(), v.description('TBA team key for this robot.')),
  year: v.pipe(v.pipe(v.number(), v.integer()), v.description('Year this robot competed in.')),
})

export type TeamRobot = v.InferOutput<typeof TeamRobotSchema>

export const TeamSimpleSchema = v.object({
  city: v.optional(
    v.pipe(
      v.string(),
      v.description('City of team derived from parsing the address registered with FIRST.'),
    ),
  ),
  country: v.optional(
    v.pipe(
      v.string(),
      v.description('Country of team derived from parsing the address registered with FIRST.'),
    ),
  ),
  key: v.pipe(
    v.string(),
    v.description(
      'TBA team key with the format `frcXXXX` with `XXXX` representing the team number.',
    ),
  ),
  name: v.pipe(v.string(), v.description('Official long name registered with FIRST.')),
  nickname: v.optional(v.pipe(v.string(), v.description('Team nickname provided by FIRST.'))),
  state_prov: v.optional(
    v.pipe(
      v.string(),
      v.description('State of team derived from parsing the address registered with FIRST.'),
    ),
  ),
  team_number: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Official team number issued by FIRST.'),
  ),
})

export type TeamSimple = v.InferOutput<typeof TeamSimpleSchema>

export const ZebraTeamSchema = v.object({
  team_key: v.pipe(
    v.string(),
    v.description('The TBA team key for the Zebra MotionWorks data.'),
    v.metadata({ examples: ['frc7332'] }),
  ),
  xs: v.pipe(
    v.array(v.pipe(v.number(), v.metadata({ examples: [[2.73, 2.7, null]] }))),
    v.description(
      'A list containing doubles and nulls representing a teams X position in feet at the corresponding timestamp. A null value represents no tracking data for a given timestamp.',
    ),
  ),
  ys: v.pipe(
    v.array(v.pipe(v.number(), v.metadata({ examples: [[2.73, 2.7, null]] }))),
    v.description(
      'A list containing doubles and nulls representing a teams Y position in feet at the corresponding timestamp. A null value represents no tracking data for a given timestamp.',
    ),
  ),
})

export type ZebraTeam = v.InferOutput<typeof ZebraTeamSchema>

export const ZebraSchema = v.object({
  alliances: v.partial(
    v.object({
      blue: v.pipe(
        v.array(ZebraTeamSchema),
        v.description('Zebra data for teams on the blue alliance'),
      ),
      red: v.pipe(
        v.array(ZebraTeamSchema),
        v.description('Zebra MotionWorks data for teams on the red alliance'),
      ),
    }),
  ),
  key: v.pipe(
    v.string(),
    v.description(
      'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may be appended to the competition level if more than one match in required per set.',
    ),
  ),
  times: v.pipe(
    v.array(v.pipe(v.number(), v.metadata({ examples: [[0, 0.1, 0.2]] }))),
    v.description(
      'A list of relative timestamps for each data point. Each timestamp will correspond to the X and Y value at the same index in a team xs and ys arrays. `times`, all teams `xs` and all teams `ys` are guarenteed to be the same length.',
    ),
  ),
})

export type Zebra = v.InferOutput<typeof ZebraSchema>

export const IfNoneMatchParamsSchema = v.string()
export const DistrictKeyParamsSchema = v.string()
export const EventKeyParamsSchema = v.string()
export const MatchKeyParamsSchema = v.string()
export const MediaTagParamsSchema = v.string()
export const PageNumParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const TeamKeyParamsSchema = v.string()
export const YearParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)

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
  param: v.object({ district_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(EventSchema),
})

export const getDistrictDistrictKeyEventsKeysHandler = defineHandler({
  param: v.object({ district_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(v.array(v.string()), v.description('Array of Event Keys')),
})

export const getDistrictDistrictKeyEventsSimpleHandler = defineHandler({
  param: v.object({ district_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(EventSimpleSchema),
})

export const getDistrictDistrictKeyRankingsHandler = defineHandler({
  param: v.object({ district_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(DistrictRankingSchema),
})

export const getDistrictDistrictKeyTeamsHandler = defineHandler({
  param: v.object({ district_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(TeamSchema),
})

export const getDistrictDistrictKeyTeamsKeysHandler = defineHandler({
  param: v.object({ district_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(v.array(v.string()), v.description('Array of Team Keys')),
})

export const getDistrictDistrictKeyTeamsSimpleHandler = defineHandler({
  param: v.object({ district_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(TeamSimpleSchema),
})

export const getDistrictsYearHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(DistrictListSchema),
})

export const getEventEventKeyHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: EventSchema,
})

export const getEventEventKeyAlliancesHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(EliminationAllianceSchema),
})

export const getEventEventKeyAwardsHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(AwardSchema),
})

export const getEventEventKeyDistrictPointsHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: EventDistrictPointsSchema,
})

export const getEventEventKeyInsightsHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: EventInsightsSchema,
})

export const getEventEventKeyMatchesHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(MatchSchema),
})

export const getEventEventKeyMatchesKeysHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(v.array(v.string()), v.description('Array of Match Keys')),
})

export const getEventEventKeyMatchesSimpleHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(MatchSimpleSchema),
})

export const getEventEventKeyMatchesTimeseriesHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(v.pipe(v.string(), v.description('Match Key'))),
})

export const getEventEventKeyOprsHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: EventOPRsSchema,
})

export const getEventEventKeyPredictionsHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: EventPredictionsSchema,
})

export const getEventEventKeyRankingsHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: EventRankingSchema,
})

export const getEventEventKeySimpleHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: EventSimpleSchema,
})

export const getEventEventKeyTeamsHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(TeamSchema),
})

export const getEventEventKeyTeamsKeysHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(v.array(v.string()), v.description('Array of Team Keys')),
})

export const getEventEventKeyTeamsSimpleHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(TeamSimpleSchema),
})

export const getEventEventKeyTeamsStatusesHandler = defineHandler({
  param: v.object({ event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(
    v.record(v.string(), TeamEventStatusSchema),
    v.description('A key-value pair of `Team_Event_Status` objects with the event key as the key.'),
  ),
})

export const getEventsYearHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(EventSchema),
})

export const getEventsYearKeysHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(v.array(v.string()), v.description('Array of Event Keys')),
})

export const getEventsYearSimpleHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(EventSimpleSchema),
})

export const getMatchMatchKeyHandler = defineHandler({
  param: v.object({ match_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: MatchSchema,
})

export const getMatchMatchKeySimpleHandler = defineHandler({
  param: v.object({ match_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: MatchSimpleSchema,
})

export const getMatchMatchKeyTimeseriesHandler = defineHandler({
  param: v.object({ match_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(v.partial(v.object({}))),
})

export const getMatchMatchKeyZebraMotionworksHandler = defineHandler({
  param: v.object({ match_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: ZebraSchema,
})

export const getStatusHandler = defineHandler({
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: APIStatusSchema,
})

export const getTeamTeamKeyHandler = defineHandler({
  param: v.object({ team_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: TeamSchema,
})

export const getTeamTeamKeyAwardsHandler = defineHandler({
  param: v.object({ team_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(AwardSchema),
})

export const getTeamTeamKeyAwardsYearHandler = defineHandler({
  param: v.object({
    team_key: v.string(),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(AwardSchema),
})

export const getTeamTeamKeyDistrictsHandler = defineHandler({
  param: v.object({ team_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(DistrictListSchema),
})

export const getTeamTeamKeyEventEventKeyAwardsHandler = defineHandler({
  param: v.object({ team_key: v.string(), event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(AwardSchema),
})

export const getTeamTeamKeyEventEventKeyMatchesHandler = defineHandler({
  param: v.object({ team_key: v.string(), event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(MatchSchema),
})

export const getTeamTeamKeyEventEventKeyMatchesKeysHandler = defineHandler({
  param: v.object({ team_key: v.string(), event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(v.array(v.string()), v.description('Array of Match Keys')),
})

export const getTeamTeamKeyEventEventKeyMatchesSimpleHandler = defineHandler({
  param: v.object({ team_key: v.string(), event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(MatchSchema),
})

export const getTeamTeamKeyEventEventKeyStatusHandler = defineHandler({
  param: v.object({ team_key: v.string(), event_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: TeamEventStatusSchema,
})

export const getTeamTeamKeyEventsHandler = defineHandler({
  param: v.object({ team_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(EventSchema),
})

export const getTeamTeamKeyEventsKeysHandler = defineHandler({
  param: v.object({ team_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(v.array(v.string()), v.description('Array of Event Keys')),
})

export const getTeamTeamKeyEventsSimpleHandler = defineHandler({
  param: v.object({ team_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(EventSimpleSchema),
})

export const getTeamTeamKeyEventsYearHandler = defineHandler({
  param: v.object({
    team_key: v.string(),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(EventSchema),
})

export const getTeamTeamKeyEventsYearKeysHandler = defineHandler({
  param: v.object({
    team_key: v.string(),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(v.array(v.string()), v.description('Array of Event Keys')),
})

export const getTeamTeamKeyEventsYearSimpleHandler = defineHandler({
  param: v.object({
    team_key: v.string(),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(EventSimpleSchema),
})

export const getTeamTeamKeyEventsYearStatusesHandler = defineHandler({
  param: v.object({
    team_key: v.string(),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(
    v.record(v.string(), TeamEventStatusSchema),
    v.description('A key-value pair of `Team_Event_Status` objects with the event key as the key.'),
  ),
})

export const getTeamTeamKeyMatchesYearHandler = defineHandler({
  param: v.object({
    team_key: v.string(),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(MatchSchema),
})

export const getTeamTeamKeyMatchesYearKeysHandler = defineHandler({
  param: v.object({
    team_key: v.string(),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(v.array(v.string()), v.description('Array of Match Keys')),
})

export const getTeamTeamKeyMatchesYearSimpleHandler = defineHandler({
  param: v.object({
    team_key: v.string(),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(MatchSimpleSchema),
})

export const getTeamTeamKeyMediaTagMediaTagHandler = defineHandler({
  param: v.object({ team_key: v.string(), media_tag: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(MediaSchema),
})

export const getTeamTeamKeyMediaTagMediaTagYearHandler = defineHandler({
  param: v.object({
    team_key: v.string(),
    media_tag: v.string(),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(MediaSchema),
})

export const getTeamTeamKeyMediaYearHandler = defineHandler({
  param: v.object({
    team_key: v.string(),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(MediaSchema),
})

export const getTeamTeamKeyRobotsHandler = defineHandler({
  param: v.object({ team_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(TeamRobotSchema),
})

export const getTeamTeamKeySimpleHandler = defineHandler({
  param: v.object({ team_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: TeamSimpleSchema,
})

export const getTeamTeamKeySocialMediaHandler = defineHandler({
  param: v.object({ team_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(MediaSchema),
})

export const getTeamTeamKeyYearsParticipatedHandler = defineHandler({
  param: v.object({ team_key: v.string() }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(v.pipe(v.number(), v.integer())),
})

export const getTeamsPageNumHandler = defineHandler({
  param: v.object({
    page_num: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(TeamSchema),
})

export const getTeamsPageNumKeysHandler = defineHandler({
  param: v.object({
    page_num: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(v.string()),
})

export const getTeamsPageNumSimpleHandler = defineHandler({
  param: v.object({
    page_num: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(TeamSimpleSchema),
})

export const getTeamsYearPageNumHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    page_num: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(TeamSchema),
})

export const getTeamsYearPageNumKeysHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    page_num: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.pipe(v.array(v.string()), v.description('Array of Team Keys')),
})

export const getTeamsYearPageNumSimpleHandler = defineHandler({
  param: v.object({
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    page_num: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
  }),
  header: v.partial(v.object({ 'if-none-match': v.string() })),
  response: v.array(TeamSimpleSchema),
})
