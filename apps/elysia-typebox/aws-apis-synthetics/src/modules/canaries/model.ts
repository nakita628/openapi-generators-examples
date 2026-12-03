import { t, type UnwrapSchema } from 'elysia'
import { CanaryNameSchema } from '../../components/schemas'

export const CanariesModel = {
  DescribeCanariesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeCanariesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeCanariesBody: t.Object({
    NextToken: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 252,
        description:
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 20,
        description:
          'Specify this parameter to limit how many canaries are returned each time you use the <code>DescribeCanaries</code> operation. If you omit this parameter, the default of 100 is used.',
      }),
    ),
    Names: t.Optional(
      t.Array(CanaryNameSchema, {
        minItems: 1,
        maxItems: 5,
        description:
          '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use this parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
      }),
    ),
  }),
  DescribeCanariesLastRunQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  DescribeCanariesLastRunHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeCanariesLastRunBody: t.Object({
    NextToken: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 252,
        description:
          'A token that indicates that there is more data available. You can use this token in a subsequent <code>DescribeCanariesLastRun</code> operation to retrieve the next set of results.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'Specify this parameter to limit how many runs are returned each time you use the <code>DescribeLastRun</code> operation. If you omit this parameter, the default of 100 is used.',
      }),
    ),
    Names: t.Optional(
      t.Array(CanaryNameSchema, {
        minItems: 1,
        maxItems: 5,
        description:
          '<p>Use this parameter to return only canaries that match the names that you specify here. You can specify as many as five canary names.</p> <p>If you specify this parameter, the operation is successful only if you have authorization to view all the canaries that you specify in your request. If you do not have permission to view any of the canaries, the request fails with a 403 response.</p> <p>You are required to use the <code>Names</code> parameter if you are logged on to a user or role that has an IAM policy that restricts which canaries that you are allowed to view. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Synthetics_Canaries_Restricted.html"> Limiting a user to viewing specific canaries</a>.</p>',
      }),
    ),
  }),
} as const

export type CanariesModel = {
  [k in keyof typeof CanariesModel]: UnwrapSchema<(typeof CanariesModel)[k]>
}
