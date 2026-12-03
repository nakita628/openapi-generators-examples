import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const rolesHandler = new Hono().get(
  '/roles',
  tbValidator(
    'query',
    Type.Object({
      created_before: Type.Optional(
        Type.String({ format: 'date-time', default: 'the date-time at which the request is made' }),
      ),
      limit: Type.Optional(
        Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({
                  pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$',
                  default: '100',
                }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 1000,
            () => 'must be <= 1000',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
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
