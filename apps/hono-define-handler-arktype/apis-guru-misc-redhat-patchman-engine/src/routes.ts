import { defineHandler } from 'hono/factory'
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

export const getApiPatchV1AdvisoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?':
        "'id' | 'name' | 'advisory_type' | 'synopsis' | 'public_date' | 'applicable_systems'",
      'search?': 'string',
      'filter[id]?': 'string',
      'filter[description]?': 'string',
      'filter[public_date]?': 'string',
      'filter[synopsis]?': 'string',
      'filter[advisory_type]?': 'string',
      'filter[severity]?': 'string',
      'filter[applicable_systems]?': 'string',
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[system_profile][sap_system]?': 'string',
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ControllersAdvisoriesResponseSchema['~standard'] },
})

export const getApiPatchV1AdvisoriesAdvisoryIdHandler = defineHandler({
  param: { '~standard': type({ advisory_id: 'string' })['~standard'] },
  response: { '~standard': ControllersAdvisoryDetailResponseSchema['~standard'] },
})

export const getApiPatchV1AdvisoriesAdvisoryIdSystemsHandler = defineHandler({
  param: { '~standard': type({ advisory_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?':
        "'id' | 'display_name' | 'last_evaluation' | 'last_upload' | 'rhsa_count' | 'rhba_count' | 'rhea_count' | 'other_count' | 'stale'",
      'search?': 'string',
      'filter[id]?': 'string',
      'filter[insights_id]?': 'string',
      'filter[display_name]?': 'string',
      'filter[last_evaluation]?': 'string',
      'filter[last_upload]?': 'string',
      'filter[rhsa_count]?': 'string',
      'filter[rhba_count]?': 'string',
      'filter[rhea_count]?': 'string',
      'filter[other_count]?': 'string',
      'filter[stale]?': 'string',
      'filter[stale_timestamp]?': 'string',
      'filter[stale_warning_timestamp]?': 'string',
      'filter[culled_timestamp]?': 'string',
      'filter[created]?': 'string',
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[system_profile][sap_system]?': 'string',
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ControllersAdvisorySystemsResponseSchema['~standard'] },
})

export const getApiPatchV1ExportAdvisoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'filter[id]?': 'string',
      'filter[description]?': 'string',
      'filter[public_date]?': 'string',
      'filter[synopsis]?': 'string',
      'filter[advisory_type]?': 'string',
      'filter[severity]?': 'string',
      'filter[applicable_systems]?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ControllersAdvisoryInlineItemSchema).array()['~standard'] },
})

