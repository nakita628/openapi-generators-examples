import { t, type UnwrapSchema } from 'elysia'

export const RadarModel = {
  radar_serversQuery: t.Object({ reportingHost: t.Optional(t.String()) }),
  radar_serverParams: t.Object({ id: t.String() }),
  radar_serverQuery: t.Object({ reportingHost: t.Optional(t.String()) }),
  radar_spgdsQuery: t.Object({
    published: t.Optional(
      t.Union(
        [
          t.String({
            pattern:
              '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
            examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'],
          }),
          t.String({
            pattern:
              '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?$',
            examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'],
          }),
          t.String({
            pattern:
              '^P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
            examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'],
          }),
        ],
        {
          description:
            'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
        },
      ),
    ),
  }),
  radar_stationsQuery: t.Object({
    stationType: t.Optional(t.Array(t.String({ pattern: '^[A-Za-z0-9-]+$' }))),
    reportingHost: t.Optional(t.String()),
    host: t.Optional(t.String()),
  }),
  radar_stationParams: t.Object({ stationId: t.String() }),
  radar_stationQuery: t.Object({
    reportingHost: t.Optional(t.String()),
    host: t.Optional(t.String()),
  }),
  radar_station_alarmsParams: t.Object({ stationId: t.String() }),
  radar_queueParams: t.Object({ host: t.UnionEnum(['rds', 'tds'], { default: undefined }) }),
  radar_queueQuery: t.Object({
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 50000 })),
    arrived: t.Optional(
      t.Union(
        [
          t.String({
            pattern:
              '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
            examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'],
          }),
          t.String({
            pattern:
              '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?$',
            examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'],
          }),
          t.String({
            pattern:
              '^P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
            examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'],
          }),
        ],
        {
          description:
            'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
        },
      ),
    ),
    created: t.Optional(
      t.Union(
        [
          t.String({
            pattern:
              '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
            examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'],
          }),
          t.String({
            pattern:
              '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?$',
            examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'],
          }),
          t.String({
            pattern:
              '^P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
            examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'],
          }),
        ],
        {
          description:
            'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
        },
      ),
    ),
    published: t.Optional(
      t.Union(
        [
          t.String({
            pattern:
              '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
            examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'],
          }),
          t.String({
            pattern:
              '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?$',
            examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'],
          }),
          t.String({
            pattern:
              '^P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
            examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'],
          }),
        ],
        {
          description:
            'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
        },
      ),
    ),
    station: t.Optional(t.String()),
    type: t.Optional(t.String()),
    feed: t.Optional(t.String()),
    resolution: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  }),
  radar_profilerParams: t.Object({ stationId: t.String() }),
  radar_profilerQuery: t.Object({
    time: t.Optional(
      t.Union(
        [
          t.String({
            pattern:
              '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
            examples: ['2007-03-01T13:00:00Z/2008-05-11T15:30:00Z'],
          }),
          t.String({
            pattern:
              '^(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)\\/P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?$',
            examples: ['2007-03-01T13:00:00Z/P1Y2M10DT2H30M'],
          }),
          t.String({
            pattern:
              '^P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?\\/(\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(Z|[+-]\\d{2}:?\\d{2}?)|NOW)$',
            examples: ['P1Y2M10DT2H30M/2008-05-11T15:30:00Z'],
          }),
        ],
        {
          description:
            'A time interval in ISO 8601 format. This can be one of:\n\n    1. Start and end time\n    2. Start time and duration\n    3. Duration and end time\nThe string "NOW" can also be used in place of a start/end time.\n',
        },
      ),
    ),
    interval: t.Optional(
      t.String({
        pattern: '^P(\\d+Y)?(\\d+M)?(\\d+D)?(T(\\d+H)?(\\d+M)?(\\d+S)?)?$',
        examples: ['P2DT12H'],
        description: 'A time duration in ISO 8601 format.',
      }),
    ),
  }),
} as const

export type RadarModel = { [k in keyof typeof RadarModel]: UnwrapSchema<(typeof RadarModel)[k]> }
