import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ControllersAdvisoryItemAttributesSchema = Schema.Struct({
  advisory_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  applicable_systems: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  cve_count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  description: Schema.optionalKey(Schema.String),
  public_date: Schema.optionalKey(Schema.String),
  severity: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  synopsis: Schema.optionalKey(Schema.String),
})

export type ControllersAdvisoryItemAttributes = Schema.Schema.Type<
  typeof ControllersAdvisoryItemAttributesSchema
>

export const ControllersAdvisoryItemSchema = Schema.Struct({
  attributes: Schema.optionalKey(ControllersAdvisoryItemAttributesSchema),
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type ControllersAdvisoryItem = Schema.Schema.Type<typeof ControllersAdvisoryItemSchema>

export const ControllersLinksSchema = Schema.Struct({
  first: Schema.optionalKey(Schema.String),
  last: Schema.optionalKey(Schema.String),
  next: Schema.optionalKey(Schema.String),
  previous: Schema.optionalKey(Schema.String),
})

export type ControllersLinks = Schema.Schema.Type<typeof ControllersLinksSchema>

export const ControllersFilterDataSchema = Schema.Struct({
  op: Schema.optionalKey(Schema.String),
  values: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ControllersFilterData = Schema.Schema.Type<typeof ControllersFilterDataSchema>

export const ControllersListMetaSchema = Schema.Struct({
  filter: Schema.optionalKey(Schema.Record(Schema.String, ControllersFilterDataSchema)),
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  search: Schema.optionalKey(Schema.String),
  sort: Schema.optionalKey(Schema.Array(Schema.String)),
  subtotals: Schema.optionalKey(Schema.Record(Schema.String, Schema.Number.check(Schema.isInt()))),
  total_items: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ControllersListMeta = Schema.Schema.Type<typeof ControllersListMetaSchema>

export const ControllersAdvisoriesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersAdvisoryItemSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
})

export type ControllersAdvisoriesResponse = Schema.Schema.Type<
  typeof ControllersAdvisoriesResponseSchema
>

export const ControllersAdvisoriesSystemsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
})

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
})

export type ControllersAdvisoryDetailAttributes = Schema.Schema.Type<
  typeof ControllersAdvisoryDetailAttributesSchema
>

export const ControllersAdvisoryDetailItemSchema = Schema.Struct({
  attributes: Schema.optionalKey(ControllersAdvisoryDetailAttributesSchema),
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type ControllersAdvisoryDetailItem = Schema.Schema.Type<
  typeof ControllersAdvisoryDetailItemSchema
>

export const ControllersAdvisoryDetailResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ControllersAdvisoryDetailItemSchema),
})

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
})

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
})

export type ControllersSystemItemAttributes = Schema.Schema.Type<
  typeof ControllersSystemItemAttributesSchema
>

export const ControllersSystemItemSchema = Schema.Struct({
  attributes: Schema.optionalKey(ControllersSystemItemAttributesSchema),
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type ControllersSystemItem = Schema.Schema.Type<typeof ControllersSystemItemSchema>

export const ControllersAdvisorySystemsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersSystemItemSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
})

export type ControllersAdvisorySystemsResponse = Schema.Schema.Type<
  typeof ControllersAdvisorySystemsResponseSchema
>

export const ControllersPackageDetailAttributesSchema = Schema.Struct({
  advisory_id: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
})

export type ControllersPackageDetailAttributes = Schema.Schema.Type<
  typeof ControllersPackageDetailAttributesSchema
>

export const ControllersPackageDetailItemSchema = Schema.Struct({
  attributes: Schema.optionalKey(ControllersPackageDetailAttributesSchema),
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type ControllersPackageDetailItem = Schema.Schema.Type<
  typeof ControllersPackageDetailItemSchema
>

export const ControllersPackageDetailResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ControllersPackageDetailItemSchema),
})

export type ControllersPackageDetailResponse = Schema.Schema.Type<
  typeof ControllersPackageDetailResponseSchema
>

export const ControllersPackageItemSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  systems_installed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  systems_updatable: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type ControllersPackageItem = Schema.Schema.Type<typeof ControllersPackageItemSchema>

export const ControllersPackageSystemItemSchema = Schema.Struct({
  available_evra: Schema.optionalKey(Schema.String),
  display_name: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  installed_evra: Schema.optionalKey(Schema.String),
  updatable: Schema.optionalKey(Schema.Boolean),
})

export type ControllersPackageSystemItem = Schema.Schema.Type<
  typeof ControllersPackageSystemItemSchema
>

export const ControllersPackageSystemsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersPackageSystemItemSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
})

