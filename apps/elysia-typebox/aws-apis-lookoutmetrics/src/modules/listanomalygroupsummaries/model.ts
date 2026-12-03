import { t, type UnwrapSchema } from 'elysia'

export const ListanomalygroupsummariesModel = {
  ListAnomalyGroupSummariesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAnomalyGroupSummariesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAnomalyGroupSummariesBody: t.Object({
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The Amazon Resource Name (ARN) of the anomaly detector.',
    }),
    SensitivityThreshold: t.Integer({
      minimum: 0,
      maximum: 100,
      description: 'The minimum severity score for inclusion in the output.',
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

export type ListanomalygroupsummariesModel = {
  [k in keyof typeof ListanomalygroupsummariesModel]: UnwrapSchema<
    (typeof ListanomalygroupsummariesModel)[k]
  >
}
