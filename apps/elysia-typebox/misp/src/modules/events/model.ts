import { t, type UnwrapSchema } from 'elysia'
import {
  AnalysisLevelIdSchema,
  AttackGalaxyRestSearchFilterSchema,
  AttributeCategorySchema,
  AttributeTypeSchema,
  AttributeValueSchema,
  DateRestSearchFilterSchema,
  DirectionSearchFieldSchema,
  DistributionLevelIdSchema,
  EnforceWarninglistRestSearchFilterSchema,
  EventIdSchema,
  EventRestSearchListSchema,
  EventsRestSearchReturnFormatSchema,
  ExcludeLocalTagsRestSearchFilterSchema,
  ExtendedEventSchema,
  ExtendedRestSearchFlagSchema,
  ExtendingRestSearchFlagSchema,
  HeaderlessRestSearchFlagSchema,
  IncludeContextRestSearchFlagSchema,
  IncludeSightingDbRestSearchFlagSchema,
  IncludeWarninglistHitsRestSearchFlagSchema,
  LastRestSearchFilterSchema,
  LimitSearchFilterSchema,
  MetadataRestSearchFilterSchema,
  ObjectRelationRestSearchFilterSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  PageSearchFilterSchema,
  PublishedFlagSchema,
  RequestedAttributesRestSearchFilterSchema,
  SearchAllRestSearchFilterSchema,
  SharingGroupIDRestSearchFilterSchema,
  SharingGroupIdSchema,
  SoftDeletedFlagValuesToIncludeSchema,
  SortSearchFieldSchema,
  TagNameSchema,
  TagsRestSearchFilterSchema,
  ThreatLevelIdSchema,
  TimestampSchema,
  ToIDSSchema,
  UUIDSchema,
  WithAttachmentsRestSearchFilterSchema,
} from '../../components/schemas'

