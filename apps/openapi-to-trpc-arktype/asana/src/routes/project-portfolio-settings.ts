import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ProjectPortfolioSettingResponseSchema,
  ProjectPortfolioSettingUpdateRequestSchema,
} from '../components'

const t = initTRPC.create()

export const projectPortfolioSettingsRouter = t.router({
  getProjectPortfolioSettingsProjectPortfolioSettingGid: t.procedure
    .input(
      type({
        project_portfolio_setting_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'created_at' | 'is_access_control_inherited' | 'portfolio' | 'project'",
        ).array(),
      }),
    )
    .output(type({ 'data?': ProjectPortfolioSettingResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectPortfolioSettingsProjectPortfolioSettingGid: t.procedure
    .input(
      type({
        project_portfolio_setting_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': type(
          "'created_at' | 'is_access_control_inherited' | 'portfolio' | 'project'",
        ).array(),
        'data?': ProjectPortfolioSettingUpdateRequestSchema,
      }),
    )
    .output(type({ 'data?': ProjectPortfolioSettingResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
