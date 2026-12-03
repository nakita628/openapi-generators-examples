import { Schema } from 'effect'

export const ControllersAdvisoryItemAttributesSchema = Schema.Struct({
  advisory_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  applicable_systems: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cve_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  description: Schema.optionalKey(Schema.String),
  public_date: Schema.optionalKey(Schema.String),
  severity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  synopsis: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.AdvisoryItemAttributes' })

export type ControllersAdvisoryItemAttributes = Schema.Schema.Type<
  typeof ControllersAdvisoryItemAttributesSchema
>

export const ControllersAdvisoryItemSchema = Schema.Struct({
  attributes: Schema.optionalKey(ControllersAdvisoryItemAttributesSchema),
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.AdvisoryItem' })

export type ControllersAdvisoryItem = Schema.Schema.Type<typeof ControllersAdvisoryItemSchema>

export const ControllersLinksSchema = Schema.Struct({
  first: Schema.optionalKey(Schema.String),
  last: Schema.optionalKey(Schema.String),
  next: Schema.optionalKey(Schema.String),
  previous: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.Links' })

export type ControllersLinks = Schema.Schema.Type<typeof ControllersLinksSchema>

export const ControllersFilterDataSchema = Schema.Struct({
  op: Schema.optionalKey(Schema.String),
  values: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'controllers.FilterData' })

export type ControllersFilterData = Schema.Schema.Type<typeof ControllersFilterDataSchema>

export const ControllersListMetaSchema = Schema.Struct({
  filter: Schema.optionalKey(Schema.Record(Schema.String, ControllersFilterDataSchema)),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  search: Schema.optionalKey(Schema.String),
  sort: Schema.optionalKey(Schema.Array(Schema.String)),
  subtotals: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))),
  total_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'controllers.ListMeta' })

export type ControllersListMeta = Schema.Schema.Type<typeof ControllersListMetaSchema>

export const ControllersAdvisoriesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersAdvisoryItemSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
}).annotate({ identifier: 'controllers.AdvisoriesResponse' })

export type ControllersAdvisoriesResponse = Schema.Schema.Type<
  typeof ControllersAdvisoriesResponseSchema
>

export const ControllersAdvisoriesSystemsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
}).annotate({ identifier: 'controllers.AdvisoriesSystemsResponse' })

export type ControllersAdvisoriesSystemsResponse = Schema.Schema.Type<
  typeof ControllersAdvisoriesSystemsResponseSchema
>

