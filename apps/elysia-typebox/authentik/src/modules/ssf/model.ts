import { t, type UnwrapSchema } from 'elysia'

export const SsfModel = {
  ssf_streams_listQuery: t.Object({
    delivery_method: t.Optional(
      t.UnionEnum(
        [
          'https://schemas.openid.net/secevent/risc/delivery-method/push',
          'https://schemas.openid.net/secevent/risc/delivery-method/poll',
          'urn:ietf:rfc:8935',
          'urn:ietf:rfc:8936',
        ],
        { default: undefined },
      ),
    ),
    endpoint_url: t.Optional(t.String()),
    ordering: t.Optional(t.String()),
    page: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    provider: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
  }),
  ssf_streams_retrieveParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
  ssf_streams_destroyParams: t.Object({ uuid: t.String({ format: 'uuid' }) }),
} as const

export type SsfModel = { [k in keyof typeof SsfModel]: UnwrapSchema<(typeof SsfModel)[k]> }
