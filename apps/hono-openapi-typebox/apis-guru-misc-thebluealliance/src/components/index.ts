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

export const APIStatusAppVersionSchema = Type.Object(
  {
    latest_app_version: Type.Integer({
      description: 'Internal use - Latest application version available.',
    }),
    min_app_version: Type.Integer({
      description:
        'Internal use - Minimum application version required to correctly connect and process data.',
    }),
  },
  { ref: 'API_Status_App_Version' },
)

export type APIStatusAppVersion = Static<typeof APIStatusAppVersionSchema>

export const APIStatusSchema = Type.Object(
  {
    android: APIStatusAppVersionSchema,
    current_season: Type.Integer({ description: 'Year of the current FRC season.' }),
    down_events: Type.Array(Type.String(), {
      description:
        'An array of strings containing event keys of any active events that are no longer updating.',
    }),
    ios: APIStatusAppVersionSchema,
    is_datafeed_down: Type.Boolean({
      description: 'True if the entire FMS API provided by FIRST is down.',
    }),
    max_season: Type.Integer({ description: 'Maximum FRC season year for valid queries.' }),
  },
  { ref: 'API_Status' },
)

export type APIStatus = Static<typeof APIStatusSchema>

export const AwardRecipientSchema = Type.Object(
  {
    awardee: Type.Optional(
      Type.String({ description: 'The name of the individual given the award. May be null.' }),
    ),
    team_key: Type.Optional(
      Type.String({
        description: 'The TBA team key for the team that was given the award. May be null.',
      }),
    ),
  },
  {
    ref: 'Award_Recipient',
    description:
      'An `Award_Recipient` object represents the team and/or person who received an award at an event.',
  },
)

export type AwardRecipient = Static<typeof AwardRecipientSchema>

export const AwardSchema = Type.Object(
  {
    award_type: Type.Integer({
      description:
        'Type of award given. See https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/award_type.py#L6',
    }),
    event_key: Type.String({ description: 'The event_key of the event the award was won at.' }),
    name: Type.String({
      description: 'The name of the award as provided by FIRST. May vary for the same award type.',
    }),
    recipient_list: Type.Array(AwardRecipientSchema, {
      description:
        "A list of recipients of the award at the event. May have either a team_key or an awardee, both, or neither (in the case the award wasn't awarded at the event).",
    }),
    year: Type.Integer({ description: 'The year this award was won.' }),
  },
  { ref: 'Award' },
)

export type Award = Static<typeof AwardSchema>

export const DistrictListSchema = Type.Object(
  {
    abbreviation: Type.String({ description: 'The short identifier for the district.' }),
    display_name: Type.String({ description: 'The long name for the district.' }),
    key: Type.String({ description: 'Key for this district, e.g. `2016ne`.' }),
    year: Type.Integer({ description: 'Year this district participated.' }),
  },
  { ref: 'District_List' },
)

export type DistrictList = Static<typeof DistrictListSchema>

export const DistrictRankingSchema = Type.Object(
  {
    event_points: Type.Optional(
      Type.Array(
        Type.Object({
          alliance_points: Type.Integer({ description: 'Points awarded for alliance selection.' }),
          award_points: Type.Integer({ description: 'Points awarded for event awards.' }),
          district_cmp: Type.Boolean({
            description: '`true` if this event is a District Championship event.',
          }),
          elim_points: Type.Integer({
            description: 'Points awarded for elimination match performance.',
          }),
          event_key: Type.String({ description: 'TBA Event key for this event.' }),
          qual_points: Type.Integer({
            description: 'Points awarded for qualification match performance.',
          }),
          total: Type.Integer({ description: 'Total points awarded at this event.' }),
        }),
        { description: 'List of events that contributed to the point total for the team.' },
      ),
    ),
    point_total: Type.Integer({ description: 'Total district points for the team.' }),
    rank: Type.Integer({ description: 'Numerical rank of the team, 1 being top rank.' }),
    rookie_bonus: Type.Optional(
      Type.Integer({ description: 'Any points added to a team as a result of the rookie bonus.' }),
    ),
    team_key: Type.String({ description: 'TBA team key for the team.' }),
  },
  { ref: 'District_Ranking', description: 'Rank of a team in a district.' },
)

export type DistrictRanking = Static<typeof DistrictRankingSchema>

export const WLTRecordSchema = Type.Object(
  {
    losses: Type.Integer({ description: 'Number of losses.' }),
    ties: Type.Integer({ description: 'Number of ties.' }),
    wins: Type.Integer({ description: 'Number of wins.' }),
  },
  { ref: 'WLT_Record', description: 'A Win-Loss-Tie record for a team, or an alliance.' },
)

export type WLTRecord = Static<typeof WLTRecordSchema>

export const EliminationAllianceSchema = Type.Object(
  {
    backup: Type.Optional(
      Type.Object(
        {
          in: Type.Optional(
            Type.String({ description: 'Team key that was called in as the backup.' }),
          ),
          out: Type.Optional(
            Type.String({ description: 'Team key that was replaced by the backup team.' }),
          ),
        },
        { description: 'Backup team called in, may be null.' },
      ),
    ),
    declines: Type.Optional(
      Type.Array(Type.String({ description: 'Team key that declined the alliance.' }), {
        description: 'List of teams that declined the alliance.',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Alliance name, may be null.' })),
    picks: Type.Array(Type.String({ description: 'Team key picked for the alliance.' }), {
      description: 'List of team keys picked for the alliance. First pick is captain.',
    }),
    status: Type.Optional(
      Type.Object({
        current_level_record: Type.Optional(WLTRecordSchema),
        level: Type.Optional(Type.String()),
        playoff_average: Type.Optional(Type.Number()),
        record: Type.Optional(WLTRecordSchema),
        status: Type.Optional(Type.String()),
      }),
    ),
  },
  { ref: 'Elimination_Alliance' },
)

export type EliminationAlliance = Static<typeof EliminationAllianceSchema>

export const WebcastSchema = Type.Object(
  {
    channel: Type.String({
      description:
        'Type specific channel information. May be the YouTube stream, or Twitch channel name. In the case of iframe types, contains HTML to embed the stream in an HTML iframe.',
    }),
    date: Type.Optional(
      Type.String({ description: 'The date for the webcast in `yyyy-mm-dd` format. May be null.' }),
    ),
    file: Type.Optional(
      Type.String({
        description: 'File identification as may be required for some types. May be null.',
      }),
    ),
    type: Type.Union(
      [
        Type.Literal('youtube'),
        Type.Literal('twitch'),
        Type.Literal('ustream'),
        Type.Literal('iframe'),
        Type.Literal('html5'),
        Type.Literal('rtmp'),
        Type.Literal('livestream'),
        Type.Literal('direct_link'),
        Type.Literal('mms'),
        Type.Literal('justin'),
        Type.Literal('stemtv'),
        Type.Literal('dacast'),
      ],
      { description: 'Type of webcast, typically descriptive of the streaming provider.' },
    ),
  },
  { ref: 'Webcast' },
)

export type Webcast = Static<typeof WebcastSchema>

export const EventSchema = Type.Object(
  {
    address: Type.Optional(
      Type.String({ description: "Address of the event's venue, if available." }),
    ),
    city: Type.Optional(
      Type.String({ description: 'City, town, village, etc. the event is located in.' }),
    ),
    country: Type.Optional(Type.String({ description: 'Country the event is located in.' })),
    district: Type.Optional(DistrictListSchema),
    division_keys: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of event keys for the divisions at this event.',
      }),
    ),
    end_date: Type.String({
      format: 'date',
      description: 'Event end date in `yyyy-mm-dd` format.',
    }),
    event_code: Type.String({ description: 'Event short code, as provided by FIRST.' }),
    event_type: Type.Integer({
      description:
        'Event Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/event_type.py#L2',
    }),
    event_type_string: Type.String({
      description: 'Event Type, eg Regional, District, or Offseason.',
    }),
    first_event_code: Type.Optional(
      Type.String({
        description:
          'Public facing event code used by FIRST (on frc-events.firstinspires.org, for example)',
      }),
    ),
    first_event_id: Type.Optional(
      Type.String({
        description: 'The FIRST internal Event ID, used to link to the event on the FRC webpage.',
      }),
    ),
    gmaps_place_id: Type.Optional(
      Type.String({ description: 'Google Maps Place ID for the event address.' }),
    ),
    gmaps_url: Type.Optional(
      Type.String({ description: 'Link to address location on Google Maps.' }),
    ),
    key: Type.String({
      description:
        'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
    }),
    lat: Type.Optional(Type.Number({ description: 'Latitude for the event address.' })),
    lng: Type.Optional(Type.Number({ description: 'Longitude for the event address.' })),
    location_name: Type.Optional(
      Type.String({
        description:
          'Name of the location at the address for the event, eg. Blue Alliance High School.',
      }),
    ),
    name: Type.String({
      description:
        'Official name of event on record either provided by FIRST or organizers of offseason event.',
    }),
    parent_event_key: Type.Optional(
      Type.String({
        description:
          "The TBA Event key that represents the event's parent. Used to link back to the event from a division event. It is also the inverse relation of `divison_keys`.",
      }),
    ),
    playoff_type: Type.Optional(
      Type.Integer({
        description:
          'Playoff Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/playoff_type.py#L4, or null.',
      }),
    ),
    playoff_type_string: Type.Optional(
      Type.String({ description: 'String representation of the `playoff_type`, or null.' }),
    ),
    postal_code: Type.Optional(Type.String({ description: 'Postal code from the event address.' })),
    short_name: Type.Optional(
      Type.String({
        description:
          "Same as `name` but doesn't include event specifiers, such as 'Regional' or 'District'. May be null.",
      }),
    ),
    start_date: Type.String({
      format: 'date',
      description: 'Event start date in `yyyy-mm-dd` format.',
    }),
    state_prov: Type.Optional(
      Type.String({ description: 'State or Province the event is located in.' }),
    ),
    timezone: Type.Optional(Type.String({ description: 'Timezone name.' })),
    webcasts: Type.Optional(Type.Array(WebcastSchema)),
    website: Type.Optional(Type.String({ description: "The event's website, if any." })),
    week: Type.Optional(
      Type.Integer({
        description:
          "Week of the event relative to the first official season event, zero-indexed. Only valid for Regionals, Districts, and District Championships. Null otherwise. (Eg. A season with a week 0 'preseason' event does not count, and week 1 events will show 0 here. Seasons with a week 0.5 regional event will show week 0 for those event(s) and week 1 for week 1 events and so on.)",
      }),
    ),
    year: Type.Integer({ description: 'Year the event data is for.' }),
  },
  { ref: 'Event' },
)

