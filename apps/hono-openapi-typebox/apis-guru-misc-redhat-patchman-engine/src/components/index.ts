import { Type, type Static } from 'typebox'

export const ControllersAdvisoryItemAttributesSchema = Type.Object(
  {
    advisory_type: Type.Optional(Type.Integer()),
    applicable_systems: Type.Optional(Type.Integer()),
    cve_count: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    public_date: Type.Optional(Type.String()),
    severity: Type.Optional(Type.Integer()),
    synopsis: Type.Optional(Type.String()),
  },
  { ref: 'controllers.AdvisoryItemAttributes' },
)

export type ControllersAdvisoryItemAttributes = Static<
  typeof ControllersAdvisoryItemAttributesSchema
>

export const ControllersAdvisoryItemSchema = Type.Object(
  {
    attributes: Type.Optional(ControllersAdvisoryItemAttributesSchema),
    id: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'controllers.AdvisoryItem' },
)

export type ControllersAdvisoryItem = Static<typeof ControllersAdvisoryItemSchema>

export const ControllersLinksSchema = Type.Object(
  {
    first: Type.Optional(Type.String()),
    last: Type.Optional(Type.String()),
    next: Type.Optional(Type.String()),
    previous: Type.Optional(Type.String()),
  },
  { ref: 'controllers.Links' },
)

export type ControllersLinks = Static<typeof ControllersLinksSchema>

export const ControllersFilterDataSchema = Type.Object(
  { op: Type.Optional(Type.String()), values: Type.Optional(Type.Array(Type.String())) },
  { ref: 'controllers.FilterData' },
)

export type ControllersFilterData = Static<typeof ControllersFilterDataSchema>

export const ControllersListMetaSchema = Type.Object(
  {
    filter: Type.Optional(Type.Record(Type.String(), ControllersFilterDataSchema)),
    limit: Type.Optional(Type.Integer()),
    offset: Type.Optional(Type.Integer()),
    search: Type.Optional(Type.String()),
    sort: Type.Optional(Type.Array(Type.String())),
    subtotals: Type.Optional(Type.Record(Type.String(), Type.Integer())),
    total_items: Type.Optional(Type.Integer()),
  },
  { ref: 'controllers.ListMeta' },
)

export type ControllersListMeta = Static<typeof ControllersListMetaSchema>

export const ControllersAdvisoriesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ControllersAdvisoryItemSchema)),
    links: Type.Optional(ControllersLinksSchema),
    meta: Type.Optional(ControllersListMetaSchema),
  },
  { ref: 'controllers.AdvisoriesResponse' },
)

export type ControllersAdvisoriesResponse = Static<typeof ControllersAdvisoriesResponseSchema>

export const ControllersAdvisoriesSystemsResponseSchema = Type.Object(
  { data: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))) },
  { ref: 'controllers.AdvisoriesSystemsResponse' },
)

export type ControllersAdvisoriesSystemsResponse = Static<
  typeof ControllersAdvisoriesSystemsResponseSchema
>

export const ControllersAdvisoryDetailAttributesSchema = Type.Object(
  {
    cves: Type.Optional(Type.Array(Type.String())),
    description: Type.Optional(Type.String()),
    fixes: Type.Optional(Type.String()),
    modified_date: Type.Optional(Type.String()),
    packages: Type.Optional(Type.Record(Type.String(), Type.String())),
    public_date: Type.Optional(Type.String()),
    references: Type.Optional(Type.Array(Type.String())),
    severity: Type.Optional(Type.Integer()),
    solution: Type.Optional(Type.String()),
    synopsis: Type.Optional(Type.String()),
    topic: Type.Optional(Type.String()),
  },
  { ref: 'controllers.AdvisoryDetailAttributes' },
)

export type ControllersAdvisoryDetailAttributes = Static<
  typeof ControllersAdvisoryDetailAttributesSchema
>

export const ControllersAdvisoryDetailItemSchema = Type.Object(
  {
    attributes: Type.Optional(ControllersAdvisoryDetailAttributesSchema),
    id: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'controllers.AdvisoryDetailItem' },
)

