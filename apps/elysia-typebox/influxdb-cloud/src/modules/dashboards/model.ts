import { t, type UnwrapSchema } from 'elysia'
import {
  CellWithViewPropertiesSchema,
  DashboardSchema,
  DashboardWithViewPropertiesSchema,
} from '../../components/schemas'

export const DashboardsModel = {
  GetDashboardsIDParams: t.Object({ dashboardID: t.String() }),
  GetDashboardsIDQuery: t.Object({ include: t.Optional(t.Literal('properties')) }),
  GetDashboardsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDashboardsIDResponse200: t.Union([DashboardSchema, DashboardWithViewPropertiesSchema]),
  DeleteDashboardsIDParams: t.Object({ dashboardID: t.String() }),
  DeleteDashboardsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchDashboardsIDParams: t.Object({ dashboardID: t.String() }),
  PatchDashboardsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchDashboardsIDBody: t.Object(
    {
      name: t.Optional(t.String({ description: 'optional, when provided will replace the name' })),
      description: t.Optional(
        t.String({ description: 'optional, when provided will replace the description' }),
      ),
      cells: t.Optional(CellWithViewPropertiesSchema),
    },
    { title: 'PatchDashboardRequest' },
  ),
  PutDashboardsIDCellsParams: t.Object({ dashboardID: t.String() }),
  PutDashboardsIDCellsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostDashboardsIDCellsParams: t.Object({ dashboardID: t.String() }),
  PostDashboardsIDCellsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteDashboardsIDCellsIDParams: t.Object({ dashboardID: t.String(), cellID: t.String() }),
  DeleteDashboardsIDCellsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchDashboardsIDCellsIDParams: t.Object({ dashboardID: t.String(), cellID: t.String() }),
  PatchDashboardsIDCellsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDashboardsIDCellsIDViewParams: t.Object({ dashboardID: t.String(), cellID: t.String() }),
  GetDashboardsIDCellsIDViewHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchDashboardsIDCellsIDViewParams: t.Object({ dashboardID: t.String(), cellID: t.String() }),
  PatchDashboardsIDCellsIDViewHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDashboardsIDLabelsParams: t.Object({ dashboardID: t.String() }),
  GetDashboardsIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostDashboardsIDLabelsParams: t.Object({ dashboardID: t.String() }),
  PostDashboardsIDLabelsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteDashboardsIDLabelsIDParams: t.Object({ dashboardID: t.String(), labelID: t.String() }),
  DeleteDashboardsIDLabelsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDashboardsIDMembersParams: t.Object({ dashboardID: t.String() }),
  GetDashboardsIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostDashboardsIDMembersParams: t.Object({ dashboardID: t.String() }),
  PostDashboardsIDMembersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteDashboardsIDMembersIDParams: t.Object({ userID: t.String(), dashboardID: t.String() }),
  DeleteDashboardsIDMembersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDashboardsIDOwnersParams: t.Object({ dashboardID: t.String() }),
  GetDashboardsIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostDashboardsIDOwnersParams: t.Object({ dashboardID: t.String() }),
  PostDashboardsIDOwnersHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteDashboardsIDOwnersIDParams: t.Object({ userID: t.String(), dashboardID: t.String() }),
  DeleteDashboardsIDOwnersIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetDashboardsQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    descending: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(t.Integer({ minimum: -1, maximum: 100, default: 20 })),
    owner: t.Optional(t.String()),
    sortBy: t.Optional(t.UnionEnum(['ID', 'CreatedAt', 'UpdatedAt'], { default: undefined })),
    id: t.Optional(t.Array(t.String())),
    orgID: t.Optional(t.String()),
    org: t.Optional(t.String()),
  }),
  GetDashboardsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostDashboardsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostDashboardsResponse201: t.Union([DashboardSchema, DashboardWithViewPropertiesSchema]),
} as const

export type DashboardsModel = {
  [k in keyof typeof DashboardsModel]: UnwrapSchema<(typeof DashboardsModel)[k]>
}