export type ControllersPackageSystemsResponse = Schema.Schema.Type<
  typeof ControllersPackageSystemsResponseSchema
>

export const ControllersPackageVersionItemSchema = Schema.Struct({
  evra: Schema.optionalKey(Schema.String),
})

export type ControllersPackageVersionItem = Schema.Schema.Type<
  typeof ControllersPackageVersionItemSchema
>

export const ControllersPackageVersionsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersPackageVersionItemSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
})

export type ControllersPackageVersionsResponse = Schema.Schema.Type<
  typeof ControllersPackageVersionsResponseSchema
>

export const ControllersPackagesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersPackageItemSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
})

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
})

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
})

export type ControllersSystemAdvisoryItemAttributes = Schema.Schema.Type<
  typeof ControllersSystemAdvisoryItemAttributesSchema
>

export const ControllersSystemAdvisoryItemSchema = Schema.Struct({
  attributes: Schema.optionalKey(ControllersSystemAdvisoryItemAttributesSchema),
  id: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
})

export type ControllersSystemAdvisoryItem = Schema.Schema.Type<
  typeof ControllersSystemAdvisoryItemSchema
>

export const ControllersSystemAdvisoriesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(ControllersSystemAdvisoryItemSchema).annotate({ description: 'advisories items' }),
  ),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
})

export type ControllersSystemAdvisoriesResponse = Schema.Schema.Type<
  typeof ControllersSystemAdvisoriesResponseSchema
>

export const ControllersSystemDetailResponseSchema = Schema.Struct({
  data: Schema.optionalKey(ControllersSystemItemSchema),
})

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
})

export type ControllersSystemInlineItem = Schema.Schema.Type<
  typeof ControllersSystemInlineItemSchema
>

export const ModelsPackageUpdateSchema = Schema.Struct({
  advisory: Schema.optionalKey(Schema.String),
  evra: Schema.optionalKey(Schema.String),
})

export type ModelsPackageUpdate = Schema.Schema.Type<typeof ModelsPackageUpdateSchema>

export const ControllersSystemPackageDataSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  evra: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(Schema.String),
  updatable: Schema.optionalKey(Schema.Boolean),
  updates: Schema.optionalKey(Schema.Array(ModelsPackageUpdateSchema)),
})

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
})

export type ControllersSystemPackageInline = Schema.Schema.Type<
  typeof ControllersSystemPackageInlineSchema
>

export const ControllersSystemPackageResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersSystemPackageDataSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
})

export type ControllersSystemPackageResponse = Schema.Schema.Type<
  typeof ControllersSystemPackageResponseSchema
>

export const ControllersSystemsAdvisoriesRequestSchema = Schema.Struct({
  advisories: Schema.optionalKey(Schema.Array(Schema.String)),
  systems: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ControllersSystemsAdvisoriesRequest = Schema.Schema.Type<
  typeof ControllersSystemsAdvisoriesRequestSchema
>

export const ControllersSystemsAdvisoriesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Record(Schema.String, Schema.Array(Schema.String))),
})

export type ControllersSystemsAdvisoriesResponse = Schema.Schema.Type<
  typeof ControllersSystemsAdvisoriesResponseSchema
>

export const ControllersSystemsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(ControllersSystemItemSchema)),
  links: Schema.optionalKey(ControllersLinksSchema),
  meta: Schema.optionalKey(ControllersListMetaSchema),
})

export type ControllersSystemsResponse = Schema.Schema.Type<typeof ControllersSystemsResponseSchema>

export const RhIdentitySecurityScheme = { in: 'header', name: 'x-rh-identity', type: 'apiKey' }

export const getApiPatchV1AdvisoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
          'id',
          'name',
          'advisory_type',
          'synopsis',
          'public_date',
          'applicable_systems',
        ]),
      ),
      search: Schema.optionalKey(Schema.String),
      'filter[id]': Schema.optionalKey(Schema.String),
      'filter[description]': Schema.optionalKey(Schema.String),
      'filter[public_date]': Schema.optionalKey(Schema.String),
      'filter[synopsis]': Schema.optionalKey(Schema.String),
      'filter[advisory_type]': Schema.optionalKey(Schema.String),
      'filter[severity]': Schema.optionalKey(Schema.String),
      'filter[applicable_systems]': Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
      'filter[system_profile][sap_sids][in]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ControllersAdvisoriesResponseSchema),
})

export const getApiPatchV1AdvisoriesAdvisoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advisory_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ControllersAdvisoryDetailResponseSchema),
})

