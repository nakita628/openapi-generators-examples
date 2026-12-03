import { t, type UnwrapSchema } from 'elysia'

export const DescribeFlowExecutionRecordsModel = {
  DescribeFlowExecutionRecordsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeFlowExecutionRecordsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeFlowExecutionRecordsBody: t.Object({
    flowName: t.String({
      pattern: '[a-zA-Z0-9][\\w!@#.-]+',
      maxLength: 256,
      description:
        ' The specified name of the flow. Spaces are not allowed. Use underscores (_) or hyphens (-) only. ',
    }),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          ' Specifies the maximum number of items that should be returned in the result set. The default for <code>maxResults</code> is 20 (for all paginated API operations). ',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '\\S+',
        maxLength: 2048,
        description: ' The pagination token for the next page of data. ',
      }),
    ),
  }),
} as const

export type DescribeFlowExecutionRecordsModel = {
  [k in keyof typeof DescribeFlowExecutionRecordsModel]: UnwrapSchema<
    (typeof DescribeFlowExecutionRecordsModel)[k]
  >
}
