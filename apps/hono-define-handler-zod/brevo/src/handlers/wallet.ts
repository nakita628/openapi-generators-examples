import { Hono } from 'hono'
import {
  getWalletPassesPassIdInstallUrlContactIdHandler,
  postWalletPassesInstallationIdRedeemHandler,
} from '../routes'

export const walletHandler = new Hono()
  .get(
    '/wallet/passes/:passId/installUrl/:contactId',
    getWalletPassesPassIdInstallUrlContactIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/wallet/passes/:installationId/redeem',
    postWalletPassesInstallationIdRedeemHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