export type ControllersAdvisoryDetailItem = Static<typeof ControllersAdvisoryDetailItemSchema>

export const ControllersAdvisoryDetailResponseSchema = Type.Object(
  { data: Type.Optional(ControllersAdvisoryDetailItemSchema) },
  { ref: 'controllers.AdvisoryDetailResponse' },
)

export type ControllersAdvisoryDetailResponse = Static<
  typeof ControllersAdvisoryDetailResponseSchema
>

export const ControllersAdvisoryInlineItemSchema = Type.Object(
  {
    advisory_type: Type.Optional(Type.Integer()),
    applicable_systems: Type.Optional(Type.Integer()),
    cve_count: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    public_date: Type.Optional(Type.String()),
    severity: Type.Optional(Type.Integer()),
    synopsis: Type.Optional(Type.String()),
  },
  { ref: 'controllers.AdvisoryInlineItem' },
)

export type ControllersAdvisoryInlineItem = Static<typeof ControllersAdvisoryInlineItemSchema>

export const ControllersSystemItemAttributesSchema = Type.Object(
  {
    created: Type.Optional(Type.String()),
    culled_timestamp: Type.Optional(Type.String()),
    display_name: Type.Optional(Type.String()),
    insights_id: Type.Optional(Type.String()),
    last_evaluation: Type.Optional(Type.String()),
    last_upload: Type.Optional(Type.String()),
    os_major: Type.Optional(Type.String()),
    os_minor: Type.Optional(Type.String()),
    os_name: Type.Optional(Type.String()),
    other_count: Type.Optional(Type.Integer()),
    packages_installed: Type.Optional(Type.Integer()),
    packages_updatable: Type.Optional(Type.Integer()),
    rhba_count: Type.Optional(Type.Integer()),
    rhea_count: Type.Optional(Type.Integer()),
    rhsa_count: Type.Optional(Type.Integer()),
    rhsm: Type.Optional(Type.String()),
    stale: Type.Optional(Type.Boolean()),
    stale_timestamp: Type.Optional(Type.String()),
    stale_warning_timestamp: Type.Optional(Type.String()),
    third_party: Type.Optional(Type.Boolean()),
  },
  { ref: 'controllers.SystemItemAttributes' },
)

export type ControllersSystemItemAttributes = Static<typeof ControllersSystemItemAttributesSchema>

export const ControllersSystemItemSchema = Type.Object(
  {
    attributes: Type.Optional(ControllersSystemItemAttributesSchema),
    id: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'controllers.SystemItem' },
)

export type ControllersSystemItem = Static<typeof ControllersSystemItemSchema>

export const ControllersAdvisorySystemsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ControllersSystemItemSchema)),
    links: Type.Optional(ControllersLinksSchema),
    meta: Type.Optional(ControllersListMetaSchema),
  },
  { ref: 'controllers.AdvisorySystemsResponse' },
)

export type ControllersAdvisorySystemsResponse = Static<
  typeof ControllersAdvisorySystemsResponseSchema
>

export const ControllersPackageDetailAttributesSchema = Type.Object(
  {
    advisory_id: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
  },
  { ref: 'controllers.PackageDetailAttributes' },
)

export type ControllersPackageDetailAttributes = Static<
  typeof ControllersPackageDetailAttributesSchema
>

export const ControllersPackageDetailItemSchema = Type.Object(
  {
    attributes: Type.Optional(ControllersPackageDetailAttributesSchema),
    id: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'controllers.PackageDetailItem' },
)

export type ControllersPackageDetailItem = Static<typeof ControllersPackageDetailItemSchema>

export const ControllersPackageDetailResponseSchema = Type.Object(
  { data: Type.Optional(ControllersPackageDetailItemSchema) },
  { ref: 'controllers.PackageDetailResponse' },
)

export type ControllersPackageDetailResponse = Static<typeof ControllersPackageDetailResponseSchema>

