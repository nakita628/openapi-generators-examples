import { t, type UnwrapSchema } from 'elysia'

export const DescribeanomalydetectionexecutionsModel = {
  DescribeAnomalyDetectionExecutionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeAnomalyDetectionExecutionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAnomalyDetectionExecutionsBody: t.Object({
    AnomalyDetectorArn: t.String({
      pattern: 'arn:([a-z\\d-]+):.*:.*:.*:.+',
      maxLength: 256,
      description: 'The Amazon Resource Name (ARN) of the anomaly detector.',
    }),
    Timestamp: t.Optional(
      t.String({
        pattern:
          '^([12]\\d{3})-(1[0-2]|0[1-9])-(0[1-9]|[12]\\d|3[01])T([01]\\d|2[0-3]):([0-5]\\d):([0-5]\\d)(Z|(\\+|\\-)(0\\d|1[0-2]):([0-5]\\d)(\\[[[:alnum:]\\/\\_]+\\])?)$',
        maxLength: 60,
        description: 'The timestamp of the anomaly detection job.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The number of items to return in the response.',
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

export type DescribeanomalydetectionexecutionsModel = {
  [k in keyof typeof DescribeanomalydetectionexecutionsModel]: UnwrapSchema<
    (typeof DescribeanomalydetectionexecutionsModel)[k]
  >
}
