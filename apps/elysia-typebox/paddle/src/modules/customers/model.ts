import { t, type UnwrapSchema } from 'elysia'
import {
  AddressSchema,
  BusinessSchema,
  CreditBalanceSchema,
  CustomerSchema,
  CustomerAuthenticationTokenSchema,
  CustomerIncludesSchema,
  CustomerPaymentMethodSchema,
  CustomerPortalSessionSchema,
  MetaSchema,
  PaginatedMetaSchema,
} from '../../components/schemas'

export const CustomersModel = {
  listAddressesParams: t.Object({
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  listAddressesQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['active', 'archived'], {
          title: 'Status',
          description: 'Whether this entity can be used in Paddle.',
          default: undefined,
        }),
        { default: ['active'] },
      ),
    ),
    search: t.Optional(t.String({ maxLength: 100 })),
  }),
  listAddressesHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listAddressesResponse200: t.Object({ data: t.Array(AddressSchema), meta: PaginatedMetaSchema }),
  createAddressParams: t.Object({
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  createAddressResponse201: t.Object({ data: AddressSchema, meta: MetaSchema }),
  getAddressParams: t.Object({
    address_id: t.String(),
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  getAddressResponse200: t.Object({ data: AddressSchema, meta: MetaSchema }),
  updateAddressParams: t.Object({
    address_id: t.String(),
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  updateAddressResponse200: t.Object({ data: AddressSchema, meta: MetaSchema }),
  listBusinessesParams: t.Object({
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  listBusinessesQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['active', 'archived'], {
          title: 'Status',
          description: 'Whether this entity can be used in Paddle.',
          default: undefined,
        }),
        { default: ['active'] },
      ),
    ),
    search: t.Optional(t.String({ maxLength: 100 })),
  }),
  listBusinessesHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listBusinessesResponse200: t.Object({ data: t.Array(BusinessSchema), meta: PaginatedMetaSchema }),
  createBusinessParams: t.Object({
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  createBusinessResponse201: t.Object({ data: BusinessSchema, meta: MetaSchema }),
  getBusinessParams: t.Object({
    business_id: t.String(),
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  getBusinessResponse200: t.Object({ data: BusinessSchema, meta: MetaSchema }),
  updateBusinessParams: t.Object({
    business_id: t.String(),
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  updateBusinessResponse200: t.Object({ data: BusinessSchema, meta: MetaSchema }),
  listCustomersQuery: t.Object({
    id: t.Optional(t.Array(t.String())),
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    email: t.Optional(t.Array(t.String(), { maxItems: 100 })),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    status: t.Optional(
      t.Array(
        t.UnionEnum(['active', 'archived'], {
          title: 'Status',
          description: 'Whether this entity can be used in Paddle.',
          default: undefined,
        }),
        { default: ['active'] },
      ),
    ),
    search: t.Optional(t.String({ maxLength: 100 })),
  }),
  listCustomersHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listCustomersResponse200: t.Object({ data: t.Array(CustomerSchema), meta: PaginatedMetaSchema }),
  createCustomerResponse201: t.Object({ data: CustomerSchema, meta: MetaSchema }),
  getCustomerParams: t.Object({
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  getCustomerResponse200: t.Object({ data: CustomerIncludesSchema, meta: MetaSchema }),
  updateCustomerParams: t.Object({
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  updateCustomerResponse200: t.Object({ data: CustomerSchema, meta: MetaSchema }),
  listCreditBalancesParams: t.Object({
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  listCreditBalancesQuery: t.Object({ currency_code: t.Optional(t.Array(t.String())) }),
  listCreditBalancesResponse200: t.Object({ data: t.Array(CreditBalanceSchema), meta: MetaSchema }),
  generateCustomerAuthenticationTokenParams: t.Object({
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  generateCustomerAuthenticationTokenResponse200: t.Object({
    data: CustomerAuthenticationTokenSchema,
    meta: MetaSchema,
  }),
  createCustomerPortalSessionParams: t.Object({
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  createCustomerPortalSessionResponse201: t.Object({
    data: CustomerPortalSessionSchema,
    meta: MetaSchema,
  }),
  listCustomerPaymentMethodsParams: t.Object({
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
  }),
  listCustomerPaymentMethodsQuery: t.Object({
    after: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ maximum: 200, default: 50 })),
    address_id: t.Optional(t.Array(t.String())),
    order_by: t.Optional(t.String({ default: 'id[DESC]' })),
    supports_checkout: t.Optional(t.Boolean()),
  }),
  listCustomerPaymentMethodsHeaders: t.Object({ 'skip-count': t.Optional(t.String()) }),
  listCustomerPaymentMethodsResponse200: t.Object({
    data: t.Array(CustomerPaymentMethodSchema),
    meta: PaginatedMetaSchema,
  }),
  getCustomerPaymentMethodParams: t.Object({
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
    payment_method_id: t.String(),
  }),
  getCustomerPaymentMethodResponse200: t.Object({
    data: CustomerPaymentMethodSchema,
    meta: MetaSchema,
  }),
  deleteCustomerPaymentMethodParams: t.Object({
    customer_id: t.String({
      pattern: '^ctm_[a-z\\d]{26}$',
      examples: ['ctm_01grnn4zta5a1mf02jjze7y2ys'],
      title: 'Customer ID',
      description: 'Unique Paddle ID for this customer entity, prefixed with `ctm_`.',
    }),
    payment_method_id: t.String(),
  }),
} as const

export type CustomersModel = {
  [k in keyof typeof CustomersModel]: UnwrapSchema<(typeof CustomersModel)[k]>
}
