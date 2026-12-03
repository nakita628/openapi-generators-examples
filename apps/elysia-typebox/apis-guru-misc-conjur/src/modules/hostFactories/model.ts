import { t, type UnwrapSchema } from 'elysia'

export const HostFactoriesModel = {
  createHostHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
  }),
  createHostBody: t.Object(
    {
      annotations: t.Optional(
        t.Object(
          {},
          {
            example: { description: 'new db host', puppet: 'true' },
            description: 'Annotations to apply to the new host',
          },
        ),
      ),
      id: t.String({
        example: 'my-new-host',
        description:
          'Identifier of the host to be created. It will be created within the account of the host factory.',
      }),
    },
    { example: { id: 'new-host' } },
  ),
  createHostResponse201: t.Object(
    {
      annotations: t.Array(t.String()),
      api_key: t.String(),
      created_at: t.String(),
      id: t.String(),
      owner: t.String(),
      permissions: t.Array(t.String()),
    },
    {
      example: {
        annotations: [],
        api_key: 'rq5bk73nwjnm52zdj87993ezmvx3m75k3whwxszekvmnwdqek0r',
        created_at: '2017-08-07T22:30:00.145+00:00',
        id: 'myorg:host:brand-new-host',
        owner: 'myorg:host_factory:hf-db',
        permissions: [],
      },
      description: 'Contains information about a created host',
    },
  ),
} as const

export type HostFactoriesModel = {
  [k in keyof typeof HostFactoriesModel]: UnwrapSchema<(typeof HostFactoriesModel)[k]>
}
