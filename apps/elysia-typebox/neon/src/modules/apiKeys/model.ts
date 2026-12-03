import { t, type UnwrapSchema } from 'elysia'
import { ApiKeysListResponseItemSchema } from '../../components/schemas'

export const ApiKeysModel = {
  listApiKeysResponse200: t.Array(ApiKeysListResponseItemSchema, {
    example: [
      {
        id: 165432,
        name: 'mykey_1',
        created_at: '2022-11-15T20:13:35Z',
        created_by: {
          id: '629982cc-de05-43db-ae16-28f2399c4910',
          name: 'John Smith',
          image: 'http://link.to.image',
        },
        last_used_at: '2022-11-15T20:22:51Z',
        last_used_from_addr: '192.0.2.255',
      },
      {
        id: 165433,
        name: 'mykey_2',
        created_at: '2022-11-15T20:12:36Z',
        created_by: {
          id: '629982cc-de05-43db-ae16-28f2399c4910',
          name: 'John Smith',
          image: 'http://link.to.image',
        },
        last_used_at: '2022-11-15T20:15:04Z',
        last_used_from_addr: '192.0.2.255',
      },
    ],
  }),
  revokeApiKeyParams: t.Object({
    key_id: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  }),
} as const

export type ApiKeysModel = {
  [k in keyof typeof ApiKeysModel]: UnwrapSchema<(typeof ApiKeysModel)[k]>
}