export const ControllersAdvisoryDetailAttributesSchema = Schema.Struct({
  cves: Schema.optionalKey(Schema.Array(Schema.String)),
  description: Schema.optionalKey(Schema.String),
  fixes: Schema.optionalKey(Schema.String),
  modified_date: Schema.optionalKey(Schema.String),
  packages: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  public_date: Schema.optionalKey(Schema.String),
  references: Schema.optionalKey(Schema.Array(Schema.String)),
  severity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  solution: Schema.optionalKey(Schema.String),
  synopsis: Schema.optionalKey(Schema.String),
  topic: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.AdvisoryDetailAttributes' })

export type ControllersAdvisoryDetailAttributes = Schema.Schema.Type<
  typeof ControllersAdvisoryDetailAttributesSchema
>

export const ControllersAdvisoryDetailItemSchema = Schema.Struct({
  attributes: Schema.optionalKey(ControllersAdvisoryDetailAttributesSchema),
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.AdvisoryDetailItem' })

export type ControllersAdvisoryDetailItem = Schema.Schema.Type<
  typeof ControllersAdvisoryDetailItemSchema
>

export const ControllersAdvisoryDetailResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ControllersAdvisoryDetailItemSchema),
}).annotate({ identifier: 'controllers.AdvisoryDetailResponse' })

export type ControllersAdvisoryDetailResponse = Schema.Schema.Type<
  typeof ControllersAdvisoryDetailResponseSchema
>

export const ControllersAdvisoryInlineItemSchema = Schema.Struct({
  advisory_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  applicable_systems: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cve_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  public_date: Schema.optionalKey(Schema.String),
  severity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  synopsis: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.AdvisoryInlineItem' })

export type ControllersAdvisoryInlineItem = Schema.Schema.Type<
  typeof ControllersAdvisoryInlineItemSchema
>

export const ControllersSystemItemAttributesSchema = Schema.Struct({
  created: Schema.optionalKey(Schema.String),
  culled_timestamp: Schema.optionalKey(Schema.String),
  display_name: Schema.optionalKey(Schema.String),
  insights_id: Schema.optionalKey(Schema.String),
  last_evaluation: Schema.optionalKey(Schema.String),
  last_upload: Schema.optionalKey(Schema.String),
  os_major: Schema.optionalKey(Schema.String),
  os_minor: Schema.optionalKey(Schema.String),
  os_name: Schema.optionalKey(Schema.String),
  other_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  packages_installed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  packages_updatable: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rhba_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rhea_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rhsa_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rhsm: Schema.optionalKey(Schema.String),
  stale: Schema.optionalKey(Schema.Boolean),
  stale_timestamp: Schema.optionalKey(Schema.String),
  stale_warning_timestamp: Schema.optionalKey(Schema.String),
  third_party: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'controllers.SystemItemAttributes' })

export type ControllersSystemItemAttributes = Schema.Schema.Type<
  typeof ControllersSystemItemAttributesSchema
>

export const ControllersSystemItemSchema = Schema.Struct({
  attributes: Schema.optionalKey(ControllersSystemItemAttributesSchema),
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.SystemItem' })

export type ControllersSystemItem = Schema.Schema.Type<typeof ControllersSystemItemSchema>

export const ControllersAdvisorySystemsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersSystemItemSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
}).annotate({ identifier: 'controllers.AdvisorySystemsResponse' })

export type ControllersAdvisorySystemsResponse = Schema.Schema.Type<
  typeof ControllersAdvisorySystemsResponseSchema
>

export const ControllersPackageDetailAttributesSchema = Schema.Struct({
  advisory_id: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.PackageDetailAttributes' })

export type ControllersPackageDetailAttributes = Schema.Schema.Type<
  typeof ControllersPackageDetailAttributesSchema
>

export const ControllersPackageDetailItemSchema = Schema.Struct({
  attributes: Schema.optionalKey(ControllersPackageDetailAttributesSchema),
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.PackageDetailItem' })

export type ControllersPackageDetailItem = Schema.Schema.Type<
  typeof ControllersPackageDetailItemSchema
>

export const ControllersPackageDetailResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ControllersPackageDetailItemSchema),
}).annotate({ identifier: 'controllers.PackageDetailResponse' })

export type ControllersPackageDetailResponse = Schema.Schema.Type<
  typeof ControllersPackageDetailResponseSchema
>

export const ControllersPackageItemSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  systems_installed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  systems_updatable: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'controllers.PackageItem' })

export type ControllersPackageItem = Schema.Schema.Type<typeof ControllersPackageItemSchema>

export const ControllersPackageSystemItemSchema = Schema.Struct({
  available_evra: Schema.optionalKey(Schema.String),
  display_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  installed_evra: Schema.optionalKey(Schema.String),
  updatable: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'controllers.PackageSystemItem' })

export type ControllersPackageSystemItem = Schema.Schema.Type<
  typeof ControllersPackageSystemItemSchema
>

export const ControllersPackageSystemsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersPackageSystemItemSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
}).annotate({ identifier: 'controllers.PackageSystemsResponse' })

export type ControllersPackageSystemsResponse = Schema.Schema.Type<
  typeof ControllersPackageSystemsResponseSchema
>

export const ControllersPackageVersionItemSchema = Schema.Struct({
  evra: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.PackageVersionItem' })

export type ControllersPackageVersionItem = Schema.Schema.Type<
  typeof ControllersPackageVersionItemSchema
>

export const ControllersPackageVersionsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersPackageVersionItemSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
}).annotate({ identifier: 'controllers.PackageVersionsResponse' })

export type ControllersPackageVersionsResponse = Schema.Schema.Type<
  typeof ControllersPackageVersionsResponseSchema
>

export const ControllersPackagesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersPackageItemSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
}).annotate({ identifier: 'controllers.PackagesResponse' })

export type ControllersPackagesResponse = Schema.Schema.Type<
  typeof ControllersPackagesResponseSchema
>