export type Event = Static<typeof EventSchema>

export const EventDistrictPointsSchema = Type.Object(
  {
    points: Type.Record(
      Type.String(),
      Type.Object({
        alliance_points: Type.Integer({ description: 'Points awarded for alliance selection' }),
        award_points: Type.Integer({ description: 'Points awarded for event awards.' }),
        elim_points: Type.Integer({
          description: 'Points awarded for elimination match performance.',
        }),
        qual_points: Type.Integer({
          description: 'Points awarded for qualification match performance.',
        }),
        total: Type.Integer({ description: 'Total points awarded at this event.' }),
      }),
      {
        description:
          'Points gained for each team at the event. Stored as a key-value pair with the team key as the key, and an object describing the points as its value.',
      },
    ),
    tiebreakers: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          highest_qual_scores: Type.Optional(Type.Array(Type.Integer())),
          qual_wins: Type.Optional(Type.Integer()),
        }),
        {
          description:
            'Tiebreaker values for each team at the event. Stored as a key-value pair with the team key as the key, and an object describing the tiebreaker elements as its value.',
        },
      ),
    ),
  },
  { ref: 'Event_District_Points' },
)

export type EventDistrictPoints = Static<typeof EventDistrictPointsSchema>

export const EventInsightsSchema = Type.Object(
  {
    playoff: Type.Optional(
      Type.Object({}, { description: 'Insights for the playoff round of an event' }),
    ),
    qual: Type.Optional(
      Type.Object({}, { description: 'Inights for the qualification round of an event' }),
    ),
  },
  {
    ref: 'Event_Insights',
    description:
      'A year-specific event insight object expressed as a JSON string, separated in to `qual` and `playoff` fields. See also Event_Insights_2016, Event_Insights_2017, etc.',
  },
)

export type EventInsights = Static<typeof EventInsightsSchema>

export const EventInsights2016Schema = Type.Object(
  {
    A_ChevalDeFrise: Type.Array(Type.Number(), {
      description:
        'For the Cheval De Frise - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    A_Portcullis: Type.Array(Type.Number(), {
      description:
        'For the Portcullis - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    B_Moat: Type.Array(Type.Number(), {
      description:
        'For the Moat - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    B_Ramparts: Type.Array(Type.Number(), {
      description:
        'For the Ramparts - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    C_Drawbridge: Type.Array(Type.Number(), {
      description:
        'For the Drawbridge - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    C_SallyPort: Type.Array(Type.Number(), {
      description:
        'For the Sally Port - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    D_RockWall: Type.Array(Type.Number(), {
      description:
        'For the Rock Wall - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    D_RoughTerrain: Type.Array(Type.Number(), {
      description:
        'For the Rough Terrain - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    LowBar: Type.Array(Type.Number(), {
      description:
        'For the Low Bar - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
    }),
    average_auto_score: Type.Number({ description: 'Average autonomous score.' }),
    average_boulder_score: Type.Number({ description: 'Average boulder score.' }),
    average_crossing_score: Type.Number({ description: 'Average crossing score.' }),
    average_foul_score: Type.Number({ description: 'Average foul score.' }),
    average_high_goals: Type.Number({ description: 'Average number of high goals scored.' }),
    average_low_goals: Type.Number({ description: 'Average number of low goals scored.' }),
    average_score: Type.Number({ description: 'Average total score.' }),
    average_tower_score: Type.Number({ description: 'Average tower score.' }),
    average_win_margin: Type.Number({ description: 'Average margin of victory.' }),
    average_win_score: Type.Number({ description: 'Average winning score.' }),
    breaches: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times breached, number of opportunities to breach, and percentage.',
    }),
    captures: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times captured, number of opportunities to capture, and percentage.',
    }),
    challenges: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times challenged, number of opportunities to challenge, and percentage.',
    }),
    high_score: Type.Array(Type.String(), {
      description:
        'An array with three values, high score, match key from the match with the high score, and the name of the match.',
    }),
    scales: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times scaled, number of opportunities to scale, and percentage.',
    }),
  },
  {
    ref: 'Event_Insights_2016',
    description: 'Insights for FIRST Stronghold qualification and elimination matches.',
  },
)

export type EventInsights2016 = Static<typeof EventInsights2016Schema>

export const EventInsights2017Schema = Type.Object(
  {
    average_foul_score: Type.Number({ description: 'Average foul score.' }),
    average_fuel_points: Type.Number({ description: 'Average fuel points scored.' }),
    average_fuel_points_auto: Type.Number({
      description: 'Average fuel points scored during auto.',
    }),
    average_fuel_points_teleop: Type.Number({
      description: 'Average fuel points scored during teleop.',
    }),
    average_high_goals: Type.Number({ description: 'Average points scored in the high goal.' }),
    average_high_goals_auto: Type.Number({
      description: 'Average points scored in the high goal during auto.',
    }),
    average_high_goals_teleop: Type.Number({
      description: 'Average points scored in the high goal during teleop.',
    }),
    average_low_goals: Type.Number({ description: 'Average points scored in the low goal.' }),
    average_low_goals_auto: Type.Number({
      description: 'Average points scored in the low goal during auto.',
    }),
    average_low_goals_teleop: Type.Number({
      description: 'Average points scored in the low goal during teleop.',
    }),
    average_mobility_points_auto: Type.Number({
      description: 'Average mobility points scored during auto.',
    }),
    average_points_auto: Type.Number({ description: 'Average points scored during auto.' }),
    average_points_teleop: Type.Number({ description: 'Average points scored during teleop.' }),
    average_rotor_points: Type.Number({ description: 'Average rotor points scored.' }),
    average_rotor_points_auto: Type.Number({
      description: 'Average rotor points scored during auto.',
    }),
    average_rotor_points_teleop: Type.Number({
      description: 'Average rotor points scored during teleop.',
    }),
    average_score: Type.Number({ description: 'Average score.' }),
    average_takeoff_points_teleop: Type.Number({
      description: 'Average takeoff points scored during teleop.',
    }),
    average_win_margin: Type.Number({ description: 'Average margin of victory.' }),
    average_win_score: Type.Number({ description: 'Average winning score.' }),
    high_kpa: Type.Array(Type.String(), {
      description:
        'An array with three values, kPa scored, match key from the match with the high kPa, and the name of the match',
    }),
    high_score: Type.Array(Type.String(), {
      description:
        'An array with three values, high score, match key from the match with the high score, and the name of the match',
    }),
    kpa_achieved: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times kPa bonus achieved, number of opportunities to bonus, and percentage.',
    }),
    mobility_counts: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times mobility bonus achieved, number of opportunities to bonus, and percentage.',
    }),
    rotor_1_engaged: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times rotor 1 engaged, number of opportunities to engage, and percentage.',
    }),
    rotor_1_engaged_auto: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times rotor 1 engaged in auto, number of opportunities to engage in auto, and percentage.',
    }),
    rotor_2_engaged: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times rotor 2 engaged, number of opportunities to engage, and percentage.',
    }),
    rotor_2_engaged_auto: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times rotor 2 engaged in auto, number of opportunities to engage in auto, and percentage.',
    }),
    rotor_3_engaged: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times rotor 3 engaged, number of opportunities to engage, and percentage.',
    }),
    rotor_4_engaged: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times rotor 4 engaged, number of opportunities to engage, and percentage.',
    }),
    takeoff_counts: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times takeoff was counted, number of opportunities to takeoff, and percentage.',
    }),
    unicorn_matches: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times a unicorn match (Win + kPa & Rotor Bonuses) occured, number of opportunities to have a unicorn match, and percentage.',
    }),
  },
  {
    ref: 'Event_Insights_2017',
    description: 'Insights for FIRST STEAMWORKS qualification and elimination matches.',
  },
)

