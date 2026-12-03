import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(PageSearchFilterSchema),
          limit: Type.Optional(LimitSearchFilterSchema),
          value: Type.Optional(AttributeValueSchema),
          type: Type.Optional(AttributeTypeSchema),
          category: Type.Optional(AttributeCategorySchema),
          org: Type.Optional(Type.Union([OrganisationIdSchema, OrganisationNameSchema])),
          tags: Type.Optional(TagsRestSearchFilterSchema),
          event_tags: Type.Optional(TagsRestSearchFilterSchema),
          searchall: Type.Optional(SearchAllRestSearchFilterSchema),
          from: Type.Optional(DateRestSearchFilterSchema),
          to: Type.Optional(DateRestSearchFilterSchema),
          last: Type.Optional(LastRestSearchFilterSchema),
          eventid: Type.Optional(EventIdSchema),
          withAttachments: Type.Optional(WithAttachmentsRestSearchFilterSchema),
          sharinggroup: Type.Optional(SharingGroupIDRestSearchFilterSchema),
          metadata: Type.Optional(MetadataRestSearchFilterSchema),
          uuid: Type.Optional(UUIDSchema),
          publish_timestamp: Type.Optional(TimestampSchema),
          timestamp: Type.Optional(TimestampSchema),
          published: Type.Optional(PublishedFlagSchema),
          enforceWarninglist: Type.Optional(EnforceWarninglistRestSearchFilterSchema),
          sgReferenceOnly: Type.Optional(
            Type.Boolean({ description: 'Will only return the sharing group ID' }),
          ),
          requested_attributes: Type.Optional(RequestedAttributesRestSearchFilterSchema),
          includeContext: Type.Optional(IncludeContextRestSearchFlagSchema),
          headerless: Type.Optional(HeaderlessRestSearchFlagSchema),
          includeWarninglistHits: Type.Optional(IncludeWarninglistHitsRestSearchFlagSchema),
          attackGalaxy: Type.Optional(AttackGalaxyRestSearchFilterSchema),
          to_ids: Type.Optional(ToIDSSchema),
          deleted: Type.Optional(SoftDeletedFlagValuesToIncludeSchema),
          excludeLocalTags: Type.Optional(ExcludeLocalTagsRestSearchFilterSchema),
          date: Type.Optional(DateRestSearchFilterSchema),
          includeSightingdb: Type.Optional(IncludeSightingDbRestSearchFlagSchema),
          tag: Type.Optional(TagNameSchema),
          object_relation: Type.Optional(ObjectRelationRestSearchFilterSchema),
          threat_level_id: Type.Optional(ThreatLevelIdSchema),
          extending: Type.Optional(ExtendingRestSearchFlagSchema),
          extended: Type.Optional(ExtendedRestSearchFlagSchema),
          returnFormat: Type.Optional(EventsRestSearchReturnFormatSchema),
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
    validator('json', toStandardSchemaV1(EventNoIdSchema)),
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
      toStandardSchemaV1(Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]) })),
    ),
    validator('json', toStandardSchemaV1(EventNoIdSchema)),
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
      toStandardSchemaV1(Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]) })),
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
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(PageSearchFilterSchema),
          limit: Type.Optional(LimitSearchFilterSchema),
          sort: Type.Optional(SortSearchFieldSchema),
          direction: Type.Optional(DirectionSearchFieldSchema),
          minimal: Type.Optional(
            Type.Union([
              Type.Boolean({
                description:
                  'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
                default: false,
              }),
              Type.Null(),
            ]),
          ),
          attribute: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Filter events matching the given string with attributes values',
                examples: ['covert channel'],
              }),
              Type.Null(),
            ]),
          ),
          eventid: Type.Optional(EventIdSchema),
          datefrom: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date',
                description: 'Event creation date is greater or equal',
                examples: ['2021-03-05'],
              }),
              Type.Null(),
            ]),
          ),
          dateuntil: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date',
                description: 'Event creation date is less or equal',
                examples: ['2021-03-05'],
              }),
              Type.Null(),
            ]),
          ),
          org: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Filter events by matching the creator organisation name',
                examples: ['CIRCL'],
              }),
              Type.Null(),
            ]),
          ),
          eventinfo: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Filter events by matching the event info text',
                examples: ['Phishing campaign'],
              }),
              Type.Null(),
            ]),
          ),
          tag: Type.Optional(TagNameSchema),
          tags: Type.Optional(
            Type.Union([
              Type.Array(TagNameSchema, {
                description:
                  'Filter events by matching *any* of the event tags of a given list of tag names',
                examples: [['tlp:amber', 'cycat:scope="exploit"']],
              }),
              Type.Null(),
            ]),
          ),
          distribution: Type.Optional(DistributionLevelIdSchema),
          sharinggroup: Type.Optional(SharingGroupIdSchema),
          analysis: Type.Optional(AnalysisLevelIdSchema),
          threatlevel: Type.Optional(ThreatLevelIdSchema),
          extending: Type.Optional(ExtendingRestSearchFlagSchema),
          extended: Type.Optional(ExtendedRestSearchFlagSchema),
          email: Type.Optional(
            Type.Union([
              Type.String({
                format: 'email',
                description: 'Filter events by matching the event creator user email',
                examples: ['admin@admin.test'],
              }),
              Type.Null(),
            ]),
          ),
          hasproposal: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
                examples: ['1'],
              }),
              Type.Null(),
            ]),
          ),
          timestamp: Type.Optional(
            Type.Union([
              Type.String({ description: 'Event timestamp greater or equal', examples: ['1'] }),
              Type.Null(),
            ]),
          ),
          publish_timestamp: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Event publish timestamp greater or equal',
                examples: ['1'],
              }),
              Type.Null(),
            ]),
          ),
          searchDatefrom: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
                examples: ['2020-01-20'],
              }),
              Type.Null(),
            ]),
          ),
          searchDateuntil: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
                examples: ['2020-01-20'],
              }),
              Type.Null(),
            ]),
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
      toStandardSchemaV1(Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]) })),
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
      toStandardSchemaV1(Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]) })),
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
      toStandardSchemaV1(Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]) })),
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
      toStandardSchemaV1(
        Type.Object({
          eventId: Type.Union([EventIdSchema, UUIDSchema]),
          tagId: TagIdSchema,
          local: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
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
      toStandardSchemaV1(
        Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]), tagId: TagIdSchema }),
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
      toStandardSchemaV1(Type.Object({ eventId: Type.Union([EventIdSchema, UUIDSchema]) })),
    ),
    validator('json', toStandardSchemaV1(EnrichModulesListSchema)),
    (c) => { throw new Error('Not implemented') },
  )
