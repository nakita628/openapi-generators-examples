import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TransactionTypeSchema } from '../components'

export const transactionsHandler = new Hono().get(
  '/transactions',
  tbValidator(
    'query',
    Type.Object({
      from: Type.Optional(Type.String()),
      to: Type.Optional(Type.String({ default: 'the date-time at which the request is made' })),
      account: Type.Optional(Type.String({ format: 'uuid' })),
      count: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) <= 1000,
            () => 'must be <= 1000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      type: Type.Optional(TransactionTypeSchema),
      request_id: Type.Optional(Type.String({ examples: ['invoice00912345'] })),
      state: Type.Optional(
        Type.Array(
          Type.Union([
            Type.Literal('created'),
            Type.Literal('pending'),
            Type.Literal('completed'),
            Type.Literal('declined'),
            Type.Literal('failed'),
            Type.Literal('reverted'),
          ]),
        ),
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
