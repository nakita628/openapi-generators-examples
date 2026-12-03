import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
  DescribeOrganizationHealthResponseSchema,
  AwsAccountIdSchema,
  OrganizationalUnitIdSchema,
  DescribeOrganizationOverviewResponseSchema,
  DescribeOrganizationResourceCollectionHealthResponseSchema,
  TimestampSchema,
  ServiceCollectionSchema,
  ResourceCollectionSchema,
  ListInsightsOngoingStatusFilterSchema,
  ListInsightsClosedStatusFilterSchema,
  ListInsightsAnyStatusFilterSchema,
  ListOrganizationInsightsResponseSchema,
  InsightSeveritiesSchema,
  InsightStatusesSchema,
  SearchOrganizationInsightsResponseSchema,
} from '../components'

export const organizationHandler = new Hono()
  .post(
    '/organization/health',
    describeRoute({
      operationId: 'DescribeOrganizationHealth',
      description:
        'Returns active insights, predictive insights, and resource hours analyzed in last hour.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeOrganizationHealthResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        'AccountIds?': type(type(AwsAccountIdSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe('The ID of the Amazon Web Services account.'),
        'OrganizationalUnitIds?': type(type(OrganizationalUnitIdSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe('The ID of the organizational unit.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/overview',
    describeRoute({
      operationId: 'DescribeOrganizationOverview',
      description:
        "Returns an overview of your organization's history based on the specified time range. The overview includes the total reactive and proactive insights.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DescribeOrganizationOverviewResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        FromTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          ' The start of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred after this day. ',
        ),
        'ToTime?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          ' The end of the time range passed in. The start time granularity is at the day level. The floor of the start time is used. Returned information occurred before this day. If this is not specified, then the current day is used. ',
        ),
        'AccountIds?': type(type(AwsAccountIdSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe('The ID of the Amazon Web Services account.'),
        'OrganizationalUnitIds?': type(type(OrganizationalUnitIdSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe('The ID of the organizational unit.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/health/resource-collection',
    describeRoute({
      operationId: 'DescribeOrganizationResourceCollectionHealth',
      description:
        "Provides an overview of your system's health. If additional member accounts are part of your organization, you can filter those accounts using the <code>AccountIds</code> field.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(DescribeOrganizationResourceCollectionHealthResponseSchema),
            },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ 'NextToken?': 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        OrganizationResourceCollectionType: type(
          "'AWS_CLOUD_FORMATION' | 'AWS_SERVICE' | 'AWS_ACCOUNT' | 'AWS_TAGS'",
        ).describe(
          ' An Amazon Web Services resource collection type. This type specifies how analyzed Amazon Web Services resources are defined. The two types of Amazon Web Services resource collections supported are Amazon Web Services CloudFormation stacks and Amazon Web Services resources that contain the same Amazon Web Services tag. DevOps Guru can be configured to analyze the Amazon Web Services resources that are defined in the stacks or that are tagged using the same tag <i>key</i>. You can specify up to 500 Amazon Web Services CloudFormation stacks. ',
        ),
        'AccountIds?': type(type(AwsAccountIdSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe('The ID of the Amazon Web Services account.'),
        'OrganizationalUnitIds?': type(type(OrganizationalUnitIdSchema).array())
          .and(type('0 <= unknown[] <= 5'))
          .describe('The ID of the organizational unit.'),
        'NextToken?': type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 500').describe(
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/insights',
    describeRoute({
      operationId: 'ListOrganizationInsights',
      description: 'Returns a list of insights associated with the account or OU Id.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListOrganizationInsightsResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        StatusFilter: type({
          'Ongoing?': type(ListInsightsOngoingStatusFilterSchema).and(
            type('unknown').describe(
              ' A <code>ListInsightsAnyStatusFilter</code> that specifies ongoing insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
            ),
          ),
          'Closed?': type(ListInsightsClosedStatusFilterSchema).and(
            type('unknown').describe(
              ' A <code>ListInsightsClosedStatusFilter</code> that specifies closed insights that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
            ),
          ),
          'Any?': type(ListInsightsAnyStatusFilterSchema).and(
            type('unknown').describe(
              ' A <code>ListInsightsAnyStatusFilter</code> that specifies insights of any status that are either <code>REACTIVE</code> or <code>PROACTIVE</code>. ',
            ),
          ),
        }).describe(
          ' A filter used by <code>ListInsights</code> to specify which insights to return. ',
        ),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        ),
        'AccountIds?': type(type(AwsAccountIdSchema).array())
          .and(type('0 <= unknown[] <= 1'))
          .describe('The ID of the Amazon Web Services account. '),
        'OrganizationalUnitIds?': type(type(OrganizationalUnitIdSchema).array())
          .and(type('0 <= unknown[] <= 1'))
          .describe('The ID of the organizational unit.'),
        'NextToken?': type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organization/insights/search',
    describeRoute({
      operationId: 'SearchOrganizationInsights',
      description:
        '<p> Returns a list of insights in your organization. You can specify which insights are returned by their start time, one or more statuses (<code>ONGOING</code>, <code>CLOSED</code>, and <code>CLOSED</code>), one or more severities (<code>LOW</code>, <code>MEDIUM</code>, and <code>HIGH</code>), and type (<code>REACTIVE</code> or <code>PROACTIVE</code>). </p> <p> Use the <code>Filters</code> parameter to specify status and severity search parameters. Use the <code>Type</code> parameter to specify <code>REACTIVE</code> or <code>PROACTIVE</code> in your search. </p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(SearchOrganizationInsightsResponseSchema) },
          },
        },
        '480': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '481': {
          description: 'InternalServerException',
          content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
        },
        '482': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '483': {
          description: 'ValidationException',
          content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
        },
      },
    }),
    validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    validator(
      'json',
      type({
        AccountIds: type(type(AwsAccountIdSchema).array())
          .and(type('unknown[] == 1'))
          .describe('The ID of the Amazon Web Services account. '),
        StartTimeRange: type({
          'FromTime?': type(TimestampSchema).and(
            type('unknown').describe(' The start time of the time range. '),
          ),
          'ToTime?': type(TimestampSchema).and(
            type('unknown').describe(' The end time of the time range. '),
          ),
        }).describe(
          ' A time range used to specify when the behavior of an insight or anomaly started. ',
        ),
        'Filters?': type({
          'Severities?': type(InsightSeveritiesSchema).and(
            type('unknown').describe(' An array of severity values used to search for insights. '),
          ),
          'Statuses?': type(InsightStatusesSchema).and(
            type('unknown').describe(' An array of status values used to search for insights. '),
          ),
          'ResourceCollection?': ResourceCollectionSchema,
          'ServiceCollection?': ServiceCollectionSchema,
        }).describe(
          ' Filters you can use to specify which events are returned when <code>ListEvents</code> is called. ',
        ),
        'MaxResults?': type('number.integer >= 1 & number.integer <= 100').describe(
          'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        ),
        'NextToken?': type('string')
          .and(/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/)
          .narrow((data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'))
          .describe(
            'The pagination token to use to retrieve the next page of results for this operation. If this value is null, it retrieves the first page.',
          ),
        Type: type("'REACTIVE' | 'PROACTIVE'").describe(
          ' The type of insights you are searching for (<code>REACTIVE</code> or <code>PROACTIVE</code>). ',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
