import * as z from 'zod'

export const ControllersAdvisoryItemAttributesSchema = z
  .object({
    advisory_type: z.int().exactOptional(),
    applicable_systems: z.int().exactOptional(),
    cve_count: z.int().exactOptional(),
    description: z.string().exactOptional(),
    public_date: z.string().exactOptional(),
    severity: z.int().exactOptional(),
    synopsis: z.string().exactOptional(),
  })
  .meta({ ref: 'controllers.AdvisoryItemAttributes' })

export type ControllersAdvisoryItemAttributes = z.infer<
  typeof ControllersAdvisoryItemAttributesSchema
>

export const ControllersAdvisoryItemSchema = z
  .object({
    attributes: ControllersAdvisoryItemAttributesSchema.exactOptional(),
    id: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'controllers.AdvisoryItem' })

export type ControllersAdvisoryItem = z.infer<typeof ControllersAdvisoryItemSchema>

export const ControllersLinksSchema = z
  .object({
    first: z.string().exactOptional(),
    last: z.string().exactOptional(),
    next: z.string().exactOptional(),
    previous: z.string().exactOptional(),
  })
  .meta({ ref: 'controllers.Links' })

export type ControllersLinks = z.infer<typeof ControllersLinksSchema>

export const ControllersFilterDataSchema = z
  .object({ op: z.string().exactOptional(), values: z.array(z.string()).exactOptional() })
  .meta({ ref: 'controllers.FilterData' })

export type ControllersFilterData = z.infer<typeof ControllersFilterDataSchema>

export const ControllersListMetaSchema = z
  .object({
    filter: z.record(z.string(), ControllersFilterDataSchema).exactOptional(),
    limit: z.int().exactOptional(),
    offset: z.int().exactOptional(),
    search: z.string().exactOptional(),
    sort: z.array(z.string()).exactOptional(),
    subtotals: z.record(z.string(), z.int()).exactOptional(),
    total_items: z.int().exactOptional(),
  })
  .meta({ ref: 'controllers.ListMeta' })

export type ControllersListMeta = z.infer<typeof ControllersListMetaSchema>

export const ControllersAdvisoriesResponseSchema = z
  .object({
    data: z.array(ControllersAdvisoryItemSchema).exactOptional(),
    links: ControllersLinksSchema.exactOptional(),
    meta: ControllersListMetaSchema.exactOptional(),
  })
  .meta({ ref: 'controllers.AdvisoriesResponse' })

export type ControllersAdvisoriesResponse = z.infer<typeof ControllersAdvisoriesResponseSchema>

export const ControllersAdvisoriesSystemsResponseSchema = z
  .object({ data: z.record(z.string(), z.array(z.string())).exactOptional() })
  .meta({ ref: 'controllers.AdvisoriesSystemsResponse' })

export type ControllersAdvisoriesSystemsResponse = z.infer<
  typeof ControllersAdvisoriesSystemsResponseSchema
>

export const ControllersAdvisoryDetailAttributesSchema = z
  .object({
    cves: z.array(z.string()).exactOptional(),
    description: z.string().exactOptional(),
    fixes: z.string().exactOptional(),
    modified_date: z.string().exactOptional(),
    packages: z.record(z.string(), z.string()).exactOptional(),
    public_date: z.string().exactOptional(),
    references: z.array(z.string()).exactOptional(),
    severity: z.int().exactOptional(),
    solution: z.string().exactOptional(),
    synopsis: z.string().exactOptional(),
    topic: z.string().exactOptional(),
  })
  .meta({ ref: 'controllers.AdvisoryDetailAttributes' })

export type ControllersAdvisoryDetailAttributes = z.infer<
  typeof ControllersAdvisoryDetailAttributesSchema
>

export const ControllersAdvisoryDetailItemSchema = z
  .object({
    attributes: ControllersAdvisoryDetailAttributesSchema.exactOptional(),
    id: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'controllers.AdvisoryDetailItem' })

export type ControllersAdvisoryDetailItem = z.infer<typeof ControllersAdvisoryDetailItemSchema>

export const ControllersAdvisoryDetailResponseSchema = z
  .object({ data: ControllersAdvisoryDetailItemSchema.exactOptional() })
  .meta({ ref: 'controllers.AdvisoryDetailResponse' })

