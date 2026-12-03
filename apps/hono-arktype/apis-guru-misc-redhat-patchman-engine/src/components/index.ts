import { type } from 'arktype'

export const ControllersAdvisoryItemAttributesSchema = type({
  'advisory_type?': 'number.integer',
  'applicable_systems?': 'number.integer',
  'cve_count?': 'number.integer',
  'description?': 'string',
  'public_date?': 'string',
  'severity?': 'number.integer',
  'synopsis?': 'string',
})

export type ControllersAdvisoryItemAttributes = typeof ControllersAdvisoryItemAttributesSchema.infer

export const ControllersAdvisoryItemSchema = type({
  'attributes?': ControllersAdvisoryItemAttributesSchema,
  'id?': 'string',
  'type?': 'string',
})

export type ControllersAdvisoryItem = typeof ControllersAdvisoryItemSchema.infer

export const ControllersLinksSchema = type({
  'first?': 'string',
  'last?': 'string',
  'next?': 'string',
  'previous?': 'string',
})

export type ControllersLinks = typeof ControllersLinksSchema.infer

export const ControllersFilterDataSchema = type({ 'op?': 'string', 'values?': 'string[]' })

export type ControllersFilterData = typeof ControllersFilterDataSchema.infer

export const ControllersListMetaSchema = type({
  'filter?': type({ '[string]': ControllersFilterDataSchema }),
  'limit?': 'number.integer',
  'offset?': 'number.integer',
  'search?': 'string',
  'sort?': 'string[]',
  'subtotals?': type({ '[string]': 'number.integer' }),
  'total_items?': 'number.integer',
})

export type ControllersListMeta = typeof ControllersListMetaSchema.infer

export const ControllersAdvisoriesResponseSchema = type({
  'data?': type(ControllersAdvisoryItemSchema).array(),
  'links?': ControllersLinksSchema,
  'meta?': ControllersListMetaSchema,
})

export type ControllersAdvisoriesResponse = typeof ControllersAdvisoriesResponseSchema.infer

export const ControllersAdvisoriesSystemsResponseSchema = type({
  'data?': type({ '[string]': 'string[]' }),
})

export type ControllersAdvisoriesSystemsResponse =
  typeof ControllersAdvisoriesSystemsResponseSchema.infer

export const ControllersAdvisoryDetailAttributesSchema = type({
  'cves?': 'string[]',
  'description?': 'string',
  'fixes?': 'string',
  'modified_date?': 'string',
  'packages?': type({ '[string]': 'string' }),
  'public_date?': 'string',
  'references?': 'string[]',
  'severity?': 'number.integer',
  'solution?': 'string',
  'synopsis?': 'string',
  'topic?': 'string',
})

export type ControllersAdvisoryDetailAttributes =
  typeof ControllersAdvisoryDetailAttributesSchema.infer

export const ControllersAdvisoryDetailItemSchema = type({
  'attributes?': ControllersAdvisoryDetailAttributesSchema,
  'id?': 'string',
  'type?': 'string',
})

export type ControllersAdvisoryDetailItem = typeof ControllersAdvisoryDetailItemSchema.infer

export const ControllersAdvisoryDetailResponseSchema = type({
  'data?': ControllersAdvisoryDetailItemSchema,
})

export type ControllersAdvisoryDetailResponse = typeof ControllersAdvisoryDetailResponseSchema.infer

export const ControllersAdvisoryInlineItemSchema = type({
  'advisory_type?': 'number.integer',
  'applicable_systems?': 'number.integer',
  'cve_count?': 'number.integer',
  'description?': 'string',
  'id?': 'string',
  'public_date?': 'string',
  'severity?': 'number.integer',
  'synopsis?': 'string',
})

export type ControllersAdvisoryInlineItem = typeof ControllersAdvisoryInlineItemSchema.infer