export type EventInsights2017 = Static<typeof EventInsights2017Schema>

export const EventInsights2018Schema = Type.Object(
  {
    auto_quest_achieved: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times auto quest was completed, number of opportunities to complete the auto quest, and percentage.',
    }),
    average_boost_played: Type.Number({
      description: 'Average number of boost power up scored (out of 3).',
    }),
    average_endgame_points: Type.Number({ description: 'Average endgame points.' }),
    average_force_played: Type.Number({
      description: 'Average number of force power up scored (out of 3).',
    }),
    average_foul_score: Type.Number({ description: 'Average foul score.' }),
    average_points_auto: Type.Number({ description: 'Average points scored during auto.' }),
    average_points_teleop: Type.Number({ description: 'Average points scored during teleop.' }),
    average_run_points_auto: Type.Number({
      description: 'Average mobility points scored during auto.',
    }),
    average_scale_ownership_points: Type.Number({
      description: 'Average scale ownership points scored.',
    }),
    average_scale_ownership_points_auto: Type.Number({
      description: 'Average scale ownership points scored during auto.',
    }),
    average_scale_ownership_points_teleop: Type.Number({
      description: 'Average scale ownership points scored during teleop.',
    }),
    average_score: Type.Number({ description: 'Average score.' }),
    average_switch_ownership_points: Type.Number({
      description: 'Average switch ownership points scored.',
    }),
    average_switch_ownership_points_auto: Type.Number({
      description: 'Average switch ownership points scored during auto.',
    }),
    average_switch_ownership_points_teleop: Type.Number({
      description: 'Average switch ownership points scored during teleop.',
    }),
    average_vault_points: Type.Number({ description: 'Average value points scored.' }),
    average_win_margin: Type.Number({ description: 'Average margin of victory.' }),
    average_win_score: Type.Number({ description: 'Average winning score.' }),
    boost_played_counts: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times a boost power up was played, number of opportunities to play a boost power up, and percentage.',
    }),
    climb_counts: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times a climb occurred, number of opportunities to climb, and percentage.',
    }),
    face_the_boss_achieved: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times an alliance faced the boss, number of opportunities to face the boss, and percentage.',
    }),
    force_played_counts: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times a force power up was played, number of opportunities to play a force power up, and percentage.',
    }),
    high_score: Type.Array(Type.String(), {
      description:
        'An array with three values, high score, match key from the match with the high score, and the name of the match',
    }),
    levitate_played_counts: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times a levitate power up was played, number of opportunities to play a levitate power up, and percentage.',
    }),
    run_counts_auto: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times a team scored mobility points in auto, number of opportunities to score mobility points in auto, and percentage.',
    }),
    scale_neutral_percentage: Type.Number({ description: 'Average scale neutral percentage.' }),
    scale_neutral_percentage_auto: Type.Number({
      description: 'Average scale neutral percentage during auto.',
    }),
    scale_neutral_percentage_teleop: Type.Number({
      description: 'Average scale neutral percentage during teleop.',
    }),
    switch_owned_counts_auto: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times a switch was owned during auto, number of opportunities to own a switch during auto, and percentage.',
    }),
    unicorn_matches: Type.Array(Type.Number(), {
      description:
        'An array with three values, number of times a unicorn match (Win + Auto Quest + Face the Boss) occurred, number of opportunities to have a unicorn match, and percentage.',
    }),
    winning_opp_switch_denial_percentage_teleop: Type.Number({
      description:
        'Average opposing switch denail percentage for the winning alliance during teleop.',
    }),
    winning_own_switch_ownership_percentage: Type.Number({
      description: 'Average own switch ownership percentage for the winning alliance.',
    }),
    winning_own_switch_ownership_percentage_auto: Type.Number({
      description: 'Average own switch ownership percentage for the winning alliance during auto.',
    }),
    winning_own_switch_ownership_percentage_teleop: Type.Number({
      description:
        'Average own switch ownership percentage for the winning alliance during teleop.',
    }),
    winning_scale_ownership_percentage: Type.Number({
      description: 'Average scale ownership percentage for the winning alliance.',
    }),
    winning_scale_ownership_percentage_auto: Type.Number({
      description: 'Average scale ownership percentage for the winning alliance during auto.',
    }),
    winning_scale_ownership_percentage_teleop: Type.Number({
      description: 'Average scale ownership percentage for the winning alliance during teleop.',
    }),
  },
  {
    ref: 'Event_Insights_2018',
    description: 'Insights for FIRST Power Up qualification and elimination matches.',
  },
)

export type EventInsights2018 = Static<typeof EventInsights2018Schema>

export const EventOPRsSchema = Type.Object(
  {
    ccwms: Type.Optional(
      Type.Record(Type.String(), Type.Number({ description: 'CCWM for team.' }), {
        description: 'A key-value pair with team key (eg `frc254`) as key and CCWM as value.',
      }),
    ),
    dprs: Type.Optional(
      Type.Record(Type.String(), Type.Number({ description: 'DPR for team.' }), {
        description: 'A key-value pair with team key (eg `frc254`) as key and DPR as value.',
      }),
    ),
    oprs: Type.Optional(
      Type.Record(Type.String(), Type.Number({ description: 'OPR for team.' }), {
        description: 'A key-value pair with team key (eg `frc254`) as key and OPR as value.',
      }),
    ),
  },
  { ref: 'Event_OPRs', description: 'OPR, DPR, and CCWM for teams at the event.' },
)

export type EventOPRs = Static<typeof EventOPRsSchema>

export const EventPredictionsSchema = Type.Object(
  {},
  {
    ref: 'Event_Predictions',
    description:
      'JSON Object containing prediction information for the event. Contains year-specific information and is subject to change.',
  },
)

export type EventPredictions = Static<typeof EventPredictionsSchema>

export const EventRankingSchema = Type.Object(
  {
    extra_stats_info: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({ description: 'Name of the field used in the `extra_stats` array.' }),
          precision: Type.Number({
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
    rankings: Type.Array(
      Type.Object({
        dq: Type.Integer({ description: 'Number of times disqualified.' }),
        extra_stats: Type.Optional(
          Type.Array(Type.Number(), {
            description: "Additional special data on the team's performance calculated by TBA.",
          }),
        ),
        matches_played: Type.Integer({ description: 'Number of matches played by this team.' }),
        qual_average: Type.Optional(
          Type.Integer({
            description:
              'The average match score during qualifications. Year specific. May be null if not relevant for a given year.',
          }),
        ),
        rank: Type.Integer({ description: "The team's rank at the event as provided by FIRST." }),
        record: WLTRecordSchema,
        sort_orders: Type.Optional(
          Type.Array(Type.Number(), {
            description:
              'Additional year-specific information, may be null. See parent `sort_order_info` for details.',
          }),
        ),
        team_key: Type.String({ description: 'The team with this rank.' }),
      }),
      { description: 'List of rankings at the event.' },
    ),
    sort_order_info: Type.Array(
      Type.Object({
        name: Type.String({ description: 'Name of the field used in the `sort_order` array.' }),
        precision: Type.Integer({
          description:
            'Integer expressing the number of digits of precision in the number provided in `sort_orders`.',
        }),
      }),
      {
        description:
          'List of year-specific values provided in the `sort_orders` array for each team.',
      },
    ),
  },
  { ref: 'Event_Ranking' },
)

export type EventRanking = Static<typeof EventRankingSchema>

export const EventSimpleSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({ description: 'City, town, village, etc. the event is located in.' }),
    ),
    country: Type.Optional(Type.String({ description: 'Country the event is located in.' })),
    district: Type.Optional(DistrictListSchema),
    end_date: Type.String({
      format: 'date',
      description: 'Event end date in `yyyy-mm-dd` format.',
    }),
    event_code: Type.String({ description: 'Event short code, as provided by FIRST.' }),
    event_type: Type.Integer({
      description:
        'Event Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/event_type.py#L2',
    }),
    key: Type.String({
      description:
        'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
    }),
    name: Type.String({
      description:
        'Official name of event on record either provided by FIRST or organizers of offseason event.',
    }),
    start_date: Type.String({
      format: 'date',
      description: 'Event start date in `yyyy-mm-dd` format.',
    }),
    state_prov: Type.Optional(
      Type.String({ description: 'State or Province the event is located in.' }),
    ),
    year: Type.Integer({ description: 'Year the event data is for.' }),
  },
  { ref: 'Event_Simple' },
)

export type EventSimple = Static<typeof EventSimpleSchema>

