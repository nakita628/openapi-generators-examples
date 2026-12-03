import { t, type UnwrapSchema } from 'elysia'

export const RuntimeVersionsModel = {
  DescribeRuntimeVersionsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeRuntimeVersionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeRuntimeVersionsBody: t.Object({
    NextToken: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 252,
        description:
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeRuntimeVersions</code> operation to retrieve the next set of results.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeRuntimeVersions</code> operation. If you omit this parameter, the default of 100 is used.',
      }),
    ),
  }),
} as const

export type RuntimeVersionsModel = {
  [k in keyof typeof RuntimeVersionsModel]: UnwrapSchema<(typeof RuntimeVersionsModel)[k]>
}
