import { t } from 'elysia'

export const AccountIdSchema = t.String({ pattern: '^\\S+$', maxLength: 12 })

export const AffectedAccountsListSchema = t.Array(AccountIdSchema)

export const EventScopeCodeSchema = t.UnionEnum(['PUBLIC', 'ACCOUNT_SPECIFIC', 'NONE'], {
  default: undefined,
})

export const NextTokenSchema = t.String({
  pattern: '[a-zA-Z0-9=/+_.-]{4,10000}',
  minLength: 4,
  maxLength: 10000,
})

export const DescribeAffectedAccountsForOrganizationResponseSchema = t.Object({
  affectedAccounts: t.Optional(t.Intersect([AffectedAccountsListSchema, t.Unknown()])),
  eventScopeCode: t.Optional(t.Intersect([EventScopeCodeSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EventArnSchema = t.String({
  pattern: 'arn:aws(-[a-z]+(-[a-z]+)?)?:health:[^:]*:[^:]*:event(?:/[\\w-]+){3}',
  maxLength: 1600,
})

export const MaxResultsSchema = t.Integer({ minimum: 10, maximum: 100 })

export const DescribeAffectedAccountsForOrganizationRequestSchema = t.Object(
  {
    eventArn: t.Intersect([EventArnSchema, t.Unknown()]),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeAffectedAccountsForOrganizationRequest' },
)

export const InvalidPaginationTokenSchema = t.Unknown()

export const EntityArnSchema = t.String({ pattern: '.{0,1600}', maxLength: 1600 })

export const EntityValueSchema = t.String({ pattern: '.{0,1224}', maxLength: 1224 })

export const EntityUrlSchema = t.String()

export const TimestampSchema = t.Date()

export const EntityStatusCodeSchema = t.UnionEnum(['IMPAIRED', 'UNIMPAIRED', 'UNKNOWN'], {
  default: undefined,
})

export const TagValueSchema = t.String({ pattern: '.{0,255}', maxLength: 255 })

export const TagSetSchema = t.Record(t.String(), TagValueSchema, { maxProperties: 50 })

export const AffectedEntitySchema = t.Object(
  {
    entityArn: t.Optional(t.Intersect([EntityArnSchema, t.Unknown()])),
    eventArn: t.Optional(t.Intersect([EventArnSchema, t.Unknown()])),
    entityValue: t.Optional(t.Intersect([EntityValueSchema, t.Unknown()])),
    entityUrl: t.Optional(t.Intersect([EntityUrlSchema, t.Unknown()])),
    awsAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([EntityStatusCodeSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagSetSchema, t.Unknown()])),
  },
  { description: 'Information about an entity that is affected by a Health event.' },
)

export const EntityListSchema = t.Array(AffectedEntitySchema)

export const DescribeAffectedEntitiesResponseSchema = t.Object({
  entities: t.Optional(t.Intersect([EntityListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EventArnListSchema = t.Array(EventArnSchema, { minItems: 1, maxItems: 10 })

export const EntityArnListSchema = t.Array(EntityArnSchema, { minItems: 1, maxItems: 99 })

export const EntityValueListSchema = t.Array(EntityValueSchema, { minItems: 1, maxItems: 99 })

export const DateTimeRangeSchema = t.Object(
  {
    from: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    to: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A range of dates and times that is used by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventFilter.html">EventFilter</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EntityFilter.html">EntityFilter</a> objects. If <code>from</code> is set and <code>to</code> is set: match items where the timestamp (<code>startTime</code>, <code>endTime</code>, or <code>lastUpdatedTime</code>) is between <code>from</code> and <code>to</code> inclusive. If <code>from</code> is set and <code>to</code> is not set: match items where the timestamp value is equal to or after <code>from</code>. If <code>from</code> is not set and <code>to</code> is set: match items where the timestamp value is equal to or before <code>to</code>.',
  },
)

export const DateTimeRangeListSchema = t.Array(DateTimeRangeSchema, { minItems: 1, maxItems: 10 })

export const TagFilterSchema = t.Array(TagSetSchema, { maxItems: 50 })

export const EntityStatusCodeListSchema = t.Array(EntityStatusCodeSchema, {
  minItems: 1,
  maxItems: 3,
})

export const EntityFilterSchema = t.Object(
  {
    eventArns: t.Intersect([EventArnListSchema, t.Unknown()]),
    entityArns: t.Optional(t.Intersect([EntityArnListSchema, t.Unknown()])),
    entityValues: t.Optional(t.Intersect([EntityValueListSchema, t.Unknown()])),
    lastUpdatedTimes: t.Optional(t.Intersect([DateTimeRangeListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagFilterSchema, t.Unknown()])),
    statusCodes: t.Optional(t.Intersect([EntityStatusCodeListSchema, t.Unknown()])),
  },
  {
    description:
      'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntities.html">DescribeAffectedEntities</a> operation.',
  },
)

export const LocaleSchema = t.String({ pattern: '.{2,256}', minLength: 2, maxLength: 256 })

export const DescribeAffectedEntitiesRequestSchema = t.Object(
  {
    filter: t.Intersect([EntityFilterSchema, t.Unknown()]),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeAffectedEntitiesRequest' },
)

export const UnsupportedLocaleSchema = t.Unknown()

export const StringSchema = t.String()

export const OrganizationAffectedEntitiesErrorItemSchema = t.Object(
  {
    awsAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    eventArn: t.Optional(t.Intersect([EventArnSchema, t.Unknown()])),
    errorName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntitiesForOrganization.html">DescribeAffectedEntitiesForOrganization</a> operation can\'t find or process a specific entity.',
  },
)

export const DescribeAffectedEntitiesForOrganizationFailedSetSchema = t.Array(
  OrganizationAffectedEntitiesErrorItemSchema,
)

export const DescribeAffectedEntitiesForOrganizationResponseSchema = t.Object({
  entities: t.Optional(t.Intersect([EntityListSchema, t.Unknown()])),
  failedSet: t.Optional(
    t.Intersect([DescribeAffectedEntitiesForOrganizationFailedSetSchema, t.Unknown()]),
  ),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EventAccountFilterSchema = t.Object(
  {
    eventArn: t.Intersect([EventArnSchema, t.Unknown()]),
    awsAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
  },
  {
    description:
      'The values used to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntitiesForOrganization.html">DescribeAffectedEntitiesForOrganization</a> operations.',
  },
)

export const OrganizationEntityFiltersListSchema = t.Array(EventAccountFilterSchema, {
  minItems: 1,
  maxItems: 10,
})

export const MaxResultsLowerRangeSchema = t.Integer({ minimum: 1, maximum: 100 })

export const DescribeAffectedEntitiesForOrganizationRequestSchema = t.Object(
  {
    organizationEntityFilters: t.Intersect([OrganizationEntityFiltersListSchema, t.Unknown()]),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsLowerRangeSchema, t.Unknown()])),
  },
  { title: 'DescribeAffectedEntitiesForOrganizationRequest' },
)

export const CountSchema = t.Integer({ maximum: 9007199254740991 })

export const EntityAggregateSchema = t.Object(
  {
    eventArn: t.Optional(t.Intersect([EventArnSchema, t.Unknown()])),
    count: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
  },
  {
    description:
      'The number of entities that are affected by one or more events. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEntityAggregates.html">DescribeEntityAggregates</a> operation.',
  },
)

export const EntityAggregateListSchema = t.Array(EntityAggregateSchema)

export const DescribeEntityAggregatesResponseSchema = t.Object({
  entityAggregates: t.Optional(t.Intersect([EntityAggregateListSchema, t.Unknown()])),
})

export const EventArnsListSchema = t.Array(EventArnSchema, { minItems: 1, maxItems: 50 })

export const DescribeEntityAggregatesRequestSchema = t.Object(
  { eventArns: t.Optional(t.Intersect([EventArnsListSchema, t.Unknown()])) },
  { title: 'DescribeEntityAggregatesRequest' },
)

export const AggregateValueSchema = t.String()

export const EventAggregateSchema = t.Object(
  {
    aggregateValue: t.Optional(t.Intersect([AggregateValueSchema, t.Unknown()])),
    count: t.Optional(t.Intersect([CountSchema, t.Unknown()])),
  },
  {
    description:
      'The number of events of each issue type. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventAggregates.html">DescribeEventAggregates</a> operation.',
  },
)

export const EventAggregateListSchema = t.Array(EventAggregateSchema)

export const DescribeEventAggregatesResponseSchema = t.Object({
  eventAggregates: t.Optional(t.Intersect([EventAggregateListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EventType2Schema = t.String({ pattern: '[^:/]{3,100}', minLength: 3, maxLength: 100 })

export const EventTypeList2Schema = t.Array(EventType2Schema, { minItems: 1, maxItems: 10 })

export const ServiceSchema = t.String({ pattern: '[^:/]{2,30}', minLength: 2, maxLength: 30 })

export const ServiceListSchema = t.Array(ServiceSchema, { minItems: 1, maxItems: 10 })

export const RegionSchema = t.String({ pattern: '[^:/]{2,25}', minLength: 2, maxLength: 25 })

export const RegionListSchema = t.Array(RegionSchema, { minItems: 1, maxItems: 10 })

export const AvailabilityZoneSchema = t.String({
  pattern: '[a-z]{2}\\-[0-9a-z\\-]{4,16}',
  minLength: 6,
  maxLength: 18,
})

export const AvailabilityZonesSchema = t.Array(AvailabilityZoneSchema)

export const EventTypeCategorySchema = t.UnionEnum(
  ['issue', 'accountNotification', 'scheduledChange', 'investigation'],
  { default: undefined },
)

export const EventTypeCategoryListSchema = t.Array(EventTypeCategorySchema, {
  minItems: 1,
  maxItems: 10,
})

export const EventStatusCodeSchema = t.UnionEnum(['open', 'closed', 'upcoming'], {
  default: undefined,
})

export const EventStatusCodeListSchema = t.Array(EventStatusCodeSchema, {
  minItems: 1,
  maxItems: 6,
})

export const EventFilterSchema = t.Object(
  {
    eventArns: t.Optional(t.Intersect([EventArnListSchema, t.Unknown()])),
    eventTypeCodes: t.Optional(t.Intersect([EventTypeList2Schema, t.Unknown()])),
    services: t.Optional(t.Intersect([ServiceListSchema, t.Unknown()])),
    regions: t.Optional(t.Intersect([RegionListSchema, t.Unknown()])),
    availabilityZones: t.Optional(t.Intersect([AvailabilityZonesSchema, t.Unknown()])),
    startTimes: t.Optional(t.Intersect([DateTimeRangeListSchema, t.Unknown()])),
    endTimes: t.Optional(t.Intersect([DateTimeRangeListSchema, t.Unknown()])),
    lastUpdatedTimes: t.Optional(t.Intersect([DateTimeRangeListSchema, t.Unknown()])),
    entityArns: t.Optional(t.Intersect([EntityArnListSchema, t.Unknown()])),
    entityValues: t.Optional(t.Intersect([EntityValueListSchema, t.Unknown()])),
    eventTypeCategories: t.Optional(t.Intersect([EventTypeCategoryListSchema, t.Unknown()])),
    tags: t.Optional(t.Intersect([TagFilterSchema, t.Unknown()])),
    eventStatusCodes: t.Optional(t.Intersect([EventStatusCodeListSchema, t.Unknown()])),
  },
  {
    description:
      'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventAggregates.html">DescribeEventAggregates</a> operations.',
  },
)

export const EventAggregateFieldSchema = t.Literal('eventTypeCategory')

export const DescribeEventAggregatesRequestSchema = t.Object(
  {
    filter: t.Optional(t.Intersect([EventFilterSchema, t.Unknown()])),
    aggregateField: t.Intersect([EventAggregateFieldSchema, t.Unknown()]),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
  },
  { title: 'DescribeEventAggregatesRequest' },
)

export const EventTypeCodeSchema = t.String({
  pattern: '[a-zA-Z0-9\\_\\-]{3,100}',
  minLength: 3,
  maxLength: 100,
})

export const EventSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([EventArnSchema, t.Unknown()])),
    service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])),
    eventTypeCode: t.Optional(t.Intersect([EventTypeCodeSchema, t.Unknown()])),
    eventTypeCategory: t.Optional(t.Intersect([EventTypeCategorySchema, t.Unknown()])),
    region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    availabilityZone: t.Optional(t.Intersect([AvailabilityZoneSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([EventStatusCodeSchema, t.Unknown()])),
    eventScopeCode: t.Optional(t.Intersect([EventScopeCodeSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Summary information about an Health event.</p> <p>Health events can be public or account-specific:</p> <ul> <li> <p> <i>Public events</i> might be service events that are not specific to an Amazon Web Services account. For example, if there is an issue with an Amazon Web Services Region, Health provides information about the event, even if you don\'t use services or resources in that Region.</p> </li> <li> <p> <i>Account-specific</i> events are specific to either your Amazon Web Services account or an account in your organization. For example, if there\'s an issue with Amazon Elastic Compute Cloud in a Region that you use, Health provides information about the event and the affected resources in the account.</p> </li> </ul> <p>You can determine if an event is public or account-specific by using the <code>eventScopeCode</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html#AWSHealth-Type-Event-eventScopeCode">eventScopeCode</a>.</p>',
  },
)

export const EventDescriptionSchema = t.String()

export const EventDescription2Schema = t.Object(
  { latestDescription: t.Optional(t.Intersect([EventDescriptionSchema, t.Unknown()])) },
  {
    description:
      'The detailed description of the event. Included in the information returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation.',
  },
)

export const MetadataValueSchema = t.String({ maxLength: 32766 })

export const EventMetadataSchema = t.Record(t.String(), MetadataValueSchema)

export const EventDetailsSchema = t.Object(
  {
    event: t.Optional(t.Intersect([EventSchema, t.Unknown()])),
    eventDescription: t.Optional(t.Intersect([EventDescription2Schema, t.Unknown()])),
    eventMetadata: t.Optional(t.Intersect([EventMetadataSchema, t.Unknown()])),
  },
  {
    description:
      'Detailed information about an event. A combination of an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a> object, an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventDescription.html">EventDescription</a> object, and additional metadata about the event. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation.',
  },
)

export const DescribeEventDetailsSuccessfulSetSchema = t.Array(EventDetailsSchema)

export const EventDetailsErrorItemSchema = t.Object(
  {
    eventArn: t.Optional(t.Intersect([EventArnSchema, t.Unknown()])),
    errorName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation can\'t find a specified event.',
  },
)

export const DescribeEventDetailsFailedSetSchema = t.Array(EventDetailsErrorItemSchema)

export const DescribeEventDetailsResponseSchema = t.Object({
  successfulSet: t.Optional(t.Intersect([DescribeEventDetailsSuccessfulSetSchema, t.Unknown()])),
  failedSet: t.Optional(t.Intersect([DescribeEventDetailsFailedSetSchema, t.Unknown()])),
})

export const DescribeEventDetailsRequestSchema = t.Object(
  {
    eventArns: t.Intersect([EventArnListSchema, t.Unknown()]),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
  },
  { title: 'DescribeEventDetailsRequest' },
)

export const OrganizationEventDetailsSchema = t.Object(
  {
    awsAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    event: t.Optional(EventSchema),
    eventDescription: t.Optional(EventDescription2Schema),
    eventMetadata: t.Optional(t.Intersect([EventMetadataSchema, t.Unknown()])),
  },
  {
    description:
      'Detailed information about an event. A combination of an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a> object, an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventDescription.html">EventDescription</a> object, and additional metadata about the event. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation.',
  },
)

export const DescribeEventDetailsForOrganizationSuccessfulSetSchema = t.Array(
  OrganizationEventDetailsSchema,
)

export const OrganizationEventDetailsErrorItemSchema = t.Object(
  {
    awsAccountId: t.Optional(t.Intersect([AccountIdSchema, t.Unknown()])),
    eventArn: t.Optional(t.Intersect([EventArnSchema, t.Unknown()])),
    errorName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    errorMessage: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation can\'t find a specified event.',
  },
)

export const DescribeEventDetailsForOrganizationFailedSetSchema = t.Array(
  OrganizationEventDetailsErrorItemSchema,
)

export const DescribeEventDetailsForOrganizationResponseSchema = t.Object({
  successfulSet: t.Optional(
    t.Intersect([DescribeEventDetailsForOrganizationSuccessfulSetSchema, t.Unknown()]),
  ),
  failedSet: t.Optional(
    t.Intersect([DescribeEventDetailsForOrganizationFailedSetSchema, t.Unknown()]),
  ),
})

export const OrganizationEventDetailFiltersListSchema = t.Array(EventAccountFilterSchema, {
  minItems: 1,
  maxItems: 10,
})

export const DescribeEventDetailsForOrganizationRequestSchema = t.Object(
  {
    organizationEventDetailFilters: t.Intersect([
      OrganizationEventDetailFiltersListSchema,
      t.Unknown(),
    ]),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
  },
  { title: 'DescribeEventDetailsForOrganizationRequest' },
)

export const EventTypeSchema = t.Object(
  {
    service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])),
    code: t.Optional(t.Intersect([EventTypeCodeSchema, t.Unknown()])),
    category: t.Optional(t.Intersect([EventTypeCategorySchema, t.Unknown()])),
  },
  {
    description:
      '<p>Contains the metadata about a type of event that is reported by Health. The <code>EventType</code> shows the category, service, and the event type code of the event. For example, an <code>issue</code> might be the category, <code>EC2</code> the service, and <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code> the event type code.</p> <p>You can use the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventTypes.html">DescribeEventTypes</a> API operation to return this information about an event.</p> <p>You can also use the Amazon CloudWatch Events console to create a rule so that you can get notified or take action when Health delivers a specific event to your Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html">Monitor for Health events with Amazon CloudWatch Events</a> in the <i>Health User Guide</i>.</p>',
  },
)

export const EventTypeListSchema = t.Array(EventTypeSchema)

export const DescribeEventTypesResponseSchema = t.Object({
  eventTypes: t.Optional(t.Intersect([EventTypeListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const EventTypeCodeListSchema = t.Array(EventTypeCodeSchema, { minItems: 1, maxItems: 10 })

export const EventTypeCategoryList2Schema = t.Array(EventTypeCategorySchema, {
  minItems: 1,
  maxItems: 10,
})

export const EventTypeFilterSchema = t.Object(
  {
    eventTypeCodes: t.Optional(t.Intersect([EventTypeCodeListSchema, t.Unknown()])),
    services: t.Optional(t.Intersect([ServiceListSchema, t.Unknown()])),
    eventTypeCategories: t.Optional(t.Intersect([EventTypeCategoryList2Schema, t.Unknown()])),
  },
  {
    description:
      'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventTypes.html">DescribeEventTypes</a> operation.',
  },
)

export const DescribeEventTypesRequestSchema = t.Object(
  {
    filter: t.Optional(t.Intersect([EventTypeFilterSchema, t.Unknown()])),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
  },
  { title: 'DescribeEventTypesRequest' },
)

export const EventListSchema = t.Array(EventSchema)

export const DescribeEventsResponseSchema = t.Object({
  events: t.Optional(t.Intersect([EventListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const DescribeEventsRequestSchema = t.Object(
  {
    filter: t.Optional(t.Intersect([EventFilterSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
  },
  { title: 'DescribeEventsRequest' },
)

export const OrganizationEventSchema = t.Object(
  {
    arn: t.Optional(t.Intersect([EventArnSchema, t.Unknown()])),
    service: t.Optional(t.Intersect([ServiceSchema, t.Unknown()])),
    eventTypeCode: t.Optional(t.Intersect([EventTypeCodeSchema, t.Unknown()])),
    eventTypeCategory: t.Optional(t.Intersect([EventTypeCategorySchema, t.Unknown()])),
    eventScopeCode: t.Optional(t.Intersect([EventScopeCodeSchema, t.Unknown()])),
    region: t.Optional(t.Intersect([RegionSchema, t.Unknown()])),
    startTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    endTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    lastUpdatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    statusCode: t.Optional(t.Intersect([EventStatusCodeSchema, t.Unknown()])),
  },
  {
    description:
      'Summary information about an event, returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventsForOrganization.html">DescribeEventsForOrganization</a> operation.',
  },
)

export const OrganizationEventListSchema = t.Array(OrganizationEventSchema)

export const DescribeEventsForOrganizationResponseSchema = t.Object({
  events: t.Optional(t.Intersect([OrganizationEventListSchema, t.Unknown()])),
  nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
})

export const AwsAccountIdsListSchema = t.Array(AccountIdSchema, { minItems: 1, maxItems: 50 })

export const OrganizationEventFilterSchema = t.Object(
  {
    eventTypeCodes: t.Optional(t.Intersect([EventTypeList2Schema, t.Unknown()])),
    awsAccountIds: t.Optional(t.Intersect([AwsAccountIdsListSchema, t.Unknown()])),
    services: t.Optional(t.Intersect([ServiceListSchema, t.Unknown()])),
    regions: t.Optional(t.Intersect([RegionListSchema, t.Unknown()])),
    startTime: t.Optional(DateTimeRangeSchema),
    endTime: t.Optional(DateTimeRangeSchema),
    lastUpdatedTime: t.Optional(DateTimeRangeSchema),
    entityArns: t.Optional(t.Intersect([EntityArnListSchema, t.Unknown()])),
    entityValues: t.Optional(t.Intersect([EntityValueListSchema, t.Unknown()])),
    eventTypeCategories: t.Optional(t.Intersect([EventTypeCategoryListSchema, t.Unknown()])),
    eventStatusCodes: t.Optional(t.Intersect([EventStatusCodeListSchema, t.Unknown()])),
  },
  {
    description:
      'The values to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventsForOrganization.html">DescribeEventsForOrganization</a> operation.',
  },
)

export const DescribeEventsForOrganizationRequestSchema = t.Object(
  {
    filter: t.Optional(t.Intersect([OrganizationEventFilterSchema, t.Unknown()])),
    nextToken: t.Optional(t.Intersect([NextTokenSchema, t.Unknown()])),
    maxResults: t.Optional(t.Intersect([MaxResultsLowerRangeSchema, t.Unknown()])),
    locale: t.Optional(t.Intersect([LocaleSchema, t.Unknown()])),
  },
  { title: 'DescribeEventsForOrganizationRequest' },
)

export const HealthServiceAccessStatusForOrganizationSchema = t.String()

export const DescribeHealthServiceStatusForOrganizationResponseSchema = t.Object({
  healthServiceAccessStatusForOrganization: t.Optional(
    t.Intersect([HealthServiceAccessStatusForOrganizationSchema, t.Unknown()]),
  ),
})

export const ConcurrentModificationExceptionSchema = t.Unknown()

export const MetadataKeySchema = t.String({ maxLength: 32766 })

export const TagKeySchema = t.String({ pattern: '.{0,127}', maxLength: 127 })