export const MatchAllianceSchema = Type.Object(
  {
    dq_team_keys: Type.Optional(
      Type.Array(Type.String({ description: 'Team key of a disqualified team.' }), {
        description: 'TBA team keys (eg `frc254`) of any disqualified teams.',
      }),
    ),
    score: Type.Integer({
      description: 'Score for this alliance. Will be null or -1 for an unplayed match.',
    }),
    surrogate_team_keys: Type.Optional(
      Type.Array(Type.String({ description: 'Team key of a surrogate team.' }), {
        description: 'TBA team keys (eg `frc254`) of any teams playing as a surrogate.',
      }),
    ),
    team_keys: Type.Array(
      Type.String({ description: 'TBA Team keys (eg `frc254`) for teams on this alliance.' }),
    ),
  },
  { ref: 'Match_alliance' },
)

export type MatchAlliance = Static<typeof MatchAllianceSchema>

export const MatchSchema = Type.Object(
  {
    actual_time: Type.Optional(
      Type.Integer({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of actual match start time.',
      }),
    ),
    alliances: Type.Optional(
      Type.Object(
        { blue: Type.Optional(MatchAllianceSchema), red: Type.Optional(MatchAllianceSchema) },
        { description: 'A list of alliances, the teams on the alliances, and their score.' },
      ),
    ),
    comp_level: Type.Union(
      [
        Type.Literal('qm'),
        Type.Literal('ef'),
        Type.Literal('qf'),
        Type.Literal('sf'),
        Type.Literal('f'),
      ],
      { description: 'The competition level the match was played at.' },
    ),
    event_key: Type.String({ description: 'Event key of the event the match was played at.' }),
    key: Type.String({
      description:
        'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may be appended to the competition level if more than one match in required per set.',
    }),
    match_number: Type.Integer({
      description: 'The match number of the match in the competition level.',
    }),
    post_result_time: Type.Optional(
      Type.Integer({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) when the match result was posted.',
      }),
    ),
    predicted_time: Type.Optional(
      Type.Integer({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the TBA predicted match start time.',
      }),
    ),
    score_breakdown: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Score breakdown for auto, teleop, etc. points. Varies from year to year. May be null.',
        },
      ),
    ),
    set_number: Type.Integer({
      description:
        'The set number in a series of matches where more than one match is required in the match series.',
    }),
    time: Type.Optional(
      Type.Integer({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the scheduled match time, as taken from the published schedule.',
      }),
    ),
    videos: Type.Optional(
      Type.Array(
        Type.Object({
          key: Type.Optional(Type.String({ description: 'Unique key representing this video' })),
          type: Type.Optional(Type.String({ description: "Can be one of 'youtube' or 'tba'" })),
        }),
        { description: 'Array of video objects associated with this match.' },
      ),
    ),
    winning_alliance: Type.Optional(
      Type.Union([Type.Literal('red'), Type.Literal('blue'), Type.Literal('')], {
        description:
          'The color (red/blue) of the winning alliance. Will contain an empty string in the event of no winner, or a tie.',
      }),
    ),
  },
  { ref: 'Match' },
)

export type Match = Static<typeof MatchSchema>

export const MatchScoreBreakdown2015AllianceSchema = Type.Object(
  {
    adjust_points: Type.Optional(Type.Integer()),
    auto_points: Type.Optional(Type.Integer()),
    container_count_level1: Type.Optional(Type.Integer()),
    container_count_level2: Type.Optional(Type.Integer()),
    container_count_level3: Type.Optional(Type.Integer()),
    container_count_level4: Type.Optional(Type.Integer()),
    container_count_level5: Type.Optional(Type.Integer()),
    container_count_level6: Type.Optional(Type.Integer()),
    container_points: Type.Optional(Type.Integer()),
    container_set: Type.Optional(Type.Boolean()),
    foul_count: Type.Optional(Type.Integer()),
    foul_points: Type.Optional(Type.Integer()),
    litter_count_container: Type.Optional(Type.Integer()),
    litter_count_landfill: Type.Optional(Type.Integer()),
    litter_count_unprocessed: Type.Optional(Type.Integer()),
    litter_points: Type.Optional(Type.Integer()),
    robot_set: Type.Optional(Type.Boolean()),
    teleop_points: Type.Optional(Type.Integer()),
    total_points: Type.Optional(Type.Integer()),
    tote_count_far: Type.Optional(Type.Integer()),
    tote_count_near: Type.Optional(Type.Integer()),
    tote_points: Type.Optional(Type.Integer()),
    tote_set: Type.Optional(Type.Boolean()),
    tote_stack: Type.Optional(Type.Boolean()),
  },
  { ref: 'Match_Score_Breakdown_2015_Alliance' },
)

export type MatchScoreBreakdown2015Alliance = Static<typeof MatchScoreBreakdown2015AllianceSchema>

export const MatchScoreBreakdown2015Schema = Type.Object(
  {
    blue: Type.Optional(MatchScoreBreakdown2015AllianceSchema),
    coopertition: Type.Optional(
      Type.Union([Type.Literal('None'), Type.Literal('Unknown'), Type.Literal('Stack')]),
    ),
    coopertition_points: Type.Optional(Type.Integer()),
    red: Type.Optional(MatchScoreBreakdown2015AllianceSchema),
  },
  {
    ref: 'Match_Score_Breakdown_2015',
    description: 'See the 2015 FMS API documentation for a description of each value',
  },
)

export type MatchScoreBreakdown2015 = Static<typeof MatchScoreBreakdown2015Schema>

export const MatchScoreBreakdown2016AllianceSchema = Type.Object(
  {
    adjustPoints: Type.Optional(Type.Integer()),
    autoBoulderPoints: Type.Optional(Type.Integer()),
    autoBouldersHigh: Type.Optional(Type.Integer()),
    autoBouldersLow: Type.Optional(Type.Integer()),
    autoCrossingPoints: Type.Optional(Type.Integer()),
    autoPoints: Type.Optional(Type.Integer()),
    autoReachPoints: Type.Optional(Type.Integer()),
    breachPoints: Type.Optional(Type.Integer()),
    capturePoints: Type.Optional(Type.Integer()),
    foulCount: Type.Optional(Type.Integer()),
    foulPoints: Type.Optional(Type.Integer()),
    position1crossings: Type.Optional(Type.Integer()),
    position2: Type.Optional(Type.String()),
    position2crossings: Type.Optional(Type.Integer()),
    position3: Type.Optional(Type.String()),
    position3crossings: Type.Optional(Type.Integer()),
    position4: Type.Optional(Type.String()),
    position4crossings: Type.Optional(Type.Integer()),
    position5: Type.Optional(Type.String()),
    position5crossings: Type.Optional(Type.Integer()),
    robot1Auto: Type.Optional(
      Type.Union([Type.Literal('Crossed'), Type.Literal('Reached'), Type.Literal('None')]),
    ),
    robot2Auto: Type.Optional(
      Type.Union([Type.Literal('Crossed'), Type.Literal('Reached'), Type.Literal('None')]),
    ),
    robot3Auto: Type.Optional(
      Type.Union([Type.Literal('Crossed'), Type.Literal('Reached'), Type.Literal('None')]),
    ),
    techFoulCount: Type.Optional(Type.Integer()),
    teleopBoulderPoints: Type.Optional(Type.Integer()),
    teleopBouldersHigh: Type.Optional(Type.Integer()),
    teleopBouldersLow: Type.Optional(Type.Integer()),
    teleopChallengePoints: Type.Optional(Type.Integer()),
    teleopCrossingPoints: Type.Optional(Type.Integer()),
    teleopDefensesBreached: Type.Optional(Type.Boolean()),
    teleopPoints: Type.Optional(Type.Integer()),
    teleopScalePoints: Type.Optional(Type.Integer()),
    teleopTowerCaptured: Type.Optional(Type.Integer()),
    totalPoints: Type.Optional(Type.Integer()),
    towerEndStrength: Type.Optional(Type.Integer()),
    towerFaceA: Type.Optional(Type.String()),
    towerFaceB: Type.Optional(Type.String()),
    towerFaceC: Type.Optional(Type.String()),
  },
  { ref: 'Match_Score_Breakdown_2016_Alliance' },
)

export type MatchScoreBreakdown2016Alliance = Static<typeof MatchScoreBreakdown2016AllianceSchema>

export const MatchScoreBreakdown2016Schema = Type.Object(
  {
    blue: Type.Optional(MatchScoreBreakdown2016AllianceSchema),
    red: Type.Optional(MatchScoreBreakdown2016AllianceSchema),
  },
  {
    ref: 'Match_Score_Breakdown_2016',
    description: 'See the 2016 FMS API documentation for a description of each value.',
  },
)

export type MatchScoreBreakdown2016 = Static<typeof MatchScoreBreakdown2016Schema>

