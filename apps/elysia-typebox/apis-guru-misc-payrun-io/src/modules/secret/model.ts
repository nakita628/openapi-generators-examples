import { t, type UnwrapSchema } from 'elysia'

export const SecretModel = {
  GetApplicationSecretParams: t.Object({ SecretId: t.String() }),
  GetApplicationSecretHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  PutApplicationSecretParams: t.Object({ SecretId: t.String() }),
  PutApplicationSecretHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
  DeleteApplicationSecretParams: t.Object({ SecretId: t.String() }),
  DeleteApplicationSecretHeaders: t.Object({
    authorization: t.String({ default: 'Auto' }),
    'api-version': t.String({ default: 'default' }),
  }),
} as const

export type SecretModel = { [k in keyof typeof SecretModel]: UnwrapSchema<(typeof SecretModel)[k]> }
