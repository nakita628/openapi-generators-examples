import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const APIStatusAppVersionSchema = z.object({
  latest_app_version: z
    .int()
    .meta({ description: 'Internal use - Latest application version available.' }),
  min_app_version: z
    .int()
    .meta({
      description:
        'Internal use - Minimum application version required to correctly connect and process data.',
    }),
})

export type APIStatusAppVersion = z.infer<typeof APIStatusAppVersionSchema>

export const APIStatusSchema = z.object({
  android: APIStatusAppVersionSchema,
  current_season: z.int().meta({ description: 'Year of the current FRC season.' }),
  down_events: z
    .array(z.string())
    .meta({
      description:
        'An array of strings containing event keys of any active events that are no longer updating.',
    }),
  ios: APIStatusAppVersionSchema,
  is_datafeed_down: z
    .boolean()
    .meta({ description: 'True if the entire FMS API provided by FIRST is down.' }),
  max_season: z.int().meta({ description: 'Maximum FRC season year for valid queries.' }),
})

export type APIStatus = z.infer<typeof APIStatusSchema>

export const AwardRecipientSchema = z
  .object({
    awardee: z
      .string()
      .meta({ description: 'The name of the individual given the award. May be null.' })
      .exactOptional(),
    team_key: z
      .string()
      .meta({ description: 'The TBA team key for the team that was given the award. May be null.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An `Award_Recipient` object represents the team and/or person who received an award at an event.',
  })

export type AwardRecipient = z.infer<typeof AwardRecipientSchema>

export const AwardSchema = z.object({
  award_type: z
    .int()
    .meta({
      description:
        'Type of award given. See https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/award_type.py#L6',
    }),
  event_key: z.string().meta({ description: 'The event_key of the event the award was won at.' }),
  name: z
    .string()
    .meta({
      description: 'The name of the award as provided by FIRST. May vary for the same award type.',
    }),
  recipient_list: z
    .array(AwardRecipientSchema)
    .meta({
      description:
        "A list of recipients of the award at the event. May have either a team_key or an awardee, both, or neither (in the case the award wasn't awarded at the event).",
    }),
  year: z.int().meta({ description: 'The year this award was won.' }),
})

export type Award = z.infer<typeof AwardSchema>

export const DistrictListSchema = z.object({
  abbreviation: z.string().meta({ description: 'The short identifier for the district.' }),
  display_name: z.string().meta({ description: 'The long name for the district.' }),
  key: z.string().meta({ description: 'Key for this district, e.g. `2016ne`.' }),
  year: z.int().meta({ description: 'Year this district participated.' }),
})

export type DistrictList = z.infer<typeof DistrictListSchema>

export const DistrictRankingSchema = z
  .object({
    event_points: z
      .array(
        z.object({
          alliance_points: z.int().meta({ description: 'Points awarded for alliance selection.' }),
          award_points: z.int().meta({ description: 'Points awarded for event awards.' }),
          district_cmp: z
            .boolean()
            .meta({ description: '`true` if this event is a District Championship event.' }),
          elim_points: z
            .int()
            .meta({ description: 'Points awarded for elimination match performance.' }),
          event_key: z.string().meta({ description: 'TBA Event key for this event.' }),
          qual_points: z
            .int()
            .meta({ description: 'Points awarded for qualification match performance.' }),
          total: z.int().meta({ description: 'Total points awarded at this event.' }),
        }),
      )
      .meta({ description: 'List of events that contributed to the point total for the team.' })
      .exactOptional(),
    point_total: z.int().meta({ description: 'Total district points for the team.' }),
    rank: z.int().meta({ description: 'Numerical rank of the team, 1 being top rank.' }),
    rookie_bonus: z
      .int()
      .meta({ description: 'Any points added to a team as a result of the rookie bonus.' })
      .exactOptional(),
    team_key: z.string().meta({ description: 'TBA team key for the team.' }),
  })
  .meta({ description: 'Rank of a team in a district.' })

export type DistrictRanking = z.infer<typeof DistrictRankingSchema>

export const WLTRecordSchema = z
  .object({
    losses: z.int().meta({ description: 'Number of losses.' }),
    ties: z.int().meta({ description: 'Number of ties.' }),
    wins: z.int().meta({ description: 'Number of wins.' }),
  })
  .meta({ description: 'A Win-Loss-Tie record for a team, or an alliance.' })

export type WLTRecord = z.infer<typeof WLTRecordSchema>

export const EliminationAllianceSchema = z.object({
  backup: z
    .object({
      in: z
        .string()
        .meta({ description: 'Team key that was called in as the backup.' })
        .exactOptional(),
      out: z
        .string()
        .meta({ description: 'Team key that was replaced by the backup team.' })
        .exactOptional(),
    })
    .meta({ description: 'Backup team called in, may be null.' })
    .exactOptional(),
  declines: z
    .array(z.string().meta({ description: 'Team key that declined the alliance.' }))
    .meta({ description: 'List of teams that declined the alliance.' })
    .exactOptional(),
  name: z.string().meta({ description: 'Alliance name, may be null.' }).exactOptional(),
  picks: z
    .array(z.string().meta({ description: 'Team key picked for the alliance.' }))
    .meta({ description: 'List of team keys picked for the alliance. First pick is captain.' }),
  status: z
    .object({
      current_level_record: WLTRecordSchema.exactOptional(),
      level: z.string().exactOptional(),
      playoff_average: z.number().exactOptional(),
      record: WLTRecordSchema.exactOptional(),
      status: z.string().exactOptional(),
    })
    .exactOptional(),
})

export type EliminationAlliance = z.infer<typeof EliminationAllianceSchema>

export const WebcastSchema = z.object({
  channel: z
    .string()
    .meta({
      description:
        'Type specific channel information. May be the YouTube stream, or Twitch channel name. In the case of iframe types, contains HTML to embed the stream in an HTML iframe.',
    }),
  date: z
    .string()
    .meta({ description: 'The date for the webcast in `yyyy-mm-dd` format. May be null.' })
    .exactOptional(),
  file: z
    .string()
    .meta({ description: 'File identification as may be required for some types. May be null.' })
    .exactOptional(),
  type: z
    .enum([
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
    ])
    .meta({ description: 'Type of webcast, typically descriptive of the streaming provider.' }),
})

export type Webcast = z.infer<typeof WebcastSchema>

export const EventSchema = z.object({
  address: z
    .string()
    .meta({ description: "Address of the event's venue, if available." })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: 'City, town, village, etc. the event is located in.' })
    .exactOptional(),
  country: z.string().meta({ description: 'Country the event is located in.' }).exactOptional(),
  district: DistrictListSchema.exactOptional(),
  division_keys: z
    .array(z.string())
    .meta({ description: 'An array of event keys for the divisions at this event.' })
    .exactOptional(),
  end_date: z.iso.date().meta({ description: 'Event end date in `yyyy-mm-dd` format.' }),
  event_code: z.string().meta({ description: 'Event short code, as provided by FIRST.' }),
  event_type: z
    .int()
    .meta({
      description:
        'Event Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/event_type.py#L2',
    }),
  event_type_string: z
    .string()
    .meta({ description: 'Event Type, eg Regional, District, or Offseason.' }),
  first_event_code: z
    .string()
    .meta({
      description:
        'Public facing event code used by FIRST (on frc-events.firstinspires.org, for example)',
    })
    .exactOptional(),
  first_event_id: z
    .string()
    .meta({
      description: 'The FIRST internal Event ID, used to link to the event on the FRC webpage.',
    })
    .exactOptional(),
  gmaps_place_id: z
    .string()
    .meta({ description: 'Google Maps Place ID for the event address.' })
    .exactOptional(),
  gmaps_url: z
    .url()
    .meta({ description: 'Link to address location on Google Maps.' })
    .exactOptional(),
  key: z
    .string()
    .meta({
      description:
        'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
    }),
  lat: z.number().meta({ description: 'Latitude for the event address.' }).exactOptional(),
  lng: z.number().meta({ description: 'Longitude for the event address.' }).exactOptional(),
  location_name: z
    .string()
    .meta({
      description:
        'Name of the location at the address for the event, eg. Blue Alliance High School.',
    })
    .exactOptional(),
  name: z
    .string()
    .meta({
      description:
        'Official name of event on record either provided by FIRST or organizers of offseason event.',
    }),
  parent_event_key: z
    .string()
    .meta({
      description:
        "The TBA Event key that represents the event's parent. Used to link back to the event from a division event. It is also the inverse relation of `divison_keys`.",
    })
    .exactOptional(),
  playoff_type: z
    .int()
    .meta({
      description:
        'Playoff Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/playoff_type.py#L4, or null.',
    })
    .exactOptional(),
  playoff_type_string: z
    .string()
    .meta({ description: 'String representation of the `playoff_type`, or null.' })
    .exactOptional(),
  postal_code: z
    .string()
    .meta({ description: 'Postal code from the event address.' })
    .exactOptional(),
  short_name: z
    .string()
    .meta({
      description:
        "Same as `name` but doesn't include event specifiers, such as 'Regional' or 'District'. May be null.",
    })
    .exactOptional(),
  start_date: z.iso.date().meta({ description: 'Event start date in `yyyy-mm-dd` format.' }),
  state_prov: z
    .string()
    .meta({ description: 'State or Province the event is located in.' })
    .exactOptional(),
  timezone: z.string().meta({ description: 'Timezone name.' }).exactOptional(),
  webcasts: z.array(WebcastSchema).exactOptional(),
  website: z.string().meta({ description: "The event's website, if any." }).exactOptional(),
  week: z
    .int()
    .meta({
      description:
        "Week of the event relative to the first official season event, zero-indexed. Only valid for Regionals, Districts, and District Championships. Null otherwise. (Eg. A season with a week 0 'preseason' event does not count, and week 1 events will show 0 here. Seasons with a week 0.5 regional event will show week 0 for those event(s) and week 1 for week 1 events and so on.)",
    })
    .exactOptional(),
  year: z.int().meta({ description: 'Year the event data is for.' }),
})

