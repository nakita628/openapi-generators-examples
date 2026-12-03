import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const APIStatusAppVersionSchema = Schema.Struct({
  latest_app_version: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Internal use - Latest application version available.',
  }),
  min_app_version: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Internal use - Minimum application version required to correctly connect and process data.',
  }),
})

export type APIStatusAppVersion = Schema.Schema.Type<typeof APIStatusAppVersionSchema>

export const APIStatusSchema = Schema.Struct({
  android: APIStatusAppVersionSchema,
  current_season: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Year of the current FRC season.',
  }),
  down_events: Schema.Array(Schema.String).annotate({
    description:
      'An array of strings containing event keys of any active events that are no longer updating.',
  }),
  ios: APIStatusAppVersionSchema,
  is_datafeed_down: Schema.Boolean.annotate({
    description: 'True if the entire FMS API provided by FIRST is down.',
  }),
  max_season: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Maximum FRC season year for valid queries.',
  }),
})

export type APIStatus = Schema.Schema.Type<typeof APIStatusSchema>

export const AwardRecipientSchema = Schema.Struct({
  awardee: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the individual given the award. May be null.',
    }),
  ),
  team_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The TBA team key for the team that was given the award. May be null.',
    }),
  ),
}).annotate({
  description:
    'An `Award_Recipient` object represents the team and/or person who received an award at an event.',
})

export type AwardRecipient = Schema.Schema.Type<typeof AwardRecipientSchema>

export const AwardSchema = Schema.Struct({
  award_type: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Type of award given. See https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/award_type.py#L6',
  }),
  event_key: Schema.String.annotate({
    description: 'The event_key of the event the award was won at.',
  }),
  name: Schema.String.annotate({
    description: 'The name of the award as provided by FIRST. May vary for the same award type.',
  }),
  recipient_list: Schema.Array(AwardRecipientSchema).annotate({
    description:
      "A list of recipients of the award at the event. May have either a team_key or an awardee, both, or neither (in the case the award wasn't awarded at the event).",
  }),
  year: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The year this award was won.',
  }),
})

export type Award = Schema.Schema.Type<typeof AwardSchema>

export const DistrictListSchema = Schema.Struct({
  abbreviation: Schema.String.annotate({ description: 'The short identifier for the district.' }),
  display_name: Schema.String.annotate({ description: 'The long name for the district.' }),
  key: Schema.String.annotate({ description: 'Key for this district, e.g. `2016ne`.' }),
  year: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Year this district participated.',
  }),
})

export type DistrictList = Schema.Schema.Type<typeof DistrictListSchema>

export const DistrictRankingSchema = Schema.Struct({
  event_points: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        alliance_points: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Points awarded for alliance selection.',
        }),
        award_points: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Points awarded for event awards.',
        }),
        district_cmp: Schema.Boolean.annotate({
          description: '`true` if this event is a District Championship event.',
        }),
        elim_points: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Points awarded for elimination match performance.',
        }),
        event_key: Schema.String.annotate({ description: 'TBA Event key for this event.' }),
        qual_points: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Points awarded for qualification match performance.',
        }),
        total: Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total points awarded at this event.',
        }),
      }),
    ).annotate({ description: 'List of events that contributed to the point total for the team.' }),
  ),
  point_total: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total district points for the team.',
  }),
  rank: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Numerical rank of the team, 1 being top rank.',
  }),
  rookie_bonus: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Any points added to a team as a result of the rookie bonus.',
    }),
  ),
  team_key: Schema.String.annotate({ description: 'TBA team key for the team.' }),
}).annotate({ description: 'Rank of a team in a district.' })

export type DistrictRanking = Schema.Schema.Type<typeof DistrictRankingSchema>

export const WLTRecordSchema = Schema.Struct({
  losses: Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of losses.' }),
  ties: Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of ties.' }),
  wins: Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of wins.' }),
}).annotate({ description: 'A Win-Loss-Tie record for a team, or an alliance.' })

export type WLTRecord = Schema.Schema.Type<typeof WLTRecordSchema>

export const EliminationAllianceSchema = Schema.Struct({
  backup: Schema.optionalKey(
    Schema.Struct({
      in: Schema.optionalKey(
        Schema.String.annotate({ description: 'Team key that was called in as the backup.' }),
      ),
      out: Schema.optionalKey(
        Schema.String.annotate({ description: 'Team key that was replaced by the backup team.' }),
      ),
    }).annotate({ description: 'Backup team called in, may be null.' }),
  ),
  declines: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'Team key that declined the alliance.' }),
    ).annotate({ description: 'List of teams that declined the alliance.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Alliance name, may be null.' })),
  picks: Schema.Array(
    Schema.String.annotate({ description: 'Team key picked for the alliance.' }),
  ).annotate({ description: 'List of team keys picked for the alliance. First pick is captain.' }),
  status: Schema.optionalKey(
    Schema.Struct({
      current_level_record: Schema.optionalKey(WLTRecordSchema),
      level: Schema.optionalKey(Schema.String),
      playoff_average: Schema.optionalKey(Schema.Number),
      record: Schema.optionalKey(WLTRecordSchema),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
})

export type EliminationAlliance = Schema.Schema.Type<typeof EliminationAllianceSchema>

export const WebcastSchema = Schema.Struct({
  channel: Schema.String.annotate({
    description:
      'Type specific channel information. May be the YouTube stream, or Twitch channel name. In the case of iframe types, contains HTML to embed the stream in an HTML iframe.',
  }),
  date: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The date for the webcast in `yyyy-mm-dd` format. May be null.',
    }),
  ),
  file: Schema.optionalKey(
    Schema.String.annotate({
      description: 'File identification as may be required for some types. May be null.',
    }),
  ),
  type: Schema.Literals([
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
  ]).annotate({ description: 'Type of webcast, typically descriptive of the streaming provider.' }),
})

export type Webcast = Schema.Schema.Type<typeof WebcastSchema>

export const EventSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: "Address of the event's venue, if available." }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'City, town, village, etc. the event is located in.' }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country the event is located in.' }),
  ),
  district: Schema.optionalKey(DistrictListSchema),
  division_keys: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'An array of event keys for the divisions at this event.',
    }),
  ),
  end_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Event end date in `yyyy-mm-dd` format.' }),
  event_code: Schema.String.annotate({ description: 'Event short code, as provided by FIRST.' }),
  event_type: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Event Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/event_type.py#L2',
  }),
  event_type_string: Schema.String.annotate({
    description: 'Event Type, eg Regional, District, or Offseason.',
  }),
  first_event_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Public facing event code used by FIRST (on frc-events.firstinspires.org, for example)',
    }),
  ),
  first_event_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The FIRST internal Event ID, used to link to the event on the FRC webpage.',
    }),
  ),
  gmaps_place_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Google Maps Place ID for the event address.' }),
  ),
  gmaps_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Link to address location on Google Maps.',
    }),
  ),
  key: Schema.String.annotate({
    description:
      'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
  }),
  lat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Latitude for the event address.' }),
  ),
  lng: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Longitude for the event address.' }),
  ),
  location_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the location at the address for the event, eg. Blue Alliance High School.',
    }),
  ),
  name: Schema.String.annotate({
    description:
      'Official name of event on record either provided by FIRST or organizers of offseason event.',
  }),
  parent_event_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The TBA Event key that represents the event's parent. Used to link back to the event from a division event. It is also the inverse relation of `divison_keys`.",
    }),
  ),
  playoff_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Playoff Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/playoff_type.py#L4, or null.',
    }),
  ),
  playoff_type_string: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String representation of the `playoff_type`, or null.',
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code from the event address.' }),
  ),
  short_name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Same as `name` but doesn't include event specifiers, such as 'Regional' or 'District'. May be null.",
    }),
  ),
  start_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Event start date in `yyyy-mm-dd` format.' }),
  state_prov: Schema.optionalKey(
    Schema.String.annotate({ description: 'State or Province the event is located in.' }),
  ),
  timezone: Schema.optionalKey(Schema.String.annotate({ description: 'Timezone name.' })),
  webcasts: Schema.optionalKey(Schema.Array(WebcastSchema)),
  website: Schema.optionalKey(
    Schema.String.annotate({ description: "The event's website, if any." }),
  ),
  week: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        "Week of the event relative to the first official season event, zero-indexed. Only valid for Regionals, Districts, and District Championships. Null otherwise. (Eg. A season with a week 0 'preseason' event does not count, and week 1 events will show 0 here. Seasons with a week 0.5 regional event will show week 0 for those event(s) and week 1 for week 1 events and so on.)",
    }),
  ),
  year: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Year the event data is for.',
  }),
})

