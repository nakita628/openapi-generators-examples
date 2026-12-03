import { t, type UnwrapSchema } from 'elysia'

export const ListmetricsetsModel = {
  ListMetricSetsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListMetricSetsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListMetricSetsBody: t.Object({
    AnomalyDetectorArn: t.Optional(
      t.String({
        pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
        maxLength: 256,
        description: 'The ARN of the anomaly detector containing the metrics sets to list.',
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
          'If the result of the previous request was truncated, the response includes a <code>NextToken</code>. To retrieve the next set of results, use the token in the next request. Tokens expire after 24 hours.',
      }),
    ),
  }),
} as const

export type ListmetricsetsModel = {
  [k in keyof typeof ListmetricsetsModel]: UnwrapSchema<(typeof ListmetricsetsModel)[k]>
}
