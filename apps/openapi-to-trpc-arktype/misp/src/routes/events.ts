import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AnalysisLevelIdSchema,
  AttackGalaxyRestSearchFilterSchema,
  AttributeCategorySchema,
  AttributeTypeSchema,
  AttributeValueSchema,
  DateRestSearchFilterSchema,
  DirectionSearchFieldSchema,
  DisableCorrelationFlagSchema,
  DistributionLevelIdSchema,
  EditedEventSchema,
  EnforceWarninglistRestSearchFilterSchema,
  EventAttributeCountSchema,
  EventIdSchema,
  EventInfoSchema,
  EventNoIdSchema,
  EventProposalEmailLockSchema,
  EventRestSearchListSchema,
  EventsRestSearchReturnFormatSchema,
  ExcludeLocalTagsRestSearchFilterSchema,
  ExtendedEventListSchema,
  ExtendedEventSchema,
  ExtendedRestSearchFlagSchema,
  ExtendingRestSearchFlagSchema,
  ExtendsUUIDSchema,
  HeaderlessRestSearchFlagSchema,
  IncludeContextRestSearchFlagSchema,
  IncludeSightingDbRestSearchFlagSchema,
  IncludeWarninglistHitsRestSearchFlagSchema,
  IsLocalSchema,
  IsLockedSchema,
  LastRestSearchFilterSchema,
  LimitSearchFilterSchema,
  MetadataRestSearchFilterSchema,
  NullableTimestampSchema,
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
  TagIdSchema,
  TagNameSchema,
  TagsRestSearchFilterSchema,
  ThreatLevelIdSchema,
  TimestampSchema,
  ToIDSSchema,
  UUIDSchema,
  WithAttachmentsRestSearchFilterSchema,
} from '../components'

const t = initTRPC.create()