export type Event = z.infer<typeof EventSchema>

export const EventDistrictPointsSchema = z.object({
  points: z
    .record(
      z.string(),
      z.object({
        alliance_points: z.int().meta({ description: 'Points awarded for alliance selection' }),
        award_points: z.int().meta({ description: 'Points awarded for event awards.' }),
        elim_points: z
          .int()
          .meta({ description: 'Points awarded for elimination match performance.' }),
        qual_points: z
          .int()
          .meta({ description: 'Points awarded for qualification match performance.' }),
        total: z.int().meta({ description: 'Total points awarded at this event.' }),
      }),
    )
    .meta({
      description:
        'Points gained for each team at the event. Stored as a key-value pair with the team key as the key, and an object describing the points as its value.',
    }),
  tiebreakers: z
    .record(
      z.string(),
      z.object({
        highest_qual_scores: z.array(z.int()).exactOptional(),
        qual_wins: z.int().exactOptional(),
      }),
    )
    .meta({
      description:
        'Tiebreaker values for each team at the event. Stored as a key-value pair with the team key as the key, and an object describing the tiebreaker elements as its value.',
    })
    .exactOptional(),
})

export type EventDistrictPoints = z.infer<typeof EventDistrictPointsSchema>

export const EventInsightsSchema = z
  .object({
    playoff: z
      .object({})
      .meta({ description: 'Insights for the playoff round of an event' })
      .exactOptional(),
    qual: z
      .object({})
      .meta({ description: 'Inights for the qualification round of an event' })
      .exactOptional(),
  })
  .meta({
    description:
      'A year-specific event insight object expressed as a JSON string, separated in to `qual` and `playoff` fields. See also Event_Insights_2016, Event_Insights_2017, etc.',
  })

export type EventInsights = z.infer<typeof EventInsightsSchema>

export const EventInsights2016Schema = z
  .object({
    A_ChevalDeFrise: z
      .array(z.float32())
      .meta({
        description:
          'For the Cheval De Frise - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      }),
    A_Portcullis: z
      .array(z.float32())
      .meta({
        description:
          'For the Portcullis - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      }),
    B_Moat: z
      .array(z.float32())
      .meta({
        description:
          'For the Moat - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      }),
    B_Ramparts: z
      .array(z.float32())
      .meta({
        description:
          'For the Ramparts - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      }),
    C_Drawbridge: z
      .array(z.float32())
      .meta({
        description:
          'For the Drawbridge - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      }),
    C_SallyPort: z
      .array(z.float32())
      .meta({
        description:
          'For the Sally Port - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      }),
    D_RockWall: z
      .array(z.float32())
      .meta({
        description:
          'For the Rock Wall - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      }),
    D_RoughTerrain: z
      .array(z.float32())
      .meta({
        description:
          'For the Rough Terrain - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      }),
    LowBar: z
      .array(z.float32())
      .meta({
        description:
          'For the Low Bar - An array with three values, number of times damaged, number of opportunities to damage, and percentage.',
      }),
    average_auto_score: z.float32().meta({ description: 'Average autonomous score.' }),
    average_boulder_score: z.float32().meta({ description: 'Average boulder score.' }),
    average_crossing_score: z.float32().meta({ description: 'Average crossing score.' }),
    average_foul_score: z.float32().meta({ description: 'Average foul score.' }),
    average_high_goals: z.float32().meta({ description: 'Average number of high goals scored.' }),
    average_low_goals: z.float32().meta({ description: 'Average number of low goals scored.' }),
    average_score: z.float32().meta({ description: 'Average total score.' }),
    average_tower_score: z.float32().meta({ description: 'Average tower score.' }),
    average_win_margin: z.float32().meta({ description: 'Average margin of victory.' }),
    average_win_score: z.float32().meta({ description: 'Average winning score.' }),
    breaches: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times breached, number of opportunities to breach, and percentage.',
      }),
    captures: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times captured, number of opportunities to capture, and percentage.',
      }),
    challenges: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times challenged, number of opportunities to challenge, and percentage.',
      }),
    high_score: z
      .array(z.string())
      .meta({
        description:
          'An array with three values, high score, match key from the match with the high score, and the name of the match.',
      }),
    scales: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times scaled, number of opportunities to scale, and percentage.',
      }),
  })
  .meta({ description: 'Insights for FIRST Stronghold qualification and elimination matches.' })

export type EventInsights2016 = z.infer<typeof EventInsights2016Schema>

export const EventInsights2017Schema = z
  .object({
    average_foul_score: z.float32().meta({ description: 'Average foul score.' }),
    average_fuel_points: z.float32().meta({ description: 'Average fuel points scored.' }),
    average_fuel_points_auto: z
      .float32()
      .meta({ description: 'Average fuel points scored during auto.' }),
    average_fuel_points_teleop: z
      .float32()
      .meta({ description: 'Average fuel points scored during teleop.' }),
    average_high_goals: z
      .float32()
      .meta({ description: 'Average points scored in the high goal.' }),
    average_high_goals_auto: z
      .float32()
      .meta({ description: 'Average points scored in the high goal during auto.' }),
    average_high_goals_teleop: z
      .float32()
      .meta({ description: 'Average points scored in the high goal during teleop.' }),
    average_low_goals: z.float32().meta({ description: 'Average points scored in the low goal.' }),
    average_low_goals_auto: z
      .float32()
      .meta({ description: 'Average points scored in the low goal during auto.' }),
    average_low_goals_teleop: z
      .float32()
      .meta({ description: 'Average points scored in the low goal during teleop.' }),
    average_mobility_points_auto: z
      .float32()
      .meta({ description: 'Average mobility points scored during auto.' }),
    average_points_auto: z.float32().meta({ description: 'Average points scored during auto.' }),
    average_points_teleop: z
      .float32()
      .meta({ description: 'Average points scored during teleop.' }),
    average_rotor_points: z.float32().meta({ description: 'Average rotor points scored.' }),
    average_rotor_points_auto: z
      .float32()
      .meta({ description: 'Average rotor points scored during auto.' }),
    average_rotor_points_teleop: z
      .float32()
      .meta({ description: 'Average rotor points scored during teleop.' }),
    average_score: z.float32().meta({ description: 'Average score.' }),
    average_takeoff_points_teleop: z
      .float32()
      .meta({ description: 'Average takeoff points scored during teleop.' }),
    average_win_margin: z.float32().meta({ description: 'Average margin of victory.' }),
    average_win_score: z.float32().meta({ description: 'Average winning score.' }),
    high_kpa: z
      .array(z.string())
      .meta({
        description:
          'An array with three values, kPa scored, match key from the match with the high kPa, and the name of the match',
      }),
    high_score: z
      .array(z.string())
      .meta({
        description:
          'An array with three values, high score, match key from the match with the high score, and the name of the match',
      }),
    kpa_achieved: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times kPa bonus achieved, number of opportunities to bonus, and percentage.',
      }),
    mobility_counts: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times mobility bonus achieved, number of opportunities to bonus, and percentage.',
      }),
    rotor_1_engaged: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times rotor 1 engaged, number of opportunities to engage, and percentage.',
      }),
    rotor_1_engaged_auto: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times rotor 1 engaged in auto, number of opportunities to engage in auto, and percentage.',
      }),
    rotor_2_engaged: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times rotor 2 engaged, number of opportunities to engage, and percentage.',
      }),
    rotor_2_engaged_auto: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times rotor 2 engaged in auto, number of opportunities to engage in auto, and percentage.',
      }),
    rotor_3_engaged: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times rotor 3 engaged, number of opportunities to engage, and percentage.',
      }),
    rotor_4_engaged: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times rotor 4 engaged, number of opportunities to engage, and percentage.',
      }),
    takeoff_counts: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times takeoff was counted, number of opportunities to takeoff, and percentage.',
      }),
    unicorn_matches: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times a unicorn match (Win + kPa & Rotor Bonuses) occured, number of opportunities to have a unicorn match, and percentage.',
      }),
  })
  .meta({ description: 'Insights for FIRST STEAMWORKS qualification and elimination matches.' })

export type EventInsights2017 = z.infer<typeof EventInsights2017Schema>

