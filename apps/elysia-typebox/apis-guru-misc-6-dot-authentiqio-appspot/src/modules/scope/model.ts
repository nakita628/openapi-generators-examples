import { t, type UnwrapSchema } from 'elysia'

export const ScopeModel = {
  sign_requestQuery: t.Object({ test: t.Optional(t.Integer({ maximum: 9007199254740991 })) }),
  sign_requestResponse201: t.Object({
    job: t.Optional(t.String({ description: '20-character ID' })),
    status: t.Optional(t.String({ description: 'waiting' })),
  }),
  sign_retrieveParams: t.Object({ job: t.String() }),
  sign_retrieveResponse200: t.Object(
    {
      exp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      field: t.Optional(t.String()),
      sub: t.Optional(t.String({ description: 'base64safe encoded public signing key' })),
    },
    { title: 'JWT' },
  ),
  sign_updateParams: t.Object({ job: t.String() }),
  sign_confirmParams: t.Object({ job: t.String() }),
  sign_confirmResponse202: t.Object({ status: t.Optional(t.String({ description: 'confirmed' })) }),
  sign_deleteParams: t.Object({ job: t.String() }),
  sign_deleteResponse200: t.Object({ status: t.Optional(t.String({ description: 'done' })) }),
  sign_retrieve_headParams: t.Object({ job: t.String() }),
} as const

export type ScopeModel = { [k in keyof typeof ScopeModel]: UnwrapSchema<(typeof ScopeModel)[k]> }
