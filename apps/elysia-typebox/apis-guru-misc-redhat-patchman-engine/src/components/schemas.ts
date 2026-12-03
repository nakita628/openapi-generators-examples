import { t } from 'elysia'

export const ControllersAdvisoryItemAttributesSchema = t.Object({
  advisory_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  applicable_systems: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  cve_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  public_date: t.Optional(t.String()),
  severity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  synopsis: t.Optional(t.String()),
})

export const ControllersAdvisoryItemSchema = t.Object({
  attributes: t.Optional(ControllersAdvisoryItemAttributesSchema),
  id: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const ControllersLinksSchema = t.Object({
  first: t.Optional(t.String()),
  last: t.Optional(t.String()),
  next: t.Optional(t.String()),
  previous: t.Optional(t.String()),
})

export const ControllersFilterDataSchema = t.Object({
  op: t.Optional(t.String()),
  values: t.Optional(t.Array(t.String())),
})

export const ControllersListMetaSchema = t.Object({
  filter: t.Optional(t.Record(t.String(), ControllersFilterDataSchema)),
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  offset: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  search: t.Optional(t.String()),
  sort: t.Optional(t.Array(t.String())),
  subtotals: t.Optional(t.Record(t.String(), t.Integer({ maximum: 9007199254740991 }))),
  total_items: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ControllersAdvisoriesResponseSchema = t.Object({
  data: t.Optional(t.Array(ControllersAdvisoryItemSchema)),
  links: t.Optional(ControllersLinksSchema),
  meta: t.Optional(ControllersListMetaSchema),
})

export const ControllersAdvisoriesSystemsResponseSchema = t.Object({
  data: t.Optional(t.Record(t.String(), t.Array(t.String()))),
})

export const ControllersAdvisoryDetailAttributesSchema = t.Object({
  cves: t.Optional(t.Array(t.String())),
  description: t.Optional(t.String()),
  fixes: t.Optional(t.String()),
  modified_date: t.Optional(t.String()),
  packages: t.Optional(t.Record(t.String(), t.String())),
  public_date: t.Optional(t.String()),
  references: t.Optional(t.Array(t.String())),
  severity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  solution: t.Optional(t.String()),
  synopsis: t.Optional(t.String()),
  topic: t.Optional(t.String()),
})

export const ControllersAdvisoryDetailItemSchema = t.Object({
  attributes: t.Optional(ControllersAdvisoryDetailAttributesSchema),
  id: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const ControllersAdvisoryDetailResponseSchema = t.Object({
  data: t.Optional(ControllersAdvisoryDetailItemSchema),
})

export const ControllersAdvisoryInlineItemSchema = t.Object({
  advisory_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  applicable_systems: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  cve_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  public_date: t.Optional(t.String()),
  severity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  synopsis: t.Optional(t.String()),
})

export const ControllersSystemItemAttributesSchema = t.Object({
  created: t.Optional(t.String()),
  culled_timestamp: t.Optional(t.String()),
  display_name: t.Optional(t.String()),
  insights_id: t.Optional(t.String()),
  last_evaluation: t.Optional(t.String()),
  last_upload: t.Optional(t.String()),
  os_major: t.Optional(t.String()),
  os_minor: t.Optional(t.String()),
  os_name: t.Optional(t.String()),
  other_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  packages_installed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  packages_updatable: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rhba_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rhea_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rhsa_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rhsm: t.Optional(t.String()),
  stale: t.Optional(t.Boolean()),
  stale_timestamp: t.Optional(t.String()),
  stale_warning_timestamp: t.Optional(t.String()),
  third_party: t.Optional(t.Boolean()),
})

export const ControllersSystemItemSchema = t.Object({
  attributes: t.Optional(ControllersSystemItemAttributesSchema),
  id: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const ControllersAdvisorySystemsResponseSchema = t.Object({
  data: t.Optional(t.Array(ControllersSystemItemSchema)),
  links: t.Optional(ControllersLinksSchema),
  meta: t.Optional(ControllersListMetaSchema),
})

export const ControllersPackageDetailAttributesSchema = t.Object({
  advisory_id: t.Optional(t.String()),
  description: t.Optional(t.String()),
  name: t.Optional(t.String()),
  summary: t.Optional(t.String()),
  version: t.Optional(t.String()),
})

export const ControllersPackageDetailItemSchema = t.Object({
  attributes: t.Optional(ControllersPackageDetailAttributesSchema),
  id: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const ControllersPackageDetailResponseSchema = t.Object({
  data: t.Optional(ControllersPackageDetailItemSchema),
})

export const ControllersPackageItemSchema = t.Object({
  name: t.Optional(t.String()),
  summary: t.Optional(t.String()),
  systems_installed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  systems_updatable: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const ControllersPackageSystemItemSchema = t.Object({
  available_evra: t.Optional(t.String()),
  display_name: t.Optional(t.String()),
  id: t.Optional(t.String()),
  installed_evra: t.Optional(t.String()),
  updatable: t.Optional(t.Boolean()),
})

export const ControllersPackageSystemsResponseSchema = t.Object({
  data: t.Optional(t.Array(ControllersPackageSystemItemSchema)),
  links: t.Optional(ControllersLinksSchema),
  meta: t.Optional(ControllersListMetaSchema),
})

export const ControllersPackageVersionItemSchema = t.Object({ evra: t.Optional(t.String()) })

export const ControllersPackageVersionsResponseSchema = t.Object({
  data: t.Optional(t.Array(ControllersPackageVersionItemSchema)),
  links: t.Optional(ControllersLinksSchema),
  meta: t.Optional(ControllersListMetaSchema),
})

export const ControllersPackagesResponseSchema = t.Object({
  data: t.Optional(t.Array(ControllersPackageItemSchema)),
  links: t.Optional(ControllersLinksSchema),
  meta: t.Optional(ControllersListMetaSchema),
})

export const ControllersSystemAdvisoriesDBLookupSchema = t.Object({
  advisory_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  cve_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  id: t.Optional(t.String()),
  public_date: t.Optional(t.String()),
  severity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  synopsis: t.Optional(t.String()),
})

export const ControllersSystemAdvisoryItemAttributesSchema = t.Object({
  advisory_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  cve_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  description: t.Optional(t.String()),
  public_date: t.Optional(t.String()),
  severity: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  synopsis: t.Optional(t.String()),
})

export const ControllersSystemAdvisoryItemSchema = t.Object({
  attributes: t.Optional(ControllersSystemAdvisoryItemAttributesSchema),
  id: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const ControllersSystemAdvisoriesResponseSchema = t.Object({
  data: t.Optional(
    t.Array(ControllersSystemAdvisoryItemSchema, { description: 'advisories items' }),
  ),
  links: t.Optional(ControllersLinksSchema),
  meta: t.Optional(ControllersListMetaSchema),
})

export const ControllersSystemDetailResponseSchema = t.Object({
  data: t.Optional(ControllersSystemItemSchema),
})

export const ControllersSystemInlineItemSchema = t.Object({
  created: t.Optional(t.String()),
  culled_timestamp: t.Optional(t.String()),
  display_name: t.Optional(t.String()),
  id: t.Optional(t.String()),
  insights_id: t.Optional(t.String()),
  last_evaluation: t.Optional(t.String()),
  last_upload: t.Optional(t.String()),
  os_major: t.Optional(t.String()),
  os_minor: t.Optional(t.String()),
  os_name: t.Optional(t.String()),
  other_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  packages_installed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  packages_updatable: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rhba_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rhea_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rhsa_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rhsm: t.Optional(t.String()),
  stale: t.Optional(t.Boolean()),
  stale_timestamp: t.Optional(t.String()),
  stale_warning_timestamp: t.Optional(t.String()),
  third_party: t.Optional(t.Boolean()),
})

export const ModelsPackageUpdateSchema = t.Object({
  advisory: t.Optional(t.String()),
  evra: t.Optional(t.String()),
})

export const ControllersSystemPackageDataSchema = t.Object({
  description: t.Optional(t.String()),
  evra: t.Optional(t.String()),
  name: t.Optional(t.String()),
  summary: t.Optional(t.String()),
  updatable: t.Optional(t.Boolean()),
  updates: t.Optional(t.Array(ModelsPackageUpdateSchema)),
})

export const ControllersSystemPackageInlineSchema = t.Object({
  description: t.Optional(t.String()),
  evra: t.Optional(t.String()),
  latest_evra: t.Optional(t.String()),
  name: t.Optional(t.String()),
  summary: t.Optional(t.String()),
  updatable: t.Optional(t.Boolean()),
})

export const ControllersSystemPackageResponseSchema = t.Object({
  data: t.Optional(t.Array(ControllersSystemPackageDataSchema)),
  links: t.Optional(ControllersLinksSchema),
  meta: t.Optional(ControllersListMetaSchema),
})

export const ControllersSystemsAdvisoriesRequestSchema = t.Object({
  advisories: t.Optional(t.Array(t.String())),
  systems: t.Optional(t.Array(t.String())),
})

export const ControllersSystemsAdvisoriesResponseSchema = t.Object({
  data: t.Optional(t.Record(t.String(), t.Array(t.String()))),
})

export const ControllersSystemsResponseSchema = t.Object({
  data: t.Optional(t.Array(ControllersSystemItemSchema)),
  links: t.Optional(ControllersLinksSchema),
  meta: t.Optional(ControllersListMetaSchema),
})
