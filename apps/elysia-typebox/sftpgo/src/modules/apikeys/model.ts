import { t, type UnwrapSchema } from 'elysia'
import { APIKeySchema } from '../../components/schemas'

export const ApikeysModel = {
  get_api_keysQuery: t.Object({
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 100 })),
    order: t.Optional(t.UnionEnum(['ASC', 'DESC'], { example: 'ASC', default: undefined })),
  }),
  get_api_keysResponse200: t.Array(APIKeySchema),
  add_api_keyResponse201: t.Object({
    mesage: t.Optional(
      t.String({
        example: 'API key created. This is the only time the API key is visible, please save it.',
      }),
    ),
    key: t.Optional(t.String({ description: 'generated API key' })),
  }),
  get_api_key_by_idParams: t.Object({ id: t.String() }),
  update_api_keyParams: t.Object({ id: t.String() }),
  delete_api_keyParams: t.Object({ id: t.String() }),
} as const

export type ApikeysModel = {
  [k in keyof typeof ApikeysModel]: UnwrapSchema<(typeof ApikeysModel)[k]>
}
