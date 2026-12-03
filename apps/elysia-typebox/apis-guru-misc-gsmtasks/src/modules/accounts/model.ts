import { t, type UnwrapSchema } from 'elysia'

export const AccountsModel = {
  accounts_listQuery: t.Object({
    created_at__date: t.Optional(t.Date()),
    created_at__date_or_isnull: t.Optional(t.Date()),
    created_at__gt: t.Optional(t.String()),
    created_at__gt_or_isnull: t.Optional(t.String()),
    created_at__gte: t.Optional(t.String()),
    created_at__gte_or_isnull: t.Optional(t.String()),
    created_at__lt: t.Optional(t.String()),
    created_at__lt_or_isnull: t.Optional(t.String()),
    created_at__lte: t.Optional(t.String()),
    created_at__lte_or_isnull: t.Optional(t.String()),
    cursor: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
    page_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    search: t.Optional(t.String()),
    updated_at__date: t.Optional(t.Date()),
    updated_at__date_or_isnull: t.Optional(t.Date()),
    updated_at__gt: t.Optional(t.String()),
    updated_at__gt_or_isnull: t.Optional(t.String()),
    updated_at__gte: t.Optional(t.String()),
    updated_at__gte_or_isnull: t.Optional(t.String()),
    updated_at__lt: t.Optional(t.String()),
    updated_at__lt_or_isnull: t.Optional(t.String()),
    updated_at__lte: t.Optional(t.String()),
    updated_at__lte_or_isnull: t.Optional(t.String()),
  }),
  accounts_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_partial_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_partial_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_braintree_customer_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_braintree_customer_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_change_owner_createParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_change_owner_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_managers_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_managers_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_managers_createParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_managers_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_managers_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_managers_destroyQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_stripe_attach_payment_method_updateParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  accounts_stripe_attach_payment_method_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_stripe_create_setup_intent_updateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_stripe_create_setup_intent_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_stripe_create_setup_intent_createParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_stripe_create_setup_intent_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_stripe_detach_payment_method_updateParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  accounts_stripe_detach_payment_method_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_stripe_get_payment_method_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_stripe_get_payment_method_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_stripe_get_setup_attempt_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_stripe_get_setup_attempt_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_stripe_get_setup_intent_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_stripe_get_setup_intent_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_stripe_payment_methods_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_stripe_payment_methods_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_stripe_set_default_payment_method_updateParams: t.Object({
    id: t.String({ format: 'uuid' }),
  }),
  accounts_stripe_set_default_payment_method_updateQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_stripe_setup_intents_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_stripe_setup_intents_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_workers_retrieveParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_workers_retrieveQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_workers_createParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_workers_createQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
  accounts_workers_destroyParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  accounts_workers_destroyQuery: t.Object({
    format: t.Optional(t.UnionEnum(['json', 'xlsx'], { default: undefined })),
  }),
} as const

export type AccountsModel = {
  [k in keyof typeof AccountsModel]: UnwrapSchema<(typeof AccountsModel)[k]>
}
