import { t, type UnwrapSchema } from 'elysia'

export const CredentialsModel = {
  listCredentialsQuery: t.Object({
    max_results: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 1000 })),
    page_token: t.Optional(t.String()),
    purpose: t.Optional(t.Literal('STORAGE')),
  }),
  getCredentialParams: t.Object({ name: t.String() }),
  deleteCredentialParams: t.Object({ name: t.String() }),
  deleteCredentialQuery: t.Object({ force: t.Optional(t.Boolean()) }),
  deleteCredentialResponse200: t.Unknown(),
  updateCredentialParams: t.Object({ name: t.String() }),
} as const

export type CredentialsModel = {
  [k in keyof typeof CredentialsModel]: UnwrapSchema<(typeof CredentialsModel)[k]>
}
