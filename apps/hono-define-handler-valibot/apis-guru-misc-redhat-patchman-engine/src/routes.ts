import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ControllersAdvisoryItemAttributesSchema = v.partial(
  v.object({
    advisory_type: v.pipe(v.number(), v.integer()),
    applicable_systems: v.pipe(v.number(), v.integer()),
    cve_count: v.pipe(v.number(), v.integer()),
    description: v.string(),
    public_date: v.string(),
    severity: v.pipe(v.number(), v.integer()),
    synopsis: v.string(),
  }),
)

export type ControllersAdvisoryItemAttributes = v.InferOutput<
  typeof ControllersAdvisoryItemAttributesSchema
>

export const ControllersAdvisoryItemSchema = v.partial(
  v.object({
    attributes: ControllersAdvisoryItemAttributesSchema,
    id: v.string(),
    type: v.string(),
  }),
)

export type ControllersAdvisoryItem = v.InferOutput<typeof ControllersAdvisoryItemSchema>

export const ControllersLinksSchema = v.partial(
  v.object({ first: v.string(), last: v.string(), next: v.string(), previous: v.string() }),
)

export type ControllersLinks = v.InferOutput<typeof ControllersLinksSchema>

export const ControllersFilterDataSchema = v.partial(
  v.object({ op: v.string(), values: v.array(v.string()) }),
)

export type ControllersFilterData = v.InferOutput<typeof ControllersFilterDataSchema>

export const ControllersListMetaSchema = v.partial(
  v.object({
    filter: v.record(v.string(), ControllersFilterDataSchema),
    limit: v.pipe(v.number(), v.integer()),
    offset: v.pipe(v.number(), v.integer()),
    search: v.string(),
    sort: v.array(v.string()),
    subtotals: v.record(v.string(), v.pipe(v.number(), v.integer())),
    total_items: v.pipe(v.number(), v.integer()),
  }),
)

export type ControllersListMeta = v.InferOutput<typeof ControllersListMetaSchema>

export const ControllersAdvisoriesResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersAdvisoryItemSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersAdvisoriesResponse = v.InferOutput<
  typeof ControllersAdvisoriesResponseSchema
>

export const ControllersAdvisoriesSystemsResponseSchema = v.partial(
  v.object({ data: v.record(v.string(), v.array(v.string())) }),
)

export type ControllersAdvisoriesSystemsResponse = v.InferOutput<
  typeof ControllersAdvisoriesSystemsResponseSchema
>

export const ControllersAdvisoryDetailAttributesSchema = v.partial(
  v.object({
    cves: v.array(v.string()),
    description: v.string(),
    fixes: v.string(),
    modified_date: v.string(),
    packages: v.record(v.string(), v.string()),
    public_date: v.string(),
    references: v.array(v.string()),
    severity: v.pipe(v.number(), v.integer()),
    solution: v.string(),
    synopsis: v.string(),
    topic: v.string(),
  }),
)

export type ControllersAdvisoryDetailAttributes = v.InferOutput<
  typeof ControllersAdvisoryDetailAttributesSchema
>

export const ControllersAdvisoryDetailItemSchema = v.partial(
  v.object({
    attributes: ControllersAdvisoryDetailAttributesSchema,
    id: v.string(),
    type: v.string(),
  }),
)

export type ControllersAdvisoryDetailItem = v.InferOutput<
  typeof ControllersAdvisoryDetailItemSchema
>

export const ControllersAdvisoryDetailResponseSchema = v.partial(
  v.object({ data: ControllersAdvisoryDetailItemSchema }),
)

export type ControllersAdvisoryDetailResponse = v.InferOutput<
  typeof ControllersAdvisoryDetailResponseSchema
>

export const ControllersAdvisoryInlineItemSchema = v.partial(
  v.object({
    advisory_type: v.pipe(v.number(), v.integer()),
    applicable_systems: v.pipe(v.number(), v.integer()),
    cve_count: v.pipe(v.number(), v.integer()),
    description: v.string(),
    id: v.string(),
    public_date: v.string(),
    severity: v.pipe(v.number(), v.integer()),
    synopsis: v.string(),
  }),
)

export type ControllersAdvisoryInlineItem = v.InferOutput<
  typeof ControllersAdvisoryInlineItemSchema
>