export const EventInsights2018Schema = z
  .object({
    auto_quest_achieved: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times auto quest was completed, number of opportunities to complete the auto quest, and percentage.',
      }),
    average_boost_played: z
      .float32()
      .meta({ description: 'Average number of boost power up scored (out of 3).' }),
    average_endgame_points: z.float32().meta({ description: 'Average endgame points.' }),
    average_force_played: z
      .float32()
      .meta({ description: 'Average number of force power up scored (out of 3).' }),
    average_foul_score: z.float32().meta({ description: 'Average foul score.' }),
    average_points_auto: z.float32().meta({ description: 'Average points scored during auto.' }),
    average_points_teleop: z
      .float32()
      .meta({ description: 'Average points scored during teleop.' }),
    average_run_points_auto: z
      .float32()
      .meta({ description: 'Average mobility points scored during auto.' }),
    average_scale_ownership_points: z
      .float32()
      .meta({ description: 'Average scale ownership points scored.' }),
    average_scale_ownership_points_auto: z
      .float32()
      .meta({ description: 'Average scale ownership points scored during auto.' }),
    average_scale_ownership_points_teleop: z
      .float32()
      .meta({ description: 'Average scale ownership points scored during teleop.' }),
    average_score: z.float32().meta({ description: 'Average score.' }),
    average_switch_ownership_points: z
      .float32()
      .meta({ description: 'Average switch ownership points scored.' }),
    average_switch_ownership_points_auto: z
      .float32()
      .meta({ description: 'Average switch ownership points scored during auto.' }),
    average_switch_ownership_points_teleop: z
      .float32()
      .meta({ description: 'Average switch ownership points scored during teleop.' }),
    average_vault_points: z.float32().meta({ description: 'Average value points scored.' }),
    average_win_margin: z.float32().meta({ description: 'Average margin of victory.' }),
    average_win_score: z.float32().meta({ description: 'Average winning score.' }),
    boost_played_counts: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times a boost power up was played, number of opportunities to play a boost power up, and percentage.',
      }),
    climb_counts: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times a climb occurred, number of opportunities to climb, and percentage.',
      }),
    face_the_boss_achieved: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times an alliance faced the boss, number of opportunities to face the boss, and percentage.',
      }),
    force_played_counts: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times a force power up was played, number of opportunities to play a force power up, and percentage.',
      }),
    high_score: z
      .array(z.string())
      .meta({
        description:
          'An array with three values, high score, match key from the match with the high score, and the name of the match',
      }),
    levitate_played_counts: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times a levitate power up was played, number of opportunities to play a levitate power up, and percentage.',
      }),
    run_counts_auto: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times a team scored mobility points in auto, number of opportunities to score mobility points in auto, and percentage.',
      }),
    scale_neutral_percentage: z
      .float32()
      .meta({ description: 'Average scale neutral percentage.' }),
    scale_neutral_percentage_auto: z
      .float32()
      .meta({ description: 'Average scale neutral percentage during auto.' }),
    scale_neutral_percentage_teleop: z
      .float32()
      .meta({ description: 'Average scale neutral percentage during teleop.' }),
    switch_owned_counts_auto: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times a switch was owned during auto, number of opportunities to own a switch during auto, and percentage.',
      }),
    unicorn_matches: z
      .array(z.float32())
      .meta({
        description:
          'An array with three values, number of times a unicorn match (Win + Auto Quest + Face the Boss) occurred, number of opportunities to have a unicorn match, and percentage.',
      }),
    winning_opp_switch_denial_percentage_teleop: z
      .float32()
      .meta({
        description:
          'Average opposing switch denail percentage for the winning alliance during teleop.',
      }),
    winning_own_switch_ownership_percentage: z
      .float32()
      .meta({ description: 'Average own switch ownership percentage for the winning alliance.' }),
    winning_own_switch_ownership_percentage_auto: z
      .float32()
      .meta({
        description:
          'Average own switch ownership percentage for the winning alliance during auto.',
      }),
    winning_own_switch_ownership_percentage_teleop: z
      .float32()
      .meta({
        description:
          'Average own switch ownership percentage for the winning alliance during teleop.',
      }),
    winning_scale_ownership_percentage: z
      .float32()
      .meta({ description: 'Average scale ownership percentage for the winning alliance.' }),
    winning_scale_ownership_percentage_auto: z
      .float32()
      .meta({
        description: 'Average scale ownership percentage for the winning alliance during auto.',
      }),
    winning_scale_ownership_percentage_teleop: z
      .float32()
      .meta({
        description: 'Average scale ownership percentage for the winning alliance during teleop.',
      }),
  })
  .meta({ description: 'Insights for FIRST Power Up qualification and elimination matches.' })

export type EventInsights2018 = z.infer<typeof EventInsights2018Schema>

export const EventOPRsSchema = z
  .object({
    ccwms: z
      .record(z.string(), z.float32().meta({ description: 'CCWM for team.' }))
      .meta({
        description: 'A key-value pair with team key (eg `frc254`) as key and CCWM as value.',
      })
      .exactOptional(),
    dprs: z
      .record(z.string(), z.float32().meta({ description: 'DPR for team.' }))
      .meta({
        description: 'A key-value pair with team key (eg `frc254`) as key and DPR as value.',
      })
      .exactOptional(),
    oprs: z
      .record(z.string(), z.float32().meta({ description: 'OPR for team.' }))
      .meta({
        description: 'A key-value pair with team key (eg `frc254`) as key and OPR as value.',
      })
      .exactOptional(),
  })
  .meta({ description: 'OPR, DPR, and CCWM for teams at the event.' })

export type EventOPRs = z.infer<typeof EventOPRsSchema>

export const EventPredictionsSchema = z
  .object({})
  .meta({
    description:
      'JSON Object containing prediction information for the event. Contains year-specific information and is subject to change.',
  })

export type EventPredictions = z.infer<typeof EventPredictionsSchema>

export const EventRankingSchema = z.object({
  extra_stats_info: z
    .array(
      z.object({
        name: z
          .string()
          .meta({ description: 'Name of the field used in the `extra_stats` array.' }),
        precision: z
          .number()
          .meta({
            description:
              'Integer expressing the number of digits of precision in the number provided in `sort_orders`.',
          }),
      }),
    )
    .meta({
      description:
        'List of special TBA-generated values provided in the `extra_stats` array for each item.',
    })
    .exactOptional(),
  rankings: z
    .array(
      z.object({
        dq: z.int().meta({ description: 'Number of times disqualified.' }),
        extra_stats: z
          .array(z.number())
          .meta({
            description: "Additional special data on the team's performance calculated by TBA.",
          })
          .exactOptional(),
        matches_played: z.int().meta({ description: 'Number of matches played by this team.' }),
        qual_average: z
          .int()
          .meta({
            description:
              'The average match score during qualifications. Year specific. May be null if not relevant for a given year.',
          })
          .exactOptional(),
        rank: z.int().meta({ description: "The team's rank at the event as provided by FIRST." }),
        record: WLTRecordSchema,
        sort_orders: z
          .array(z.number())
          .meta({
            description:
              'Additional year-specific information, may be null. See parent `sort_order_info` for details.',
          })
          .exactOptional(),
        team_key: z.string().meta({ description: 'The team with this rank.' }),
      }),
    )
    .meta({ description: 'List of rankings at the event.' }),
  sort_order_info: z
    .array(
      z.object({
        name: z.string().meta({ description: 'Name of the field used in the `sort_order` array.' }),
        precision: z
          .int()
          .meta({
            description:
              'Integer expressing the number of digits of precision in the number provided in `sort_orders`.',
          }),
      }),
    )
    .meta({
      description:
        'List of year-specific values provided in the `sort_orders` array for each team.',
    }),
})

export type EventRanking = z.infer<typeof EventRankingSchema>

export const EventSimpleSchema = z.object({
  city: z
    .string()
    .meta({ description: 'City, town, village, etc. the event is located in.' })
    .exactOptional(),
  country: z.string().meta({ description: 'Country the event is located in.' }).exactOptional(),
  district: DistrictListSchema.exactOptional(),
  end_date: z.iso.date().meta({ description: 'Event end date in `yyyy-mm-dd` format.' }),
  event_code: z.string().meta({ description: 'Event short code, as provided by FIRST.' }),
  event_type: z
    .int()
    .meta({
      description:
        'Event Type, as defined here: https://github.com/the-blue-alliance/the-blue-alliance/blob/master/consts/event_type.py#L2',
    }),
  key: z
    .string()
    .meta({
      description:
        'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
    }),
  name: z
    .string()
    .meta({
      description:
        'Official name of event on record either provided by FIRST or organizers of offseason event.',
    }),
  start_date: z.iso.date().meta({ description: 'Event start date in `yyyy-mm-dd` format.' }),
  state_prov: z
    .string()
    .meta({ description: 'State or Province the event is located in.' })
    .exactOptional(),
  year: z.int().meta({ description: 'Year the event data is for.' }),
})

export type EventSimple = z.infer<typeof EventSimpleSchema>

export const MatchAllianceSchema = z.object({
  dq_team_keys: z
    .array(z.string().meta({ description: 'Team key of a disqualified team.' }))
    .meta({ description: 'TBA team keys (eg `frc254`) of any disqualified teams.' })
    .exactOptional(),
  score: z
    .int()
    .meta({ description: 'Score for this alliance. Will be null or -1 for an unplayed match.' }),
  surrogate_team_keys: z
    .array(z.string().meta({ description: 'Team key of a surrogate team.' }))
    .meta({ description: 'TBA team keys (eg `frc254`) of any teams playing as a surrogate.' })
    .exactOptional(),
  team_keys: z.array(
    z.string().meta({ description: 'TBA Team keys (eg `frc254`) for teams on this alliance.' }),
  ),
})

export type MatchAlliance = z.infer<typeof MatchAllianceSchema>

