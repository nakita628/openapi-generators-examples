import { t, type UnwrapSchema } from 'elysia'
import {
  ControlPlaneTagFilterSchema,
  HierarchyGroupConditionSchema,
  StringConditionSchema,
  UserSearchConditionListSchema,
} from '../../components/schemas'

export const SearchUsersModel = {
  SearchUsersQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  SearchUsersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchUsersBody: t.Object({
    InstanceId: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 100,
        description:
          'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 2500,
        description:
          'The token for the next set of results. Use the value returned in the previous response in the next request to retrieve the next set of results.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description: 'The maximum number of results to return per page.',
      }),
    ),
    SearchFilter: t.Optional(
      t.Object(
        { TagFilter: t.Optional(ControlPlaneTagFilterSchema) },
        { description: 'Filters to be applied to search results.' },
      ),
    ),
    SearchCriteria: t.Optional(
      t.Object(
        {
          OrConditions: t.Optional(t.Intersect([UserSearchConditionListSchema, t.Unknown()])),
          AndConditions: t.Optional(t.Intersect([UserSearchConditionListSchema, t.Unknown()])),
          StringCondition: t.Optional(t.Intersect([StringConditionSchema, t.Unknown()])),
          HierarchyGroupCondition: t.Optional(
            t.Intersect([HierarchyGroupConditionSchema, t.Unknown()]),
          ),
        },
        {
          description:
            '<p>The search criteria to be used to return users.</p> <note> <p>The <code>name</code> and <code>description</code> fields support "contains" queries with a minimum of 2 characters and a maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results. </p> </note>',
        },
      ),
    ),
  }),
} as const

export type SearchUsersModel = {
  [k in keyof typeof SearchUsersModel]: UnwrapSchema<(typeof SearchUsersModel)[k]>
}
