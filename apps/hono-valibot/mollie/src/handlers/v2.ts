import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          currency: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['EUR'] })),
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId',
    sValidator('param', v.object({ balanceId: BalanceTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/primary',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId/report',
    sValidator('param', v.object({ balanceId: BalanceTokenSchema })),
    sValidator(
      'query',
      v.object({
        from: v.pipe(v.string(), v.metadata({ examples: ['2024-01-01'] })),
        until: v.pipe(v.string(), v.metadata({ examples: ['2024-02-01'] })),
        grouping: v.optional(BalanceReportGroupingSchema),
        testmode: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId/transactions',
    sValidator('param', v.object({ balanceId: BalanceTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/reports',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', CreateReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/:reportId',
    sValidator('param', v.object({ reportId: ReportTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          balanceId: v.nullable(BalanceTokenSchema),
          year: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2025'] })),
          month: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['1'] })),
          currencies: v.pipe(
            v.nullable(CurrenciesSchema),
            v.metadata({ examples: ['EUR', 'EUR,GBP'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId',
    sValidator('param', v.object({ settlementId: SettlementTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/open',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/next',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/payments',
    sValidator('param', v.object({ settlementId: SettlementTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: PaymentTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          profileId: ProfileTokenSchema,
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/captures',
    sValidator('param', v.object({ settlementId: SettlementTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: CaptureTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          embed: v.nullable(v.string()),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/refunds',
    sValidator('param', v.object({ settlementId: SettlementTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: RefundTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          embed: v.nullable(v.string()),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/chargebacks',
    sValidator('param', v.object({ settlementId: SettlementTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: ChargebackTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          embed: v.nullable(v.string()),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices',
    sValidator(
      'query',
      v.partial(
        v.object({
          reference: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['2024.10000'] })),
          year: v.pipe(v.nullable(v.string()), v.metadata({ examples: [2024] })),
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices/:invoiceId',
    sValidator('param', v.object({ invoiceId: InvoiceTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/permissions',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/permissions/:permissionId',
    sValidator('param', v.object({ permissionId: PermissionTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: OrganizationTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/me',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/me/partner',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', ProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles/:profileId',
    sValidator('param', v.object({ profileId: ProfileTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId',
    sValidator('param', v.object({ profileId: ProfileTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/profiles/:profileId',
    sValidator('param', v.object({ profileId: ProfileTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
            ),
            v.metadata({ examples: ['My new website name'] }),
          ),
          website: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
            ),
            v.metadata({ examples: ['https://example.com'] }),
          ),
          email: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
            ),
            v.metadata({ examples: ['test@mollie.com'] }),
          ),
          phone: v.pipe(
            v.nullable(v.string()),
            v.description("The phone number associated with the profile's trade name or brand."),
            v.metadata({ examples: ['+31208202071'] }),
          ),
          description: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(500))),
            v.description(
              "The products or services offered by the profile's website or application.",
            ),
            v.metadata({ examples: ['My website description'] }),
          ),
          countriesOfActivity: v.pipe(
            v.nullable(v.array(v.string())),
            v.description(
              "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
            ),
            v.metadata({ examples: [['NL', 'GB']] }),
          ),
          businessCategory: v.pipe(
            v.nullable(v.string()),
            v.description(
              "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
            ),
            v.metadata({ examples: ['OTHER_MERCHANDISE'] }),
          ),
          mode: v.pipe(
            ModeSchema,
            v.description(
              'Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review\nthe profile before it can start accepting payments.',
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles/me',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/onboarding/me',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onboarding/me',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          organization: v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description('The name of the organization.'),
                v.metadata({ examples: ['Mollie B.V.'] }),
              ),
              address: v.pipe(AddressSchema, v.description('The address of the organization.')),
              registrationNumber: v.pipe(
                v.string(),
                v.description(
                  'The registration number of the organization at their local chamber of commerce.',
                ),
                v.metadata({ examples: ['30204462'] }),
              ),
              vatNumber: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
                ),
                v.metadata({ examples: ['NL815839091B01'] }),
              ),
              vatRegulation: OnboardingVatRegulationSchema,
            }),
          ),
          profile: v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description(
                  "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
                ),
                v.metadata({ examples: ['Mollie'] }),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
                ),
                v.metadata({ examples: ['https://www.mollie.com'] }),
              ),
              email: v.pipe(
                v.string(),
                v.description(
                  "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
                ),
                v.metadata({ examples: ['info@mollie.com'] }),
              ),
              phone: v.pipe(
                v.string(),
                v.description(
                  "The phone number associated with the profile's trade name or brand.",
                ),
                v.metadata({ examples: ['+31208202070'] }),
              ),
              description: v.pipe(
                v.nullable(v.string()),
                v.description(
                  "The products or services offered by the profile's website or application.",
                ),
                v.metadata({ examples: ['Payment service provider'] }),
              ),
              businessCategory: v.pipe(
                v.string(),
                v.description(
                  "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
                ),
                v.metadata({ examples: ['MONEY_SERVICES'] }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/capabilities',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/clients',
    sValidator(
      'query',
      v.partial(
        v.object({
          embed: v.nullable(v.string()),
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/clients/:organizationId',
    sValidator('param', v.object({ organizationId: OrganizationTokenSchema })),
    sValidator('query', v.partial(v.object({ embed: v.nullable(v.string()) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/client-links',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', ClientLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          eventTypes: WebhookEventTypesSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.string(),
          v.description('A name that identifies the webhook.'),
          v.metadata({ examples: ['Webhook #1'] }),
        ),
        url: v.pipe(
          v.string(),
          v.description(
            'The URL Mollie will send the events to. This URL must be publicly accessible.',
          ),
          v.metadata({ examples: ['https://mollie.com/'] }),
        ),
        eventTypes: v.union([
          v.pipe(
            v.array(WebhookEventTypesSchema),
            v.description(
              "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
            ),
          ),
          WebhookEventTypesSchema,
        ]),
        testmode: v.optional(OauthTestmodeCreateSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: WebhookTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: WebhookTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ testmode: OauthTestmodeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/webhooks/:webhookId',
    sValidator('param', v.object({ webhookId: WebhookTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.string(),
            v.description('A name that identifies the webhook.'),
            v.metadata({ examples: ['Webhook #1'] }),
          ),
          url: v.pipe(
            v.string(),
            v.description(
              'The URL Mollie will send the events to. This URL must be publicly accessible.',
            ),
            v.metadata({ examples: ['https://mollie.com/'] }),
          ),
          eventTypes: v.union([
            v.pipe(
              v.array(WebhookEventTypesSchema),
              v.description(
                "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
              ),
            ),
            WebhookEventTypesSchema,
          ]),
          testmode: TestmodePatchSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks/:webhookId/ping',
    sValidator('param', v.object({ webhookId: WebhookTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ testmode: OauthTestmodeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/:webhookEventId',
    sValidator('param', v.object({ webhookEventId: WebhookEventTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/balance-transfers',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/connect/balance-transfers',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', EntityBalanceTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/balance-transfers/:balanceTransferId',
    sValidator('param', v.object({ balanceTransferId: ConnectBalanceTransferTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: PaymentTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          profileId: ProfileTokenSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments',
    sValidator('query', v.partial(v.object({ include: v.nullable(v.string()) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          include: v.nullable(v.string()),
          embed: v.nullable(v.string()),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payments/:paymentId',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ testmode: TestmodeCreateSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/payments/:paymentId',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: DescriptionSchema,
          redirectUrl: RedirectUrlSchema,
          cancelUrl: CancelUrlSchema,
          webhookUrl: WebhookUrlSchema,
          metadata: MetadataSchema,
          method: MethodRequestSchema,
          locale: Locale2Schema,
          dueDate: DueDateSchema,
          restrictPaymentMethodsToCountry: RestrictPaymentMethodsToCountrySchema,
          testmode: TestmodePatchSchema,
          issuer: IssuerSchema,
          billingAddress: BillingAddressSchema,
          shippingAddress: ShippingAddressSchema,
          billingEmail: v.pipe(v.string(), v.metadata({ examples: ['test@example.com'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/release-authorization',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(v.object({ profileId: ProfileIdSchema, testmode: TestmodeCreateSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/unmatched-credit-transfers',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId',
    sValidator(
      'param',
      v.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/match',
    sValidator(
      'param',
      v.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', UnmatchedCreditTransferMatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/return',
    sValidator(
      'param',
      v.object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sessions',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', SessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sessions/:sessionId',
    sValidator('param', v.object({ sessionId: SessionTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods',
    sValidator(
      'query',
      v.partial(
        v.object({
          sequenceType: SequenceTypeSchema,
          locale: LocaleSchema,
          amount: AmountSchema,
          resource: MethodResourceParameterSchema,
          billingCountry: v.pipe(v.string(), v.metadata({ examples: ['DE'] })),
          includeWallets: MethodIncludeWalletsParameterSchema,
          orderLineCategories: LineCategoriesSchema,
          profileId: ProfileTokenSchema,
          include: v.nullable(v.string()),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods/all',
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: LocaleSchema,
          amount: AmountSchema,
          include: v.nullable(v.string()),
          sequenceType: SequenceTypeSchema,
          profileId: ProfileTokenSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods/:methodId',
    sValidator('param', v.object({ methodId: MethodIdSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          locale: LocaleSchema,
          currency: v.pipe(v.string(), v.metadata({ examples: ['EUR'] })),
          profileId: ProfileTokenSchema,
          include: v.nullable(v.string()),
          sequenceType: SequenceTypeSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles/:profileId/methods/:methodId',
    sValidator('param', v.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId/methods/:methodId',
    sValidator('param', v.object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles/:profileId/methods/:methodId/issuers/:issuerId',
    sValidator(
      'param',
      v.object({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['edenred-france-sports'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          contractId: v.pipe(
            v.nullable(v.string()),
            v.description(
              'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
            ),
            v.metadata({ examples: ['ideal'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId/methods/:methodId/issuers/:issuerId',
    sValidator(
      'param',
      v.object({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.metadata({ examples: ['edenred-france-sports'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/refunds',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: RefundTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          embed: v.nullable(v.string()),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/refunds',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', RefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/refunds/:refundId',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          embed: v.nullable(v.string()),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payments/:paymentId/refunds/:refundId',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/refunds',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: RefundTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          embed: v.nullable(v.string()),
          profileId: ProfileTokenSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/chargebacks',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: ChargebackTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          embed: v.nullable(v.string()),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/chargebacks/:chargebackId',
    sValidator(
      'param',
      v.object({ paymentId: PaymentTokenSchema, chargebackId: ChargebackTokenSchema }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          embed: v.nullable(v.string()),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/chargebacks',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: ChargebackTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          embed: v.nullable(v.string()),
          sort: SortingSchema,
          profileId: v.nullable(ProfileTokenSchema),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/captures',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: CaptureTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          embed: v.nullable(v.string()),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/captures',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', EntityCaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/captures/:captureId',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema, captureId: CaptureTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          embed: v.nullable(v.string()),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/wallets/applepay/sessions',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        validationUrl: v.pipe(
          v.string(),
          v.description(
            'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
          ),
          v.metadata({
            examples: ['https://apple-pay-gateway-cert.apple.com/paymentservices/paymentSession'],
          }),
        ),
        domain: v.pipe(
          v.string(),
          v.description(
            "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
          ),
          v.metadata({ examples: ['pay.myshop.com'] }),
        ),
        profileId: v.optional(
          v.pipe(
            v.nullable(ProfileTokenSchema),
            v.description(
              'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in\nthe creation request. For organization-level credentials such as OAuth access tokens however, the\n`profileId` parameter is required.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: PaymentLinkTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-links',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        resource: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
            ),
            v.metadata({ examples: ['payment-link'], readOnly: true }),
          ),
        ),
        id: v.optional(
          v.pipe(
            PaymentLinkTokenSchema,
            v.description(
              'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
        mode: v.optional(ModeSchema),
        description: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
          ),
          v.metadata({ examples: ['Chess Board'] }),
        ),
        amount: v.optional(
          v.pipe(
            AmountNullableSchema,
            v.description(
              'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
            ),
          ),
        ),
        minimumAmount: v.optional(
          v.pipe(
            AmountNullableSchema,
            v.description(
              'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
            ),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
            ),
            v.metadata({ examples: [false], readOnly: true }),
          ),
        ),
        redirectUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
            ),
            v.metadata({ examples: ['https://webshop.example.org/payment-links/redirect/'] }),
          ),
        ),
        webhookUrl: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
            ),
            v.metadata({ examples: ['https://webshop.example.org/payment-links/webhook/'] }),
          ),
        ),
        lines: v.optional(
          v.pipe(
            v.nullable(v.array(PaymentLineItemSchema)),
            v.description(
              'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
            ),
          ),
        ),
        billingAddress: v.optional(
          v.pipe(
            PaymentAddressSchema,
            v.description(
              "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
            ),
          ),
        ),
        shippingAddress: v.optional(
          v.pipe(
            PaymentAddressSchema,
            v.description(
              "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
            ),
          ),
        ),
        profileId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
            ),
            v.metadata({ examples: ['pfl_QkEhN94Ba'] }),
          ),
        ),
        reusable: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description(
              'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        createdAt: v.optional(CreatedAtSchema),
        paidAt: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('The date and time the payment link became paid, in ISO 8601 format.'),
            v.metadata({ examples: ['2025-12-24T11:00:16+00:00'], readOnly: true }),
          ),
        ),
        expiresAt: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
            ),
            v.metadata({ examples: ['2025-12-24T11:00:16+00:00'] }),
          ),
        ),
        allowedMethods: v.optional(PaymentLinkMethodsSchema),
        applicationFee: v.optional(
          v.pipe(
            v.object({
              amount: v.pipe(
                AmountSchema,
                v.description(
                  "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
                ),
              ),
              description: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(255)),
                v.description(
                  'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
                ),
                v.metadata({ examples: ['Platform fee'] }),
              ),
            }),
            v.description(
              "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
            ),
          ),
        ),
        sequenceType: v.optional(
          v.pipe(
            PaymentLinkSequenceTypeSchema,
            v.description(
              'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
            ),
          ),
        ),
        customerId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
            ),
            v.metadata({ examples: ['cst_XimFHuaEzd'] }),
          ),
        ),
        testmode: v.optional(TestmodeCreateSchema),
        _links: v.optional(
          v.pipe(
            v.object({
              self: UrlSchema,
              paymentLink: v.pipe(
                UrlSchema,
                v.description(
                  'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
                ),
              ),
            }),
            v.description(
              'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
            ),
            v.metadata({ readOnly: true }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links/:paymentLinkId',
    sValidator('param', v.object({ paymentLinkId: PaymentLinkTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payment-links/:paymentLinkId',
    sValidator('param', v.object({ paymentLinkId: PaymentLinkTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ testmode: TestmodeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/payment-links/:paymentLinkId',
    sValidator('param', v.object({ paymentLinkId: PaymentLinkTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(255)),
            v.description(
              "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
            ),
            v.metadata({ examples: ['Chess Board'] }),
          ),
          minimumAmount: v.pipe(
            AmountSchema,
            v.description(
              'The minimum amount of the payment link. This property is only allowed when there is no amount provided.\nThe customer will be prompted to enter a value greater than or equal to the minimum amount.',
            ),
          ),
          archived: v.pipe(
            v.boolean(),
            v.description(
              'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
            ),
            v.metadata({ examples: [false] }),
          ),
          allowedMethods: PaymentLinkMethodsSchema,
          lines: v.pipe(
            v.nullable(v.array(PaymentLineItemSchema)),
            v.description(
              'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
            ),
          ),
          billingAddress: v.pipe(
            PaymentAddressSchema,
            v.description(
              "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
            ),
          ),
          shippingAddress: v.pipe(
            PaymentAddressSchema,
            v.description(
              "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
            ),
          ),
          testmode: TestmodePatchSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links/:paymentLinkId/payments',
    sValidator('param', v.object({ paymentLinkId: PaymentLinkTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: PaymentTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: TerminalTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/:terminalId',
    sValidator('param', v.object({ terminalId: TerminalTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/pairing-codes',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          profileId: v.pipe(v.string(), v.metadata({ examples: ['pfl_QkEhN94Ba'] })),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/pairing-codes',
    sValidator('query', v.partial(v.object({ include: v.nullable(v.string()) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        profileId: v.pipe(
          v.string(),
          v.description('The ID of the profile to pair the terminal with.'),
          v.metadata({ examples: ['pfl_jA9bC4DkFj3G'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/pairing-codes/:pairingCodeId',
    sValidator('param', v.object({ pairingCodeId: TerminalPairingCodeTokenSchema })),
    sValidator('query', v.partial(v.object({ include: v.nullable(v.string()) }))),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/terminals/pairing-codes/:pairingCodeId',
    sValidator('param', v.object({ pairingCodeId: TerminalPairingCodeTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/disputes',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
          from: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [10] }),
          ),
          status: DisputeStatusSchema,
          paymentId: PaymentTokenSchema,
          'sort[responseDueBefore]': DisputeSortResponseDueBeforeSchema,
          'sort[updatedAt]': DisputeSortUpdatedAtSchema,
          updatedSince: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.metadata({ examples: ['2026-01-15T10:30:00Z'] }),
          ),
          cursor: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['opaque-cursor-value'] })),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId',
    sValidator('param', v.object({ disputeId: DisputeTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          embed: DisputeEmbedSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId/defenses',
    sValidator('param', v.object({ disputeId: DisputeTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
          from: v.pipe(
            v.nullable(v.string()),
            v.metadata({ examples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [10] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:disputeId/defenses',
    sValidator('param', v.object({ disputeId: DisputeTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', CreateDefenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:disputeId/resolutions',
    sValidator('param', v.object({ disputeId: DisputeTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(64))),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', v.object({ type: ResolutionTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId/defenses/:defenseId',
    sValidator(
      'param',
      v.object({ disputeId: DisputeTokenSchema, defenseId: DisputeDefenseTokenSchema }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/files',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          from: v.nullable(v.string()),
          purpose: FilePurposeSchema,
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/files',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      v.object({
        file: v.pipe(
          v.file(),
          v.description(
            'A file to upload. Make sure that the specifications follow RFC 2388, which defines file transfers\nfor the multipart/form-data protocol.',
          ),
          v.metadata({ examples: ['shipping-receipt.pdf'] }),
        ),
        purpose: FilePurposeSchema,
        profileId: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'The identifier referring to the [profile](get-profile) this entity will belong to.',
            ),
            v.metadata({ examples: ['pfl_5B8cwPMGnU'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/files/:fileId',
    sValidator('param', v.object({ fileId: FileTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/routes',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/routes',
    sValidator('param', v.object({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', RouteCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/routes/:routeId',
    sValidator(
      'param',
      v.object({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: CustomerTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', EntityCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId',
    sValidator('param', v.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId',
    sValidator('param', v.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ testmode: TestmodeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/customers/:customerId',
    sValidator('param', v.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.intersect([EntityCustomerSchema, v.partial(v.object({ testmode: TestmodePatchSchema }))]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/payments',
    sValidator('param', v.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: PaymentTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          profileId: ProfileTokenSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/payments',
    sValidator('param', v.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/mandates',
    sValidator('param', v.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: MandateTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          scopes: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(MandateScopesSchema),
          ),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/mandates',
    sValidator('param', v.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', MandateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/mandates/:mandateId',
    sValidator(
      'param',
      v.object({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/mandates/:mandateId',
    sValidator(
      'param',
      v.object({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ testmode: TestmodeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions',
    sValidator('param', v.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: SubscriptionTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/subscriptions',
    sValidator('param', v.object({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    sValidator(
      'param',
      v.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    sValidator(
      'param',
      v.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ testmode: TestmodeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    sValidator(
      'param',
      v.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          amount: v.pipe(
            AmountSchema,
            v.description('Update the amount for future payments of this subscription.'),
          ),
          description: v.pipe(
            v.string(),
            v.description(
              "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
            ),
            v.metadata({ examples: ['Subscription of streaming channel'] }),
          ),
          interval: v.pipe(
            v.pipe(v.string(), v.regex(/^\d+ (days?|weeks?|months?)$/)),
            v.description(
              'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
            ),
            v.metadata({ examples: ['1 months'] }),
          ),
          startDate: v.pipe(
            v.string(),
            v.description('The start date of the subscription in `YYYY-MM-DD` format.'),
            v.metadata({ examples: ['2025-01-01'] }),
          ),
          times: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
            ),
            v.metadata({ examples: [6] }),
          ),
          metadata: v.pipe(
            MetadataSchema,
            v.description(
              'Provide any data you like, for example a string or a JSON object. We will save the data alongside the\nentity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to\napproximately 1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
            ),
          ),
          webhookUrl: v.pipe(
            v.string(),
            v.description(
              "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
            ),
            v.metadata({ examples: ['https://example.com/webhook'] }),
          ),
          mandateId: v.pipe(
            MandateTokenSchema,
            v.description('The mandate used for this subscription, if any.'),
          ),
          testmode: TestmodePatchSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          profileId: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['pfl_QkEhN94Ba'] })),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId/payments',
    sValidator(
      'param',
      v.object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          from: PaymentTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          profileId: ProfileTokenSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sales-invoices',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sales-invoices',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', SalesInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sales-invoices/:salesInvoiceId',
    sValidator('param', v.object({ salesInvoiceId: SalesInvoiceTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sales-invoices/:salesInvoiceId',
    sValidator('param', v.object({ salesInvoiceId: SalesInvoiceTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', DeleteValuesSalesInvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/sales-invoices/:salesInvoiceId',
    sValidator('param', v.object({ salesInvoiceId: SalesInvoiceTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.intersect([
        UpdateValuesSalesInvoiceSchema,
        v.partial(v.object({ testmode: TestmodePatchSchema })),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts',
    sValidator(
      'query',
      v.partial(
        v.object({
          iban: v.pipe(v.string(), v.metadata({ examples: ['NL95MLLE1234567890'] })),
          from: BusinessAccountTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/accounts',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.string(),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(80)),
          v.description('The name of the business account, as shown to the account holder.'),
          v.metadata({ examples: ['Main Checking Account'] }),
        ),
        currency: AccountCurrencySchema,
        testmode: v.optional(OauthTestmodeCreateSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId',
    sValidator('param', v.object({ businessAccountId: BusinessAccountTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions',
    sValidator('param', v.object({ businessAccountId: BusinessAccountTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          creditDebitIndicator: CreditDebitIndicatorSchema,
          processedAfter: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-02-01T00:00:00+00:00'] }),
          ),
          processedBefore: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2025-02-26T23:59:59+00:00'] }),
          ),
          from: BusinessAccountTransactionTokenSchema,
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions/:transactionId',
    sValidator(
      'param',
      v.object({
        businessAccountId: BusinessAccountTokenSchema,
        transactionId: BusinessAccountTransactionTokenSchema,
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/transfers',
    sValidator(
      'header',
      v.object({
        'x-client-signature': v.string(),
        'x-client-signed-at': v.string(),
        'idempotency-key': v.string(),
      }),
    ),
    sValidator('json', TransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/transfers/:businessAccountsTransferId',
    sValidator(
      'param',
      v.object({ businessAccountsTransferId: BusinessAccountTransferTokenSchema }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/payee-verifications',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', VerificationOfPayeeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/draft-transfers',
    sValidator(
      'query',
      v.partial(
        v.object({
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          status: DraftTransferStatusSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/draft-transfers',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', CreateDraftTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    sValidator('param', v.object({ draftTransferId: DraftTransferTokenSchema })),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    sValidator('param', v.object({ draftTransferId: DraftTransferTokenSchema })),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ testmode: TestmodeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payouts',
    sValidator(
      'query',
      v.partial(
        v.object({
          balanceId: v.pipe(
            v.nullable(v.pipe(v.string(), v.regex(/^bal_.+/))),
            v.metadata({ examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] }),
          ),
          from: v.nullable(v.string()),
          limit: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) => (input === 'null' ? null : input)),
              v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(250),
                ),
              ),
            ),
            v.metadata({ examples: [50] }),
          ),
          sort: SortingSchema,
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payouts',
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', PayoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payouts/:payoutId',
    sValidator(
      'param',
      v.object({
        payoutId: v.pipe(v.string(), v.metadata({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payouts/:payoutId',
    sValidator(
      'param',
      v.object({
        payoutId: v.pipe(v.string(), v.metadata({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] })),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          testmode: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.metadata({ examples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'idempotency-key': v.pipe(
            v.string(),
            v.metadata({ examples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': v.pipe(
            v.string(),
            v.metadata({ examples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': v.pipe(
            v.string(),
            v.metadata({ examples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