export type Event = Schema.Schema.Type<typeof EventSchema>

export const EventDistrictPointsSchema = Schema.Struct({
  points: Schema.Record(
    Schema.String,
    Schema.Struct({
      alliance_points: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Points awarded for alliance selection',
      }),
      award_points: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Points awarded for event awards.',
      }),
      elim_points: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Points awarded for elimination match performance.',
      }),
      qual_points: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Points awarded for qualification match performance.',
      }),
      total: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Total points awarded at this event.',
      }),
    }),
  ).annotate({
    description:
      'Points gained for each team at the event. Stored as a key-value pair with the team key as the key, and an object describing the points as its value.',
  }),
  tiebreakers: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Struct({
        highest_qual_scores: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        qual_wins: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      }),
    ).annotate({
      description:
        'Tiebreaker values for each team at the event. Stored as a key-value pair with the team key as the key, and an object describing the tiebreaker elements as its value.',
    }),
  ),
})

export type EventDistrictPoints = Schema.Schema.Type<typeof EventDistrictPointsSchema>

export const EventInsightsSchema = Schema.Struct({
  playoff: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Insights for the playoff round of an event' }),
  ),
  qual: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Inights for the qualification round of an event' }),
  ),
}).annotate({
  description:
    'A year-specific event insight object expressed as a JSON string, separated in to `qual` and `playoff` fields. See also Event_Insights_2016, Event_Insights_2017, etc.',
})

export type EventInsights = Schema.Schema.Type<typeof EventInsightsSchema>

export const EventInsights2016Schema = Schema.Struct({
  A_ChevalDeFrise: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'For the Cheval De Frise - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
  }),
  A_Portcullis: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'For the Portcullis - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
  }),
  B_Moat: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'For the Moat - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
  }),
  B_Ramparts: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'For the Ramparts - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
  }),
  C_Drawbridge: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'For the Drawbridge - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
  }),
  C_SallyPort: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'For the Sally Port - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
  }),
  D_RockWall: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'For the Rock Wall - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
  }),
  D_RoughTerrain: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'For the Rough Terrain - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
  }),
  LowBar: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'For the Low Bar - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
  }),
  average_auto_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average autonomous score.' }),
  average_boulder_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average boulder score.' }),
  average_crossing_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average crossing score.' }),
  average_foul_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average foul score.' }),
  average_high_goals: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average number of high goals scored.' }),
  average_low_goals: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average number of low goals scored.' }),
  average_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average total score.' }),
  average_tower_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average tower score.' }),
  average_win_margin: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average margin of victory.' }),
  average_win_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average winning score.' }),
  breaches: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times breached, number of opportunities to breach, and percentage.',
  }),
  captures: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times captured, number of opportunities to capture, and percentage.',
  }),
  challenges: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times challenged, number of opportunities to challenge, and percentage.',
  }),
  high_score: Schema.Array(Schema.String).annotate({
    description:
      'An array with three values, high score, match key from the match with the high score, and the name of the match.',
  }),
  scales: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times scaled, number of opportunities to scale, and percentage.',
  }),
}).annotate({ description: 'Insights for FIRST Stronghold qualification and elimination matches.' })

export type EventInsights2016 = Schema.Schema.Type<typeof EventInsights2016Schema>

export const EventInsights2017Schema = Schema.Struct({
  average_foul_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average foul score.' }),
  average_fuel_points: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average fuel points scored.' }),
  average_fuel_points_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average fuel points scored during auto.' }),
  average_fuel_points_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average fuel points scored during teleop.' }),
  average_high_goals: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average points scored in the high goal.' }),
  average_high_goals_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average points scored in the high goal during auto.' }),
  average_high_goals_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average points scored in the high goal during teleop.' }),
  average_low_goals: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average points scored in the low goal.' }),
  average_low_goals_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average points scored in the low goal during auto.' }),
  average_low_goals_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average points scored in the low goal during teleop.' }),
  average_mobility_points_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average mobility points scored during auto.' }),
  average_points_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average points scored during auto.' }),
  average_points_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average points scored during teleop.' }),
  average_rotor_points: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average rotor points scored.' }),
  average_rotor_points_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average rotor points scored during auto.' }),
  average_rotor_points_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average rotor points scored during teleop.' }),
  average_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average score.' }),
  average_takeoff_points_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average takeoff points scored during teleop.' }),
  average_win_margin: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average margin of victory.' }),
  average_win_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average winning score.' }),
  high_kpa: Schema.Array(Schema.String).annotate({
    description:
      'An array with three values, kPa scored, match key from the match with the high kPa, and the name of the match',
  }),
  high_score: Schema.Array(Schema.String).annotate({
    description:
      'An array with three values, high score, match key from the match with the high score, and the name of the match',
  }),
  kpa_achieved: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times kPa bonus achieved, number of opportunities to bonus, and percentage.',
  }),
  mobility_counts: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times mobility bonus achieved, number of opportunities to bonus, and percentage.',
  }),
  rotor_1_engaged: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times rotor 1 engaged, number of opportunities to engage, and percentage.',
  }),
  rotor_1_engaged_auto: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times rotor 1 engaged in auto, number of opportunities to engage in auto, and percentage.',
  }),
  rotor_2_engaged: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times rotor 2 engaged, number of opportunities to engage, and percentage.',
  }),
  rotor_2_engaged_auto: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times rotor 2 engaged in auto, number of opportunities to engage in auto, and percentage.',
  }),
  rotor_3_engaged: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times rotor 3 engaged, number of opportunities to engage, and percentage.',
  }),
  rotor_4_engaged: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times rotor 4 engaged, number of opportunities to engage, and percentage.',
  }),
  takeoff_counts: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times takeoff was counted, number of opportunities to takeoff, and percentage.',
  }),
  unicorn_matches: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times a unicorn match (Win + kPa & Rotor Bonuses) occured, number of opportunities to have a unicorn match, and percentage.',
  }),
}).annotate({ description: 'Insights for FIRST STEAMWORKS qualification and elimination matches.' })

export type EventInsights2017 = Schema.Schema.Type<typeof EventInsights2017Schema>