export const MatchSchema = z.object({
  actual_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of actual match start time.',
    })
    .exactOptional(),
  alliances: z
    .object({ blue: MatchAllianceSchema.exactOptional(), red: MatchAllianceSchema.exactOptional() })
    .meta({ description: 'A list of alliances, the teams on the alliances, and their score.' })
    .exactOptional(),
  comp_level: z
    .enum(['qm', 'ef', 'qf', 'sf', 'f'])
    .meta({ description: 'The competition level the match was played at.' }),
  event_key: z.string().meta({ description: 'Event key of the event the match was played at.' }),
  key: z
    .string()
    .meta({
      description:
        'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may be appended to the competition level if more than one match in required per set.',
    }),
  match_number: z
    .int()
    .meta({ description: 'The match number of the match in the competition level.' }),
  post_result_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) when the match result was posted.',
    })
    .exactOptional(),
  predicted_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the TBA predicted match start time.',
    })
    .exactOptional(),
  score_breakdown: z
    .object({})
    .meta({
      description:
        'Score breakdown for auto, teleop, etc. points. Varies from year to year. May be null.',
    })
    .exactOptional(),
  set_number: z
    .int()
    .meta({
      description:
        'The set number in a series of matches where more than one match is required in the match series.',
    }),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the scheduled match time, as taken from the published schedule.',
    })
    .exactOptional(),
  videos: z
    .array(
      z.object({
        key: z.string().meta({ description: 'Unique key representing this video' }).exactOptional(),
        type: z.string().meta({ description: "Can be one of 'youtube' or 'tba'" }).exactOptional(),
      }),
    )
    .meta({ description: 'Array of video objects associated with this match.' })
    .exactOptional(),
  winning_alliance: z
    .enum(['red', 'blue', ''])
    .meta({
      description:
        'The color (red/blue) of the winning alliance. Will contain an empty string in the event of no winner, or a tie.',
    })
    .exactOptional(),
})

export type Match = z.infer<typeof MatchSchema>

export const MatchScoreBreakdown2015AllianceSchema = z.object({
  adjust_points: z.int().exactOptional(),
  auto_points: z.int().exactOptional(),
  container_count_level1: z.int().exactOptional(),
  container_count_level2: z.int().exactOptional(),
  container_count_level3: z.int().exactOptional(),
  container_count_level4: z.int().exactOptional(),
  container_count_level5: z.int().exactOptional(),
  container_count_level6: z.int().exactOptional(),
  container_points: z.int().exactOptional(),
  container_set: z.boolean().exactOptional(),
  foul_count: z.int().exactOptional(),
  foul_points: z.int().exactOptional(),
  litter_count_container: z.int().exactOptional(),
  litter_count_landfill: z.int().exactOptional(),
  litter_count_unprocessed: z.int().exactOptional(),
  litter_points: z.int().exactOptional(),
  robot_set: z.boolean().exactOptional(),
  teleop_points: z.int().exactOptional(),
  total_points: z.int().exactOptional(),
  tote_count_far: z.int().exactOptional(),
  tote_count_near: z.int().exactOptional(),
  tote_points: z.int().exactOptional(),
  tote_set: z.boolean().exactOptional(),
  tote_stack: z.boolean().exactOptional(),
})

export type MatchScoreBreakdown2015Alliance = z.infer<typeof MatchScoreBreakdown2015AllianceSchema>

export const MatchScoreBreakdown2015Schema = z
  .object({
    blue: MatchScoreBreakdown2015AllianceSchema.exactOptional(),
    coopertition: z.enum(['None', 'Unknown', 'Stack']).exactOptional(),
    coopertition_points: z.int().exactOptional(),
    red: MatchScoreBreakdown2015AllianceSchema.exactOptional(),
  })
  .meta({ description: 'See the 2015 FMS API documentation for a description of each value' })

export type MatchScoreBreakdown2015 = z.infer<typeof MatchScoreBreakdown2015Schema>

export const MatchScoreBreakdown2016AllianceSchema = z.object({
  adjustPoints: z.int().exactOptional(),
  autoBoulderPoints: z.int().exactOptional(),
  autoBouldersHigh: z.int().exactOptional(),
  autoBouldersLow: z.int().exactOptional(),
  autoCrossingPoints: z.int().exactOptional(),
  autoPoints: z.int().exactOptional(),
  autoReachPoints: z.int().exactOptional(),
  breachPoints: z.int().exactOptional(),
  capturePoints: z.int().exactOptional(),
  foulCount: z.int().exactOptional(),
  foulPoints: z.int().exactOptional(),
  position1crossings: z.int().exactOptional(),
  position2: z.string().exactOptional(),
  position2crossings: z.int().exactOptional(),
  position3: z.string().exactOptional(),
  position3crossings: z.int().exactOptional(),
  position4: z.string().exactOptional(),
  position4crossings: z.int().exactOptional(),
  position5: z.string().exactOptional(),
  position5crossings: z.int().exactOptional(),
  robot1Auto: z.enum(['Crossed', 'Reached', 'None']).exactOptional(),
  robot2Auto: z.enum(['Crossed', 'Reached', 'None']).exactOptional(),
  robot3Auto: z.enum(['Crossed', 'Reached', 'None']).exactOptional(),
  techFoulCount: z.int().exactOptional(),
  teleopBoulderPoints: z.int().exactOptional(),
  teleopBouldersHigh: z.int().exactOptional(),
  teleopBouldersLow: z.int().exactOptional(),
  teleopChallengePoints: z.int().exactOptional(),
  teleopCrossingPoints: z.int().exactOptional(),
  teleopDefensesBreached: z.boolean().exactOptional(),
  teleopPoints: z.int().exactOptional(),
  teleopScalePoints: z.int().exactOptional(),
  teleopTowerCaptured: z.int().exactOptional(),
  totalPoints: z.int().exactOptional(),
  towerEndStrength: z.int().exactOptional(),
  towerFaceA: z.string().exactOptional(),
  towerFaceB: z.string().exactOptional(),
  towerFaceC: z.string().exactOptional(),
})

export type MatchScoreBreakdown2016Alliance = z.infer<typeof MatchScoreBreakdown2016AllianceSchema>

export const MatchScoreBreakdown2016Schema = z
  .object({
    blue: MatchScoreBreakdown2016AllianceSchema.exactOptional(),
    red: MatchScoreBreakdown2016AllianceSchema.exactOptional(),
  })
  .meta({ description: 'See the 2016 FMS API documentation for a description of each value.' })

export type MatchScoreBreakdown2016 = z.infer<typeof MatchScoreBreakdown2016Schema>

export const MatchScoreBreakdown2017AllianceSchema = z.object({
  adjustPoints: z.int().exactOptional(),
  autoFuelHigh: z.int().exactOptional(),
  autoFuelLow: z.int().exactOptional(),
  autoFuelPoints: z.int().exactOptional(),
  autoMobilityPoints: z.int().exactOptional(),
  autoPoints: z.int().exactOptional(),
  autoRotorPoints: z.int().exactOptional(),
  foulCount: z.int().exactOptional(),
  foulPoints: z.int().exactOptional(),
  kPaBonusPoints: z.int().exactOptional(),
  kPaRankingPointAchieved: z.boolean().exactOptional(),
  robot1Auto: z.enum(['Unknown', 'Mobility', 'None']).exactOptional(),
  robot2Auto: z.enum(['Unknown', 'Mobility', 'None']).exactOptional(),
  robot3Auto: z.enum(['Unknown', 'Mobility', 'None']).exactOptional(),
  rotor1Auto: z.boolean().exactOptional(),
  rotor1Engaged: z.boolean().exactOptional(),
  rotor2Auto: z.boolean().exactOptional(),
  rotor2Engaged: z.boolean().exactOptional(),
  rotor3Engaged: z.boolean().exactOptional(),
  rotor4Engaged: z.boolean().exactOptional(),
  rotorBonusPoints: z.int().exactOptional(),
  rotorRankingPointAchieved: z.boolean().exactOptional(),
  techFoulCount: z.int().exactOptional(),
  teleopFuelHigh: z.int().exactOptional(),
  teleopFuelLow: z.int().exactOptional(),
  teleopFuelPoints: z.int().exactOptional(),
  teleopPoints: z.int().exactOptional(),
  teleopRotorPoints: z.int().exactOptional(),
  teleopTakeoffPoints: z.int().exactOptional(),
  totalPoints: z.int().exactOptional(),
  touchpadFar: z.string().exactOptional(),
  touchpadMiddle: z.string().exactOptional(),
  touchpadNear: z.string().exactOptional(),
})

export type MatchScoreBreakdown2017Alliance = z.infer<typeof MatchScoreBreakdown2017AllianceSchema>

export const MatchScoreBreakdown2017Schema = z
  .object({
    blue: MatchScoreBreakdown2017AllianceSchema.exactOptional(),
    red: MatchScoreBreakdown2017AllianceSchema.exactOptional(),
  })
  .meta({ description: 'See the 2017 FMS API documentation for a description of each value.' })

export type MatchScoreBreakdown2017 = z.infer<typeof MatchScoreBreakdown2017Schema>

