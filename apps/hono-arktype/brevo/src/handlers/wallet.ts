import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WalletPassRedeemRequestSchema } from '../components'

export const walletHandler = new Hono()
  .get(
    '/wallet/passes/:passId/installUrl/:contactId',
    sValidator('param', type({ passId: 'string.uuid', contactId: 'string' })),
    sValidator(
      'query',
      type({
        'byExtId?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/passes/:installationId/redeem',
    sValidator('param', type({ installationId: 'string.uuid' })),
    sValidator('json', WalletPassRedeemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
