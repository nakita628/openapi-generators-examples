import * as v from 'valibot'

export const ControllersAdvisoryItemAttributesSchema = v.pipe(
  v.partial(
    v.object({
      advisory_type: v.pipe(v.number(), v.integer()),
      applicable_systems: v.pipe(v.number(), v.integer()),
      cve_count: v.pipe(v.number(), v.integer()),
      description: v.string(),
      public_date: v.string(),
      severity: v.pipe(v.number(), v.integer()),
      synopsis: v.string(),
    }),
  ),
  v.metadata({ ref: 'controllers.AdvisoryItemAttributes' }),
)

export type ControllersAdvisoryItemAttributes = v.InferOutput<
  typeof ControllersAdvisoryItemAttributesSchema
>

export const ControllersAdvisoryItemSchema = v.pipe(
  v.partial(
    v.object({
      attributes: ControllersAdvisoryItemAttributesSchema,
      id: v.string(),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'controllers.AdvisoryItem' }),
)

export type ControllersAdvisoryItem = v.InferOutput<typeof ControllersAdvisoryItemSchema>

export const ControllersLinksSchema = v.pipe(
  v.partial(
    v.object({ first: v.string(), last: v.string(), next: v.string(), previous: v.string() }),
  ),
  v.metadata({ ref: 'controllers.Links' }),
)

export type ControllersLinks = v.InferOutput<typeof ControllersLinksSchema>

export const ControllersFilterDataSchema = v.pipe(
  v.partial(v.object({ op: v.string(), values: v.array(v.string()) })),
  v.metadata({ ref: 'controllers.FilterData' }),
)

export type ControllersFilterData = v.InferOutput<typeof ControllersFilterDataSchema>

export const ControllersListMetaSchema = v.pipe(
  v.partial(
    v.object({
      filter: v.record(v.string(), ControllersFilterDataSchema),
      limit: v.pipe(v.number(), v.integer()),
      offset: v.pipe(v.number(), v.integer()),
      search: v.string(),
      sort: v.array(v.string()),
      subtotals: v.record(v.string(), v.pipe(v.number(), v.integer())),
      total_items: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'controllers.ListMeta' }),
)

export type ControllersListMeta = v.InferOutput<typeof ControllersListMetaSchema>

export const ControllersAdvisoriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ControllersAdvisoryItemSchema),
      links: ControllersLinksSchema,
      meta: ControllersListMetaSchema,
    }),
  ),
  v.metadata({ ref: 'controllers.AdvisoriesResponse' }),
)

export type ControllersAdvisoriesResponse = v.InferOutput<
  typeof ControllersAdvisoriesResponseSchema
>

export const ControllersAdvisoriesSystemsResponseSchema = v.pipe(
  v.partial(v.object({ data: v.record(v.string(), v.array(v.string())) })),
  v.metadata({ ref: 'controllers.AdvisoriesSystemsResponse' }),
)

export type ControllersAdvisoriesSystemsResponse = v.InferOutput<
  typeof ControllersAdvisoriesSystemsResponseSchema
>

export const ControllersAdvisoryDetailAttributesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'controllers.AdvisoryDetailAttributes' }),
)

export type ControllersAdvisoryDetailAttributes = v.InferOutput<
  typeof ControllersAdvisoryDetailAttributesSchema
>

export const ControllersAdvisoryDetailItemSchema = v.pipe(
  v.partial(
    v.object({
      attributes: ControllersAdvisoryDetailAttributesSchema,
      id: v.string(),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'controllers.AdvisoryDetailItem' }),
)

export type ControllersAdvisoryDetailItem = v.InferOutput<
  typeof ControllersAdvisoryDetailItemSchema
>

export const ControllersAdvisoryDetailResponseSchema = v.pipe(
  v.partial(v.object({ data: ControllersAdvisoryDetailItemSchema })),
  v.metadata({ ref: 'controllers.AdvisoryDetailResponse' }),
)

export type ControllersAdvisoryDetailResponse = v.InferOutput<
  typeof ControllersAdvisoryDetailResponseSchema
>

export const ControllersAdvisoryInlineItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'controllers.AdvisoryInlineItem' }),
)

export type ControllersAdvisoryInlineItem = v.InferOutput<
  typeof ControllersAdvisoryInlineItemSchema
>

export const ControllersSystemItemAttributesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'controllers.SystemItemAttributes' }),
)

export type ControllersSystemItemAttributes = v.InferOutput<
  typeof ControllersSystemItemAttributesSchema
>

