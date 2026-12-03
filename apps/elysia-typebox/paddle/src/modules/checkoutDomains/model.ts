import { t, type UnwrapSchema } from 'elysia'
import { CheckoutDomainSchema, MetaSchema, PaginatedMetaSchema } from '../../components/schemas'

export const CheckoutDomainsModel = {
  listCheckoutDomainsQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    domain: t.Optional(t.String()),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['pending_review', 'approved', 'rejected', 'in_review', 'action_required'], {
          description: 'Status filter for listing checkout domains.',
          default: undefined,
        }),
      ),
    ),
  }),
  listCheckoutDomainsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listCheckoutDomainsResponse200: t.Object({
    data: t.Array(CheckoutDomainSchema),
    meta: PaginatedMetaSchema,
  }),
  getCheckoutDomainParams: t.Object({ domain_id: t.String() }),
  getCheckoutDomainResponse200: t.Object({ data: CheckoutDomainSchema, meta: MetaSchema }),
  deleteCheckoutDomainParams: t.Object({ domain_id: t.String() }),
  verifyCheckoutDomainPaymentMethodParams: t.Object({ domain_id: t.String() }),
  verifyCheckoutDomainPaymentMethodResponse200: t.Object({
    data: CheckoutDomainSchema,
    meta: MetaSchema,
  }),
} as const

export type CheckoutDomainsModel = {
  [k in keyof typeof CheckoutDomainsModel]: UnwrapSchema<(typeof CheckoutDomainsModel)[k]>
}
