import { t, type UnwrapSchema } from 'elysia'

export const PolicyPrincipalsXAmznIotPolicyModel = {
  ListPolicyPrincipalsQuery: t.Object({
    marker: t.Optional(t.String({ pattern: '[A-Za-z0-9+/]+={0,2}', maxLength: 1024 })),
    pageSize: t.Optional(t.Integer({ minimum: 1, maximum: 250 })),
    isAscendingOrder: t.Optional(t.Boolean()),
  }),
  ListPolicyPrincipalsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amzn-iot-policy': t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
  }),
} as const

export type PolicyPrincipalsXAmznIotPolicyModel = {
  [k in keyof typeof PolicyPrincipalsXAmznIotPolicyModel]: UnwrapSchema<
    (typeof PolicyPrincipalsXAmznIotPolicyModel)[k]
  >
}
