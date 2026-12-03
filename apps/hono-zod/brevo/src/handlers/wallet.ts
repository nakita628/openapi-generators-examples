import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { WalletPassRedeemRequestSchema } from '../components'

export const walletHandler = new Hono()
  .get(
    '/wallet/passes/:passId/installUrl/:contactId',
    sValidator('param', z.object({ passId: z.uuid(), contactId: z.string() })),
    sValidator('query', z.object({ byExtId: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/passes/:installationId/redeem',
    sValidator('param', z.object({ installationId: z.uuid() })),
    sValidator('json', WalletPassRedeemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
