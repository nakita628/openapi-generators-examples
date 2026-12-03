import { t } from 'elysia'

export const CalculateReachableRangePostDataParametersSchema = t.Object(
  {
    allowVignette: t.Optional(t.Array(t.String())),
    avoidAreas: t.Optional(
      t.Object({
        rectangles: t.Optional(
          t.Array(
            t.Object({
              northEastCorner: t.Optional(
                t.Object({ latitude: t.Optional(t.String()), longitude: t.Optional(t.String()) }),
              ),
              southWestCorner: t.Optional(
                t.Object({ latitude: t.Optional(t.String()), longitude: t.Optional(t.String()) }),
              ),
            }),
          ),
        ),
      }),
    ),
    avoidVignette: t.Optional(t.Array(t.String())),
  },
  {
    example: {
      avoidAreas: {
        rectangles: [
          {
            northEastCorner: { latitude: 48.90309, longitude: 2.41115 },
            southWestCorner: { latitude: 48.81851, longitude: 2.26593 },
          },
        ],
      },
      avoidVignette: ['AUS', 'CHE'],
      supportingPoints: [
        { latitude: 52.5093, longitude: 13.42936 },
        { latitude: 52.50844, longitude: 13.42859 },
      ],
    },
  },
)

export const CalculateRoutePostDataParametersSchema = t.Object(
  {
    allowVignette: t.Optional(t.Array(t.String())),
    avoidAreas: t.Optional(
      t.Object({
        rectangles: t.Optional(
          t.Array(
            t.Object({
              northEastCorner: t.Optional(
                t.Object({ latitude: t.Optional(t.String()), longitude: t.Optional(t.String()) }),
              ),
              southWestCorner: t.Optional(
                t.Object({ latitude: t.Optional(t.String()), longitude: t.Optional(t.String()) }),
              ),
            }),
          ),
        ),
      }),
    ),
    avoidVignette: t.Optional(t.Array(t.String())),
    supportingPoints: t.Optional(
      t.Array(t.Object({ latitude: t.Optional(t.String()), longitude: t.Optional(t.String()) })),
    ),
  },
  {
    example: {
      avoidAreas: {
        rectangles: [
          {
            northEastCorner: { latitude: 48.90309, longitude: 2.41115 },
            southWestCorner: { latitude: 48.81851, longitude: 2.26593 },
          },
        ],
      },
      avoidVignette: ['AUS', 'CHE'],
      supportingPoints: [
        { latitude: 52.5093, longitude: 13.42936 },
        { latitude: 52.50844, longitude: 13.42859 },
      ],
    },
  },
)