export const getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsHandler = defineHandler({
  param: { '~standard': type({ advisory_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'search?': 'string',
      'filter[id]?': 'string',
      'filter[display_name]?': 'string',
      'filter[last_evaluation]?': 'string',
      'filter[last_upload]?': 'string',
      'filter[rhsa_count]?': 'string',
      'filter[rhba_count]?': 'string',
      'filter[rhea_count]?': 'string',
      'filter[other_count]?': 'string',
      'filter[stale]?': 'string',
      'filter[packages_installed]?': 'string',
      'filter[packages_updatable]?': 'string',
      'filter[system_profile][sap_system]?': 'string',
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(ControllersSystemInlineItemSchema).array()['~standard'] },
})

export const getApiPatchV1ExportPackagesHandler = defineHandler({
  query: {
    '~standard': type({
      'sort?': "'id' | 'name' | 'systems_installed' | 'systems_updatable'",
      'search?': 'string',
      'filter[name]?': 'string',
      'filter[systems_installed]?': 'string',
      'filter[systems_updatable]?': 'string',
      'filter[summary]?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ControllersPackageItemSchema).array()['~standard'] },
})

export const getApiPatchV1ExportPackagesPackageNameSystemsHandler = defineHandler({
  param: { '~standard': type({ package_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'filter[system_profile][sap_system]?': 'string',
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(ControllersPackageSystemItemSchema).array()['~standard'] },
})

export const getApiPatchV1ExportSystemsHandler = defineHandler({
  query: {
    '~standard': type({
      'search?': 'string',
      'filter[id]?': 'string',
      'filter[display_name]?': 'string',
      'filter[last_evaluation]?': 'string',
      'filter[last_upload]?': 'string',
      'filter[rhsa_count]?': 'string',
      'filter[rhba_count]?': 'string',
      'filter[rhea_count]?': 'string',
      'filter[other_count]?': 'string',
      'filter[stale]?': 'string',
      'filter[packages_installed]?': 'string',
      'filter[packages_updatable]?': 'string',
      'filter[system_profile][sap_system]?': 'string',
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': type(ControllersSystemInlineItemSchema).array()['~standard'] },
})

export const getApiPatchV1ExportSystemsInventoryIdAdvisoriesHandler = defineHandler({
  param: { '~standard': type({ inventory_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'search?': 'string',
      'filter[id]?': 'string',
      'filter[description]?': 'string',
      'filter[public_date]?': 'string',
      'filter[synopsis]?': 'string',
      'filter[advisory_type]?': 'string',
      'filter[severity]?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(ControllersSystemAdvisoriesDBLookupSchema).array()['~standard'] },
})

export const getApiPatchV1ExportSystemsInventoryIdPackagesHandler = defineHandler({
  param: { '~standard': type({ inventory_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'search?': 'string',
      'filter[name]?': 'string',
      'filter[description]?': 'string',
      'filter[evra]?': 'string',
      'filter[summary]?': 'string',
      'filter[updatable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(ControllersSystemPackageInlineSchema).array()['~standard'] },
})

export const getApiPatchV1PackagesIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': "'id' | 'name' | 'systems_installed' | 'systems_updatable'",
      'search?': 'string',
      'filter[name]?': 'string',
      'filter[systems_installed]?': 'string',
      'filter[systems_updatable]?': 'string',
      'filter[summary]?': 'string',
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[system_profile][sap_system]?': 'string',
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ControllersPackagesResponseSchema['~standard'] },
})

export const getApiPatchV1PackagesPackageNameHandler = defineHandler({
  param: { '~standard': type({ package_name: 'string' })['~standard'] },
  response: { '~standard': ControllersPackageDetailResponseSchema['~standard'] },
})

export const getApiPatchV1PackagesPackageNameSystemsHandler = defineHandler({
  param: { '~standard': type({ package_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[system_profile][sap_system]?': 'string',
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ControllersPackageSystemsResponseSchema['~standard'] },
})

export const getApiPatchV1PackagesPackageNameVersionsHandler = defineHandler({
  param: { '~standard': type({ package_name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    })['~standard'],
  },
  response: { '~standard': ControllersPackageVersionsResponseSchema['~standard'] },
})

export const getApiPatchV1SystemsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?':
        "'id' | 'display_name' | 'last_evaluation' | 'last_upload' | 'rhsa_count' | 'rhba_count' | 'rhea_count' | 'other_count' | 'stale' | 'packages_installed' | 'packages_updatable'",
      'search?': 'string',
      'filter[insights_id]?': 'string',
      'filter[id]?': 'string',
      'filter[display_name]?': 'string',
      'filter[last_evaluation]?': 'string',
      'filter[last_upload]?': 'string',
      'filter[rhsa_count]?': 'string',
      'filter[rhba_count]?': 'string',
      'filter[rhea_count]?': 'string',
      'filter[other_count]?': 'string',
      'filter[stale]?': 'string',
      'filter[packages_installed]?': 'string',
      'filter[packages_updatable]?': 'string',
      'filter[stale_timestamp]?': 'string',
      'filter[stale_warning_timestamp]?': 'string',
      'filter[culled_timestamp]?': 'string',
      'filter[created]?': 'string',
      'tags?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter[system_profile][sap_system]?': 'string',
      'filter[system_profile][sap_sids][in]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': ControllersSystemsResponseSchema['~standard'] },
})

export const getApiPatchV1SystemsInventoryIdHandler = defineHandler({
  param: { '~standard': type({ inventory_id: 'string' })['~standard'] },
  response: { '~standard': ControllersSystemDetailResponseSchema['~standard'] },
})

export const deleteApiPatchV1SystemsInventoryIdHandler = defineHandler({
  param: { '~standard': type({ inventory_id: 'string' })['~standard'] },
})

export const getApiPatchV1SystemsInventoryIdAdvisoriesHandler = defineHandler({
  param: { '~standard': type({ inventory_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'sort?': "'id' | 'name' | 'type' | 'synopsis' | 'public_date'",
      'search?': 'string',
      'filter[id]?': 'string',
      'filter[description]?': 'string',
      'filter[public_date]?': 'string',
      'filter[synopsis]?': 'string',
      'filter[advisory_type]?': 'string',
      'filter[severity]?': 'string',
    })['~standard'],
  },
  response: { '~standard': ControllersSystemAdvisoriesResponseSchema['~standard'] },
})

export const getApiPatchV1SystemsInventoryIdPackagesHandler = defineHandler({
  param: { '~standard': type({ inventory_id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'search?': 'string',
      'filter[name]?': 'string',
      'filter[description]?': 'string',
      'filter[evra]?': 'string',
      'filter[summary]?': 'string',
      'filter[updatable]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ControllersSystemPackageResponseSchema['~standard'] },
})

export const postApiPatchV1ViewsAdvisoriesSystemsHandler = defineHandler({
  json: { '~standard': ControllersSystemsAdvisoriesRequestSchema['~standard'] },
  response: { '~standard': ControllersAdvisoriesSystemsResponseSchema['~standard'] },
})

export const postApiPatchV1ViewsSystemsAdvisoriesHandler = defineHandler({
  json: { '~standard': ControllersSystemsAdvisoriesRequestSchema['~standard'] },
  response: { '~standard': ControllersSystemsAdvisoriesResponseSchema['~standard'] },
})