export const getApiPatchV1AdvisoriesAdvisoryIdSystemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advisory_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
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
      ),
      search: Schema.optionalKey(Schema.String),
      'filter[id]': Schema.optionalKey(Schema.String),
      'filter[insights_id]': Schema.optionalKey(Schema.String),
      'filter[display_name]': Schema.optionalKey(Schema.String),
      'filter[last_evaluation]': Schema.optionalKey(Schema.String),
      'filter[last_upload]': Schema.optionalKey(Schema.String),
      'filter[rhsa_count]': Schema.optionalKey(Schema.String),
      'filter[rhba_count]': Schema.optionalKey(Schema.String),
      'filter[rhea_count]': Schema.optionalKey(Schema.String),
      'filter[other_count]': Schema.optionalKey(Schema.String),
      'filter[stale]': Schema.optionalKey(Schema.String),
      'filter[stale_timestamp]': Schema.optionalKey(Schema.String),
      'filter[stale_warning_timestamp]': Schema.optionalKey(Schema.String),
      'filter[culled_timestamp]': Schema.optionalKey(Schema.String),
      'filter[created]': Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
      'filter[system_profile][sap_sids][in]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ControllersAdvisorySystemsResponseSchema),
})

export const getApiPatchV1ExportAdvisoriesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      'filter[id]': Schema.optionalKey(Schema.String),
      'filter[description]': Schema.optionalKey(Schema.String),
      'filter[public_date]': Schema.optionalKey(Schema.String),
      'filter[synopsis]': Schema.optionalKey(Schema.String),
      'filter[advisory_type]': Schema.optionalKey(Schema.String),
      'filter[severity]': Schema.optionalKey(Schema.String),
      'filter[applicable_systems]': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ControllersAdvisoryInlineItemSchema)),
})

export const getApiPatchV1ExportAdvisoriesAdvisoryIdSystemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ advisory_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      'filter[id]': Schema.optionalKey(Schema.String),
      'filter[display_name]': Schema.optionalKey(Schema.String),
      'filter[last_evaluation]': Schema.optionalKey(Schema.String),
      'filter[last_upload]': Schema.optionalKey(Schema.String),
      'filter[rhsa_count]': Schema.optionalKey(Schema.String),
      'filter[rhba_count]': Schema.optionalKey(Schema.String),
      'filter[rhea_count]': Schema.optionalKey(Schema.String),
      'filter[other_count]': Schema.optionalKey(Schema.String),
      'filter[stale]': Schema.optionalKey(Schema.String),
      'filter[packages_installed]': Schema.optionalKey(Schema.String),
      'filter[packages_updatable]': Schema.optionalKey(Schema.String),
      'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
      'filter[system_profile][sap_sids][in]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ControllersSystemInlineItemSchema)),
})

export const getApiPatchV1ExportPackagesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      sort: Schema.optionalKey(
        Schema.Literals(['id', 'name', 'systems_installed', 'systems_updatable']),
      ),
      search: Schema.optionalKey(Schema.String),
      'filter[name]': Schema.optionalKey(Schema.String),
      'filter[systems_installed]': Schema.optionalKey(Schema.String),
      'filter[systems_updatable]': Schema.optionalKey(Schema.String),
      'filter[summary]': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ControllersPackageItemSchema)),
})

export const getApiPatchV1ExportPackagesPackageNameSystemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
      'filter[system_profile][sap_sids][in]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ControllersPackageSystemItemSchema)),
})

export const getApiPatchV1ExportSystemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      'filter[id]': Schema.optionalKey(Schema.String),
      'filter[display_name]': Schema.optionalKey(Schema.String),
      'filter[last_evaluation]': Schema.optionalKey(Schema.String),
      'filter[last_upload]': Schema.optionalKey(Schema.String),
      'filter[rhsa_count]': Schema.optionalKey(Schema.String),
      'filter[rhba_count]': Schema.optionalKey(Schema.String),
      'filter[rhea_count]': Schema.optionalKey(Schema.String),
      'filter[other_count]': Schema.optionalKey(Schema.String),
      'filter[stale]': Schema.optionalKey(Schema.String),
      'filter[packages_installed]': Schema.optionalKey(Schema.String),
      'filter[packages_updatable]': Schema.optionalKey(Schema.String),
      'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
      'filter[system_profile][sap_sids][in]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ControllersSystemInlineItemSchema)),
})

export const getApiPatchV1ExportSystemsInventoryIdAdvisoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      'filter[id]': Schema.optionalKey(Schema.String),
      'filter[description]': Schema.optionalKey(Schema.String),
      'filter[public_date]': Schema.optionalKey(Schema.String),
      'filter[synopsis]': Schema.optionalKey(Schema.String),
      'filter[advisory_type]': Schema.optionalKey(Schema.String),
      'filter[severity]': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ControllersSystemAdvisoriesDBLookupSchema)),
})