export const EventInsights2018Schema = Schema.Struct({
  auto_quest_achieved: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times auto quest was completed, number of opportunities to complete the auto quest, and percentage.',
  }),
  average_boost_played: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average number of boost power up scored (out of 3).' }),
  average_endgame_points: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average endgame points.' }),
  average_force_played: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average number of force power up scored (out of 3).' }),
  average_foul_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average foul score.' }),
  average_points_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average points scored during auto.' }),
  average_points_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average points scored during teleop.' }),
  average_run_points_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average mobility points scored during auto.' }),
  average_scale_ownership_points: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average scale ownership points scored.' }),
  average_scale_ownership_points_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average scale ownership points scored during auto.' }),
  average_scale_ownership_points_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average scale ownership points scored during teleop.' }),
  average_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average score.' }),
  average_switch_ownership_points: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average switch ownership points scored.' }),
  average_switch_ownership_points_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average switch ownership points scored during auto.' }),
  average_switch_ownership_points_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average switch ownership points scored during teleop.' }),
  average_vault_points: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average value points scored.' }),
  average_win_margin: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average margin of victory.' }),
  average_win_score: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average winning score.' }),
  boost_played_counts: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times a boost power up was played, number of opportunities to play a boost power up, and percentage.',
  }),
  climb_counts: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times a climb occurred, number of opportunities to climb, and percentage.',
  }),
  face_the_boss_achieved: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times an alliance faced the boss, number of opportunities to face the boss, and percentage.',
  }),
  force_played_counts: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times a force power up was played, number of opportunities to play a force power up, and percentage.',
  }),
  high_score: Schema.Array(Schema.String).annotate({
    description:
      'An array with three values, high score, match key from the match with the high score, and the name of the match',
  }),
  levitate_played_counts: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times a levitate power up was played, number of opportunities to play a levitate power up, and percentage.',
  }),
  run_counts_auto: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times a team scored mobility points in auto, number of opportunities to score mobility points in auto, and percentage.',
  }),
  scale_neutral_percentage: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average scale neutral percentage.' }),
  scale_neutral_percentage_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average scale neutral percentage during auto.' }),
  scale_neutral_percentage_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average scale neutral percentage during teleop.' }),
  switch_owned_counts_auto: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times a switch was owned during auto, number of opportunities to own a switch during auto, and percentage.',
  }),
  unicorn_matches: Schema.Array(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ),
  ).annotate({
    description:
      'An array with three values, number of times a unicorn match (Win + Auto Quest + Face the Boss) occurred, number of opportunities to have a unicorn match, and percentage.',
  }),
  winning_opp_switch_denial_percentage_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description:
      'Average opposing switch denail percentage for the winning alliance during teleop.',
  }),
  winning_own_switch_ownership_percentage: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average own switch ownership percentage for the winning alliance.' }),
  winning_own_switch_ownership_percentage_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description: 'Average own switch ownership percentage for the winning alliance during auto.',
  }),
  winning_own_switch_ownership_percentage_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description: 'Average own switch ownership percentage for the winning alliance during teleop.',
  }),
  winning_scale_ownership_percentage: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ description: 'Average scale ownership percentage for the winning alliance.' }),
  winning_scale_ownership_percentage_auto: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description: 'Average scale ownership percentage for the winning alliance during auto.',
  }),
  winning_scale_ownership_percentage_teleop: Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({
    description: 'Average scale ownership percentage for the winning alliance during teleop.',
  }),
}).annotate({ description: 'Insights for FIRST Power Up qualification and elimination matches.' })

export type EventInsights2018 = Schema.Schema.Type<typeof EventInsights2018Schema>

export const EventOPRsSchema = Schema.Struct({
  ccwms: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'CCWM for team.' }),
    ).annotate({
      description: 'A key-value pair with team key (eg `frc254`) as key and CCWM as value.',
    }),
  ),
  dprs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'DPR for team.' }),
    ).annotate({
      description: 'A key-value pair with team key (eg `frc254`) as key and DPR as value.',
    }),
  ),
  oprs: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Number.check(
        Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
      ).annotate({ description: 'OPR for team.' }),
    ).annotate({
      description: 'A key-value pair with team key (eg `frc254`) as key and OPR as value.',
    }),
  ),
}).annotate({ description: 'OPR, DPR, and CCWM for teams at the event.' })

export type EventOPRs = Schema.Schema.Type<typeof EventOPRsSchema>

export const EventPredictionsSchema = Schema.Struct({}).annotate({
  description:
    'JSON Object containing prediction information for the event. Contains year-specific information and is subject to change.',
})

export type EventPredictions = Schema.Schema.Type<typeof EventPredictionsSchema>

export const EventRankingSchema = Schema.Struct({
  extra_stats_info: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.String.annotate({
          description: 'Name of the field used in the `extra_stats` array.',
        }),
        precision: Schema.Number.annotate({
          description:
            'Integer expressing the number of digits of precision in the number provided in `sort_orders`.',
        }),
      }),
    ).annotate({
      description:
        'List of special TBA-generated values provided in the `extra_stats` array for each item.',
    }),
  ),
  rankings: Schema.Array(
    Schema.Struct({
      dq: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of times disqualified.',
      }),
      extra_stats: Schema.optionalKey(
        Schema.Array(Schema.Number).annotate({
          description: "Additional special data on the team's performance calculated by TBA.",
        }),
      ),
      matches_played: Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of matches played by this team.',
      }),
      qual_average: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            'The average match score during qualifications. Year specific. May be null if not relevant for a given year.',
        }),
      ),
      rank: Schema.Number.check(Schema.isInt()).annotate({
        description: "The team's rank at the event as provided by FIRST.",
      }),
      record: WLTRecordSchema,
      sort_orders: Schema.optionalKey(
        Schema.Array(Schema.Number).annotate({
          description:
            'Additional year-specific information, may be null. See parent `sort_order_info` for details.',
        }),
      ),
      team_key: Schema.String.annotate({ description: 'The team with this rank.' }),
    }),
  ).annotate({ description: 'List of rankings at the event.' }),
  sort_order_info: Schema.Array(
    Schema.Struct({
      name: Schema.String.annotate({
        description: 'Name of the field used in the `sort_order` array.',
      }),
      precision: Schema.Number.check(Schema.isInt()).annotate({
        description:
          'Integer expressing the number of digits of precision in the number provided in `sort_orders`.',
      }),
    }),
  ).annotate({
    description: 'List of year-specific values provided in the `sort_orders` array for each team.',
  }),
})

export type EventRanking = Schema.Schema.Type<typeof EventRankingSchema>

export const EventSimpleSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({ description: 'City, town, village, etc. the event is located in.' }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({ description: 'Country the event is located in.' }),
  ),
  district: Schema.optionalKey(DistrictListSchema),
  end_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Event end date in `yyyy-mm-dd` format.' }),
  event_code: Schema.String.annotate({ description: 'Event short code, as provided by FIRST.' }),
  event_type: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Event Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/event_type.py#L2',
  }),
  key: Schema.String.annotate({
    description:
      'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
  }),
  name: Schema.String.annotate({
    description:
      'Official name of event on record either provided by FIRST or organizers of offseason event.',
  }),
  start_date: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).annotate({ description: 'Event start date in `yyyy-mm-dd` format.' }),
  state_prov: Schema.optionalKey(
    Schema.String.annotate({ description: 'State or Province the event is located in.' }),
  ),
  year: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Year the event data is for.',
  }),
})

export type EventSimple = Schema.Schema.Type<typeof EventSimpleSchema>

export const MatchAllianceSchema = Schema.Struct({
  dq_team_keys: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'Team key of a disqualified team.' }),
    ).annotate({ description: 'TBA team keys (eg `frc254`) of any disqualified teams.' }),
  ),
  score: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Score for this alliance. Will be null or -1 for an unplayed match.',
  }),
  surrogate_team_keys: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'Team key of a surrogate team.' })).annotate(
      { description: 'TBA team keys (eg `frc254`) of any teams playing as a surrogate.' },
    ),
  ),
  team_keys: Schema.Array(
    Schema.String.annotate({
      description: 'TBA Team keys (eg `frc254`) for teams on this alliance.',
    }),
  ),
})

export type MatchAlliance = Schema.Schema.Type<typeof MatchAllianceSchema>

