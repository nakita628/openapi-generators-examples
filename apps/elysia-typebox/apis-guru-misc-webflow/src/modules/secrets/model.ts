import { t, type UnwrapSchema } from 'elysia'

export const SecretsModel = {
  getSecretsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.String()),
  }),
  postSecretsHeaders: t.Object({ 'content-type': t.String() }),
  deleteSecretsBySecretIdParams: t.Object({ secretId: t.String() }),
  optionsSecretsBySecretIdParams: t.Object({ secretId: t.String() }),
  patchSecretsBySecretIdParams: t.Object({ secretId: t.String() }),
  patchSecretsBySecretIdHeaders: t.Object({ 'content-type': t.String() }),
} as const

export type SecretsModel = {
  [k in keyof typeof SecretsModel]: UnwrapSchema<(typeof SecretsModel)[k]>
}
