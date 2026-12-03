import { Hono } from 'hono'
import {
  getProjectPortfolioSettingsProjectPortfolioSettingGidHandler,
  putProjectPortfolioSettingsProjectPortfolioSettingGidHandler,
} from '../routes'

export const projectPortfolioSettingsHandler = new Hono()
  .get(
    '/project_portfolio_settings/:project_portfolio_setting_gid',
    getProjectPortfolioSettingsProjectPortfolioSettingGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/project_portfolio_settings/:project_portfolio_setting_gid',
    putProjectPortfolioSettingsProjectPortfolioSettingGidHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
