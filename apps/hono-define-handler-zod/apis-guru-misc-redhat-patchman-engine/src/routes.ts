import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ControllersAdvisoryItemAttributesSchema = z.object({
  advisory_type: z.int().exactOptional(),
  applicable_systems: z.int().exactOptional(),
  cve_count: z.int().exactOptional(),
  description: z.string().exactOptional(),
  public_date: z.string().exactOptional(),
  severity: z.int().exactOptional(),
  synopsis: z.string().exactOptional(),
})

export type ControllersAdvisoryItemAttributes = z.infer<
  typeof ControllersAdvisoryItemAttributesSchema
>

export const ControllersAdvisoryItemSchema = z.object({
  attributes: ControllersAdvisoryItemAttributesSchema.exactOptional(),
  id: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ControllersAdvisoryItem = z.infer<typeof ControllersAdvisoryItemSchema>

export const ControllersLinksSchema = z.object({
  first: z.string().exactOptional(),
  last: z.string().exactOptional(),
  next: z.string().exactOptional(),
  previous: z.string().exactOptional(),
})

export type ControllersLinks = z.infer<typeof ControllersLinksSchema>

export const ControllersFilterDataSchema = z.object({
  op: z.string().exactOptional(),
  values: z.array(z.string()).exactOptional(),
})

export type ControllersFilterData = z.infer<typeof ControllersFilterDataSchema>

export const ControllersListMetaSchema = z.object({
  filter: z.record(z.string(), ControllersFilterDataSchema).exactOptional(),
  limit: z.int().exactOptional(),
  offset: z.int().exactOptional(),
  search: z.string().exactOptional(),
  sort: z.array(z.string()).exactOptional(),
  subtotals: z.record(z.string(), z.int()).exactOptional(),
  total_items: z.int().exactOptional(),
})

export type ControllersListMeta = z.infer<typeof ControllersListMetaSchema>

export const ControllersAdvisoriesResponseSchema = z.object({
  data: z.array(ControllersAdvisoryItemSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersAdvisoriesResponse = z.infer<typeof ControllersAdvisoriesResponseSchema>

export const ControllersAdvisoriesSystemsResponseSchema = z.object({
  data: z.record(z.string(), z.array(z.string())).exactOptional(),
})

export type ControllersAdvisoriesSystemsResponse = z.infer<
  typeof ControllersAdvisoriesSystemsResponseSchema
>

export const ControllersAdvisoryDetailAttributesSchema = z.object({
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

export type ControllersAdvisoryDetailAttributes = z.infer<
  typeof ControllersAdvisoryDetailAttributesSchema
>

export const ControllersAdvisoryDetailItemSchema = z.object({
  attributes: ControllersAdvisoryDetailAttributesSchema.exactOptional(),
  id: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ControllersAdvisoryDetailItem = z.infer<typeof ControllersAdvisoryDetailItemSchema>

export const ControllersAdvisoryDetailResponseSchema = z.object({
  data: ControllersAdvisoryDetailItemSchema.exactOptional(),
})

export type ControllersAdvisoryDetailResponse = z.infer<
  typeof ControllersAdvisoryDetailResponseSchema
>

export const ControllersAdvisoryInlineItemSchema = z.object({
  advisory_type: z.int().exactOptional(),
  applicable_systems: z.int().exactOptional(),
  cve_count: z.int().exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  public_date: z.string().exactOptional(),
  severity: z.int().exactOptional(),
  synopsis: z.string().exactOptional(),
})

export type ControllersAdvisoryInlineItem = z.infer<typeof ControllersAdvisoryInlineItemSchema>

export const ControllersSystemItemAttributesSchema = z.object({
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

export type ControllersSystemItemAttributes = z.infer<typeof ControllersSystemItemAttributesSchema>

export const ControllersSystemItemSchema = z.object({
  attributes: ControllersSystemItemAttributesSchema.exactOptional(),
  id: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ControllersSystemItem = z.infer<typeof ControllersSystemItemSchema>

export const ControllersAdvisorySystemsResponseSchema = z.object({
  data: z.array(ControllersSystemItemSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersAdvisorySystemsResponse = z.infer<
  typeof ControllersAdvisorySystemsResponseSchema
>

export const ControllersPackageDetailAttributesSchema = z.object({
  advisory_id: z.string().exactOptional(),
  description: z.string().exactOptional(),
  name: z.string().exactOptional(),
  summary: z.string().exactOptional(),
  version: z.string().exactOptional(),
})

export type ControllersPackageDetailAttributes = z.infer<
  typeof ControllersPackageDetailAttributesSchema
>

export const ControllersPackageDetailItemSchema = z.object({
  attributes: ControllersPackageDetailAttributesSchema.exactOptional(),
  id: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ControllersPackageDetailItem = z.infer<typeof ControllersPackageDetailItemSchema>

export const ControllersPackageDetailResponseSchema = z.object({
  data: ControllersPackageDetailItemSchema.exactOptional(),
})

export type ControllersPackageDetailResponse = z.infer<
  typeof ControllersPackageDetailResponseSchema
>

export const ControllersPackageItemSchema = z.object({
  name: z.string().exactOptional(),
  summary: z.string().exactOptional(),
  systems_installed: z.int().exactOptional(),
  systems_updatable: z.int().exactOptional(),
})

export type ControllersPackageItem = z.infer<typeof ControllersPackageItemSchema>

export const ControllersPackageSystemItemSchema = z.object({
  available_evra: z.string().exactOptional(),
  display_name: z.string().exactOptional(),
  id: z.string().exactOptional(),
  installed_evra: z.string().exactOptional(),
  updatable: z.boolean().exactOptional(),
})

export type ControllersPackageSystemItem = z.infer<typeof ControllersPackageSystemItemSchema>

export const ControllersPackageSystemsResponseSchema = z.object({
  data: z.array(ControllersPackageSystemItemSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersPackageSystemsResponse = z.infer<
  typeof ControllersPackageSystemsResponseSchema
>

export const ControllersPackageVersionItemSchema = z.object({ evra: z.string().exactOptional() })

export type ControllersPackageVersionItem = z.infer<typeof ControllersPackageVersionItemSchema>

export const ControllersPackageVersionsResponseSchema = z.object({
  data: z.array(ControllersPackageVersionItemSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersPackageVersionsResponse = z.infer<
  typeof ControllersPackageVersionsResponseSchema
>

export const ControllersPackagesResponseSchema = z.object({
  data: z.array(ControllersPackageItemSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersPackagesResponse = z.infer<typeof ControllersPackagesResponseSchema>

export const ControllersSystemAdvisoriesDBLookupSchema = z.object({
  advisory_type: z.int().exactOptional(),
  cve_count: z.int().exactOptional(),
  description: z.string().exactOptional(),
  id: z.string().exactOptional(),
  public_date: z.string().exactOptional(),
  severity: z.int().exactOptional(),
  synopsis: z.string().exactOptional(),
})

export type ControllersSystemAdvisoriesDBLookup = z.infer<
  typeof ControllersSystemAdvisoriesDBLookupSchema
>

export const ControllersSystemAdvisoryItemAttributesSchema = z.object({
  advisory_type: z.int().exactOptional(),
  cve_count: z.int().exactOptional(),
  description: z.string().exactOptional(),
  public_date: z.string().exactOptional(),
  severity: z.int().exactOptional(),
  synopsis: z.string().exactOptional(),
})

export type ControllersSystemAdvisoryItemAttributes = z.infer<
  typeof ControllersSystemAdvisoryItemAttributesSchema
>

export const ControllersSystemAdvisoryItemSchema = z.object({
  attributes: ControllersSystemAdvisoryItemAttributesSchema.exactOptional(),
  id: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type ControllersSystemAdvisoryItem = z.infer<typeof ControllersSystemAdvisoryItemSchema>

export const ControllersSystemAdvisoriesResponseSchema = z.object({
  data: z
    .array(ControllersSystemAdvisoryItemSchema)
    .meta({ description: 'advisories items' })
    .exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersSystemAdvisoriesResponse = z.infer<
  typeof ControllersSystemAdvisoriesResponseSchema
>

export const ControllersSystemDetailResponseSchema = z.object({
  data: ControllersSystemItemSchema.exactOptional(),
})

export type ControllersSystemDetailResponse = z.infer<typeof ControllersSystemDetailResponseSchema>

export const ControllersSystemInlineItemSchema = z.object({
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

export type ControllersSystemInlineItem = z.infer<typeof ControllersSystemInlineItemSchema>

export const ModelsPackageUpdateSchema = z.object({
  advisory: z.string().exactOptional(),
  evra: z.string().exactOptional(),
})

export type ModelsPackageUpdate = z.infer<typeof ModelsPackageUpdateSchema>

export const ControllersSystemPackageDataSchema = z.object({
  description: z.string().exactOptional(),
  evra: z.string().exactOptional(),
  name: z.string().exactOptional(),
  summary: z.string().exactOptional(),
  updatable: z.boolean().exactOptional(),
  updates: z.array(ModelsPackageUpdateSchema).exactOptional(),
})

export type ControllersSystemPackageData = z.infer<typeof ControllersSystemPackageDataSchema>

export const ControllersSystemPackageInlineSchema = z.object({
  description: z.string().exactOptional(),
  evra: z.string().exactOptional(),
  latest_evra: z.string().exactOptional(),
  name: z.string().exactOptional(),
  summary: z.string().exactOptional(),
  updatable: z.boolean().exactOptional(),
})

export type ControllersSystemPackageInline = z.infer<typeof ControllersSystemPackageInlineSchema>

export const ControllersSystemPackageResponseSchema = z.object({
  data: z.array(ControllersSystemPackageDataSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersSystemPackageResponse = z.infer<
  typeof ControllersSystemPackageResponseSchema
>

export const ControllersSystemsAdvisoriesRequestSchema = z.object({
  advisories: z.array(z.string()).exactOptional(),
  systems: z.array(z.string()).exactOptional(),
})

export type ControllersSystemsAdvisoriesRequest = z.infer<
  typeof ControllersSystemsAdvisoriesRequestSchema
>

export const ControllersSystemsAdvisoriesResponseSchema = z.object({
  data: z.record(z.string(), z.array(z.string())).exactOptional(),
})

export type ControllersSystemsAdvisoriesResponse = z.infer<
  typeof ControllersSystemsAdvisoriesResponseSchema
>

export const ControllersSystemsResponseSchema = z.object({
  data: z.array(ControllersSystemItemSchema).exactOptional(),
  links: ControllersLinksSchema.exactOptional(),
  meta: ControllersListMetaSchema.exactOptional(),
})

export type ControllersSystemsResponse = z.infer<typeof ControllersSystemsResponseSchema>

export const RhIdentitySecurityScheme = { in: 'header', name: 'x-rh-identity', type: 'apiKey' }

export const getApiPatchV1AdvisoriesHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .enum(['id', 'name', 'advisory_type', 'synopsis', 'public_date', 'applicable_systems'])
      .exactOptional(),
    search: z.string().exactOptional(),
    'filter[id]': z.string().exactOptional(),
    'filter[description]': z.string().exactOptional(),
    'filter[public_date]': z.string().exactOptional(),
    'filter[synopsis]': z.string().exactOptional(),
    'filter[advisory_type]': z.string().exactOptional(),
    'filter[severity]': z.string().exactOptional(),
    'filter[applicable_systems]': z.string().exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[system_profile][sap_system]': z.string().exactOptional(),
    'filter[system_profile][sap_sids][in]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ControllersAdvisoriesResponseSchema,
})

export const getApiPatchV1AdvisoriesAdvisoryIdHandler = defineHandler({
  param: z.object({ advisory_id: z.string() }),
  response: ControllersAdvisoryDetailResponseSchema,
})

export const getApiPatchV1AdvisoriesAdvisoryIdSystemsHandler = defineHandler({
  param: z.object({ advisory_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .enum([
        'id',
        'display_name',
        'last_evaluation',
        'last_upload',
        'rhsa_count',
        'rhba_count',
        'rhea_count',
        'other_count',
        'stale',
      ])
      .exactOptional(),
    search: z.string().exactOptional(),
    'filter[id]': z.string().exactOptional(),
    'filter[insights_id]': z.string().exactOptional(),
    'filter[display_name]': z.string().exactOptional(),
    'filter[last_evaluation]': z.string().exactOptional(),
    'filter[last_upload]': z.string().exactOptional(),
    'filter[rhsa_count]': z.string().exactOptional(),
    'filter[rhba_count]': z.string().exactOptional(),
    'filter[rhea_count]': z.string().exactOptional(),
    'filter[other_count]': z.string().exactOptional(),
    'filter[stale]': z.string().exactOptional(),
    'filter[stale_timestamp]': z.string().exactOptional(),
    'filter[stale_warning_timestamp]': z.string().exactOptional(),
    'filter[culled_timestamp]': z.string().exactOptional(),
    'filter[created]': z.string().exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[system_profile][sap_system]': z.string().exactOptional(),
    'filter[system_profile][sap_sids][in]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ControllersAdvisorySystemsResponseSchema,
})

export const getApiPatchV1ExportAdvisoriesHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    'filter[id]': z.string().exactOptional(),
    'filter[description]': z.string().exactOptional(),
    'filter[public_date]': z.string().exactOptional(),
    'filter[synopsis]': z.string().exactOptional(),
    'filter[advisory_type]': z.string().exactOptional(),
    'filter[severity]': z.string().exactOptional(),
    'filter[applicable_systems]': z.string().exactOptional(),
  }),
  response: z.array(ControllersAdvisoryInlineItemSchema),
})

export const getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsHandler = defineHandler({
  param: z.object({ advisory_id: z.string() }),
  query: z.object({
    search: z.string().exactOptional(),
    'filter[id]': z.string().exactOptional(),
    'filter[display_name]': z.string().exactOptional(),
    'filter[last_evaluation]': z.string().exactOptional(),
    'filter[last_upload]': z.string().exactOptional(),
    'filter[rhsa_count]': z.string().exactOptional(),
    'filter[rhba_count]': z.string().exactOptional(),
    'filter[rhea_count]': z.string().exactOptional(),
    'filter[other_count]': z.string().exactOptional(),
    'filter[stale]': z.string().exactOptional(),
    'filter[packages_installed]': z.string().exactOptional(),
    'filter[packages_updatable]': z.string().exactOptional(),
    'filter[system_profile][sap_system]': z.string().exactOptional(),
    'filter[system_profile][sap_sids][in]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(ControllersSystemInlineItemSchema),
})

export const getApiPatchV1ExportPackagesHandler = defineHandler({
  query: z.object({
    sort: z.enum(['id', 'name', 'systems_installed', 'systems_updatable']).exactOptional(),
    search: z.string().exactOptional(),
    'filter[name]': z.string().exactOptional(),
    'filter[systems_installed]': z.string().exactOptional(),
    'filter[systems_updatable]': z.string().exactOptional(),
    'filter[summary]': z.string().exactOptional(),
  }),
  response: z.array(ControllersPackageItemSchema),
})

export const getApiPatchV1ExportPackagesPackageNameSystemsHandler = defineHandler({
  param: z.object({ package_name: z.string() }),
  query: z.object({
    'filter[system_profile][sap_system]': z.string().exactOptional(),
    'filter[system_profile][sap_sids][in]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(ControllersPackageSystemItemSchema),
})

export const getApiPatchV1ExportSystemsHandler = defineHandler({
  query: z.object({
    search: z.string().exactOptional(),
    'filter[id]': z.string().exactOptional(),
    'filter[display_name]': z.string().exactOptional(),
    'filter[last_evaluation]': z.string().exactOptional(),
    'filter[last_upload]': z.string().exactOptional(),
    'filter[rhsa_count]': z.string().exactOptional(),
    'filter[rhba_count]': z.string().exactOptional(),
    'filter[rhea_count]': z.string().exactOptional(),
    'filter[other_count]': z.string().exactOptional(),
    'filter[stale]': z.string().exactOptional(),
    'filter[packages_installed]': z.string().exactOptional(),
    'filter[packages_updatable]': z.string().exactOptional(),
    'filter[system_profile][sap_system]': z.string().exactOptional(),
    'filter[system_profile][sap_sids][in]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: z.array(ControllersSystemInlineItemSchema),
})

export const getApiPatchV1ExportSystemsInventoryIdAdvisoriesHandler = defineHandler({
  param: z.object({ inventory_id: z.string() }),
  query: z.object({
    search: z.string().exactOptional(),
    'filter[id]': z.string().exactOptional(),
    'filter[description]': z.string().exactOptional(),
    'filter[public_date]': z.string().exactOptional(),
    'filter[synopsis]': z.string().exactOptional(),
    'filter[advisory_type]': z.string().exactOptional(),
    'filter[severity]': z.string().exactOptional(),
  }),
  response: z.array(ControllersSystemAdvisoriesDBLookupSchema),
})

export const getApiPatchV1ExportSystemsInventoryIdPackagesHandler = defineHandler({
  param: z.object({ inventory_id: z.string() }),
  query: z.object({
    search: z.string().exactOptional(),
    'filter[name]': z.string().exactOptional(),
    'filter[description]': z.string().exactOptional(),
    'filter[evra]': z.string().exactOptional(),
    'filter[summary]': z.string().exactOptional(),
    'filter[updatable]': z.stringbool().exactOptional(),
  }),
  response: z.array(ControllersSystemPackageInlineSchema),
})

export const getApiPatchV1PackagesIndexHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.enum(['id', 'name', 'systems_installed', 'systems_updatable']).exactOptional(),
    search: z.string().exactOptional(),
    'filter[name]': z.string().exactOptional(),
    'filter[systems_installed]': z.string().exactOptional(),
    'filter[systems_updatable]': z.string().exactOptional(),
    'filter[summary]': z.string().exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[system_profile][sap_system]': z.string().exactOptional(),
    'filter[system_profile][sap_sids][in]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ControllersPackagesResponseSchema,
})

export const getApiPatchV1PackagesPackageNameHandler = defineHandler({
  param: z.object({ package_name: z.string() }),
  response: ControllersPackageDetailResponseSchema,
})

export const getApiPatchV1PackagesPackageNameSystemsHandler = defineHandler({
  param: z.object({ package_name: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[system_profile][sap_system]': z.string().exactOptional(),
    'filter[system_profile][sap_sids][in]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ControllersPackageSystemsResponseSchema,
})

export const getApiPatchV1PackagesPackageNameVersionsHandler = defineHandler({
  param: z.object({ package_name: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: ControllersPackageVersionsResponseSchema,
})

export const getApiPatchV1SystemsHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z
      .enum([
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
      ])
      .exactOptional(),
    search: z.string().exactOptional(),
    'filter[insights_id]': z.string().exactOptional(),
    'filter[id]': z.string().exactOptional(),
    'filter[display_name]': z.string().exactOptional(),
    'filter[last_evaluation]': z.string().exactOptional(),
    'filter[last_upload]': z.string().exactOptional(),
    'filter[rhsa_count]': z.string().exactOptional(),
    'filter[rhba_count]': z.string().exactOptional(),
    'filter[rhea_count]': z.string().exactOptional(),
    'filter[other_count]': z.string().exactOptional(),
    'filter[stale]': z.string().exactOptional(),
    'filter[packages_installed]': z.string().exactOptional(),
    'filter[packages_updatable]': z.string().exactOptional(),
    'filter[stale_timestamp]': z.string().exactOptional(),
    'filter[stale_warning_timestamp]': z.string().exactOptional(),
    'filter[culled_timestamp]': z.string().exactOptional(),
    'filter[created]': z.string().exactOptional(),
    tags: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    'filter[system_profile][sap_system]': z.string().exactOptional(),
    'filter[system_profile][sap_sids][in]': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: ControllersSystemsResponseSchema,
})

export const getApiPatchV1SystemsInventoryIdHandler = defineHandler({
  param: z.object({ inventory_id: z.string() }),
  response: ControllersSystemDetailResponseSchema,
})

export const deleteApiPatchV1SystemsInventoryIdHandler = defineHandler({
  param: z.object({ inventory_id: z.string() }),
})

export const getApiPatchV1SystemsInventoryIdAdvisoriesHandler = defineHandler({
  param: z.object({ inventory_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    sort: z.enum(['id', 'name', 'type', 'synopsis', 'public_date']).exactOptional(),
    search: z.string().exactOptional(),
    'filter[id]': z.string().exactOptional(),
    'filter[description]': z.string().exactOptional(),
    'filter[public_date]': z.string().exactOptional(),
    'filter[synopsis]': z.string().exactOptional(),
    'filter[advisory_type]': z.string().exactOptional(),
    'filter[severity]': z.string().exactOptional(),
  }),
  response: ControllersSystemAdvisoriesResponseSchema,
})

export const getApiPatchV1SystemsInventoryIdPackagesHandler = defineHandler({
  param: z.object({ inventory_id: z.string() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    search: z.string().exactOptional(),
    'filter[name]': z.string().exactOptional(),
    'filter[description]': z.string().exactOptional(),
    'filter[evra]': z.string().exactOptional(),
    'filter[summary]': z.string().exactOptional(),
    'filter[updatable]': z.stringbool().exactOptional(),
  }),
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
