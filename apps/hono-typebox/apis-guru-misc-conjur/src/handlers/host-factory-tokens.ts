import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const hostFactoryTokensHandler = new Hono()
  .post(
    '/host_factory_tokens',
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object(
        {
          cidr: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Number of host tokens to create',
              examples: [['127.0.0.1/32']],
            }),
          ),
          count: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          expiration: Type.String({
            description: '`ISO 8601 datetime` denoting a requested expiration time.',
            examples: ['2017-08-04T22:27:20+00:00'],
          }),
          host_factory: Type.String({
            description: 'Fully qualified host factory ID',
            examples: ['myorg:host_factory:hf-db'],
          }),
        },
        {
          examples: [
            { expiration: '2017-08-04T22:27:20+00:00', host_factory: 'myorg:hosty_factory:hf-db' },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/host_factory_tokens/:token',
    tbValidator(
      'param',
      Type.Object({
        token: Type.String({ examples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-request-id': Type.Optional(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
