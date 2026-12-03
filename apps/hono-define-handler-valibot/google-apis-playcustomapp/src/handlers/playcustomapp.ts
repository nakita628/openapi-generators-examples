import { Hono } from 'hono'
import { postPlaycustomappV1AccountsAccountCustomAppsHandler } from '../routes'

export const playcustomappHandler = new Hono().post(
  '/playcustomapp/v1/accounts/:account/customApps',
  postPlaycustomappV1AccountsAccountCustomAppsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