export type ControllersAdvisoryDetailResponse = z.infer<
  typeof ControllersAdvisoryDetailResponseSchema
>

export const ControllersAdvisoryInlineItemSchema = z
  .object({
    advisory_type: z.int().exactOptional(),
    applicable_systems: z.int().exactOptional(),
    cve_count: z.int().exactOptional(),
    description: z.string().exactOptional(),
    id: z.string().exactOptional(),
    public_date: z.string().exactOptional(),
    severity: z.int().exactOptional(),
    synopsis: z.string().exactOptional(),
  })
  .meta({ ref: 'controllers.AdvisoryInlineItem' })

export type ControllersAdvisoryInlineItem = z.infer<typeof ControllersAdvisoryInlineItemSchema>

export const ControllersSystemItemAttributesSchema = z
  .object({
    created: z.string().exactOptional(),
    culled_timestamp: z.string().exactOptional(),
    display_name: z.string().exactOptional(),
    insights_id: z.string().exactOptional(),
    last_evaluation: z.string().exactOptional(),
    last_upload: z.string().exactOptional(),
    os_major: z.string().exactOptional(),
    os_minor: z.string().exactOptional(),
    os_name: z.string().exactOptional(),
    other_count: z.int().exactOptional(),
    packages_installed: z.int().exactOptional(),
    packages_updatable: z.int().exactOptional(),
    rhba_count: z.int().exactOptional(),
    rhea_count: z.int().exactOptional(),
    rhsa_count: z.int().exactOptional(),
    rhsm: z.string().exactOptional(),
    stale: z.boolean().exactOptional(),
    stale_timestamp: z.string().exactOptional(),
    stale_warning_timestamp: z.string().exactOptional(),
    third_party: z.boolean().exactOptional(),
  })
  .meta({ ref: 'controllers.SystemItemAttributes' })

export type ControllersSystemItemAttributes = z.infer<typeof ControllersSystemItemAttributesSchema>

export const ControllersSystemItemSchema = z
  .object({
    attributes: ControllersSystemItemAttributesSchema.exactOptional(),
    id: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'controllers.SystemItem' })

export type ControllersSystemItem = z.infer<typeof ControllersSystemItemSchema>

export const ControllersAdvisorySystemsResponseSchema = z
  .object({
    data: z.array(ControllersSystemItemSchema).exactOptional(),
    links: ControllersLinksSchema.exactOptional(),
    meta: ControllersListMetaSchema.exactOptional(),
  })
  .meta({ ref: 'controllers.AdvisorySystemsResponse' })

export type ControllersAdvisorySystemsResponse = z.infer<
  typeof ControllersAdvisorySystemsResponseSchema
>

export const ControllersPackageDetailAttributesSchema = z
  .object({
    advisory_id: z.string().exactOptional(),
    description: z.string().exactOptional(),
    name: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    version: z.string().exactOptional(),
  })
  .meta({ ref: 'controllers.PackageDetailAttributes' })

export type ControllersPackageDetailAttributes = z.infer<
  typeof ControllersPackageDetailAttributesSchema
>

export const ControllersPackageDetailItemSchema = z
  .object({
    attributes: ControllersPackageDetailAttributesSchema.exactOptional(),
    id: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'controllers.PackageDetailItem' })

export type ControllersPackageDetailItem = z.infer<typeof ControllersPackageDetailItemSchema>

export const ControllersPackageDetailResponseSchema = z
  .object({ data: ControllersPackageDetailItemSchema.exactOptional() })
  .meta({ ref: 'controllers.PackageDetailResponse' })

export type ControllersPackageDetailResponse = z.infer<
  typeof ControllersPackageDetailResponseSchema
>

export const ControllersPackageItemSchema = z
  .object({
    name: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    systems_installed: z.int().exactOptional(),
    systems_updatable: z.int().exactOptional(),
  })
  .meta({ ref: 'controllers.PackageItem' })

export type ControllersPackageItem = z.infer<typeof ControllersPackageItemSchema>

export const ControllersPackageSystemItemSchema = z
  .object({
    available_evra: z.string().exactOptional(),
    display_name: z.string().exactOptional(),
    id: z.string().exactOptional(),
    installed_evra: z.string().exactOptional(),
    updatable: z.boolean().exactOptional(),
  })
  .meta({ ref: 'controllers.PackageSystemItem' })

