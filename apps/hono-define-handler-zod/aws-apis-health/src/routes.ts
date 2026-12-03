import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountIdSchema = z.string().regex(/^\S+$/).max(12)

export type AccountId = z.infer<typeof AccountIdSchema>

export const AffectedAccountsListSchema = z.array(AccountIdSchema)

export type AffectedAccountsList = z.infer<typeof AffectedAccountsListSchema>

export const EventScopeCodeSchema = z.enum(['PUBLIC', 'ACCOUNT_SPECIFIC', 'NONE'])

export type EventScopeCode = z.infer<typeof EventScopeCodeSchema>

export const NextTokenSchema = z
  .string()
  .regex(/[a-zA-Z0-9=\/+_.-]{4,10000}/)
  .min(4)
  .max(10000)

export type NextToken = z.infer<typeof NextTokenSchema>

export const DescribeAffectedAccountsForOrganizationResponseSchema = z.object({
  affectedAccounts: z
    .intersection(
      AffectedAccountsListSchema,
      z.any().meta({ description: 'A JSON set of elements of the affected accounts.' }),
    )
    .exactOptional(),
  eventScopeCode: z
    .intersection(
      EventScopeCodeSchema,
      z
        .any()
        .meta({
          description:
            "<p>This parameter specifies if the Health event is a public Amazon Web Services service event or an account-specific event.</p> <ul> <li> <p>If the <code>eventScopeCode</code> value is <code>PUBLIC</code>, then the <code>affectedAccounts</code> value is always empty.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>ACCOUNT_SPECIFIC</code>, then the <code>affectedAccounts</code> value lists the affected Amazon Web Services accounts in your organization. For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts that use that service, those account IDs appear in the response.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>NONE</code>, then the <code>eventArn</code> that you specified in the request is invalid or doesn't exist.</p> </li> </ul>",
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
})

export type DescribeAffectedAccountsForOrganizationResponse = z.infer<
  typeof DescribeAffectedAccountsForOrganizationResponseSchema
>

export const EventArnSchema = z
  .string()
  .regex(/arn:aws(-[a-z]+(-[a-z]+)?)?:health:[^:]*:[^:]*:event(?:\/[\w-]+){3}/)
  .max(1600)

export type EventArn = z.infer<typeof EventArnSchema>

export const MaxResultsSchema = z.int().min(10).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const DescribeAffectedAccountsForOrganizationRequestSchema = z.object({
  eventArn: z.intersection(
    EventArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
      }),
  ),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
    )
    .exactOptional(),
})

export type DescribeAffectedAccountsForOrganizationRequest = z.infer<
  typeof DescribeAffectedAccountsForOrganizationRequestSchema
>

export const InvalidPaginationTokenSchema = z.any()

export type InvalidPaginationToken = z.infer<typeof InvalidPaginationTokenSchema>

export const EntityArnSchema = z
  .string()
  .regex(/.{0,1600}/)
  .max(1600)

export type EntityArn = z.infer<typeof EntityArnSchema>

export const EntityValueSchema = z
  .string()
  .regex(/.{0,1224}/)
  .max(1224)

export type EntityValue = z.infer<typeof EntityValueSchema>

export const EntityUrlSchema = z.string()

export type EntityUrl = z.infer<typeof EntityUrlSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const EntityStatusCodeSchema = z.enum(['IMPAIRED', 'UNIMPAIRED', 'UNKNOWN'])

export type EntityStatusCode = z.infer<typeof EntityStatusCodeSchema>

export const TagValueSchema = z
  .string()
  .regex(/.{0,255}/)
  .max(255)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSetSchema = z.record(z.string(), TagValueSchema)

export type TagSet = z.infer<typeof TagSetSchema>

