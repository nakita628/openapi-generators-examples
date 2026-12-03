import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AwsAccountIdSchema,
  OrganizationalUnitIdSchema,
  TimestampSchema,
  ServiceCollectionSchema,
  ResourceCollectionSchema,
  ListInsightsOngoingStatusFilterSchema,
  ListInsightsClosedStatusFilterSchema,
  ListInsightsAnyStatusFilterSchema,
  InsightSeveritiesSchema,
  InsightStatusesSchema,
} from '../components'

export const organizationHandler = new Hono()
  .post(
    '/organization/health',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        AccountIds: Type.Optional(
          Type.Array(AwsAccountIdSchema, {
            minItems: 0,
            maxItems: 5,
            description: 'The ID of the Amazon Web Services account.',
          }),
        ),
        OrganizationalUnitIds: Type.Optional(
          Type.Array(OrganizationalUnitIdSchema, {
            minItems: 0,
            maxItems: 5,
            description: 'The ID of the organizational unit.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/overview',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        FromTime: Type.String({
          format: 'date-time',
          description:
            ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
        }),
        ToTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
          }),
        ),
        AccountIds: Type.Optional(
          Type.Array(AwsAccountIdSchema, {
            minItems: 0,
            maxItems: 5,
            description: 'The ID of the Amazon Web Services account.',
          }),
        ),
        OrganizationalUnitIds: Type.Optional(
          Type.Array(OrganizationalUnitIdSchema, {
            minItems: 0,
            maxItems: 5,
            description: 'The ID of the organizational unit.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/health/resource-collection',
    tbValidator('query', Type.Object({ NextToken: Type.Optional(Type.String()) })),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        OrganizationResourceCollectionType: Type.Union(
          [
            Type.Literal('AWS_CLOUD_FORMATION'),
            Type.Literal('AWS_SERVICE'),
            Type.Literal('AWS_ACCOUNT'),
            Type.Literal('AWS_TAGS'),
          ],
          {
            description:
              ' An Amazon Web Services resource collection type. This type specifies how analyzed Amazon Web Services resources are defined. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
          },
        ),
        AccountIds: Type.Optional(
          Type.Array(AwsAccountIdSchema, {
            minItems: 0,
            maxItems: 5,
            description: 'The ID of the Amazon Web Services account.',
          }),
        ),
        OrganizationalUnitIds: Type.Optional(
          Type.Array(OrganizationalUnitIdSchema, {
            minItems: 0,
            maxItems: 5,
            description: 'The ID of the organizational unit.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 36,
            maxLength: 36,
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 500,
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/insights',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        StatusFilter: Type.Object(
          {
            Ongoing: Type.Optional(
              Type.Intersect([
                ListInsightsOngoingStatusFilterSchema,
                Type.Any({
                  description:
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                }),
              ]),
            ),
            Closed: Type.Optional(
              Type.Intersect([
                ListInsightsClosedStatusFilterSchema,
                Type.Any({
                  description:
                    ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                }),
              ]),
            ),
            Any: Type.Optional(
              Type.Intersect([
                ListInsightsAnyStatusFilterSchema,
                Type.Any({
                  description:
                    ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
                }),
              ]),
            ),
          },
          {
            description:
              ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
          },
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          }),
        ),
        AccountIds: Type.Optional(
          Type.Array(AwsAccountIdSchema, {
            minItems: 0,
            maxItems: 1,
            description: 'The ID of the Amazon Web Services account. ',
          }),
        ),
        OrganizationalUnitIds: Type.Optional(
          Type.Array(OrganizationalUnitIdSchema, {
            minItems: 0,
            maxItems: 1,
            description: 'The ID of the organizational unit.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 36,
            maxLength: 36,
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/insights/search',
    tbValidator(
      'query',
      Type.Object({
        MaxResults: Type.Optional(Type.String()),
        NextToken: Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        AccountIds: Type.Array(AwsAccountIdSchema, {
          minItems: 1,
          maxItems: 1,
          description: 'The ID of the Amazon Web Services account. ',
        }),
        StartTimeRange: Type.Object(
          {
            FromTime: Type.Optional(
              Type.Intersect([
                TimestampSchema,
                Type.Any({ description: ' The start time of the time range. ' }),
              ]),
            ),
            ToTime: Type.Optional(
              Type.Intersect([
                TimestampSchema,
                Type.Any({ description: ' The end time of the time range. ' }),
              ]),
            ),
          },
          {
            description:
              ' A time range used to specify when the behavior of an insight or anomaly started. ',
          },
        ),
        Filters: Type.Optional(
          Type.Object(
            {
              Severities: Type.Optional(
                Type.Intersect([
                  InsightSeveritiesSchema,
                  Type.Any({
                    description: ' An array of severity values used to search for insights. ',
                  }),
                ]),
              ),
              Statuses: Type.Optional(
                Type.Intersect([
                  InsightStatusesSchema,
                  Type.Any({
                    description: ' An array of status values used to search for insights. ',
                  }),
                ]),
              ),
              ResourceCollection: Type.Optional(ResourceCollectionSchema),
              ServiceCollection: Type.Optional(ServiceCollectionSchema),
            },
            {
              description:
                ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
            },
          ),
        ),
        MaxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 100,
            description:
              'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          }),
        ),
        NextToken: Type.Optional(
          Type.String({
            pattern: '^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$',
            minLength: 36,
            maxLength: 36,
            description:
              'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          }),
        ),
        Type: Type.Union([Type.Literal('REACTIVE'), Type.Literal('PROACTIVE')], {
          description:
            ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