export type ControllersPackageSystemItem = z.infer<typeof ControllersPackageSystemItemSchema>

export const ControllersPackageSystemsResponseSchema = z
  .object({
    data: z.array(ControllersPackageSystemItemSchema).exactOptional(),
    links: ControllersLinksSchema.exactOptional(),
    meta: ControllersListMetaSchema.exactOptional(),
  })
  .meta({ ref: 'controllers.PackageSystemsResponse' })

export type ControllersPackageSystemsResponse = z.infer<
  typeof ControllersPackageSystemsResponseSchema
>

export const ControllersPackageVersionItemSchema = z
  .object({ evra: z.string().exactOptional() })
  .meta({ ref: 'controllers.PackageVersionItem' })

export type ControllersPackageVersionItem = z.infer<typeof ControllersPackageVersionItemSchema>

export const ControllersPackageVersionsResponseSchema = z
  .object({
    data: z.array(ControllersPackageVersionItemSchema).exactOptional(),
    links: ControllersLinksSchema.exactOptional(),
    meta: ControllersListMetaSchema.exactOptional(),
  })
  .meta({ ref: 'controllers.PackageVersionsResponse' })

export type ControllersPackageVersionsResponse = z.infer<
  typeof ControllersPackageVersionsResponseSchema
>

export const ControllersPackagesResponseSchema = z
  .object({
    data: z.array(ControllersPackageItemSchema).exactOptional(),
    links: ControllersLinksSchema.exactOptional(),
    meta: ControllersListMetaSchema.exactOptional(),
  })
  .meta({ ref: 'controllers.PackagesResponse' })

export type ControllersPackagesResponse = z.infer<typeof ControllersPackagesResponseSchema>

export const ControllersSystemAdvisoriesDBLookupSchema = z
  .object({
    advisory_type: z.int().exactOptional(),
    cve_count: z.int().exactOptional(),
    description: z.string().exactOptional(),
    id: z.string().exactOptional(),
    public_date: z.string().exactOptional(),
    severity: z.int().exactOptional(),
    synopsis: z.string().exactOptional(),
  })
  .meta({ ref: 'controllers.SystemAdvisoriesDBLookup' })

export type ControllersSystemAdvisoriesDBLookup = z.infer<
  typeof ControllersSystemAdvisoriesDBLookupSchema
>

export const ControllersSystemAdvisoryItemAttributesSchema = z
  .object({
    advisory_type: z.int().exactOptional(),
    cve_count: z.int().exactOptional(),
    description: z.string().exactOptional(),
    public_date: z.string().exactOptional(),
    severity: z.int().exactOptional(),
    synopsis: z.string().exactOptional(),
  })
  .meta({ ref: 'controllers.SystemAdvisoryItemAttributes' })

export type ControllersSystemAdvisoryItemAttributes = z.infer<
  typeof ControllersSystemAdvisoryItemAttributesSchema
>

export const ControllersSystemAdvisoryItemSchema = z
  .object({
    attributes: ControllersSystemAdvisoryItemAttributesSchema.exactOptional(),
    id: z.string().exactOptional(),
    type: z.string().exactOptional(),
  })
  .meta({ ref: 'controllers.SystemAdvisoryItem' })

export type ControllersSystemAdvisoryItem = z.infer<typeof ControllersSystemAdvisoryItemSchema>

export const ControllersSystemAdvisoriesResponseSchema = z
  .object({
    data: z
      .array(ControllersSystemAdvisoryItemSchema)
      .meta({ description: 'advisories items' })
      .exactOptional(),
    links: ControllersLinksSchema.exactOptional(),
    meta: ControllersListMetaSchema.exactOptional(),
  })
  .meta({ ref: 'controllers.SystemAdvisoriesResponse' })

export type ControllersSystemAdvisoriesResponse = z.infer<
  typeof ControllersSystemAdvisoriesResponseSchema
>

export const ControllersSystemDetailResponseSchema = z
  .object({ data: ControllersSystemItemSchema.exactOptional() })
  .meta({ ref: 'controllers.SystemDetailResponse' })