export const MatchScoreBreakdown2017AllianceSchema = Type.Object(
  {
    adjustPoints: Type.Optional(Type.Integer()),
    autoFuelHigh: Type.Optional(Type.Integer()),
    autoFuelLow: Type.Optional(Type.Integer()),
    autoFuelPoints: Type.Optional(Type.Integer()),
    autoMobilityPoints: Type.Optional(Type.Integer()),
    autoPoints: Type.Optional(Type.Integer()),
    autoRotorPoints: Type.Optional(Type.Integer()),
    foulCount: Type.Optional(Type.Integer()),
    foulPoints: Type.Optional(Type.Integer()),
    kPaBonusPoints: Type.Optional(Type.Integer()),
    kPaRankingPointAchieved: Type.Optional(Type.Boolean()),
    robot1Auto: Type.Optional(
      Type.Union([Type.Literal('Unknown'), Type.Literal('Mobility'), Type.Literal('None')]),
    ),
    robot2Auto: Type.Optional(
      Type.Union([Type.Literal('Unknown'), Type.Literal('Mobility'), Type.Literal('None')]),
    ),
    robot3Auto: Type.Optional(
      Type.Union([Type.Literal('Unknown'), Type.Literal('Mobility'), Type.Literal('None')]),
    ),
    rotor1Auto: Type.Optional(Type.Boolean()),
    rotor1Engaged: Type.Optional(Type.Boolean()),
    rotor2Auto: Type.Optional(Type.Boolean()),
    rotor2Engaged: Type.Optional(Type.Boolean()),
    rotor3Engaged: Type.Optional(Type.Boolean()),
    rotor4Engaged: Type.Optional(Type.Boolean()),
    rotorBonusPoints: Type.Optional(Type.Integer()),
    rotorRankingPointAchieved: Type.Optional(Type.Boolean()),
    techFoulCount: Type.Optional(Type.Integer()),
    teleopFuelHigh: Type.Optional(Type.Integer()),
    teleopFuelLow: Type.Optional(Type.Integer()),
    teleopFuelPoints: Type.Optional(Type.Integer()),
    teleopPoints: Type.Optional(Type.Integer()),
    teleopRotorPoints: Type.Optional(Type.Integer()),
    teleopTakeoffPoints: Type.Optional(Type.Integer()),
    totalPoints: Type.Optional(Type.Integer()),
    touchpadFar: Type.Optional(Type.String()),
    touchpadMiddle: Type.Optional(Type.String()),
    touchpadNear: Type.Optional(Type.String()),
  },
  { ref: 'Match_Score_Breakdown_2017_Alliance' },
)

export type MatchScoreBreakdown2017Alliance = Static<typeof MatchScoreBreakdown2017AllianceSchema>

export const MatchScoreBreakdown2017Schema = Type.Object(
  {
    blue: Type.Optional(MatchScoreBreakdown2017AllianceSchema),
    red: Type.Optional(MatchScoreBreakdown2017AllianceSchema),
  },
  {
    ref: 'Match_Score_Breakdown_2017',
    description: 'See the 2017 FMS API documentation for a description of each value.',
  },
)

export type MatchScoreBreakdown2017 = Static<typeof MatchScoreBreakdown2017Schema>

export const MatchScoreBreakdown2018AllianceSchema = Type.Object(
  {
    adjustPoints: Type.Optional(Type.Integer()),
    autoOwnershipPoints: Type.Optional(Type.Integer()),
    autoPoints: Type.Optional(Type.Integer()),
    autoQuestRankingPoint: Type.Optional(Type.Boolean()),
    autoRobot1: Type.Optional(Type.String()),
    autoRobot2: Type.Optional(Type.String()),
    autoRobot3: Type.Optional(Type.String()),
    autoRunPoints: Type.Optional(Type.Integer()),
    autoScaleOwnershipSec: Type.Optional(Type.Integer()),
    autoSwitchAtZero: Type.Optional(Type.Boolean()),
    autoSwitchOwnershipSec: Type.Optional(Type.Integer()),
    endgamePoints: Type.Optional(Type.Integer()),
    endgameRobot1: Type.Optional(Type.String()),
    endgameRobot2: Type.Optional(Type.String()),
    endgameRobot3: Type.Optional(Type.String()),
    faceTheBossRankingPoint: Type.Optional(Type.Boolean()),
    foulCount: Type.Optional(Type.Integer()),
    foulPoints: Type.Optional(Type.Integer()),
    rp: Type.Optional(Type.Integer()),
    tba_gameData: Type.Optional(
      Type.String({
        description:
          "Unofficial TBA-computed value of the FMS provided GameData given to the alliance teams at the start of the match. 3 Character String containing `L` and `R` only. The first character represents the near switch, the 2nd the scale, and the 3rd the far, opposing, switch from the alliance's perspective. An `L` in a position indicates the platform on the left will be lit for the alliance while an `R` will indicate the right platform will be lit for the alliance. See also [WPI Screen Steps](https://wpilib.screenstepslive.com/s/currentCS/m/getting_started/l/826278-2018-game-data-details).",
      }),
    ),
    techFoulCount: Type.Optional(Type.Integer()),
    teleopOwnershipPoints: Type.Optional(Type.Integer()),
    teleopPoints: Type.Optional(Type.Integer()),
    teleopScaleBoostSec: Type.Optional(Type.Integer()),
    teleopScaleForceSec: Type.Optional(Type.Integer()),
    teleopScaleOwnershipSec: Type.Optional(Type.Integer()),
    teleopSwitchBoostSec: Type.Optional(Type.Integer()),
    teleopSwitchForceSec: Type.Optional(Type.Integer()),
    teleopSwitchOwnershipSec: Type.Optional(Type.Integer()),
    totalPoints: Type.Optional(Type.Integer()),
    vaultBoostPlayed: Type.Optional(Type.Integer()),
    vaultBoostTotal: Type.Optional(Type.Integer()),
    vaultForcePlayed: Type.Optional(Type.Integer()),
    vaultForceTotal: Type.Optional(Type.Integer()),
    vaultLevitatePlayed: Type.Optional(Type.Integer()),
    vaultLevitateTotal: Type.Optional(Type.Integer()),
    vaultPoints: Type.Optional(Type.Integer()),
  },
  { ref: 'Match_Score_Breakdown_2018_Alliance' },
)

export type MatchScoreBreakdown2018Alliance = Static<typeof MatchScoreBreakdown2018AllianceSchema>

export const MatchScoreBreakdown2018Schema = Type.Object(
  {
    blue: Type.Optional(MatchScoreBreakdown2018AllianceSchema),
    red: Type.Optional(MatchScoreBreakdown2018AllianceSchema),
  },
  {
    ref: 'Match_Score_Breakdown_2018',
    description:
      'See the 2018 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
  },
)

export type MatchScoreBreakdown2018 = Static<typeof MatchScoreBreakdown2018Schema>

export const MatchScoreBreakdown2019AllianceSchema = Type.Object(
  {
    adjustPoints: Type.Optional(Type.Integer()),
    autoPoints: Type.Optional(Type.Integer()),
    bay1: Type.Optional(Type.String()),
    bay2: Type.Optional(Type.String()),
    bay3: Type.Optional(Type.String()),
    bay4: Type.Optional(Type.String()),
    bay5: Type.Optional(Type.String()),
    bay6: Type.Optional(Type.String()),
    bay7: Type.Optional(Type.String()),
    bay8: Type.Optional(Type.String()),
    cargoPoints: Type.Optional(Type.Integer()),
    completeRocketRankingPoint: Type.Optional(Type.Boolean()),
    completedRocketFar: Type.Optional(Type.Boolean()),
    completedRocketNear: Type.Optional(Type.Boolean()),
    endgameRobot1: Type.Optional(Type.String()),
    endgameRobot2: Type.Optional(Type.String()),
    endgameRobot3: Type.Optional(Type.String()),
    foulCount: Type.Optional(Type.Integer()),
    foulPoints: Type.Optional(Type.Integer()),
    habClimbPoints: Type.Optional(Type.Integer()),
    habDockingRankingPoint: Type.Optional(Type.Boolean()),
    habLineRobot1: Type.Optional(Type.String()),
    habLineRobot2: Type.Optional(Type.String()),
    habLineRobot3: Type.Optional(Type.String()),
    hatchPanelPoints: Type.Optional(Type.Integer()),
    lowLeftRocketFar: Type.Optional(Type.String()),
    lowLeftRocketNear: Type.Optional(Type.String()),
    lowRightRocketFar: Type.Optional(Type.String()),
    lowRightRocketNear: Type.Optional(Type.String()),
    midLeftRocketFar: Type.Optional(Type.String()),
    midLeftRocketNear: Type.Optional(Type.String()),
    midRightRocketFar: Type.Optional(Type.String()),
    midRightRocketNear: Type.Optional(Type.String()),
    preMatchBay1: Type.Optional(Type.String()),
    preMatchBay2: Type.Optional(Type.String()),
    preMatchBay3: Type.Optional(Type.String()),
    preMatchBay6: Type.Optional(Type.String()),
    preMatchBay7: Type.Optional(Type.String()),
    preMatchBay8: Type.Optional(Type.String()),
    preMatchLevelRobot1: Type.Optional(Type.String()),
    preMatchLevelRobot2: Type.Optional(Type.String()),
    preMatchLevelRobot3: Type.Optional(Type.String()),
    rp: Type.Optional(Type.Integer()),
    sandStormBonusPoints: Type.Optional(Type.Integer()),
    techFoulCount: Type.Optional(Type.Integer()),
    teleopPoints: Type.Optional(Type.Integer()),
    topLeftRocketFar: Type.Optional(Type.String()),
    topLeftRocketNear: Type.Optional(Type.String()),
    topRightRocketFar: Type.Optional(Type.String()),
    topRightRocketNear: Type.Optional(Type.String()),
    totalPoints: Type.Optional(Type.Integer()),
  },
  { ref: 'Match_Score_Breakdown_2019_Alliance' },
)

