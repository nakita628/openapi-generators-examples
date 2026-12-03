import { Hono } from 'hono'
import {
  getPortfoliosPortfolioGidCustomFieldSettingsHandler,
  getPortfoliosPortfolioGidPortfolioMembershipsHandler,
  getPortfoliosHandler,
  postPortfoliosHandler,
  getPortfoliosPortfolioGidHandler,
  putPortfoliosPortfolioGidHandler,
  deletePortfoliosPortfolioGidHandler,
  getPortfoliosPortfolioGidItemsHandler,
  postPortfoliosPortfolioGidAddItemHandler,
  postPortfoliosPortfolioGidRemoveItemHandler,
  postPortfoliosPortfolioGidAddCustomFieldSettingHandler,
  postPortfoliosPortfolioGidRemoveCustomFieldSettingHandler,
  postPortfoliosPortfolioGidAddMembersHandler,
  postPortfoliosPortfolioGidRemoveMembersHandler,
  postPortfoliosPortfolioGidDuplicateHandler,
  getPortfoliosPortfolioGidProjectPortfolioSettingsHandler,
} from '../routes'

export const portfoliosHandler = new Hono()
  .get(
    '/portfolios/:portfolio_gid/custom_field_settings',
    getPortfoliosPortfolioGidCustomFieldSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/portfolios/:portfolio_gid/portfolio_memberships',
    getPortfoliosPortfolioGidPortfolioMembershipsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/portfolios',
    getPortfoliosHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolios',
    postPortfoliosHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/portfolios/:portfolio_gid',
    getPortfoliosPortfolioGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/portfolios/:portfolio_gid',
    putPortfoliosPortfolioGidHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/portfolios/:portfolio_gid',
    deletePortfoliosPortfolioGidHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/portfolios/:portfolio_gid/items',
    getPortfoliosPortfolioGidItemsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolios/:portfolio_gid/addItem',
    postPortfoliosPortfolioGidAddItemHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolios/:portfolio_gid/removeItem',
    postPortfoliosPortfolioGidRemoveItemHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolios/:portfolio_gid/addCustomFieldSetting',
    postPortfoliosPortfolioGidAddCustomFieldSettingHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolios/:portfolio_gid/removeCustomFieldSetting',
    postPortfoliosPortfolioGidRemoveCustomFieldSettingHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/portfolios/:portfolio_gid/addMembers',
    postPortfoliosPortfolioGidAddMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolios/:portfolio_gid/removeMembers',
    postPortfoliosPortfolioGidRemoveMembersHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/portfolios/:portfolio_gid/duplicate',
    postPortfoliosPortfolioGidDuplicateHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/portfolios/:portfolio_gid/project_portfolio_settings',
    getPortfoliosPortfolioGidProjectPortfolioSettingsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