export type ControllersSystemDetailResponse = z.infer<typeof ControllersSystemDetailResponseSchema>

export const ControllersSystemInlineItemSchema = z
  .object({
    created: z.string().exactOptional(),
    culled_timestamp: z.string().exactOptional(),
    display_name: z.string().exactOptional(),
    id: z.string().exactOptional(),
    insights_id: z.string().exactOptional(),
    last_evaluation: z.string().exactOptional(),
    last_upload: z.string().exactOptional(),
    os_major: z.string().exactOptional(),
    os_minor: z.string().exactOptional(),
    os_name: z.string().exactOptional(),
    other_count: z.int().exactOptional(),
    packages_installed: z.int().exactOptional(),
    packages_updatable: z.int().exactOptional(),
    rhba_count: z.int().exactOptional(),
    rhea_count: z.int().exactOptional(),
    rhsa_count: z.int().exactOptional(),
    rhsm: z.string().exactOptional(),
    stale: z.boolean().exactOptional(),
    stale_timestamp: z.string().exactOptional(),
    stale_warning_timestamp: z.string().exactOptional(),
    third_party: z.boolean().exactOptional(),
  })
  .meta({ ref: 'controllers.SystemInlineItem' })

export type ControllersSystemInlineItem = z.infer<typeof ControllersSystemInlineItemSchema>

export const ModelsPackageUpdateSchema = z
  .object({ advisory: z.string().exactOptional(), evra: z.string().exactOptional() })
  .meta({ ref: 'models.PackageUpdate' })

export type ModelsPackageUpdate = z.infer<typeof ModelsPackageUpdateSchema>

export const ControllersSystemPackageDataSchema = z
  .object({
    description: z.string().exactOptional(),
    evra: z.string().exactOptional(),
    name: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    updatable: z.boolean().exactOptional(),
    updates: z.array(ModelsPackageUpdateSchema).exactOptional(),
  })
  .meta({ ref: 'controllers.SystemPackageData' })

export type ControllersSystemPackageData = z.infer<typeof ControllersSystemPackageDataSchema>

export const ControllersSystemPackageInlineSchema = z
  .object({
    description: z.string().exactOptional(),
    evra: z.string().exactOptional(),
    latest_evra: z.string().exactOptional(),
    name: z.string().exactOptional(),
    summary: z.string().exactOptional(),
    updatable: z.boolean().exactOptional(),
  })
  .meta({ ref: 'controllers.SystemPackageInline' })

export type ControllersSystemPackageInline = z.infer<typeof ControllersSystemPackageInlineSchema>

export const ControllersSystemPackageResponseSchema = z
  .object({
    data: z.array(ControllersSystemPackageDataSchema).exactOptional(),
    links: ControllersLinksSchema.exactOptional(),
    meta: ControllersListMetaSchema.exactOptional(),
  })
  .meta({ ref: 'controllers.SystemPackageResponse' })

export type ControllersSystemPackageResponse = z.infer<
  typeof ControllersSystemPackageResponseSchema
>

export const ControllersSystemsAdvisoriesRequestSchema = z
  .object({
    advisories: z.array(z.string()).exactOptional(),
    systems: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'controllers.SystemsAdvisoriesRequest' })

export type ControllersSystemsAdvisoriesRequest = z.infer<
  typeof ControllersSystemsAdvisoriesRequestSchema
>

export const ControllersSystemsAdvisoriesResponseSchema = z
  .object({ data: z.record(z.string(), z.array(z.string())).exactOptional() })
  .meta({ ref: 'controllers.SystemsAdvisoriesResponse' })

export type ControllersSystemsAdvisoriesResponse = z.infer<
  typeof ControllersSystemsAdvisoriesResponseSchema
>

export const ControllersSystemsResponseSchema = z
  .object({
    data: z.array(ControllersSystemItemSchema).exactOptional(),
    links: ControllersLinksSchema.exactOptional(),
    meta: ControllersListMetaSchema.exactOptional(),
  })
  .meta({ ref: 'controllers.SystemsResponse' })

export type ControllersSystemsResponse = z.infer<typeof ControllersSystemsResponseSchema>

export const RhIdentitySecurityScheme = { in: 'header', name: 'x-rh-identity', type: 'apiKey' }
