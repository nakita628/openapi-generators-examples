import { t, type UnwrapSchema } from 'elysia'

export const ListanomalygrouptimeseriesModel = {
  ListAnomalyGroupTimeSeriesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAnomalyGroupTimeSeriesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAnomalyGroupTimeSeriesBody: t.Object({
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The Amazon Resource Name (ARN) of the anomaly detector.',
    }),
    AnomalyGroupId: t.String({
      pattern: '[a-z0-9]{8}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{4}-[a-z0-9]{12}',
      maxLength: 63,
      description: 'The ID of the anomaly group.',
    }),
    MetricName: t.String({
      pattern: '^[a-zA-Z0-9][a-zA-Z0-9\\-_]*',
      maxLength: 256,
      description: 'The name of the measure field.',
    }),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to return.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 3000,
        description:
          "Specify the pagination token that's returned by a previous request to retrieve the next page of results.",
      }),
    ),
  }),
} as const

export type ListanomalygrouptimeseriesModel = {
  [k in keyof typeof ListanomalygrouptimeseriesModel]: UnwrapSchema<
    (typeof ListanomalygrouptimeseriesModel)[k]
  >
}
