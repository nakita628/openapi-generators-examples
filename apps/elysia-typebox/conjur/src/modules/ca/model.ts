import { t, type UnwrapSchema } from 'elysia'

export const CaModel = {
  signParams: t.Object({
    account: t.String({
      pattern: '^[^ :]+$',
      minLength: 1,
      example: 'default',
      description: 'Conjur account name',
    }),
    service_id: t.String({ minLength: 1, example: 'ca-service' }),
  }),
  signHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
    accept: t.Optional(t.String({ minLength: 1, example: 'application/x-pem-file' })),
  }),
  signBody: t.Object({ csr: t.String(), ttl: t.String() }),
  signResponse201: t.Object({ certificate: t.Optional(t.String()) }),
} as const

export type CaModel = { [k in keyof typeof CaModel]: UnwrapSchema<(typeof CaModel)[k]> }