export const eventsRouter = t.router({
  postEventsRestSearch: t.procedure
    .input(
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
    )
    .output(type({ 'response?': EventRestSearchListSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsAdd: t.procedure
    .input(EventNoIdSchema)
    .output(EditedEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putEventsEditEventId: t.procedure
    .input(
      type({
        eventId: type(EventIdSchema).or(UUIDSchema),
        'org_id?': OrganisationIdSchema,
        'distribution?': DistributionLevelIdSchema,
        'info?': EventInfoSchema,
        'orgc_id?': OrganisationIdSchema,
        'uuid?': UUIDSchema,
        'date?': 'string',
        'published?': PublishedFlagSchema,
        'analysis?': AnalysisLevelIdSchema,
        'attribute_count?': EventAttributeCountSchema,
        'timestamp?': NullableTimestampSchema,
        'sharing_group_id?': SharingGroupIdSchema,
        'proposal_email_lock?': EventProposalEmailLockSchema,
        'locked?': IsLockedSchema,
        'threat_level_id?': ThreatLevelIdSchema,
        'publish_timestamp?': TimestampSchema,
        'sighting_timestamp?': TimestampSchema,
        'disable_correlation?': DisableCorrelationFlagSchema,
        'extends_uuid?': ExtendsUUIDSchema,
        'event_creator_email?': 'string.email',
      }),
    )
    .output(EditedEventSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteEventsDeleteEventId: t.procedure
    .input(type({ eventId: type(EventIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': type('boolean').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'success?': type('boolean | null').describe(
          '`true` if the event was successfully deleted, `false` if it failed',
        ),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'errors?': type('string | null').describe(
          'Only present if an error occurred when deleting the event',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEvents: t.procedure.output(ExtendedEventListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postEventsIndex: t.procedure
    .input(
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
    )
    .output(ExtendedEventListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getEventsViewEventId: t.procedure
    .input(type({ eventId: type(EventIdSchema).or(UUIDSchema) }))
    .output(type({ 'Event?': ExtendedEventSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsPublishEventId: t.procedure
    .input(type({ eventId: type(EventIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'id?': type('string').and(/^\d+$/),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsUnpublishEventId: t.procedure
    .input(type({ eventId: type(EventIdSchema).or(UUIDSchema) }))
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsAddTagEventIdTagIdLocalLocal: t.procedure
    .input(
      type({
        eventId: type(EventIdSchema).or(UUIDSchema),
        tagId: TagIdSchema,
        local: IsLocalSchema,
      }),
    )
    .output(
      type({
        'saved?': type('boolean').describe(
          '`true` if the tag was successfully added, `false` if it failed',
        ),
        'success?': type('string | null').describe('Present if the tag was successfully added'),
        'check_publish?': 'boolean | null',
        'errors?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsRemoveTagEventIdTagId: t.procedure
    .input(type({ eventId: type(EventIdSchema).or(UUIDSchema), tagId: TagIdSchema }))
    .output(
      type({
        'saved?': type('boolean').describe(
          '`true` if the tag was successfully removed, `false` if it failed',
        ),
        'success?': type('string | null').describe('Present if the tag was successfully added'),
        'check_publish?': 'boolean | null',
        'errors?': 'string | null',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postEventsEnrichEventEventId: t.procedure
    .input(
      type({
        eventId: type(EventIdSchema).or(UUIDSchema),
        'reversedns?': 'boolean',
        'sigma_syntax_validator?': 'boolean',
        'ods_enrich?': 'boolean',
        'recordedfuture?': 'boolean',
        'eupi?': 'boolean',
        'docx_enrich?': 'boolean',
        'passivetotal?': 'boolean',
        'abuseipdb?': 'boolean',
        'ransomcoindb?': 'boolean',
        'domaintools?': 'boolean',
        'crowdstrike_falcon?': 'boolean',
        'google_safe_browsing?': 'boolean',
        'geoip_country?': 'boolean',
        'joesandbox_query?': 'boolean',
        'crowdsec?': 'boolean',
        'geoip_asn?': 'boolean',
        'rbl?': 'boolean',
        'yeti?': 'boolean',
        'ocr_enrich?': 'boolean',
        'onyphe?': 'boolean',
        'odt_enrich?': 'boolean',
        'socialscan?': 'boolean',
        'sophoslabs_intelix?': 'boolean',
        'mmdb_lookup?': 'boolean',
        'vmray_submit?': 'boolean',
        'trustar_enrich?': 'boolean',
        'ipinfo?': 'boolean',
        'backscatter_io?': 'boolean',
        'ipasn?': 'boolean',
        'urlscan?': 'boolean',
        'threatcrowd?': 'boolean',
        'html_to_markdown?': 'boolean',
        'yara_query?': 'boolean',
        'sigma_queries?': 'boolean',
        'xforceexchange?': 'boolean',
        'whois?': 'boolean',
        'pdf_enrich?': 'boolean',
        'threatfox?': 'boolean',
        'clamav?': 'boolean',
        'vmware_nsx?': 'boolean',
        'sigmf-expand?': 'boolean',
        'urlhaus?': 'boolean',
        'stix2_pattern_syntax_validator?': 'boolean',
        'censys_enrich?': 'boolean',
        'variotdbs?': 'boolean',
        'joesandbox_submit?': 'boolean',
        'virustotal_public?': 'boolean',
        'macaddress_io?': 'boolean',
        'mcafee_insights_enrich?': 'boolean',
        'countrycode?': 'boolean',
        'shodan?': 'boolean',
        'dnsdb_query?': 'boolean',
        'greynoise?': 'boolean',
        'xlsx_enrich?': 'boolean',
        'lastline_submit?': 'boolean',
        'assemblyline_submit?': 'boolean',
        'hashlookup?': 'boolean',
        'apivoid?': 'boolean',
        'lastline_query?': 'boolean',
        'eql?': 'boolean',
        'cuckoo_submit?': 'boolean',
        'hyasinsight?': 'boolean',
        'assemblyline_query?': 'boolean',
        'circl_passivedns?': 'boolean',
        'securitytrails?': 'boolean',
        'hashdd?': 'boolean',
        'geoip_city?': 'boolean',
        'qrcode?': 'boolean',
        'sourcecache?': 'boolean',
        'threatminer?': 'boolean',
        'cytomic_orion?': 'boolean',
        'iprep?': 'boolean',
        'qintel_qsentry?': 'boolean',
        'wiki?': 'boolean',
        'cve?': 'boolean',
        'btc_scam_check?': 'boolean',
        'whoisfreaks?': 'boolean',
        'google_search?': 'boolean',
        'malwarebazaar?': 'boolean',
        'intel471?': 'boolean',
        'btc_steroids?': 'boolean',
        'mwdb?': 'boolean',
        'dbl_spamhaus?': 'boolean',
        'onyphe_full?': 'boolean',
        'ipqs_fraud_and_risk_scoring?': 'boolean',
        'farsight_passivedns?': 'boolean',
        'cve_advanced?': 'boolean',
        'cpe?': 'boolean',
        'passive-ssh?': 'boolean',
        'vulners?': 'boolean',
        'yara_syntax_validator?': 'boolean',
        'jinja_template_rendering?': 'boolean',
        'virustotal?': 'boolean',
        'macvendors?': 'boolean',
        'vulndb?': 'boolean',
        'circl_passivessl?': 'boolean',
        'dns?': 'boolean',
        'otx?': 'boolean',
        'bgpranking?': 'boolean',
        'extract_url_components?': 'boolean',
        'intelmq_eventdb.experimental?': 'boolean',
        'apiosintds?': 'boolean',
        'pptx_enrich?': 'boolean',
        'hibp?': 'boolean',
      }),
    )
    .output(
      type({
        'saved?': type('boolean').describe(
          'Present and `true` if the event was successfully enriched.',
        ),
        'success?': type('boolean').describe('Status message of the operation.'),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
        'data?': 'string',
        'id?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
