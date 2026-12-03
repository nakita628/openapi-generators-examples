import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { WalletPassRedeemRequestSchema } from '../components'

export const walletHandler = new Hono()
  .get(
    '/wallet/passes/:passId/installUrl/:contactId',
    tbValidator(
      'param',
      Type.Object({ passId: Type.String({ format: 'uuid' }), contactId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        byExtId: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/wallet/passes/:installationId/redeem',
    tbValidator('param', Type.Object({ installationId: Type.String({ format: 'uuid' }) })),
    tbValidator('json', WalletPassRedeemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
