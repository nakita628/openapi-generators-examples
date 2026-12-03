import { t, type UnwrapSchema } from 'elysia'

export const PrincipalsModel = {
  ListPrincipalThingsQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
  }),
  ListPrincipalThingsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-principal': t.String(),
  }),
} as const

export type PrincipalsModel = {
  [k in keyof typeof PrincipalsModel]: UnwrapSchema<(typeof PrincipalsModel)[k]>
}
