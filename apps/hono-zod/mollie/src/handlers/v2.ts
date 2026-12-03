import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  BalanceTokenSchema,
  ModeSchema,
  CreatedAtSchema,
  CurrenciesSchema,
  AmountSchema,
  UrlSchema,
  BalanceReportGroupingSchema,
  AmountNullableSchema,
  PaymentTokenSchema,
  CaptureTokenSchema,
  RefundTokenSchema,
  ChargebackTokenSchema,
  SettlementTokenSchema,
  InvoiceTokenSchema,
  OrganizationTokenSchema,
  CreateReportRequestSchema,
  ReportTokenSchema,
  SortingSchema,
  ProfileTokenSchema,
  LineCategoriesSchema,
  PaymentLineItemSchema,
  PaymentAddressSchema,
  LocaleSchema,
  MetadataSchema,
  SequenceTypeSchema,
  SubscriptionTokenSchema,
  MandateTokenSchema,
  CustomerTokenSchema,
  TestmodeCreateSchema,
  EntityCaptureSchema,
  PermissionTokenSchema,
  AddressSchema,
  ProfileRequestSchema,
  OnboardingVatRegulationSchema,
  ClientLinkRequestSchema,
  WebhookEventTypesSchema,
  OauthTestmodeCreateSchema,
  WebhookTokenSchema,
  OauthTestmodeSchema,
  TestmodePatchSchema,
  WebhookEventTokenSchema,
  PaymentLinkTokenSchema,
  PaymentLinkMethodsSchema,
  PaymentLinkSequenceTypeSchema,
  SalesInvoiceTokenSchema,
  BusinessAccountTransferTokenSchema,
  BusinessAccountTransactionTokenSchema,
  CreditDebitIndicatorSchema,
  DraftTransferTokenSchema,
  DraftTransferStatusSchema,
  BusinessAccountTokenSchema,
  DisputeTokenSchema,
  DisputeStatusSchema,
  FileTokenSchema,
  FilePurposeSchema,
  ConnectBalanceTransferTokenSchema,
  EntityBalanceTransferSchema,
  PaymentRequestSchema,
  DescriptionSchema,
  RedirectUrlSchema,
  CancelUrlSchema,
  WebhookUrlSchema,
  MethodRequestSchema,
  Locale2Schema,
  DueDateSchema,
  RestrictPaymentMethodsToCountrySchema,
  IssuerSchema,
  BillingAddressSchema,
  ShippingAddressSchema,
  ProfileIdSchema,
  UnmatchedCreditTransferTokenSchema,
  UnmatchedCreditTransferMatchRequestSchema,
  SessionTokenSchema,
  SessionRequestSchema,
  MethodResourceParameterSchema,
  MethodIncludeWalletsParameterSchema,
  MethodIdSchema,
  MethodIdWithIssuerSchema,
  RefundRequestSchema,
  TestmodeSchema,
  TerminalTokenSchema,
  TerminalPairingCodeTokenSchema,
  ResolutionTypeSchema,
  DisputeSortResponseDueBeforeSchema,
  DisputeSortUpdatedAtSchema,
  DisputeEmbedSchema,
  DisputeDefenseTokenSchema,
  CreateDefenseRequestSchema,
  ConnectRouteTokenSchema,
  RouteCreateRequestSchema,
  EntityCustomerSchema,
  MandateScopesSchema,
  MandateRequestSchema,
  SubscriptionRequestSchema,
  SalesInvoiceRequestSchema,
  DeleteValuesSalesInvoiceSchema,
  UpdateValuesSalesInvoiceSchema,
  AccountCurrencySchema,
  TransferRequestSchema,
  VerificationOfPayeeRequestSchema,
  CreateDraftTransferRequestSchema,
  PayoutRequestSchema,
} from '../components'