export const getApiPatchV1ExportSystemsInventoryIdPackagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Schema.String),
      'filter[name]': Schema.optionalKey(Schema.String),
      'filter[description]': Schema.optionalKey(Schema.String),
      'filter[evra]': Schema.optionalKey(Schema.String),
      'filter[summary]': Schema.optionalKey(Schema.String),
      'filter[updatable]': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ControllersSystemPackageInlineSchema)),
})

export const getApiPatchV1PackagesIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Literals(['id', 'name', 'systems_installed', 'systems_updatable']),
      ),
      search: Schema.optionalKey(Schema.String),
      'filter[name]': Schema.optionalKey(Schema.String),
      'filter[systems_installed]': Schema.optionalKey(Schema.String),
      'filter[systems_updatable]': Schema.optionalKey(Schema.String),
      'filter[summary]': Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
      'filter[system_profile][sap_sids][in]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ControllersPackagesResponseSchema),
})

export const getApiPatchV1PackagesPackageNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String })),
  response: Schema.toStandardSchemaV1(ControllersPackageDetailResponseSchema),
})

export const getApiPatchV1PackagesPackageNameSystemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
      'filter[system_profile][sap_sids][in]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ControllersPackageSystemsResponseSchema),
})

export const getApiPatchV1PackagesPackageNameVersionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ package_name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ControllersPackageVersionsResponseSchema),
})

export const getApiPatchV1SystemsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(
        Schema.Literals([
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
      ),
      search: Schema.optionalKey(Schema.String),
      'filter[insights_id]': Schema.optionalKey(Schema.String),
      'filter[id]': Schema.optionalKey(Schema.String),
      'filter[display_name]': Schema.optionalKey(Schema.String),
      'filter[last_evaluation]': Schema.optionalKey(Schema.String),
      'filter[last_upload]': Schema.optionalKey(Schema.String),
      'filter[rhsa_count]': Schema.optionalKey(Schema.String),
      'filter[rhba_count]': Schema.optionalKey(Schema.String),
      'filter[rhea_count]': Schema.optionalKey(Schema.String),
      'filter[other_count]': Schema.optionalKey(Schema.String),
      'filter[stale]': Schema.optionalKey(Schema.String),
      'filter[packages_installed]': Schema.optionalKey(Schema.String),
      'filter[packages_updatable]': Schema.optionalKey(Schema.String),
      'filter[stale_timestamp]': Schema.optionalKey(Schema.String),
      'filter[stale_warning_timestamp]': Schema.optionalKey(Schema.String),
      'filter[culled_timestamp]': Schema.optionalKey(Schema.String),
      'filter[created]': Schema.optionalKey(Schema.String),
      tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      'filter[system_profile][sap_system]': Schema.optionalKey(Schema.String),
      'filter[system_profile][sap_sids][in]': Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ControllersSystemsResponseSchema),
})

export const getApiPatchV1SystemsInventoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String })),
  response: Schema.toStandardSchemaV1(ControllersSystemDetailResponseSchema),
})

export const deleteApiPatchV1SystemsInventoryIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String })),
})

export const getApiPatchV1SystemsInventoryIdAdvisoriesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.Literals(['id', 'name', 'type', 'synopsis', 'public_date'])),
      search: Schema.optionalKey(Schema.String),
      'filter[id]': Schema.optionalKey(Schema.String),
      'filter[description]': Schema.optionalKey(Schema.String),
      'filter[public_date]': Schema.optionalKey(Schema.String),
      'filter[synopsis]': Schema.optionalKey(Schema.String),
      'filter[advisory_type]': Schema.optionalKey(Schema.String),
      'filter[severity]': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ControllersSystemAdvisoriesResponseSchema),
})

export const getApiPatchV1SystemsInventoryIdPackagesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ inventory_id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      search: Schema.optionalKey(Schema.String),
      'filter[name]': Schema.optionalKey(Schema.String),
      'filter[description]': Schema.optionalKey(Schema.String),
      'filter[evra]': Schema.optionalKey(Schema.String),
      'filter[summary]': Schema.optionalKey(Schema.String),
      'filter[updatable]': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ControllersSystemPackageResponseSchema),
})

export const postApiPatchV1ViewsAdvisoriesSystemsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ControllersSystemsAdvisoriesRequestSchema),
  response: Schema.toStandardSchemaV1(ControllersAdvisoriesSystemsResponseSchema),
})

export const postApiPatchV1ViewsSystemsAdvisoriesHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ControllersSystemsAdvisoriesRequestSchema),
  response: Schema.toStandardSchemaV1(ControllersSystemsAdvisoriesResponseSchema),
})