export const MatchSchema = Schema.Struct({
  actual_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of actual match start time.',
      }),
  ),
  alliances: Schema.optionalKey(
    Schema.Struct({
      blue: Schema.optionalKey(MatchAllianceSchema),
      red: Schema.optionalKey(MatchAllianceSchema),
    }).annotate({
      description: 'A list of alliances, the teams on the alliances, and their score.',
    }),
  ),
  comp_level: Schema.Literals(['qm', 'ef', 'qf', 'sf', 'f']).annotate({
    description: 'The competition level the match was played at.',
  }),
  event_key: Schema.String.annotate({
    description: 'Event key of the event the match was played at.',
  }),
  key: Schema.String.annotate({
    description:
      'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may be appended to the competition level if more than one match in required per set.',
  }),
  match_number: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The match number of the match in the competition level.',
  }),
  post_result_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) when the match result was posted.',
      }),
  ),
  predicted_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the TBA predicted match start time.',
      }),
  ),
  score_breakdown: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Score breakdown for auto, teleop, etc. points. Varies from year to year. May be null.',
    }),
  ),
  set_number: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The set number in a series of matches where more than one match is required in the match series.',
  }),
  time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the scheduled match time, as taken from the published schedule.',
      }),
  ),
  videos: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        key: Schema.optionalKey(
          Schema.String.annotate({ description: 'Unique key representing this video' }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: "Can be one of 'youtube' or 'tba'" }),
        ),
      }),
    ).annotate({ description: 'Array of video objects associated with this match.' }),
  ),
  winning_alliance: Schema.optionalKey(
    Schema.Literals(['red', 'blue', '']).annotate({
      description:
        'The color (red/blue) of the winning alliance. Will contain an empty string in the event of no winner, or a tie.',
    }),
  ),
})

export type Match = Schema.Schema.Type<typeof MatchSchema>

export const MatchScoreBreakdown2015AllianceSchema = Schema.Struct({
  adjust_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  auto_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  container_count_level1: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  container_count_level2: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  container_count_level3: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  container_count_level4: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  container_count_level5: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  container_count_level6: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  container_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  container_set: Schema.optionalKey(Schema.Boolean),
  foul_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  foul_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  litter_count_container: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  litter_count_landfill: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  litter_count_unprocessed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  litter_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  robot_set: Schema.optionalKey(Schema.Boolean),
  teleop_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  total_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tote_count_far: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tote_count_near: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tote_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tote_set: Schema.optionalKey(Schema.Boolean),
  tote_stack: Schema.optionalKey(Schema.Boolean),
})

export type MatchScoreBreakdown2015Alliance = Schema.Schema.Type<
  typeof MatchScoreBreakdown2015AllianceSchema
>

export const MatchScoreBreakdown2015Schema = Schema.Struct({
  blue: Schema.optionalKey(MatchScoreBreakdown2015AllianceSchema),
  coopertition: Schema.optionalKey(Schema.Literals(['None', 'Unknown', 'Stack'])),
  coopertition_points: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  red: Schema.optionalKey(MatchScoreBreakdown2015AllianceSchema),
}).annotate({ description: 'See the 2015 FMS API documentation for a description of each value' })

export type MatchScoreBreakdown2015 = Schema.Schema.Type<typeof MatchScoreBreakdown2015Schema>

export const MatchScoreBreakdown2016AllianceSchema = Schema.Struct({
  adjustPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoBoulderPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoBouldersHigh: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoBouldersLow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCrossingPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoReachPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  breachPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  capturePoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  foulCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  foulPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  position1crossings: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  position2: Schema.optionalKey(Schema.String),
  position2crossings: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  position3: Schema.optionalKey(Schema.String),
  position3crossings: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  position4: Schema.optionalKey(Schema.String),
  position4crossings: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  position5: Schema.optionalKey(Schema.String),
  position5crossings: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  robot1Auto: Schema.optionalKey(Schema.Literals(['Crossed', 'Reached', 'None'])),
  robot2Auto: Schema.optionalKey(Schema.Literals(['Crossed', 'Reached', 'None'])),
  robot3Auto: Schema.optionalKey(Schema.Literals(['Crossed', 'Reached', 'None'])),
  techFoulCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopBoulderPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopBouldersHigh: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopBouldersLow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopChallengePoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCrossingPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopDefensesBreached: Schema.optionalKey(Schema.Boolean),
  teleopPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopScalePoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopTowerCaptured: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  towerEndStrength: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  towerFaceA: Schema.optionalKey(Schema.String),
  towerFaceB: Schema.optionalKey(Schema.String),
  towerFaceC: Schema.optionalKey(Schema.String),
})

export type MatchScoreBreakdown2016Alliance = Schema.Schema.Type<
  typeof MatchScoreBreakdown2016AllianceSchema
>

export const MatchScoreBreakdown2016Schema = Schema.Struct({
  blue: Schema.optionalKey(MatchScoreBreakdown2016AllianceSchema),
  red: Schema.optionalKey(MatchScoreBreakdown2016AllianceSchema),
}).annotate({ description: 'See the 2016 FMS API documentation for a description of each value.' })

export type MatchScoreBreakdown2016 = Schema.Schema.Type<typeof MatchScoreBreakdown2016Schema>

export const MatchScoreBreakdown2017AllianceSchema = Schema.Struct({
  adjustPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoFuelHigh: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoFuelLow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoFuelPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoMobilityPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoRotorPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  foulCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  foulPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  kPaBonusPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  kPaRankingPointAchieved: Schema.optionalKey(Schema.Boolean),
  robot1Auto: Schema.optionalKey(Schema.Literals(['Unknown', 'Mobility', 'None'])),
  robot2Auto: Schema.optionalKey(Schema.Literals(['Unknown', 'Mobility', 'None'])),
  robot3Auto: Schema.optionalKey(Schema.Literals(['Unknown', 'Mobility', 'None'])),
  rotor1Auto: Schema.optionalKey(Schema.Boolean),
  rotor1Engaged: Schema.optionalKey(Schema.Boolean),
  rotor2Auto: Schema.optionalKey(Schema.Boolean),
  rotor2Engaged: Schema.optionalKey(Schema.Boolean),
  rotor3Engaged: Schema.optionalKey(Schema.Boolean),
  rotor4Engaged: Schema.optionalKey(Schema.Boolean),
  rotorBonusPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rotorRankingPointAchieved: Schema.optionalKey(Schema.Boolean),
  techFoulCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopFuelHigh: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopFuelLow: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopFuelPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopRotorPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopTakeoffPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  touchpadFar: Schema.optionalKey(Schema.String),
  touchpadMiddle: Schema.optionalKey(Schema.String),
  touchpadNear: Schema.optionalKey(Schema.String),
})

export type MatchScoreBreakdown2017Alliance = Schema.Schema.Type<
  typeof MatchScoreBreakdown2017AllianceSchema
>

export const MatchScoreBreakdown2017Schema = Schema.Struct({
  blue: Schema.optionalKey(MatchScoreBreakdown2017AllianceSchema),
  red: Schema.optionalKey(MatchScoreBreakdown2017AllianceSchema),
}).annotate({ description: 'See the 2017 FMS API documentation for a description of each value.' })

export type MatchScoreBreakdown2017 = Schema.Schema.Type<typeof MatchScoreBreakdown2017Schema>

