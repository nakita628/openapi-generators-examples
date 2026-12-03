import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DashboardElementSchema,
  DashboardListResponseSchema,
  DashboardResponseSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const dashboardsRouter = t.router({
  getDashboards: t.procedure
    .input(
      type({
        'page[limit]?': 'number.integer >= 1 & number.integer <= 1000',
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    )
    .output(DashboardListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboards: t.procedure
    .input(DashboardElementSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardId: t.procedure
    .input(type({ dashboardId: 'string' }))
    .output(DashboardResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDashboardsDashboardId: t.procedure
    .input(
      type({
        dashboardId: 'string',
        'cssclass?': 'string',
        'href?': 'string',
        'id?': 'string',
        'owner?': 'string',
        'name?': 'string',
        'param?': 'string',
        'shared?': 'boolean',
        'type?': 'number.integer',
        'weight?': 'number',
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardId: t.procedure.input(type({ dashboardId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