export const ControllersPackageItemSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
    systems_installed: Type.Optional(Type.Integer()),
    systems_updatable: Type.Optional(Type.Integer()),
  },
  { ref: 'controllers.PackageItem' },
)

export type ControllersPackageItem = Static<typeof ControllersPackageItemSchema>

export const ControllersPackageSystemItemSchema = Type.Object(
  {
    available_evra: Type.Optional(Type.String()),
    display_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    installed_evra: Type.Optional(Type.String()),
    updatable: Type.Optional(Type.Boolean()),
  },
  { ref: 'controllers.PackageSystemItem' },
)

export type ControllersPackageSystemItem = Static<typeof ControllersPackageSystemItemSchema>

export const ControllersPackageSystemsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ControllersPackageSystemItemSchema)),
    links: Type.Optional(ControllersLinksSchema),
    meta: Type.Optional(ControllersListMetaSchema),
  },
  { ref: 'controllers.PackageSystemsResponse' },
)

export type ControllersPackageSystemsResponse = Static<
  typeof ControllersPackageSystemsResponseSchema
>

export const ControllersPackageVersionItemSchema = Type.Object(
  { evra: Type.Optional(Type.String()) },
  { ref: 'controllers.PackageVersionItem' },
)

export type ControllersPackageVersionItem = Static<typeof ControllersPackageVersionItemSchema>

export const ControllersPackageVersionsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ControllersPackageVersionItemSchema)),
    links: Type.Optional(ControllersLinksSchema),
    meta: Type.Optional(ControllersListMetaSchema),
  },
  { ref: 'controllers.PackageVersionsResponse' },
)

export type ControllersPackageVersionsResponse = Static<
  typeof ControllersPackageVersionsResponseSchema
>

export const ControllersPackagesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ControllersPackageItemSchema)),
    links: Type.Optional(ControllersLinksSchema),
    meta: Type.Optional(ControllersListMetaSchema),
  },
  { ref: 'controllers.PackagesResponse' },
)

export type ControllersPackagesResponse = Static<typeof ControllersPackagesResponseSchema>

export const ControllersSystemAdvisoriesDBLookupSchema = Type.Object(
  {
    advisory_type: Type.Optional(Type.Integer()),
    cve_count: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    public_date: Type.Optional(Type.String()),
    severity: Type.Optional(Type.Integer()),
    synopsis: Type.Optional(Type.String()),
  },
  { ref: 'controllers.SystemAdvisoriesDBLookup' },
)

export type ControllersSystemAdvisoriesDBLookup = Static<
  typeof ControllersSystemAdvisoriesDBLookupSchema
>

export const ControllersSystemAdvisoryItemAttributesSchema = Type.Object(
  {
    advisory_type: Type.Optional(Type.Integer()),
    cve_count: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
    public_date: Type.Optional(Type.String()),
    severity: Type.Optional(Type.Integer()),
    synopsis: Type.Optional(Type.String()),
  },
  { ref: 'controllers.SystemAdvisoryItemAttributes' },
)

export type ControllersSystemAdvisoryItemAttributes = Static<
  typeof ControllersSystemAdvisoryItemAttributesSchema
>

export const ControllersSystemAdvisoryItemSchema = Type.Object(
  {
    attributes: Type.Optional(ControllersSystemAdvisoryItemAttributesSchema),
    id: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
  },
  { ref: 'controllers.SystemAdvisoryItem' },
)

export type ControllersSystemAdvisoryItem = Static<typeof ControllersSystemAdvisoryItemSchema>

export const ControllersSystemAdvisoriesResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(ControllersSystemAdvisoryItemSchema, { description: 'advisories items' }),
    ),
    links: Type.Optional(ControllersLinksSchema),
    meta: Type.Optional(ControllersListMetaSchema),
  },
  { ref: 'controllers.SystemAdvisoriesResponse' },
)

export type ControllersSystemAdvisoriesResponse = Static<
  typeof ControllersSystemAdvisoriesResponseSchema
>

export const ControllersSystemDetailResponseSchema = Type.Object(
  { data: Type.Optional(ControllersSystemItemSchema) },
  { ref: 'controllers.SystemDetailResponse' },
)

