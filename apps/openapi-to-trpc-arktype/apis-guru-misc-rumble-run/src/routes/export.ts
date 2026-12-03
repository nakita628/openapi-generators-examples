import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AssetSchema,
  AssetServiceNowSchema,
  AssetsWithCheckpointSchema,
  ServiceSchema,
  SiteSchema,
  WirelessSchema,
} from '../components'

const t = initTRPC.create()

export const exportRouter = t.router({
  getExportOrgAssetsCiscoCsv: t.procedure.input(type({ 'search?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgAssetsCsv: t.procedure.input(type({ 'search?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgAssetsJson: t.procedure
    .input(type({ 'search?': 'string', 'fields?': 'string' }))
    .output(type(AssetSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsJsonl: t.procedure
    .input(type({ 'search?': 'string', 'fields?': 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsNmapXml: t.procedure.input(type({ 'search?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgAssetsServicenowCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgAssetsServicenowJson: t.procedure
    .output(type(AssetServiceNowSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsSyncCreatedAssetsJson: t.procedure
    .input(
      type({
        'search?': 'string',
        'fields?': 'string',
        'since?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AssetsWithCheckpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgAssetsSyncUpdatedAssetsJson: t.procedure
    .input(
      type({
        'search?': 'string',
        'fields?': 'string',
        'since?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    )
    .output(AssetsWithCheckpointSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgServicesCsv: t.procedure.input(type({ 'search?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgServicesJson: t.procedure
    .input(type({ 'search?': 'string', 'fields?': 'string' }))
    .output(type(ServiceSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgServicesJsonl: t.procedure
    .input(type({ 'search?': 'string', 'fields?': 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgServicesServicenowCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgSitesCsv: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgSitesJson: t.procedure
    .input(type({ 'search?': 'string', 'fields?': 'string' }))
    .output(type(SiteSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgSitesJsonl: t.procedure
    .input(type({ 'search?': 'string', 'fields?': 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgWirelessCsv: t.procedure.input(type({ 'search?': 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getExportOrgWirelessJson: t.procedure
    .input(type({ 'search?': 'string', 'fields?': 'string' }))
    .output(type(WirelessSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getExportOrgWirelessJsonl: t.procedure
    .input(type({ 'search?': 'string', 'fields?': 'string' }))
    .output(type('File'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