export type MatchScoreBreakdown2019Alliance = Static<typeof MatchScoreBreakdown2019AllianceSchema>

export const MatchScoreBreakdown2019Schema = Type.Object(
  {
    blue: Type.Optional(MatchScoreBreakdown2019AllianceSchema),
    red: Type.Optional(MatchScoreBreakdown2019AllianceSchema),
  },
  {
    ref: 'Match_Score_Breakdown_2019',
    description:
      'See the 2019 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
  },
)

export type MatchScoreBreakdown2019 = Static<typeof MatchScoreBreakdown2019Schema>

export const MatchScoreBreakdown2020AllianceSchema = Type.Object(
  {
    adjustPoints: Type.Optional(Type.Integer()),
    autoCellPoints: Type.Optional(Type.Integer()),
    autoCellsBottom: Type.Optional(Type.Integer()),
    autoCellsInner: Type.Optional(Type.Integer()),
    autoCellsOuter: Type.Optional(Type.Integer()),
    autoInitLinePoints: Type.Optional(Type.Integer()),
    autoPoints: Type.Optional(Type.Integer()),
    controlPanelPoints: Type.Optional(Type.Integer()),
    endgamePoints: Type.Optional(Type.Integer()),
    endgameRobot1: Type.Optional(Type.String()),
    endgameRobot2: Type.Optional(Type.String()),
    endgameRobot3: Type.Optional(Type.String()),
    endgameRungIsLevel: Type.Optional(Type.String()),
    foulCount: Type.Optional(Type.Integer()),
    foulPoints: Type.Optional(Type.Integer()),
    initLineRobot1: Type.Optional(Type.String()),
    initLineRobot2: Type.Optional(Type.String()),
    initLineRobot3: Type.Optional(Type.String()),
    rp: Type.Optional(Type.Integer()),
    shieldEnergizedRankingPoint: Type.Optional(Type.Boolean()),
    shieldOperationalRankingPoint: Type.Optional(Type.Boolean()),
    stage1Activated: Type.Optional(Type.Boolean()),
    stage2Activated: Type.Optional(Type.Boolean()),
    stage3Activated: Type.Optional(Type.Boolean()),
    stage3TargetColor: Type.Optional(Type.String()),
    tba_numRobotsHanging: Type.Optional(
      Type.Integer({
        description:
          'Unofficial TBA-computed value that counts the number of robots who were hanging at the end of the match.',
      }),
    ),
    tba_shieldEnergizedRankingPointFromFoul: Type.Optional(
      Type.Boolean({
        description:
          'Unofficial TBA-computed value that indicates whether the shieldEnergizedRankingPoint was earned normally or awarded due to a foul.',
      }),
    ),
    techFoulCount: Type.Optional(Type.Integer()),
    teleopCellPoints: Type.Optional(Type.Integer()),
    teleopCellsBottom: Type.Optional(Type.Integer()),
    teleopCellsInner: Type.Optional(Type.Integer()),
    teleopCellsOuter: Type.Optional(Type.Integer()),
    teleopPoints: Type.Optional(Type.Integer()),
    totalPoints: Type.Optional(Type.Integer()),
  },
  { ref: 'Match_Score_Breakdown_2020_Alliance' },
)

export type MatchScoreBreakdown2020Alliance = Static<typeof MatchScoreBreakdown2020AllianceSchema>

export const MatchScoreBreakdown2020Schema = Type.Object(
  {
    blue: Type.Optional(MatchScoreBreakdown2020AllianceSchema),
    red: Type.Optional(MatchScoreBreakdown2020AllianceSchema),
  },
  {
    ref: 'Match_Score_Breakdown_2020',
    description:
      'See the 2020 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
  },
)

export type MatchScoreBreakdown2020 = Static<typeof MatchScoreBreakdown2020Schema>

export const MatchScoreBreakdown2022AllianceSchema = Type.Object(
  {
    adjustPoints: Type.Optional(Type.Integer()),
    autoCargoLowerBlue: Type.Optional(Type.Integer()),
    autoCargoLowerFar: Type.Optional(Type.Integer()),
    autoCargoLowerNear: Type.Optional(Type.Integer()),
    autoCargoLowerRed: Type.Optional(Type.Integer()),
    autoCargoPoints: Type.Optional(Type.Integer()),
    autoCargoTotal: Type.Optional(Type.Integer()),
    autoCargoUpperBlue: Type.Optional(Type.Integer()),
    autoCargoUpperFar: Type.Optional(Type.Integer()),
    autoCargoUpperNear: Type.Optional(Type.Integer()),
    autoCargoUpperRed: Type.Optional(Type.Integer()),
    autoPoints: Type.Optional(Type.Integer()),
    autoTaxiPoints: Type.Optional(Type.Integer()),
    cargoBonusRankingPoint: Type.Optional(Type.Boolean()),
    endgamePoints: Type.Optional(Type.Integer()),
    endgameRobot1: Type.Optional(
      Type.Union([
        Type.Literal('Traversal'),
        Type.Literal('High'),
        Type.Literal('Mid'),
        Type.Literal('Low'),
        Type.Literal('None'),
      ]),
    ),
    endgameRobot2: Type.Optional(
      Type.Union([
        Type.Literal('Traversal'),
        Type.Literal('High'),
        Type.Literal('Mid'),
        Type.Literal('Low'),
        Type.Literal('None'),
      ]),
    ),
    endgameRobot3: Type.Optional(
      Type.Union([
        Type.Literal('Traversal'),
        Type.Literal('High'),
        Type.Literal('Mid'),
        Type.Literal('Low'),
        Type.Literal('None'),
      ]),
    ),
    foulCount: Type.Optional(Type.Integer()),
    foulPoints: Type.Optional(Type.Integer()),
    hangarBonusRankingPoint: Type.Optional(Type.Boolean()),
    matchCargoTotal: Type.Optional(Type.Integer()),
    quintetAchieved: Type.Optional(Type.Boolean()),
    rp: Type.Optional(Type.Integer()),
    taxiRobot1: Type.Optional(Type.Union([Type.Literal('Yes'), Type.Literal('No')])),
    taxiRobot2: Type.Optional(Type.Union([Type.Literal('Yes'), Type.Literal('No')])),
    taxiRobot3: Type.Optional(Type.Union([Type.Literal('Yes'), Type.Literal('No')])),
    techFoulCount: Type.Optional(Type.Integer()),
    teleopCargoLowerBlue: Type.Optional(Type.Integer()),
    teleopCargoLowerFar: Type.Optional(Type.Integer()),
    teleopCargoLowerNear: Type.Optional(Type.Integer()),
    teleopCargoLowerRed: Type.Optional(Type.Integer()),
    teleopCargoPoints: Type.Optional(Type.Integer()),
    teleopCargoTotal: Type.Optional(Type.Integer()),
    teleopCargoUpperBlue: Type.Optional(Type.Integer()),
    teleopCargoUpperFar: Type.Optional(Type.Integer()),
    teleopCargoUpperNear: Type.Optional(Type.Integer()),
    teleopCargoUpperRed: Type.Optional(Type.Integer()),
    teleopPoints: Type.Optional(Type.Integer()),
    totalPoints: Type.Optional(Type.Integer()),
  },
  { ref: 'Match_Score_Breakdown_2022_Alliance' },
)

export type MatchScoreBreakdown2022Alliance = Static<typeof MatchScoreBreakdown2022AllianceSchema>

export const MatchScoreBreakdown2022Schema = Type.Object(
  {
    blue: Type.Optional(MatchScoreBreakdown2022AllianceSchema),
    red: Type.Optional(MatchScoreBreakdown2022AllianceSchema),
  },
  {
    ref: 'Match_Score_Breakdown_2022',
    description:
      'See the 2022 FMS API documentation for a description of each value. https://frc-api-docs.firstinspires.org',
  },
)

export type MatchScoreBreakdown2022 = Static<typeof MatchScoreBreakdown2022Schema>

export const MatchSimpleSchema = Type.Object(
  {
    actual_time: Type.Optional(
      Type.Integer({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of actual match start time.',
      }),
    ),
    alliances: Type.Optional(
      Type.Object(
        { blue: Type.Optional(MatchAllianceSchema), red: Type.Optional(MatchAllianceSchema) },
        { description: 'A list of alliances, the teams on the alliances, and their score.' },
      ),
    ),
    comp_level: Type.Union(
      [
        Type.Literal('qm'),
        Type.Literal('ef'),
        Type.Literal('qf'),
        Type.Literal('sf'),
        Type.Literal('f'),
      ],
      { description: 'The competition level the match was played at.' },
    ),
    event_key: Type.String({ description: 'Event key of the event the match was played at.' }),
    key: Type.String({
      description:
        'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may append the competition level if more than one match in required per set.',
    }),
    match_number: Type.Integer({
      description: 'The match number of the match in the competition level.',
    }),
    predicted_time: Type.Optional(
      Type.Integer({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the TBA predicted match start time.',
      }),
    ),
    set_number: Type.Integer({
      description:
        'The set number in a series of matches where more than one match is required in the match series.',
    }),
    time: Type.Optional(
      Type.Integer({
        description:
          'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the scheduled match time, as taken from the published schedule.',
      }),
    ),
    winning_alliance: Type.Optional(
      Type.Union([Type.Literal('red'), Type.Literal('blue'), Type.Literal('')], {
        description:
          'The color (red/blue) of the winning alliance. Will contain an empty string in the event of no winner, or a tie.',
      }),
    ),
  },
  { ref: 'Match_Simple' },
)