export const MatchScoreBreakdown2018AllianceSchema = z.object({
  adjustPoints: z.int().exactOptional(),
  autoOwnershipPoints: z.int().exactOptional(),
  autoPoints: z.int().exactOptional(),
  autoQuestRankingPoint: z.boolean().exactOptional(),
  autoRobot1: z.string().exactOptional(),
  autoRobot2: z.string().exactOptional(),
  autoRobot3: z.string().exactOptional(),
  autoRunPoints: z.int().exactOptional(),
  autoScaleOwnershipSec: z.int().exactOptional(),
  autoSwitchAtZero: z.boolean().exactOptional(),
  autoSwitchOwnershipSec: z.int().exactOptional(),
  endgamePoints: z.int().exactOptional(),
  endgameRobot1: z.string().exactOptional(),
  endgameRobot2: z.string().exactOptional(),
  endgameRobot3: z.string().exactOptional(),
  faceTheBossRankingPoint: z.boolean().exactOptional(),
  foulCount: z.int().exactOptional(),
  foulPoints: z.int().exactOptional(),
  rp: z.int().exactOptional(),
  tba_gameData: z
    .string()
    .meta({
      description:
        "Unofficial TBA-computed value of the FMS provided GameData given to the alliance teams at the start of the match. 3 Character String containing `L` and `R` only. The first character represents the near switch, the 2nd the scale, and the 3rd the far, opposing, switch from the alliance's perspective. An `L` in a position indicates the platform on the left will be lit for the alliance while an `R` will indicate the right platform will be lit for the alliance. See also [WPI Screen Steps](https://wpilib.screenstepslive.com/s/currentCS/m/getting_started/l/826278-2018-game-data-details).",
    })
    .exactOptional(),
  techFoulCount: z.int().exactOptional(),
  teleopOwnershipPoints: z.int().exactOptional(),
  teleopPoints: z.int().exactOptional(),
  teleopScaleBoostSec: z.int().exactOptional(),
  teleopScaleForceSec: z.int().exactOptional(),
  teleopScaleOwnershipSec: z.int().exactOptional(),
  teleopSwitchBoostSec: z.int().exactOptional(),
  teleopSwitchForceSec: z.int().exactOptional(),
  teleopSwitchOwnershipSec: z.int().exactOptional(),
  totalPoints: z.int().exactOptional(),
  vaultBoostPlayed: z.int().exactOptional(),
  vaultBoostTotal: z.int().exactOptional(),
  vaultForcePlayed: z.int().exactOptional(),
  vaultForceTotal: z.int().exactOptional(),
  vaultLevitatePlayed: z.int().exactOptional(),
  vaultLevitateTotal: z.int().exactOptional(),
  vaultPoints: z.int().exactOptional(),
})

export type MatchScoreBreakdown2018Alliance = z.infer<typeof MatchScoreBreakdown2018AllianceSchema>

export const MatchScoreBreakdown2018Schema = z
  .object({
    blue: MatchScoreBreakdown2018AllianceSchema.exactOptional(),
    red: MatchScoreBreakdown2018AllianceSchema.exactOptional(),
  })
  .meta({
    description:
      'See the 2018 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
  })

export type MatchScoreBreakdown2018 = z.infer<typeof MatchScoreBreakdown2018Schema>

export const MatchScoreBreakdown2019AllianceSchema = z.object({
  adjustPoints: z.int().exactOptional(),
  autoPoints: z.int().exactOptional(),
  bay1: z.string().exactOptional(),
  bay2: z.string().exactOptional(),
  bay3: z.string().exactOptional(),
  bay4: z.string().exactOptional(),
  bay5: z.string().exactOptional(),
  bay6: z.string().exactOptional(),
  bay7: z.string().exactOptional(),
  bay8: z.string().exactOptional(),
  cargoPoints: z.int().exactOptional(),
  completeRocketRankingPoint: z.boolean().exactOptional(),
  completedRocketFar: z.boolean().exactOptional(),
  completedRocketNear: z.boolean().exactOptional(),
  endgameRobot1: z.string().exactOptional(),
  endgameRobot2: z.string().exactOptional(),
  endgameRobot3: z.string().exactOptional(),
  foulCount: z.int().exactOptional(),
  foulPoints: z.int().exactOptional(),
  habClimbPoints: z.int().exactOptional(),
  habDockingRankingPoint: z.boolean().exactOptional(),
  habLineRobot1: z.string().exactOptional(),
  habLineRobot2: z.string().exactOptional(),
  habLineRobot3: z.string().exactOptional(),
  hatchPanelPoints: z.int().exactOptional(),
  lowLeftRocketFar: z.string().exactOptional(),
  lowLeftRocketNear: z.string().exactOptional(),
  lowRightRocketFar: z.string().exactOptional(),
  lowRightRocketNear: z.string().exactOptional(),
  midLeftRocketFar: z.string().exactOptional(),
  midLeftRocketNear: z.string().exactOptional(),
  midRightRocketFar: z.string().exactOptional(),
  midRightRocketNear: z.string().exactOptional(),
  preMatchBay1: z.string().exactOptional(),
  preMatchBay2: z.string().exactOptional(),
  preMatchBay3: z.string().exactOptional(),
  preMatchBay6: z.string().exactOptional(),
  preMatchBay7: z.string().exactOptional(),
  preMatchBay8: z.string().exactOptional(),
  preMatchLevelRobot1: z.string().exactOptional(),
  preMatchLevelRobot2: z.string().exactOptional(),
  preMatchLevelRobot3: z.string().exactOptional(),
  rp: z.int().exactOptional(),
  sandStormBonusPoints: z.int().exactOptional(),
  techFoulCount: z.int().exactOptional(),
  teleopPoints: z.int().exactOptional(),
  topLeftRocketFar: z.string().exactOptional(),
  topLeftRocketNear: z.string().exactOptional(),
  topRightRocketFar: z.string().exactOptional(),
  topRightRocketNear: z.string().exactOptional(),
  totalPoints: z.int().exactOptional(),
})

export type MatchScoreBreakdown2019Alliance = z.infer<typeof MatchScoreBreakdown2019AllianceSchema>

export const MatchScoreBreakdown2019Schema = z
  .object({
    blue: MatchScoreBreakdown2019AllianceSchema.exactOptional(),
    red: MatchScoreBreakdown2019AllianceSchema.exactOptional(),
  })
  .meta({
    description:
      'See the 2019 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
  })

export type MatchScoreBreakdown2019 = z.infer<typeof MatchScoreBreakdown2019Schema>

export const MatchScoreBreakdown2020AllianceSchema = z.object({
  adjustPoints: z.int().exactOptional(),
  autoCellPoints: z.int().exactOptional(),
  autoCellsBottom: z.int().exactOptional(),
  autoCellsInner: z.int().exactOptional(),
  autoCellsOuter: z.int().exactOptional(),
  autoInitLinePoints: z.int().exactOptional(),
  autoPoints: z.int().exactOptional(),
  controlPanelPoints: z.int().exactOptional(),
  endgamePoints: z.int().exactOptional(),
  endgameRobot1: z.string().exactOptional(),
  endgameRobot2: z.string().exactOptional(),
  endgameRobot3: z.string().exactOptional(),
  endgameRungIsLevel: z.string().exactOptional(),
  foulCount: z.int().exactOptional(),
  foulPoints: z.int().exactOptional(),
  initLineRobot1: z.string().exactOptional(),
  initLineRobot2: z.string().exactOptional(),
  initLineRobot3: z.string().exactOptional(),
  rp: z.int().exactOptional(),
  shieldEnergizedRankingPoint: z.boolean().exactOptional(),
  shieldOperationalRankingPoint: z.boolean().exactOptional(),
  stage1Activated: z.boolean().exactOptional(),
  stage2Activated: z.boolean().exactOptional(),
  stage3Activated: z.boolean().exactOptional(),
  stage3TargetColor: z.string().exactOptional(),
  tba_numRobotsHanging: z
    .int()
    .meta({
      description:
        'Unofficial TBA-computed value that counts the number of robots who were hanging at the end of the match.',
    })
    .exactOptional(),
  tba_shieldEnergizedRankingPointFromFoul: z
    .boolean()
    .meta({
      description:
        'Unofficial TBA-computed value that indicates whether the shieldEnergizedRankingPoint was earned normally or awarded due to a foul.',
    })
    .exactOptional(),
  techFoulCount: z.int().exactOptional(),
  teleopCellPoints: z.int().exactOptional(),
  teleopCellsBottom: z.int().exactOptional(),
  teleopCellsInner: z.int().exactOptional(),
  teleopCellsOuter: z.int().exactOptional(),
  teleopPoints: z.int().exactOptional(),
  totalPoints: z.int().exactOptional(),
})

export type MatchScoreBreakdown2020Alliance = z.infer<typeof MatchScoreBreakdown2020AllianceSchema>

export const MatchScoreBreakdown2020Schema = z
  .object({
    blue: MatchScoreBreakdown2020AllianceSchema.exactOptional(),
    red: MatchScoreBreakdown2020AllianceSchema.exactOptional(),
  })
  .meta({
    description:
      'See the 2020 FMS API documentation for a description of each value. https://frcevents2.docs.apiary.io/#/reference/match-results/score-details',
  })

export type MatchScoreBreakdown2020 = z.infer<typeof MatchScoreBreakdown2020Schema>

