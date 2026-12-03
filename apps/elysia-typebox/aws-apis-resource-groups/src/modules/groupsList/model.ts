import { t, type UnwrapSchema } from 'elysia'
import { GroupFilterSchema } from '../../components/schemas'

export const GroupsListModel = {
  ListGroupsQuery: t.Object({
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 50 })),
    nextToken: t.Optional(
      t.String({ pattern: '^[a-zA-Z0-9+/]*={0,2}$', minLength: 0, maxLength: 8192 }),
    ),
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListGroupsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListGroupsBody: t.Object({
    Filters: t.Optional(
      t.Array(GroupFilterSchema, {
        description:
          '<p>Filters, formatted as <a>GroupFilter</a> objects, that you want to apply to a <code>ListGroups</code> operation.</p> <ul> <li> <p> <code>resource-type</code> - Filter the results to include only those of the specified resource types. Specify up to five resource types in the format <code>AWS::<i>ServiceCode</i>::<i>ResourceType</i> </code>. For example, <code>AWS::EC2::Instance</code>, or <code>AWS::S3::Bucket</code>.</p> </li> <li> <p> <code>configuration-type</code> - Filter the results to include only those groups that have the specified configuration types attached. The current supported values are:</p> <ul> <li> <p> <code>AWS::EC2::CapacityReservationPool</code> </p> </li> <li> <p> <code>AWS::EC2::HostManagement</code> </p> </li> </ul> </li> </ul>',
      }),
    ),
  }),
} as const

export type GroupsListModel = {
  [k in keyof typeof GroupsListModel]: UnwrapSchema<(typeof GroupsListModel)[k]>
}