export type MatchSimple = Static<typeof MatchSimpleSchema>

export const MatchTimeseries2018Schema = Type.Object(
  {
    blue_auto_quest: Type.Optional(
      Type.Integer({
        description: '1 if the blue alliance is credited with the AUTO QUEST, 0 if not.',
      }),
    ),
    blue_boost_count: Type.Optional(
      Type.Integer({
        description: 'Number of POWER CUBES in the BOOST section of the blue alliance VAULT.',
      }),
    ),
    blue_boost_played: Type.Optional(
      Type.Integer({
        description: 'Returns 1 if the blue alliance BOOST was played, or 0 if not played.',
      }),
    ),
    blue_current_powerup: Type.Optional(
      Type.String({
        description: 'Name of the current blue alliance POWER UP being played, or `null`.',
      }),
    ),
    blue_face_the_boss: Type.Optional(
      Type.Integer({
        description: '1 if the blue alliance is credited with FACING THE BOSS, 0 if not.',
      }),
    ),
    blue_force_count: Type.Optional(
      Type.Integer({
        description: 'Number of POWER CUBES in the FORCE section of the blue alliance VAULT.',
      }),
    ),
    blue_force_played: Type.Optional(
      Type.Integer({
        description: 'Returns 1 if the blue alliance FORCE was played, or 0 if not played.',
      }),
    ),
    blue_levitate_count: Type.Optional(
      Type.Integer({
        description: 'Number of POWER CUBES in the LEVITATE section of the blue alliance VAULT.',
      }),
    ),
    blue_levitate_played: Type.Optional(
      Type.Integer({
        description: 'Returns 1 if the blue alliance LEVITATE was played, or 0 if not played.',
      }),
    ),
    blue_powerup_time_remaining: Type.Optional(
      Type.String({
        description:
          'Number of seconds remaining in the blue alliance POWER UP time, or 0 if none is active.',
      }),
    ),
    blue_scale_owned: Type.Optional(
      Type.Integer({ description: '1 if the blue alliance owns the SCALE, 0 if not.' }),
    ),
    blue_score: Type.Optional(
      Type.Integer({ description: 'Current score for the blue alliance.' }),
    ),
    blue_switch_owned: Type.Optional(
      Type.Integer({ description: '1 if the blue alliance owns their SWITCH, 0 if not.' }),
    ),
    event_key: Type.Optional(
      Type.String({
        description:
          'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
      }),
    ),
    match_id: Type.Optional(
      Type.String({
        description:
          'Match ID consisting of the level, match number, and set number, eg `qm45` or `f1m1`.',
      }),
    ),
    mode: Type.Optional(
      Type.String({
        description: 'Current mode of play, can be `pre_match`, `auto`, `telop`, or `post_match`.',
      }),
    ),
    play: Type.Optional(Type.Integer()),
    red_auto_quest: Type.Optional(
      Type.Integer({
        description: '1 if the red alliance is credited with the AUTO QUEST, 0 if not.',
      }),
    ),
    red_boost_count: Type.Optional(
      Type.Integer({
        description: 'Number of POWER CUBES in the BOOST section of the red alliance VAULT.',
      }),
    ),
    red_boost_played: Type.Optional(
      Type.Integer({
        description: 'Returns 1 if the red alliance BOOST was played, or 0 if not played.',
      }),
    ),
    red_current_powerup: Type.Optional(
      Type.String({
        description: 'Name of the current red alliance POWER UP being played, or `null`.',
      }),
    ),
    red_face_the_boss: Type.Optional(
      Type.Integer({
        description: '1 if the red alliance is credited with FACING THE BOSS, 0 if not.',
      }),
    ),
    red_force_count: Type.Optional(
      Type.Integer({
        description: 'Number of POWER CUBES in the FORCE section of the red alliance VAULT.',
      }),
    ),
    red_force_played: Type.Optional(
      Type.Integer({
        description: 'Returns 1 if the red alliance FORCE was played, or 0 if not played.',
      }),
    ),
    red_levitate_count: Type.Optional(
      Type.Integer({
        description: 'Number of POWER CUBES in the LEVITATE section of the red alliance VAULT.',
      }),
    ),
    red_levitate_played: Type.Optional(
      Type.Integer({
        description: 'Returns 1 if the red alliance LEVITATE was played, or 0 if not played.',
      }),
    ),
    red_powerup_time_remaining: Type.Optional(
      Type.String({
        description:
          'Number of seconds remaining in the red alliance POWER UP time, or 0 if none is active.',
      }),
    ),
    red_scale_owned: Type.Optional(
      Type.Integer({ description: '1 if the red alliance owns the SCALE, 0 if not.' }),
    ),
    red_score: Type.Optional(Type.Integer({ description: 'Current score for the red alliance.' })),
    red_switch_owned: Type.Optional(
      Type.Integer({ description: '1 if the red alliance owns their SWITCH, 0 if not.' }),
    ),
    time_remaining: Type.Optional(
      Type.Integer({
        description:
          'Amount of time remaining in the match, only valid during `auto` and `teleop` modes.',
      }),
    ),
  },
  {
    ref: 'Match_Timeseries_2018',
    description:
      'Timeseries data for the 2018 game *FIRST* POWER UP.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This model is currently under active development and may change at any time, including in breaking ways.',
  },
)

export type MatchTimeseries2018 = Static<typeof MatchTimeseries2018Schema>

export const MediaSchema = Type.Object(
  {
    details: Type.Optional(
      Type.Object({}, { description: 'If required, a JSON dict of additional media information.' }),
    ),
    direct_url: Type.Optional(Type.String({ description: 'Direct URL to the media.' })),
    foreign_key: Type.String({
      description: 'The key used to identify this media on the media site.',
    }),
    preferred: Type.Optional(
      Type.Boolean({ description: 'True if the media is of high quality.' }),
    ),
    type: Type.Union(
      [
        Type.Literal('youtube'),
        Type.Literal('cdphotothread'),
        Type.Literal('imgur'),
        Type.Literal('facebook-profile'),
        Type.Literal('youtube-channel'),
        Type.Literal('twitter-profile'),
        Type.Literal('github-profile'),
        Type.Literal('instagram-profile'),
        Type.Literal('periscope-profile'),
        Type.Literal('grabcad'),
        Type.Literal('instagram-image'),
        Type.Literal('external-link'),
        Type.Literal('avatar'),
      ],
      { description: 'String type of the media element.' },
    ),
    view_url: Type.Optional(
      Type.String({
        description: 'The URL that leads to the full web page for the media, if one exists.',
      }),
    ),
  },
  {
    ref: 'Media',
    description:
      'The `Media` object contains a reference for most any media associated with a team or event on TBA.',
  },
)

export type Media = Static<typeof MediaSchema>

export const TeamSchema = Type.Object(
  {
    address: Type.Optional(Type.String({ description: 'Will be NULL, for future development.' })),
    city: Type.Optional(
      Type.String({
        description: 'City of team derived from parsing the address registered with FIRST.',
      }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'Country of team derived from parsing the address registered with FIRST.',
      }),
    ),
    gmaps_place_id: Type.Optional(
      Type.String({ description: 'Will be NULL, for future development.' }),
    ),
    gmaps_url: Type.Optional(Type.String({ description: 'Will be NULL, for future development.' })),
    home_championship: Type.Optional(
      Type.Object(
        {},
        {
          description:
            "Location of the team's home championship each year as a key-value pair. The year (as a string) is the key, and the city is the value.",
        },
      ),
    ),
    key: Type.String({
      description:
        'TBA team key with the format `frcXXXX` with `XXXX` representing the team number.',
    }),
    lat: Type.Optional(Type.Number({ description: 'Will be NULL, for future development.' })),
    lng: Type.Optional(Type.Number({ description: 'Will be NULL, for future development.' })),
    location_name: Type.Optional(
      Type.String({ description: 'Will be NULL, for future development.' }),
    ),
    motto: Type.Optional(
      Type.String({
        description:
          "Team's motto as provided by FIRST. This field is deprecated and will return null - will be removed at end-of-season in 2019.",
      }),
    ),
    name: Type.String({ description: 'Official long name registered with FIRST.' }),
    nickname: Type.Optional(Type.String({ description: 'Team nickname provided by FIRST.' })),
    postal_code: Type.Optional(Type.String({ description: 'Postal code from the team address.' })),
    rookie_year: Type.Optional(
      Type.Integer({ description: 'First year the team officially competed.' }),
    ),
    school_name: Type.Optional(
      Type.String({ description: 'Name of team school or affilited group registered with FIRST.' }),
    ),
    state_prov: Type.Optional(
      Type.String({
        description: 'State of team derived from parsing the address registered with FIRST.',
      }),
    ),
    team_number: Type.Integer({ description: 'Official team number issued by FIRST.' }),
    website: Type.Optional(
      Type.String({ description: 'Official website associated with the team.' }),
    ),
  },
  { ref: 'Team' },
)

