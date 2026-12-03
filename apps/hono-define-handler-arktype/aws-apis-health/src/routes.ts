import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountIdSchema = type('string')
  .and(/^\S+$/)
  .narrow((data, ctx) => [...data].length <= 12 || ctx.mustBe('at most 12 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const AffectedAccountsListSchema = type(AccountIdSchema).array()

export type AffectedAccountsList = typeof AffectedAccountsListSchema.infer

export const EventScopeCodeSchema = type("'PUBLIC' | 'ACCOUNT_SPECIFIC' | 'NONE'")

export type EventScopeCode = typeof EventScopeCodeSchema.infer

export const NextTokenSchema = type('string')
  .and(/[a-zA-Z0-9=\/+_.-]{4,10000}/)
  .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
  .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))

export type NextToken = typeof NextTokenSchema.infer

export const DescribeAffectedAccountsForOrganizationResponseSchema = type({
  'affectedAccounts?': type(AffectedAccountsListSchema).and(
    type('unknown').describe('A JSON set of elements of the affected accounts.'),
  ),
  'eventScopeCode?': type(EventScopeCodeSchema).and(
    type('unknown').describe(
      "<p>This parameter specifies if the Health event is a public Amazon Web Services service event or an account-specific event.</p> <ul> <li> <p>If the <code>eventScopeCode</code> value is <code>PUBLIC</code>, then the <code>affectedAccounts</code> value is always empty.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>ACCOUNT_SPECIFIC</code>, then the <code>affectedAccounts</code> value lists the affected Amazon Web Services accounts in your organization. For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts that use that service, those account IDs appear in the response.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>NONE</code>, then the <code>eventArn</code> that you specified in the request is invalid or doesn't exist.</p> </li> </ul>",
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
})

export type DescribeAffectedAccountsForOrganizationResponse =
  typeof DescribeAffectedAccountsForOrganizationResponseSchema.infer

export const EventArnSchema = type('string')
  .and(/arn:aws(-[a-z]+(-[a-z]+)?)?:health:[^:]*:[^:]*:event(?:\/[\w-]+){3}/)
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type EventArn = typeof EventArnSchema.infer

export const MaxResultsSchema = type('number.integer >= 10 & number.integer <= 100')

export type MaxResults = typeof MaxResultsSchema.infer

export const DescribeAffectedAccountsForOrganizationRequestSchema = type({
  eventArn: type(EventArnSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
    ),
  ),
})

export type DescribeAffectedAccountsForOrganizationRequest =
  typeof DescribeAffectedAccountsForOrganizationRequestSchema.infer

export const InvalidPaginationTokenSchema = type('unknown')

export type InvalidPaginationToken = typeof InvalidPaginationTokenSchema.infer

export const EntityArnSchema = type('string')
  .and(/.{0,1600}/)
  .narrow((data, ctx) => [...data].length <= 1600 || ctx.mustBe('at most 1600 characters'))

export type EntityArn = typeof EntityArnSchema.infer

export const EntityValueSchema = type('string')
  .and(/.{0,1224}/)
  .narrow((data, ctx) => [...data].length <= 1224 || ctx.mustBe('at most 1224 characters'))

export type EntityValue = typeof EntityValueSchema.infer

export const EntityUrlSchema = type('string')

export type EntityUrl = typeof EntityUrlSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const EntityStatusCodeSchema = type("'IMPAIRED' | 'UNIMPAIRED' | 'UNKNOWN'")

export type EntityStatusCode = typeof EntityStatusCodeSchema.infer

export const TagValueSchema = type('string')
  .and(/.{0,255}/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSetSchema = type({ '[string]': TagValueSchema })

export type TagSet = typeof TagSetSchema.infer

export const AffectedEntitySchema = type({
  'entityArn?': type(EntityArnSchema).and(
    type('unknown').describe(
      'The unique identifier for the entity. Format: <code>arn:aws:health:<i>entity-region</i>:<i>aws-account</i>:entity/<i>entity-id</i> </code>. Example: <code>arn:aws:health:us-east-1:111222333444:entity/AVh5GGT7ul1arKr1sE1K</code> ',
    ),
  ),
  'eventArn?': type(EventArnSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
    ),
  ),
  'entityValue?': type(EntityValueSchema).and(
    type('unknown').describe('The ID of the affected entity.'),
  ),
  'entityUrl?': type(EntityUrlSchema).and(
    type('unknown').describe('The URL of the affected entity.'),
  ),
  'awsAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit Amazon Web Services account number that contains the affected entity.',
    ),
  ),
  'lastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The most recent time that the entity was updated.'),
  ),
  'statusCode?': type(EntityStatusCodeSchema).and(
    type('unknown').describe(
      'The most recent status of the entity affected by the event. The possible values are <code>IMPAIRED</code>, <code>UNIMPAIRED</code>, and <code>UNKNOWN</code>.',
    ),
  ),
  'tags?': type(TagSetSchema).and(
    type('unknown').describe(
      "<p>A map of entity tags attached to the affected entity.</p> <note> <p>Currently, the <code>tags</code> property isn't supported.</p> </note>",
    ),
  ),
}).describe('Information about an entity that is affected by a Health event.')

export type AffectedEntity = typeof AffectedEntitySchema.infer

export const EntityListSchema = type(AffectedEntitySchema).array()

export type EntityList = typeof EntityListSchema.infer

