import { t, type UnwrapSchema } from 'elysia'

export const HostFactoryTokensModel = {
  createTokenHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  createTokenBody: t.Object(
    {
      expiration: t.String({
        example: '2017-08-04T22:27:20+00:00',
        description: '`ISO 8601 datetime` denoting a requested expiration time.',
      }),
      host_factory: t.String({
        example: 'myorg:host_factory:hf-db',
        description: 'Fully qualified host factory ID',
      }),
      count: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 2,
          description: 'Number of host tokens to create',
        }),
      ),
      cidr: t.Optional(
        t.ArrayQuery(t.String(), {
          example: ['127.0.0.1/32'],
          description: 'Number of host tokens to create',
        }),
      ),
    },
    {
      example: {
        expiration: '2017-08-04T22:27:20+00:00',
        host_factory: 'myorg:hosty_factory:hf-db',
      },
    },
  ),
  createTokenResponse200: t.Array(
    t.Object({ expiration: t.String(), cidr: t.Array(t.String()), token: t.String() }),
    {
      example: [
        {
          expiration: '2017-08-04T22:27:20+00:00',
          cidr: ['127.0.0.1/32', '127.0.0.2/32'],
          token: '281s2ag1g8s7gd2ezf6td3d619b52t9gaak3w8rj0p38124n384sq7x',
        },
        {
          expiration: '2017-08-04T22:27:20+00:00',
          cidr: ['127.0.0.1/32', '127.0.0.2/32'],
          token: '2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4',
        },
      ],
    },
  ),
  revokeTokenParams: t.Object({
    token: t.String({ example: '2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4' }),
  }),
  revokeTokenHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
} as const

export type HostFactoryTokensModel = {
  [k in keyof typeof HostFactoryTokensModel]: UnwrapSchema<(typeof HostFactoryTokensModel)[k]>
}
