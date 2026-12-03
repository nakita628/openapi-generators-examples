import { t, type UnwrapSchema } from 'elysia'

export const ResourceModel = {
  ListAssociatedGroupsParams: t.Object({
    resourceArn: t.String({
      pattern:
        'arn:(aws[a-zA-Z-]*)?:synthetics:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:canary:[0-9a-z_\\-]{1,21}',
      minLength: 1,
      maxLength: 2048,
    }),
  }),
  ListAssociatedGroupsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAssociatedGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListAssociatedGroupsBody: t.Object({
    NextToken: t.Optional(
      t.String({
        pattern: '^.+$',
        minLength: 1,
        maxLength: 512,
        description:
          'A token that indicates that there is more data available. You can use this token in a subsequent operation to retrieve the next set of results.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 20,
        description:
          'Specify this parameter to limit how many groups are returned each time you use the <code>ListAssociatedGroups</code> operation. If you omit this parameter, the default of 20 is used.',
      }),
    ),
  }),
} as const

export type ResourceModel = {
  [k in keyof typeof ResourceModel]: UnwrapSchema<(typeof ResourceModel)[k]>
}
