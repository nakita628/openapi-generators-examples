import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CursorPaginationSchema,
  ImpactSchema,
  LiveListResponseSchema,
  StatusDashboardSchema,
} from '../components'

const t = initTRPC.create()

export const statusDashboardsRouter = t.router({
  getStatusDashboards: t.procedure
    .output(
      type(CursorPaginationSchema).and(
        type({ 'status_dashboards?': type(StatusDashboardSchema).array() }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsId: t.procedure
    .input(type({ id: 'string' }))
    .output(type({ 'status_dashboard?': StatusDashboardSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsIdServiceImpacts: t.procedure
    .input(
      type({
        id: 'string',
        'additional_fields[]?': "'services.highest_impacting_priority' | 'total_impacted_count'",
      }),
    )
    .output(
      type(type(LiveListResponseSchema).and(type({ 'services?': type(ImpactSchema).array() }))).and(
        type({ 'additional_fields?': type({ 'total_impacted_count?': 'number.integer' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsUrlSlugsUrlSlug: t.procedure
    .input(type({ url_slug: 'string' }))
    .output(type({ 'status_dashboard?': StatusDashboardSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStatusDashboardsUrlSlugsUrlSlugServiceImpacts: t.procedure
    .input(
      type({
        url_slug: 'string',
        'additional_fields[]?': "'services.highest_impacting_priority' | 'total_impacted_count'",
      }),
    )
    .output(
      type(type(LiveListResponseSchema).and(type({ 'services?': type(ImpactSchema).array() }))).and(
        type({ 'additional_fields?': type({ 'total_impacted_count?': 'number.integer' }) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
