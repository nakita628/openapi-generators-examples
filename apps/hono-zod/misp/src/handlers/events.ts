import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        value: AttributeValueSchema.exactOptional(),
        type: AttributeTypeSchema.exactOptional(),
        category: AttributeCategorySchema.exactOptional(),
        org: z.xor([OrganisationIdSchema, OrganisationNameSchema]).exactOptional(),
        tags: TagsRestSearchFilterSchema.exactOptional(),
        event_tags: TagsRestSearchFilterSchema.exactOptional(),
        searchall: SearchAllRestSearchFilterSchema.exactOptional(),
        from: DateRestSearchFilterSchema.exactOptional(),
        to: DateRestSearchFilterSchema.exactOptional(),
        last: LastRestSearchFilterSchema.exactOptional(),
        eventid: EventIdSchema.exactOptional(),
        withAttachments: WithAttachmentsRestSearchFilterSchema.exactOptional(),
        sharinggroup: SharingGroupIDRestSearchFilterSchema.exactOptional(),
        metadata: MetadataRestSearchFilterSchema.exactOptional(),
        uuid: UUIDSchema.exactOptional(),
        publish_timestamp: TimestampSchema.exactOptional(),
        timestamp: TimestampSchema.exactOptional(),
        published: PublishedFlagSchema.exactOptional(),
        enforceWarninglist: EnforceWarninglistRestSearchFilterSchema.exactOptional(),
        sgReferenceOnly: z
          .boolean()
          .meta({ description: 'Will only return the sharing group ID' })
          .exactOptional(),
        requested_attributes: RequestedAttributesRestSearchFilterSchema.exactOptional(),
        includeContext: IncludeContextRestSearchFlagSchema.exactOptional(),
        headerless: HeaderlessRestSearchFlagSchema.exactOptional(),
        includeWarninglistHits: IncludeWarninglistHitsRestSearchFlagSchema.exactOptional(),
        attackGalaxy: AttackGalaxyRestSearchFilterSchema.exactOptional(),
        to_ids: ToIDSSchema.exactOptional(),
        deleted: SoftDeletedFlagValuesToIncludeSchema.exactOptional(),
        excludeLocalTags: ExcludeLocalTagsRestSearchFilterSchema.exactOptional(),
        date: DateRestSearchFilterSchema.exactOptional(),
        includeSightingdb: IncludeSightingDbRestSearchFlagSchema.exactOptional(),
        tag: TagNameSchema.exactOptional(),
        object_relation: ObjectRelationRestSearchFilterSchema.exactOptional(),
        threat_level_id: ThreatLevelIdSchema.exactOptional(),
        extending: ExtendingRestSearchFlagSchema.exactOptional(),
        extended: ExtendedRestSearchFlagSchema.exactOptional(),
        returnFormat: EventsRestSearchReturnFormatSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/events/add', sValidator('json', EventNoIdSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/events/edit/:eventId',
    sValidator('param', z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) })),
    sValidator('json', EventNoIdSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/delete/:eventId',
    sValidator('param', z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/events', (c) => { throw new Error('Not implemented') })
  .post(
    '/events/index',
    sValidator(
      'json',
      z.object({
        page: PageSearchFilterSchema.exactOptional(),
        limit: LimitSearchFilterSchema.exactOptional(),
        sort: SortSearchFieldSchema.exactOptional(),
        direction: DirectionSearchFieldSchema.exactOptional(),
        minimal: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              'Returns a minimal version of the event, only events with `attributeCount` > 0 will be returned',
          })
          .exactOptional(),
        attribute: z
          .string()
          .nullable()
          .meta({
            description: 'Filter events matching the given string with attributes values',
            examples: ['covert channel'],
          })
          .exactOptional(),
        eventid: EventIdSchema.exactOptional(),
        datefrom: z.iso
          .date()
          .nullable()
          .meta({
            description: 'Event creation date is greater or equal',
            examples: ['2021-03-05'],
          })
          .exactOptional(),
        dateuntil: z.iso
          .date()
          .nullable()
          .meta({ description: 'Event creation date is less or equal', examples: ['2021-03-05'] })
          .exactOptional(),
        org: z
          .string()
          .nullable()
          .meta({
            description: 'Filter events by matching the creator organisation name',
            examples: ['CIRCL'],
          })
          .exactOptional(),
        eventinfo: z
          .string()
          .nullable()
          .meta({
            description: 'Filter events by matching the event info text',
            examples: ['Phishing campaign'],
          })
          .exactOptional(),
        tag: TagNameSchema.exactOptional(),
        tags: z
          .array(TagNameSchema)
          .nullable()
          .meta({
            description:
              'Filter events by matching *any* of the event tags of a given list of tag names',
            examples: [['tlp:amber', 'cycat:scope="exploit"']],
          })
          .exactOptional(),
        distribution: DistributionLevelIdSchema.exactOptional(),
        sharinggroup: SharingGroupIdSchema.exactOptional(),
        analysis: AnalysisLevelIdSchema.exactOptional(),
        threatlevel: ThreatLevelIdSchema.exactOptional(),
        extending: ExtendingRestSearchFlagSchema.exactOptional(),
        extended: ExtendedRestSearchFlagSchema.exactOptional(),
        email: z
          .email()
          .nullable()
          .meta({
            description: 'Filter events by matching the event creator user email',
            examples: ['admin@admin.test'],
          })
          .exactOptional(),
        hasproposal: z
          .string()
          .nullable()
          .meta({
            description:
              'Filter events by checking if it has attributes with change proposals. Possible values: `0`, `1`',
            examples: ['1'],
          })
          .exactOptional(),
        timestamp: z
          .string()
          .nullable()
          .meta({ description: 'Event timestamp greater or equal', examples: ['1'] })
          .exactOptional(),
        publish_timestamp: z
          .string()
          .nullable()
          .meta({ description: 'Event publish timestamp greater or equal', examples: ['1'] })
          .exactOptional(),
        searchDatefrom: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters on the date, anything newer than the given date in YYYY-MM-DD format is taken - non-negatable',
            examples: ['2020-01-20'],
          })
          .exactOptional(),
        searchDateuntil: z
          .string()
          .nullable()
          .meta({
            description:
              'Filters on the date, anything older than the given date in YYYY-MM-DD format is taken - non-negatable',
            examples: ['2020-01-20'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/view/:eventId',
    sValidator('param', z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/publish/:eventId',
    sValidator('param', z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/unpublish/:eventId',
    sValidator('param', z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/addTag/:eventId/:tagId/local::local',
    sValidator(
      'param',
      z.object({
        eventId: z.union([EventIdSchema, UUIDSchema]),
        tagId: TagIdSchema,
        local: z.stringbool(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/removeTag/:eventId/:tagId',
    sValidator(
      'param',
      z.object({ eventId: z.union([EventIdSchema, UUIDSchema]), tagId: TagIdSchema }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/enrichEvent/:eventId',
    sValidator('param', z.object({ eventId: z.union([EventIdSchema, UUIDSchema]) })),
    sValidator('json', EnrichModulesListSchema),
    (c) => { throw new Error('Not implemented') },
  )
