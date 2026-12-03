import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AttributeCategorySchema,
  AttributeCommentSchema,
  AttributeIdSchema,
  AttributeListSchema,
  AttributeRestSearchFilterSchema,
  AttributeRestSearchListSchema,
  AttributeSchema,
  AttributeStatisticsResponseSchema,
  AttributeTypeSchema,
  AttributeValueSchema,
  DescribeAttributeTypesResponseSchema,
  DisableCorrelationFlagSchema,
  DistributionLevelIdSchema,
  EventIdSchema,
  GalaxySchema,
  NullableMicroTimestampSchema,
  NullableObjectRelationSchema,
  NullableTimestampSchema,
  ObjectIdSchema,
  SharingGroupIdSchema,
  SoftDeletedFlagSchema,
  TagIdSchema,
  TagSchema,
  ToIDSSchema,
  UUIDSchema,
} from '../components'

const t = initTRPC.create()

export const attributesRouter = t.router({
  postAttributesRestSearch: t.procedure
    .input(AttributeRestSearchFilterSchema)
    .output(type({ 'response?': type({ 'Attribute?': AttributeRestSearchListSchema }) }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesAddEventId: t.procedure
    .input(
      type({
        eventId: type(EventIdSchema).or(UUIDSchema),
        'event_id?': EventIdSchema,
        'object_id?': ObjectIdSchema,
        'object_relation?': NullableObjectRelationSchema,
        'category?': AttributeCategorySchema,
        'type?': AttributeTypeSchema,
        'value?': AttributeValueSchema,
        'to_ids?': ToIDSSchema,
        'uuid?': UUIDSchema,
        'timestamp?': NullableTimestampSchema,
        'distribution?': DistributionLevelIdSchema,
        'sharing_group_id?': SharingGroupIdSchema,
        'comment?': AttributeCommentSchema,
        'deleted?': SoftDeletedFlagSchema,
        'disable_correlation?': DisableCorrelationFlagSchema,
        'first_seen?': type(NullableMicroTimestampSchema).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        'last_seen?': type(NullableMicroTimestampSchema).or(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        'Tag?': type(TagSchema).array(),
        'Galaxy?': type(GalaxySchema).array(),
      }),
    )
    .output(type({ 'Attribute?': AttributeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAttributesEditAttributeId: t.procedure
    .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema), body: AttributeSchema }))
    .output(type({ 'Attribute?': AttributeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAttributesDeleteAttributeId: t.procedure
    .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
    .output(type({ 'message?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesRestoreAttributeId: t.procedure
    .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
    .output(type({ 'Attribute?': AttributeSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAttributesAddTagAttributeIdTagIdLocalLocal: t.procedure
    .input(
      type({
        attributeId: 'string',
        tagId: 'string',
        local: '0 | 1',
        'attribute?': type('string').describe('Attribute ID when path param id is not set'),
        'attribute_ids?': type('string').describe(
          "JSON encoded array of attribute IDs when id is 'selected'",
        ),
        'tag?': type('string').describe(
          "Tag ID/name or tag collection ID (format collection_N) when path param 'tagId' is not specified. This can also be a JSON encoded array of IDs/names and tag collection IDs to add multiple tags at once. Required if path param 'tagId' is not set",
        ),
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
  postAttributesRemoveTagAttributeIdTagId: t.procedure
    .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema), tagId: TagIdSchema }))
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
  getAttributes: t.procedure.output(AttributeListSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getAttributesViewAttributeId: t.procedure
    .input(type({ attributeId: type(AttributeIdSchema).or(UUIDSchema) }))
    .output(type({ 'Attribute?': AttributeSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributesGetAttributeByB64ValueBase64Value: t.procedure
    .input(type({ base64Value: 'string' }))
    .output(type(AttributeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributesAttributeStatisticsContextPercentage: t.procedure
    .input(type({ context: "'type' | 'category'", percentage: 'number.integer' }))
    .output(AttributeStatisticsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAttributesDescribeTypes: t.procedure.output(DescribeAttributeTypesResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAttributesEnrichAttributeId: t.procedure
    .input(
      type({
        attributeId: type(AttributeIdSchema).or(UUIDSchema),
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
          'Present and `true` if the attribute was successfully enriched.',
        ),
        'success?': type('boolean').describe('Status message of the operation.'),
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