export const MatchScoreBreakdown2018AllianceSchema = Schema.Struct({
  adjustPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoOwnershipPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoQuestRankingPoint: Schema.optionalKey(Schema.Boolean),
  autoRobot1: Schema.optionalKey(Schema.String),
  autoRobot2: Schema.optionalKey(Schema.String),
  autoRobot3: Schema.optionalKey(Schema.String),
  autoRunPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoScaleOwnershipSec: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoSwitchAtZero: Schema.optionalKey(Schema.Boolean),
  autoSwitchOwnershipSec: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  endgamePoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  endgameRobot1: Schema.optionalKey(Schema.String),
  endgameRobot2: Schema.optionalKey(Schema.String),
  endgameRobot3: Schema.optionalKey(Schema.String),
  faceTheBossRankingPoint: Schema.optionalKey(Schema.Boolean),
  foulCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  foulPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  tba_gameData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Unofficial TBA-computed value of the FMS provided GameData given to the alliance teams at the start of the match. 3 Character String containing `L` and `R` only. The first character represents the near switch, the 2nd the scale, and the 3rd the far, opposing, switch from the alliance's perspective. An `L` in a position indicates the platform on the left will be lit for the alliance while an `R` will indicate the right platform will be lit for the alliance. See also [WPI Screen Steps](https://wpilib.screenstepslive.com/s/currentCS/m/getting_started/l/826278-2018-game-data-details).",
    }),
  ),
  techFoulCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopOwnershipPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopScaleBoostSec: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopScaleForceSec: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopScaleOwnershipSec: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopSwitchBoostSec: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopSwitchForceSec: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopSwitchOwnershipSec: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vaultBoostPlayed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vaultBoostTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vaultForcePlayed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vaultForceTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vaultLevitatePlayed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vaultLevitateTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  vaultPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type MatchScoreBreakdown2018Alliance = Schema.Schema.Type<
  typeof MatchScoreBreakdown2018AllianceSchema
>

export const MatchScoreBreakdown2018Schema = Schema.Struct({
  blue: Schema.optionalKey(MatchScoreBreakdown2018AllianceSchema),
  red: Schema.optionalKey(MatchScoreBreakdown2018AllianceSchema),
}).annotate({
  description:
    'See the 2018 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
})

export type MatchScoreBreakdown2018 = Schema.Schema.Type<typeof MatchScoreBreakdown2018Schema>

export const MatchScoreBreakdown2019AllianceSchema = Schema.Struct({
  adjustPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  bay1: Schema.optionalKey(Schema.String),
  bay2: Schema.optionalKey(Schema.String),
  bay3: Schema.optionalKey(Schema.String),
  bay4: Schema.optionalKey(Schema.String),
  bay5: Schema.optionalKey(Schema.String),
  bay6: Schema.optionalKey(Schema.String),
  bay7: Schema.optionalKey(Schema.String),
  bay8: Schema.optionalKey(Schema.String),
  cargoPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  completeRocketRankingPoint: Schema.optionalKey(Schema.Boolean),
  completedRocketFar: Schema.optionalKey(Schema.Boolean),
  completedRocketNear: Schema.optionalKey(Schema.Boolean),
  endgameRobot1: Schema.optionalKey(Schema.String),
  endgameRobot2: Schema.optionalKey(Schema.String),
  endgameRobot3: Schema.optionalKey(Schema.String),
  foulCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  foulPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  habClimbPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  habDockingRankingPoint: Schema.optionalKey(Schema.Boolean),
  habLineRobot1: Schema.optionalKey(Schema.String),
  habLineRobot2: Schema.optionalKey(Schema.String),
  habLineRobot3: Schema.optionalKey(Schema.String),
  hatchPanelPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  lowLeftRocketFar: Schema.optionalKey(Schema.String),
  lowLeftRocketNear: Schema.optionalKey(Schema.String),
  lowRightRocketFar: Schema.optionalKey(Schema.String),
  lowRightRocketNear: Schema.optionalKey(Schema.String),
  midLeftRocketFar: Schema.optionalKey(Schema.String),
  midLeftRocketNear: Schema.optionalKey(Schema.String),
  midRightRocketFar: Schema.optionalKey(Schema.String),
  midRightRocketNear: Schema.optionalKey(Schema.String),
  preMatchBay1: Schema.optionalKey(Schema.String),
  preMatchBay2: Schema.optionalKey(Schema.String),
  preMatchBay3: Schema.optionalKey(Schema.String),
  preMatchBay6: Schema.optionalKey(Schema.String),
  preMatchBay7: Schema.optionalKey(Schema.String),
  preMatchBay8: Schema.optionalKey(Schema.String),
  preMatchLevelRobot1: Schema.optionalKey(Schema.String),
  preMatchLevelRobot2: Schema.optionalKey(Schema.String),
  preMatchLevelRobot3: Schema.optionalKey(Schema.String),
  rp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sandStormBonusPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  techFoulCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  topLeftRocketFar: Schema.optionalKey(Schema.String),
  topLeftRocketNear: Schema.optionalKey(Schema.String),
  topRightRocketFar: Schema.optionalKey(Schema.String),
  topRightRocketNear: Schema.optionalKey(Schema.String),
  totalPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type MatchScoreBreakdown2019Alliance = Schema.Schema.Type<
  typeof MatchScoreBreakdown2019AllianceSchema
>

export const MatchScoreBreakdown2019Schema = Schema.Struct({
  blue: Schema.optionalKey(MatchScoreBreakdown2019AllianceSchema),
  red: Schema.optionalKey(MatchScoreBreakdown2019AllianceSchema),
}).annotate({
  description:
    'See the 2019 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
})

export type MatchScoreBreakdown2019 = Schema.Schema.Type<typeof MatchScoreBreakdown2019Schema>

export const MatchScoreBreakdown2020AllianceSchema = Schema.Struct({
  adjustPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCellPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCellsBottom: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCellsInner: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCellsOuter: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoInitLinePoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  controlPanelPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  endgamePoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  endgameRobot1: Schema.optionalKey(Schema.String),
  endgameRobot2: Schema.optionalKey(Schema.String),
  endgameRobot3: Schema.optionalKey(Schema.String),
  endgameRungIsLevel: Schema.optionalKey(Schema.String),
  foulCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  foulPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  initLineRobot1: Schema.optionalKey(Schema.String),
  initLineRobot2: Schema.optionalKey(Schema.String),
  initLineRobot3: Schema.optionalKey(Schema.String),
  rp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  shieldEnergizedRankingPoint: Schema.optionalKey(Schema.Boolean),
  shieldOperationalRankingPoint: Schema.optionalKey(Schema.Boolean),
  stage1Activated: Schema.optionalKey(Schema.Boolean),
  stage2Activated: Schema.optionalKey(Schema.Boolean),
  stage3Activated: Schema.optionalKey(Schema.Boolean),
  stage3TargetColor: Schema.optionalKey(Schema.String),
  tba_numRobotsHanging: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Unofficial TBA-computed value that counts the number of robots who were hanging at the end of the match.',
    }),
  ),
  tba_shieldEnergizedRankingPointFromFoul: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Unofficial TBA-computed value that indicates whether the shieldEnergizedRankingPoint was earned normally or awarded due to a foul.',
    }),
  ),
  techFoulCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCellPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCellsBottom: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCellsInner: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCellsOuter: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type MatchScoreBreakdown2020Alliance = Schema.Schema.Type<
  typeof MatchScoreBreakdown2020AllianceSchema
>

export const MatchScoreBreakdown2020Schema = Schema.Struct({
  blue: Schema.optionalKey(MatchScoreBreakdown2020AllianceSchema),
  red: Schema.optionalKey(MatchScoreBreakdown2020AllianceSchema),
}).annotate({
  description:
    'See the 2020 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
})

export type MatchScoreBreakdown2020 = Schema.Schema.Type<typeof MatchScoreBreakdown2020Schema>