export const MatchScoreBreakdown2022AllianceSchema = z.object({
  adjustPoints: z.int().exactOptional(),
  autoCargoLowerBlue: z.int().exactOptional(),
  autoCargoLowerFar: z.int().exactOptional(),
  autoCargoLowerNear: z.int().exactOptional(),
  autoCargoLowerRed: z.int().exactOptional(),
  autoCargoPoints: z.int().exactOptional(),
  autoCargoTotal: z.int().exactOptional(),
  autoCargoUpperBlue: z.int().exactOptional(),
  autoCargoUpperFar: z.int().exactOptional(),
  autoCargoUpperNear: z.int().exactOptional(),
  autoCargoUpperRed: z.int().exactOptional(),
  autoPoints: z.int().exactOptional(),
  autoTaxiPoints: z.int().exactOptional(),
  cargoBonusRankingPoint: z.boolean().exactOptional(),
  endgamePoints: z.int().exactOptional(),
  endgameRobot1: z.enum(['Traversal', 'High', 'Mid', 'Low', 'None']).exactOptional(),
  endgameRobot2: z.enum(['Traversal', 'High', 'Mid', 'Low', 'None']).exactOptional(),
  endgameRobot3: z.enum(['Traversal', 'High', 'Mid', 'Low', 'None']).exactOptional(),
  foulCount: z.int().exactOptional(),
  foulPoints: z.int().exactOptional(),
  hangarBonusRankingPoint: z.boolean().exactOptional(),
  matchCargoTotal: z.int().exactOptional(),
  quintetAchieved: z.boolean().exactOptional(),
  rp: z.int().exactOptional(),
  taxiRobot1: z.enum(['Yes', 'No']).exactOptional(),
  taxiRobot2: z.enum(['Yes', 'No']).exactOptional(),
  taxiRobot3: z.enum(['Yes', 'No']).exactOptional(),
  techFoulCount: z.int().exactOptional(),
  teleopCargoLowerBlue: z.int().exactOptional(),
  teleopCargoLowerFar: z.int().exactOptional(),
  teleopCargoLowerNear: z.int().exactOptional(),
  teleopCargoLowerRed: z.int().exactOptional(),
  teleopCargoPoints: z.int().exactOptional(),
  teleopCargoTotal: z.int().exactOptional(),
  teleopCargoUpperBlue: z.int().exactOptional(),
  teleopCargoUpperFar: z.int().exactOptional(),
  teleopCargoUpperNear: z.int().exactOptional(),
  teleopCargoUpperRed: z.int().exactOptional(),
  teleopPoints: z.int().exactOptional(),
  totalPoints: z.int().exactOptional(),
})

export type MatchScoreBreakdown2022Alliance = z.infer<typeof MatchScoreBreakdown2022AllianceSchema>

export const MatchScoreBreakdown2022Schema = z
  .object({
    blue: MatchScoreBreakdown2022AllianceSchema.exactOptional(),
    red: MatchScoreBreakdown2022AllianceSchema.exactOptional(),
  })
  .meta({
    description:
      'See the 2022 FMS API documentation for a description of each value. https://frc-api-docs.firstinspires.org',
  })

export type MatchScoreBreakdown2022 = z.infer<typeof MatchScoreBreakdown2022Schema>

export const MatchSimpleSchema = z.object({
  actual_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description: 'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of actual match start time.',
    })
    .exactOptional(),
  alliances: z
    .object({ blue: MatchAllianceSchema.exactOptional(), red: MatchAllianceSchema.exactOptional() })
    .meta({ description: 'A list of alliances, the teams on the alliances, and their score.' })
    .exactOptional(),
  comp_level: z
    .enum(['qm', 'ef', 'qf', 'sf', 'f'])
    .meta({ description: 'The competition level the match was played at.' }),
  event_key: z.string().meta({ description: 'Event key of the event the match was played at.' }),
  key: z
    .string()
    .meta({
      description:
        'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may append the competition level if more than one match in required per set.',
    }),
  match_number: z
    .int()
    .meta({ description: 'The match number of the match in the competition level.' }),
  predicted_time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the TBA predicted match start time.',
    })
    .exactOptional(),
  set_number: z
    .int()
    .meta({
      description:
        'The set number in a series of matches where more than one match is required in the match series.',
    }),
  time: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({
      description:
        'UNIX timestamp (seconds since 1-Jan-1970 00:00:00) of the scheduled match time, as taken from the published schedule.',
    })
    .exactOptional(),
  winning_alliance: z
    .enum(['red', 'blue', ''])
    .meta({
      description:
        'The color (red/blue) of the winning alliance. Will contain an empty string in the event of no winner, or a tie.',
    })
    .exactOptional(),
})

export type MatchSimple = z.infer<typeof MatchSimpleSchema>

