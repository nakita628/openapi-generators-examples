import { t, type UnwrapSchema } from 'elysia'
import { BundleRegistrationEntitySchema } from '../../components/schemas'

export const BundleRegistrationsModel = {
  GetBundleRegistrationsQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    bundle_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  GetBundleRegistrationsResponse200: t.Array(BundleRegistrationEntitySchema),
} as const

export type BundleRegistrationsModel = {
  [k in keyof typeof BundleRegistrationsModel]: UnwrapSchema<(typeof BundleRegistrationsModel)[k]>
}
