import { t, type UnwrapSchema } from 'elysia'
import {
  AwsAccountIdSchema,
  InsightSeveritiesSchema,
  InsightStatusesSchema,
  ListInsightsAnyStatusFilterSchema,
  ListInsightsClosedStatusFilterSchema,
  ListInsightsOngoingStatusFilterSchema,
  OrganizationalUnitIdSchema,
  ResourceCollectionSchema,
  ServiceCollectionSchema,
  TimestampSchema,
} from '../../components/schemas'

export const OrganizationModel = {
  DescribeOrganizationHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeOrganizationHealthBody: t.Object({
    AccountIds: t.Optional(
      t.Array(AwsAccountIdSchema, {
        minItems: 0,
        maxItems: 5,
        description: 'The ID of the Amazon Web Services account.',
      }),
    ),
    OrganizationalUnitIds: t.Optional(
      t.Array(OrganizationalUnitIdSchema, {
        minItems: 0,
        maxItems: 5,
        description: 'The ID of the organizational unit.',
      }),
    ),
  }),
  DescribeOrganizationOverviewHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeOrganizationOverviewBody: t.Object({
    FromTime: t.Date({
      description:
        ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
    }),
    ToTime: t.Optional(
      t.Date({
        description:
          ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
      }),
    ),
    AccountIds: t.Optional(
      t.Array(AwsAccountIdSchema, {
        minItems: 0,
        maxItems: 5,
        description: 'The ID of the Amazon Web Services account.',
      }),
    ),
    OrganizationalUnitIds: t.Optional(
      t.Array(OrganizationalUnitIdSchema, {
        minItems: 0,
        maxItems: 5,
        description: 'The ID of the organizational unit.',
      }),
    ),
  }),
  DescribeOrganizationResourceCollectionHealthQuery: t.Object({
    NextToken: t.Optional(t.String()),
  }),
  DescribeOrganizationResourceCollectionHealthHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeOrganizationResourceCollectionHealthBody: t.Object({
    OrganizationResourceCollectionType: t.UnionEnum(
      ['AWS_CLOUD_FORMATION', 'AWS_SERVICE', 'AWS_ACCOUNT', 'AWS_TAGS'],
      {
        description:
          ' An Amazon Web Services resource collection type. This type specifies how analyzed Amazon Web Services resources are defined. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
        default: undefined,
      },
    ),
    AccountIds: t.Optional(
      t.Array(AwsAccountIdSchema, {
        minItems: 0,
        maxItems: 5,
        description: 'The ID of the Amazon Web Services account.',
      }),
    ),
    OrganizationalUnitIds: t.Optional(
      t.Array(OrganizationalUnitIdSchema, {
        minItems: 0,
        maxItems: 5,
        description: 'The ID of the organizational unit.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
        minLength: 36,
        maxLength: 36,
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 500,
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      }),
    ),
  }),
  ListOrganizationInsightsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListOrganizationInsightsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListOrganizationInsightsBody: t.Object({
    StatusFilter: t.Object(
      {
        Ongoing: t.Optional(t.Intersect([ListInsightsOngoingStatusFilterSchema, t.Unknown()])),
        Closed: t.Optional(t.Intersect([ListInsightsClosedStatusFilterSchema, t.Unknown()])),
        Any: t.Optional(t.Intersect([ListInsightsAnyStatusFilterSchema, t.Unknown()])),
      },
      {
        description:
          ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
      },
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      }),
    ),
    AccountIds: t.Optional(
      t.Array(AwsAccountIdSchema, {
        minItems: 0,
        maxItems: 1,
        description: 'The ID of the Amazon Web Services account. ',
      }),
    ),
    OrganizationalUnitIds: t.Optional(
      t.Array(OrganizationalUnitIdSchema, {
        minItems: 0,
        maxItems: 1,
        description: 'The ID of the organizational unit.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
        minLength: 36,
        maxLength: 36,
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ),
  }),
  SearchOrganizationInsightsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  SearchOrganizationInsightsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  SearchOrganizationInsightsBody: t.Object({
    AccountIds: t.Array(AwsAccountIdSchema, {
      minItems: 1,
      maxItems: 1,
      description: 'The ID of the Amazon Web Services account. ',
    }),
    StartTimeRange: t.Object(
      {
        FromTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
        ToTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
      },
      {
        description:
          ' A time range used to specify when the behavior of an insight or anomaly started. ',
      },
    ),
    Filters: t.Optional(
      t.Object(
        {
          Severities: t.Optional(t.Intersect([InsightSeveritiesSchema, t.Unknown()])),
          Statuses: t.Optional(t.Intersect([InsightStatusesSchema, t.Unknown()])),
          ResourceCollection: t.Optional(ResourceCollectionSchema),
          ServiceCollection: t.Optional(ServiceCollectionSchema),
        },
        {
          description:
            ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
        },
      ),
    ),
    MaxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        description:
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
      }),
    ),
    NextToken: t.Optional(
      t.String({
        pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
        minLength: 36,
        maxLength: 36,
        description:
          'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
      }),
    ),
    Type: t.UnionEnum(['REACTIVE', 'PROACTIVE'], {
      description:
        ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
      default: undefined,
    }),
  }),
} as const

export type OrganizationModel = {
  [k in keyof typeof OrganizationModel]: UnwrapSchema<(typeof OrganizationModel)[k]>
}