export const DescribeAffectedEntitiesResponseSchema = type({
  'entities?': type(EntityListSchema).and(
    type('unknown').describe('The entities that match the filter criteria.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
})

export type DescribeAffectedEntitiesResponse = typeof DescribeAffectedEntitiesResponseSchema.infer

export const EventArnListSchema = type(type(EventArnSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type EventArnList = typeof EventArnListSchema.infer

export const EntityArnListSchema = type(type(EntityArnSchema).array()).and(
  type('1 <= unknown[] <= 99'),
)

export type EntityArnList = typeof EntityArnListSchema.infer

export const EntityValueListSchema = type(type(EntityValueSchema).array()).and(
  type('1 <= unknown[] <= 99'),
)

export type EntityValueList = typeof EntityValueListSchema.infer

export const DateTimeRangeSchema = type({
  'from?': type(TimestampSchema).and(
    type('unknown').describe('The starting date and time of a time range.'),
  ),
  'to?': type(TimestampSchema).and(
    type('unknown').describe('The ending date and time of a time range.'),
  ),
}).describe(
  'A range of dates and times that is used by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventFilter.html">EventFilter</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EntityFilter.html">EntityFilter</a> objects. If <code>from</code> is set and <code>to</code> is set: match items where the timestamp (<code>startTime</code>, <code>endTime</code>, or <code>lastUpdatedTime</code>) is between <code>from</code> and <code>to</code> inclusive. If <code>from</code> is set and <code>to</code> is not set: match items where the timestamp value is equal to or after <code>from</code>. If <code>from</code> is not set and <code>to</code> is set: match items where the timestamp value is equal to or before <code>to</code>.',
)

export type DateTimeRange = typeof DateTimeRangeSchema.infer

export const DateTimeRangeListSchema = type(type(DateTimeRangeSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type DateTimeRangeList = typeof DateTimeRangeListSchema.infer

export const TagFilterSchema = type(type(TagSetSchema).array()).and(type('unknown[] <= 50'))

export type TagFilter = typeof TagFilterSchema.infer

export const EntityStatusCodeListSchema = type(type(EntityStatusCodeSchema).array()).and(
  type('1 <= unknown[] <= 3'),
)

export type EntityStatusCodeList = typeof EntityStatusCodeListSchema.infer

export const EntityFilterSchema = type({
  eventArns: type(EventArnListSchema).and(
    type('unknown').describe(
      'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
    ),
  ),
  'entityArns?': type(EntityArnListSchema).and(
    type('unknown').describe('A list of entity ARNs (unique identifiers).'),
  ),
  'entityValues?': type(EntityValueListSchema).and(
    type('unknown').describe('A list of IDs for affected entities.'),
  ),
  'lastUpdatedTimes?': type(DateTimeRangeListSchema).and(
    type('unknown').describe(
      'A list of the most recent dates and times that the entity was updated.',
    ),
  ),
  'tags?': type(TagFilterSchema).and(
    type('unknown').describe(
      "<p>A map of entity tags attached to the affected entity.</p> <note> <p>Currently, the <code>tags</code> property isn't supported.</p> </note>",
    ),
  ),
  'statusCodes?': type(EntityStatusCodeListSchema).and(
    type('unknown').describe(
      'A list of entity status codes (<code>IMPAIRED</code>, <code>UNIMPAIRED</code>, or <code>UNKNOWN</code>).',
    ),
  ),
}).describe(
  'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntities.html">DescribeAffectedEntities</a> operation.',
)

export type EntityFilter = typeof EntityFilterSchema.infer

export const LocaleSchema = type('string')
  .and(/.{2,256}/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Locale = typeof LocaleSchema.infer

export const DescribeAffectedEntitiesRequestSchema = type({
  filter: type(EntityFilterSchema).and(
    type('unknown').describe(
      'Values to narrow the results returned. At least one event ARN is required.',
    ),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
    ),
  ),
})

export type DescribeAffectedEntitiesRequest = typeof DescribeAffectedEntitiesRequestSchema.infer

export const UnsupportedLocaleSchema = type('unknown')

export type UnsupportedLocale = typeof UnsupportedLocaleSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const OrganizationAffectedEntitiesErrorItemSchema = type({
  'awsAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit Amazon Web Services account numbers that contains the affected entities.',
    ),
  ),
  'eventArn?': type(EventArnSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
    ),
  ),
  'errorName?': type(StringSchema).and(type('unknown').describe('The name of the error.')),
  'errorMessage?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier for the event type. The format is <code>AWS_SERVICE_DESCRIPTION</code>. For example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
    ),
  ),
}).describe(
  'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntitiesForOrganization.html">DescribeAffectedEntitiesForOrganization</a> operation can\'t find or process a specific entity.',
)

export type OrganizationAffectedEntitiesErrorItem =
  typeof OrganizationAffectedEntitiesErrorItemSchema.infer

export const DescribeAffectedEntitiesForOrganizationFailedSetSchema = type(
  OrganizationAffectedEntitiesErrorItemSchema,
).array()

export type DescribeAffectedEntitiesForOrganizationFailedSet =
  typeof DescribeAffectedEntitiesForOrganizationFailedSetSchema.infer

export const DescribeAffectedEntitiesForOrganizationResponseSchema = type({
  'entities?': type(EntityListSchema).and(
    type('unknown').describe(
      'A JSON set of elements including the <code>awsAccountId</code> and its <code>entityArn</code>, <code>entityValue</code> and its <code>entityArn</code>, <code>lastUpdatedTime</code>, and <code>statusCode</code>.',
    ),
  ),
  'failedSet?': type(DescribeAffectedEntitiesForOrganizationFailedSetSchema).and(
    type('unknown').describe(
      'A JSON set of elements of the failed response, including the <code>awsAccountId</code>, <code>errorMessage</code>, <code>errorName</code>, and <code>eventArn</code>.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
})

export type DescribeAffectedEntitiesForOrganizationResponse =
  typeof DescribeAffectedEntitiesForOrganizationResponseSchema.infer

export const EventAccountFilterSchema = type({
  eventArn: type(EventArnSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
    ),
  ),
  'awsAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit Amazon Web Services account numbers that contains the affected entities.',
    ),
  ),
}).describe(
  'The values used to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntitiesForOrganization.html">DescribeAffectedEntitiesForOrganization</a> operations.',
)