export const ControllersSystemItemAttributesSchema = v.partial(
  v.object({
    created: v.string(),
    culled_timestamp: v.string(),
    display_name: v.string(),
    insights_id: v.string(),
    last_evaluation: v.string(),
    last_upload: v.string(),
    os_major: v.string(),
    os_minor: v.string(),
    os_name: v.string(),
    other_count: v.pipe(v.number(), v.integer()),
    packages_installed: v.pipe(v.number(), v.integer()),
    packages_updatable: v.pipe(v.number(), v.integer()),
    rhba_count: v.pipe(v.number(), v.integer()),
    rhea_count: v.pipe(v.number(), v.integer()),
    rhsa_count: v.pipe(v.number(), v.integer()),
    rhsm: v.string(),
    stale: v.boolean(),
    stale_timestamp: v.string(),
    stale_warning_timestamp: v.string(),
    third_party: v.boolean(),
  }),
)

export type ControllersSystemItemAttributes = v.InferOutput<
  typeof ControllersSystemItemAttributesSchema
>

export const ControllersSystemItemSchema = v.partial(
  v.object({ attributes: ControllersSystemItemAttributesSchema, id: v.string(), type: v.string() }),
)

export type ControllersSystemItem = v.InferOutput<typeof ControllersSystemItemSchema>

export const ControllersAdvisorySystemsResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersSystemItemSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersAdvisorySystemsResponse = v.InferOutput<
  typeof ControllersAdvisorySystemsResponseSchema
>

export const ControllersPackageDetailAttributesSchema = v.partial(
  v.object({
    advisory_id: v.string(),
    description: v.string(),
    name: v.string(),
    summary: v.string(),
    version: v.string(),
  }),
)

export type ControllersPackageDetailAttributes = v.InferOutput<
  typeof ControllersPackageDetailAttributesSchema
>

export const ControllersPackageDetailItemSchema = v.partial(
  v.object({
    attributes: ControllersPackageDetailAttributesSchema,
    id: v.string(),
    type: v.string(),
  }),
)

export type ControllersPackageDetailItem = v.InferOutput<typeof ControllersPackageDetailItemSchema>

export const ControllersPackageDetailResponseSchema = v.partial(
  v.object({ data: ControllersPackageDetailItemSchema }),
)

export type ControllersPackageDetailResponse = v.InferOutput<
  typeof ControllersPackageDetailResponseSchema
>

export const ControllersPackageItemSchema = v.partial(
  v.object({
    name: v.string(),
    summary: v.string(),
    systems_installed: v.pipe(v.number(), v.integer()),
    systems_updatable: v.pipe(v.number(), v.integer()),
  }),
)

export type ControllersPackageItem = v.InferOutput<typeof ControllersPackageItemSchema>

export const ControllersPackageSystemItemSchema = v.partial(
  v.object({
    available_evra: v.string(),
    display_name: v.string(),
    id: v.string(),
    installed_evra: v.string(),
    updatable: v.boolean(),
  }),
)

export type ControllersPackageSystemItem = v.InferOutput<typeof ControllersPackageSystemItemSchema>

export const ControllersPackageSystemsResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersPackageSystemItemSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersPackageSystemsResponse = v.InferOutput<
  typeof ControllersPackageSystemsResponseSchema
>

export const ControllersPackageVersionItemSchema = v.partial(v.object({ evra: v.string() }))

export type ControllersPackageVersionItem = v.InferOutput<
  typeof ControllersPackageVersionItemSchema
>

export const ControllersPackageVersionsResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersPackageVersionItemSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersPackageVersionsResponse = v.InferOutput<
  typeof ControllersPackageVersionsResponseSchema
>

export const ControllersPackagesResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersPackageItemSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersPackagesResponse = v.InferOutput<typeof ControllersPackagesResponseSchema>

export const ControllersSystemAdvisoriesDBLookupSchema = v.partial(
  v.object({
    advisory_type: v.pipe(v.number(), v.integer()),
    cve_count: v.pipe(v.number(), v.integer()),
    description: v.string(),
    id: v.string(),
    public_date: v.string(),
    severity: v.pipe(v.number(), v.integer()),
    synopsis: v.string(),
  }),
)

export type ControllersSystemAdvisoriesDBLookup = v.InferOutput<
  typeof ControllersSystemAdvisoriesDBLookupSchema
>

export const ControllersSystemAdvisoryItemAttributesSchema = v.partial(
  v.object({
    advisory_type: v.pipe(v.number(), v.integer()),
    cve_count: v.pipe(v.number(), v.integer()),
    description: v.string(),
    public_date: v.string(),
    severity: v.pipe(v.number(), v.integer()),
    synopsis: v.string(),
  }),
)

export type ControllersSystemAdvisoryItemAttributes = v.InferOutput<
  typeof ControllersSystemAdvisoryItemAttributesSchema
>