export const ControllersSystemItemSchema = v.pipe(
  v.partial(
    v.object({
      attributes: ControllersSystemItemAttributesSchema,
      id: v.string(),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'controllers.SystemItem' }),
)

export type ControllersSystemItem = v.InferOutput<typeof ControllersSystemItemSchema>

export const ControllersAdvisorySystemsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ControllersSystemItemSchema),
      links: ControllersLinksSchema,
      meta: ControllersListMetaSchema,
    }),
  ),
  v.metadata({ ref: 'controllers.AdvisorySystemsResponse' }),
)

export type ControllersAdvisorySystemsResponse = v.InferOutput<
  typeof ControllersAdvisorySystemsResponseSchema
>

export const ControllersPackageDetailAttributesSchema = v.pipe(
  v.partial(
    v.object({
      advisory_id: v.string(),
      description: v.string(),
      name: v.string(),
      summary: v.string(),
      version: v.string(),
    }),
  ),
  v.metadata({ ref: 'controllers.PackageDetailAttributes' }),
)

export type ControllersPackageDetailAttributes = v.InferOutput<
  typeof ControllersPackageDetailAttributesSchema
>

export const ControllersPackageDetailItemSchema = v.pipe(
  v.partial(
    v.object({
      attributes: ControllersPackageDetailAttributesSchema,
      id: v.string(),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'controllers.PackageDetailItem' }),
)

export type ControllersPackageDetailItem = v.InferOutput<typeof ControllersPackageDetailItemSchema>

export const ControllersPackageDetailResponseSchema = v.pipe(
  v.partial(v.object({ data: ControllersPackageDetailItemSchema })),
  v.metadata({ ref: 'controllers.PackageDetailResponse' }),
)

export type ControllersPackageDetailResponse = v.InferOutput<
  typeof ControllersPackageDetailResponseSchema
>

export const ControllersPackageItemSchema = v.pipe(
  v.partial(
    v.object({
      name: v.string(),
      summary: v.string(),
      systems_installed: v.pipe(v.number(), v.integer()),
      systems_updatable: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'controllers.PackageItem' }),
)

export type ControllersPackageItem = v.InferOutput<typeof ControllersPackageItemSchema>

export const ControllersPackageSystemItemSchema = v.pipe(
  v.partial(
    v.object({
      available_evra: v.string(),
      display_name: v.string(),
      id: v.string(),
      installed_evra: v.string(),
      updatable: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'controllers.PackageSystemItem' }),
)

export type ControllersPackageSystemItem = v.InferOutput<typeof ControllersPackageSystemItemSchema>

export const ControllersPackageSystemsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ControllersPackageSystemItemSchema),
      links: ControllersLinksSchema,
      meta: ControllersListMetaSchema,
    }),
  ),
  v.metadata({ ref: 'controllers.PackageSystemsResponse' }),
)

export type ControllersPackageSystemsResponse = v.InferOutput<
  typeof ControllersPackageSystemsResponseSchema
>

export const ControllersPackageVersionItemSchema = v.pipe(
  v.partial(v.object({ evra: v.string() })),
  v.metadata({ ref: 'controllers.PackageVersionItem' }),
)

export type ControllersPackageVersionItem = v.InferOutput<
  typeof ControllersPackageVersionItemSchema
>

export const ControllersPackageVersionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ControllersPackageVersionItemSchema),
      links: ControllersLinksSchema,
      meta: ControllersListMetaSchema,
    }),
  ),
  v.metadata({ ref: 'controllers.PackageVersionsResponse' }),
)

export type ControllersPackageVersionsResponse = v.InferOutput<
  typeof ControllersPackageVersionsResponseSchema
>

export const ControllersPackagesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ControllersPackageItemSchema),
      links: ControllersLinksSchema,
      meta: ControllersListMetaSchema,
    }),
  ),
  v.metadata({ ref: 'controllers.PackagesResponse' }),
)

export type ControllersPackagesResponse = v.InferOutput<typeof ControllersPackagesResponseSchema>

export const ControllersSystemAdvisoriesDBLookupSchema = v.pipe(
  v.partial(
    v.object({
      advisory_type: v.pipe(v.number(), v.integer()),
      cve_count: v.pipe(v.number(), v.integer()),
      description: v.string(),
      id: v.string(),
      public_date: v.string(),
      severity: v.pipe(v.number(), v.integer()),
      synopsis: v.string(),
    }),
  ),
  v.metadata({ ref: 'controllers.SystemAdvisoriesDBLookup' }),
)

export type ControllersSystemAdvisoriesDBLookup = v.InferOutput<
  typeof ControllersSystemAdvisoriesDBLookupSchema
>

