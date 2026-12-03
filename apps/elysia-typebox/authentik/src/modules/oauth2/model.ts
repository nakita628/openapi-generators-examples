import { t, type UnwrapSchema } from 'elysia'
import { UsedBySchema } from '../../components/schemas'

export const Oauth2Model = {
  oauth2_access_tokens_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    provider: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  oauth2_access_tokens_retrieveParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  oauth2_access_tokens_destroyParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  oauth2_access_tokens_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  oauth2_access_tokens_used_by_listResponse200: t.Array(UsedBySchema),
  oauth2_authorization_codes_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    provider: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  oauth2_authorization_codes_retrieveParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  oauth2_authorization_codes_destroyParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  oauth2_authorization_codes_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  oauth2_authorization_codes_used_by_listResponse200: t.Array(UsedBySchema),
  oauth2_refresh_tokens_listQuery: t.Object({
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    provider: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    user: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  }),
  oauth2_refresh_tokens_retrieveParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  oauth2_refresh_tokens_destroyParams: t.Object({ id: t.Integer({ maximum: 9007199254740991 }) }),
  oauth2_refresh_tokens_used_by_listParams: t.Object({
    id: t.Integer({ maximum: 9007199254740991 }),
  }),
  oauth2_refresh_tokens_used_by_listResponse200: t.Array(UsedBySchema),
} as const

export type Oauth2Model = { [k in keyof typeof Oauth2Model]: UnwrapSchema<(typeof Oauth2Model)[k]> }