export const EventsModel = {
  restSearchEventsBody: t.Object({
    page: t.Optional(PageSearchFilterSchema),
    limit: t.Optional(LimitSearchFilterSchema),
    value: t.Optional(AttributeValueSchema),
    type: t.Optional(AttributeTypeSchema),
    category: t.Optional(AttributeCategorySchema),
    org: t.Optional(t.Union([OrganisationIdSchema, OrganisationNameSchema])),
    tags: t.Optional(TagsRestSearchFilterSchema),
    event_tags: t.Optional(TagsRestSearchFilterSchema),
    searchall: t.Optional(SearchAllRestSearchFilterSchema),
    from: t.Optional(DateRestSearchFilterSchema),
    to: t.Optional(DateRestSearchFilterSchema),
    last: t.Optional(LastRestSearchFilterSchema),
    eventid: t.Optional(EventIdSchema),
    withAttachments: t.Optional(WithAttachmentsRestSearchFilterSchema),
    sharinggroup: t.Optional(SharingGroupIDRestSearchFilterSchema),
    metadata: t.Optional(MetadataRestSearchFilterSchema),
    uuid: t.Optional(UUIDSchema),
    publish_timestamp: t.Optional(TimestampSchema),
    timestamp: t.Optional(TimestampSchema),
    published: t.Optional(PublishedFlagSchema),
    enforceWarninglist: t.Optional(EnforceWarninglistRestSearchFilterSchema),
    sgReferenceOnly: t.Optional(
      t.Boolean({ description: 'Will only return the sharing group ID' }),
    ),
    requested_attributes: t.Optional(RequestedAttributesRestSearchFilterSchema),
    includeContext: t.Optional(IncludeContextRestSearchFlagSchema),
    headerless: t.Optional(HeaderlessRestSearchFlagSchema),
    includeWarninglistHits: t.Optional(IncludeWarninglistHitsRestSearchFlagSchema),
    attackGalaxy: t.Optional(AttackGalaxyRestSearchFilterSchema),
    to_ids: t.Optional(ToIDSSchema),
    deleted: t.Optional(SoftDeletedFlagValuesToIncludeSchema),
    excludeLocalTags: t.Optional(ExcludeLocalTagsRestSearchFilterSchema),
    date: t.Optional(DateRestSearchFilterSchema),
    includeSightingdb: t.Optional(IncludeSightingDbRestSearchFlagSchema),
    tag: t.Optional(TagNameSchema),
    object_relation: t.Optional(ObjectRelationRestSearchFilterSchema),
    threat_level_id: t.Optional(ThreatLevelIdSchema),
    extending: t.Optional(ExtendingRestSearchFlagSchema),
    extended: t.Optional(ExtendedRestSearchFlagSchema),
    returnFormat: t.Optional(EventsRestSearchReturnFormatSchema),
  }),
  restSearchEventsResponse200: t.Object({ response: t.Optional(EventRestSearchListSchema) }),
  editEventParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteEventParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteEventResponse200: t.Object({
    saved: t.Optional(
      t.Boolean({
        description: '`true` if the event was successfully deleted, `false` if it failed',
      }),
    ),
    success: t.Optional(
      t.Union([
        t.Boolean({
          description: '`true` if the event was successfully deleted, `false` if it failed',
        }),
        t.Null(),
      ]),
    ),
    name: t.Optional(t.String({ example: 'Event deleted.' })),
    message: t.Optional(t.String({ example: 'Could not delete Event' })),
    url: t.Optional(t.String({ example: '/events/delete/1' })),
    errors: t.Optional(
      t.Union([
        t.String({
          example: 'Event was not deleted.',
          description: 'Only present if an error occurred when deleting the event',
        }),
        t.Null(),
      ]),
    ),
  }),
  searchEventsBody: t.Object({
    page: t.Optional(PageSearchFilterSchema),
    limit: t.Optional(LimitSearchFilterSchema),
    sort: t.Optional(SortSearchFieldSchema),
    direction: t.Optional(DirectionSearchFieldSchema),
    minimal: t.Optional(
      t.Union([
        t.Boolean({
          description:
            'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
          default: false,
        }),
        t.Null(),
      ]),
    ),
    attribute: t.Optional(
      t.Union([
        t.String({
          example: 'covert channel',
          description: 'Filter events matching the given string with attributes values',
        }),
        t.Null(),
      ]),
    ),
    eventid: t.Optional(EventIdSchema),
    datefrom: t.Optional(
      t.Union([
        t.Date({ example: '2021-03-05', description: 'Event creation date is greater or equal' }),
        t.Null(),
      ]),
    ),
    dateuntil: t.Optional(
      t.Union([
        t.Date({ example: '2021-03-05', description: 'Event creation date is less or equal' }),
        t.Null(),
      ]),
    ),
    org: t.Optional(
      t.Union([
        t.String({
          example: 'CIRCL',
          description: 'Filter events by matching the creator organisation name',
        }),
        t.Null(),
      ]),
    ),
    eventinfo: t.Optional(
      t.Union([
        t.String({
          example: 'Phishing campaign',
          description: 'Filter events by matching the event info text',
        }),
        t.Null(),
      ]),
    ),
    tag: t.Optional(TagNameSchema),
    tags: t.Optional(
      t.Union([
        t.Array(TagNameSchema, {
          example: ['tlp:amber', 'cycat:scope="exploit"'],
          description:
            'Filter events by matching *any* of the event tags of a given list of tag names',
        }),
        t.Null(),
      ]),
    ),
    distribution: t.Optional(DistributionLevelIdSchema),
    sharinggroup: t.Optional(SharingGroupIdSchema),
    analysis: t.Optional(AnalysisLevelIdSchema),
    threatlevel: t.Optional(ThreatLevelIdSchema),
    extending: t.Optional(ExtendingRestSearchFlagSchema),
    extended: t.Optional(ExtendedRestSearchFlagSchema),
    email: t.Optional(
      t.Union([
        t.String({
          format: 'email',
          example: 'admin@admin.test',
          description: 'Filter events by matching the event creator user email',
        }),
        t.Null(),
      ]),
    ),
    hasproposal: t.Optional(
      t.Union([
        t.String({
          example: '1',
          description:
            'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
        }),
        t.Null(),
      ]),
    ),
    timestamp: t.Optional(
      t.Union([
        t.String({ example: '1', description: 'Event timestamp greater or equal' }),
        t.Null(),
      ]),
    ),
    publish_timestamp: t.Optional(
      t.Union([
        t.String({ example: '1', description: 'Event publish timestamp greater or equal' }),
        t.Null(),
      ]),
    ),
    searchDatefrom: t.Optional(
      t.Union([
        t.String({
          example: '2020-01-20',
          description:
            'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
        }),
        t.Null(),
      ]),
    ),
    searchDateuntil: t.Optional(
      t.Union([
        t.String({
          example: '2020-01-20',
          description:
            'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
        }),
        t.Null(),
      ]),
    ),
  }),
  getEventByIdParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  getEventByIdResponse200: t.Object({ Event: t.Optional(ExtendedEventSchema) }),
  publishEventParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  publishEventResponse200: t.Object({
    name: t.Optional(t.String({ example: 'Publish' })),
    message: t.Optional(t.String({ example: 'Job queued' })),
    url: t.Optional(t.String({ example: 'https://misp.local/events/alert/1' })),
    id: t.Optional(t.String({ pattern: '^\\d+$' })),
  }),
  unpublishEventParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  unpublishEventResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'Event unpublished.' })),
    message: t.Optional(t.String({ example: 'Event unpublished.' })),
    url: t.Optional(t.String({ example: '/events/unpublish/1' })),
  }),
  tagEventParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
    tagId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
    local: t.Boolean(),
  }),
  tagEventResponse200: t.Object({
    saved: t.Optional(
      t.Boolean({ description: '`true` if the tag was successfully added, `false` if it failed' }),
    ),
    success: t.Optional(
      t.Union([
        t.String({
          example: 'Tag added.',
          description: 'Present if the tag was successfully added',
        }),
        t.Null(),
      ]),
    ),
    check_publish: t.Optional(t.Union([t.Boolean(), t.Null()])),
    errors: t.Optional(t.Union([t.String({ example: 'Tag could not be added.' }), t.Null()])),
  }),
  untagEventParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
    tagId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  untagEventResponse200: t.Object({
    saved: t.Optional(
      t.Boolean({
        description: '`true` if the tag was successfully removed, `false` if it failed',
      }),
    ),
    success: t.Optional(
      t.Union([
        t.String({
          example: 'Tag removed.',
          description: 'Present if the tag was successfully added',
        }),
        t.Null(),
      ]),
    ),
    check_publish: t.Optional(t.Union([t.Boolean(), t.Null()])),
    errors: t.Optional(t.Union([t.String({ example: 'Tag could not be added.' }), t.Null()])),
  }),
  enrichEventParams: t.Object({
    eventId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  enrichEventResponse200: t.Object({
    saved: t.Optional(
      t.Boolean({ description: 'Present and `true` if the event was successfully enriched.' }),
    ),
    success: t.Optional(t.Boolean({ description: 'Status message of the operation.' })),
    name: t.Optional(t.String({ example: 'enrichEvent' })),
    message: t.Optional(t.String({ example: 'enrichEvent' })),
    url: t.Optional(t.String({ example: '/events/enrichEvent/1' })),
    data: t.Optional(
      t.String({ example: '#1 attributes have been created during the enrichment process.' }),
    ),
    id: t.Optional(t.String({ example: '1' })),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
