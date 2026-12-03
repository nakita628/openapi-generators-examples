import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AttributeTypeSchema,
  AttributeValueSchema,
  AttributeCategorySchema,
  EventIdSchema,
  EventNoIdSchema,
  TagIdSchema,
  TagNameSchema,
  OrganisationIdSchema,
  OrganisationNameSchema,
  SharingGroupIdSchema,
  EnrichModulesListSchema,
  DistributionLevelIdSchema,
  ThreatLevelIdSchema,
  AnalysisLevelIdSchema,
  ToIDSSchema,
  UUIDSchema,
  TimestampSchema,
  SoftDeletedFlagValuesToIncludeSchema,
  ExtendingRestSearchFlagSchema,
  ExtendedRestSearchFlagSchema,
  PublishedFlagSchema,
  PageSearchFilterSchema,
  LimitSearchFilterSchema,
  SortSearchFieldSchema,
  DirectionSearchFieldSchema,
  DateRestSearchFilterSchema,
  LastRestSearchFilterSchema,
  TagsRestSearchFilterSchema,
  SearchAllRestSearchFilterSchema,
  SharingGroupIDRestSearchFilterSchema,
  MetadataRestSearchFilterSchema,
  EnforceWarninglistRestSearchFilterSchema,
  WithAttachmentsRestSearchFilterSchema,
  RequestedAttributesRestSearchFilterSchema,
  IncludeContextRestSearchFlagSchema,
  HeaderlessRestSearchFlagSchema,
  IncludeWarninglistHitsRestSearchFlagSchema,
  AttackGalaxyRestSearchFilterSchema,
  ExcludeLocalTagsRestSearchFilterSchema,
  IncludeSightingDbRestSearchFlagSchema,
  EventsRestSearchReturnFormatSchema,
  ObjectRelationRestSearchFilterSchema,
  AddEventResponseResponse,
  EditEventResponseResponse,
  DeleteEventResponseResponse,
  AddEventTagResponseResponse,
  RemoveEventTagResponseResponse,
  ExtendedEventListResponseResponse,
  ExtendedEventResponseResponse,
  EventsRestSearchResponseResponse,
  PublishEventResponseResponse,
  UnpublishEventResponseResponse,
  EnrichEventResponseResponse,
  ApiErrorResponseResponse,
  UnauthorizedApiErrorResponseResponse,
} from '../components'