export const ControllersSystemAdvisoryItemSchema = v.partial(
  v.object({
    attributes: ControllersSystemAdvisoryItemAttributesSchema,
    id: v.string(),
    type: v.string(),
  }),
)

export type ControllersSystemAdvisoryItem = v.InferOutput<
  typeof ControllersSystemAdvisoryItemSchema
>

export const ControllersSystemAdvisoriesResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(ControllersSystemAdvisoryItemSchema), v.description('advisories items')),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersSystemAdvisoriesResponse = v.InferOutput<
  typeof ControllersSystemAdvisoriesResponseSchema
>

export const ControllersSystemDetailResponseSchema = v.partial(
  v.object({ data: ControllersSystemItemSchema }),
)

export type ControllersSystemDetailResponse = v.InferOutput<
  typeof ControllersSystemDetailResponseSchema
>

export const ControllersSystemInlineItemSchema = v.partial(
  v.object({
    created: v.string(),
    culled_timestamp: v.string(),
    display_name: v.string(),
    id: v.string(),
    insights_id: v.string(),
    last_evaluation: v.string(),
    last_upload: v.string(),
    os_major: v.string(),
    os_minor: v.string(),
    os_name: v.string(),
    other_count: v.pipe(v.number(), v.integer()),
    packages_installed: v.pipe(v.number(), v.integer()),
    packages_updatable: v.pipe(v.number(), v.integer()),
    rhba_count: v.pipe(v.number(), v.integer()),
    rhea_count: v.pipe(v.number(), v.integer()),
    rhsa_count: v.pipe(v.number(), v.integer()),
    rhsm: v.string(),
    stale: v.boolean(),
    stale_timestamp: v.string(),
    stale_warning_timestamp: v.string(),
    third_party: v.boolean(),
  }),
)

export type ControllersSystemInlineItem = v.InferOutput<typeof ControllersSystemInlineItemSchema>

export const ModelsPackageUpdateSchema = v.partial(
  v.object({ advisory: v.string(), evra: v.string() }),
)

export type ModelsPackageUpdate = v.InferOutput<typeof ModelsPackageUpdateSchema>

export const ControllersSystemPackageDataSchema = v.partial(
  v.object({
    description: v.string(),
    evra: v.string(),
    name: v.string(),
    summary: v.string(),
    updatable: v.boolean(),
    updates: v.array(ModelsPackageUpdateSchema),
  }),
)

export type ControllersSystemPackageData = v.InferOutput<typeof ControllersSystemPackageDataSchema>

export const ControllersSystemPackageInlineSchema = v.partial(
  v.object({
    description: v.string(),
    evra: v.string(),
    latest_evra: v.string(),
    name: v.string(),
    summary: v.string(),
    updatable: v.boolean(),
  }),
)

export type ControllersSystemPackageInline = v.InferOutput<
  typeof ControllersSystemPackageInlineSchema
>

export const ControllersSystemPackageResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersSystemPackageDataSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersSystemPackageResponse = v.InferOutput<
  typeof ControllersSystemPackageResponseSchema
>

export const ControllersSystemsAdvisoriesRequestSchema = v.partial(
  v.object({ advisories: v.array(v.string()), systems: v.array(v.string()) }),
)

export type ControllersSystemsAdvisoriesRequest = v.InferOutput<
  typeof ControllersSystemsAdvisoriesRequestSchema
>

export const ControllersSystemsAdvisoriesResponseSchema = v.partial(
  v.object({ data: v.record(v.string(), v.array(v.string())) }),
)

export type ControllersSystemsAdvisoriesResponse = v.InferOutput<
  typeof ControllersSystemsAdvisoriesResponseSchema
>

export const ControllersSystemsResponseSchema = v.partial(
  v.object({
    data: v.array(ControllersSystemItemSchema),
    links: ControllersLinksSchema,
    meta: ControllersListMetaSchema,
  }),
)

export type ControllersSystemsResponse = v.InferOutput<typeof ControllersSystemsResponseSchema>

export const RhIdentitySecurityScheme = { in: 'header', name: 'x-rh-identity', type: 'apiKey' }

export const getApiPatchV1AdvisoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.picklist([
        'id',
        'name',
        'advisory_type',
        'synopsis',
        'public_date',
        'applicable_systems',
      ]),
      search: v.string(),
      'filter[id]': v.string(),
      'filter[description]': v.string(),
      'filter[public_date]': v.string(),
      'filter[synopsis]': v.string(),
      'filter[advisory_type]': v.string(),
      'filter[severity]': v.string(),
      'filter[applicable_systems]': v.string(),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[system_profile][sap_system]': v.string(),
      'filter[system_profile][sap_sids][in]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ControllersAdvisoriesResponseSchema,
})

