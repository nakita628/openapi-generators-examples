import { t, type UnwrapSchema } from 'elysia'
import { BundleDownloadEntitySchema } from '../../components/schemas'

export const BundleDownloadsModel = {
  GetBundleDownloadsQuery: t.Object({
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
    bundle_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    bundle_registration_id: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
  }),
  GetBundleDownloadsResponse200: t.Array(BundleDownloadEntitySchema),
} as const

export type BundleDownloadsModel = {
  [k in keyof typeof BundleDownloadsModel]: UnwrapSchema<(typeof BundleDownloadsModel)[k]>
}