export const MatchScoreBreakdown2022AllianceSchema = Schema.Struct({
  adjustPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCargoLowerBlue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCargoLowerFar: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCargoLowerNear: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCargoLowerRed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCargoPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCargoTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCargoUpperBlue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCargoUpperFar: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCargoUpperNear: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoCargoUpperRed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  autoTaxiPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cargoBonusRankingPoint: Schema.optionalKey(Schema.Boolean),
  endgamePoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  endgameRobot1: Schema.optionalKey(Schema.Literals(['Traversal', 'High', 'Mid', 'Low', 'None'])),
  endgameRobot2: Schema.optionalKey(Schema.Literals(['Traversal', 'High', 'Mid', 'Low', 'None'])),
  endgameRobot3: Schema.optionalKey(Schema.Literals(['Traversal', 'High', 'Mid', 'Low', 'None'])),
  foulCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  foulPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hangarBonusRankingPoint: Schema.optionalKey(Schema.Boolean),
  matchCargoTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  quintetAchieved: Schema.optionalKey(Schema.Boolean),
  rp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  taxiRobot1: Schema.optionalKey(Schema.Literals(['Yes', 'No'])),
  taxiRobot2: Schema.optionalKey(Schema.Literals(['Yes', 'No'])),
  taxiRobot3: Schema.optionalKey(Schema.Literals(['Yes', 'No'])),
  techFoulCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCargoLowerBlue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCargoLowerFar: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCargoLowerNear: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCargoLowerRed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCargoPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCargoTotal: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCargoUpperBlue: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCargoUpperFar: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCargoUpperNear: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopCargoUpperRed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  teleopPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  totalPoints: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type MatchScoreBreakdown2022Alliance = Schema.Schema.Type<
  typeof MatchScoreBreakdown2022AllianceSchema
>

export const MatchScoreBreakdown2022Schema = Schema.Struct({
  blue: Schema.optionalKey(MatchScoreBreakdown2022AllianceSchema),
  red: Schema.optionalKey(MatchScoreBreakdown2022AllianceSchema),
}).annotate({
  description:
    'See the 2022 FMS API documentation for a description of each value. https://frc-api-docs.firstinspires.org',
})

export type MatchScoreBreakdown2022 = Schema.Schema.Type<typeof MatchScoreBreakdown2022Schema>

export const MatchSimpleSchema = Schema.Struct({
  actual_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of actual match start time.',
      }),
  ),
  alliances: Schema.optionalKey(
    Schema.Struct({
      blue: Schema.optionalKey(MatchAllianceSchema),
      red: Schema.optionalKey(MatchAllianceSchema),
    }).annotate({
      description: 'A list of alliances, the teams on the alliances, and their score.',
    }),
  ),
  comp_level: Schema.Literals(['qm', 'ef', 'qf', 'sf', 'f']).annotate({
    description: 'The competition level the match was played at.',
  }),
  event_key: Schema.String.annotate({
    description: 'Event key of the event the match was played at.',
  }),
  key: Schema.String.annotate({
    description:
      'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may append the competition level if more than one match in required per set.',
  }),
  match_number: Schema.Number.check(Schema.isInt()).annotate({
    description: 'The match number of the match in the competition level.',
  }),
  predicted_time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the TBA predicted match start time.',
      }),
  ),
  set_number: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'The set number in a series of matches where more than one match is required in the match series.',
  }),
  time: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the scheduled match time, as taken from the published schedule.',
      }),
  ),
  winning_alliance: Schema.optionalKey(
    Schema.Literals(['red', 'blue', '']).annotate({
      description:
        'The color (red/blue) of the winning alliance. Will contain an empty string in the event of no winner, or a tie.',
    }),
  ),
})

export type MatchSimple = Schema.Schema.Type<typeof MatchSimpleSchema>

export const MatchTimeseries2018Schema = Schema.Struct({
  blue_auto_quest: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 if the blue alliance is credited with the AUTO QUEST, 0 if not.',
    }),
  ),
  blue_boost_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of POWER CUBES in the BOOST section of the blue alliance VAULT.',
    }),
  ),
  blue_boost_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Returns 1 if the blue alliance BOOST was played, or 0 if not played.',
    }),
  ),
  blue_current_powerup: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the current blue alliance POWER UP being played, or `null`.',
    }),
  ),
  blue_face_the_boss: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 if the blue alliance is credited with FACING THE BOSS, 0 if not.',
    }),
  ),
  blue_force_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of POWER CUBES in the FORCE section of the blue alliance VAULT.',
    }),
  ),
  blue_force_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Returns 1 if the blue alliance FORCE was played, or 0 if not played.',
    }),
  ),
  blue_levitate_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of POWER CUBES in the LEVITATE section of the blue alliance VAULT.',
    }),
  ),
  blue_levitate_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Returns 1 if the blue alliance LEVITATE was played, or 0 if not played.',
    }),
  ),
  blue_powerup_time_remaining: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of seconds remaining in the blue alliance POWER UP time, or 0 if none is active.',
    }),
  ),
  blue_scale_owned: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 if the blue alliance owns the SCALE, 0 if not.',
    }),
  ),
  blue_score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Current score for the blue alliance.',
    }),
  ),
  blue_switch_owned: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 if the blue alliance owns their SWITCH, 0 if not.',
    }),
  ),
  event_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
    }),
  ),
  match_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Match ID consisting of the level, match number, and set number, eg `qm45` or `f1m1`.',
    }),
  ),
  mode: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Current mode of play, can be `pre_match`, `auto`, `telop`, or `post_match`.',
    }),
  ),
  play: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  red_auto_quest: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 if the red alliance is credited with the AUTO QUEST, 0 if not.',
    }),
  ),
  red_boost_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of POWER CUBES in the BOOST section of the red alliance VAULT.',
    }),
  ),
  red_boost_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Returns 1 if the red alliance BOOST was played, or 0 if not played.',
    }),
  ),
  red_current_powerup: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the current red alliance POWER UP being played, or `null`.',
    }),
  ),
  red_face_the_boss: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 if the red alliance is credited with FACING THE BOSS, 0 if not.',
    }),
  ),
  red_force_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of POWER CUBES in the FORCE section of the red alliance VAULT.',
    }),
  ),
  red_force_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Returns 1 if the red alliance FORCE was played, or 0 if not played.',
    }),
  ),
  red_levitate_count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of POWER CUBES in the LEVITATE section of the red alliance VAULT.',
    }),
  ),
  red_levitate_played: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Returns 1 if the red alliance LEVITATE was played, or 0 if not played.',
    }),
  ),
  red_powerup_time_remaining: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of seconds remaining in the red alliance POWER UP time, or 0 if none is active.',
    }),
  ),
  red_scale_owned: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 if the red alliance owns the SCALE, 0 if not.',
    }),
  ),
  red_score: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Current score for the red alliance.',
    }),
  ),
  red_switch_owned: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: '1 if the red alliance owns their SWITCH, 0 if not.',
    }),
  ),
  time_remaining: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Amount of time remaining in the match, only valid during `auto` and `teleop` modes.',
    }),
  ),
}).annotate({
  description:
    'Timeseries data for the 2018 game *FIRST* POWER UP.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This model is currently under active development and may change at any time, including in breaking ways.',
})

export type MatchTimeseries2018 = Schema.Schema.Type<typeof MatchTimeseries2018Schema>

export const MediaSchema = Schema.Struct({
  details: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'If required, a JSON dict of additional media information.',
    }),
  ),
  direct_url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Direct URL to the media.' }),
  ),
  foreign_key: Schema.String.annotate({
    description: 'The key used to identify this media on the media site.',
  }),
  preferred: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'True if the media is of high quality.' }),
  ),
  type: Schema.Literals([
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
  ]).annotate({ description: 'String type of the media element.' }),
  view_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL that leads to the full web page for the media, if one exists.',
    }),
  ),
}).annotate({
  description:
    'The `Media` object contains a reference for most any media associated with a team or event on TBA.',
})

export type Media = Schema.Schema.Type<typeof MediaSchema>