export const getApiPatchV1AdvisoriesAdvisoryIdHandler = defineHandler({
  param: v.object({ advisory_id: v.string() }),
  response: ControllersAdvisoryDetailResponseSchema,
})

export const getApiPatchV1AdvisoriesAdvisoryIdSystemsHandler = defineHandler({
  param: v.object({ advisory_id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.picklist([
        'id',
        'display_name',
        'last_evaluation',
        'last_upload',
        'rhsa_count',
        'rhba_count',
        'rhea_count',
        'other_count',
        'stale',
      ]),
      search: v.string(),
      'filter[id]': v.string(),
      'filter[insights_id]': v.string(),
      'filter[display_name]': v.string(),
      'filter[last_evaluation]': v.string(),
      'filter[last_upload]': v.string(),
      'filter[rhsa_count]': v.string(),
      'filter[rhba_count]': v.string(),
      'filter[rhea_count]': v.string(),
      'filter[other_count]': v.string(),
      'filter[stale]': v.string(),
      'filter[stale_timestamp]': v.string(),
      'filter[stale_warning_timestamp]': v.string(),
      'filter[culled_timestamp]': v.string(),
      'filter[created]': v.string(),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[system_profile][sap_system]': v.string(),
      'filter[system_profile][sap_sids][in]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ControllersAdvisorySystemsResponseSchema,
})

export const getApiPatchV1ExportAdvisoriesHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      'filter[id]': v.string(),
      'filter[description]': v.string(),
      'filter[public_date]': v.string(),
      'filter[synopsis]': v.string(),
      'filter[advisory_type]': v.string(),
      'filter[severity]': v.string(),
      'filter[applicable_systems]': v.string(),
    }),
  ),
  response: v.array(ControllersAdvisoryInlineItemSchema),
})

