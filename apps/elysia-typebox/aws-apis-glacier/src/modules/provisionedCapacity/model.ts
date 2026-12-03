import { t, type UnwrapSchema } from 'elysia'

export const ProvisionedCapacityModel = {
  ListProvisionedCapacityParams: t.Object({ accountId: t.String() }),
  ListProvisionedCapacityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PurchaseProvisionedCapacityParams: t.Object({ accountId: t.String() }),
  PurchaseProvisionedCapacityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ProvisionedCapacityModel = {
  [k in keyof typeof ProvisionedCapacityModel]: UnwrapSchema<(typeof ProvisionedCapacityModel)[k]>
}
