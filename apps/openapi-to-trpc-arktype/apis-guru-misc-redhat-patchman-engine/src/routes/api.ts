import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ControllersAdvisoriesResponseSchema,
  ControllersAdvisoriesSystemsResponseSchema,
  ControllersAdvisoryDetailResponseSchema,
  ControllersAdvisoryInlineItemSchema,
  ControllersAdvisorySystemsResponseSchema,
  ControllersPackageDetailResponseSchema,
  ControllersPackageItemSchema,
  ControllersPackageSystemItemSchema,
  ControllersPackageSystemsResponseSchema,
  ControllersPackageVersionsResponseSchema,
  ControllersPackagesResponseSchema,
  ControllersSystemAdvisoriesDBLookupSchema,
  ControllersSystemAdvisoriesResponseSchema,
  ControllersSystemDetailResponseSchema,
  ControllersSystemInlineItemSchema,
  ControllersSystemPackageInlineSchema,
  ControllersSystemPackageResponseSchema,
  ControllersSystemsAdvisoriesRequestSchema,
  ControllersSystemsAdvisoriesResponseSchema,
  ControllersSystemsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiPatchV1Advisories: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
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
        'tags?': 'string[]',
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': 'string[]',
      }),
    )
    .output(ControllersAdvisoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1AdvisoriesAdvisoryId: t.procedure
    .input(type({ advisory_id: 'string' }))
    .output(ControllersAdvisoryDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1AdvisoriesAdvisoryIdSystems: t.procedure
    .input(
      type({
        advisory_id: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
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
        'tags?': 'string[]',
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': 'string[]',
      }),
    )
    .output(ControllersAdvisorySystemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportAdvisories: t.procedure
    .input(
      type({
        'search?': 'string',
        'filter[id]?': 'string',
        'filter[description]?': 'string',
        'filter[public_date]?': 'string',
        'filter[synopsis]?': 'string',
        'filter[advisory_type]?': 'string',
        'filter[severity]?': 'string',
        'filter[applicable_systems]?': 'string',
      }),
    )
    .output(type(ControllersAdvisoryInlineItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportAdvisoriesAdvisoryIdSystems: t.procedure
    .input(
      type({
        advisory_id: 'string',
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
        'filter[system_profile][sap_sids][in]?': 'string[]',
        'tags?': 'string[]',
      }),
    )
    .output(type(ControllersSystemInlineItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportPackages: t.procedure
    .input(
      type({
        'sort?': "'id' | 'name' | 'systems_installed' | 'systems_updatable'",
        'search?': 'string',
        'filter[name]?': 'string',
        'filter[systems_installed]?': 'string',
        'filter[systems_updatable]?': 'string',
        'filter[summary]?': 'string',
      }),
    )
    .output(type(ControllersPackageItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportPackagesPackageNameSystems: t.procedure
    .input(
      type({
        package_name: 'string',
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': 'string[]',
        'tags?': 'string[]',
      }),
    )
    .output(type(ControllersPackageSystemItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportSystems: t.procedure
    .input(
      type({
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
        'filter[system_profile][sap_sids][in]?': 'string[]',
        'tags?': 'string[]',
      }),
    )
    .output(type(ControllersSystemInlineItemSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportSystemsInventoryIdAdvisories: t.procedure
    .input(
      type({
        inventory_id: 'string',
        'search?': 'string',
        'filter[id]?': 'string',
        'filter[description]?': 'string',
        'filter[public_date]?': 'string',
        'filter[synopsis]?': 'string',
        'filter[advisory_type]?': 'string',
        'filter[severity]?': 'string',
      }),
    )
    .output(type(ControllersSystemAdvisoriesDBLookupSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1ExportSystemsInventoryIdPackages: t.procedure
    .input(
      type({
        inventory_id: 'string',
        'search?': 'string',
        'filter[name]?': 'string',
        'filter[description]?': 'string',
        'filter[evra]?': 'string',
        'filter[summary]?': 'string',
        'filter[updatable]?': 'boolean',
      }),
    )
    .output(type(ControllersSystemPackageInlineSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1Packages: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'sort?': "'id' | 'name' | 'systems_installed' | 'systems_updatable'",
        'search?': 'string',
        'filter[name]?': 'string',
        'filter[systems_installed]?': 'string',
        'filter[systems_updatable]?': 'string',
        'filter[summary]?': 'string',
        'tags?': 'string[]',
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': 'string[]',
      }),
    )
    .output(ControllersPackagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1PackagesPackageName: t.procedure
    .input(type({ package_name: 'string' }))
    .output(ControllersPackageDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1PackagesPackageNameSystems: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        package_name: 'string',
        'tags?': 'string[]',
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': 'string[]',
      }),
    )
    .output(ControllersPackageSystemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1PackagesPackageNameVersions: t.procedure
    .input(
      type({ 'limit?': 'number.integer', 'offset?': 'number.integer', package_name: 'string' }),
    )
    .output(ControllersPackageVersionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1Systems: t.procedure
    .input(
      type({
        'limit?': 'number.integer',
        'offset?': 'number.integer',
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
        'tags?': 'string[]',
        'filter[system_profile][sap_system]?': 'string',
        'filter[system_profile][sap_sids][in]?': 'string[]',
      }),
    )
    .output(ControllersSystemsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1SystemsInventoryId: t.procedure
    .input(type({ inventory_id: 'string' }))
    .output(ControllersSystemDetailResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatchV1SystemsInventoryId: t.procedure
    .input(type({ inventory_id: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1SystemsInventoryIdAdvisories: t.procedure
    .input(
      type({
        inventory_id: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'sort?': "'id' | 'name' | 'type' | 'synopsis' | 'public_date'",
        'search?': 'string',
        'filter[id]?': 'string',
        'filter[description]?': 'string',
        'filter[public_date]?': 'string',
        'filter[synopsis]?': 'string',
        'filter[advisory_type]?': 'string',
        'filter[severity]?': 'string',
      }),
    )
    .output(ControllersSystemAdvisoriesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatchV1SystemsInventoryIdPackages: t.procedure
    .input(
      type({
        inventory_id: 'string',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'search?': 'string',
        'filter[name]?': 'string',
        'filter[description]?': 'string',
        'filter[evra]?': 'string',
        'filter[summary]?': 'string',
        'filter[updatable]?': 'boolean',
      }),
    )
    .output(ControllersSystemPackageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatchV1ViewsAdvisoriesSystems: t.procedure
    .input(ControllersSystemsAdvisoriesRequestSchema)
    .output(ControllersAdvisoriesSystemsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatchV1ViewsSystemsAdvisories: t.procedure
    .input(ControllersSystemsAdvisoriesRequestSchema)
    .output(ControllersSystemsAdvisoriesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
