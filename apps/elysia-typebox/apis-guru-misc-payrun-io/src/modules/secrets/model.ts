import { t, type UnwrapSchema } from 'elysia'

export const SecretsModel = {
  GetApplicationSecretsHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PostApplicationSecretHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type SecretsModel = {
  [k in keyof typeof SecretsModel]: UnwrapSchema<(typeof SecretsModel)[k]>
}