export const eventsHandler = new Hono()
  .post(
    '/events/restSearch',
    describeRoute({
      summary: '[restSearch] Get a filtered and paginated list of events',
      operationId: 'restSearchEvents',
      description: '**This is the recommended endpoint for searching events.**\n',
      tags: ['Events'],
      responses: {
        '200': EventsRestSearchResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(PageSearchFilterSchema),
          limit: Schema.optionalKey(LimitSearchFilterSchema),
          value: Schema.optionalKey(AttributeValueSchema),
          type: Schema.optionalKey(AttributeTypeSchema),
          category: Schema.optionalKey(AttributeCategorySchema),
          org: Schema.optionalKey(Schema.Union([OrganisationIdSchema, OrganisationNameSchema])),
          tags: Schema.optionalKey(TagsRestSearchFilterSchema),
          event_tags: Schema.optionalKey(TagsRestSearchFilterSchema),
          searchall: Schema.optionalKey(SearchAllRestSearchFilterSchema),
          from: Schema.optionalKey(DateRestSearchFilterSchema),
          to: Schema.optionalKey(DateRestSearchFilterSchema),
          last: Schema.optionalKey(LastRestSearchFilterSchema),
          eventid: Schema.optionalKey(EventIdSchema),
          withAttachments: Schema.optionalKey(WithAttachmentsRestSearchFilterSchema),
          sharinggroup: Schema.optionalKey(SharingGroupIDRestSearchFilterSchema),
          metadata: Schema.optionalKey(MetadataRestSearchFilterSchema),
          uuid: Schema.optionalKey(UUIDSchema),
          publish_timestamp: Schema.optionalKey(TimestampSchema),
          timestamp: Schema.optionalKey(TimestampSchema),
          published: Schema.optionalKey(PublishedFlagSchema),
          enforceWarninglist: Schema.optionalKey(EnforceWarninglistRestSearchFilterSchema),
          sgReferenceOnly: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Will only return the sharing group ID' }),
          ),
          requested_attributes: Schema.optionalKey(RequestedAttributesRestSearchFilterSchema),
          includeContext: Schema.optionalKey(IncludeContextRestSearchFlagSchema),
          headerless: Schema.optionalKey(HeaderlessRestSearchFlagSchema),
          includeWarninglistHits: Schema.optionalKey(IncludeWarninglistHitsRestSearchFlagSchema),
          attackGalaxy: Schema.optionalKey(AttackGalaxyRestSearchFilterSchema),
          to_ids: Schema.optionalKey(ToIDSSchema),
          deleted: Schema.optionalKey(SoftDeletedFlagValuesToIncludeSchema),
          excludeLocalTags: Schema.optionalKey(ExcludeLocalTagsRestSearchFilterSchema),
          date: Schema.optionalKey(DateRestSearchFilterSchema),
          includeSightingdb: Schema.optionalKey(IncludeSightingDbRestSearchFlagSchema),
          tag: Schema.optionalKey(TagNameSchema),
          object_relation: Schema.optionalKey(ObjectRelationRestSearchFilterSchema),
          threat_level_id: Schema.optionalKey(ThreatLevelIdSchema),
          extending: Schema.optionalKey(ExtendingRestSearchFlagSchema),
          extended: Schema.optionalKey(ExtendedRestSearchFlagSchema),
          returnFormat: Schema.optionalKey(EventsRestSearchReturnFormatSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/add',
    describeRoute({
      summary: 'Add event',
      operationId: 'addEvent',
      tags: ['Events'],
      responses: {
        '200': AddEventResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator('json', Schema.toStandardSchemaV1(EventNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/edit/:eventId',
    describeRoute({
      summary: 'Edit event',
      operationId: 'editEvent',
      tags: ['Events'],
      responses: {
        '200': EditEventResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EventNoIdSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/delete/:eventId',
    describeRoute({
      summary: 'Delete event',
      operationId: 'deleteEvent',
      tags: ['Events'],
      responses: {
        '200': DeleteEventResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events',
    describeRoute({
      summary: 'Get a list of events',
      operationId: 'getEvents',
      tags: ['Events'],
      responses: {
        '200': ExtendedEventListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/index',
    describeRoute({
      summary: 'Search events',
      operationId: 'searchEvents',
      tags: ['Events'],
      responses: {
        '200': ExtendedEventListResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(PageSearchFilterSchema),
          limit: Schema.optionalKey(LimitSearchFilterSchema),
          sort: Schema.optionalKey(SortSearchFieldSchema),
          direction: Schema.optionalKey(DirectionSearchFieldSchema),
          minimal: Schema.NullOr(Schema.Boolean)
            .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
            .annotate({
              description:
                'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
            }),
          attribute: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filter events matching the given string with attributes values',
              jsonSchemaExamples: ['covert channel'],
            }),
          ),
          eventid: Schema.optionalKey(EventIdSchema),
          datefrom: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'Event creation date is greater or equal',
              jsonSchemaExamples: ['2021-03-05'],
            }),
          ),
          dateuntil: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ).annotate({
              description: 'Event creation date is less or equal',
              jsonSchemaExamples: ['2021-03-05'],
            }),
          ),
          org: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filter events by matching the creator organisation name',
              jsonSchemaExamples: ['CIRCL'],
            }),
          ),
          eventinfo: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Filter events by matching the event info text',
              jsonSchemaExamples: ['Phishing campaign'],
            }),
          ),
          tag: Schema.optionalKey(TagNameSchema),
          tags: Schema.optionalKey(
            Schema.NullOr(Schema.Array(TagNameSchema)).annotate({
              description:
                'Filter events by matching *any* of the event tags of a given list of tag names',
              jsonSchemaExamples: [['tlp:amber', 'cycat:scope="exploit"']],
            }),
          ),
          distribution: Schema.optionalKey(DistributionLevelIdSchema),
          sharinggroup: Schema.optionalKey(SharingGroupIdSchema),
          analysis: Schema.optionalKey(AnalysisLevelIdSchema),
          threatlevel: Schema.optionalKey(ThreatLevelIdSchema),
          extending: Schema.optionalKey(ExtendingRestSearchFlagSchema),
          extended: Schema.optionalKey(ExtendedRestSearchFlagSchema),
          email: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              ),
            ).annotate({
              description: 'Filter events by matching the event creator user email',
              jsonSchemaExamples: ['admin@admin.test'],
            }),
          ),
          hasproposal: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
              jsonSchemaExamples: ['1'],
            }),
          ),
          timestamp: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Event timestamp greater or equal',
              jsonSchemaExamples: ['1'],
            }),
          ),
          publish_timestamp: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Event publish timestamp greater or equal',
              jsonSchemaExamples: ['1'],
            }),
          ),
          searchDatefrom: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
              jsonSchemaExamples: ['2020-01-20'],
            }),
          ),
          searchDateuntil: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
              jsonSchemaExamples: ['2020-01-20'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/view/:eventId',
    describeRoute({
      summary: 'Get event by ID',
      operationId: 'getEventById',
      tags: ['Events'],
      responses: {
        '200': ExtendedEventResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/publish/:eventId',
    describeRoute({
      summary: 'Publish an event',
      operationId: 'publishEvent',
      tags: ['Events'],
      responses: {
        '200': PublishEventResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/unpublish/:eventId',
    describeRoute({
      summary: 'Unpublish an event',
      operationId: 'unpublishEvent',
      tags: ['Events'],
      responses: {
        '200': UnpublishEventResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/addTag/:eventId/:tagId/local::local',
    describeRoute({
      summary: 'Add event tag',
      operationId: 'tagEvent',
      tags: ['Events'],
      responses: {
        '200': AddEventTagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          eventId: Schema.Union([EventIdSchema, UUIDSchema]),
          tagId: TagIdSchema,
          local: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/removeTag/:eventId/:tagId',
    describeRoute({
      summary: 'Remove event tag',
      operationId: 'untagEvent',
      tags: ['Events'],
      responses: {
        '200': RemoveEventTagResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]), tagId: TagIdSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/enrichEvent/:eventId',
    describeRoute({
      summary: 'Enrich an event with the given modules',
      operationId: 'enrichEvent',
      tags: ['Events'],
      responses: {
        '200': EnrichEventResponseResponse,
        '403': UnauthorizedApiErrorResponseResponse,
        default: ApiErrorResponseResponse,
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ eventId: Schema.Union([EventIdSchema, UUIDSchema]) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(EnrichModulesListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