export type EventAccountFilter = typeof EventAccountFilterSchema.infer

export const OrganizationEntityFiltersListSchema = type(type(EventAccountFilterSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type OrganizationEntityFiltersList = typeof OrganizationEntityFiltersListSchema.infer

export const MaxResultsLowerRangeSchema = type('number.integer >= 1 & number.integer <= 100')

export type MaxResultsLowerRange = typeof MaxResultsLowerRangeSchema.infer

export const DescribeAffectedEntitiesForOrganizationRequestSchema = type({
  organizationEntityFilters: type(OrganizationEntityFiltersListSchema).and(
    type('unknown').describe(
      'A JSON set of elements including the <code>awsAccountId</code> and the <code>eventArn</code>.',
    ),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
  'maxResults?': type(MaxResultsLowerRangeSchema).and(
    type('unknown').describe(
      'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
    ),
  ),
})

export type DescribeAffectedEntitiesForOrganizationRequest =
  typeof DescribeAffectedEntitiesForOrganizationRequestSchema.infer

export const CountSchema = type('number.integer')

export type Count = typeof CountSchema.infer

export const EntityAggregateSchema = type({
  'eventArn?': type(EventArnSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
    ),
  ),
  'count?': type(CountSchema).and(
    type('unknown').describe(
      'The number of entities that match the criteria for the specified events.',
    ),
  ),
}).describe(
  'The number of entities that are affected by one or more events. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEntityAggregates.html">DescribeEntityAggregates</a> operation.',
)

export type EntityAggregate = typeof EntityAggregateSchema.infer

export const EntityAggregateListSchema = type(EntityAggregateSchema).array()

export type EntityAggregateList = typeof EntityAggregateListSchema.infer

export const DescribeEntityAggregatesResponseSchema = type({
  'entityAggregates?': type(EntityAggregateListSchema).and(
    type('unknown').describe(
      'The number of entities that are affected by each of the specified events.',
    ),
  ),
})

export type DescribeEntityAggregatesResponse = typeof DescribeEntityAggregatesResponseSchema.infer

export const EventArnsListSchema = type(type(EventArnSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type EventArnsList = typeof EventArnsListSchema.infer

export const DescribeEntityAggregatesRequestSchema = type({
  'eventArns?': type(EventArnsListSchema).and(
    type('unknown').describe(
      'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
    ),
  ),
})

export type DescribeEntityAggregatesRequest = typeof DescribeEntityAggregatesRequestSchema.infer

export const AggregateValueSchema = type('string')

export type AggregateValue = typeof AggregateValueSchema.infer

export const EventAggregateSchema = type({
  'aggregateValue?': type(AggregateValueSchema).and(
    type('unknown').describe('The issue type for the associated count.'),
  ),
  'count?': type(CountSchema).and(
    type('unknown').describe('The number of events of the associated issue type.'),
  ),
}).describe(
  'The number of events of each issue type. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventAggregates.html">DescribeEventAggregates</a> operation.',
)

export type EventAggregate = typeof EventAggregateSchema.infer

export const EventAggregateListSchema = type(EventAggregateSchema).array()

export type EventAggregateList = typeof EventAggregateListSchema.infer

export const DescribeEventAggregatesResponseSchema = type({
  'eventAggregates?': type(EventAggregateListSchema).and(
    type('unknown').describe(
      'The number of events in each category that meet the optional filter criteria.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
})

export type DescribeEventAggregatesResponse = typeof DescribeEventAggregatesResponseSchema.infer

export const EventType2Schema = type('string')
  .and(/[^:\/]{3,100}/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type EventType2 = typeof EventType2Schema.infer

export const EventTypeList2Schema = type(type(EventType2Schema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type EventTypeList2 = typeof EventTypeList2Schema.infer

export const ServiceSchema = type('string')
  .and(/[^:\/]{2,30}/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))

export type Service = typeof ServiceSchema.infer

export const ServiceListSchema = type(type(ServiceSchema).array()).and(type('1 <= unknown[] <= 10'))

export type ServiceList = typeof ServiceListSchema.infer

export const RegionSchema = type('string')
  .and(/[^:\/]{2,25}/)
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))

export type Region = typeof RegionSchema.infer

export const RegionListSchema = type(type(RegionSchema).array()).and(type('1 <= unknown[] <= 10'))

export type RegionList = typeof RegionListSchema.infer

export const AvailabilityZoneSchema = type('string')
  .and(/[a-z]{2}\-[0-9a-z\-]{4,16}/)
  .narrow((data, ctx) => [...data].length >= 6 || ctx.mustBe('at least 6 characters'))
  .narrow((data, ctx) => [...data].length <= 18 || ctx.mustBe('at most 18 characters'))

export type AvailabilityZone = typeof AvailabilityZoneSchema.infer

export const AvailabilityZonesSchema = type(AvailabilityZoneSchema).array()

export type AvailabilityZones = typeof AvailabilityZonesSchema.infer

export const EventTypeCategorySchema = type(
  "'issue' | 'accountNotification' | 'scheduledChange' | 'investigation'",
)

export type EventTypeCategory = typeof EventTypeCategorySchema.infer

export const EventTypeCategoryListSchema = type(type(EventTypeCategorySchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type EventTypeCategoryList = typeof EventTypeCategoryListSchema.infer

export const EventStatusCodeSchema = type("'open' | 'closed' | 'upcoming'")

export type EventStatusCode = typeof EventStatusCodeSchema.infer

export const EventStatusCodeListSchema = type(type(EventStatusCodeSchema).array()).and(
  type('1 <= unknown[] <= 6'),
)

export type EventStatusCodeList = typeof EventStatusCodeListSchema.infer

export const EventFilterSchema = type({
  'eventArns?': type(EventArnListSchema).and(
    type('unknown').describe(
      'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
    ),
  ),
  'eventTypeCodes?': type(EventTypeList2Schema).and(
    type('unknown').describe(
      'A list of unique identifiers for event types. For example, <code>"AWS_EC2_SYSTEM_MAINTENANCE_EVENT","AWS_RDS_MAINTENANCE_SCHEDULED".</code> ',
    ),
  ),
  'services?': type(ServiceListSchema).and(
    type('unknown').describe(
      'The Amazon Web Services services associated with the event. For example, <code>EC2</code>, <code>RDS</code>.',
    ),
  ),
  'regions?': type(RegionListSchema).and(
    type('unknown').describe('A list of Amazon Web Services Regions.'),
  ),
  'availabilityZones?': type(AvailabilityZonesSchema).and(
    type('unknown').describe('A list of Amazon Web Services Availability Zones.'),
  ),
  'startTimes?': type(DateTimeRangeListSchema).and(
    type('unknown').describe('A list of dates and times that the event began.'),
  ),
  'endTimes?': type(DateTimeRangeListSchema).and(
    type('unknown').describe('A list of dates and times that the event ended.'),
  ),
  'lastUpdatedTimes?': type(DateTimeRangeListSchema).and(
    type('unknown').describe('A list of dates and times that the event was last updated.'),
  ),
  'entityArns?': type(EntityArnListSchema).and(
    type('unknown').describe('A list of entity ARNs (unique identifiers).'),
  ),
  'entityValues?': type(EntityValueListSchema).and(
    type('unknown').describe(
      'A list of entity identifiers, such as EC2 instance IDs (<code>i-34ab692e</code>) or EBS volumes (<code>vol-426ab23e</code>).',
    ),
  ),
  'eventTypeCategories?': type(EventTypeCategoryListSchema).and(
    type('unknown').describe(
      "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
    ),
  ),
  'tags?': type(TagFilterSchema).and(
    type('unknown').describe(
      "<p>A map of entity tags attached to the affected entity.</p> <note> <p>Currently, the <code>tags</code> property isn't supported.</p> </note>",
    ),
  ),
  'eventStatusCodes?': type(EventStatusCodeListSchema).and(
    type('unknown').describe('A list of event status codes.'),
  ),
}).describe(
  'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventAggregates.html">DescribeEventAggregates</a> operations.',
)

export type EventFilter = typeof EventFilterSchema.infer

export const EventAggregateFieldSchema = type("'eventTypeCategory'")

export type EventAggregateField = typeof EventAggregateFieldSchema.infer

export const DescribeEventAggregatesRequestSchema = type({
  'filter?': type(EventFilterSchema).and(
    type('unknown').describe('Values to narrow the results returned.'),
  ),
  aggregateField: type(EventAggregateFieldSchema).and(
    type('unknown').describe(
      'The only currently supported value is <code>eventTypeCategory</code>.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
})

export type DescribeEventAggregatesRequest = typeof DescribeEventAggregatesRequestSchema.infer

export const EventTypeCodeSchema = type('string')
  .and(/[a-zA-Z0-9\_\-]{3,100}/)
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))

export type EventTypeCode = typeof EventTypeCodeSchema.infer

export const EventSchema = type({
  'arn?': type(EventArnSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
    ),
  ),
  'service?': type(ServiceSchema).and(
    type('unknown').describe(
      'The Amazon Web Services service that is affected by the event. For example, <code>EC2</code>, <code>RDS</code>.',
    ),
  ),
  'eventTypeCode?': type(EventTypeCodeSchema).and(
    type('unknown').describe(
      'The unique identifier for the event type. The format is <code>AWS_<i>SERVICE</i>_<i>DESCRIPTION</i> </code>; for example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
    ),
  ),
  'eventTypeCategory?': type(EventTypeCategorySchema).and(
    type('unknown').describe(
      "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
    ),
  ),
  'region?': type(RegionSchema).and(
    type('unknown').describe('The Amazon Web Services Region name of the event.'),
  ),
  'availabilityZone?': type(AvailabilityZoneSchema).and(
    type('unknown').describe(
      'The Amazon Web Services Availability Zone of the event. For example, us-east-1a.',
    ),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the event began.'),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the event ended.'),
  ),
  'lastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The most recent date and time that the event was updated.'),
  ),
  'statusCode?': type(EventStatusCodeSchema).and(
    type('unknown').describe(
      'The most recent status of the event. Possible values are <code>open</code>, <code>closed</code>, and <code>upcoming</code>.',
    ),
  ),
  'eventScopeCode?': type(EventScopeCodeSchema).and(
    type('unknown').describe(
      "<p>This parameter specifies if the Health event is a public Amazon Web Services service event or an account-specific event.</p> <ul> <li> <p>If the <code>eventScopeCode</code> value is <code>PUBLIC</code>, then the <code>affectedAccounts</code> value is always empty.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>ACCOUNT_SPECIFIC</code>, then the <code>affectedAccounts</code> value lists the affected Amazon Web Services accounts in your organization. For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts that use that service, those account IDs appear in the response.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>NONE</code>, then the <code>eventArn</code> that you specified in the request is invalid or doesn't exist.</p> </li> </ul>",
    ),
  ),
}).describe(
  '<p>Summary information about an Health event.</p> <p>Health events can be public or account-specific:</p> <ul> <li> <p> <i>Public events</i> might be service events that are not specific to an Amazon Web Services account. For example, if there is an issue with an Amazon Web Services Region, Health provides information about the event, even if you don\'t use services or resources in that Region.</p> </li> <li> <p> <i>Account-specific</i> events are specific to either your Amazon Web Services account or an account in your organization. For example, if there\'s an issue with Amazon Elastic Compute Cloud in a Region that you use, Health provides information about the event and the affected resources in the account.</p> </li> </ul> <p>You can determine if an event is public or account-specific by using the <code>eventScopeCode</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html#AWSHealth-Type-Event-eventScopeCode">eventScopeCode</a>.</p>',
)

export type Event = typeof EventSchema.infer

export const EventDescriptionSchema = type('string')

export type EventDescription = typeof EventDescriptionSchema.infer

export const EventDescription2Schema = type({
  'latestDescription?': type(EventDescriptionSchema).and(
    type('unknown').describe('The most recent description of the event.'),
  ),
}).describe(
  'The detailed description of the event. Included in the information returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation.',
)

export type EventDescription2 = typeof EventDescription2Schema.infer

export const MetadataValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 32766 || ctx.mustBe('at most 32766 characters'),
)

export type MetadataValue = typeof MetadataValueSchema.infer

export const EventMetadataSchema = type({ '[string]': MetadataValueSchema })

export type EventMetadata = typeof EventMetadataSchema.infer

export const EventDetailsSchema = type({
  'event?': type(EventSchema).and(type('unknown').describe('Summary information about the event.')),
  'eventDescription?': type(EventDescription2Schema).and(
    type('unknown').describe('The most recent description of the event.'),
  ),
  'eventMetadata?': type(EventMetadataSchema).and(
    type('unknown').describe('Additional metadata about the event.'),
  ),
}).describe(
  'Detailed information about an event. A combination of an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a> object, an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventDescription.html">EventDescription</a> object, and additional metadata about the event. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation.',
)

export type EventDetails = typeof EventDetailsSchema.infer

export const DescribeEventDetailsSuccessfulSetSchema = type(EventDetailsSchema).array()

export type DescribeEventDetailsSuccessfulSet = typeof DescribeEventDetailsSuccessfulSetSchema.infer

export const EventDetailsErrorItemSchema = type({
  'eventArn?': type(EventArnSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
    ),
  ),
  'errorName?': type(StringSchema).and(type('unknown').describe('The name of the error.')),
  'errorMessage?': type(StringSchema).and(
    type('unknown').describe('A message that describes the error.'),
  ),
}).describe(
  'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation can\'t find a specified event.',
)

export type EventDetailsErrorItem = typeof EventDetailsErrorItemSchema.infer

export const DescribeEventDetailsFailedSetSchema = type(EventDetailsErrorItemSchema).array()

export type DescribeEventDetailsFailedSet = typeof DescribeEventDetailsFailedSetSchema.infer

export const DescribeEventDetailsResponseSchema = type({
  'successfulSet?': type(DescribeEventDetailsSuccessfulSetSchema).and(
    type('unknown').describe('Information about the events that could be retrieved.'),
  ),
  'failedSet?': type(DescribeEventDetailsFailedSetSchema).and(
    type('unknown').describe('Error messages for any events that could not be retrieved.'),
  ),
})

export type DescribeEventDetailsResponse = typeof DescribeEventDetailsResponseSchema.infer

export const DescribeEventDetailsRequestSchema = type({
  eventArns: type(EventArnListSchema).and(
    type('unknown').describe(
      'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
    ),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
    ),
  ),
})

export type DescribeEventDetailsRequest = typeof DescribeEventDetailsRequestSchema.infer

export const OrganizationEventDetailsSchema = type({
  'awsAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'The 12-digit Amazon Web Services account numbers that contains the affected entities.',
    ),
  ),
  'event?': EventSchema,
  'eventDescription?': EventDescription2Schema,
  'eventMetadata?': type(EventMetadataSchema).and(
    type('unknown').describe('Additional metadata about the event.'),
  ),
}).describe(
  'Detailed information about an event. A combination of an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a> object, an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventDescription.html">EventDescription</a> object, and additional metadata about the event. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation.',
)