export const AffectedEntitySchema = z
  .object({
    entityArn: z
      .intersection(
        EntityArnSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the entity. Format: <code>arn:aws:health:<i>entity-region</i>:<i>aws-account</i>:entity/<i>entity-id</i> </code>. Example: <code>arn:aws:health:us-east-1:111222333444:entity/AVh5GGT7ul1arKr1sE1K</code> ',
          }),
      )
      .exactOptional(),
    eventArn: z
      .intersection(
        EventArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          }),
      )
      .exactOptional(),
    entityValue: z
      .intersection(
        EntityValueSchema,
        z.any().meta({ description: 'The ID of the affected entity.' }),
      )
      .exactOptional(),
    entityUrl: z
      .intersection(
        EntityUrlSchema,
        z.any().meta({ description: 'The URL of the affected entity.' }),
      )
      .exactOptional(),
    awsAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The 12-digit Amazon Web Services account number that contains the affected entity.',
          }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The most recent time that the entity was updated.' }),
      )
      .exactOptional(),
    statusCode: z
      .intersection(
        EntityStatusCodeSchema,
        z
          .any()
          .meta({
            description:
              'The most recent status of the entity affected by the event. The possible values are <code>IMPAIRED</code>, <code>UNIMPAIRED</code>, and <code>UNKNOWN</code>.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagSetSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of entity tags attached to the affected entity.</p> <note> <p>Currently, the <code>tags</code> property isn't supported.</p> </note>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about an entity that is affected by a Health event.' })

export type AffectedEntity = z.infer<typeof AffectedEntitySchema>

export const EntityListSchema = z.array(AffectedEntitySchema)

export type EntityList = z.infer<typeof EntityListSchema>

export const DescribeAffectedEntitiesResponseSchema = z.object({
  entities: z
    .intersection(
      EntityListSchema,
      z.any().meta({ description: 'The entities that match the filter criteria.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
})

export type DescribeAffectedEntitiesResponse = z.infer<
  typeof DescribeAffectedEntitiesResponseSchema
>

export const EventArnListSchema = z.array(EventArnSchema).min(1).max(10)

export type EventArnList = z.infer<typeof EventArnListSchema>

export const EntityArnListSchema = z.array(EntityArnSchema).min(1).max(99)

export type EntityArnList = z.infer<typeof EntityArnListSchema>

export const EntityValueListSchema = z.array(EntityValueSchema).min(1).max(99)

export type EntityValueList = z.infer<typeof EntityValueListSchema>

export const DateTimeRangeSchema = z
  .object({
    from: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The starting date and time of a time range.' }),
      )
      .exactOptional(),
    to: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The ending date and time of a time range.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A range of dates and times that is used by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventFilter.html">EventFilter</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EntityFilter.html">EntityFilter</a> objects. If <code>from</code> is set and <code>to</code> is set: match items where the timestamp (<code>startTime</code>, <code>endTime</code>, or <code>lastUpdatedTime</code>) is between <code>from</code> and <code>to</code> inclusive. If <code>from</code> is set and <code>to</code> is not set: match items where the timestamp value is equal to or after <code>from</code>. If <code>from</code> is not set and <code>to</code> is set: match items where the timestamp value is equal to or before <code>to</code>.',
  })

export type DateTimeRange = z.infer<typeof DateTimeRangeSchema>

export const DateTimeRangeListSchema = z.array(DateTimeRangeSchema).min(1).max(10)

export type DateTimeRangeList = z.infer<typeof DateTimeRangeListSchema>

export const TagFilterSchema = z.array(TagSetSchema).max(50)

export type TagFilter = z.infer<typeof TagFilterSchema>

export const EntityStatusCodeListSchema = z.array(EntityStatusCodeSchema).min(1).max(3)

export type EntityStatusCodeList = z.infer<typeof EntityStatusCodeListSchema>

export const EntityFilterSchema = z
  .object({
    eventArns: z.intersection(
      EventArnListSchema,
      z
        .any()
        .meta({
          description:
            'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
        }),
    ),
    entityArns: z
      .intersection(
        EntityArnListSchema,
        z.any().meta({ description: 'A list of entity ARNs (unique identifiers).' }),
      )
      .exactOptional(),
    entityValues: z
      .intersection(
        EntityValueListSchema,
        z.any().meta({ description: 'A list of IDs for affected entities.' }),
      )
      .exactOptional(),
    lastUpdatedTimes: z
      .intersection(
        DateTimeRangeListSchema,
        z
          .any()
          .meta({
            description: 'A list of the most recent dates and times that the entity was updated.',
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagFilterSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of entity tags attached to the affected entity.</p> <note> <p>Currently, the <code>tags</code> property isn't supported.</p> </note>",
          }),
      )
      .exactOptional(),
    statusCodes: z
      .intersection(
        EntityStatusCodeListSchema,
        z
          .any()
          .meta({
            description:
              'A list of entity status codes (<code>IMPAIRED</code>, <code>UNIMPAIRED</code>, or <code>UNKNOWN</code>).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntities.html">DescribeAffectedEntities</a> operation.',
  })

export type EntityFilter = z.infer<typeof EntityFilterSchema>

export const LocaleSchema = z
  .string()
  .regex(/.{2,256}/)
  .min(2)
  .max(256)

export type Locale = z.infer<typeof LocaleSchema>

export const DescribeAffectedEntitiesRequestSchema = z.object({
  filter: z.intersection(
    EntityFilterSchema,
    z
      .any()
      .meta({
        description: 'Values to narrow the results returned. At least one event ARN is required.',
      }),
  ),
  locale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
    )
    .exactOptional(),
})

export type DescribeAffectedEntitiesRequest = z.infer<typeof DescribeAffectedEntitiesRequestSchema>

export const UnsupportedLocaleSchema = z.any()

export type UnsupportedLocale = z.infer<typeof UnsupportedLocaleSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const OrganizationAffectedEntitiesErrorItemSchema = z
  .object({
    awsAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The 12-digit Amazon Web Services account numbers that contains the affected entities.',
          }),
      )
      .exactOptional(),
    eventArn: z
      .intersection(
        EventArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          }),
      )
      .exactOptional(),
    errorName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the error.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the event type. The format is <code>AWS_SERVICE_DESCRIPTION</code>. For example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntitiesForOrganization.html">DescribeAffectedEntitiesForOrganization</a> operation can\'t find or process a specific entity.',
  })

export type OrganizationAffectedEntitiesErrorItem = z.infer<
  typeof OrganizationAffectedEntitiesErrorItemSchema
>

export const DescribeAffectedEntitiesForOrganizationFailedSetSchema = z.array(
  OrganizationAffectedEntitiesErrorItemSchema,
)

export type DescribeAffectedEntitiesForOrganizationFailedSet = z.infer<
  typeof DescribeAffectedEntitiesForOrganizationFailedSetSchema
>

export const DescribeAffectedEntitiesForOrganizationResponseSchema = z.object({
  entities: z
    .intersection(
      EntityListSchema,
      z
        .any()
        .meta({
          description:
            'A JSON set of elements including the <code>awsAccountId</code> and its <code>entityArn</code>, <code>entityValue</code> and its <code>entityArn</code>, <code>lastUpdatedTime</code>, and <code>statusCode</code>.',
        }),
    )
    .exactOptional(),
  failedSet: z
    .intersection(
      DescribeAffectedEntitiesForOrganizationFailedSetSchema,
      z
        .any()
        .meta({
          description:
            'A JSON set of elements of the failed response, including the <code>awsAccountId</code>, <code>errorMessage</code>, <code>errorName</code>, and <code>eventArn</code>.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
})

export type DescribeAffectedEntitiesForOrganizationResponse = z.infer<
  typeof DescribeAffectedEntitiesForOrganizationResponseSchema
>

export const EventAccountFilterSchema = z
  .object({
    eventArn: z.intersection(
      EventArnSchema,
      z
        .any()
        .meta({
          description:
            '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
        }),
    ),
    awsAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The 12-digit Amazon Web Services account numbers that contains the affected entities.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The values used to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeAffectedEntitiesForOrganization.html">DescribeAffectedEntitiesForOrganization</a> operations.',
  })

export type EventAccountFilter = z.infer<typeof EventAccountFilterSchema>

export const OrganizationEntityFiltersListSchema = z.array(EventAccountFilterSchema).min(1).max(10)

export type OrganizationEntityFiltersList = z.infer<typeof OrganizationEntityFiltersListSchema>

export const MaxResultsLowerRangeSchema = z.int().min(1).max(100)

export type MaxResultsLowerRange = z.infer<typeof MaxResultsLowerRangeSchema>

export const DescribeAffectedEntitiesForOrganizationRequestSchema = z.object({
  organizationEntityFilters: z.intersection(
    OrganizationEntityFiltersListSchema,
    z
      .any()
      .meta({
        description:
          'A JSON set of elements including the <code>awsAccountId</code> and the <code>eventArn</code>.',
      }),
  ),
  locale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsLowerRangeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
    )
    .exactOptional(),
})

export type DescribeAffectedEntitiesForOrganizationRequest = z.infer<
  typeof DescribeAffectedEntitiesForOrganizationRequestSchema
>

export const CountSchema = z.int()

export type Count = z.infer<typeof CountSchema>

export const EntityAggregateSchema = z
  .object({
    eventArn: z
      .intersection(
        EventArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          }),
      )
      .exactOptional(),
    count: z
      .intersection(
        CountSchema,
        z
          .any()
          .meta({
            description: 'The number of entities that match the criteria for the specified events.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The number of entities that are affected by one or more events. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEntityAggregates.html">DescribeEntityAggregates</a> operation.',
  })

export type EntityAggregate = z.infer<typeof EntityAggregateSchema>

export const EntityAggregateListSchema = z.array(EntityAggregateSchema)

export type EntityAggregateList = z.infer<typeof EntityAggregateListSchema>

export const DescribeEntityAggregatesResponseSchema = z.object({
  entityAggregates: z
    .intersection(
      EntityAggregateListSchema,
      z
        .any()
        .meta({
          description: 'The number of entities that are affected by each of the specified events.',
        }),
    )
    .exactOptional(),
})

export type DescribeEntityAggregatesResponse = z.infer<
  typeof DescribeEntityAggregatesResponseSchema
>

export const EventArnsListSchema = z.array(EventArnSchema).min(1).max(50)

export type EventArnsList = z.infer<typeof EventArnsListSchema>

export const DescribeEntityAggregatesRequestSchema = z.object({
  eventArns: z
    .intersection(
      EventArnsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
        }),
    )
    .exactOptional(),
})

export type DescribeEntityAggregatesRequest = z.infer<typeof DescribeEntityAggregatesRequestSchema>

export const AggregateValueSchema = z.string()

export type AggregateValue = z.infer<typeof AggregateValueSchema>

export const EventAggregateSchema = z
  .object({
    aggregateValue: z
      .intersection(
        AggregateValueSchema,
        z.any().meta({ description: 'The issue type for the associated count.' }),
      )
      .exactOptional(),
    count: z
      .intersection(
        CountSchema,
        z.any().meta({ description: 'The number of events of the associated issue type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The number of events of each issue type. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventAggregates.html">DescribeEventAggregates</a> operation.',
  })

export type EventAggregate = z.infer<typeof EventAggregateSchema>

export const EventAggregateListSchema = z.array(EventAggregateSchema)

export type EventAggregateList = z.infer<typeof EventAggregateListSchema>

export const DescribeEventAggregatesResponseSchema = z.object({
  eventAggregates: z
    .intersection(
      EventAggregateListSchema,
      z
        .any()
        .meta({
          description:
            'The number of events in each category that meet the optional filter criteria.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventAggregatesResponse = z.infer<typeof DescribeEventAggregatesResponseSchema>

export const EventType2Schema = z
  .string()
  .regex(/[^:\/]{3,100}/)
  .min(3)
  .max(100)

export type EventType2 = z.infer<typeof EventType2Schema>

export const EventTypeList2Schema = z.array(EventType2Schema).min(1).max(10)

export type EventTypeList2 = z.infer<typeof EventTypeList2Schema>

export const ServiceSchema = z
  .string()
  .regex(/[^:\/]{2,30}/)
  .min(2)
  .max(30)

export type Service = z.infer<typeof ServiceSchema>

export const ServiceListSchema = z.array(ServiceSchema).min(1).max(10)

export type ServiceList = z.infer<typeof ServiceListSchema>

export const RegionSchema = z
  .string()
  .regex(/[^:\/]{2,25}/)
  .min(2)
  .max(25)

export type Region = z.infer<typeof RegionSchema>

export const RegionListSchema = z.array(RegionSchema).min(1).max(10)

export type RegionList = z.infer<typeof RegionListSchema>

export const AvailabilityZoneSchema = z
  .string()
  .regex(/[a-z]{2}\-[0-9a-z\-]{4,16}/)
  .min(6)
  .max(18)

export type AvailabilityZone = z.infer<typeof AvailabilityZoneSchema>

export const AvailabilityZonesSchema = z.array(AvailabilityZoneSchema)

export type AvailabilityZones = z.infer<typeof AvailabilityZonesSchema>

export const EventTypeCategorySchema = z.enum([
  'issue',
  'accountNotification',
  'scheduledChange',
  'investigation',
])

export type EventTypeCategory = z.infer<typeof EventTypeCategorySchema>

export const EventTypeCategoryListSchema = z.array(EventTypeCategorySchema).min(1).max(10)

export type EventTypeCategoryList = z.infer<typeof EventTypeCategoryListSchema>

export const EventStatusCodeSchema = z.enum(['open', 'closed', 'upcoming'])

export type EventStatusCode = z.infer<typeof EventStatusCodeSchema>

export const EventStatusCodeListSchema = z.array(EventStatusCodeSchema).min(1).max(6)

export type EventStatusCodeList = z.infer<typeof EventStatusCodeListSchema>

export const EventFilterSchema = z
  .object({
    eventArns: z
      .intersection(
        EventArnListSchema,
        z
          .any()
          .meta({
            description:
              'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
          }),
      )
      .exactOptional(),
    eventTypeCodes: z
      .intersection(
        EventTypeList2Schema,
        z
          .any()
          .meta({
            description:
              'A list of unique identifiers for event types. For example, <code>"AWS_EC2_SYSTEM_MAINTENANCE_EVENT","AWS_RDS_MAINTENANCE_SCHEDULED".</code> ',
          }),
      )
      .exactOptional(),
    services: z
      .intersection(
        ServiceListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services services associated with the event. For example, <code>EC2</code>, <code>RDS</code>.',
          }),
      )
      .exactOptional(),
    regions: z
      .intersection(
        RegionListSchema,
        z.any().meta({ description: 'A list of Amazon Web Services Regions.' }),
      )
      .exactOptional(),
    availabilityZones: z
      .intersection(
        AvailabilityZonesSchema,
        z.any().meta({ description: 'A list of Amazon Web Services Availability Zones.' }),
      )
      .exactOptional(),
    startTimes: z
      .intersection(
        DateTimeRangeListSchema,
        z.any().meta({ description: 'A list of dates and times that the event began.' }),
      )
      .exactOptional(),
    endTimes: z
      .intersection(
        DateTimeRangeListSchema,
        z.any().meta({ description: 'A list of dates and times that the event ended.' }),
      )
      .exactOptional(),
    lastUpdatedTimes: z
      .intersection(
        DateTimeRangeListSchema,
        z.any().meta({ description: 'A list of dates and times that the event was last updated.' }),
      )
      .exactOptional(),
    entityArns: z
      .intersection(
        EntityArnListSchema,
        z.any().meta({ description: 'A list of entity ARNs (unique identifiers).' }),
      )
      .exactOptional(),
    entityValues: z
      .intersection(
        EntityValueListSchema,
        z
          .any()
          .meta({
            description:
              'A list of entity identifiers, such as EC2 instance IDs (<code>i-34ab692e</code>) or EBS volumes (<code>vol-426ab23e</code>).',
          }),
      )
      .exactOptional(),
    eventTypeCategories: z
      .intersection(
        EventTypeCategoryListSchema,
        z
          .any()
          .meta({
            description:
              "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
          }),
      )
      .exactOptional(),
    tags: z
      .intersection(
        TagFilterSchema,
        z
          .any()
          .meta({
            description:
              "<p>A map of entity tags attached to the affected entity.</p> <note> <p>Currently, the <code>tags</code> property isn't supported.</p> </note>",
          }),
      )
      .exactOptional(),
    eventStatusCodes: z
      .intersection(
        EventStatusCodeListSchema,
        z.any().meta({ description: 'A list of event status codes.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEvents.html">DescribeEvents</a> and <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventAggregates.html">DescribeEventAggregates</a> operations.',
  })

export type EventFilter = z.infer<typeof EventFilterSchema>

export const EventAggregateFieldSchema = z.literal('eventTypeCategory')

export type EventAggregateField = z.infer<typeof EventAggregateFieldSchema>

export const DescribeEventAggregatesRequestSchema = z.object({
  filter: z
    .intersection(
      EventFilterSchema,
      z.any().meta({ description: 'Values to narrow the results returned.' }),
    )
    .exactOptional(),
  aggregateField: z.intersection(
    EventAggregateFieldSchema,
    z
      .any()
      .meta({
        description: 'The only currently supported value is <code>eventTypeCategory</code>.',
      }),
  ),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventAggregatesRequest = z.infer<typeof DescribeEventAggregatesRequestSchema>

export const EventTypeCodeSchema = z
  .string()
  .regex(/[a-zA-Z0-9\_\-]{3,100}/)
  .min(3)
  .max(100)

export type EventTypeCode = z.infer<typeof EventTypeCodeSchema>

export const EventSchema = z
  .object({
    arn: z
      .intersection(
        EventArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          }),
      )
      .exactOptional(),
    service: z
      .intersection(
        ServiceSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services service that is affected by the event. For example, <code>EC2</code>, <code>RDS</code>.',
          }),
      )
      .exactOptional(),
    eventTypeCode: z
      .intersection(
        EventTypeCodeSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the event type. The format is <code>AWS_<i>SERVICE</i>_<i>DESCRIPTION</i> </code>; for example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
          }),
      )
      .exactOptional(),
    eventTypeCategory: z
      .intersection(
        EventTypeCategorySchema,
        z
          .any()
          .meta({
            description:
              "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z.any().meta({ description: 'The Amazon Web Services Region name of the event.' }),
      )
      .exactOptional(),
    availabilityZone: z
      .intersection(
        AvailabilityZoneSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services Availability Zone of the event. For example, us-east-1a.',
          }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the event began.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the event ended.' }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The most recent date and time that the event was updated.' }),
      )
      .exactOptional(),
    statusCode: z
      .intersection(
        EventStatusCodeSchema,
        z
          .any()
          .meta({
            description:
              'The most recent status of the event. Possible values are <code>open</code>, <code>closed</code>, and <code>upcoming</code>.',
          }),
      )
      .exactOptional(),
    eventScopeCode: z
      .intersection(
        EventScopeCodeSchema,
        z
          .any()
          .meta({
            description:
              "<p>This parameter specifies if the Health event is a public Amazon Web Services service event or an account-specific event.</p> <ul> <li> <p>If the <code>eventScopeCode</code> value is <code>PUBLIC</code>, then the <code>affectedAccounts</code> value is always empty.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>ACCOUNT_SPECIFIC</code>, then the <code>affectedAccounts</code> value lists the affected Amazon Web Services accounts in your organization. For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts that use that service, those account IDs appear in the response.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>NONE</code>, then the <code>eventArn</code> that you specified in the request is invalid or doesn't exist.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Summary information about an Health event.</p> <p>Health events can be public or account-specific:</p> <ul> <li> <p> <i>Public events</i> might be service events that are not specific to an Amazon Web Services account. For example, if there is an issue with an Amazon Web Services Region, Health provides information about the event, even if you don\'t use services or resources in that Region.</p> </li> <li> <p> <i>Account-specific</i> events are specific to either your Amazon Web Services account or an account in your organization. For example, if there\'s an issue with Amazon Elastic Compute Cloud in a Region that you use, Health provides information about the event and the affected resources in the account.</p> </li> </ul> <p>You can determine if an event is public or account-specific by using the <code>eventScopeCode</code> parameter. For more information, see <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html#AWSHealth-Type-Event-eventScopeCode">eventScopeCode</a>.</p>',
  })

export type Event = z.infer<typeof EventSchema>

export const EventDescriptionSchema = z.string()

export type EventDescription = z.infer<typeof EventDescriptionSchema>

export const EventDescription2Schema = z
  .object({
    latestDescription: z
      .intersection(
        EventDescriptionSchema,
        z.any().meta({ description: 'The most recent description of the event.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The detailed description of the event. Included in the information returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation.',
  })

export type EventDescription2 = z.infer<typeof EventDescription2Schema>

export const MetadataValueSchema = z.string().max(32766)

export type MetadataValue = z.infer<typeof MetadataValueSchema>

export const EventMetadataSchema = z.record(z.string(), MetadataValueSchema)

export type EventMetadata = z.infer<typeof EventMetadataSchema>

export const EventDetailsSchema = z
  .object({
    event: z
      .intersection(
        EventSchema,
        z.any().meta({ description: 'Summary information about the event.' }),
      )
      .exactOptional(),
    eventDescription: z
      .intersection(
        EventDescription2Schema,
        z.any().meta({ description: 'The most recent description of the event.' }),
      )
      .exactOptional(),
    eventMetadata: z
      .intersection(
        EventMetadataSchema,
        z.any().meta({ description: 'Additional metadata about the event.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Detailed information about an event. A combination of an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a> object, an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventDescription.html">EventDescription</a> object, and additional metadata about the event. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation.',
  })

export type EventDetails = z.infer<typeof EventDetailsSchema>

export const DescribeEventDetailsSuccessfulSetSchema = z.array(EventDetailsSchema)

export type DescribeEventDetailsSuccessfulSet = z.infer<
  typeof DescribeEventDetailsSuccessfulSetSchema
>

export const EventDetailsErrorItemSchema = z
  .object({
    eventArn: z
      .intersection(
        EventArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          }),
      )
      .exactOptional(),
    errorName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the error.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A message that describes the error.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetails.html">DescribeEventDetails</a> operation can\'t find a specified event.',
  })

export type EventDetailsErrorItem = z.infer<typeof EventDetailsErrorItemSchema>

export const DescribeEventDetailsFailedSetSchema = z.array(EventDetailsErrorItemSchema)

export type DescribeEventDetailsFailedSet = z.infer<typeof DescribeEventDetailsFailedSetSchema>

export const DescribeEventDetailsResponseSchema = z.object({
  successfulSet: z
    .intersection(
      DescribeEventDetailsSuccessfulSetSchema,
      z.any().meta({ description: 'Information about the events that could be retrieved.' }),
    )
    .exactOptional(),
  failedSet: z
    .intersection(
      DescribeEventDetailsFailedSetSchema,
      z.any().meta({ description: 'Error messages for any events that could not be retrieved.' }),
    )
    .exactOptional(),
})

export type DescribeEventDetailsResponse = z.infer<typeof DescribeEventDetailsResponseSchema>

export const DescribeEventDetailsRequestSchema = z.object({
  eventArns: z.intersection(
    EventArnListSchema,
    z
      .any()
      .meta({
        description:
          'A list of event ARNs (unique identifiers). For example: <code>"arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-CDE456", "arn:aws:health:us-west-1::event/EBS/AWS_EBS_LOST_VOLUME/AWS_EBS_LOST_VOLUME_CHI789_JKL101"</code> ',
      }),
  ),
  locale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventDetailsRequest = z.infer<typeof DescribeEventDetailsRequestSchema>

export const OrganizationEventDetailsSchema = z
  .object({
    awsAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The 12-digit Amazon Web Services account numbers that contains the affected entities.',
          }),
      )
      .exactOptional(),
    event: EventSchema.exactOptional(),
    eventDescription: EventDescription2Schema.exactOptional(),
    eventMetadata: z
      .intersection(
        EventMetadataSchema,
        z.any().meta({ description: 'Additional metadata about the event.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Detailed information about an event. A combination of an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_Event.html">Event</a> object, an <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_EventDescription.html">EventDescription</a> object, and additional metadata about the event. Returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation.',
  })

export type OrganizationEventDetails = z.infer<typeof OrganizationEventDetailsSchema>

export const DescribeEventDetailsForOrganizationSuccessfulSetSchema = z.array(
  OrganizationEventDetailsSchema,
)

export type DescribeEventDetailsForOrganizationSuccessfulSet = z.infer<
  typeof DescribeEventDetailsForOrganizationSuccessfulSetSchema
>

export const OrganizationEventDetailsErrorItemSchema = z
  .object({
    awsAccountId: z
      .intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation can\'t find a specified event.',
          }),
      )
      .exactOptional(),
    eventArn: z
      .intersection(
        EventArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          }),
      )
      .exactOptional(),
    errorName: z
      .intersection(StringSchema, z.any().meta({ description: 'The name of the error.' }))
      .exactOptional(),
    errorMessage: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>A message that describes the error.</p> <p>If you call the <code>DescribeEventDetailsForOrganization</code> operation and receive one of the following errors, follow the recommendations in the message:</p> <ul> <li> <p>We couldn't find a public event that matches your request. To find an event that is account specific, you must enter an Amazon Web Services account ID in the request.</p> </li> <li> <p>We couldn't find an account specific event for the specified Amazon Web Services account. To find an event that is public, you must enter a null value for the Amazon Web Services account ID in the request.</p> </li> <li> <p>Your Amazon Web Services account doesn't include the Amazon Web Services Support plan required to use the Health API. You must have either a Business, Enterprise On-Ramp, or Enterprise Support plan.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Error information returned when a <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventDetailsForOrganization.html">DescribeEventDetailsForOrganization</a> operation can\'t find a specified event.',
  })

export type OrganizationEventDetailsErrorItem = z.infer<
  typeof OrganizationEventDetailsErrorItemSchema
>

export const DescribeEventDetailsForOrganizationFailedSetSchema = z.array(
  OrganizationEventDetailsErrorItemSchema,
)

export type DescribeEventDetailsForOrganizationFailedSet = z.infer<
  typeof DescribeEventDetailsForOrganizationFailedSetSchema
>

export const DescribeEventDetailsForOrganizationResponseSchema = z.object({
  successfulSet: z
    .intersection(
      DescribeEventDetailsForOrganizationSuccessfulSetSchema,
      z.any().meta({ description: 'Information about the events that could be retrieved.' }),
    )
    .exactOptional(),
  failedSet: z
    .intersection(
      DescribeEventDetailsForOrganizationFailedSetSchema,
      z.any().meta({ description: 'Error messages for any events that could not be retrieved.' }),
    )
    .exactOptional(),
})

export type DescribeEventDetailsForOrganizationResponse = z.infer<
  typeof DescribeEventDetailsForOrganizationResponseSchema
>

export const OrganizationEventDetailFiltersListSchema = z
  .array(EventAccountFilterSchema)
  .min(1)
  .max(10)

export type OrganizationEventDetailFiltersList = z.infer<
  typeof OrganizationEventDetailFiltersListSchema
>

export const DescribeEventDetailsForOrganizationRequestSchema = z.object({
  organizationEventDetailFilters: z.intersection(
    OrganizationEventDetailFiltersListSchema,
    z
      .any()
      .meta({
        description:
          'A set of JSON elements that includes the <code>awsAccountId</code> and the <code>eventArn</code>.',
      }),
  ),
  locale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventDetailsForOrganizationRequest = z.infer<
  typeof DescribeEventDetailsForOrganizationRequestSchema
>

export const EventTypeSchema = z
  .object({
    service: z
      .intersection(
        ServiceSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services service that is affected by the event. For example, <code>EC2</code>, <code>RDS</code>.',
          }),
      )
      .exactOptional(),
    code: z
      .intersection(
        EventTypeCodeSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the event type. The format is <code>AWS_<i>SERVICE</i>_<i>DESCRIPTION</i> </code>; for example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
          }),
      )
      .exactOptional(),
    category: z
      .intersection(
        EventTypeCategorySchema,
        z
          .any()
          .meta({
            description:
              "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Contains the metadata about a type of event that is reported by Health. The <code>EventType</code> shows the category, service, and the event type code of the event. For example, an <code>issue</code> might be the category, <code>EC2</code> the service, and <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code> the event type code.</p> <p>You can use the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventTypes.html">DescribeEventTypes</a> API operation to return this information about an event.</p> <p>You can also use the Amazon CloudWatch Events console to create a rule so that you can get notified or take action when Health delivers a specific event to your Amazon Web Services account. For more information, see <a href="https://docs.aws.amazon.com/health/latest/ug/cloudwatch-events-health.html">Monitor for Health events with Amazon CloudWatch Events</a> in the <i>Health User Guide</i>.</p>',
  })

export type EventType = z.infer<typeof EventTypeSchema>

export const EventTypeListSchema = z.array(EventTypeSchema)

export type EventTypeList = z.infer<typeof EventTypeListSchema>

export const DescribeEventTypesResponseSchema = z.object({
  eventTypes: z
    .intersection(
      EventTypeListSchema,
      z
        .any()
        .meta({
          description:
            'A list of event types that match the filter criteria. Event types have a category (<code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>), a service (for example, <code>EC2</code>, <code>RDS</code>, <code>DATAPIPELINE</code>, <code>BILLING</code>), and a code (in the format <code>AWS_<i>SERVICE</i>_<i>DESCRIPTION</i> </code>; for example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>).',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventTypesResponse = z.infer<typeof DescribeEventTypesResponseSchema>

export const EventTypeCodeListSchema = z.array(EventTypeCodeSchema).min(1).max(10)

export type EventTypeCodeList = z.infer<typeof EventTypeCodeListSchema>

export const EventTypeCategoryList2Schema = z.array(EventTypeCategorySchema).min(1).max(10)

export type EventTypeCategoryList2 = z.infer<typeof EventTypeCategoryList2Schema>

export const EventTypeFilterSchema = z
  .object({
    eventTypeCodes: z
      .intersection(
        EventTypeCodeListSchema,
        z.any().meta({ description: 'A list of event type codes.' }),
      )
      .exactOptional(),
    services: z
      .intersection(
        ServiceListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services services associated with the event. For example, <code>EC2</code>, <code>RDS</code>.',
          }),
      )
      .exactOptional(),
    eventTypeCategories: z
      .intersection(
        EventTypeCategoryList2Schema,
        z
          .any()
          .meta({
            description:
              "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The values to use to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventTypes.html">DescribeEventTypes</a> operation.',
  })

export type EventTypeFilter = z.infer<typeof EventTypeFilterSchema>

export const DescribeEventTypesRequestSchema = z.object({
  filter: z
    .intersection(
      EventTypeFilterSchema,
      z.any().meta({ description: 'Values to narrow the results returned.' }),
    )
    .exactOptional(),
  locale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventTypesRequest = z.infer<typeof DescribeEventTypesRequestSchema>

export const EventListSchema = z.array(EventSchema)

export type EventList = z.infer<typeof EventListSchema>

export const DescribeEventsResponseSchema = z.object({
  events: z
    .intersection(
      EventListSchema,
      z.any().meta({ description: 'The events that match the specified filter criteria.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventsResponse = z.infer<typeof DescribeEventsResponseSchema>

export const DescribeEventsRequestSchema = z.object({
  filter: z
    .intersection(
      EventFilterSchema,
      z.any().meta({ description: 'Values to narrow the results returned.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
    )
    .exactOptional(),
  locale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventsRequest = z.infer<typeof DescribeEventsRequestSchema>

export const OrganizationEventSchema = z
  .object({
    arn: z
      .intersection(
        EventArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier for the event. The event ARN has the <code>arn:aws:health:<i>event-region</i>::event/<i>SERVICE</i>/<i>EVENT_TYPE_CODE</i>/<i>EVENT_TYPE_PLUS_ID</i> </code> format.</p> <p>For example, an event ARN might look like the following:</p> <p> <code>arn:aws:health:us-east-1::event/EC2/EC2_INSTANCE_RETIREMENT_SCHEDULED/EC2_INSTANCE_RETIREMENT_SCHEDULED_ABC123-DEF456</code> </p>',
          }),
      )
      .exactOptional(),
    service: z
      .intersection(
        ServiceSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services service that is affected by the event, such as EC2 and RDS.',
          }),
      )
      .exactOptional(),
    eventTypeCode: z
      .intersection(
        EventTypeCodeSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier for the event type. The format is <code>AWS_SERVICE_DESCRIPTION</code>. For example, <code>AWS_EC2_SYSTEM_MAINTENANCE_EVENT</code>.',
          }),
      )
      .exactOptional(),
    eventTypeCategory: z
      .intersection(
        EventTypeCategorySchema,
        z
          .any()
          .meta({
            description:
              "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
          }),
      )
      .exactOptional(),
    eventScopeCode: z
      .intersection(
        EventScopeCodeSchema,
        z
          .any()
          .meta({
            description:
              "<p>This parameter specifies if the Health event is a public Amazon Web Services service event or an account-specific event.</p> <ul> <li> <p>If the <code>eventScopeCode</code> value is <code>PUBLIC</code>, then the <code>affectedAccounts</code> value is always empty.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>ACCOUNT_SPECIFIC</code>, then the <code>affectedAccounts</code> value lists the affected Amazon Web Services accounts in your organization. For example, if an event affects a service such as Amazon Elastic Compute Cloud and you have Amazon Web Services accounts that use that service, those account IDs appear in the response.</p> </li> <li> <p>If the <code>eventScopeCode</code> value is <code>NONE</code>, then the <code>eventArn</code> that you specified in the request is invalid or doesn't exist.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    region: z
      .intersection(
        RegionSchema,
        z.any().meta({ description: 'The Amazon Web Services Region name of the event.' }),
      )
      .exactOptional(),
    startTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the event began.' }),
      )
      .exactOptional(),
    endTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the event ended.' }),
      )
      .exactOptional(),
    lastUpdatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The most recent date and time that the event was updated.' }),
      )
      .exactOptional(),
    statusCode: z
      .intersection(
        EventStatusCodeSchema,
        z
          .any()
          .meta({
            description:
              'The most recent status of the event. Possible values are <code>open</code>, <code>closed</code>, and <code>upcoming</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Summary information about an event, returned by the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventsForOrganization.html">DescribeEventsForOrganization</a> operation.',
  })

export type OrganizationEvent = z.infer<typeof OrganizationEventSchema>

export const OrganizationEventListSchema = z.array(OrganizationEventSchema)

export type OrganizationEventList = z.infer<typeof OrganizationEventListSchema>

export const DescribeEventsForOrganizationResponseSchema = z.object({
  events: z
    .intersection(
      OrganizationEventListSchema,
      z.any().meta({ description: 'The events that match the specified filter criteria.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventsForOrganizationResponse = z.infer<
  typeof DescribeEventsForOrganizationResponseSchema
>

export const AwsAccountIdsListSchema = z.array(AccountIdSchema).min(1).max(50)

export type AwsAccountIdsList = z.infer<typeof AwsAccountIdsListSchema>

export const OrganizationEventFilterSchema = z
  .object({
    eventTypeCodes: z
      .intersection(
        EventTypeList2Schema,
        z
          .any()
          .meta({
            description:
              'A list of unique identifiers for event types. For example, <code>"AWS_EC2_SYSTEM_MAINTENANCE_EVENT","AWS_RDS_MAINTENANCE_SCHEDULED".</code> ',
          }),
      )
      .exactOptional(),
    awsAccountIds: z
      .intersection(
        AwsAccountIdsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of 12-digit Amazon Web Services account numbers that contains the affected entities.',
          }),
      )
      .exactOptional(),
    services: z
      .intersection(
        ServiceListSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Web Services services associated with the event. For example, <code>EC2</code>, <code>RDS</code>.',
          }),
      )
      .exactOptional(),
    regions: z
      .intersection(
        RegionListSchema,
        z.any().meta({ description: 'A list of Amazon Web Services Regions.' }),
      )
      .exactOptional(),
    startTime: DateTimeRangeSchema.exactOptional(),
    endTime: DateTimeRangeSchema.exactOptional(),
    lastUpdatedTime: DateTimeRangeSchema.exactOptional(),
    entityArns: z
      .intersection(
        EntityArnListSchema,
        z.any().meta({ description: 'A list of entity ARNs (unique identifiers).' }),
      )
      .exactOptional(),
    entityValues: z
      .intersection(
        EntityValueListSchema,
        z
          .any()
          .meta({
            description:
              'A list of entity identifiers, such as EC2 instance IDs (i-34ab692e) or EBS volumes (vol-426ab23e).',
          }),
      )
      .exactOptional(),
    eventTypeCategories: z
      .intersection(
        EventTypeCategoryListSchema,
        z
          .any()
          .meta({
            description:
              "A list of event type category codes. Possible values are <code>issue</code>, <code>accountNotification</code>, or <code>scheduledChange</code>. Currently, the <code>investigation</code> value isn't supported at this time.",
          }),
      )
      .exactOptional(),
    eventStatusCodes: z
      .intersection(
        EventStatusCodeListSchema,
        z.any().meta({ description: 'A list of event status codes.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The values to filter results from the <a href="https://docs.aws.amazon.com/health/latest/APIReference/API_DescribeEventsForOrganization.html">DescribeEventsForOrganization</a> operation.',
  })

export type OrganizationEventFilter = z.infer<typeof OrganizationEventFilterSchema>

export const DescribeEventsForOrganizationRequestSchema = z.object({
  filter: z
    .intersection(
      OrganizationEventFilterSchema,
      z.any().meta({ description: 'Values to narrow the results returned.' }),
    )
    .exactOptional(),
  nextToken: z
    .intersection(
      NextTokenSchema,
      z
        .any()
        .meta({
          description:
            'If the results of a search are large, only a portion of the results are returned, and a <code>nextToken</code> pagination token is returned in the response. To retrieve the next batch of results, reissue the search request and include the returned token. When all results have been returned, the response does not contain a pagination token value.',
        }),
    )
    .exactOptional(),
  maxResults: z
    .intersection(
      MaxResultsLowerRangeSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of items to return in one batch, between 10 and 100, inclusive.',
        }),
    )
    .exactOptional(),
  locale: z
    .intersection(
      LocaleSchema,
      z
        .any()
        .meta({
          description:
            'The locale (language) to return information in. English (en) is the default and the only supported value at this time.',
        }),
    )
    .exactOptional(),
})

export type DescribeEventsForOrganizationRequest = z.infer<
  typeof DescribeEventsForOrganizationRequestSchema
>

export const HealthServiceAccessStatusForOrganizationSchema = z.string()

export type HealthServiceAccessStatusForOrganization = z.infer<
  typeof HealthServiceAccessStatusForOrganizationSchema
>

export const DescribeHealthServiceStatusForOrganizationResponseSchema = z.object({
  healthServiceAccessStatusForOrganization: z
    .intersection(
      HealthServiceAccessStatusForOrganizationSchema,
      z
        .any()
        .meta({
          description:
            '<p>Information about the status of enabling or disabling the Health organizational view feature in your organization.</p> <p>Valid values are <code>ENABLED | DISABLED | PENDING</code>. </p>',
        }),
    )
    .exactOptional(),
})

export type DescribeHealthServiceStatusForOrganizationResponse = z.infer<
  typeof DescribeHealthServiceStatusForOrganizationResponseSchema
>

export const ConcurrentModificationExceptionSchema = z.any()

export type ConcurrentModificationException = z.infer<typeof ConcurrentModificationExceptionSchema>

export const MetadataKeySchema = z.string().max(32766)

export type MetadataKey = z.infer<typeof MetadataKeySchema>

export const TagKeySchema = z
  .string()
  .regex(/.{0,127}/)
  .max(127)

export type TagKey = z.infer<typeof TagKeySchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetAWSHealth20160804DescribeAffectedAccountsForOrganizationHandler =
  defineHandler({
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHealth_20160804.DescribeAffectedAccountsForOrganization'),
    }),
    json: DescribeAffectedAccountsForOrganizationRequestSchema,
    response: DescribeAffectedAccountsForOrganizationResponseSchema,
  })

export const postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHealth_20160804.DescribeAffectedEntities'),
  }),
  json: DescribeAffectedEntitiesRequestSchema,
  response: DescribeAffectedEntitiesResponseSchema,
})

export const postXAmzTargetAWSHealth20160804DescribeAffectedEntitiesForOrganizationHandler =
  defineHandler({
    query: z.object({
      maxResults: z.string().exactOptional(),
      nextToken: z.string().exactOptional(),
    }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHealth_20160804.DescribeAffectedEntitiesForOrganization'),
    }),
    json: DescribeAffectedEntitiesForOrganizationRequestSchema,
    response: DescribeAffectedEntitiesForOrganizationResponseSchema,
  })

export const postXAmzTargetAWSHealth20160804DescribeEntityAggregatesHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHealth_20160804.DescribeEntityAggregates'),
  }),
  json: DescribeEntityAggregatesRequestSchema,
  response: DescribeEntityAggregatesResponseSchema,
})

export const postXAmzTargetAWSHealth20160804DescribeEventAggregatesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHealth_20160804.DescribeEventAggregates'),
  }),
  json: DescribeEventAggregatesRequestSchema,
  response: DescribeEventAggregatesResponseSchema,
})

export const postXAmzTargetAWSHealth20160804DescribeEventDetailsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHealth_20160804.DescribeEventDetails'),
  }),
  json: DescribeEventDetailsRequestSchema,
  response: DescribeEventDetailsResponseSchema,
})

export const postXAmzTargetAWSHealth20160804DescribeEventDetailsForOrganizationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHealth_20160804.DescribeEventDetailsForOrganization'),
    }),
    json: DescribeEventDetailsForOrganizationRequestSchema,
    response: DescribeEventDetailsForOrganizationResponseSchema,
  })

export const postXAmzTargetAWSHealth20160804DescribeEventTypesHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHealth_20160804.DescribeEventTypes'),
  }),
  json: DescribeEventTypesRequestSchema,
  response: DescribeEventTypesResponseSchema,
})

export const postXAmzTargetAWSHealth20160804DescribeEventsHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHealth_20160804.DescribeEvents'),
  }),
  json: DescribeEventsRequestSchema,
  response: DescribeEventsResponseSchema,
})

export const postXAmzTargetAWSHealth20160804DescribeEventsForOrganizationHandler = defineHandler({
  query: z.object({
    maxResults: z.string().exactOptional(),
    nextToken: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('AWSHealth_20160804.DescribeEventsForOrganization'),
  }),
  json: DescribeEventsForOrganizationRequestSchema,
  response: DescribeEventsForOrganizationResponseSchema,
})

export const postXAmzTargetAWSHealth20160804DescribeHealthServiceStatusForOrganizationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHealth_20160804.DescribeHealthServiceStatusForOrganization'),
    }),
    response: DescribeHealthServiceStatusForOrganizationResponseSchema,
  })

export const postXAmzTargetAWSHealth20160804DisableHealthServiceAccessForOrganizationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHealth_20160804.DisableHealthServiceAccessForOrganization'),
    }),
  })

export const postXAmzTargetAWSHealth20160804EnableHealthServiceAccessForOrganizationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSHealth_20160804.EnableHealthServiceAccessForOrganization'),
    }),
  })
