import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CellSchema,
  CellWithViewPropertiesSchema,
  CellsSchema,
  CreateDashboardRequestSchema,
  DashboardSchema,
  DashboardWithViewPropertiesSchema,
  DashboardsSchema,
  LabelResponseSchema,
  LabelsResponseSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  ViewPropertiesSchema,
  ViewSchema,
} from '../components'

const t = initTRPC.create()

export const dashboardsRouter = t.router({
  getDashboards: t.procedure
    .input(
      type({
        'offset?': 'number.integer >= 0',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'descending?': 'boolean',
        'owner?': 'string',
        'sortBy?': "'ID' | 'CreatedAt' | 'UpdatedAt'",
        'id?': 'string[]',
        'orgID?': 'string',
        'org?': 'string',
      }),
    )
    .output(DashboardsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboards: t.procedure
    .input(CreateDashboardRequestSchema)
    .output(type(DashboardSchema).or(DashboardWithViewPropertiesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardID: t.procedure
    .input(type({ dashboardID: 'string', 'include?': "'properties'" }))
    .output(type(DashboardSchema).or(DashboardWithViewPropertiesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardID: t.procedure.input(type({ dashboardID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchDashboardsDashboardID: t.procedure
    .input(
      type({
        dashboardID: 'string',
        'cells?': CellWithViewPropertiesSchema.describe(
          'optional, when provided will replace all existing cells with the cells provided',
        ),
        'description?': type('string').describe(
          'optional, when provided will replace the description',
        ),
        'name?': type('string').describe('optional, when provided will replace the name'),
      }),
    )
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putDashboardsDashboardIDCells: t.procedure
    .input(type({ dashboardID: 'string', body: CellsSchema }))
    .output(DashboardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDCells: t.procedure
    .input(
      type({
        dashboardID: 'string',
        'h?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'name?': 'string',
        'usingView?': type('string').describe('Makes a copy of the provided view.'),
        'w?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'x?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'y?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CellSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDCellsCellID: t.procedure
    .input(type({ dashboardID: 'string', cellID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDashboardsDashboardIDCellsCellID: t.procedure
    .input(
      type({
        dashboardID: 'string',
        cellID: 'string',
        'h?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'w?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'x?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'y?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(CellSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDCellsCellIDView: t.procedure
    .input(type({ dashboardID: 'string', cellID: 'string' }))
    .output(ViewSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDashboardsDashboardIDCellsCellIDView: t.procedure
    .input(
      type({
        dashboardID: 'string',
        cellID: 'string',
        'id?': 'string',
        'links?': type({ 'self?': 'string' }),
        name: 'string',
        properties: ViewPropertiesSchema,
      }),
    )
    .output(ViewSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDLabels: t.procedure
    .input(type({ dashboardID: 'string' }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDLabels: t.procedure
    .input(type({ dashboardID: 'string', 'labelID?': 'string' }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDLabelsLabelID: t.procedure
    .input(type({ dashboardID: 'string', labelID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDMembers: t.procedure
    .input(type({ dashboardID: 'string' }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDMembers: t.procedure
    .input(type({ dashboardID: 'string', id: 'string', 'name?': 'string' }))
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDMembersUserID: t.procedure
    .input(type({ userID: 'string', dashboardID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDashboardsDashboardIDOwners: t.procedure
    .input(type({ dashboardID: 'string' }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDashboardsDashboardIDOwners: t.procedure
    .input(type({ dashboardID: 'string', id: 'string', 'name?': 'string' }))
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteDashboardsDashboardIDOwnersUserID: t.procedure
    .input(type({ userID: 'string', dashboardID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