export const TeamSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.annotate({ description: 'Will be NULL, for future development.' }),
  ),
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'City of team derived from parsing the address registered with FIRST.',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country of team derived from parsing the address registered with FIRST.',
    }),
  ),
  gmaps_place_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Will be NULL, for future development.' }),
  ),
  gmaps_url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Will be NULL, for future development.',
    }),
  ),
  home_championship: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "Location of the team's home championship each year as a key-value pair. The year (as a string) is the key, and the city is the value.",
    }),
  ),
  key: Schema.String.annotate({
    description: 'TBA team key with the format `frcXXXX` with `XXXX` representing the team number.',
  }),
  lat: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Will be NULL, for future development.' }),
  ),
  lng: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Will be NULL, for future development.' }),
  ),
  location_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Will be NULL, for future development.' }),
  ),
  motto: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Team's motto as provided by FIRST. This field is deprecated and will return null - will be removed at end-of-season in 2019.",
    }),
  ),
  name: Schema.String.annotate({ description: 'Official long name registered with FIRST.' }),
  nickname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Team nickname provided by FIRST.' }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Postal code from the team address.' }),
  ),
  rookie_year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'First year the team officially competed.',
    }),
  ),
  school_name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of team school or affilited group registered with FIRST.',
    }),
  ),
  state_prov: Schema.optionalKey(
    Schema.String.annotate({
      description: 'State of team derived from parsing the address registered with FIRST.',
    }),
  ),
  team_number: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Official team number issued by FIRST.',
  }),
  website: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'Official website associated with the team.',
    }),
  ),
})

export type Team = Schema.Schema.Type<typeof TeamSchema>

export const TeamEventStatusAllianceBackupSchema = Schema.Struct({
  in: Schema.optionalKey(
    Schema.String.annotate({ description: 'TBA key for the backup team called in.' }),
  ),
  out: Schema.optionalKey(
    Schema.String.annotate({ description: 'TBA key for the team replaced by the backup.' }),
  ),
}).annotate({ description: 'Backup status, may be null.' })

export type TeamEventStatusAllianceBackup = Schema.Schema.Type<
  typeof TeamEventStatusAllianceBackupSchema
>

export const TeamEventStatusAllianceSchema = Schema.Struct({
  backup: Schema.optionalKey(TeamEventStatusAllianceBackupSchema),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Alliance name, may be null.' })),
  number: Schema.Number.check(Schema.isInt()).annotate({ description: 'Alliance number.' }),
  pick: Schema.Number.check(Schema.isInt()).annotate({
    description:
      'Order the team was picked in the alliance from 0-2, with 0 being alliance captain.',
  }),
})

export type TeamEventStatusAlliance = Schema.Schema.Type<typeof TeamEventStatusAllianceSchema>

export const TeamEventStatusPlayoffSchema = Schema.Struct({
  current_level_record: Schema.optionalKey(WLTRecordSchema),
  level: Schema.optionalKey(
    Schema.Literals(['qm', 'ef', 'qf', 'sf', 'f']).annotate({
      description: 'The highest playoff level the team reached.',
    }),
  ),
  playoff_average: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The average match score during playoffs. Year specific. May be null if not relevant for a given year.',
    }),
  ),
  record: Schema.optionalKey(WLTRecordSchema),
  status: Schema.optionalKey(
    Schema.Literals(['won', 'eliminated', 'playing']).annotate({
      description: 'Current competition status for the playoffs.',
    }),
  ),
}).annotate({
  description:
    'Playoff status for this team, may be null if the team did not make playoffs, or playoffs have not begun.',
})

export type TeamEventStatusPlayoff = Schema.Schema.Type<typeof TeamEventStatusPlayoffSchema>

export const TeamEventStatusRankSchema = Schema.Struct({
  num_teams: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of teams ranked.' }),
  ),
  ranking: Schema.optionalKey(
    Schema.Struct({
      dq: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Number of matches the team was disqualified for.',
        }),
      ),
      matches_played: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of matches played.' }),
      ),
      qual_average: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'For some years, average qualification score. Can be null.',
        }),
      ),
      rank: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Relative rank of this team.',
        }),
      ),
      record: Schema.optionalKey(WLTRecordSchema),
      sort_orders: Schema.optionalKey(
        Schema.Array(Schema.Number).annotate({
          description:
            'Ordered list of values used to determine the rank. See the `sort_order_info` property for the name of each value.',
        }),
      ),
      team_key: Schema.optionalKey(
        Schema.String.annotate({ description: 'TBA team key for this rank.' }),
      ),
    }),
  ),
  sort_order_info: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The descriptive name of the value used to sort the ranking.',
          }),
        ),
        precision: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The number of digits of precision used for this value, eg `2` would correspond to a value of `101.11` while `0` would correspond to `101`.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Ordered list of names corresponding to the elements of the `sort_orders` array.',
    }),
  ),
  status: Schema.optionalKey(Schema.String),
})

export type TeamEventStatusRank = Schema.Schema.Type<typeof TeamEventStatusRankSchema>

export const TeamEventStatusSchema = Schema.Struct({
  alliance: Schema.optionalKey(TeamEventStatusAllianceSchema),
  alliance_status_str: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An HTML formatted string suitable for display to the user containing the team's alliance pick status.",
    }),
  ),
  last_match_key: Schema.optionalKey(
    Schema.String.annotate({
      description: 'TBA match key for the last match the team played in at this event, or null.',
    }),
  ),
  next_match_key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'TBA match key for the next match the team is scheduled to play in at this event, or null.',
    }),
  ),
  overall_status_str: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An HTML formatted string suitable for display to the user containing the team's overall status summary of the event.",
    }),
  ),
  playoff: Schema.optionalKey(TeamEventStatusPlayoffSchema),
  playoff_status_str: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An HTML formatter string suitable for display to the user containing the team's playoff status.",
    }),
  ),
  qual: Schema.optionalKey(TeamEventStatusRankSchema),
})

export type TeamEventStatus = Schema.Schema.Type<typeof TeamEventStatusSchema>

export const TeamRobotSchema = Schema.Struct({
  key: Schema.String.annotate({ description: 'Internal TBA identifier for this robot.' }),
  robot_name: Schema.String.annotate({ description: 'Name of the robot as provided by the team.' }),
  team_key: Schema.String.annotate({ description: 'TBA team key for this robot.' }),
  year: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Year this robot competed in.',
  }),
})

export type TeamRobot = Schema.Schema.Type<typeof TeamRobotSchema>

export const TeamSimpleSchema = Schema.Struct({
  city: Schema.optionalKey(
    Schema.String.annotate({
      description: 'City of team derived from parsing the address registered with FIRST.',
    }),
  ),
  country: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Country of team derived from parsing the address registered with FIRST.',
    }),
  ),
  key: Schema.String.annotate({
    description: 'TBA team key with the format `frcXXXX` with `XXXX` representing the team number.',
  }),
  name: Schema.String.annotate({ description: 'Official long name registered with FIRST.' }),
  nickname: Schema.optionalKey(
    Schema.String.annotate({ description: 'Team nickname provided by FIRST.' }),
  ),
  state_prov: Schema.optionalKey(
    Schema.String.annotate({
      description: 'State of team derived from parsing the address registered with FIRST.',
    }),
  ),
  team_number: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Official team number issued by FIRST.',
  }),
})

export type TeamSimple = Schema.Schema.Type<typeof TeamSimpleSchema>

export const ZebraTeamSchema = Schema.Struct({
  team_key: Schema.String.annotate({
    description: 'The TBA team key for the Zebra MotionWorks data.',
    jsonSchemaExamples: ['frc7332'],
  }),
  xs: Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [[2.73, 2.7, null]] })).annotate({
    description:
      'A list containing doubles and nulls representing a teams X position in feet at the corresponding timestamp. A null value represents no tracking data for a given timestamp.',
  }),
  ys: Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [[2.73, 2.7, null]] })).annotate({
    description:
      'A list containing doubles and nulls representing a teams Y position in feet at the corresponding timestamp. A null value represents no tracking data for a given timestamp.',
  }),
})

