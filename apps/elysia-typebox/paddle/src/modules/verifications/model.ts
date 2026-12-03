import { t, type UnwrapSchema } from 'elysia'
import { MetaSchema, PaginatedMetaSchema, VerificationSchema } from '../../components/schemas'

export const VerificationsModel = {
  listVerificationsQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    verification_type: t.Optional(
      t.UnionEnum(['onboarding', 'domain'], {
        title: 'Verification type',
        description: 'Type of verification.',
        default: undefined,
      }),
    ),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
  }),
  listVerificationsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listVerificationsResponse200: t.Object({
    data: t.Array(VerificationSchema),
    meta: PaginatedMetaSchema,
  }),
  getVerificationParams: t.Object({
    verification_id: t.String({
      pattern: '^slrvrf_[a-z\\d]{26}$',
      examples: ['slrvrf_01gjn16x6xxb6vkznqwfphthxb'],
      title: 'Verification ID',
      description: 'Unique Paddle ID for this verification entity, prefixed with `slrvrf_`.',
    }),
  }),
  getVerificationResponse200: t.Object({ data: VerificationSchema, meta: MetaSchema }),
} as const

export type VerificationsModel = {
  [k in keyof typeof VerificationsModel]: UnwrapSchema<(typeof VerificationsModel)[k]>
}
