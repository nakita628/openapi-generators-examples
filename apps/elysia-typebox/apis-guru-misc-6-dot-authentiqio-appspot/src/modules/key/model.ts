import { t, type UnwrapSchema } from 'elysia'

export const KeyModel = {
  key_registerResponse201: t.Object({
    secret: t.Optional(t.String({ description: 'revoke key' })),
    status: t.Optional(t.String({ description: 'registered' })),
  }),
  key_revoke_nosecretQuery: t.Object({
    email: t.String(),
    phone: t.String(),
    code: t.Optional(t.String()),
  }),
  key_revoke_nosecretResponse200: t.Object({
    status: t.Optional(t.String({ description: 'pending or done' })),
  }),
  key_retrieveParams: t.Object({ PK: t.String() }),
  key_retrieveResponse200: t.Object(
    {
      since: t.Optional(t.Date()),
      status: t.Optional(t.String()),
      sub: t.Optional(t.String({ description: 'base64safe encoded public signing key' })),
    },
    { title: 'JWT' },
  ),
  key_bindParams: t.Object({ PK: t.String() }),
  key_bindResponse200: t.Object({ status: t.Optional(t.String({ description: 'confirmed' })) }),
  key_updateParams: t.Object({ PK: t.String() }),
  key_updateResponse200: t.Object({ status: t.Optional(t.String({ description: 'confirmed' })) }),
  key_revokeParams: t.Object({ PK: t.String() }),
  key_revokeQuery: t.Object({ secret: t.String() }),
  key_revokeResponse200: t.Object({ status: t.Optional(t.String({ description: 'done' })) }),
  headKeyByPKParams: t.Object({ PK: t.String() }),
} as const

export type KeyModel = { [k in keyof typeof KeyModel]: UnwrapSchema<(typeof KeyModel)[k]> }