export type OrganizationEventDetails = typeof OrganizationEventDetailsSchema.infer

export const DescribeEventDetailsForOrganizationSuccessfulSetSchema = type(
  OrganizationEventDetailsSchema,
).array()

export type DescribeEventDetailsForOrganizationSuccessfulSet =
  typeof DescribeEventDetailsForOrganizationSuccessfulSetSchema.infer

export const OrganizationEventDetailsErrorItemSchema = type({
  'awsAccountId?': type(AccountIdSchema).and(
    type('unknown').describe(
      'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation can\'t find a specified event.',
    ),
  ),
  'eventArn?': type(EventArnSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
    ),
  ),
  'errorName?': type(StringSchema).and(type('unknown').describe('The name of the error.')),
  'errorMessage?': type(StringSchema).and(
    type('unknown').describe(
      "<p>A message that describes the error.</p> <p>If you call the <code>DescribeEventDetailsForOrganization</code> operation and receive one of the following errors, follow the recommendations in the message:</p> <ul> <li> <p>We couldn't find a public event that matches your request. To find an event that is account specific, you must enter an Amazon Web Services account ID in the request.</p> </li> <li> <p>We couldn't find an account specific event for the specified Amazon Web Services account. To find an event that is public, you must enter a null value for the Amazon Web Services account ID in the request.</p> </li> <li> <p>Your Amazon Web Services account doesn't include the Amazon Web Services Support plan required to use the Health API. You must have either a Business, Enterprise On-Ramp, or Enterprise Support plan.</p> </li> </ul>",
    ),
  ),
}).describe(
  'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation can\'t find a specified event.',
)

