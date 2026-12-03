import { t, type UnwrapSchema } from 'elysia'
import { APIKeyModelSchema } from '../../components/schemas'

export const AuthModel = {
  post_authHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_api_keys_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_api_keys_resourceResponse200: t.Array(APIKeyModelSchema),
  post_api_keys_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_api_keys_inbox_resourceParams: t.Object({ inbox_id: t.String() }),
  get_api_keys_inbox_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_api_keys_inbox_resourceResponse200: t.Array(APIKeyModelSchema),
  post_api_keys_inbox_resourceParams: t.Object({ inbox_id: t.String() }),
  post_api_keys_inbox_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  get_api_key_resourceParams: t.Object({ key: t.String() }),
  get_api_key_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  delete_api_key_resourceParams: t.Object({ key: t.String() }),
  patch_api_key_resourceParams: t.Object({ key: t.String() }),
  patch_api_key_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  post_ephemeral_token_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  post_get_jwt_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
  post_token_resourceHeaders: t.Object({ 'x-fields': t.Optional(t.String()) }),
} as const

export type AuthModel = { [k in keyof typeof AuthModel]: UnwrapSchema<(typeof AuthModel)[k]> }