export type ZebraTeam = Schema.Schema.Type<typeof ZebraTeamSchema>

export const ZebraSchema = Schema.Struct({
  alliances: Schema.Struct({
    blue: Schema.optionalKey(
      Schema.Array(ZebraTeamSchema).annotate({
        description: 'Zebra data for teams on the blue alliance',
      }),
    ),
    red: Schema.optionalKey(
      Schema.Array(ZebraTeamSchema).annotate({
        description: 'Zebra MotionWorks data for teams on the red alliance',
      }),
    ),
  }),
  key: Schema.String.annotate({
    description:
      'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may be appended to the competition level if more than one match in required per set.',
  }),
  times: Schema.Array(Schema.Number.annotate({ jsonSchemaExamples: [[0, 0.1, 0.2]] })).annotate({
    description:
      'A list of relative timestamps for each data point. Each timestamp will correspond to the X and Y value at the same index in a team xs and ys arrays. `times`, all teams `xs` and all teams `ys` are guarenteed to be the same length.',
  }),
})

export type Zebra = Schema.Schema.Type<typeof ZebraSchema>

export const IfNoneMatchParamsSchema = Schema.String
export const DistrictKeyParamsSchema = Schema.String
export const EventKeyParamsSchema = Schema.String
export const MatchKeyParamsSchema = Schema.String
export const MediaTagParamsSchema = Schema.String
export const PageNumParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
export const TeamKeyParamsSchema = Schema.String
export const YearParamsSchema = Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  description:
    'Your TBA v3 API Key can be obtained from your [Account Page](/account) on the TBA website.',
  in: 'header',
  name: 'X-TBA-Auth-Key',
  type: 'apiKey',
}

export const NotModifiedResponse = { description: 'Not Modified - Use Local Cached Value' }
export const UnauthorizedResponse = { description: '' }

export const getDistrictDistrictKeyEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSchema)),
})

export const getDistrictDistrictKeyEventsKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ description: 'Array of Event Keys' }),
  ),
})

export const getDistrictDistrictKeyEventsSimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSimpleSchema)),
})

export const getDistrictDistrictKeyRankingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DistrictRankingSchema)),
})

export const getDistrictDistrictKeyTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const getDistrictDistrictKeyTeamsKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ description: 'Array of Team Keys' }),
  ),
})

export const getDistrictDistrictKeyTeamsSimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ district_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSimpleSchema)),
})

export const getDistrictsYearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DistrictListSchema)),
})

export const getEventEventKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventSchema),
})

export const getEventEventKeyAlliancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EliminationAllianceSchema)),
})

export const getEventEventKeyAwardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AwardSchema)),
})

export const getEventEventKeyDistrictPointsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventDistrictPointsSchema),
})

export const getEventEventKeyInsightsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventInsightsSchema),
})

export const getEventEventKeyMatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MatchSchema)),
})

export const getEventEventKeyMatchesKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ description: 'Array of Match Keys' }),
  ),
})

export const getEventEventKeyMatchesSimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MatchSimpleSchema)),
})

export const getEventEventKeyMatchesTimeseriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String.annotate({ description: 'Match Key' })),
  ),
})

export const getEventEventKeyOprsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventOPRsSchema),
})

export const getEventEventKeyPredictionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventPredictionsSchema),
})

export const getEventEventKeyRankingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventRankingSchema),
})

export const getEventEventKeySimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(EventSimpleSchema),
})

export const getEventEventKeyTeamsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const getEventEventKeyTeamsKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ description: 'Array of Team Keys' }),
  ),
})

export const getEventEventKeyTeamsSimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSimpleSchema)),
})

export const getEventEventKeyTeamsStatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ event_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, TeamEventStatusSchema).annotate({
      description: 'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
    }),
  ),
})

export const getEventsYearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSchema)),
})

export const getEventsYearKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ description: 'Array of Event Keys' }),
  ),
})

export const getEventsYearSimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSimpleSchema)),
})

export const getMatchMatchKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MatchSchema),
})

export const getMatchMatchKeySimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MatchSimpleSchema),
})

export const getMatchMatchKeyTimeseriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Struct({}))),
})

export const getMatchMatchKeyZebraMotionworksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ match_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ZebraSchema),
})

export const getStatusHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(APIStatusSchema),
})

export const getTeamTeamKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TeamSchema),
})

export const getTeamTeamKeyAwardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AwardSchema)),
})

export const getTeamTeamKeyAwardsYearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_key: Schema.String,
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AwardSchema)),
})

export const getTeamTeamKeyDistrictsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DistrictListSchema)),
})

export const getTeamTeamKeyEventEventKeyAwardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ team_key: Schema.String, event_key: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(AwardSchema)),
})

export const getTeamTeamKeyEventEventKeyMatchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ team_key: Schema.String, event_key: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MatchSchema)),
})

export const getTeamTeamKeyEventEventKeyMatchesKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ team_key: Schema.String, event_key: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ description: 'Array of Match Keys' }),
  ),
})

export const getTeamTeamKeyEventEventKeyMatchesSimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ team_key: Schema.String, event_key: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MatchSchema)),
})

export const getTeamTeamKeyEventEventKeyStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ team_key: Schema.String, event_key: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TeamEventStatusSchema),
})

export const getTeamTeamKeyEventsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSchema)),
})

export const getTeamTeamKeyEventsKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ description: 'Array of Event Keys' }),
  ),
})

export const getTeamTeamKeyEventsSimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSimpleSchema)),
})

export const getTeamTeamKeyEventsYearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_key: Schema.String,
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSchema)),
})

export const getTeamTeamKeyEventsYearKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_key: Schema.String,
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ description: 'Array of Event Keys' }),
  ),
})

export const getTeamTeamKeyEventsYearSimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_key: Schema.String,
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(EventSimpleSchema)),
})

export const getTeamTeamKeyEventsYearStatusesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_key: Schema.String,
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Record(Schema.String, TeamEventStatusSchema).annotate({
      description: 'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
    }),
  ),
})

export const getTeamTeamKeyMatchesYearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_key: Schema.String,
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MatchSchema)),
})

export const getTeamTeamKeyMatchesYearKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_key: Schema.String,
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ description: 'Array of Match Keys' }),
  ),
})

export const getTeamTeamKeyMatchesYearSimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_key: Schema.String,
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MatchSimpleSchema)),
})

export const getTeamTeamKeyMediaTagMediaTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ team_key: Schema.String, media_tag: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MediaSchema)),
})

export const getTeamTeamKeyMediaTagMediaTagYearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_key: Schema.String,
      media_tag: Schema.String,
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MediaSchema)),
})

export const getTeamTeamKeyMediaYearHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      team_key: Schema.String,
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MediaSchema)),
})

export const getTeamTeamKeyRobotsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamRobotSchema)),
})

export const getTeamTeamKeySimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(TeamSimpleSchema),
})

export const getTeamTeamKeySocialMediaHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MediaSchema)),
})

export const getTeamTeamKeyYearsParticipatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ team_key: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Number.check(Schema.isInt()))),
})

export const getTeamsPageNumHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_num: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const getTeamsPageNumKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_num: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
})

export const getTeamsPageNumSimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      page_num: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSimpleSchema)),
})

export const getTeamsYearPageNumHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      page_num: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSchema)),
})

export const getTeamsYearPageNumKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      page_num: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.String).annotate({ description: 'Array of Team Keys' }),
  ),
})

export const getTeamsYearPageNumSimpleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
      page_num: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'if-none-match': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TeamSimpleSchema)),
})