export const v2Handler = new Hono()
  .get(
    '/v2/balances',
    sValidator(
      'query',
      z.object({
        currency: z
          .string()
          .nullable()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId',
    sValidator('param', z.object({ balanceId: BalanceTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/primary',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId/report',
    sValidator('param', z.object({ balanceId: BalanceTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: z.string().meta({ examples: ['2024-01-01'] }),
        until: z.string().meta({ examples: ['2024-02-01'] }),
        grouping: BalanceReportGroupingSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId/transactions',
    sValidator('param', z.object({ balanceId: BalanceTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/reports',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/:reportId',
    sValidator('param', z.object({ reportId: ReportTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements',
    sValidator(
      'query',
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        balanceId: BalanceTokenSchema.nullable().exactOptional(),
        year: z
          .string()
          .nullable()
          .meta({ examples: ['2025'] })
          .exactOptional(),
        month: z
          .string()
          .nullable()
          .meta({ examples: ['1'] })
          .exactOptional(),
        currencies: CurrenciesSchema.nullable()
          .meta({ examples: ['EUR', 'EUR,GBP'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId',
    sValidator('param', z.object({ settlementId: SettlementTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/open',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/next',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/payments',
    sValidator('param', z.object({ settlementId: SettlementTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: PaymentTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/captures',
    sValidator('param', z.object({ settlementId: SettlementTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: CaptureTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/refunds',
    sValidator('param', z.object({ settlementId: SettlementTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: RefundTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/chargebacks',
    sValidator('param', z.object({ settlementId: SettlementTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: ChargebackTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices',
    sValidator(
      'query',
      z.object({
        reference: z
          .string()
          .nullable()
          .meta({ examples: ['2024.10000'] })
          .exactOptional(),
        year: z
          .string()
          .nullable()
          .meta({ examples: [2024] })
          .exactOptional(),
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices/:invoiceId',
    sValidator('param', z.object({ invoiceId: InvoiceTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/permissions',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/permissions/:permissionId',
    sValidator('param', z.object({ permissionId: PermissionTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/:organizationId',
    sValidator('param', z.object({ organizationId: OrganizationTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/me',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/me/partner',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles',
    sValidator(
      'query',
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', ProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles/:profileId',
    sValidator('param', z.object({ profileId: ProfileTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId',
    sValidator('param', z.object({ profileId: ProfileTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/profiles/:profileId',
    sValidator('param', z.object({ profileId: ProfileTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .nullable()
          .meta({
            description:
              "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
            examples: ['My new website name'],
          })
          .exactOptional(),
        website: z
          .string()
          .nullable()
          .meta({
            description:
              "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
            examples: ['https://example.com'],
          })
          .exactOptional(),
        email: z
          .string()
          .nullable()
          .meta({
            description:
              "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
            examples: ['test@mollie.com'],
          })
          .exactOptional(),
        phone: z
          .string()
          .nullable()
          .meta({
            description: "The phone number associated with the profile's trade name or brand.",
            examples: ['+31208202071'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(500)
          .nullable()
          .meta({
            description:
              "The products or services offered by the profile's website or application.",
            examples: ['My website description'],
          })
          .exactOptional(),
        countriesOfActivity: z
          .array(z.string())
          .nullable()
          .meta({
            description:
              "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
            examples: [['NL', 'GB']],
          })
          .exactOptional(),
        businessCategory: z
          .string()
          .nullable()
          .meta({
            description:
              "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
            examples: ['OTHER_MERCHANDISE'],
          })
          .exactOptional(),
        mode: ModeSchema.meta({
          description:
            'Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review\nthe profile before it can start accepting payments.',
        }).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles/me',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/onboarding/me',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onboarding/me',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        organization: z
          .object({
            name: z
              .string()
              .meta({ description: 'The name of the organization.', examples: ['Mollie B.V.'] })
              .exactOptional(),
            address: AddressSchema.meta({
              description: 'The address of the organization.',
            }).exactOptional(),
            registrationNumber: z
              .string()
              .meta({
                description:
                  'The registration number of the organization at their local chamber of commerce.',
                examples: ['30204462'],
              })
              .exactOptional(),
            vatNumber: z
              .string()
              .nullable()
              .meta({
                description:
                  'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
                examples: ['NL815839091B01'],
              })
              .exactOptional(),
            vatRegulation: OnboardingVatRegulationSchema.exactOptional(),
          })
          .exactOptional(),
        profile: z
          .object({
            name: z
              .string()
              .meta({
                description:
                  "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
                examples: ['Mollie'],
              })
              .exactOptional(),
            url: z
              .string()
              .meta({
                description:
                  "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
                examples: ['https://www.mollie.com'],
              })
              .exactOptional(),
            email: z
              .string()
              .meta({
                description:
                  "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
                examples: ['info@mollie.com'],
              })
              .exactOptional(),
            phone: z
              .string()
              .meta({
                description: "The phone number associated with the profile's trade name or brand.",
                examples: ['+31208202070'],
              })
              .exactOptional(),
            description: z
              .string()
              .nullable()
              .meta({
                description:
                  "The products or services offered by the profile's website or application.",
                examples: ['Payment service provider'],
              })
              .exactOptional(),
            businessCategory: z
              .string()
              .meta({
                description:
                  "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
                examples: ['MONEY_SERVICES'],
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/capabilities',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/clients',
    sValidator(
      'query',
      z.object({
        embed: z.string().nullable().exactOptional(),
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/clients/:organizationId',
    sValidator('param', z.object({ organizationId: OrganizationTokenSchema })),
    sValidator('query', z.object({ embed: z.string().nullable().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/client-links',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', ClientLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    sValidator(
      'query',
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        eventTypes: WebhookEventTypesSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'A name that identifies the webhook.', examples: ['Webhook #1'] }),
        url: z
          .string()
          .meta({
            description:
              'The URL Mollie will send the events to. This URL must be publicly accessible.',
            examples: ['https://mollie.com/'],
          }),
        eventTypes: z.xor([
          z
            .array(WebhookEventTypesSchema)
            .meta({
              description:
                "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
            }),
          WebhookEventTypesSchema,
        ]),
        testmode: OauthTestmodeCreateSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: WebhookTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: WebhookTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ testmode: OauthTestmodeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/webhooks/:webhookId',
    sValidator('param', z.object({ webhookId: WebhookTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .meta({ description: 'A name that identifies the webhook.', examples: ['Webhook #1'] })
          .exactOptional(),
        url: z
          .string()
          .meta({
            description:
              'The URL Mollie will send the events to. This URL must be publicly accessible.',
            examples: ['https://mollie.com/'],
          })
          .exactOptional(),
        eventTypes: z
          .xor([
            z
              .array(WebhookEventTypesSchema)
              .meta({
                description:
                  "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
              }),
            WebhookEventTypesSchema,
          ])
          .exactOptional(),
        testmode: TestmodePatchSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks/:webhookId/ping',
    sValidator('param', z.object({ webhookId: WebhookTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ testmode: OauthTestmodeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/:webhookEventId',
    sValidator('param', z.object({ webhookEventId: WebhookEventTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/balance-transfers',
    sValidator(
      'query',
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/connect/balance-transfers',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', EntityBalanceTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/balance-transfers/:balanceTransferId',
    sValidator('param', z.object({ balanceTransferId: ConnectBalanceTransferTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments',
    sValidator(
      'query',
      z.object({
        from: PaymentTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments',
    sValidator('query', z.object({ include: z.string().nullable().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      z.object({
        include: z.string().nullable().exactOptional(),
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payments/:paymentId',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ testmode: TestmodeCreateSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/payments/:paymentId',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        description: DescriptionSchema.exactOptional(),
        redirectUrl: RedirectUrlSchema.exactOptional(),
        cancelUrl: CancelUrlSchema.exactOptional(),
        webhookUrl: WebhookUrlSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
        method: MethodRequestSchema.exactOptional(),
        locale: Locale2Schema.exactOptional(),
        dueDate: DueDateSchema.exactOptional(),
        restrictPaymentMethodsToCountry: RestrictPaymentMethodsToCountrySchema.exactOptional(),
        testmode: TestmodePatchSchema.exactOptional(),
        issuer: IssuerSchema.exactOptional(),
        billingAddress: BillingAddressSchema.exactOptional(),
        shippingAddress: ShippingAddressSchema.exactOptional(),
        billingEmail: z
          .string()
          .meta({ examples: ['test@example.com'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/release-authorization',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        profileId: ProfileIdSchema.exactOptional(),
        testmode: TestmodeCreateSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/unmatched-credit-transfers',
    sValidator(
      'query',
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId',
    sValidator(
      'param',
      z.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/match',
    sValidator(
      'param',
      z.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', UnmatchedCreditTransferMatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/return',
    sValidator(
      'param',
      z.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sessions',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', SessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sessions/:sessionId',
    sValidator('param', z.object({ sessionId: SessionTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods',
    sValidator(
      'query',
      z.object({
        sequenceType: SequenceTypeSchema.exactOptional(),
        locale: LocaleSchema.exactOptional(),
        amount: AmountSchema.exactOptional(),
        resource: MethodResourceParameterSchema.exactOptional(),
        billingCountry: z
          .string()
          .meta({ examples: ['DE'] })
          .exactOptional(),
        includeWallets: MethodIncludeWalletsParameterSchema.exactOptional(),
        orderLineCategories: LineCategoriesSchema.exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
        include: z.string().nullable().exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods/all',
    sValidator(
      'query',
      z.object({
        locale: LocaleSchema.exactOptional(),
        amount: AmountSchema.exactOptional(),
        include: z.string().nullable().exactOptional(),
        sequenceType: SequenceTypeSchema.exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods/:methodId',
    sValidator('param', z.object({ methodId: MethodIdSchema })),
    sValidator(
      'query',
      z.object({
        locale: LocaleSchema.exactOptional(),
        currency: z
          .string()
          .meta({ examples: ['EUR'] })
          .exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
        include: z.string().nullable().exactOptional(),
        sequenceType: SequenceTypeSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles/:profileId/methods/:methodId',
    sValidator('param', z.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId/methods/:methodId',
    sValidator('param', z.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles/:profileId/methods/:methodId/issuers/:issuerId',
    sValidator(
      'param',
      z.object({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: z
          .string()
          .min(1)
          .meta({ examples: ['edenred-france-sports'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        contractId: z
          .string()
          .nullable()
          .meta({
            description:
              'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
            examples: ['ideal'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId/methods/:methodId/issuers/:issuerId',
    sValidator(
      'param',
      z.object({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: z
          .string()
          .min(1)
          .meta({ examples: ['edenred-france-sports'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/refunds',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: RefundTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/refunds',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', RefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/refunds/:refundId',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema })),
    sValidator(
      'query',
      z.object({
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payments/:paymentId/refunds/:refundId',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/refunds',
    sValidator(
      'query',
      z.object({
        from: RefundTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        embed: z.string().nullable().exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/chargebacks',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: ChargebackTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/chargebacks/:chargebackId',
    sValidator(
      'param',
      z.object({ paymentId: PaymentTokenSchema, chargebackId: ChargebackTokenSchema }),
    ),
    sValidator(
      'query',
      z.object({
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/chargebacks',
    sValidator(
      'query',
      z.object({
        from: ChargebackTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
        sort: SortingSchema.exactOptional(),
        profileId: ProfileTokenSchema.nullable().exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/captures',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: CaptureTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/captures',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', EntityCaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/captures/:captureId',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema, captureId: CaptureTokenSchema })),
    sValidator(
      'query',
      z.object({
        embed: z.string().nullable().exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/wallets/applepay/sessions',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        validationUrl: z
          .string()
          .meta({
            description:
              'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
            examples: ['https://apple-pay-gateway-cert.apple.com/paymentservices/paymentSession'],
          }),
        domain: z
          .string()
          .meta({
            description:
              "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
            examples: ['pay.myshop.com'],
          }),
        profileId: ProfileTokenSchema.nullable()
          .meta({
            description:
              'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in\nthe creation request. For organization-level credentials such as OAuth access tokens however, the\n`profileId` parameter is required.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links',
    sValidator(
      'query',
      z.object({
        from: PaymentLinkTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-links',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        resource: z
          .string()
          .meta({
            description:
              'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
            examples: ['payment-link'],
            readOnly: true,
          })
          .exactOptional(),
        id: PaymentLinkTokenSchema.meta({
          description:
            'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
          readOnly: true,
        }).exactOptional(),
        mode: ModeSchema.exactOptional(),
        description: z
          .string()
          .max(255)
          .meta({
            description:
              "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
            examples: ['Chess Board'],
          }),
        amount: AmountNullableSchema.meta({
          description:
            'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
        }).exactOptional(),
        minimumAmount: AmountNullableSchema.meta({
          description:
            'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
        }).exactOptional(),
        archived: z
          .boolean()
          .meta({
            description:
              'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
            examples: [false],
            readOnly: true,
          })
          .exactOptional(),
        redirectUrl: z
          .string()
          .nullable()
          .meta({
            description:
              'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
            examples: ['https://webshop.example.org/payment-links/redirect/'],
          })
          .exactOptional(),
        webhookUrl: z
          .string()
          .nullable()
          .meta({
            description:
              "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
            examples: ['https://webshop.example.org/payment-links/webhook/'],
          })
          .exactOptional(),
        lines: z
          .array(PaymentLineItemSchema)
          .nullable()
          .meta({
            description:
              'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
          })
          .exactOptional(),
        billingAddress: PaymentAddressSchema.meta({
          description:
            "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
        }).exactOptional(),
        shippingAddress: PaymentAddressSchema.meta({
          description:
            "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
        }).exactOptional(),
        profileId: z
          .string()
          .nullable()
          .meta({
            description:
              'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
            examples: ['pfl_QkEhN94Ba'],
          })
          .exactOptional(),
        reusable: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
            examples: [false],
          })
          .exactOptional(),
        createdAt: CreatedAtSchema.exactOptional(),
        paidAt: z
          .string()
          .nullable()
          .meta({
            description: 'The date and time the payment link became paid, in ISO 8601 format.',
            examples: ['2025-12-24T11:00:16+00:00'],
            readOnly: true,
          })
          .exactOptional(),
        expiresAt: z
          .string()
          .nullable()
          .meta({
            description:
              'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
            examples: ['2025-12-24T11:00:16+00:00'],
          })
          .exactOptional(),
        allowedMethods: PaymentLinkMethodsSchema.exactOptional(),
        applicationFee: z
          .object({
            amount: AmountSchema.meta({
              description:
                "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
            }),
            description: z
              .string()
              .max(255)
              .meta({
                description:
                  'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
                examples: ['Platform fee'],
              }),
          })
          .meta({
            description:
              "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
          })
          .exactOptional(),
        sequenceType: PaymentLinkSequenceTypeSchema.meta({
          description:
            'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
        }).exactOptional(),
        customerId: z
          .string()
          .nullable()
          .meta({
            description:
              '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
            examples: ['cst_XimFHuaEzd'],
          })
          .exactOptional(),
        testmode: TestmodeCreateSchema.exactOptional(),
        _links: z
          .object({
            self: UrlSchema,
            paymentLink: UrlSchema.meta({
              description:
                'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
            }),
          })
          .meta({
            description:
              'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
            readOnly: true,
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links/:paymentLinkId',
    sValidator('param', z.object({ paymentLinkId: PaymentLinkTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payment-links/:paymentLinkId',
    sValidator('param', z.object({ paymentLinkId: PaymentLinkTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ testmode: TestmodeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/payment-links/:paymentLinkId',
    sValidator('param', z.object({ paymentLinkId: PaymentLinkTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        description: z
          .string()
          .max(255)
          .meta({
            description:
              "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
            examples: ['Chess Board'],
          })
          .exactOptional(),
        minimumAmount: AmountSchema.meta({
          description:
            'The minimum amount of the payment link. This property is only allowed when there is no amount provided.\nThe customer will be prompted to enter a value greater than or equal to the minimum amount.',
        }).exactOptional(),
        archived: z
          .boolean()
          .meta({
            description:
              'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
            examples: [false],
          })
          .exactOptional(),
        allowedMethods: PaymentLinkMethodsSchema.exactOptional(),
        lines: z
          .array(PaymentLineItemSchema)
          .nullable()
          .meta({
            description:
              'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
          })
          .exactOptional(),
        billingAddress: PaymentAddressSchema.meta({
          description:
            "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
        }).exactOptional(),
        shippingAddress: PaymentAddressSchema.meta({
          description:
            "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
        }).exactOptional(),
        testmode: TestmodePatchSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links/:paymentLinkId/payments',
    sValidator('param', z.object({ paymentLinkId: PaymentLinkTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: PaymentTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals',
    sValidator(
      'query',
      z.object({
        from: TerminalTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/:terminalId',
    sValidator('param', z.object({ terminalId: TerminalTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/pairing-codes',
    sValidator(
      'query',
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        profileId: z
          .string()
          .meta({ examples: ['pfl_QkEhN94Ba'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/pairing-codes',
    sValidator('query', z.object({ include: z.string().nullable().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        profileId: z
          .string()
          .meta({
            description: 'The ID of the profile to pair the terminal with.',
            examples: ['pfl_jA9bC4DkFj3G'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/pairing-codes/:pairingCodeId',
    sValidator('param', z.object({ pairingCodeId: TerminalPairingCodeTokenSchema })),
    sValidator('query', z.object({ include: z.string().nullable().exactOptional() })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/terminals/pairing-codes/:pairingCodeId',
    sValidator('param', z.object({ pairingCodeId: TerminalPairingCodeTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/disputes',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        from: z
          .string()
          .nullable()
          .meta({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [10] }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes',
    sValidator(
      'query',
      z.object({
        from: z
          .string()
          .nullable()
          .meta({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [10] }),
          )
          .exactOptional(),
        status: DisputeStatusSchema.exactOptional(),
        paymentId: PaymentTokenSchema.exactOptional(),
        'sort[responseDueBefore]': DisputeSortResponseDueBeforeSchema.exactOptional(),
        'sort[updatedAt]': DisputeSortUpdatedAtSchema.exactOptional(),
        updatedSince: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({ examples: ['2026-01-15T10:30:00Z'] })
          .exactOptional(),
        cursor: z
          .string()
          .nullable()
          .meta({ examples: ['opaque-cursor-value'] })
          .exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId',
    sValidator('param', z.object({ disputeId: DisputeTokenSchema })),
    sValidator(
      'query',
      z.object({
        embed: DisputeEmbedSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId/defenses',
    sValidator('param', z.object({ disputeId: DisputeTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
        from: z
          .string()
          .nullable()
          .meta({ examples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [10] }),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:disputeId/defenses',
    sValidator('param', z.object({ disputeId: DisputeTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .max(64)
          .nullable()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426614174000'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateDefenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:disputeId/resolutions',
    sValidator('param', z.object({ disputeId: DisputeTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .max(64)
          .nullable()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426614174000'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ type: ResolutionTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId/defenses/:defenseId',
    sValidator(
      'param',
      z.object({ disputeId: DisputeTokenSchema, defenseId: DisputeDefenseTokenSchema }),
    ),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/files',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        from: z.string().nullable().exactOptional(),
        purpose: FilePurposeSchema.exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/files',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'form',
      z.object({
        file: z
          .file()
          .meta({
            description:
              'A file to upload. Make sure that the specifications follow RFC 2388, which defines file transfers\nfor the multipart/form-data protocol.',
            examples: ['shipping-receipt.pdf'],
          }),
        purpose: FilePurposeSchema,
        profileId: z
          .string()
          .meta({
            description:
              'The identifier referring to the [profile](get-profile) this entity will belong to.',
            examples: ['pfl_5B8cwPMGnU'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/files/:fileId',
    sValidator('param', z.object({ fileId: FileTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/routes',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/routes',
    sValidator('param', z.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', RouteCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/routes/:routeId',
    sValidator(
      'param',
      z.object({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    sValidator(
      'query',
      z.object({
        from: CustomerTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', EntityCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId',
    sValidator('param', z.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId',
    sValidator('param', z.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ testmode: TestmodeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/customers/:customerId',
    sValidator('param', z.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.intersection(
        EntityCustomerSchema,
        z.object({ testmode: TestmodePatchSchema.exactOptional() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/payments',
    sValidator('param', z.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: PaymentTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/payments',
    sValidator('param', z.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/mandates',
    sValidator('param', z.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: MandateTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        scopes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(MandateScopesSchema),
          )
          .exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/mandates',
    sValidator('param', z.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', MandateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/mandates/:mandateId',
    sValidator(
      'param',
      z.object({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
    ),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/mandates/:mandateId',
    sValidator(
      'param',
      z.object({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ testmode: TestmodeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions',
    sValidator('param', z.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'query',
      z.object({
        from: SubscriptionTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/subscriptions',
    sValidator('param', z.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    sValidator(
      'param',
      z.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    sValidator(
      'param',
      z.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ testmode: TestmodeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    sValidator(
      'param',
      z.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        amount: AmountSchema.meta({
          description: 'Update the amount for future payments of this subscription.',
        }).exactOptional(),
        description: z
          .string()
          .meta({
            description:
              "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
            examples: ['Subscription of streaming channel'],
          })
          .exactOptional(),
        interval: z
          .string()
          .regex(/^\d+ (days?|weeks?|months?)$/)
          .meta({
            description:
              'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
            examples: ['1 months'],
          })
          .exactOptional(),
        startDate: z
          .string()
          .meta({
            description: 'The start date of the subscription in `YYYY-MM-DD` format.',
            examples: ['2025-01-01'],
          })
          .exactOptional(),
        times: z
          .int()
          .meta({
            description:
              'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
            examples: [6],
          })
          .exactOptional(),
        metadata: MetadataSchema.meta({
          description:
            'Provide any data you like, for example a string or a JSON object. We will save the data alongside the\nentity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to\napproximately 1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
        }).exactOptional(),
        webhookUrl: z
          .string()
          .meta({
            description:
              "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
            examples: ['https://example.com/webhook'],
          })
          .exactOptional(),
        mandateId: MandateTokenSchema.meta({
          description: 'The mandate used for this subscription, if any.',
        }).exactOptional(),
        testmode: TestmodePatchSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions',
    sValidator(
      'query',
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        profileId: z
          .string()
          .nullable()
          .meta({ examples: ['pfl_QkEhN94Ba'] })
          .exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId/payments',
    sValidator(
      'param',
      z.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    sValidator(
      'query',
      z.object({
        from: PaymentTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        profileId: ProfileTokenSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sales-invoices',
    sValidator(
      'query',
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sales-invoices',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', SalesInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sales-invoices/:salesInvoiceId',
    sValidator('param', z.object({ salesInvoiceId: SalesInvoiceTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sales-invoices/:salesInvoiceId',
    sValidator('param', z.object({ salesInvoiceId: SalesInvoiceTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', DeleteValuesSalesInvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/sales-invoices/:salesInvoiceId',
    sValidator('param', z.object({ salesInvoiceId: SalesInvoiceTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.intersection(
        UpdateValuesSalesInvoiceSchema,
        z.object({ testmode: TestmodePatchSchema.exactOptional() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts',
    sValidator(
      'query',
      z.object({
        iban: z
          .string()
          .meta({ examples: ['NL95MLLE1234567890'] })
          .exactOptional(),
        from: BusinessAccountTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/accounts',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z.string().exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'json',
      z.object({
        name: z
          .string()
          .min(1)
          .max(80)
          .meta({
            description: 'The name of the business account, as shown to the account holder.',
            examples: ['Main Checking Account'],
          }),
        currency: AccountCurrencySchema,
        testmode: OauthTestmodeCreateSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId',
    sValidator('param', z.object({ businessAccountId: BusinessAccountTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions',
    sValidator('param', z.object({ businessAccountId: BusinessAccountTokenSchema })),
    sValidator(
      'query',
      z.object({
        creditDebitIndicator: CreditDebitIndicatorSchema.exactOptional(),
        processedAfter: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-02-01T00:00:00+00:00'] })
          .exactOptional(),
        processedBefore: z.iso
          .datetime({ offset: true })
          .meta({ examples: ['2025-02-26T23:59:59+00:00'] })
          .exactOptional(),
        from: BusinessAccountTransactionTokenSchema.exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions/:transactionId',
    sValidator(
      'param',
      z.object({
        businessAccountId: BusinessAccountTokenSchema,
        transactionId: BusinessAccountTransactionTokenSchema,
      }),
    ),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/transfers',
    sValidator(
      'header',
      z.object({
        'x-client-signature': z.string(),
        'x-client-signed-at': z.string(),
        'idempotency-key': z.string(),
      }),
    ),
    sValidator('json', TransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/transfers/:businessAccountsTransferId',
    sValidator(
      'param',
      z.object({ businessAccountsTransferId: BusinessAccountTransferTokenSchema }),
    ),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/payee-verifications',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', VerificationOfPayeeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/draft-transfers',
    sValidator(
      'query',
      z.object({
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        status: DraftTransferStatusSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/draft-transfers',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', CreateDraftTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    sValidator('param', z.object({ draftTransferId: DraftTransferTokenSchema })),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    sValidator('param', z.object({ draftTransferId: DraftTransferTokenSchema })),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ testmode: TestmodeSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payouts',
    sValidator(
      'query',
      z.object({
        balanceId: z
          .string()
          .regex(/^bal_.+/)
          .nullable()
          .meta({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] })
          .exactOptional(),
        from: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int().min(1).max(250),
              )
              .nullable()
              .meta({ examples: [50] }),
          )
          .exactOptional(),
        sort: SortingSchema.exactOptional(),
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payouts',
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PayoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payouts/:payoutId',
    sValidator(
      'param',
      z.object({ payoutId: z.string().meta({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payouts/:payoutId',
    sValidator(
      'param',
      z.object({ payoutId: z.string().meta({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }) }),
    ),
    sValidator(
      'query',
      z.object({
        testmode: z
          .stringbool()
          .meta({ examples: [false] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'idempotency-key': z
          .string()
          .meta({ examples: ['123e4567-e89b-12d3-a456-426'] })
          .exactOptional(),
        'x-client-signature': z
          .string()
          .meta({ examples: ['MEUCIQDx8sJvK3z...'] })
          .exactOptional(),
        'x-client-signed-at': z
          .string()
          .meta({ examples: ['2025-01-01T12:00:00Z'] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
