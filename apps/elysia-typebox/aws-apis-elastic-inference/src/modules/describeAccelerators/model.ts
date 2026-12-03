import { t, type UnwrapSchema } from 'elysia'
import { AcceleratorIdSchema, FilterSchema } from '../../components/schemas'

export const DescribeAcceleratorsModel = {
  DescribeAcceleratorsQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeAcceleratorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeAcceleratorsBody: t.Object({
    acceleratorIds: t.Optional(
      t.Array(AcceleratorIdSchema, {
        minItems: 0,
        maxItems: 1000,
        description: ' The IDs of the accelerators to describe. ',
      }),
    ),
    filters: t.Optional(
      t.Array(FilterSchema, {
        minItems: 0,
        maxItems: 100,
        description:
          ' One or more filters. Filter names and values are case-sensitive. Valid filter names are: accelerator-types: can provide a list of accelerator type names to filter for. instance-id: can provide a list of EC2 instance ids to filter for. ',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          " The total number of items to return in the command's output. If the total number of items available is more than the value specified, a NextToken is provided in the command's output. To resume pagination, provide the NextToken value in the starting-token argument of a subsequent command. Do not use the NextToken response element directly outside of the AWS CLI. ",
      }),
    ),
    nextToken: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9+/]+={0,2}$',
        minLength: 1,
        maxLength: 2048,
        description:
          ' A token to specify where to start paginating. This is the NextToken from a previously truncated response. ',
      }),
    ),
  }),
} as const

export type DescribeAcceleratorsModel = {
  [k in keyof typeof DescribeAcceleratorsModel]: UnwrapSchema<(typeof DescribeAcceleratorsModel)[k]>
}