export type ControllersSystemDetailResponse = Static<typeof ControllersSystemDetailResponseSchema>

export const ControllersSystemInlineItemSchema = Type.Object(
  {
    created: Type.Optional(Type.String()),
    culled_timestamp: Type.Optional(Type.String()),
    display_name: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    insights_id: Type.Optional(Type.String()),
    last_evaluation: Type.Optional(Type.String()),
    last_upload: Type.Optional(Type.String()),
    os_major: Type.Optional(Type.String()),
    os_minor: Type.Optional(Type.String()),
    os_name: Type.Optional(Type.String()),
    other_count: Type.Optional(Type.Integer()),
    packages_installed: Type.Optional(Type.Integer()),
    packages_updatable: Type.Optional(Type.Integer()),
    rhba_count: Type.Optional(Type.Integer()),
    rhea_count: Type.Optional(Type.Integer()),
    rhsa_count: Type.Optional(Type.Integer()),
    rhsm: Type.Optional(Type.String()),
    stale: Type.Optional(Type.Boolean()),
    stale_timestamp: Type.Optional(Type.String()),
    stale_warning_timestamp: Type.Optional(Type.String()),
    third_party: Type.Optional(Type.Boolean()),
  },
  { ref: 'controllers.SystemInlineItem' },
)

export type ControllersSystemInlineItem = Static<typeof ControllersSystemInlineItemSchema>

export const ModelsPackageUpdateSchema = Type.Object(
  { advisory: Type.Optional(Type.String()), evra: Type.Optional(Type.String()) },
  { ref: 'models.PackageUpdate' },
)

export type ModelsPackageUpdate = Static<typeof ModelsPackageUpdateSchema>

export const ControllersSystemPackageDataSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    evra: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
    updatable: Type.Optional(Type.Boolean()),
    updates: Type.Optional(Type.Array(ModelsPackageUpdateSchema)),
  },
  { ref: 'controllers.SystemPackageData' },
)

export type ControllersSystemPackageData = Static<typeof ControllersSystemPackageDataSchema>

export const ControllersSystemPackageInlineSchema = Type.Object(
  {
    description: Type.Optional(Type.String()),
    evra: Type.Optional(Type.String()),
    latest_evra: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    summary: Type.Optional(Type.String()),
    updatable: Type.Optional(Type.Boolean()),
  },
  { ref: 'controllers.SystemPackageInline' },
)

export type ControllersSystemPackageInline = Static<typeof ControllersSystemPackageInlineSchema>

export const ControllersSystemPackageResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ControllersSystemPackageDataSchema)),
    links: Type.Optional(ControllersLinksSchema),
    meta: Type.Optional(ControllersListMetaSchema),
  },
  { ref: 'controllers.SystemPackageResponse' },
)

export type ControllersSystemPackageResponse = Static<typeof ControllersSystemPackageResponseSchema>

export const ControllersSystemsAdvisoriesRequestSchema = Type.Object(
  {
    advisories: Type.Optional(Type.Array(Type.String())),
    systems: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'controllers.SystemsAdvisoriesRequest' },
)

export type ControllersSystemsAdvisoriesRequest = Static<
  typeof ControllersSystemsAdvisoriesRequestSchema
>

export const ControllersSystemsAdvisoriesResponseSchema = Type.Object(
  { data: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))) },
  { ref: 'controllers.SystemsAdvisoriesResponse' },
)

export type ControllersSystemsAdvisoriesResponse = Static<
  typeof ControllersSystemsAdvisoriesResponseSchema
>

export const ControllersSystemsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ControllersSystemItemSchema)),
    links: Type.Optional(ControllersLinksSchema),
    meta: Type.Optional(ControllersListMetaSchema),
  },
  { ref: 'controllers.SystemsResponse' },
)

export type ControllersSystemsResponse = Static<typeof ControllersSystemsResponseSchema>

export const RhIdentitySecurityScheme = { in: 'header', name: 'x-rh-identity', type: 'apiKey' }