export const MatchTimeseries2018Schema = z
  .object({
    blue_auto_quest: z
      .int()
      .meta({ description: '1 if the blue alliance is credited with the AUTO QUEST, 0 if not.' })
      .exactOptional(),
    blue_boost_count: z
      .int()
      .meta({
        description: 'Number of POWER CUBES in the BOOST section of the blue alliance VAULT.',
      })
      .exactOptional(),
    blue_boost_played: z
      .int()
      .meta({ description: 'Returns 1 if the blue alliance BOOST was played, or 0 if not played.' })
      .exactOptional(),
    blue_current_powerup: z
      .string()
      .meta({ description: 'Name of the current blue alliance POWER UP being played, or `null`.' })
      .exactOptional(),
    blue_face_the_boss: z
      .int()
      .meta({ description: '1 if the blue alliance is credited with FACING THE BOSS, 0 if not.' })
      .exactOptional(),
    blue_force_count: z
      .int()
      .meta({
        description: 'Number of POWER CUBES in the FORCE section of the blue alliance VAULT.',
      })
      .exactOptional(),
    blue_force_played: z
      .int()
      .meta({ description: 'Returns 1 if the blue alliance FORCE was played, or 0 if not played.' })
      .exactOptional(),
    blue_levitate_count: z
      .int()
      .meta({
        description: 'Number of POWER CUBES in the LEVITATE section of the blue alliance VAULT.',
      })
      .exactOptional(),
    blue_levitate_played: z
      .int()
      .meta({
        description: 'Returns 1 if the blue alliance LEVITATE was played, or 0 if not played.',
      })
      .exactOptional(),
    blue_powerup_time_remaining: z
      .string()
      .meta({
        description:
          'Number of seconds remaining in the blue alliance POWER UP time, or 0 if none is active.',
      })
      .exactOptional(),
    blue_scale_owned: z
      .int()
      .meta({ description: '1 if the blue alliance owns the SCALE, 0 if not.' })
      .exactOptional(),
    blue_score: z
      .int()
      .meta({ description: 'Current score for the blue alliance.' })
      .exactOptional(),
    blue_switch_owned: z
      .int()
      .meta({ description: '1 if the blue alliance owns their SWITCH, 0 if not.' })
      .exactOptional(),
    event_key: z
      .string()
      .meta({
        description:
          'TBA event key with the format yyyy[EVENT_CODE], where yyyy is the year, and EVENT_CODE is the event code of the event.',
      })
      .exactOptional(),
    match_id: z
      .string()
      .meta({
        description:
          'Match ID consisting of the level, match number, and set number, eg `qm45` or `f1m1`.',
      })
      .exactOptional(),
    mode: z
      .string()
      .meta({
        description: 'Current mode of play, can be `pre_match`, `auto`, `telop`, or `post_match`.',
      })
      .exactOptional(),
    play: z.int().exactOptional(),
    red_auto_quest: z
      .int()
      .meta({ description: '1 if the red alliance is credited with the AUTO QUEST, 0 if not.' })
      .exactOptional(),
    red_boost_count: z
      .int()
      .meta({
        description: 'Number of POWER CUBES in the BOOST section of the red alliance VAULT.',
      })
      .exactOptional(),
    red_boost_played: z
      .int()
      .meta({ description: 'Returns 1 if the red alliance BOOST was played, or 0 if not played.' })
      .exactOptional(),
    red_current_powerup: z
      .string()
      .meta({ description: 'Name of the current red alliance POWER UP being played, or `null`.' })
      .exactOptional(),
    red_face_the_boss: z
      .int()
      .meta({ description: '1 if the red alliance is credited with FACING THE BOSS, 0 if not.' })
      .exactOptional(),
    red_force_count: z
      .int()
      .meta({
        description: 'Number of POWER CUBES in the FORCE section of the red alliance VAULT.',
      })
      .exactOptional(),
    red_force_played: z
      .int()
      .meta({ description: 'Returns 1 if the red alliance FORCE was played, or 0 if not played.' })
      .exactOptional(),
    red_levitate_count: z
      .int()
      .meta({
        description: 'Number of POWER CUBES in the LEVITATE section of the red alliance VAULT.',
      })
      .exactOptional(),
    red_levitate_played: z
      .int()
      .meta({
        description: 'Returns 1 if the red alliance LEVITATE was played, or 0 if not played.',
      })
      .exactOptional(),
    red_powerup_time_remaining: z
      .string()
      .meta({
        description:
          'Number of seconds remaining in the red alliance POWER UP time, or 0 if none is active.',
      })
      .exactOptional(),
    red_scale_owned: z
      .int()
      .meta({ description: '1 if the red alliance owns the SCALE, 0 if not.' })
      .exactOptional(),
    red_score: z.int().meta({ description: 'Current score for the red alliance.' }).exactOptional(),
    red_switch_owned: z
      .int()
      .meta({ description: '1 if the red alliance owns their SWITCH, 0 if not.' })
      .exactOptional(),
    time_remaining: z
      .int()
      .meta({
        description:
          'Amount of time remaining in the match, only valid during `auto` and `teleop` modes.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Timeseries data for the 2018 game *FIRST* POWER UP.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This model is currently under active development and may change at any time, including in breaking ways.',
  })

export type MatchTimeseries2018 = z.infer<typeof MatchTimeseries2018Schema>

export const MediaSchema = z
  .object({
    details: z
      .object({})
      .meta({ description: 'If required, a JSON dict of additional media information.' })
      .exactOptional(),
    direct_url: z.string().meta({ description: 'Direct URL to the media.' }).exactOptional(),
    foreign_key: z
      .string()
      .meta({ description: 'The key used to identify this media on the media site.' }),
    preferred: z
      .boolean()
      .meta({ description: 'True if the media is of high quality.' })
      .exactOptional(),
    type: z
      .enum([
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
      ])
      .meta({ description: 'String type of the media element.' }),
    view_url: z
      .string()
      .meta({
        description: 'The URL that leads to the full web page for the media, if one exists.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The `Media` object contains a reference for most any media associated with a team or event on TBA.',
  })

export type Media = z.infer<typeof MediaSchema>

export const TeamSchema = z.object({
  address: z
    .string()
    .meta({ description: 'Will be NULL, for future development.' })
    .exactOptional(),
  city: z
    .string()
    .meta({ description: 'City of team derived from parsing the address registered with FIRST.' })
    .exactOptional(),
  country: z
    .string()
    .meta({
      description: 'Country of team derived from parsing the address registered with FIRST.',
    })
    .exactOptional(),
  gmaps_place_id: z
    .string()
    .meta({ description: 'Will be NULL, for future development.' })
    .exactOptional(),
  gmaps_url: z.url().meta({ description: 'Will be NULL, for future development.' }).exactOptional(),
  home_championship: z
    .object({})
    .meta({
      description:
        "Location of the team's home championship each year as a key-value pair. The year (as a string) is the key, and the city is the value.",
    })
    .exactOptional(),
  key: z
    .string()
    .meta({
      description:
        'TBA team key with the format `frcXXXX` with `XXXX` representing the team number.',
    }),
  lat: z.number().meta({ description: 'Will be NULL, for future development.' }).exactOptional(),
  lng: z.number().meta({ description: 'Will be NULL, for future development.' }).exactOptional(),
  location_name: z
    .string()
    .meta({ description: 'Will be NULL, for future development.' })
    .exactOptional(),
  motto: z
    .string()
    .meta({
      description:
        "Team's motto as provided by FIRST. This field is deprecated and will return null - will be removed at end-of-season in 2019.",
    })
    .exactOptional(),
  name: z.string().meta({ description: 'Official long name registered with FIRST.' }),
  nickname: z.string().meta({ description: 'Team nickname provided by FIRST.' }).exactOptional(),
  postal_code: z
    .string()
    .meta({ description: 'Postal code from the team address.' })
    .exactOptional(),
  rookie_year: z
    .int()
    .meta({ description: 'First year the team officially competed.' })
    .exactOptional(),
  school_name: z
    .string()
    .meta({ description: 'Name of team school or affilited group registered with FIRST.' })
    .exactOptional(),
  state_prov: z
    .string()
    .meta({ description: 'State of team derived from parsing the address registered with FIRST.' })
    .exactOptional(),
  team_number: z.int().meta({ description: 'Official team number issued by FIRST.' }),
  website: z
    .url()
    .meta({ description: 'Official website associated with the team.' })
    .exactOptional(),
})

export type Team = z.infer<typeof TeamSchema>

export const TeamEventStatusAllianceBackupSchema = z
  .object({
    in: z.string().meta({ description: 'TBA key for the backup team called in.' }).exactOptional(),
    out: z
      .string()
      .meta({ description: 'TBA key for the team replaced by the backup.' })
      .exactOptional(),
  })
  .meta({ description: 'Backup status, may be null.' })

export type TeamEventStatusAllianceBackup = z.infer<typeof TeamEventStatusAllianceBackupSchema>

export const TeamEventStatusAllianceSchema = z.object({
  backup: TeamEventStatusAllianceBackupSchema.exactOptional(),
  name: z.string().meta({ description: 'Alliance name, may be null.' }).exactOptional(),
  number: z.int().meta({ description: 'Alliance number.' }),
  pick: z
    .int()
    .meta({
      description:
        'Order the team was picked in the alliance from 0-2, with 0 being alliance captain.',
    }),
})

export type TeamEventStatusAlliance = z.infer<typeof TeamEventStatusAllianceSchema>

export const TeamEventStatusPlayoffSchema = z
  .object({
    current_level_record: WLTRecordSchema.exactOptional(),
    level: z
      .enum(['qm', 'ef', 'qf', 'sf', 'f'])
      .meta({ description: 'The highest playoff level the team reached.' })
      .exactOptional(),
    playoff_average: z
      .int()
      .meta({
        description:
          'The average match score during playoffs. Year specific. May be null if not relevant for a given year.',
      })
      .exactOptional(),
    record: WLTRecordSchema.exactOptional(),
    status: z
      .enum(['won', 'eliminated', 'playing'])
      .meta({ description: 'Current competition status for the playoffs.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Playoff status for this team, may be null if the team did not make playoffs, or playoffs have not begun.',
  })

export type TeamEventStatusPlayoff = z.infer<typeof TeamEventStatusPlayoffSchema>

export const TeamEventStatusRankSchema = z.object({
  num_teams: z.int().meta({ description: 'Number of teams ranked.' }).exactOptional(),
  ranking: z
    .object({
      dq: z
        .int()
        .meta({ description: 'Number of matches the team was disqualified for.' })
        .exactOptional(),
      matches_played: z.int().meta({ description: 'Number of matches played.' }).exactOptional(),
      qual_average: z
        .number()
        .meta({ description: 'For some years, average qualification score. Can be null.' })
        .exactOptional(),
      rank: z.int().meta({ description: 'Relative rank of this team.' }).exactOptional(),
      record: WLTRecordSchema.exactOptional(),
      sort_orders: z
        .array(z.number())
        .meta({
          description:
            'Ordered list of values used to determine the rank. See the `sort_order_info` property for the name of each value.',
        })
        .exactOptional(),
      team_key: z.string().meta({ description: 'TBA team key for this rank.' }).exactOptional(),
    })
    .exactOptional(),
  sort_order_info: z
    .array(
      z.object({
        name: z
          .string()
          .meta({ description: 'The descriptive name of the value used to sort the ranking.' })
          .exactOptional(),
        precision: z
          .int()
          .meta({
            description:
              'The number of digits of precision used for this value, eg `2` would correspond to a value of `101.11` while `0` would correspond to `101`.',
          })
          .exactOptional(),
      }),
    )
    .meta({
      description:
        'Ordered list of names corresponding to the elements of the `sort_orders` array.',
    })
    .exactOptional(),
  status: z.string().exactOptional(),
})

export type TeamEventStatusRank = z.infer<typeof TeamEventStatusRankSchema>

export const TeamEventStatusSchema = z.object({
  alliance: TeamEventStatusAllianceSchema.exactOptional(),
  alliance_status_str: z
    .string()
    .meta({
      description:
        "An HTML formatted string suitable for display to the user containing the team's alliance pick status.",
    })
    .exactOptional(),
  last_match_key: z
    .string()
    .meta({
      description: 'TBA match key for the last match the team played in at this event, or null.',
    })
    .exactOptional(),
  next_match_key: z
    .string()
    .meta({
      description:
        'TBA match key for the next match the team is scheduled to play in at this event, or null.',
    })
    .exactOptional(),
  overall_status_str: z
    .string()
    .meta({
      description:
        "An HTML formatted string suitable for display to the user containing the team's overall status summary of the event.",
    })
    .exactOptional(),
  playoff: TeamEventStatusPlayoffSchema.exactOptional(),
  playoff_status_str: z
    .string()
    .meta({
      description:
        "An HTML formatter string suitable for display to the user containing the team's playoff status.",
    })
    .exactOptional(),
  qual: TeamEventStatusRankSchema.exactOptional(),
})

export type TeamEventStatus = z.infer<typeof TeamEventStatusSchema>

export const TeamRobotSchema = z.object({
  key: z.string().meta({ description: 'Internal TBA identifier for this robot.' }),
  robot_name: z.string().meta({ description: 'Name of the robot as provided by the team.' }),
  team_key: z.string().meta({ description: 'TBA team key for this robot.' }),
  year: z.int().meta({ description: 'Year this robot competed in.' }),
})

export type TeamRobot = z.infer<typeof TeamRobotSchema>

export const TeamSimpleSchema = z.object({
  city: z
    .string()
    .meta({ description: 'City of team derived from parsing the address registered with FIRST.' })
    .exactOptional(),
  country: z
    .string()
    .meta({
      description: 'Country of team derived from parsing the address registered with FIRST.',
    })
    .exactOptional(),
  key: z
    .string()
    .meta({
      description:
        'TBA team key with the format `frcXXXX` with `XXXX` representing the team number.',
    }),
  name: z.string().meta({ description: 'Official long name registered with FIRST.' }),
  nickname: z.string().meta({ description: 'Team nickname provided by FIRST.' }).exactOptional(),
  state_prov: z
    .string()
    .meta({ description: 'State of team derived from parsing the address registered with FIRST.' })
    .exactOptional(),
  team_number: z.int().meta({ description: 'Official team number issued by FIRST.' }),
})

export type TeamSimple = z.infer<typeof TeamSimpleSchema>

export const ZebraTeamSchema = z.object({
  team_key: z
    .string()
    .meta({
      description: 'The TBA team key for the Zebra MotionWorks data.',
      examples: ['frc7332'],
    }),
  xs: z
    .array(z.number().meta({ examples: [[2.73, 2.7, null]] }))
    .meta({
      description:
        'A list containing doubles and nulls representing a teams X position in feet at the corresponding timestamp. A null value represents no tracking data for a given timestamp.',
    }),
  ys: z
    .array(z.number().meta({ examples: [[2.73, 2.7, null]] }))
    .meta({
      description:
        'A list containing doubles and nulls representing a teams Y position in feet at the corresponding timestamp. A null value represents no tracking data for a given timestamp.',
    }),
})

export type ZebraTeam = z.infer<typeof ZebraTeamSchema>

export const ZebraSchema = z.object({
  alliances: z.object({
    blue: z
      .array(ZebraTeamSchema)
      .meta({ description: 'Zebra data for teams on the blue alliance' })
      .exactOptional(),
    red: z
      .array(ZebraTeamSchema)
      .meta({ description: 'Zebra MotionWorks data for teams on the red alliance' })
      .exactOptional(),
  }),
  key: z
    .string()
    .meta({
      description:
        'TBA match key with the format `yyyy[EVENT_CODE]_[COMP_LEVEL]m[MATCH_NUMBER]`, where `yyyy` is the year, and `EVENT_CODE` is the event code of the event, `COMP_LEVEL` is (qm, ef, qf, sf, f), and `MATCH_NUMBER` is the match number in the competition level. A set number may be appended to the competition level if more than one match in required per set.',
    }),
  times: z
    .array(z.number().meta({ examples: [[0, 0.1, 0.2]] }))
    .meta({
      description:
        'A list of relative timestamps for each data point. Each timestamp will correspond to the X and Y value at the same index in a team xs and ys arrays. `times`, all teams `xs` and all teams `ys` are guarenteed to be the same length.',
    }),
})

export type Zebra = z.infer<typeof ZebraSchema>

export const IfNoneMatchParamsSchema = z.string()
export const DistrictKeyParamsSchema = z.string()
export const EventKeyParamsSchema = z.string()
export const MatchKeyParamsSchema = z.string()
export const MediaTagParamsSchema = z.string()
export const PageNumParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const TeamKeyParamsSchema = z.string()
export const YearParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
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
  param: z.object({ district_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(EventSchema),
})

export const getDistrictDistrictKeyEventsKeysHandler = defineHandler({
  param: z.object({ district_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.string()).meta({ description: 'Array of Event Keys' }),
})

export const getDistrictDistrictKeyEventsSimpleHandler = defineHandler({
  param: z.object({ district_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(EventSimpleSchema),
})

export const getDistrictDistrictKeyRankingsHandler = defineHandler({
  param: z.object({ district_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(DistrictRankingSchema),
})

export const getDistrictDistrictKeyTeamsHandler = defineHandler({
  param: z.object({ district_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(TeamSchema),
})

export const getDistrictDistrictKeyTeamsKeysHandler = defineHandler({
  param: z.object({ district_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.string()).meta({ description: 'Array of Team Keys' }),
})

export const getDistrictDistrictKeyTeamsSimpleHandler = defineHandler({
  param: z.object({ district_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(TeamSimpleSchema),
})

export const getDistrictsYearHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(DistrictListSchema),
})

export const getEventEventKeyHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: EventSchema,
})

export const getEventEventKeyAlliancesHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(EliminationAllianceSchema),
})

export const getEventEventKeyAwardsHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(AwardSchema),
})

export const getEventEventKeyDistrictPointsHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: EventDistrictPointsSchema,
})

export const getEventEventKeyInsightsHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: EventInsightsSchema,
})

export const getEventEventKeyMatchesHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(MatchSchema),
})

export const getEventEventKeyMatchesKeysHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.string()).meta({ description: 'Array of Match Keys' }),
})

export const getEventEventKeyMatchesSimpleHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(MatchSimpleSchema),
})

export const getEventEventKeyMatchesTimeseriesHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.string().meta({ description: 'Match Key' })),
})

export const getEventEventKeyOprsHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: EventOPRsSchema,
})

export const getEventEventKeyPredictionsHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: EventPredictionsSchema,
})

export const getEventEventKeyRankingsHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: EventRankingSchema,
})

export const getEventEventKeySimpleHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: EventSimpleSchema,
})

export const getEventEventKeyTeamsHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(TeamSchema),
})

export const getEventEventKeyTeamsKeysHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.string()).meta({ description: 'Array of Team Keys' }),
})

export const getEventEventKeyTeamsSimpleHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(TeamSimpleSchema),
})

export const getEventEventKeyTeamsStatusesHandler = defineHandler({
  param: z.object({ event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z
    .record(z.string(), TeamEventStatusSchema)
    .meta({
      description: 'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
    }),
})

export const getEventsYearHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(EventSchema),
})

export const getEventsYearKeysHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.string()).meta({ description: 'Array of Event Keys' }),
})

export const getEventsYearSimpleHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(EventSimpleSchema),
})

export const getMatchMatchKeyHandler = defineHandler({
  param: z.object({ match_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: MatchSchema,
})

export const getMatchMatchKeySimpleHandler = defineHandler({
  param: z.object({ match_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: MatchSimpleSchema,
})

export const getMatchMatchKeyTimeseriesHandler = defineHandler({
  param: z.object({ match_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.object({})),
})

export const getMatchMatchKeyZebraMotionworksHandler = defineHandler({
  param: z.object({ match_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: ZebraSchema,
})

export const getStatusHandler = defineHandler({
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: APIStatusSchema,
})

export const getTeamTeamKeyHandler = defineHandler({
  param: z.object({ team_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: TeamSchema,
})

export const getTeamTeamKeyAwardsHandler = defineHandler({
  param: z.object({ team_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(AwardSchema),
})

export const getTeamTeamKeyAwardsYearHandler = defineHandler({
  param: z.object({
    team_key: z.string(),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(AwardSchema),
})

export const getTeamTeamKeyDistrictsHandler = defineHandler({
  param: z.object({ team_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(DistrictListSchema),
})

export const getTeamTeamKeyEventEventKeyAwardsHandler = defineHandler({
  param: z.object({ team_key: z.string(), event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(AwardSchema),
})

export const getTeamTeamKeyEventEventKeyMatchesHandler = defineHandler({
  param: z.object({ team_key: z.string(), event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(MatchSchema),
})

export const getTeamTeamKeyEventEventKeyMatchesKeysHandler = defineHandler({
  param: z.object({ team_key: z.string(), event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.string()).meta({ description: 'Array of Match Keys' }),
})

export const getTeamTeamKeyEventEventKeyMatchesSimpleHandler = defineHandler({
  param: z.object({ team_key: z.string(), event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(MatchSchema),
})

export const getTeamTeamKeyEventEventKeyStatusHandler = defineHandler({
  param: z.object({ team_key: z.string(), event_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: TeamEventStatusSchema,
})

export const getTeamTeamKeyEventsHandler = defineHandler({
  param: z.object({ team_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(EventSchema),
})

export const getTeamTeamKeyEventsKeysHandler = defineHandler({
  param: z.object({ team_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.string()).meta({ description: 'Array of Event Keys' }),
})

export const getTeamTeamKeyEventsSimpleHandler = defineHandler({
  param: z.object({ team_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(EventSimpleSchema),
})

export const getTeamTeamKeyEventsYearHandler = defineHandler({
  param: z.object({
    team_key: z.string(),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(EventSchema),
})

export const getTeamTeamKeyEventsYearKeysHandler = defineHandler({
  param: z.object({
    team_key: z.string(),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.string()).meta({ description: 'Array of Event Keys' }),
})

export const getTeamTeamKeyEventsYearSimpleHandler = defineHandler({
  param: z.object({
    team_key: z.string(),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(EventSimpleSchema),
})

export const getTeamTeamKeyEventsYearStatusesHandler = defineHandler({
  param: z.object({
    team_key: z.string(),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z
    .record(z.string(), TeamEventStatusSchema)
    .meta({
      description: 'A key-value pair of `Team_Event_Status` objects with the event key as the key.',
    }),
})

export const getTeamTeamKeyMatchesYearHandler = defineHandler({
  param: z.object({
    team_key: z.string(),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(MatchSchema),
})

export const getTeamTeamKeyMatchesYearKeysHandler = defineHandler({
  param: z.object({
    team_key: z.string(),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.string()).meta({ description: 'Array of Match Keys' }),
})

export const getTeamTeamKeyMatchesYearSimpleHandler = defineHandler({
  param: z.object({
    team_key: z.string(),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(MatchSimpleSchema),
})

export const getTeamTeamKeyMediaTagMediaTagHandler = defineHandler({
  param: z.object({ team_key: z.string(), media_tag: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(MediaSchema),
})

export const getTeamTeamKeyMediaTagMediaTagYearHandler = defineHandler({
  param: z.object({
    team_key: z.string(),
    media_tag: z.string(),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(MediaSchema),
})

export const getTeamTeamKeyMediaYearHandler = defineHandler({
  param: z.object({
    team_key: z.string(),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(MediaSchema),
})

export const getTeamTeamKeyRobotsHandler = defineHandler({
  param: z.object({ team_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(TeamRobotSchema),
})

export const getTeamTeamKeySimpleHandler = defineHandler({
  param: z.object({ team_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: TeamSimpleSchema,
})

export const getTeamTeamKeySocialMediaHandler = defineHandler({
  param: z.object({ team_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(MediaSchema),
})

export const getTeamTeamKeyYearsParticipatedHandler = defineHandler({
  param: z.object({ team_key: z.string() }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.int()),
})

export const getTeamsPageNumHandler = defineHandler({
  param: z.object({
    page_num: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(TeamSchema),
})

export const getTeamsPageNumKeysHandler = defineHandler({
  param: z.object({
    page_num: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.string()),
})

export const getTeamsPageNumSimpleHandler = defineHandler({
  param: z.object({
    page_num: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(TeamSimpleSchema),
})

export const getTeamsYearPageNumHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    page_num: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(TeamSchema),
})

export const getTeamsYearPageNumKeysHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    page_num: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(z.string()).meta({ description: 'Array of Team Keys' }),
})

export const getTeamsYearPageNumSimpleHandler = defineHandler({
  param: z.object({
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    page_num: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
  }),
  header: z.object({ 'if-none-match': z.string().exactOptional() }),
  response: z.array(TeamSimpleSchema),
})