export type OrganizationEventDetailsErrorItem = typeof OrganizationEventDetailsErrorItemSchema.infer

export const DescribeEventDetailsForOrganizationFailedSetSchema = type(
  OrganizationEventDetailsErrorItemSchema,
).array()

export type DescribeEventDetailsForOrganizationFailedSet =
  typeof DescribeEventDetailsForOrganizationFailedSetSchema.infer

export const DescribeEventDetailsForOrganizationResponseSchema = type({
  'successfulSet?': type(DescribeEventDetailsForOrganizationSuccessfulSetSchema).and(
    type('unknown').describe('Information about the events that could be retrieved.'),
  ),
  'failedSet?': type(DescribeEventDetailsForOrganizationFailedSetSchema).and(
    type('unknown').describe('Error messages for any events that could not be retrieved.'),
  ),
})

export type DescribeEventDetailsForOrganizationResponse =
  typeof DescribeEventDetailsForOrganizationResponseSchema.infer

export const OrganizationEventDetailFiltersListSchema = type(
  type(EventAccountFilterSchema).array(),
).and(type('1 <= unknown[] <= 10'))

export type OrganizationEventDetailFiltersList =
  typeof OrganizationEventDetailFiltersListSchema.infer

export const DescribeEventDetailsForOrganizationRequestSchema = type({
  organizationEventDetailFilters: type(OrganizationEventDetailFiltersListSchema).and(
    type('unknown').describe(
      'A set of JSON elements that includes the <code>awsAccountId</code> and the <code>eventArn</code>.',
    ),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
    ),
  ),
})

