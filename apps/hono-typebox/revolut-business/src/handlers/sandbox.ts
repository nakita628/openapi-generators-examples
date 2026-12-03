import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CurrencySchema } from '../components'

export const sandboxHandler = new Hono()
  .post(
    '/sandbox/transactions/:id/:action',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        action: Type.Union(
          [
            Type.Literal('complete'),
            Type.Literal('revert'),
            Type.Literal('decline'),
            Type.Literal('fail'),
          ],
          {
            description:
              'Indicates the transaction state update. Possible values:\n- `complete` - Transaction is successfully processed.\n- `revert` - Transaction is reverted by the system or company, but not the user. This can happen for a variety of reasons, for example, the receiver being inaccessible.\n- `decline` - Transaction is declined to the user for a good reason, such as insufficient account balance, wrong receiver information, etc.\n- `fail` - Transaction fails during initiation or completion. This can happen for a variety of reasons, for example, invalid API calls, blocked payments, etc.',
          },
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sandbox/topup',
    tbValidator(
      'header',
      Type.Object({
        authorization: Type.String({
          examples: [
            'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
          ],
        }),
        'revolut-api-timestamp': Type.Optional(Type.String({ examples: ['1783616701644'] })),
        'revolut-api-signature': Type.Optional(
          Type.String({
            examples: [
              'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
            ],
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        account_id: Type.String({
          format: 'uuid',
          description: 'The ID of the account that you want to top up.',
        }),
        amount: Type.Number({
          maximum: 10000,
          description: 'The amount with which you want to top up the account.',
        }),
        currency: CurrencySchema,
        reference: Type.Optional(
          Type.String({
            description: 'A short description for your top up.',
            default: 'Test Top-up',
          }),
        ),
        state: Type.Optional(
          Type.Union(
            [
              Type.Literal('pending'),
              Type.Literal('completed'),
              Type.Literal('reverted'),
              Type.Literal('failed'),
            ],
            {
              description: 'The state to which you want to set the top-up transaction.',
              default: 'completed',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
