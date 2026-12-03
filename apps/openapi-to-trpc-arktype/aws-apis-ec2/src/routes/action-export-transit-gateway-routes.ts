import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FilterSchema } from '../components'

const t = initTRPC.create()

export const ActionExportTransitGatewayRoutesRouter = t.router({
  getActionExportTransitGatewayRoutes: t.procedure
    .input(
      type({
        TransitGatewayRouteTableId: 'string',
        'Filter?': type(type(FilterSchema).and('unknown')).array(),
        S3Bucket: 'string',
        'DryRun?': 'boolean',
        Action: "'ExportTransitGatewayRoutes'",
        Version: "'2016-11-15'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionExportTransitGatewayRoutes: t.procedure
    .input(type({ Action: "'ExportTransitGatewayRoutes'", Version: "'2016-11-15'" }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