export const ControllersSystemAdvisoriesDBLookupSchema = Schema.Struct({
  advisory_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cve_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  public_date: Schema.optionalKey(Schema.String),
  severity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  synopsis: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.SystemAdvisoriesDBLookup' })

export type ControllersSystemAdvisoriesDBLookup = Schema.Schema.Type<
  typeof ControllersSystemAdvisoriesDBLookupSchema
>

export const ControllersSystemAdvisoryItemAttributesSchema = Schema.Struct({
  advisory_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cve_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  description: Schema.optionalKey(Schema.String),
  public_date: Schema.optionalKey(Schema.String),
  severity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  synopsis: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.SystemAdvisoryItemAttributes' })

export type ControllersSystemAdvisoryItemAttributes = Schema.Schema.Type<
  typeof ControllersSystemAdvisoryItemAttributesSchema
>

export const ControllersSystemAdvisoryItemSchema = Schema.Struct({
  attributes: Schema.optionalKey(ControllersSystemAdvisoryItemAttributesSchema),
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'controllers.SystemAdvisoryItem' })

export type ControllersSystemAdvisoryItem = Schema.Schema.Type<
  typeof ControllersSystemAdvisoryItemSchema
>

export const ControllersSystemAdvisoriesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(ControllersSystemAdvisoryItemSchema).annotate({ description: 'advisories items' }),
  ),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
}).annotate({ identifier: 'controllers.SystemAdvisoriesResponse' })

export type ControllersSystemAdvisoriesResponse = Schema.Schema.Type<
  typeof ControllersSystemAdvisoriesResponseSchema
>

export const ControllersSystemDetailResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ControllersSystemItemSchema),
}).annotate({ identifier: 'controllers.SystemDetailResponse' })

export type ControllersSystemDetailResponse = Schema.Schema.Type<
  typeof ControllersSystemDetailResponseSchema
>

export const ControllersSystemInlineItemSchema = Schema.Struct({
  created: Schema.optionalKey(Schema.String),
  culled_timestamp: Schema.optionalKey(Schema.String),
  display_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  insights_id: Schema.optionalKey(Schema.String),
  last_evaluation: Schema.optionalKey(Schema.String),
  last_upload: Schema.optionalKey(Schema.String),
  os_major: Schema.optionalKey(Schema.String),
  os_minor: Schema.optionalKey(Schema.String),
  os_name: Schema.optionalKey(Schema.String),
  other_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  packages_installed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  packages_updatable: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rhba_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rhea_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rhsa_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rhsm: Schema.optionalKey(Schema.String),
  stale: Schema.optionalKey(Schema.Boolean),
  stale_timestamp: Schema.optionalKey(Schema.String),
  stale_warning_timestamp: Schema.optionalKey(Schema.String),
  third_party: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'controllers.SystemInlineItem' })

export type ControllersSystemInlineItem = Schema.Schema.Type<
  typeof ControllersSystemInlineItemSchema
>

export const ModelsPackageUpdateSchema = Schema.Struct({
  advisory: Schema.optionalKey(Schema.String),
  evra: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'models.PackageUpdate' })

export type ModelsPackageUpdate = Schema.Schema.Type<typeof ModelsPackageUpdateSchema>

export const ControllersSystemPackageDataSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  evra: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  updatable: Schema.optionalKey(Schema.Boolean),
  updates: Schema.optionalKey(Schema.Array(ModelsPackageUpdateSchema)),
}).annotate({ identifier: 'controllers.SystemPackageData' })

export type ControllersSystemPackageData = Schema.Schema.Type<
  typeof ControllersSystemPackageDataSchema
>

export const ControllersSystemPackageInlineSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  evra: Schema.optionalKey(Schema.String),
  latest_evra: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  updatable: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'controllers.SystemPackageInline' })

export type ControllersSystemPackageInline = Schema.Schema.Type<
  typeof ControllersSystemPackageInlineSchema
>

export const ControllersSystemPackageResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersSystemPackageDataSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
}).annotate({ identifier: 'controllers.SystemPackageResponse' })

export type ControllersSystemPackageResponse = Schema.Schema.Type<
  typeof ControllersSystemPackageResponseSchema
>

export const ControllersSystemsAdvisoriesRequestSchema = Schema.Struct({
  advisories: Schema.optionalKey(Schema.Array(Schema.String)),
  systems: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'controllers.SystemsAdvisoriesRequest' })

export type ControllersSystemsAdvisoriesRequest = Schema.Schema.Type<
  typeof ControllersSystemsAdvisoriesRequestSchema
>

export const ControllersSystemsAdvisoriesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
}).annotate({ identifier: 'controllers.SystemsAdvisoriesResponse' })

export type ControllersSystemsAdvisoriesResponse = Schema.Schema.Type<
  typeof ControllersSystemsAdvisoriesResponseSchema
>

export const ControllersSystemsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersSystemItemSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
}).annotate({ identifier: 'controllers.SystemsResponse' })

export type ControllersSystemsResponse = Schema.Schema.Type<typeof ControllersSystemsResponseSchema>

export const RhIdentitySecurityScheme = { in: 'header', name: 'x-rh-identity', type: 'apiKey' }
