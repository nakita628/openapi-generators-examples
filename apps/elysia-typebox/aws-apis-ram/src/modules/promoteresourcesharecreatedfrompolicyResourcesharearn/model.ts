import { t, type UnwrapSchema } from 'elysia'

export const PromoteresourcesharecreatedfrompolicyResourcesharearnModel = {
  PromoteResourceShareCreatedFromPolicyQuery: t.Object({ resourceShareArn: t.String() }),
  PromoteResourceShareCreatedFromPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PromoteresourcesharecreatedfrompolicyResourcesharearnModel = {
  [k in keyof typeof PromoteresourcesharecreatedfrompolicyResourcesharearnModel]: UnwrapSchema<
    (typeof PromoteresourcesharecreatedfrompolicyResourcesharearnModel)[k]
  >
}
