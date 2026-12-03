import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AddonCreateSchema,
  AddonOrderBySchema,
  AddonReplaceUpdateSchema,
  AddonStatusSchema,
  AppReplaceUpdateSchema,
  AppTypeSchema,
  BillingProfileCreateSchema,
  BillingProfileCustomerOverrideCreateSchema,
  BillingProfileCustomerOverrideExpandSchema,
  BillingProfileCustomerOverrideOrderBySchema,
  BillingProfileExpandSchema,
  BillingProfileOrderBySchema,
  BillingProfileReplaceUpdateWithWorkflowSchema,
  CreateStripeCheckoutSessionRequestSchema,
  CreateStripeCustomerPortalSessionParamsSchema,
  CurrencyCodeSchema,
  CustomInvoicingDraftSynchronizedRequestSchema,
  CustomInvoicingFinalizedRequestSchema,
  CustomInvoicingUpdatePaymentStatusRequestSchema,
  CustomerAppDataCreateOrUpdateItemSchema,
  CustomerCreateSchema,
  CustomerExpandSchema,
  CustomerOrderBySchema,
  CustomerReplaceUpdateSchema,
  CustomerSubscriptionOrderBySchema,
  EntitlementCreateInputsSchema,
  EntitlementGrantCreateInputSchema,
  EntitlementGrantCreateInputV2Schema,
  EntitlementOrderBySchema,
  EntitlementTypeSchema,
  EntitlementV2CreateInputsSchema,
  FeatureCreateInputsSchema,
  FeatureOrderBySchema,
  GrantOrderBySchema,
  IngestEventsBodySchema,
  InvoiceExpandSchema,
  InvoiceOrderBySchema,
  InvoicePendingLineCreateInputSchema,
  InvoicePendingLinesActionInputSchema,
  InvoiceReplaceUpdateSchema,
  InvoiceSimulationInputSchema,
  InvoiceStatusSchema,
  MarketplaceInstallRequestPayloadSchema,
  MeterCreateSchema,
  MeterOrderBySchema,
  MeterQueryRequestSchema,
  MeterUpdateSchema,
  NotificationChannelCreateRequestSchema,
  NotificationChannelOrderBySchema,
  NotificationEventOrderBySchema,
  NotificationEventResendRequestSchema,
  NotificationRuleCreateRequestSchema,
  NotificationRuleOrderBySchema,
  OAuth2AuthorizationCodeGrantErrorTypeSchema,
  PlanAddonCreateSchema,
  PlanAddonOrderBySchema,
  PlanAddonReplaceUpdateSchema,
  PlanCreateSchema,
  PlanOrderBySchema,
  PlanReplaceUpdateSchema,
  PlanStatusSchema,
  PortalTokenSchema,
  ResetEntitlementUsageInputSchema,
  SortOrderSchema,
  StripeAPIKeyInputSchema,
  StripeCustomerAppDataBaseSchema,
  StripeWebhookEventSchema,
  SubjectUpsertSchema,
  SubscriptionAddonCreateSchema,
  SubscriptionAddonUpdateSchema,
  SubscriptionChangeSchema,
  SubscriptionCreateSchema,
  SubscriptionEditSchema,
  SubscriptionStatusSchema,
  SubscriptionTimingSchema,
  ULIDOrExternalKeySchema,
  VoidInvoiceActionInputSchema,
  WindowSizeSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/addons',
    tbValidator(
      'query',
      Type.Object({
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        id: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
          ),
        ),
        key: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
              minLength: 1,
              maxLength: 64,
              description: 'A key is a unique string that is used to identify a resource.',
            }),
          ),
        ),
        keyVersion: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
        ),
        status: Type.Optional(Type.Array(AddonStatusSchema)),
        currency: Type.Optional(Type.Array(CurrencyCodeSchema)),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(AddonOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/addons', tbValidator('json', AddonCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/addons/:addonId',
    tbValidator(
      'param',
      Type.Object({
        addonId: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        includeLatest: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/addons/:addonId',
    tbValidator(
      'param',
      Type.Object({
        addonId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', AddonReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/addons/:addonId',
    tbValidator(
      'param',
      Type.Object({
        addonId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/addons/:addonId/archive',
    tbValidator(
      'param',
      Type.Object({
        addonId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/addons/:addonId/publish',
    tbValidator(
      'param',
      Type.Object({
        addonId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apps',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/draft/synchronized',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', CustomInvoicingDraftSynchronizedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/issuing/synchronized',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', CustomInvoicingFinalizedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/custom-invoicing/:invoiceId/payment/status',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', CustomInvoicingUpdatePaymentStatusRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/apps/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/apps/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', AppReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/apps/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/apps/:id/stripe/api-key',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', StripeAPIKeyInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/apps/:id/stripe/webhook',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', StripeWebhookEventSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/customers',
    tbValidator(
      'query',
      Type.Object({
        billingProfile: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
          ),
        ),
        customersWithoutPinnedProfile: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeAllCustomers: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'true',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        customerId: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
          ),
        ),
        customerName: Type.Optional(Type.String()),
        customerKey: Type.Optional(Type.String()),
        customerPrimaryEmail: Type.Optional(Type.String()),
        expand: Type.Optional(Type.Array(BillingProfileCustomerOverrideExpandSchema)),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(BillingProfileCustomerOverrideOrderBySchema),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/customers/:customerId',
    tbValidator(
      'param',
      Type.Object({
        customerId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.Array(BillingProfileCustomerOverrideExpandSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/customers/:customerId',
    tbValidator(
      'param',
      Type.Object({
        customerId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', BillingProfileCustomerOverrideCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/customers/:customerId',
    tbValidator(
      'param',
      Type.Object({
        customerId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/customers/:customerId/invoices/pending-lines',
    tbValidator(
      'param',
      Type.Object({
        customerId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', InvoicePendingLineCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/customers/:customerId/invoices/simulate',
    tbValidator(
      'param',
      Type.Object({
        customerId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', InvoiceSimulationInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/invoices',
    tbValidator(
      'query',
      Type.Object({
        statuses: Type.Optional(Type.Array(InvoiceStatusSchema)),
        extendedStatuses: Type.Optional(Type.Array(Type.String())),
        issuedAfter: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        issuedBefore: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        periodStartAfter: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        periodStartBefore: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        createdAfter: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        createdBefore: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        expand: Type.Optional(Type.Array(InvoiceExpandSchema)),
        customers: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
          ),
        ),
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(InvoiceOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/invoice',
    tbValidator('json', InvoicePendingLinesActionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/invoices/:invoiceId',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        expand: Type.Optional(Type.Array(InvoiceExpandSchema, { default: ['lines'] })),
        includeDeletedLines: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/invoices/:invoiceId',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', InvoiceReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/invoices/:invoiceId',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/advance',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/approve',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/retry',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/snapshot-quantities',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/taxes/recalculate',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/billing/invoices/:invoiceId/void',
    tbValidator(
      'param',
      Type.Object({
        invoiceId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', VoidInvoiceActionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/billing/profiles',
    tbValidator(
      'query',
      Type.Object({
        includeArchived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        expand: Type.Optional(Type.Array(BillingProfileExpandSchema)),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(BillingProfileOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/billing/profiles', tbValidator('json', BillingProfileCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/billing/profiles/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({ expand: Type.Optional(Type.Array(BillingProfileExpandSchema)) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/billing/profiles/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', BillingProfileReplaceUpdateWithWorkflowSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/billing/profiles/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(CustomerOrderBySchema),
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        key: Type.Optional(Type.String()),
        name: Type.Optional(Type.String()),
        primaryEmail: Type.Optional(Type.String()),
        subject: Type.Optional(Type.String()),
        planKey: Type.Optional(Type.String()),
        expand: Type.Optional(Type.Array(CustomerExpandSchema)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/customers', tbValidator('json', CustomerCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/customers/:customerIdOrKey',
    tbValidator('param', Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    tbValidator('query', Type.Object({ expand: Type.Optional(Type.Array(CustomerExpandSchema)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey',
    tbValidator('param', Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    tbValidator('json', CustomerReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customers/:customerIdOrKey',
    tbValidator('param', Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/access',
    tbValidator('param', Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/apps',
    tbValidator('param', Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        type: Type.Optional(AppTypeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey/apps',
    tbValidator('param', Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    tbValidator('json', Type.Array(CustomerAppDataCreateOrUpdateItemSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customers/:customerIdOrKey/apps/:appId',
    tbValidator(
      'param',
      Type.Object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        appId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/entitlements/:featureKey/value',
    tbValidator(
      'param',
      Type.Object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        featureKey: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        time: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/stripe',
    tbValidator('param', Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customers/:customerIdOrKey/stripe',
    tbValidator('param', Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    tbValidator('json', StripeCustomerAppDataBaseSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/customers/:customerIdOrKey/stripe/portal',
    tbValidator('param', Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    tbValidator('json', CreateStripeCustomerPortalSessionParamsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customers/:customerIdOrKey/subscriptions',
    tbValidator('param', Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(Type.Array(SubscriptionStatusSchema)),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(CustomerSubscriptionOrderBySchema),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/debug/metrics', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/entitlements',
    tbValidator(
      'query',
      Type.Object({
        feature: Type.Optional(Type.Array(Type.String())),
        subject: Type.Optional(Type.Array(Type.String())),
        entitlementType: Type.Optional(Type.Array(EntitlementTypeSchema)),
        excludeInactive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(EntitlementOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/entitlements/:entitlementId',
    tbValidator(
      'param',
      Type.Object({
        entitlementId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/events',
    tbValidator(
      'query',
      Type.Object({
        clientId: Type.Optional(Type.String({ minLength: 1, maxLength: 36 })),
        ingestedAtFrom: Type.Optional(Type.String({ format: 'date-time' })),
        ingestedAtTo: Type.Optional(Type.String({ format: 'date-time' })),
        id: Type.Optional(Type.String()),
        subject: Type.Optional(Type.String()),
        customerId: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
          ),
        ),
        from: Type.Optional(Type.String({ format: 'date-time' })),
        to: Type.Optional(Type.String({ format: 'date-time' })),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/events', tbValidator('json', IngestEventsBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/features',
    tbValidator(
      'query',
      Type.Object({
        meterSlug: Type.Optional(Type.Array(Type.String())),
        includeArchived: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(FeatureOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/features', tbValidator('json', FeatureCreateInputsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/features/:featureId',
    tbValidator('param', Type.Object({ featureId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/features/:featureId',
    tbValidator('param', Type.Object({ featureId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/grants',
    tbValidator(
      'query',
      Type.Object({
        feature: Type.Optional(Type.Array(Type.String())),
        subject: Type.Optional(Type.Array(Type.String())),
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(GrantOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/grants/:grantId',
    tbValidator('param', Type.Object({ grantId: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        at: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/info/currencies', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/info/progress/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type',
    tbValidator('param', Type.Object({ type: AppTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/marketplace/listings/:type/install',
    tbValidator('param', Type.Object({ type: AppTypeSchema })),
    tbValidator('json', MarketplaceInstallRequestPayloadSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/marketplace/listings/:type/install/apikey',
    tbValidator('param', Type.Object({ type: AppTypeSchema })),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description:
              "Name of the application to install.\n\nIf name is not provided defaults to the marketplace listing's name.",
          }),
        ),
        createBillingProfile: Type.Optional(
          Type.Boolean({
            description:
              'If true, a billing profile will be created for the app.\nThe Stripe app will be also set as the default billing profile if the current default is a Sandbox app.\nCustom Invoicing apps use the Auto Collection preset with an OpenMeter supplier\nin the US (postal code 94114), without replacing the default profile.',
            default: true,
          }),
        ),
        apiKey: Type.String({
          description: 'The API key for the provider.\nFor example, the Stripe API key.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type/install/oauth2',
    tbValidator('param', Type.Object({ type: AppTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/marketplace/listings/:type/install/oauth2/authorize',
    tbValidator('param', Type.Object({ type: AppTypeSchema })),
    tbValidator(
      'query',
      Type.Object({
        state: Type.Optional(Type.String()),
        code: Type.Optional(Type.String()),
        error: Type.Optional(OAuth2AuthorizationCodeGrantErrorTypeSchema),
        error_description: Type.Optional(Type.String()),
        error_uri: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(MeterOrderBySchema),
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/meters', tbValidator('json', MeterCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/meters/:meterIdOrSlug',
    tbValidator(
      'param',
      Type.Object({
        meterIdOrSlug: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/meters/:meterIdOrSlug',
    tbValidator(
      'param',
      Type.Object({
        meterIdOrSlug: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator('json', MeterUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/meters/:meterIdOrSlug',
    tbValidator(
      'param',
      Type.Object({
        meterIdOrSlug: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/group-by/:groupByKey/values',
    tbValidator(
      'param',
      Type.Object({
        meterIdOrSlug: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
        groupByKey: Type.String(),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/query',
    tbValidator(
      'param',
      Type.Object({
        meterIdOrSlug: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clientId: Type.Optional(Type.String({ minLength: 1, maxLength: 36 })),
        from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        windowSize: Type.Optional(WindowSizeSchema),
        windowTimeZone: Type.Optional(Type.String({ default: 'UTC' })),
        subject: Type.Optional(Type.Array(Type.String())),
        filterCustomerId: Type.Optional(Type.Array(Type.String(), { maxItems: 100 })),
        filterGroupBy: Type.Optional(Type.Record(Type.String(), Type.String())),
        groupBy: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/meters/:meterIdOrSlug/query',
    tbValidator(
      'param',
      Type.Object({
        meterIdOrSlug: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator('json', MeterQueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/meters/:meterIdOrSlug/subjects',
    tbValidator(
      'param',
      Type.Object({
        meterIdOrSlug: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/channels',
    tbValidator(
      'query',
      Type.Object({
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeDisabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(NotificationChannelOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/channels',
    tbValidator('json', NotificationChannelCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/channels/:channelId',
    tbValidator(
      'param',
      Type.Object({
        channelId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/notification/channels/:channelId',
    tbValidator(
      'param',
      Type.Object({
        channelId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', NotificationChannelCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/notification/channels/:channelId',
    tbValidator(
      'param',
      Type.Object({
        channelId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/events',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        feature: Type.Optional(Type.Array(Type.String())),
        subject: Type.Optional(Type.Array(Type.String())),
        rule: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
          ),
        ),
        channel: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(NotificationEventOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/events/:eventId',
    tbValidator('param', Type.Object({ eventId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/events/:eventId/resend',
    tbValidator(
      'param',
      Type.Object({
        eventId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', NotificationEventResendRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/rules',
    tbValidator(
      'query',
      Type.Object({
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        includeDisabled: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        feature: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
              minLength: 1,
              maxLength: 64,
              description:
                'ULID (Universally Unique Lexicographically Sortable Identifier).\nA key is a unique string that is used to identify a resource.\n\nTODO: this is a temporary solution to support both ULID and Key in the same spec for codegen.',
            }),
          ),
        ),
        channel: Type.Optional(Type.Array(Type.String())),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(NotificationRuleOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/rules',
    tbValidator('json', NotificationRuleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/rules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/notification/rules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', NotificationRuleCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/notification/rules/:ruleId',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/rules/:ruleId/test',
    tbValidator(
      'param',
      Type.Object({
        ruleId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans',
    tbValidator(
      'query',
      Type.Object({
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        id: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
          ),
        ),
        key: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
              minLength: 1,
              maxLength: 64,
              description: 'A key is a unique string that is used to identify a resource.',
            }),
          ),
        ),
        keyVersion: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
        ),
        status: Type.Optional(Type.Array(PlanStatusSchema)),
        currency: Type.Optional(Type.Array(CurrencyCodeSchema)),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(PlanOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/plans', tbValidator('json', PlanCreateSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/plans/:planIdOrKey/next',
    tbValidator(
      'param',
      Type.Object({
        planIdOrKey: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId',
    tbValidator(
      'param',
      Type.Object({
        planId: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        includeLatest: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plans/:planId',
    tbValidator(
      'param',
      Type.Object({
        planId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', PlanReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/plans/:planId',
    tbValidator(
      'param',
      Type.Object({
        planId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId/addons',
    tbValidator(
      'param',
      Type.Object({
        planId: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        id: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
              description: 'ULID (Universally Unique Lexicographically Sortable Identifier).',
              examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
            }),
          ),
        ),
        key: Type.Optional(
          Type.Array(
            Type.String({
              pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
              minLength: 1,
              maxLength: 64,
              description: 'A key is a unique string that is used to identify a resource.',
            }),
          ),
        ),
        keyVersion: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(PlanAddonOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/addons',
    tbValidator(
      'param',
      Type.Object({
        planId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', PlanAddonCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/plans/:planId/addons/:planAddonId',
    tbValidator(
      'param',
      Type.Object({
        planId: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
        planAddonId: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/plans/:planId/addons/:planAddonId',
    tbValidator(
      'param',
      Type.Object({
        planId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
        planAddonId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', PlanAddonReplaceUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/plans/:planId/addons/:planAddonId',
    tbValidator(
      'param',
      Type.Object({
        planId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
        planAddonId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/archive',
    tbValidator(
      'param',
      Type.Object({
        planId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/plans/:planId/publish',
    tbValidator(
      'param',
      Type.Object({
        planId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/portal/meters/:meterSlug/query',
    tbValidator(
      'param',
      Type.Object({
        meterSlug: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clientId: Type.Optional(Type.String({ minLength: 1, maxLength: 36 })),
        from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        windowSize: Type.Optional(WindowSizeSchema),
        windowTimeZone: Type.Optional(Type.String({ default: 'UTC' })),
        filterCustomerId: Type.Optional(Type.Array(Type.String(), { maxItems: 100 })),
        filterGroupBy: Type.Optional(Type.Record(Type.String(), Type.String())),
        groupBy: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/portal/tokens',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/portal/tokens', tbValidator('json', PortalTokenSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/portal/tokens/invalidate',
    tbValidator(
      'json',
      Type.Object({
        id: Type.Optional(Type.String({ description: 'Invalidate a portal token by ID.' })),
        subject: Type.Optional(
          Type.String({ description: 'Invalidate all portal tokens for a subject.' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/stripe/checkout/sessions',
    tbValidator('json', CreateStripeCheckoutSessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/subjects', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/subjects', tbValidator('json', Type.Array(SubjectUpsertSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/subjects/:subjectIdOrKey',
    tbValidator('param', Type.Object({ subjectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subjects/:subjectIdOrKey',
    tbValidator('param', Type.Object({ subjectIdOrKey: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements',
    tbValidator('param', Type.Object({ subjectIdOrKey: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements',
    tbValidator('param', Type.Object({ subjectIdOrKey: Type.String() })),
    tbValidator('json', EntitlementCreateInputsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    tbValidator(
      'param',
      Type.Object({ subjectIdOrKey: Type.String(), entitlementIdOrFeatureKey: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        orderBy: Type.Optional(Type.Intersect([GrantOrderBySchema], { default: 'updatedAt' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    tbValidator(
      'param',
      Type.Object({ subjectIdOrKey: Type.String(), entitlementIdOrFeatureKey: Type.String() }),
    ),
    tbValidator('json', EntitlementGrantCreateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/override',
    tbValidator(
      'param',
      Type.Object({ subjectIdOrKey: Type.String(), entitlementIdOrFeatureKey: Type.String() }),
    ),
    tbValidator('json', EntitlementCreateInputsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementIdOrFeatureKey/value',
    tbValidator(
      'param',
      Type.Object({ subjectIdOrKey: Type.String(), entitlementIdOrFeatureKey: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        time: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId',
    tbValidator(
      'param',
      Type.Object({ subjectIdOrKey: Type.String(), entitlementId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId',
    tbValidator(
      'param',
      Type.Object({ subjectIdOrKey: Type.String(), entitlementId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId/history',
    tbValidator(
      'param',
      Type.Object({ subjectIdOrKey: Type.String(), entitlementId: Type.String() }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        windowSize: WindowSizeSchema,
        windowTimeZone: Type.Optional(Type.String({ default: 'UTC' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subjects/:subjectIdOrKey/entitlements/:entitlementId/reset',
    tbValidator(
      'param',
      Type.Object({ subjectIdOrKey: Type.String(), entitlementId: Type.String() }),
    ),
    tbValidator('json', ResetEntitlementUsageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/subscriptions', tbValidator('json', SubscriptionCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/subscriptions/:subscriptionId',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        at: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/subscriptions/:subscriptionId',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', SubscriptionEditSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId/addons',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/addons',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', SubscriptionAddonCreateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/subscriptions/:subscriptionId/addons/:subscriptionAddonId',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
        subscriptionAddonId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/subscriptions/:subscriptionId/addons/:subscriptionAddonId',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
        subscriptionAddonId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', SubscriptionAddonUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/cancel',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', Type.Object({ timing: Type.Optional(SubscriptionTimingSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/change',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator('json', SubscriptionChangeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/migrate',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        timing: Type.Optional(
          Type.Intersect([SubscriptionTimingSchema], {
            default: 'immediate',
            description:
              'When the migration takes effect: immediately, at the next billing cycle, or at an explicit billing-aligned timestamp.\nIn-place migrations may be scheduled into a later phase when the current and target phase timelines match.\nThe target plan reference is saved immediately; changed items take effect at the requested time.\nPast or unsupported times return an error.',
          }),
        ),
        targetVersion: Type.Optional(
          Type.Integer({
            minimum: 1,
            description:
              'A strictly later version of the current plan to migrate to.\nIf not provided, the subscription will migrate to the latest version of the current plan.',
          }),
        ),
        startingPhase: Type.Optional(
          Type.String({
            minLength: 1,
            description:
              'Explicitly replace the subscription, starting in this target plan phase.\nProviding this field always selects replacement, even if the phase matches the current one.\nReplacement may produce billing adjustments and does not transfer addons.\nOmit it to migrate in place; incompatible phase timelines then return an error.',
          }),
        ),
        billingAnchor: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              "The anchor used with the plan's billing cadence to calculate billing periods.\nIf startingPhase is omitted and this anchor is omitted or equal to the existing one, migration preserves the current subscription.\nProviding a different anchor ends the current subscription and creates a replacement.\nThe supplied anchor is preserved; it may be before or after the replacement's start time.",
            examples: ['2023-01-01T01:01:01.001Z'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/restore',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/subscriptions/:subscriptionId/unschedule-cancelation',
    tbValidator(
      'param',
      Type.Object({
        subscriptionId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements',
    tbValidator('param', Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    tbValidator(
      'query',
      Type.Object({
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(EntitlementOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements',
    tbValidator('param', Type.Object({ customerIdOrKey: ULIDOrExternalKeySchema })),
    tbValidator('json', EntitlementV2CreateInputsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey',
    tbValidator(
      'param',
      Type.Object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey',
    tbValidator(
      'param',
      Type.Object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    tbValidator(
      'param',
      Type.Object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(GrantOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/grants',
    tbValidator(
      'param',
      Type.Object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator('json', EntitlementGrantCreateInputV2Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/history',
    tbValidator(
      'param',
      Type.Object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        to: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
        windowSize: WindowSizeSchema,
        windowTimeZone: Type.Optional(Type.String({ default: 'UTC' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/override',
    tbValidator(
      'param',
      Type.Object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: ULIDOrExternalKeySchema,
      }),
    ),
    tbValidator('json', EntitlementV2CreateInputsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/reset',
    tbValidator(
      'param',
      Type.Object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator('json', ResetEntitlementUsageInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/customers/:customerIdOrKey/entitlements/:entitlementIdOrFeatureKey/value',
    tbValidator(
      'param',
      Type.Object({
        customerIdOrKey: ULIDOrExternalKeySchema,
        entitlementIdOrFeatureKey: Type.String({
          pattern: '^[a-z0-9]+(?:_[a-z0-9]+)*$|^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          minLength: 1,
          maxLength: 64,
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        time: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2023-01-01T01:01:01.001Z'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/entitlements',
    tbValidator(
      'query',
      Type.Object({
        feature: Type.Optional(Type.Array(Type.String())),
        customerKeys: Type.Optional(Type.Array(Type.String())),
        customerIds: Type.Optional(Type.Array(Type.String())),
        entitlementType: Type.Optional(Type.Array(EntitlementTypeSchema)),
        excludeInactive: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(EntitlementOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/entitlements/:entitlementId',
    tbValidator(
      'param',
      Type.Object({
        entitlementId: Type.String({
          pattern: '^[0-7][0-9A-HJKMNP-TV-Za-hjkmnp-tv-z]{25}$',
          examples: ['01G65Z755AFWAKHE12NY0CQ9FH'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/events',
    tbValidator(
      'query',
      Type.Object({
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        clientId: Type.Optional(Type.String({ minLength: 1, maxLength: 36 })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/grants',
    tbValidator(
      'query',
      Type.Object({
        feature: Type.Optional(Type.Array(Type.String())),
        customer: Type.Optional(Type.Array(ULIDOrExternalKeySchema)),
        includeDeleted: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        pageSize: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        order: Type.Optional(Type.Intersect([SortOrderSchema], { default: 'ASC' })),
        orderBy: Type.Optional(GrantOrderBySchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
