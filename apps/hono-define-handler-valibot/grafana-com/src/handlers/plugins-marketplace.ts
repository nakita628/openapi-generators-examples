import { Hono } from 'hono'
import { postPluginsMarketplaceLicensesRenewHandler } from '../routes'

export const pluginsMarketplaceHandler = new Hono().post(
  '/plugins-marketplace/licenses/renew',
  postPluginsMarketplaceLicensesRenewHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