export const getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsHandler = defineHandler({
  param: v.object({ advisory_id: v.string() }),
  query: v.partial(
    v.object({
      search: v.string(),
      'filter[id]': v.string(),
      'filter[display_name]': v.string(),
      'filter[last_evaluation]': v.string(),
      'filter[last_upload]': v.string(),
      'filter[rhsa_count]': v.string(),
      'filter[rhba_count]': v.string(),
      'filter[rhea_count]': v.string(),
      'filter[other_count]': v.string(),
      'filter[stale]': v.string(),
      'filter[packages_installed]': v.string(),
      'filter[packages_updatable]': v.string(),
      'filter[system_profile][sap_system]': v.string(),
      'filter[system_profile][sap_sids][in]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.array(ControllersSystemInlineItemSchema),
})

export const getApiPatchV1ExportPackagesHandler = defineHandler({
  query: v.partial(
    v.object({
      sort: v.picklist(['id', 'name', 'systems_installed', 'systems_updatable']),
      search: v.string(),
      'filter[name]': v.string(),
      'filter[systems_installed]': v.string(),
      'filter[systems_updatable]': v.string(),
      'filter[summary]': v.string(),
    }),
  ),
  response: v.array(ControllersPackageItemSchema),
})

export const getApiPatchV1ExportPackagesPackageNameSystemsHandler = defineHandler({
  param: v.object({ package_name: v.string() }),
  query: v.partial(
    v.object({
      'filter[system_profile][sap_system]': v.string(),
      'filter[system_profile][sap_sids][in]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.array(ControllersPackageSystemItemSchema),
})

export const getApiPatchV1ExportSystemsHandler = defineHandler({
  query: v.partial(
    v.object({
      search: v.string(),
      'filter[id]': v.string(),
      'filter[display_name]': v.string(),
      'filter[last_evaluation]': v.string(),
      'filter[last_upload]': v.string(),
      'filter[rhsa_count]': v.string(),
      'filter[rhba_count]': v.string(),
      'filter[rhea_count]': v.string(),
      'filter[other_count]': v.string(),
      'filter[stale]': v.string(),
      'filter[packages_installed]': v.string(),
      'filter[packages_updatable]': v.string(),
      'filter[system_profile][sap_system]': v.string(),
      'filter[system_profile][sap_sids][in]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: v.array(ControllersSystemInlineItemSchema),
})

export const getApiPatchV1ExportSystemsInventoryIdAdvisoriesHandler = defineHandler({
  param: v.object({ inventory_id: v.string() }),
  query: v.partial(
    v.object({
      search: v.string(),
      'filter[id]': v.string(),
      'filter[description]': v.string(),
      'filter[public_date]': v.string(),
      'filter[synopsis]': v.string(),
      'filter[advisory_type]': v.string(),
      'filter[severity]': v.string(),
    }),
  ),
  response: v.array(ControllersSystemAdvisoriesDBLookupSchema),
})

export const getApiPatchV1ExportSystemsInventoryIdPackagesHandler = defineHandler({
  param: v.object({ inventory_id: v.string() }),
  query: v.partial(
    v.object({
      search: v.string(),
      'filter[name]': v.string(),
      'filter[description]': v.string(),
      'filter[evra]': v.string(),
      'filter[summary]': v.string(),
      'filter[updatable]': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(ControllersSystemPackageInlineSchema),
})

export const getApiPatchV1PackagesIndexHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.picklist(['id', 'name', 'systems_installed', 'systems_updatable']),
      search: v.string(),
      'filter[name]': v.string(),
      'filter[systems_installed]': v.string(),
      'filter[systems_updatable]': v.string(),
      'filter[summary]': v.string(),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[system_profile][sap_system]': v.string(),
      'filter[system_profile][sap_sids][in]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ControllersPackagesResponseSchema,
})

export const getApiPatchV1PackagesPackageNameHandler = defineHandler({
  param: v.object({ package_name: v.string() }),
  response: ControllersPackageDetailResponseSchema,
})

export const getApiPatchV1PackagesPackageNameSystemsHandler = defineHandler({
  param: v.object({ package_name: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[system_profile][sap_system]': v.string(),
      'filter[system_profile][sap_sids][in]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ControllersPackageSystemsResponseSchema,
})

export const getApiPatchV1PackagesPackageNameVersionsHandler = defineHandler({
  param: v.object({ package_name: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  response: ControllersPackageVersionsResponseSchema,
})

export const getApiPatchV1SystemsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.picklist([
        'id',
        'display_name',
        'last_evaluation',
        'last_upload',
        'rhsa_count',
        'rhba_count',
        'rhea_count',
        'other_count',
        'stale',
        'packages_installed',
        'packages_updatable',
      ]),
      search: v.string(),
      'filter[insights_id]': v.string(),
      'filter[id]': v.string(),
      'filter[display_name]': v.string(),
      'filter[last_evaluation]': v.string(),
      'filter[last_upload]': v.string(),
      'filter[rhsa_count]': v.string(),
      'filter[rhba_count]': v.string(),
      'filter[rhea_count]': v.string(),
      'filter[other_count]': v.string(),
      'filter[stale]': v.string(),
      'filter[packages_installed]': v.string(),
      'filter[packages_updatable]': v.string(),
      'filter[stale_timestamp]': v.string(),
      'filter[stale_warning_timestamp]': v.string(),
      'filter[culled_timestamp]': v.string(),
      'filter[created]': v.string(),
      tags: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      'filter[system_profile][sap_system]': v.string(),
      'filter[system_profile][sap_sids][in]': v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: ControllersSystemsResponseSchema,
})

export const getApiPatchV1SystemsInventoryIdHandler = defineHandler({
  param: v.object({ inventory_id: v.string() }),
  response: ControllersSystemDetailResponseSchema,
})

export const deleteApiPatchV1SystemsInventoryIdHandler = defineHandler({
  param: v.object({ inventory_id: v.string() }),
})

export const getApiPatchV1SystemsInventoryIdAdvisoriesHandler = defineHandler({
  param: v.object({ inventory_id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      sort: v.picklist(['id', 'name', 'type', 'synopsis', 'public_date']),
      search: v.string(),
      'filter[id]': v.string(),
      'filter[description]': v.string(),
      'filter[public_date]': v.string(),
      'filter[synopsis]': v.string(),
      'filter[advisory_type]': v.string(),
      'filter[severity]': v.string(),
    }),
  ),
  response: ControllersSystemAdvisoriesResponseSchema,
})

export const getApiPatchV1SystemsInventoryIdPackagesHandler = defineHandler({
  param: v.object({ inventory_id: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      search: v.string(),
      'filter[name]': v.string(),
      'filter[description]': v.string(),
      'filter[evra]': v.string(),
      'filter[summary]': v.string(),
      'filter[updatable]': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ControllersSystemPackageResponseSchema,
})

export const postApiPatchV1ViewsAdvisoriesSystemsHandler = defineHandler({
  json: ControllersSystemsAdvisoriesRequestSchema,
  response: ControllersAdvisoriesSystemsResponseSchema,
})

export const postApiPatchV1ViewsSystemsAdvisoriesHandler = defineHandler({
  json: ControllersSystemsAdvisoriesRequestSchema,
  response: ControllersSystemsAdvisoriesResponseSchema,
})
