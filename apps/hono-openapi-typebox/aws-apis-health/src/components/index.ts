import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountIdSchema = Type.String({ ref: 'accountId', pattern: '^\\S+$', maxLength: 12 })

export type AccountId = Static<typeof AccountIdSchema>

export const AffectedAccountsListSchema = Type.Array(AccountIdSchema, {
  ref: 'affectedAccountsList',
})

export type AffectedAccountsList = Static<typeof AffectedAccountsListSchema>

export const EventScopeCodeSchema = Type.Union(
  [Type.Literal('PUBLIC'), Type.Literal('ACCOUNT_SPECIFIC'), Type.Literal('NONE')],
  { ref: 'eventScopeCode' },
)

export type EventScopeCode = Static<typeof EventScopeCodeSchema>

export const NextTokenSchema = Type.String({
  ref: 'nextToken',
  pattern: '[a-zA-Z0-9=/+_.-]{4,10000}',
  minLength: 4,
  maxLength: 10000,
})

export type NextToken = Static<typeof NextTokenSchema>

export const DescribeAffectedAccountsForOrganizationResponseSchema = Type.Object(
  {
    affectedAccounts: Type.Optional(
      Type.Intersect([
        AffectedAccountsListSchema,
        Type.Any({ description: 'A JSON set of elements of the affected accounts.' }),
      ]),
    ),
    eventScopeCode: Type.Optional(
      Type.Intersect([
        EventScopeCodeSchema,
        Type.Any({
          description:
            "<p>This parameter specifies if the Health event is a public Amazon Web Services service event or an account-specific event.</p> <ul> <li> <p>If the <code>eventScopeCode</code> value is <code>PUBLIC</code>, then the <code>affectedAccounts</code> value is always empty.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>ACCOUNT_SPECIFIC</code>, then the <code>affectedAccounts</code> value lists the affected Amazon Web Services accounts in your organization. For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts that use that service, those account IDs appear in the response.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>NONE</code>, then the <code>eventArn</code> that you specified in the request is invalid or doesn't exist.</p> </li> </ul>",
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAffectedAccountsForOrganizationResponse' },
)

export type DescribeAffectedAccountsForOrganizationResponse = Static<
  typeof DescribeAffectedAccountsForOrganizationResponseSchema
>

export const EventArnSchema = Type.String({
  ref: 'eventArn',
  pattern: 'arn:aws(-[a-z]+(-[a-z]+)?)?:health:[^:]*:[^:]*:event(?:/[\\w-]+){3}',
  maxLength: 1600,
})

export type EventArn = Static<typeof EventArnSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'maxResults', minimum: 10, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const DescribeAffectedAccountsForOrganizationRequestSchema = Type.Object(
  {
    eventArn: Type.Intersect([
      EventArnSchema,
      Type.Any({
        description:
          '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
      }),
    ]),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAffectedAccountsForOrganizationRequest' },
)

export type DescribeAffectedAccountsForOrganizationRequest = Static<
  typeof DescribeAffectedAccountsForOrganizationRequestSchema
>

export const InvalidPaginationTokenSchema = Type.Any({ ref: 'InvalidPaginationToken' })

export type InvalidPaginationToken = Static<typeof InvalidPaginationTokenSchema>

export const EntityArnSchema = Type.String({
  ref: 'entityArn',
  pattern: '.{0,1600}',
  maxLength: 1600,
})

export type EntityArn = Static<typeof EntityArnSchema>

export const EntityValueSchema = Type.String({
  ref: 'entityValue',
  pattern: '.{0,1224}',
  maxLength: 1224,
})

export type EntityValue = Static<typeof EntityValueSchema>

export const EntityUrlSchema = Type.String({ ref: 'entityUrl' })

export type EntityUrl = Static<typeof EntityUrlSchema>

export const TimestampSchema = Type.String({ ref: 'timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const EntityStatusCodeSchema = Type.Union(
  [Type.Literal('IMPAIRED'), Type.Literal('UNIMPAIRED'), Type.Literal('UNKNOWN')],
  { ref: 'entityStatusCode' },
)

export type EntityStatusCode = Static<typeof EntityStatusCodeSchema>

export const TagValueSchema = Type.String({ ref: 'tagValue', pattern: '.{0,255}', maxLength: 255 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSetSchema = Type.Record(Type.String(), TagValueSchema, {
  ref: 'tagSet',
  maxProperties: 50,
})

export type TagSet = Static<typeof TagSetSchema>

export const AffectedEntitySchema = Type.Object(
  {
    entityArn: Type.Optional(
      Type.Intersect([
        EntityArnSchema,
        Type.Any({
          description:
            'The unique identifier for the entity. Format: <code>arn:aws:health:<i>entity-region</i>:<i>aws-account</i>:entity/<i>entity-id</i> </code>. Example: <code>arn:aws:health:us-east-1:111222333444:entity/AVh5GGT7ul1arKr1sE1K</code> ',
        }),
      ]),
    ),
    eventArn: Type.Optional(
      Type.Intersect([
        EventArnSchema,
        Type.Any({
          description:
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
        }),
      ]),
    ),
    entityValue: Type.Optional(
      Type.Intersect([
        EntityValueSchema,
        Type.Any({ description: 'The ID of the affected entity.' }),
      ]),
    ),
    entityUrl: Type.Optional(
      Type.Intersect([
        EntityUrlSchema,
        Type.Any({ description: 'The URL of the affected entity.' }),
      ]),
    ),
    awsAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The 12-digit Amazon Web Services account number that contains the affected entity.',
        }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The most recent time that the entity was updated.' }),
      ]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        EntityStatusCodeSchema,
        Type.Any({
          description:
            'The most recent status of the entity affected by the event. The possible values are <code>IMPAIRED</code>, <code>UNIMPAIRED</code>, and <code>UNKNOWN</code>.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagSetSchema,
        Type.Any({
          description:
            "<p>A map of entity tags attached to the affected entity.</p> <note> <p>Currently, the <code>tags</code> property isn't supported.</p> </note>",
        }),
      ]),
    ),
  },
  {
    ref: 'AffectedEntity',
    description: 'Information about an entity that is affected by a Health event.',
  },
)

export type AffectedEntity = Static<typeof AffectedEntitySchema>

export const EntityListSchema = Type.Array(AffectedEntitySchema, { ref: 'EntityList' })

export type EntityList = Static<typeof EntityListSchema>

export const DescribeAffectedEntitiesResponseSchema = Type.Object(
  {
    entities: Type.Optional(
      Type.Intersect([
        EntityListSchema,
        Type.Any({ description: 'The entities that match the filter criteria.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAffectedEntitiesResponse' },
)

export type DescribeAffectedEntitiesResponse = Static<typeof DescribeAffectedEntitiesResponseSchema>

export const EventArnListSchema = Type.Array(EventArnSchema, {
  ref: 'eventArnList',
  minItems: 1,
  maxItems: 10,
})

export type EventArnList = Static<typeof EventArnListSchema>

export const EntityArnListSchema = Type.Array(EntityArnSchema, {
  ref: 'entityArnList',
  minItems: 1,
  maxItems: 99,
})

export type EntityArnList = Static<typeof EntityArnListSchema>

export const EntityValueListSchema = Type.Array(EntityValueSchema, {
  ref: 'entityValueList',
  minItems: 1,
  maxItems: 99,
})

export type EntityValueList = Static<typeof EntityValueListSchema>

export const DateTimeRangeSchema = Type.Object(
  {
    from: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The starting date and time of a time range.' }),
      ]),
    ),
    to: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The ending date and time of a time range.' }),
      ]),
    ),
  },
  {
    ref: 'DateTimeRange',
    description:
      'A range of dates and times that is used by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventFilter.html">EventFilter</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EntityFilter.html">EntityFilter</a> objects. If <code>from</code> is set and <code>to</code> is set: match items where the timestamp (<code>startTime</code>, <code>endTime</code>, or <code>lastUpdatedTime</code>) is between <code>from</code> and <code>to</code> inclusive. If <code>from</code> is set and <code>to</code> is not set: match items where the timestamp value is equal to or after <code>from</code>. If <code>from</code> is not set and <code>to</code> is set: match items where the timestamp value is equal to or before <code>to</code>.',
  },
)

export type DateTimeRange = Static<typeof DateTimeRangeSchema>

export const DateTimeRangeListSchema = Type.Array(DateTimeRangeSchema, {
  ref: 'dateTimeRangeList',
  minItems: 1,
  maxItems: 10,
})

export type DateTimeRangeList = Static<typeof DateTimeRangeListSchema>

export const TagFilterSchema = Type.Array(TagSetSchema, { ref: 'tagFilter', maxItems: 50 })

export type TagFilter = Static<typeof TagFilterSchema>

export const EntityStatusCodeListSchema = Type.Array(EntityStatusCodeSchema, {
  ref: 'entityStatusCodeList',
  minItems: 1,
  maxItems: 3,
})

export type EntityStatusCodeList = Static<typeof EntityStatusCodeListSchema>

export const EntityFilterSchema = Type.Object(
  {
    eventArns: Type.Intersect([
      EventArnListSchema,
      Type.Any({
        description:
          'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
      }),
    ]),
    entityArns: Type.Optional(
      Type.Intersect([
        EntityArnListSchema,
        Type.Any({ description: 'A list of entity ARNs (unique identifiers).' }),
      ]),
    ),
    entityValues: Type.Optional(
      Type.Intersect([
        EntityValueListSchema,
        Type.Any({ description: 'A list of IDs for affected entities.' }),
      ]),
    ),
    lastUpdatedTimes: Type.Optional(
      Type.Intersect([
        DateTimeRangeListSchema,
        Type.Any({
          description: 'A list of the most recent dates and times that the entity was updated.',
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagFilterSchema,
        Type.Any({
          description:
            "<p>A map of entity tags attached to the affected entity.</p> <note> <p>Currently, the <code>tags</code> property isn't supported.</p> </note>",
        }),
      ]),
    ),
    statusCodes: Type.Optional(
      Type.Intersect([
        EntityStatusCodeListSchema,
        Type.Any({
          description:
            'A list of entity status codes (<code>IMPAIRED</code>, <code>UNIMPAIRED</code>, or <code>UNKNOWN</code>).',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityFilter',
    description:
      'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntities.html">DescribeAffectedEntities</a> operation.',
  },
)

export type EntityFilter = Static<typeof EntityFilterSchema>

export const LocaleSchema = Type.String({
  ref: 'locale',
  pattern: '.{2,256}',
  minLength: 2,
  maxLength: 256,
})

export type Locale = Static<typeof LocaleSchema>

export const DescribeAffectedEntitiesRequestSchema = Type.Object(
  {
    filter: Type.Intersect([
      EntityFilterSchema,
      Type.Any({
        description: 'Values to narrow the results returned. At least one event ARN is required.',
      }),
    ]),
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAffectedEntitiesRequest' },
)

export type DescribeAffectedEntitiesRequest = Static<typeof DescribeAffectedEntitiesRequestSchema>

export const UnsupportedLocaleSchema = Type.Any({ ref: 'UnsupportedLocale' })

export type UnsupportedLocale = Static<typeof UnsupportedLocaleSchema>

export const StringSchema = Type.String({ ref: 'string' })

export type String = Static<typeof StringSchema>

export const OrganizationAffectedEntitiesErrorItemSchema = Type.Object(
  {
    awsAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The 12-digit Amazon Web Services account numbers that contains the affected entities.',
        }),
      ]),
    ),
    eventArn: Type.Optional(
      Type.Intersect([
        EventArnSchema,
        Type.Any({
          description:
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
        }),
      ]),
    ),
    errorName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the error.' })]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier for the event type. The format is <code>AWS_SERVICE_DESCRIPTION</code>. For example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationAffectedEntitiesErrorItem',
    description:
      'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntitiesForOrganization.html">DescribeAffectedEntitiesForOrganization</a> operation can\'t find or process a specific entity.',
  },
)

export type OrganizationAffectedEntitiesErrorItem = Static<
  typeof OrganizationAffectedEntitiesErrorItemSchema
>

export const DescribeAffectedEntitiesForOrganizationFailedSetSchema = Type.Array(
  OrganizationAffectedEntitiesErrorItemSchema,
  { ref: 'DescribeAffectedEntitiesForOrganizationFailedSet' },
)

export type DescribeAffectedEntitiesForOrganizationFailedSet = Static<
  typeof DescribeAffectedEntitiesForOrganizationFailedSetSchema
>

export const DescribeAffectedEntitiesForOrganizationResponseSchema = Type.Object(
  {
    entities: Type.Optional(
      Type.Intersect([
        EntityListSchema,
        Type.Any({
          description:
            'A JSON set of elements including the <code>awsAccountId</code> and its <code>entityArn</code>, <code>entityValue</code> and its <code>entityArn</code>, <code>lastUpdatedTime</code>, and <code>statusCode</code>.',
        }),
      ]),
    ),
    failedSet: Type.Optional(
      Type.Intersect([
        DescribeAffectedEntitiesForOrganizationFailedSetSchema,
        Type.Any({
          description:
            'A JSON set of elements of the failed response, including the <code>awsAccountId</code>, <code>errorMessage</code>, <code>errorName</code>, and <code>eventArn</code>.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAffectedEntitiesForOrganizationResponse' },
)

export type DescribeAffectedEntitiesForOrganizationResponse = Static<
  typeof DescribeAffectedEntitiesForOrganizationResponseSchema
>

export const EventAccountFilterSchema = Type.Object(
  {
    eventArn: Type.Intersect([
      EventArnSchema,
      Type.Any({
        description:
          '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
      }),
    ]),
    awsAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The 12-digit Amazon Web Services account numbers that contains the affected entities.',
        }),
      ]),
    ),
  },
  {
    ref: 'EventAccountFilter',
    description:
      'The values used to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntitiesForOrganization.html">DescribeAffectedEntitiesForOrganization</a> operations.',
  },
)

export type EventAccountFilter = Static<typeof EventAccountFilterSchema>

export const OrganizationEntityFiltersListSchema = Type.Array(EventAccountFilterSchema, {
  ref: 'OrganizationEntityFiltersList',
  minItems: 1,
  maxItems: 10,
})

export type OrganizationEntityFiltersList = Static<typeof OrganizationEntityFiltersListSchema>

export const MaxResultsLowerRangeSchema = Type.Integer({
  ref: 'maxResultsLowerRange',
  minimum: 1,
  maximum: 100,
})

export type MaxResultsLowerRange = Static<typeof MaxResultsLowerRangeSchema>

export const DescribeAffectedEntitiesForOrganizationRequestSchema = Type.Object(
  {
    organizationEntityFilters: Type.Intersect([
      OrganizationEntityFiltersListSchema,
      Type.Any({
        description:
          'A JSON set of elements including the <code>awsAccountId</code> and the <code>eventArn</code>.',
      }),
    ]),
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsLowerRangeSchema,
        Type.Any({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeAffectedEntitiesForOrganizationRequest' },
)

export type DescribeAffectedEntitiesForOrganizationRequest = Static<
  typeof DescribeAffectedEntitiesForOrganizationRequestSchema
>

export const CountSchema = Type.Integer({ ref: 'count' })

export type Count = Static<typeof CountSchema>

export const EntityAggregateSchema = Type.Object(
  {
    eventArn: Type.Optional(
      Type.Intersect([
        EventArnSchema,
        Type.Any({
          description:
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
        }),
      ]),
    ),
    count: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({
          description: 'The number of entities that match the criteria for the specified events.',
        }),
      ]),
    ),
  },
  {
    ref: 'EntityAggregate',
    description:
      'The number of entities that are affected by one or more events. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEntityAggregates.html">DescribeEntityAggregates</a> operation.',
  },
)

export type EntityAggregate = Static<typeof EntityAggregateSchema>

export const EntityAggregateListSchema = Type.Array(EntityAggregateSchema, {
  ref: 'EntityAggregateList',
})

export type EntityAggregateList = Static<typeof EntityAggregateListSchema>

export const DescribeEntityAggregatesResponseSchema = Type.Object(
  {
    entityAggregates: Type.Optional(
      Type.Intersect([
        EntityAggregateListSchema,
        Type.Any({
          description: 'The number of entities that are affected by each of the specified events.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEntityAggregatesResponse' },
)

export type DescribeEntityAggregatesResponse = Static<typeof DescribeEntityAggregatesResponseSchema>

export const EventArnsListSchema = Type.Array(EventArnSchema, {
  ref: 'EventArnsList',
  minItems: 1,
  maxItems: 50,
})

export type EventArnsList = Static<typeof EventArnsListSchema>

export const DescribeEntityAggregatesRequestSchema = Type.Object(
  {
    eventArns: Type.Optional(
      Type.Intersect([
        EventArnsListSchema,
        Type.Any({
          description:
            'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEntityAggregatesRequest' },
)

export type DescribeEntityAggregatesRequest = Static<typeof DescribeEntityAggregatesRequestSchema>

export const AggregateValueSchema = Type.String({ ref: 'aggregateValue' })

export type AggregateValue = Static<typeof AggregateValueSchema>

export const EventAggregateSchema = Type.Object(
  {
    aggregateValue: Type.Optional(
      Type.Intersect([
        AggregateValueSchema,
        Type.Any({ description: 'The issue type for the associated count.' }),
      ]),
    ),
    count: Type.Optional(
      Type.Intersect([
        CountSchema,
        Type.Any({ description: 'The number of events of the associated issue type.' }),
      ]),
    ),
  },
  {
    ref: 'EventAggregate',
    description:
      'The number of events of each issue type. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventAggregates.html">DescribeEventAggregates</a> operation.',
  },
)

export type EventAggregate = Static<typeof EventAggregateSchema>

export const EventAggregateListSchema = Type.Array(EventAggregateSchema, {
  ref: 'EventAggregateList',
})

export type EventAggregateList = Static<typeof EventAggregateListSchema>

export const DescribeEventAggregatesResponseSchema = Type.Object(
  {
    eventAggregates: Type.Optional(
      Type.Intersect([
        EventAggregateListSchema,
        Type.Any({
          description:
            'The number of events in each category that meet the optional filter criteria.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventAggregatesResponse' },
)

export type DescribeEventAggregatesResponse = Static<typeof DescribeEventAggregatesResponseSchema>

export const EventType2Schema = Type.String({
  ref: 'eventType',
  pattern: '[^:/]{3,100}',
  minLength: 3,
  maxLength: 100,
})

export type EventType2 = Static<typeof EventType2Schema>

export const EventTypeList2Schema = Type.Array(EventType2Schema, {
  ref: 'eventTypeList',
  minItems: 1,
  maxItems: 10,
})

export type EventTypeList2 = Static<typeof EventTypeList2Schema>

export const ServiceSchema = Type.String({
  ref: 'service',
  pattern: '[^:/]{2,30}',
  minLength: 2,
  maxLength: 30,
})

export type Service = Static<typeof ServiceSchema>

export const ServiceListSchema = Type.Array(ServiceSchema, {
  ref: 'serviceList',
  minItems: 1,
  maxItems: 10,
})

export type ServiceList = Static<typeof ServiceListSchema>

export const RegionSchema = Type.String({
  ref: 'region',
  pattern: '[^:/]{2,25}',
  minLength: 2,
  maxLength: 25,
})

export type Region = Static<typeof RegionSchema>

export const RegionListSchema = Type.Array(RegionSchema, {
  ref: 'regionList',
  minItems: 1,
  maxItems: 10,
})

export type RegionList = Static<typeof RegionListSchema>

export const AvailabilityZoneSchema = Type.String({
  ref: 'availabilityZone',
  pattern: '[a-z]{2}\\-[0-9a-z\\-]{4,16}',
  minLength: 6,
  maxLength: 18,
})

export type AvailabilityZone = Static<typeof AvailabilityZoneSchema>

export const AvailabilityZonesSchema = Type.Array(AvailabilityZoneSchema, {
  ref: 'availabilityZones',
})

export type AvailabilityZones = Static<typeof AvailabilityZonesSchema>

export const EventTypeCategorySchema = Type.Union(
  [
    Type.Literal('issue'),
    Type.Literal('accountNotification'),
    Type.Literal('scheduledChange'),
    Type.Literal('investigation'),
  ],
  { ref: 'eventTypeCategory' },
)

export type EventTypeCategory = Static<typeof EventTypeCategorySchema>

export const EventTypeCategoryListSchema = Type.Array(EventTypeCategorySchema, {
  ref: 'eventTypeCategoryList',
  minItems: 1,
  maxItems: 10,
})

export type EventTypeCategoryList = Static<typeof EventTypeCategoryListSchema>

export const EventStatusCodeSchema = Type.Union(
  [Type.Literal('open'), Type.Literal('closed'), Type.Literal('upcoming')],
  { ref: 'eventStatusCode' },
)

export type EventStatusCode = Static<typeof EventStatusCodeSchema>

export const EventStatusCodeListSchema = Type.Array(EventStatusCodeSchema, {
  ref: 'eventStatusCodeList',
  minItems: 1,
  maxItems: 6,
})

export type EventStatusCodeList = Static<typeof EventStatusCodeListSchema>

export const EventFilterSchema = Type.Object(
  {
    eventArns: Type.Optional(
      Type.Intersect([
        EventArnListSchema,
        Type.Any({
          description:
            'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
        }),
      ]),
    ),
    eventTypeCodes: Type.Optional(
      Type.Intersect([
        EventTypeList2Schema,
        Type.Any({
          description:
            'A list of unique identifiers for event types. For example, <code>"AWS_EC2_SYSTEM_MAINTENANCE_EVENT","AWS_RDS_MAINTENANCE_SCHEDULED".</code> ',
        }),
      ]),
    ),
    services: Type.Optional(
      Type.Intersect([
        ServiceListSchema,
        Type.Any({
          description:
            'The Amazon Web Services services associated with the event. For example, <code>EC2</code>, <code>RDS</code>.',
        }),
      ]),
    ),
    regions: Type.Optional(
      Type.Intersect([
        RegionListSchema,
        Type.Any({ description: 'A list of Amazon Web Services Regions.' }),
      ]),
    ),
    availabilityZones: Type.Optional(
      Type.Intersect([
        AvailabilityZonesSchema,
        Type.Any({ description: 'A list of Amazon Web Services Availability Zones.' }),
      ]),
    ),
    startTimes: Type.Optional(
      Type.Intersect([
        DateTimeRangeListSchema,
        Type.Any({ description: 'A list of dates and times that the event began.' }),
      ]),
    ),
    endTimes: Type.Optional(
      Type.Intersect([
        DateTimeRangeListSchema,
        Type.Any({ description: 'A list of dates and times that the event ended.' }),
      ]),
    ),
    lastUpdatedTimes: Type.Optional(
      Type.Intersect([
        DateTimeRangeListSchema,
        Type.Any({ description: 'A list of dates and times that the event was last updated.' }),
      ]),
    ),
    entityArns: Type.Optional(
      Type.Intersect([
        EntityArnListSchema,
        Type.Any({ description: 'A list of entity ARNs (unique identifiers).' }),
      ]),
    ),
    entityValues: Type.Optional(
      Type.Intersect([
        EntityValueListSchema,
        Type.Any({
          description:
            'A list of entity identifiers, such as EC2 instance IDs (<code>i-34ab692e</code>) or EBS volumes (<code>vol-426ab23e</code>).',
        }),
      ]),
    ),
    eventTypeCategories: Type.Optional(
      Type.Intersect([
        EventTypeCategoryListSchema,
        Type.Any({
          description:
            "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
        }),
      ]),
    ),
    tags: Type.Optional(
      Type.Intersect([
        TagFilterSchema,
        Type.Any({
          description:
            "<p>A map of entity tags attached to the affected entity.</p> <note> <p>Currently, the <code>tags</code> property isn't supported.</p> </note>",
        }),
      ]),
    ),
    eventStatusCodes: Type.Optional(
      Type.Intersect([
        EventStatusCodeListSchema,
        Type.Any({ description: 'A list of event status codes.' }),
      ]),
    ),
  },
  {
    ref: 'EventFilter',
    description:
      'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventAggregates.html">DescribeEventAggregates</a> operations.',
  },
)

export type EventFilter = Static<typeof EventFilterSchema>

export const EventAggregateFieldSchema = Type.Literal('eventTypeCategory', {
  ref: 'eventAggregateField',
})

export type EventAggregateField = Static<typeof EventAggregateFieldSchema>

export const DescribeEventAggregatesRequestSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.Intersect([
        EventFilterSchema,
        Type.Any({ description: 'Values to narrow the results returned.' }),
      ]),
    ),
    aggregateField: Type.Intersect([
      EventAggregateFieldSchema,
      Type.Any({
        description: 'The only currently supported value is <code>eventTypeCategory</code>.',
      }),
    ]),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventAggregatesRequest' },
)

export type DescribeEventAggregatesRequest = Static<typeof DescribeEventAggregatesRequestSchema>

export const EventTypeCodeSchema = Type.String({
  ref: 'eventTypeCode',
  pattern: '[a-zA-Z0-9\\_\\-]{3,100}',
  minLength: 3,
  maxLength: 100,
})

export type EventTypeCode = Static<typeof EventTypeCodeSchema>

export const EventSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        EventArnSchema,
        Type.Any({
          description:
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
        }),
      ]),
    ),
    service: Type.Optional(
      Type.Intersect([
        ServiceSchema,
        Type.Any({
          description:
            'The Amazon Web Services service that is affected by the event. For example, <code>EC2</code>, <code>RDS</code>.',
        }),
      ]),
    ),
    eventTypeCode: Type.Optional(
      Type.Intersect([
        EventTypeCodeSchema,
        Type.Any({
          description:
            'The unique identifier for the event type. The format is <code>AWS_<i>SERVICE</i>_<i>DESCRIPTION</i> </code>; for example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
        }),
      ]),
    ),
    eventTypeCategory: Type.Optional(
      Type.Intersect([
        EventTypeCategorySchema,
        Type.Any({
          description:
            "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({ description: 'The Amazon Web Services Region name of the event.' }),
      ]),
    ),
    availabilityZone: Type.Optional(
      Type.Intersect([
        AvailabilityZoneSchema,
        Type.Any({
          description:
            'The Amazon Web Services Availability Zone of the event. For example, us-east-1a.',
        }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the event began.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the event ended.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The most recent date and time that the event was updated.' }),
      ]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        EventStatusCodeSchema,
        Type.Any({
          description:
            'The most recent status of the event. Possible values are <code>open</code>, <code>closed</code>, and <code>upcoming</code>.',
        }),
      ]),
    ),
    eventScopeCode: Type.Optional(
      Type.Intersect([
        EventScopeCodeSchema,
        Type.Any({
          description:
            "<p>This parameter specifies if the Health event is a public Amazon Web Services service event or an account-specific event.</p> <ul> <li> <p>If the <code>eventScopeCode</code> value is <code>PUBLIC</code>, then the <code>affectedAccounts</code> value is always empty.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>ACCOUNT_SPECIFIC</code>, then the <code>affectedAccounts</code> value lists the affected Amazon Web Services accounts in your organization. For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts that use that service, those account IDs appear in the response.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>NONE</code>, then the <code>eventArn</code> that you specified in the request is invalid or doesn't exist.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'Event',
    description:
      '<p>Summary information about an Health event.</p> <p>Health events can be public or account-specific:</p> <ul> <li> <p> <i>Public events</i> might be service events that are not specific to an Amazon Web Services account. For example, if there is an issue with an Amazon Web Services Region, Health provides information about the event, even if you don\'t use services or resources in that Region.</p> </li> <li> <p> <i>Account-specific</i> events are specific to either your Amazon Web Services account or an account in your organization. For example, if there\'s an issue with Amazon Elastic Compute Cloud in a Region that you use, Health provides information about the event and the affected resources in the account.</p> </li> </ul> <p>You can determine if an event is public or account-specific by using the <code>eventScopeCode</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html#AWSHealth-Type-Event-eventScopeCode">eventScopeCode</a>.</p>',
  },
)

export type Event = Static<typeof EventSchema>

export const EventDescriptionSchema = Type.String({ ref: 'eventDescription' })

export type EventDescription = Static<typeof EventDescriptionSchema>

export const EventDescription2Schema = Type.Object(
  {
    latestDescription: Type.Optional(
      Type.Intersect([
        EventDescriptionSchema,
        Type.Any({ description: 'The most recent description of the event.' }),
      ]),
    ),
  },
  {
    ref: 'EventDescription',
    description:
      'The detailed description of the event. Included in the information returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation.',
  },
)

export type EventDescription2 = Static<typeof EventDescription2Schema>

export const MetadataValueSchema = Type.String({ ref: 'metadataValue', maxLength: 32766 })

export type MetadataValue = Static<typeof MetadataValueSchema>

export const EventMetadataSchema = Type.Record(Type.String(), MetadataValueSchema, {
  ref: 'eventMetadata',
})

export type EventMetadata = Static<typeof EventMetadataSchema>

export const EventDetailsSchema = Type.Object(
  {
    event: Type.Optional(
      Type.Intersect([
        EventSchema,
        Type.Any({ description: 'Summary information about the event.' }),
      ]),
    ),
    eventDescription: Type.Optional(
      Type.Intersect([
        EventDescription2Schema,
        Type.Any({ description: 'The most recent description of the event.' }),
      ]),
    ),
    eventMetadata: Type.Optional(
      Type.Intersect([
        EventMetadataSchema,
        Type.Any({ description: 'Additional metadata about the event.' }),
      ]),
    ),
  },
  {
    ref: 'EventDetails',
    description:
      'Detailed information about an event. A combination of an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a> object, an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventDescription.html">EventDescription</a> object, and additional metadata about the event. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation.',
  },
)

export type EventDetails = Static<typeof EventDetailsSchema>

export const DescribeEventDetailsSuccessfulSetSchema = Type.Array(EventDetailsSchema, {
  ref: 'DescribeEventDetailsSuccessfulSet',
})

export type DescribeEventDetailsSuccessfulSet = Static<
  typeof DescribeEventDetailsSuccessfulSetSchema
>

export const EventDetailsErrorItemSchema = Type.Object(
  {
    eventArn: Type.Optional(
      Type.Intersect([
        EventArnSchema,
        Type.Any({
          description:
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
        }),
      ]),
    ),
    errorName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the error.' })]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A message that describes the error.' }),
      ]),
    ),
  },
  {
    ref: 'EventDetailsErrorItem',
    description:
      'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation can\'t find a specified event.',
  },
)

export type EventDetailsErrorItem = Static<typeof EventDetailsErrorItemSchema>

export const DescribeEventDetailsFailedSetSchema = Type.Array(EventDetailsErrorItemSchema, {
  ref: 'DescribeEventDetailsFailedSet',
})

export type DescribeEventDetailsFailedSet = Static<typeof DescribeEventDetailsFailedSetSchema>

export const DescribeEventDetailsResponseSchema = Type.Object(
  {
    successfulSet: Type.Optional(
      Type.Intersect([
        DescribeEventDetailsSuccessfulSetSchema,
        Type.Any({ description: 'Information about the events that could be retrieved.' }),
      ]),
    ),
    failedSet: Type.Optional(
      Type.Intersect([
        DescribeEventDetailsFailedSetSchema,
        Type.Any({ description: 'Error messages for any events that could not be retrieved.' }),
      ]),
    ),
  },
  { ref: 'DescribeEventDetailsResponse' },
)

export type DescribeEventDetailsResponse = Static<typeof DescribeEventDetailsResponseSchema>

export const DescribeEventDetailsRequestSchema = Type.Object(
  {
    eventArns: Type.Intersect([
      EventArnListSchema,
      Type.Any({
        description:
          'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
      }),
    ]),
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventDetailsRequest' },
)

export type DescribeEventDetailsRequest = Static<typeof DescribeEventDetailsRequestSchema>

export const OrganizationEventDetailsSchema = Type.Object(
  {
    awsAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'The 12-digit Amazon Web Services account numbers that contains the affected entities.',
        }),
      ]),
    ),
    event: Type.Optional(EventSchema),
    eventDescription: Type.Optional(EventDescription2Schema),
    eventMetadata: Type.Optional(
      Type.Intersect([
        EventMetadataSchema,
        Type.Any({ description: 'Additional metadata about the event.' }),
      ]),
    ),
  },
  {
    ref: 'OrganizationEventDetails',
    description:
      'Detailed information about an event. A combination of an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a> object, an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventDescription.html">EventDescription</a> object, and additional metadata about the event. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation.',
  },
)

export type OrganizationEventDetails = Static<typeof OrganizationEventDetailsSchema>

export const DescribeEventDetailsForOrganizationSuccessfulSetSchema = Type.Array(
  OrganizationEventDetailsSchema,
  { ref: 'DescribeEventDetailsForOrganizationSuccessfulSet' },
)

export type DescribeEventDetailsForOrganizationSuccessfulSet = Static<
  typeof DescribeEventDetailsForOrganizationSuccessfulSetSchema
>

export const OrganizationEventDetailsErrorItemSchema = Type.Object(
  {
    awsAccountId: Type.Optional(
      Type.Intersect([
        AccountIdSchema,
        Type.Any({
          description:
            'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation can\'t find a specified event.',
        }),
      ]),
    ),
    eventArn: Type.Optional(
      Type.Intersect([
        EventArnSchema,
        Type.Any({
          description:
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
        }),
      ]),
    ),
    errorName: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'The name of the error.' })]),
    ),
    errorMessage: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>A message that describes the error.</p> <p>If you call the <code>DescribeEventDetailsForOrganization</code> operation and receive one of the following errors, follow the recommendations in the message:</p> <ul> <li> <p>We couldn't find a public event that matches your request. To find an event that is account specific, you must enter an Amazon Web Services account ID in the request.</p> </li> <li> <p>We couldn't find an account specific event for the specified Amazon Web Services account. To find an event that is public, you must enter a null value for the Amazon Web Services account ID in the request.</p> </li> <li> <p>Your Amazon Web Services account doesn't include the Amazon Web Services Support plan required to use the Health API. You must have either a Business, Enterprise On-Ramp, or Enterprise Support plan.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationEventDetailsErrorItem',
    description:
      'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation can\'t find a specified event.',
  },
)

export type OrganizationEventDetailsErrorItem = Static<
  typeof OrganizationEventDetailsErrorItemSchema
>

export const DescribeEventDetailsForOrganizationFailedSetSchema = Type.Array(
  OrganizationEventDetailsErrorItemSchema,
  { ref: 'DescribeEventDetailsForOrganizationFailedSet' },
)

export type DescribeEventDetailsForOrganizationFailedSet = Static<
  typeof DescribeEventDetailsForOrganizationFailedSetSchema
>

export const DescribeEventDetailsForOrganizationResponseSchema = Type.Object(
  {
    successfulSet: Type.Optional(
      Type.Intersect([
        DescribeEventDetailsForOrganizationSuccessfulSetSchema,
        Type.Any({ description: 'Information about the events that could be retrieved.' }),
      ]),
    ),
    failedSet: Type.Optional(
      Type.Intersect([
        DescribeEventDetailsForOrganizationFailedSetSchema,
        Type.Any({ description: 'Error messages for any events that could not be retrieved.' }),
      ]),
    ),
  },
  { ref: 'DescribeEventDetailsForOrganizationResponse' },
)

export type DescribeEventDetailsForOrganizationResponse = Static<
  typeof DescribeEventDetailsForOrganizationResponseSchema
>

export const OrganizationEventDetailFiltersListSchema = Type.Array(EventAccountFilterSchema, {
  ref: 'OrganizationEventDetailFiltersList',
  minItems: 1,
  maxItems: 10,
})

export type OrganizationEventDetailFiltersList = Static<
  typeof OrganizationEventDetailFiltersListSchema
>

export const DescribeEventDetailsForOrganizationRequestSchema = Type.Object(
  {
    organizationEventDetailFilters: Type.Intersect([
      OrganizationEventDetailFiltersListSchema,
      Type.Any({
        description:
          'A set of JSON elements that includes the <code>awsAccountId</code> and the <code>eventArn</code>.',
      }),
    ]),
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventDetailsForOrganizationRequest' },
)

export type DescribeEventDetailsForOrganizationRequest = Static<
  typeof DescribeEventDetailsForOrganizationRequestSchema
>

export const EventTypeSchema = Type.Object(
  {
    service: Type.Optional(
      Type.Intersect([
        ServiceSchema,
        Type.Any({
          description:
            'The Amazon Web Services service that is affected by the event. For example, <code>EC2</code>, <code>RDS</code>.',
        }),
      ]),
    ),
    code: Type.Optional(
      Type.Intersect([
        EventTypeCodeSchema,
        Type.Any({
          description:
            'The unique identifier for the event type. The format is <code>AWS_<i>SERVICE</i>_<i>DESCRIPTION</i> </code>; for example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
        }),
      ]),
    ),
    category: Type.Optional(
      Type.Intersect([
        EventTypeCategorySchema,
        Type.Any({
          description:
            "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
        }),
      ]),
    ),
  },
  {
    ref: 'EventType',
    description:
      '<p>Contains the metadata about a type of event that is reported by Health. The <code>EventType</code> shows the category, service, and the event type code of the event. For example, an <code>issue</code> might be the category, <code>EC2</code> the service, and <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code> the event type code.</p> <p>You can use the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventTypes.html">DescribeEventTypes</a> API operation to return this information about an event.</p> <p>You can also use the Amazon CloudWatch Events console to create a rule so that you can get notified or take action when Health delivers a specific event to your Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html">Monitor for Health events with Amazon CloudWatch Events</a> in the <i>Health User Guide</i>.</p>',
  },
)

export type EventType = Static<typeof EventTypeSchema>

export const EventTypeListSchema = Type.Array(EventTypeSchema, { ref: 'EventTypeList' })

export type EventTypeList = Static<typeof EventTypeListSchema>

export const DescribeEventTypesResponseSchema = Type.Object(
  {
    eventTypes: Type.Optional(
      Type.Intersect([
        EventTypeListSchema,
        Type.Any({
          description:
            'A list of event types that match the filter criteria. Event types have a category (<code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>), a service (for example, <code>EC2</code>, <code>RDS</code>, <code>DATAPIPELINE</code>, <code>BILLING</code>), and a code (in the format <code>AWS_<i>SERVICE</i>_<i>DESCRIPTION</i> </code>; for example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>).',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventTypesResponse' },
)

export type DescribeEventTypesResponse = Static<typeof DescribeEventTypesResponseSchema>

export const EventTypeCodeListSchema = Type.Array(EventTypeCodeSchema, {
  ref: 'EventTypeCodeList',
  minItems: 1,
  maxItems: 10,
})

export type EventTypeCodeList = Static<typeof EventTypeCodeListSchema>

export const EventTypeCategoryList2Schema = Type.Array(EventTypeCategorySchema, {
  ref: 'EventTypeCategoryList',
  minItems: 1,
  maxItems: 10,
})

export type EventTypeCategoryList2 = Static<typeof EventTypeCategoryList2Schema>

export const EventTypeFilterSchema = Type.Object(
  {
    eventTypeCodes: Type.Optional(
      Type.Intersect([
        EventTypeCodeListSchema,
        Type.Any({ description: 'A list of event type codes.' }),
      ]),
    ),
    services: Type.Optional(
      Type.Intersect([
        ServiceListSchema,
        Type.Any({
          description:
            'The Amazon Web Services services associated with the event. For example, <code>EC2</code>, <code>RDS</code>.',
        }),
      ]),
    ),
    eventTypeCategories: Type.Optional(
      Type.Intersect([
        EventTypeCategoryList2Schema,
        Type.Any({
          description:
            "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
        }),
      ]),
    ),
  },
  {
    ref: 'EventTypeFilter',
    description:
      'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventTypes.html">DescribeEventTypes</a> operation.',
  },
)

export type EventTypeFilter = Static<typeof EventTypeFilterSchema>

export const DescribeEventTypesRequestSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.Intersect([
        EventTypeFilterSchema,
        Type.Any({ description: 'Values to narrow the results returned.' }),
      ]),
    ),
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventTypesRequest' },
)

export type DescribeEventTypesRequest = Static<typeof DescribeEventTypesRequestSchema>

export const EventListSchema = Type.Array(EventSchema, { ref: 'EventList' })

export type EventList = Static<typeof EventListSchema>

export const DescribeEventsResponseSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Intersect([
        EventListSchema,
        Type.Any({ description: 'The events that match the specified filter criteria.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsResponse' },
)

export type DescribeEventsResponse = Static<typeof DescribeEventsResponseSchema>

export const DescribeEventsRequestSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.Intersect([
        EventFilterSchema,
        Type.Any({ description: 'Values to narrow the results returned.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
      ]),
    ),
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsRequest' },
)

export type DescribeEventsRequest = Static<typeof DescribeEventsRequestSchema>

export const OrganizationEventSchema = Type.Object(
  {
    arn: Type.Optional(
      Type.Intersect([
        EventArnSchema,
        Type.Any({
          description:
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
        }),
      ]),
    ),
    service: Type.Optional(
      Type.Intersect([
        ServiceSchema,
        Type.Any({
          description:
            'The Amazon Web Services service that is affected by the event, such as EC2 and RDS.',
        }),
      ]),
    ),
    eventTypeCode: Type.Optional(
      Type.Intersect([
        EventTypeCodeSchema,
        Type.Any({
          description:
            'The unique identifier for the event type. The format is <code>AWS_SERVICE_DESCRIPTION</code>. For example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
        }),
      ]),
    ),
    eventTypeCategory: Type.Optional(
      Type.Intersect([
        EventTypeCategorySchema,
        Type.Any({
          description:
            "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
        }),
      ]),
    ),
    eventScopeCode: Type.Optional(
      Type.Intersect([
        EventScopeCodeSchema,
        Type.Any({
          description:
            "<p>This parameter specifies if the Health event is a public Amazon Web Services service event or an account-specific event.</p> <ul> <li> <p>If the <code>eventScopeCode</code> value is <code>PUBLIC</code>, then the <code>affectedAccounts</code> value is always empty.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>ACCOUNT_SPECIFIC</code>, then the <code>affectedAccounts</code> value lists the affected Amazon Web Services accounts in your organization. For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts that use that service, those account IDs appear in the response.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>NONE</code>, then the <code>eventArn</code> that you specified in the request is invalid or doesn't exist.</p> </li> </ul>",
        }),
      ]),
    ),
    region: Type.Optional(
      Type.Intersect([
        RegionSchema,
        Type.Any({ description: 'The Amazon Web Services Region name of the event.' }),
      ]),
    ),
    startTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the event began.' }),
      ]),
    ),
    endTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the event ended.' }),
      ]),
    ),
    lastUpdatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The most recent date and time that the event was updated.' }),
      ]),
    ),
    statusCode: Type.Optional(
      Type.Intersect([
        EventStatusCodeSchema,
        Type.Any({
          description:
            'The most recent status of the event. Possible values are <code>open</code>, <code>closed</code>, and <code>upcoming</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'OrganizationEvent',
    description:
      'Summary information about an event, returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventsForOrganization.html">DescribeEventsForOrganization</a> operation.',
  },
)

export type OrganizationEvent = Static<typeof OrganizationEventSchema>

export const OrganizationEventListSchema = Type.Array(OrganizationEventSchema, {
  ref: 'OrganizationEventList',
})

export type OrganizationEventList = Static<typeof OrganizationEventListSchema>

export const DescribeEventsForOrganizationResponseSchema = Type.Object(
  {
    events: Type.Optional(
      Type.Intersect([
        OrganizationEventListSchema,
        Type.Any({ description: 'The events that match the specified filter criteria.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsForOrganizationResponse' },
)

export type DescribeEventsForOrganizationResponse = Static<
  typeof DescribeEventsForOrganizationResponseSchema
>

export const AwsAccountIdsListSchema = Type.Array(AccountIdSchema, {
  ref: 'awsAccountIdsList',
  minItems: 1,
  maxItems: 50,
})

export type AwsAccountIdsList = Static<typeof AwsAccountIdsListSchema>

export const OrganizationEventFilterSchema = Type.Object(
  {
    eventTypeCodes: Type.Optional(
      Type.Intersect([
        EventTypeList2Schema,
        Type.Any({
          description:
            'A list of unique identifiers for event types. For example, <code>"AWS_EC2_SYSTEM_MAINTENANCE_EVENT","AWS_RDS_MAINTENANCE_SCHEDULED".</code> ',
        }),
      ]),
    ),
    awsAccountIds: Type.Optional(
      Type.Intersect([
        AwsAccountIdsListSchema,
        Type.Any({
          description:
            'A list of 12-digit Amazon Web Services account numbers that contains the affected entities.',
        }),
      ]),
    ),
    services: Type.Optional(
      Type.Intersect([
        ServiceListSchema,
        Type.Any({
          description:
            'The Amazon Web Services services associated with the event. For example, <code>EC2</code>, <code>RDS</code>.',
        }),
      ]),
    ),
    regions: Type.Optional(
      Type.Intersect([
        RegionListSchema,
        Type.Any({ description: 'A list of Amazon Web Services Regions.' }),
      ]),
    ),
    startTime: Type.Optional(DateTimeRangeSchema),
    endTime: Type.Optional(DateTimeRangeSchema),
    lastUpdatedTime: Type.Optional(DateTimeRangeSchema),
    entityArns: Type.Optional(
      Type.Intersect([
        EntityArnListSchema,
        Type.Any({ description: 'A list of entity ARNs (unique identifiers).' }),
      ]),
    ),
    entityValues: Type.Optional(
      Type.Intersect([
        EntityValueListSchema,
        Type.Any({
          description:
            'A list of entity identifiers, such as EC2 instance IDs (i-34ab692e) or EBS volumes (vol-426ab23e).',
        }),
      ]),
    ),
    eventTypeCategories: Type.Optional(
      Type.Intersect([
        EventTypeCategoryListSchema,
        Type.Any({
          description:
            "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
        }),
      ]),
    ),
    eventStatusCodes: Type.Optional(
      Type.Intersect([
        EventStatusCodeListSchema,
        Type.Any({ description: 'A list of event status codes.' }),
      ]),
    ),
  },
  {
    ref: 'OrganizationEventFilter',
    description:
      'The values to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventsForOrganization.html">DescribeEventsForOrganization</a> operation.',
  },
)

export type OrganizationEventFilter = Static<typeof OrganizationEventFilterSchema>

export const DescribeEventsForOrganizationRequestSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.Intersect([
        OrganizationEventFilterSchema,
        Type.Any({ description: 'Values to narrow the results returned.' }),
      ]),
    ),
    nextToken: Type.Optional(
      Type.Intersect([
        NextTokenSchema,
        Type.Any({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
      ]),
    ),
    maxResults: Type.Optional(
      Type.Intersect([
        MaxResultsLowerRangeSchema,
        Type.Any({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
      ]),
    ),
    locale: Type.Optional(
      Type.Intersect([
        LocaleSchema,
        Type.Any({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeEventsForOrganizationRequest' },
)

export type DescribeEventsForOrganizationRequest = Static<
  typeof DescribeEventsForOrganizationRequestSchema
>

export const HealthServiceAccessStatusForOrganizationSchema = Type.String({
  ref: 'healthServiceAccessStatusForOrganization',
})

export type HealthServiceAccessStatusForOrganization = Static<
  typeof HealthServiceAccessStatusForOrganizationSchema
>

export const DescribeHealthServiceStatusForOrganizationResponseSchema = Type.Object(
  {
    healthServiceAccessStatusForOrganization: Type.Optional(
      Type.Intersect([
        HealthServiceAccessStatusForOrganizationSchema,
        Type.Any({
          description:
            '<p>Information about the status of enabling or disabling the Health organizational view feature in your organization.</p> <p>Valid values are <code>ENABLED | DISABLED | PENDING</code>. </p>',
        }),
      ]),
    ),
  },
  { ref: 'DescribeHealthServiceStatusForOrganizationResponse' },
)

export type DescribeHealthServiceStatusForOrganizationResponse = Static<
  typeof DescribeHealthServiceStatusForOrganizationResponseSchema
>

export const ConcurrentModificationExceptionSchema = Type.Any({
  ref: 'ConcurrentModificationException',
})

export type ConcurrentModificationException = Static<typeof ConcurrentModificationExceptionSchema>

export const MetadataKeySchema = Type.String({ ref: 'metadataKey', maxLength: 32766 })

export type MetadataKey = Static<typeof MetadataKeySchema>

export const TagKeySchema = Type.String({ ref: 'tagKey', pattern: '.{0,127}', maxLength: 127 })

export type TagKey = Static<typeof TagKeySchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