export const ControllersSystemItemAttributesSchema = type({
  'created?': 'string',
  'culled_timestamp?': 'string',
  'display_name?': 'string',
  'insights_id?': 'string',
  'last_evaluation?': 'string',
  'last_upload?': 'string',
  'os_major?': 'string',
  'os_minor?': 'string',
  'os_name?': 'string',
  'other_count?': 'number.integer',
  'packages_installed?': 'number.integer',
  'packages_updatable?': 'number.integer',
  'rhba_count?': 'number.integer',
  'rhea_count?': 'number.integer',
  'rhsa_count?': 'number.integer',
  'rhsm?': 'string',
  'stale?': 'boolean',
  'stale_timestamp?': 'string',
  'stale_warning_timestamp?': 'string',
  'third_party?': 'boolean',
})

export type ControllersSystemItemAttributes = typeof ControllersSystemItemAttributesSchema.infer

export const ControllersSystemItemSchema = type({
  'attributes?': ControllersSystemItemAttributesSchema,
  'id?': 'string',
  'type?': 'string',
})

export type ControllersSystemItem = typeof ControllersSystemItemSchema.infer

export const ControllersAdvisorySystemsResponseSchema = type({
  'data?': type(ControllersSystemItemSchema).array(),
  'links?': ControllersLinksSchema,
  'meta?': ControllersListMetaSchema,
})

export type ControllersAdvisorySystemsResponse =
  typeof ControllersAdvisorySystemsResponseSchema.infer

export const ControllersPackageDetailAttributesSchema = type({
  'advisory_id?': 'string',
  'description?': 'string',
  'name?': 'string',
  'summary?': 'string',
  'version?': 'string',
})

export type ControllersPackageDetailAttributes =
  typeof ControllersPackageDetailAttributesSchema.infer

export const ControllersPackageDetailItemSchema = type({
  'attributes?': ControllersPackageDetailAttributesSchema,
  'id?': 'string',
  'type?': 'string',
})

export type ControllersPackageDetailItem = typeof ControllersPackageDetailItemSchema.infer

export const ControllersPackageDetailResponseSchema = type({
  'data?': ControllersPackageDetailItemSchema,
})

export type ControllersPackageDetailResponse = typeof ControllersPackageDetailResponseSchema.infer

export const ControllersPackageItemSchema = type({
  'name?': 'string',
  'summary?': 'string',
  'systems_installed?': 'number.integer',
  'systems_updatable?': 'number.integer',
})

export type ControllersPackageItem = typeof ControllersPackageItemSchema.infer

export const ControllersPackageSystemItemSchema = type({
  'available_evra?': 'string',
  'display_name?': 'string',
  'id?': 'string',
  'installed_evra?': 'string',
  'updatable?': 'boolean',
})

export type ControllersPackageSystemItem = typeof ControllersPackageSystemItemSchema.infer

export const ControllersPackageSystemsResponseSchema = type({
  'data?': type(ControllersPackageSystemItemSchema).array(),
  'links?': ControllersLinksSchema,
  'meta?': ControllersListMetaSchema,
})

export type ControllersPackageSystemsResponse = typeof ControllersPackageSystemsResponseSchema.infer

export const ControllersPackageVersionItemSchema = type({ 'evra?': 'string' })

export type ControllersPackageVersionItem = typeof ControllersPackageVersionItemSchema.infer

export const ControllersPackageVersionsResponseSchema = type({
  'data?': type(ControllersPackageVersionItemSchema).array(),
  'links?': ControllersLinksSchema,
  'meta?': ControllersListMetaSchema,
})

export type ControllersPackageVersionsResponse =
  typeof ControllersPackageVersionsResponseSchema.infer

export const ControllersPackagesResponseSchema = type({
  'data?': type(ControllersPackageItemSchema).array(),
  'links?': ControllersLinksSchema,
  'meta?': ControllersListMetaSchema,
})

export type ControllersPackagesResponse = typeof ControllersPackagesResponseSchema.infer

export const ControllersSystemAdvisoriesDBLookupSchema = type({
  'advisory_type?': 'number.integer',
  'cve_count?': 'number.integer',
  'description?': 'string',
  'id?': 'string',
  'public_date?': 'string',
  'severity?': 'number.integer',
  'synopsis?': 'string',
})

export type ControllersSystemAdvisoriesDBLookup =
  typeof ControllersSystemAdvisoriesDBLookupSchema.infer

export const ControllersSystemAdvisoryItemAttributesSchema = type({
  'advisory_type?': 'number.integer',
  'cve_count?': 'number.integer',
  'description?': 'string',
  'public_date?': 'string',
  'severity?': 'number.integer',
  'synopsis?': 'string',
})

