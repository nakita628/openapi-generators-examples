import { t, type UnwrapSchema } from 'elysia'

export const ListanomalygrouprelatedmetricsModel = {
  ListAnomalyGroupRelatedMetricsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAnomalyGroupRelatedMetricsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAnomalyGroupRelatedMetricsBody: t.Object({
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
    RelationshipTypeFilter: t.Optional(
      t.UnionEnum(['CAUSE_OF_INPUT_ANOMALY_GROUP', 'EFFECT_OF_INPUT_ANOMALY_GROUP'], {
        description:
          'Filter for potential causes (<code>CAUSE_OF_INPUT_ANOMALY_GROUP</code>) or downstream effects (<code>EFFECT_OF_INPUT_ANOMALY_GROUP</code>) of the anomaly group.',
        default: undefined,
      }),
    ),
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

export type ListanomalygrouprelatedmetricsModel = {
  [k in keyof typeof ListanomalygrouprelatedmetricsModel]: UnwrapSchema<
    (typeof ListanomalygrouprelatedmetricsModel)[k]
  >
}
