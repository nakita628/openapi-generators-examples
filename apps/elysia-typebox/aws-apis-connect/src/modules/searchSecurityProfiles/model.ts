import { t, type UnwrapSchema } from 'elysia'
import {
  ControlPlaneTagFilterSchema,
  SecurityProfileSearchConditionListSchema,
  StringConditionSchema,
} from '../../components/schemas'

export const SearchSecurityProfilesModel = {
  SearchSecurityProfilesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  SearchSecurityProfilesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchSecurityProfilesBody: t.Object({
    InstanceId: t.String({
      minLength: 1,
      maxLength: 100,
      description:
        'The identifier of the Amazon Connect instance. You can <a href="https://docs.aws.amazon.com/connect/latest/adminguide/find-instance-arn.html">find the instance ID</a> in the Amazon Resource Name (ARN) of the instance.',
    }),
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
    SearchCriteria: t.Optional(
      t.Object(
        {
          OrConditions: t.Optional(
            t.Intersect([SecurityProfileSearchConditionListSchema, t.Unknown()]),
          ),
          AndConditions: t.Optional(
            t.Intersect([SecurityProfileSearchConditionListSchema, t.Unknown()]),
          ),
          StringCondition: t.Optional(StringConditionSchema),
        },
        {
          description:
            '<p>The search criteria to be used to return security profiles.</p> <note> <p>The <code>name</code> field support "contains" queries with a minimum of 2 characters and maximum of 25 characters. Any queries with character lengths outside of this range will throw invalid results.</p> </note>',
        },
      ),
    ),
    SearchFilter: t.Optional(
      t.Object(
        { TagFilter: t.Optional(ControlPlaneTagFilterSchema) },
        { description: 'Filters to be applied to search results.' },
      ),
    ),
  }),
} as const

export type SearchSecurityProfilesModel = {
  [k in keyof typeof SearchSecurityProfilesModel]: UnwrapSchema<
    (typeof SearchSecurityProfilesModel)[k]
  >
}