export type ControllersSystemAdvisoryItemAttributes =
  typeof ControllersSystemAdvisoryItemAttributesSchema.infer

export const ControllersSystemAdvisoryItemSchema = type({
  'attributes?': ControllersSystemAdvisoryItemAttributesSchema,
  'id?': 'string',
  'type?': 'string',
})

export type ControllersSystemAdvisoryItem = typeof ControllersSystemAdvisoryItemSchema.infer

export const ControllersSystemAdvisoriesResponseSchema = type({
  'data?': type(ControllersSystemAdvisoryItemSchema).array().describe('advisories items'),
  'links?': ControllersLinksSchema,
  'meta?': ControllersListMetaSchema,
})

export type ControllersSystemAdvisoriesResponse =
  typeof ControllersSystemAdvisoriesResponseSchema.infer

export const ControllersSystemDetailResponseSchema = type({ 'data?': ControllersSystemItemSchema })

export type ControllersSystemDetailResponse = typeof ControllersSystemDetailResponseSchema.infer

export const ControllersSystemInlineItemSchema = type({
  'created?': 'string',
  'culled_timestamp?': 'string',
  'display_name?': 'string',
  'id?': 'string',
  'insights_id?': 'string',
  'last_evaluation?': 'string',
  'last_upload?': 'string',
  'os_major?': 'string',
  'os_minor?': 'string',
  'os_name?': 'string',
  'other_count?': 'number.integer',
  'packages_installed?': 'number.integer',
  'packages_updatable?': 'number.integer',
  'rhba_count?': 'number.integer',
  'rhea_count?': 'number.integer',
  'rhsa_count?': 'number.integer',
  'rhsm?': 'string',
  'stale?': 'boolean',
  'stale_timestamp?': 'string',
  'stale_warning_timestamp?': 'string',
  'third_party?': 'boolean',
})

export type ControllersSystemInlineItem = typeof ControllersSystemInlineItemSchema.infer

export const ModelsPackageUpdateSchema = type({ 'advisory?': 'string', 'evra?': 'string' })

export type ModelsPackageUpdate = typeof ModelsPackageUpdateSchema.infer

export const ControllersSystemPackageDataSchema = type({
  'description?': 'string',
  'evra?': 'string',
  'name?': 'string',
  'summary?': 'string',
  'updatable?': 'boolean',
  'updates?': type(ModelsPackageUpdateSchema).array(),
})

export type ControllersSystemPackageData = typeof ControllersSystemPackageDataSchema.infer

export const ControllersSystemPackageInlineSchema = type({
  'description?': 'string',
  'evra?': 'string',
  'latest_evra?': 'string',
  'name?': 'string',
  'summary?': 'string',
  'updatable?': 'boolean',
})

export type ControllersSystemPackageInline = typeof ControllersSystemPackageInlineSchema.infer

export const ControllersSystemPackageResponseSchema = type({
  'data?': type(ControllersSystemPackageDataSchema).array(),
  'links?': ControllersLinksSchema,
  'meta?': ControllersListMetaSchema,
})

export type ControllersSystemPackageResponse = typeof ControllersSystemPackageResponseSchema.infer

export const ControllersSystemsAdvisoriesRequestSchema = type({
  'advisories?': 'string[]',
  'systems?': 'string[]',
})

export type ControllersSystemsAdvisoriesRequest =
  typeof ControllersSystemsAdvisoriesRequestSchema.infer

export const ControllersSystemsAdvisoriesResponseSchema = type({
  'data?': type({ '[string]': 'string[]' }),
})

export type ControllersSystemsAdvisoriesResponse =
  typeof ControllersSystemsAdvisoriesResponseSchema.infer

export const ControllersSystemsResponseSchema = type({
  'data?': type(ControllersSystemItemSchema).array(),
  'links?': ControllersLinksSchema,
  'meta?': ControllersListMetaSchema,
})

export type ControllersSystemsResponse = typeof ControllersSystemsResponseSchema.infer

export const RhIdentitySecurityScheme = { in: 'header', name: 'x-rh-identity', type: 'apiKey' }