export type DescribeEventDetailsForOrganizationRequest =
  typeof DescribeEventDetailsForOrganizationRequestSchema.infer

export const EventTypeSchema = type({
  'service?': type(ServiceSchema).and(
    type('unknown').describe(
      'The Amazon Web Services service that is affected by the event. For example, <code>EC2</code>, <code>RDS</code>.',
    ),
  ),
  'code?': type(EventTypeCodeSchema).and(
    type('unknown').describe(
      'The unique identifier for the event type. The format is <code>AWS_<i>SERVICE</i>_<i>DESCRIPTION</i> </code>; for example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
    ),
  ),
  'category?': type(EventTypeCategorySchema).and(
    type('unknown').describe(
      "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
    ),
  ),
}).describe(
  '<p>Contains the metadata about a type of event that is reported by Health. The <code>EventType</code> shows the category, service, and the event type code of the event. For example, an <code>issue</code> might be the category, <code>EC2</code> the service, and <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code> the event type code.</p> <p>You can use the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventTypes.html">DescribeEventTypes</a> API operation to return this information about an event.</p> <p>You can also use the Amazon CloudWatch Events console to create a rule so that you can get notified or take action when Health delivers a specific event to your Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html">Monitor for Health events with Amazon CloudWatch Events</a> in the <i>Health User Guide</i>.</p>',
)

export type EventType = typeof EventTypeSchema.infer

export const EventTypeListSchema = type(EventTypeSchema).array()

export type EventTypeList = typeof EventTypeListSchema.infer