export type Team = Static<typeof TeamSchema>

export const TeamEventStatusAllianceBackupSchema = Type.Object(
  {
    in: Type.Optional(Type.String({ description: 'TBA key for the backup team called in.' })),
    out: Type.Optional(
      Type.String({ description: 'TBA key for the team replaced by the backup.' }),
    ),
  },
  { ref: 'Team_Event_Status_alliance_backup', description: 'Backup status, may be null.' },
)

export type TeamEventStatusAllianceBackup = Static<typeof TeamEventStatusAllianceBackupSchema>

export const TeamEventStatusAllianceSchema = Type.Object(
  {
    backup: Type.Optional(TeamEventStatusAllianceBackupSchema),
    name: Type.Optional(Type.String({ description: 'Alliance name, may be null.' })),
    number: Type.Integer({ description: 'Alliance number.' }),
    pick: Type.Integer({
      description:
        'Order the team was picked in the alliance from 0-2, with 0 being alliance captain.',
    }),
  },
  { ref: 'Team_Event_Status_alliance' },
)

export type TeamEventStatusAlliance = Static<typeof TeamEventStatusAllianceSchema>

export const TeamEventStatusPlayoffSchema = Type.Object(
  {
    current_level_record: Type.Optional(WLTRecordSchema),
    level: Type.Optional(
      Type.Union(
        [
          Type.Literal('qm'),
          Type.Literal('ef'),
          Type.Literal('qf'),
          Type.Literal('sf'),
          Type.Literal('f'),
        ],
        { description: 'The highest playoff level the team reached.' },
      ),
    ),
    playoff_average: Type.Optional(
      Type.Integer({
        description:
          'The average match score during playoffs. Year specific. May be null if not relevant for a given year.',
      }),
    ),
    record: Type.Optional(WLTRecordSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('won'), Type.Literal('eliminated'), Type.Literal('playing')], {
        description: 'Current competition status for the playoffs.',
      }),
    ),
  },
  {
    ref: 'Team_Event_Status_playoff',
    description:
      'Playoff status for this team, may be null if the team did not make playoffs, or playoffs have not begun.',
  },
)

export type TeamEventStatusPlayoff = Static<typeof TeamEventStatusPlayoffSchema>

export const TeamEventStatusRankSchema = Type.Object(
  {
    num_teams: Type.Optional(Type.Integer({ description: 'Number of teams ranked.' })),
    ranking: Type.Optional(
      Type.Object({
        dq: Type.Optional(
          Type.Integer({ description: 'Number of matches the team was disqualified for.' }),
        ),
        matches_played: Type.Optional(Type.Integer({ description: 'Number of matches played.' })),
        qual_average: Type.Optional(
          Type.Number({ description: 'For some years, average qualification score. Can be null.' }),
        ),
        rank: Type.Optional(Type.Integer({ description: 'Relative rank of this team.' })),
        record: Type.Optional(WLTRecordSchema),
        sort_orders: Type.Optional(
          Type.Array(Type.Number(), {
            description:
              'Ordered list of values used to determine the rank. See the `sort_order_info` property for the name of each value.',
          }),
        ),
        team_key: Type.Optional(Type.String({ description: 'TBA team key for this rank.' })),
      }),
    ),
    sort_order_info: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(
            Type.String({
              description: 'The descriptive name of the value used to sort the ranking.',
            }),
          ),
          precision: Type.Optional(
            Type.Integer({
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
    status: Type.Optional(Type.String()),
  },
  { ref: 'Team_Event_Status_rank' },
)

export type TeamEventStatusRank = Static<typeof TeamEventStatusRankSchema>

export const TeamEventStatusSchema = Type.Object(
  {
    alliance: Type.Optional(TeamEventStatusAllianceSchema),
    alliance_status_str: Type.Optional(
      Type.String({
        description:
          "An HTML formatted string suitable for display to the user containing the team's alliance pick status.",
      }),
    ),
    last_match_key: Type.Optional(
      Type.String({
        description: 'TBA match key for the last match the team played in at this event, or null.',
      }),
    ),
    next_match_key: Type.Optional(
      Type.String({
        description:
          'TBA match key for the next match the team is scheduled to play in at this event, or null.',
      }),
    ),
    overall_status_str: Type.Optional(
      Type.String({
        description:
          "An HTML formatted string suitable for display to the user containing the team's overall status summary of the event.",
      }),
    ),
    playoff: Type.Optional(TeamEventStatusPlayoffSchema),
    playoff_status_str: Type.Optional(
      Type.String({
        description:
          "An HTML formatter string suitable for display to the user containing the team's playoff status.",
      }),
    ),
    qual: Type.Optional(TeamEventStatusRankSchema),
  },
  { ref: 'Team_Event_Status' },
)

export type TeamEventStatus = Static<typeof TeamEventStatusSchema>

export const TeamRobotSchema = Type.Object(
  {
    key: Type.String({ description: 'Internal TBA identifier for this robot.' }),
    robot_name: Type.String({ description: 'Name of the robot as provided by the team.' }),
    team_key: Type.String({ description: 'TBA team key for this robot.' }),
    year: Type.Integer({ description: 'Year this robot competed in.' }),
  },
  { ref: 'Team_Robot' },
)

export type TeamRobot = Static<typeof TeamRobotSchema>

export const TeamSimpleSchema = Type.Object(
  {
    city: Type.Optional(
      Type.String({
        description: 'City of team derived from parsing the address registered with FIRST.',
      }),
    ),
    country: Type.Optional(
      Type.String({
        description: 'Country of team derived from parsing the address registered with FIRST.',
      }),
    ),
    key: Type.String({
      description:
        'TBA team key with the format `frcXXXX` with `XXXX` representing the team number.',
    }),
    name: Type.String({ description: 'Official long name registered with FIRST.' }),
    nickname: Type.Optional(Type.String({ description: 'Team nickname provided by FIRST.' })),
    state_prov: Type.Optional(
      Type.String({
        description: 'State of team derived from parsing the address registered with FIRST.',
      }),
    ),
    team_number: Type.Integer({ description: 'Official team number issued by FIRST.' }),
  },
  { ref: 'Team_Simple' },
)

export type TeamSimple = Static<typeof TeamSimpleSchema>

export const ZebraTeamSchema = Type.Object(
  {
    team_key: Type.String({
      description: 'The TBA team key for the Zebra MotionWorks data.',
      examples: ['frc7332'],
    }),
    xs: Type.Array(Type.Number({ examples: [[2.73, 2.7, null]] }), {
      description:
        'A list containing doubles and nulls representing a teams X position in feet at the corresponding timestamp. A null value represents no tracking data for a given timestamp.',
    }),
    ys: Type.Array(Type.Number({ examples: [[2.73, 2.7, null]] }), {
      description:
        'A list containing doubles and nulls representing a teams Y position in feet at the corresponding timestamp. A null value represents no tracking data for a given timestamp.',
    }),
  },
  { ref: 'Zebra_team' },
)

export type ZebraTeam = Static<typeof ZebraTeamSchema>

export const ZebraSchema = Type.Object(
  {
    alliances: Type.Object({
      blue: Type.Optional(
        Type.Array(ZebraTeamSchema, { description: 'Zebra data for teams on the blue alliance' }),
      ),
      red: Type.Optional(
        Type.Array(ZebraTeamSchema, {
          description: 'Zebra MotionWorks data for teams on the red alliance',
        }),
      ),
    }),
    key: Type.String({
      description:
        'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may be appended to the competition level if more than one match in required per set.',
    }),
    times: Type.Array(Type.Number({ examples: [[0, 0.1, 0.2]] }), {
      description:
        'A list of relative timestamps for each data point. Each timestamp will correspond to the X and Y value at the same index in a team xs and ys arrays. `times`, all teams `xs` and all teams `ys` are guarenteed to be the same length.',
    }),
  },
  { ref: 'Zebra' },
)

export type Zebra = Static<typeof ZebraSchema>

export const IfNoneMatchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DistrictKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const EventKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MatchKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MediaTagParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PageNumParamsSchema = resolver(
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
export const TeamKeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const YearParamsSchema = resolver(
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
  description:
    'Your TBA v3 API Key can be obtained from your [Account Page](/account) on the TBA website.',
  in: 'header',
  name: 'X-TBA-Auth-Key',
  type: 'apiKey',
}

export const NotModifiedResponse = { description: 'Not Modified - Use Local Cached Value' }
export const UnauthorizedResponse = { description: '' }
