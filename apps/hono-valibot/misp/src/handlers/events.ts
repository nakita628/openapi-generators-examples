import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
} from '../components'

export const eventsHandler = new Hono()
  .post(
    '/events/restSearch',
    sValidator(
      'json',
      v.partial(
        v.object({
          page: PageSearchFilterSchema,
          limit: LimitSearchFilterSchema,
          value: AttributeValueSchema,
          type: AttributeTypeSchema,
          category: AttributeCategorySchema,
          org: v.union([OrganisationIdSchema, OrganisationNameSchema]),
          tags: TagsRestSearchFilterSchema,
          event_tags: TagsRestSearchFilterSchema,
          searchall: SearchAllRestSearchFilterSchema,
          from: DateRestSearchFilterSchema,
          to: DateRestSearchFilterSchema,
          last: LastRestSearchFilterSchema,
          eventid: EventIdSchema,
          withAttachments: WithAttachmentsRestSearchFilterSchema,
          sharinggroup: SharingGroupIDRestSearchFilterSchema,
          metadata: MetadataRestSearchFilterSchema,
          uuid: UUIDSchema,
          publish_timestamp: TimestampSchema,
          timestamp: TimestampSchema,
          published: PublishedFlagSchema,
          enforceWarninglist: EnforceWarninglistRestSearchFilterSchema,
          sgReferenceOnly: v.pipe(
            v.boolean(),
            v.description('Will only return the sharing group ID'),
          ),
          requested_attributes: RequestedAttributesRestSearchFilterSchema,
          includeContext: IncludeContextRestSearchFlagSchema,
          headerless: HeaderlessRestSearchFlagSchema,
          includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema,
          attackGalaxy: AttackGalaxyRestSearchFilterSchema,
          to_ids: ToIDSSchema,
          deleted: SoftDeletedFlagValuesToIncludeSchema,
          excludeLocalTags: ExcludeLocalTagsRestSearchFilterSchema,
          date: DateRestSearchFilterSchema,
          includeSightingdb: IncludeSightingDbRestSearchFlagSchema,
          tag: TagNameSchema,
          object_relation: ObjectRelationRestSearchFilterSchema,
          threat_level_id: ThreatLevelIdSchema,
          extending: ExtendingRestSearchFlagSchema,
          extended: ExtendedRestSearchFlagSchema,
          returnFormat: EventsRestSearchReturnFormatSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/add', sValidator('json', EventNoIdSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/events/edit/:eventId',
    sValidator('param', v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) })),
    sValidator('json', EventNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/delete/:eventId',
    sValidator('param', v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events', (c) => { throw new Error('Not implemented') })
  .post(
    '/events/index',
    sValidator(
      'json',
      v.object({
        page: v.optional(PageSearchFilterSchema),
        limit: v.optional(LimitSearchFilterSchema),
        sort: v.optional(SortSearchFieldSchema),
        direction: v.optional(DirectionSearchFieldSchema),
        minimal: v.pipe(
          v.optional(v.nullable(v.boolean()), false),
          v.description(
            'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
          ),
        ),
        attribute: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Filter events matching the given string with attributes values'),
            v.metadata({ examples: ['covert channel'] }),
          ),
        ),
        eventid: v.optional(EventIdSchema),
        datefrom: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('Event creation date is greater or equal'),
            v.metadata({ examples: ['2021-03-05'] }),
          ),
        ),
        dateuntil: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description('Event creation date is less or equal'),
            v.metadata({ examples: ['2021-03-05'] }),
          ),
        ),
        org: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Filter events by matching the creator organisation name'),
            v.metadata({ examples: ['CIRCL'] }),
          ),
        ),
        eventinfo: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Filter events by matching the event info text'),
            v.metadata({ examples: ['Phishing campaign'] }),
          ),
        ),
        tag: v.optional(TagNameSchema),
        tags: v.optional(
          v.pipe(
            v.nullable(v.array(TagNameSchema)),
            v.description(
              'Filter events by matching *any* of the event tags of a given list of tag names',
            ),
            v.metadata({ examples: [['tlp:amber', 'cycat:scope="exploit"']] }),
          ),
        ),
        distribution: v.optional(DistributionLevelIdSchema),
        sharinggroup: v.optional(SharingGroupIdSchema),
        analysis: v.optional(AnalysisLevelIdSchema),
        threatlevel: v.optional(ThreatLevelIdSchema),
        extending: v.optional(ExtendingRestSearchFlagSchema),
        extended: v.optional(ExtendedRestSearchFlagSchema),
        email: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.email())),
            v.description('Filter events by matching the event creator user email'),
            v.metadata({ examples: ['admin@admin.test'] }),
          ),
        ),
        hasproposal: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
            ),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        timestamp: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Event timestamp greater or equal'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        publish_timestamp: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Event publish timestamp greater or equal'),
            v.metadata({ examples: ['1'] }),
          ),
        ),
        searchDatefrom: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
            ),
            v.metadata({ examples: ['2020-01-20'] }),
          ),
        ),
        searchDateuntil: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
            ),
            v.metadata({ examples: ['2020-01-20'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/view/:eventId',
    sValidator('param', v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/publish/:eventId',
    sValidator('param', v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/unpublish/:eventId',
    sValidator('param', v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/addTag/:eventId/:tagId/local::local',
    sValidator(
      'param',
      v.object({
        eventId: v.union([EventIdSchema, UUIDSchema]),
        tagId: TagIdSchema,
        local: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/removeTag/:eventId/:tagId',
    sValidator(
      'param',
      v.object({ eventId: v.union([EventIdSchema, UUIDSchema]), tagId: TagIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/enrichEvent/:eventId',
    sValidator('param', v.object({ eventId: v.union([EventIdSchema, UUIDSchema]) })),
    sValidator('json', EnrichModulesListSchema),
    (c) => { throw new Error('Not implemented') },
  )