export const DescribeEventTypesResponseSchema = type({
  'eventTypes?': type(EventTypeListSchema).and(
    type('unknown').describe(
      'A list of event types that match the filter criteria. Event types have a category (<code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>), a service (for example, <code>EC2</code>, <code>RDS</code>, <code>DATAPIPELINE</code>, <code>BILLING</code>), and a code (in the format <code>AWS_<i>SERVICE</i>_<i>DESCRIPTION</i> </code>; for example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>).',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
})

export type DescribeEventTypesResponse = typeof DescribeEventTypesResponseSchema.infer

export const EventTypeCodeListSchema = type(type(EventTypeCodeSchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type EventTypeCodeList = typeof EventTypeCodeListSchema.infer

export const EventTypeCategoryList2Schema = type(type(EventTypeCategorySchema).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type EventTypeCategoryList2 = typeof EventTypeCategoryList2Schema.infer

export const EventTypeFilterSchema = type({
  'eventTypeCodes?': type(EventTypeCodeListSchema).and(
    type('unknown').describe('A list of event type codes.'),
  ),
  'services?': type(ServiceListSchema).and(
    type('unknown').describe(
      'The Amazon Web Services services associated with the event. For example, <code>EC2</code>, <code>RDS</code>.',
    ),
  ),
  'eventTypeCategories?': type(EventTypeCategoryList2Schema).and(
    type('unknown').describe(
      "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
    ),
  ),
}).describe(
  'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventTypes.html">DescribeEventTypes</a> operation.',
)

export type EventTypeFilter = typeof EventTypeFilterSchema.infer

export const DescribeEventTypesRequestSchema = type({
  'filter?': type(EventTypeFilterSchema).and(
    type('unknown').describe('Values to narrow the results returned.'),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
    ),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
    ),
  ),
})

export type DescribeEventTypesRequest = typeof DescribeEventTypesRequestSchema.infer

export const EventListSchema = type(EventSchema).array()

export type EventList = typeof EventListSchema.infer

export const DescribeEventsResponseSchema = type({
  'events?': type(EventListSchema).and(
    type('unknown').describe('The events that match the specified filter criteria.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
})

export type DescribeEventsResponse = typeof DescribeEventsResponseSchema.infer

export const DescribeEventsRequestSchema = type({
  'filter?': type(EventFilterSchema).and(
    type('unknown').describe('Values to narrow the results returned.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
  'maxResults?': type(MaxResultsSchema).and(
    type('unknown').describe(
      'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
    ),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
    ),
  ),
})

export type DescribeEventsRequest = typeof DescribeEventsRequestSchema.infer

export const OrganizationEventSchema = type({
  'arn?': type(EventArnSchema).and(
    type('unknown').describe(
      '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
    ),
  ),
  'service?': type(ServiceSchema).and(
    type('unknown').describe(
      'The Amazon Web Services service that is affected by the event, such as EC2 and RDS.',
    ),
  ),
  'eventTypeCode?': type(EventTypeCodeSchema).and(
    type('unknown').describe(
      'The unique identifier for the event type. The format is <code>AWS_SERVICE_DESCRIPTION</code>. For example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
    ),
  ),
  'eventTypeCategory?': type(EventTypeCategorySchema).and(
    type('unknown').describe(
      "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
    ),
  ),
  'eventScopeCode?': type(EventScopeCodeSchema).and(
    type('unknown').describe(
      "<p>This parameter specifies if the Health event is a public Amazon Web Services service event or an account-specific event.</p> <ul> <li> <p>If the <code>eventScopeCode</code> value is <code>PUBLIC</code>, then the <code>affectedAccounts</code> value is always empty.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>ACCOUNT_SPECIFIC</code>, then the <code>affectedAccounts</code> value lists the affected Amazon Web Services accounts in your organization. For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts that use that service, those account IDs appear in the response.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>NONE</code>, then the <code>eventArn</code> that you specified in the request is invalid or doesn't exist.</p> </li> </ul>",
    ),
  ),
  'region?': type(RegionSchema).and(
    type('unknown').describe('The Amazon Web Services Region name of the event.'),
  ),
  'startTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the event began.'),
  ),
  'endTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the event ended.'),
  ),
  'lastUpdatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The most recent date and time that the event was updated.'),
  ),
  'statusCode?': type(EventStatusCodeSchema).and(
    type('unknown').describe(
      'The most recent status of the event. Possible values are <code>open</code>, <code>closed</code>, and <code>upcoming</code>.',
    ),
  ),
}).describe(
  'Summary information about an event, returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventsForOrganization.html">DescribeEventsForOrganization</a> operation.',
)

export type OrganizationEvent = typeof OrganizationEventSchema.infer

export const OrganizationEventListSchema = type(OrganizationEventSchema).array()

export type OrganizationEventList = typeof OrganizationEventListSchema.infer

