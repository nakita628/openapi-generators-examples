import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'value?': AttributeValueSchema,
        'type?': AttributeTypeSchema,
        'category?': AttributeCategorySchema,
        'org?': type(OrganisationIdSchema).or(OrganisationNameSchema),
        'tags?': TagsRestSearchFilterSchema,
        'event_tags?': TagsRestSearchFilterSchema,
        'searchall?': SearchAllRestSearchFilterSchema,
        'from?': DateRestSearchFilterSchema,
        'to?': DateRestSearchFilterSchema,
        'last?': LastRestSearchFilterSchema,
        'eventid?': EventIdSchema,
        'withAttachments?': WithAttachmentsRestSearchFilterSchema,
        'sharinggroup?': SharingGroupIDRestSearchFilterSchema,
        'metadata?': MetadataRestSearchFilterSchema,
        'uuid?': UUIDSchema,
        'publish_timestamp?': TimestampSchema,
        'timestamp?': TimestampSchema,
        'published?': PublishedFlagSchema,
        'enforceWarninglist?': EnforceWarninglistRestSearchFilterSchema,
        'sgReferenceOnly?': type('boolean').describe('Will only return the sharing group ID'),
        'requested_attributes?': RequestedAttributesRestSearchFilterSchema,
        'includeContext?': IncludeContextRestSearchFlagSchema,
        'headerless?': HeaderlessRestSearchFlagSchema,
        'includeWarninglistHits?': IncludeWarninglistHitsRestSearchFlagSchema,
        'attackGalaxy?': AttackGalaxyRestSearchFilterSchema,
        'to_ids?': ToIDSSchema,
        'deleted?': SoftDeletedFlagValuesToIncludeSchema,
        'excludeLocalTags?': ExcludeLocalTagsRestSearchFilterSchema,
        'date?': DateRestSearchFilterSchema,
        'includeSightingdb?': IncludeSightingDbRestSearchFlagSchema,
        'tag?': TagNameSchema,
        'object_relation?': ObjectRelationRestSearchFilterSchema,
        'threat_level_id?': ThreatLevelIdSchema,
        'extending?': ExtendingRestSearchFlagSchema,
        'extended?': ExtendedRestSearchFlagSchema,
        'returnFormat?': EventsRestSearchReturnFormatSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/add', sValidator('json', EventNoIdSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/events/edit/:eventId',
    sValidator('param', type({ eventId: type(EventIdSchema).or(UUIDSchema) })),
    sValidator('json', EventNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/delete/:eventId',
    sValidator('param', type({ eventId: type(EventIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events', (c) => { throw new Error('Not implemented') })
  .post(
    '/events/index',
    sValidator(
      'json',
      type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'sort?': SortSearchFieldSchema,
        'direction?': DirectionSearchFieldSchema,
        'minimal?': type('boolean | null').describe(
          'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
        ),
        'attribute?': type('string | null').describe(
          'Filter events matching the given string with attributes values',
        ),
        'eventid?': EventIdSchema,
        'datefrom?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('Event creation date is greater or equal'),
        'dateuntil?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        )
          .or('null')
          .describe('Event creation date is less or equal'),
        'org?': type('string | null').describe(
          'Filter events by matching the creator organisation name',
        ),
        'eventinfo?': type('string | null').describe(
          'Filter events by matching the event info text',
        ),
        'tag?': TagNameSchema,
        'tags?': type(type(TagNameSchema).array())
          .or('null')
          .describe(
            'Filter events by matching *any* of the event tags of a given list of tag names',
          ),
        'distribution?': DistributionLevelIdSchema,
        'sharinggroup?': SharingGroupIdSchema,
        'analysis?': AnalysisLevelIdSchema,
        'threatlevel?': ThreatLevelIdSchema,
        'extending?': ExtendingRestSearchFlagSchema,
        'extended?': ExtendedRestSearchFlagSchema,
        'email?': type('string.email | null').describe(
          'Filter events by matching the event creator user email',
        ),
        'hasproposal?': type('string | null').describe(
          'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
        ),
        'timestamp?': type('string | null').describe('Event timestamp greater or equal'),
        'publish_timestamp?': type('string | null').describe(
          'Event publish timestamp greater or equal',
        ),
        'searchDatefrom?': type('string | null').describe(
          'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
        ),
        'searchDateuntil?': type('string | null').describe(
          'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/view/:eventId',
    sValidator('param', type({ eventId: type(EventIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/publish/:eventId',
    sValidator('param', type({ eventId: type(EventIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/unpublish/:eventId',
    sValidator('param', type({ eventId: type(EventIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/addTag/:eventId/:tagId/local::local',
    sValidator(
      'param',
      type({
        eventId: type(EventIdSchema).or(UUIDSchema),
        tagId: TagIdSchema,
        local: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/removeTag/:eventId/:tagId',
    sValidator('param', type({ eventId: type(EventIdSchema).or(UUIDSchema), tagId: TagIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/enrichEvent/:eventId',
    sValidator('param', type({ eventId: type(EventIdSchema).or(UUIDSchema) })),
    sValidator('json', EnrichModulesListSchema),
    (c) => { throw new Error('Not implemented') },
  )
