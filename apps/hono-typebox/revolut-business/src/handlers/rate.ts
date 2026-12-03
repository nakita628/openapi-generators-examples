import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CurrencySchema } from '../components'

export const rateHandler = new Hono().get(
  '/rate',
  tbValidator(
    'query',
    Type.Object({
      from: CurrencySchema,
      amount: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({
              pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
              default: '1',
            }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      to: CurrencySchema,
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