export const DescribeEventsForOrganizationResponseSchema = type({
  'events?': type(OrganizationEventListSchema).and(
    type('unknown').describe('The events that match the specified filter criteria.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
})

export type DescribeEventsForOrganizationResponse =
  typeof DescribeEventsForOrganizationResponseSchema.infer

export const AwsAccountIdsListSchema = type(type(AccountIdSchema).array()).and(
  type('1 <= unknown[] <= 50'),
)

export type AwsAccountIdsList = typeof AwsAccountIdsListSchema.infer

export const OrganizationEventFilterSchema = type({
  'eventTypeCodes?': type(EventTypeList2Schema).and(
    type('unknown').describe(
      'A list of unique identifiers for event types. For example, <code>"AWS_EC2_SYSTEM_MAINTENANCE_EVENT","AWS_RDS_MAINTENANCE_SCHEDULED".</code> ',
    ),
  ),
  'awsAccountIds?': type(AwsAccountIdsListSchema).and(
    type('unknown').describe(
      'A list of 12-digit Amazon Web Services account numbers that contains the affected entities.',
    ),
  ),
  'services?': type(ServiceListSchema).and(
    type('unknown').describe(
      'The Amazon Web Services services associated with the event. For example, <code>EC2</code>, <code>RDS</code>.',
    ),
  ),
  'regions?': type(RegionListSchema).and(
    type('unknown').describe('A list of Amazon Web Services Regions.'),
  ),
  'startTime?': DateTimeRangeSchema,
  'endTime?': DateTimeRangeSchema,
  'lastUpdatedTime?': DateTimeRangeSchema,
  'entityArns?': type(EntityArnListSchema).and(
    type('unknown').describe('A list of entity ARNs (unique identifiers).'),
  ),
  'entityValues?': type(EntityValueListSchema).and(
    type('unknown').describe(
      'A list of entity identifiers, such as EC2 instance IDs (i-34ab692e) or EBS volumes (vol-426ab23e).',
    ),
  ),
  'eventTypeCategories?': type(EventTypeCategoryListSchema).and(
    type('unknown').describe(
      "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
    ),
  ),
  'eventStatusCodes?': type(EventStatusCodeListSchema).and(
    type('unknown').describe('A list of event status codes.'),
  ),
}).describe(
  'The values to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventsForOrganization.html">DescribeEventsForOrganization</a> operation.',
)

export type OrganizationEventFilter = typeof OrganizationEventFilterSchema.infer

export const DescribeEventsForOrganizationRequestSchema = type({
  'filter?': type(OrganizationEventFilterSchema).and(
    type('unknown').describe('Values to narrow the results returned.'),
  ),
  'nextToken?': type(NextTokenSchema).and(
    type('unknown').describe(
      'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
    ),
  ),
  'maxResults?': type(MaxResultsLowerRangeSchema).and(
    type('unknown').describe(
      'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
    ),
  ),
  'locale?': type(LocaleSchema).and(
    type('unknown').describe(
      'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
    ),
  ),
})

export type DescribeEventsForOrganizationRequest =
  typeof DescribeEventsForOrganizationRequestSchema.infer

export const HealthServiceAccessStatusForOrganizationSchema = type('string')

export type HealthServiceAccessStatusForOrganization =
  typeof HealthServiceAccessStatusForOrganizationSchema.infer

export const DescribeHealthServiceStatusForOrganizationResponseSchema = type({
  'healthServiceAccessStatusForOrganization?': type(
    HealthServiceAccessStatusForOrganizationSchema,
  ).and(
    type('unknown').describe(
      '<p>Information about the status of enabling or disabling the Health organizational view feature in your organization.</p> <p>Valid values are <code>ENABLED | DISABLED | PENDING</code>. </p>',
    ),
  ),
})

export type DescribeHealthServiceStatusForOrganizationResponse =
  typeof DescribeHealthServiceStatusForOrganizationResponseSchema.infer

export const ConcurrentModificationExceptionSchema = type('unknown')

export type ConcurrentModificationException = typeof ConcurrentModificationExceptionSchema.infer

export const MetadataKeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 32766 || ctx.mustBe('at most 32766 characters'),
)

export type MetadataKey = typeof MetadataKeySchema.infer

export const TagKeySchema = type('string')
  .and(/.{0,127}/)
  .narrow((data, ctx) => [...data].length <= 127 || ctx.mustBe('at most 127 characters'))

export type TagKey = typeof TagKeySchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationHandler =
  defineHandler({
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSHealth_20160804.DescribeAffectedAccountsForOrganization'",
      })['~standard'],
    },
    json: { '~standard': DescribeAffectedAccountsForOrganizationRequestSchema['~standard'] },
    response: { '~standard': DescribeAffectedAccountsForOrganizationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHealth_20160804.DescribeAffectedEntities'",
    })['~standard'],
  },
  json: { '~standard': DescribeAffectedEntitiesRequestSchema['~standard'] },
  response: { '~standard': DescribeAffectedEntitiesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationHandler =
  defineHandler({
    query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSHealth_20160804.DescribeAffectedEntitiesForOrganization'",
      })['~standard'],
    },
    json: { '~standard': DescribeAffectedEntitiesForOrganizationRequestSchema['~standard'] },
    response: { '~standard': DescribeAffectedEntitiesForOrganizationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSHealth20160804DescribeEntityAggregatesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHealth_20160804.DescribeEntityAggregates'",
    })['~standard'],
  },
  json: { '~standard': DescribeEntityAggregatesRequestSchema['~standard'] },
  response: { '~standard': DescribeEntityAggregatesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSHealth20160804DescribeEventAggregatesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHealth_20160804.DescribeEventAggregates'",
    })['~standard'],
  },
  json: { '~standard': DescribeEventAggregatesRequestSchema['~standard'] },
  response: { '~standard': DescribeEventAggregatesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSHealth20160804DescribeEventDetailsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHealth_20160804.DescribeEventDetails'",
    })['~standard'],
  },
  json: { '~standard': DescribeEventDetailsRequestSchema['~standard'] },
  response: { '~standard': DescribeEventDetailsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSHealth_20160804.DescribeEventDetailsForOrganization'",
      })['~standard'],
    },
    json: { '~standard': DescribeEventDetailsForOrganizationRequestSchema['~standard'] },
    response: { '~standard': DescribeEventDetailsForOrganizationResponseSchema['~standard'] },
  })

export const postXAmzTargetAWSHealth20160804DescribeEventTypesHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHealth_20160804.DescribeEventTypes'",
    })['~standard'],
  },
  json: { '~standard': DescribeEventTypesRequestSchema['~standard'] },
  response: { '~standard': DescribeEventTypesResponseSchema['~standard'] },
})

export const postXAmzTargetAWSHealth20160804DescribeEventsHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHealth_20160804.DescribeEvents'",
    })['~standard'],
  },
  json: { '~standard': DescribeEventsRequestSchema['~standard'] },
  response: { '~standard': DescribeEventsResponseSchema['~standard'] },
})

export const postXAmzTargetAWSHealth20160804DescribeEventsForOrganizationHandler = defineHandler({
  query: { '~standard': type({ 'maxResults?': 'string', 'nextToken?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSHealth_20160804.DescribeEventsForOrganization'",
    })['~standard'],
  },
  json: { '~standard': DescribeEventsForOrganizationRequestSchema['~standard'] },
  response: { '~standard': DescribeEventsForOrganizationResponseSchema['~standard'] },
})

export const postXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSHealth_20160804.DescribeHealthServiceStatusForOrganization'",
      })['~standard'],
    },
    response: {
      '~standard': DescribeHealthServiceStatusForOrganizationResponseSchema['~standard'],
    },
  })

export const postXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSHealth_20160804.DisableHealthServiceAccessForOrganization'",
      })['~standard'],
    },
  })

export const postXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'AWSHealth_20160804.EnableHealthServiceAccessForOrganization'",
      })['~standard'],
    },
  })
