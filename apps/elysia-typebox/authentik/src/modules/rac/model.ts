import { t, type UnwrapSchema } from 'elysia'
import { UsedBySchema } from '../../components/schemas'

export const RacModel = {
  rac_connection_tokens_listQuery: t.Object({
    device: t.Optional(t.String({ format: 'uuid' })),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    provider: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    session__user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  rac_connection_tokens_retrieveParams: t.Object({
    connection_token_uuid: t.String({ format: 'uuid' }),
  }),
  rac_connection_tokens_updateParams: t.Object({
    connection_token_uuid: t.String({ format: 'uuid' }),
  }),
  rac_connection_tokens_destroyParams: t.Object({
    connection_token_uuid: t.String({ format: 'uuid' }),
  }),
  rac_connection_tokens_partial_updateParams: t.Object({
    connection_token_uuid: t.String({ format: 'uuid' }),
  }),
  rac_connection_tokens_used_by_listParams: t.Object({
    connection_token_uuid: t.String({ format: 'uuid' }),
  }),
  rac_connection_tokens_used_by_listResponse200: t.Array(UsedBySchema),
  rac_devices_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    provider: t.Integer({ maximum: 9007199254740991 }),
    search: t.Optional(t.String()),
  }),
} as const

export type RacModel = { [k in keyof typeof RacModel]: UnwrapSchema<(typeof RacModel)[k]> }
