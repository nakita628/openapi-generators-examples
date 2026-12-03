import { t, type UnwrapSchema } from 'elysia'
import {
  ProjectPortfolioSettingResponseSchema,
  ProjectPortfolioSettingUpdateRequestSchema,
} from '../../components/schemas'

export const ProjectPortfolioSettingsModel = {
  getProjectPortfolioSettingParams: t.Object({ project_portfolio_setting_gid: t.String() }),
  getProjectPortfolioSettingQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(['created_at', 'is_access_control_inherited', 'portfolio', 'project'], {
          default: undefined,
        }),
      ),
    ),
  }),
  getProjectPortfolioSettingResponse200: t.Object({
    data: t.Optional(ProjectPortfolioSettingResponseSchema),
  }),
  updateProjectPortfolioSettingParams: t.Object({ project_portfolio_setting_gid: t.String() }),
  updateProjectPortfolioSettingQuery: t.Object({
    opt_pretty: t.Optional(t.Boolean()),
    opt_fields: t.Optional(
      t.Array(
        t.UnionEnum(['created_at', 'is_access_control_inherited', 'portfolio', 'project'], {
          default: undefined,
        }),
      ),
    ),
  }),
  updateProjectPortfolioSettingBody: t.Object({
    data: t.Optional(ProjectPortfolioSettingUpdateRequestSchema),
  }),
  updateProjectPortfolioSettingResponse200: t.Object({
    data: t.Optional(ProjectPortfolioSettingResponseSchema),
  }),
} as const

export type ProjectPortfolioSettingsModel = {
  [k in keyof typeof ProjectPortfolioSettingsModel]: UnwrapSchema<
    (typeof ProjectPortfolioSettingsModel)[k]
  >
}