export const ControllersSystemAdvisoryItemAttributesSchema = v.pipe(
  v.partial(
    v.object({
      advisory_type: v.pipe(v.number(), v.integer()),
      cve_count: v.pipe(v.number(), v.integer()),
      description: v.string(),
      public_date: v.string(),
      severity: v.pipe(v.number(), v.integer()),
      synopsis: v.string(),
    }),
  ),
  v.metadata({ ref: 'controllers.SystemAdvisoryItemAttributes' }),
)

export type ControllersSystemAdvisoryItemAttributes = v.InferOutput<
  typeof ControllersSystemAdvisoryItemAttributesSchema
>

export const ControllersSystemAdvisoryItemSchema = v.pipe(
  v.partial(
    v.object({
      attributes: ControllersSystemAdvisoryItemAttributesSchema,
      id: v.string(),
      type: v.string(),
    }),
  ),
  v.metadata({ ref: 'controllers.SystemAdvisoryItem' }),
)

export type ControllersSystemAdvisoryItem = v.InferOutput<
  typeof ControllersSystemAdvisoryItemSchema
>

export const ControllersSystemAdvisoriesResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.pipe(v.array(ControllersSystemAdvisoryItemSchema), v.description('advisories items')),
      links: ControllersLinksSchema,
      meta: ControllersListMetaSchema,
    }),
  ),
  v.metadata({ ref: 'controllers.SystemAdvisoriesResponse' }),
)

export type ControllersSystemAdvisoriesResponse = v.InferOutput<
  typeof ControllersSystemAdvisoriesResponseSchema
>

export const ControllersSystemDetailResponseSchema = v.pipe(
  v.partial(v.object({ data: ControllersSystemItemSchema })),
  v.metadata({ ref: 'controllers.SystemDetailResponse' }),
)

export type ControllersSystemDetailResponse = v.InferOutput<
  typeof ControllersSystemDetailResponseSchema
>

export const ControllersSystemInlineItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'controllers.SystemInlineItem' }),
)

export type ControllersSystemInlineItem = v.InferOutput<typeof ControllersSystemInlineItemSchema>

export const ModelsPackageUpdateSchema = v.pipe(
  v.partial(v.object({ advisory: v.string(), evra: v.string() })),
  v.metadata({ ref: 'models.PackageUpdate' }),
)

export type ModelsPackageUpdate = v.InferOutput<typeof ModelsPackageUpdateSchema>

export const ControllersSystemPackageDataSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      evra: v.string(),
      name: v.string(),
      summary: v.string(),
      updatable: v.boolean(),
      updates: v.array(ModelsPackageUpdateSchema),
    }),
  ),
  v.metadata({ ref: 'controllers.SystemPackageData' }),
)

export type ControllersSystemPackageData = v.InferOutput<typeof ControllersSystemPackageDataSchema>

export const ControllersSystemPackageInlineSchema = v.pipe(
  v.partial(
    v.object({
      description: v.string(),
      evra: v.string(),
      latest_evra: v.string(),
      name: v.string(),
      summary: v.string(),
      updatable: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'controllers.SystemPackageInline' }),
)

export type ControllersSystemPackageInline = v.InferOutput<
  typeof ControllersSystemPackageInlineSchema
>

export const ControllersSystemPackageResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ControllersSystemPackageDataSchema),
      links: ControllersLinksSchema,
      meta: ControllersListMetaSchema,
    }),
  ),
  v.metadata({ ref: 'controllers.SystemPackageResponse' }),
)

export type ControllersSystemPackageResponse = v.InferOutput<
  typeof ControllersSystemPackageResponseSchema
>

export const ControllersSystemsAdvisoriesRequestSchema = v.pipe(
  v.partial(v.object({ advisories: v.array(v.string()), systems: v.array(v.string()) })),
  v.metadata({ ref: 'controllers.SystemsAdvisoriesRequest' }),
)

export type ControllersSystemsAdvisoriesRequest = v.InferOutput<
  typeof ControllersSystemsAdvisoriesRequestSchema
>

export const ControllersSystemsAdvisoriesResponseSchema = v.pipe(
  v.partial(v.object({ data: v.record(v.string(), v.array(v.string())) })),
  v.metadata({ ref: 'controllers.SystemsAdvisoriesResponse' }),
)

export type ControllersSystemsAdvisoriesResponse = v.InferOutput<
  typeof ControllersSystemsAdvisoriesResponseSchema
>

export const ControllersSystemsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.array(ControllersSystemItemSchema),
      links: ControllersLinksSchema,
      meta: ControllersListMetaSchema,
    }),
  ),
  v.metadata({ ref: 'controllers.SystemsResponse' }),
)

export type ControllersSystemsResponse = v.InferOutput<typeof ControllersSystemsResponseSchema>

export const RhIdentitySecurityScheme = { in: 'header', name: 'x-rh-identity', type: 'apiKey' }
