import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator(
      'query',
      Type.Object({
        currency: Type.Optional(Type.Union([Type.String({ examples: ['EUR'] }), Type.Null()])),
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId',
    tbValidator('param', Type.Object({ balanceId: BalanceTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/primary',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId/report',
    tbValidator('param', Type.Object({ balanceId: BalanceTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.String({ examples: ['2024-01-01'] }),
        until: Type.String({ examples: ['2024-02-01'] }),
        grouping: Type.Optional(BalanceReportGroupingSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId/transactions',
    tbValidator('param', Type.Object({ balanceId: BalanceTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/reports',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', CreateReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/:reportId',
    tbValidator('param', Type.Object({ reportId: ReportTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        balanceId: Type.Optional(Type.Union([BalanceTokenSchema, Type.Null()])),
        year: Type.Optional(Type.Union([Type.String({ examples: ['2025'] }), Type.Null()])),
        month: Type.Optional(Type.Union([Type.String({ examples: ['1'] }), Type.Null()])),
        currencies: Type.Optional(Type.Union([CurrenciesSchema, Type.Null()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId',
    tbValidator('param', Type.Object({ settlementId: SettlementTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/open',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/next',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/payments',
    tbValidator('param', Type.Object({ settlementId: SettlementTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(PaymentTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        profileId: Type.Optional(ProfileTokenSchema),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/captures',
    tbValidator('param', Type.Object({ settlementId: SettlementTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(CaptureTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/refunds',
    tbValidator('param', Type.Object({ settlementId: SettlementTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(RefundTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/chargebacks',
    tbValidator('param', Type.Object({ settlementId: SettlementTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(ChargebackTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices',
    tbValidator(
      'query',
      Type.Object({
        reference: Type.Optional(
          Type.Union([Type.String({ examples: ['2024.10000'] }), Type.Null()]),
        ),
        year: Type.Optional(Type.Union([Type.String({ examples: [2024] }), Type.Null()])),
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices/:invoiceId',
    tbValidator('param', Type.Object({ invoiceId: InvoiceTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/permissions',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/permissions/:permissionId',
    tbValidator('param', Type.Object({ permissionId: PermissionTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/:organizationId',
    tbValidator('param', Type.Object({ organizationId: OrganizationTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/me',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/me/partner',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', ProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles/:profileId',
    tbValidator('param', Type.Object({ profileId: ProfileTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId',
    tbValidator('param', Type.Object({ profileId: ProfileTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/profiles/:profileId',
    tbValidator('param', Type.Object({ profileId: ProfileTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
              examples: ['My new website name'],
            }),
            Type.Null(),
          ]),
        ),
        website: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
              examples: ['https://example.com'],
            }),
            Type.Null(),
          ]),
        ),
        email: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
              examples: ['test@mollie.com'],
            }),
            Type.Null(),
          ]),
        ),
        phone: Type.Optional(
          Type.Union([
            Type.String({
              description: "The phone number associated with the profile's trade name or brand.",
              examples: ['+31208202071'],
            }),
            Type.Null(),
          ]),
        ),
        description: Type.Optional(
          Type.Union([
            Type.String({
              maxLength: 500,
              description:
                "The products or services offered by the profile's website or application.",
              examples: ['My website description'],
            }),
            Type.Null(),
          ]),
        ),
        countriesOfActivity: Type.Optional(
          Type.Union([
            Type.Array(Type.String(), {
              description:
                "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
              examples: [['NL', 'GB']],
            }),
            Type.Null(),
          ]),
        ),
        businessCategory: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
              examples: ['OTHER_MERCHANDISE'],
            }),
            Type.Null(),
          ]),
        ),
        mode: Type.Optional(ModeSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles/me',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/onboarding/me',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onboarding/me',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        organization: Type.Optional(
          Type.Object({
            name: Type.Optional(
              Type.String({
                description: 'The name of the organization.',
                examples: ['Mollie B.V.'],
              }),
            ),
            address: Type.Optional(AddressSchema),
            registrationNumber: Type.Optional(
              Type.String({
                description:
                  'The registration number of the organization at their local chamber of commerce.',
                examples: ['30204462'],
              }),
            ),
            vatNumber: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
                  examples: ['NL815839091B01'],
                }),
                Type.Null(),
              ]),
            ),
            vatRegulation: Type.Optional(OnboardingVatRegulationSchema),
          }),
        ),
        profile: Type.Optional(
          Type.Object({
            name: Type.Optional(
              Type.String({
                description:
                  "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
                examples: ['Mollie'],
              }),
            ),
            url: Type.Optional(
              Type.String({
                description:
                  "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
                examples: ['https://www.mollie.com'],
              }),
            ),
            email: Type.Optional(
              Type.String({
                description:
                  "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
                examples: ['info@mollie.com'],
              }),
            ),
            phone: Type.Optional(
              Type.String({
                description: "The phone number associated with the profile's trade name or brand.",
                examples: ['+31208202070'],
              }),
            ),
            description: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "The products or services offered by the profile's website or application.",
                  examples: ['Payment service provider'],
                }),
                Type.Null(),
              ]),
            ),
            businessCategory: Type.Optional(
              Type.String({
                description:
                  "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
                examples: ['MONEY_SERVICES'],
              }),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/capabilities',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/clients',
    tbValidator(
      'query',
      Type.Object({
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/clients/:organizationId',
    tbValidator('param', Type.Object({ organizationId: OrganizationTokenSchema })),
    tbValidator(
      'query',
      Type.Object({ embed: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/client-links',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', ClientLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        eventTypes: Type.Optional(WebhookEventTypesSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          description: 'A name that identifies the webhook.',
          examples: ['Webhook #1'],
        }),
        url: Type.String({
          description:
            'The URL Mollie will send the events to. This URL must be publicly accessible.',
          examples: ['https://mollie.com/'],
        }),
        eventTypes: Type.Union([
          Type.Array(WebhookEventTypesSchema, {
            description:
              "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
          }),
          WebhookEventTypesSchema,
        ]),
        testmode: Type.Optional(OauthTestmodeCreateSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: WebhookTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: WebhookTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', Type.Object({ testmode: Type.Optional(OauthTestmodeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/webhooks/:webhookId',
    tbValidator('param', Type.Object({ webhookId: WebhookTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            description: 'A name that identifies the webhook.',
            examples: ['Webhook #1'],
          }),
        ),
        url: Type.Optional(
          Type.String({
            description:
              'The URL Mollie will send the events to. This URL must be publicly accessible.',
            examples: ['https://mollie.com/'],
          }),
        ),
        eventTypes: Type.Optional(
          Type.Union([
            Type.Array(WebhookEventTypesSchema, {
              description:
                "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
            }),
            WebhookEventTypesSchema,
          ]),
        ),
        testmode: Type.Optional(TestmodePatchSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks/:webhookId/ping',
    tbValidator('param', Type.Object({ webhookId: WebhookTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', Type.Object({ testmode: Type.Optional(OauthTestmodeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/:webhookEventId',
    tbValidator('param', Type.Object({ webhookEventId: WebhookEventTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/balance-transfers',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/connect/balance-transfers',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', EntityBalanceTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/balance-transfers/:balanceTransferId',
    tbValidator('param', Type.Object({ balanceTransferId: ConnectBalanceTransferTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(PaymentTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        profileId: Type.Optional(ProfileTokenSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId',
    tbValidator('param', Type.Object({ paymentId: PaymentTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        include: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payments/:paymentId',
    tbValidator('param', Type.Object({ paymentId: PaymentTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', Type.Object({ testmode: Type.Optional(TestmodeCreateSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/payments/:paymentId',
    tbValidator('param', Type.Object({ paymentId: PaymentTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(DescriptionSchema),
        redirectUrl: Type.Optional(RedirectUrlSchema),
        cancelUrl: Type.Optional(CancelUrlSchema),
        webhookUrl: Type.Optional(WebhookUrlSchema),
        metadata: Type.Optional(MetadataSchema),
        method: Type.Optional(MethodRequestSchema),
        locale: Type.Optional(Locale2Schema),
        dueDate: Type.Optional(DueDateSchema),
        restrictPaymentMethodsToCountry: Type.Optional(RestrictPaymentMethodsToCountrySchema),
        testmode: Type.Optional(TestmodePatchSchema),
        issuer: Type.Optional(IssuerSchema),
        billingAddress: Type.Optional(BillingAddressSchema),
        shippingAddress: Type.Optional(ShippingAddressSchema),
        billingEmail: Type.Optional(Type.String({ examples: ['test@example.com'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/release-authorization',
    tbValidator('param', Type.Object({ paymentId: PaymentTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        profileId: Type.Optional(ProfileIdSchema),
        testmode: Type.Optional(TestmodeCreateSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/unmatched-credit-transfers',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId',
    tbValidator(
      'param',
      Type.Object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/match',
    tbValidator(
      'param',
      Type.Object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', UnmatchedCreditTransferMatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/return',
    tbValidator(
      'param',
      Type.Object({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sessions',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', SessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sessions/:sessionId',
    tbValidator('param', Type.Object({ sessionId: SessionTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods',
    tbValidator(
      'query',
      Type.Object({
        sequenceType: Type.Optional(SequenceTypeSchema),
        locale: Type.Optional(LocaleSchema),
        amount: Type.Optional(AmountSchema),
        resource: Type.Optional(MethodResourceParameterSchema),
        billingCountry: Type.Optional(Type.String({ examples: ['DE'] })),
        includeWallets: Type.Optional(MethodIncludeWalletsParameterSchema),
        orderLineCategories: Type.Optional(LineCategoriesSchema),
        profileId: Type.Optional(ProfileTokenSchema),
        include: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods/all',
    tbValidator(
      'query',
      Type.Object({
        locale: Type.Optional(LocaleSchema),
        amount: Type.Optional(AmountSchema),
        include: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sequenceType: Type.Optional(SequenceTypeSchema),
        profileId: Type.Optional(ProfileTokenSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods/:methodId',
    tbValidator('param', Type.Object({ methodId: MethodIdSchema })),
    tbValidator(
      'query',
      Type.Object({
        locale: Type.Optional(LocaleSchema),
        currency: Type.Optional(Type.String({ examples: ['EUR'] })),
        profileId: Type.Optional(ProfileTokenSchema),
        include: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sequenceType: Type.Optional(SequenceTypeSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles/:profileId/methods/:methodId',
    tbValidator('param', Type.Object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId/methods/:methodId',
    tbValidator('param', Type.Object({ profileId: ProfileTokenSchema, methodId: MethodIdSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles/:profileId/methods/:methodId/issuers/:issuerId',
    tbValidator(
      'param',
      Type.Object({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: Type.String({ minLength: 1, examples: ['edenred-france-sports'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        contractId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
              examples: ['ideal'],
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId/methods/:methodId/issuers/:issuerId',
    tbValidator(
      'param',
      Type.Object({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: Type.String({ minLength: 1, examples: ['edenred-france-sports'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/refunds',
    tbValidator('param', Type.Object({ paymentId: PaymentTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(RefundTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/refunds',
    tbValidator('param', Type.Object({ paymentId: PaymentTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', RefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/refunds/:refundId',
    tbValidator(
      'param',
      Type.Object({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payments/:paymentId/refunds/:refundId',
    tbValidator(
      'param',
      Type.Object({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/refunds',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(RefundTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        profileId: Type.Optional(ProfileTokenSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/chargebacks',
    tbValidator('param', Type.Object({ paymentId: PaymentTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(ChargebackTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/chargebacks/:chargebackId',
    tbValidator(
      'param',
      Type.Object({ paymentId: PaymentTokenSchema, chargebackId: ChargebackTokenSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/chargebacks',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(ChargebackTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        sort: Type.Optional(SortingSchema),
        profileId: Type.Optional(Type.Union([ProfileTokenSchema, Type.Null()])),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/captures',
    tbValidator('param', Type.Object({ paymentId: PaymentTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(CaptureTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/captures',
    tbValidator('param', Type.Object({ paymentId: PaymentTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', EntityCaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/captures/:captureId',
    tbValidator(
      'param',
      Type.Object({ paymentId: PaymentTokenSchema, captureId: CaptureTokenSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        embed: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/wallets/applepay/sessions',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        validationUrl: Type.String({
          description:
            'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
          examples: ['https://apple-pay-gateway-cert.apple.com/paymentservices/paymentSession'],
        }),
        domain: Type.String({
          description:
            "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
          examples: ['pay.myshop.com'],
        }),
        profileId: Type.Optional(Type.Union([ProfileTokenSchema, Type.Null()])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(PaymentLinkTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-links',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        resource: Type.Optional(
          Type.String({
            description:
              'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
            examples: ['payment-link'],
            readOnly: true,
          }),
        ),
        id: Type.Optional(PaymentLinkTokenSchema),
        mode: Type.Optional(ModeSchema),
        description: Type.String({
          maxLength: 255,
          description:
            "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
          examples: ['Chess Board'],
        }),
        amount: Type.Optional(AmountNullableSchema),
        minimumAmount: Type.Optional(AmountNullableSchema),
        archived: Type.Optional(
          Type.Boolean({
            description:
              'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
            examples: [false],
            readOnly: true,
          }),
        ),
        redirectUrl: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
              examples: ['https://webshop.example.org/payment-links/redirect/'],
            }),
            Type.Null(),
          ]),
        ),
        webhookUrl: Type.Optional(
          Type.Union([
            Type.String({
              description:
                "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
              examples: ['https://webshop.example.org/payment-links/webhook/'],
            }),
            Type.Null(),
          ]),
        ),
        lines: Type.Optional(
          Type.Union([
            Type.Array(PaymentLineItemSchema, {
              description:
                'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
            }),
            Type.Null(),
          ]),
        ),
        billingAddress: Type.Optional(PaymentAddressSchema),
        shippingAddress: Type.Optional(PaymentAddressSchema),
        profileId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
              examples: ['pfl_QkEhN94Ba'],
            }),
            Type.Null(),
          ]),
        ),
        reusable: Type.Optional(
          Type.Union([
            Type.Boolean({
              description:
                'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
              examples: [false],
            }),
            Type.Null(),
          ]),
        ),
        createdAt: Type.Optional(CreatedAtSchema),
        paidAt: Type.Optional(
          Type.Union([
            Type.String({
              description: 'The date and time the payment link became paid, in ISO 8601 format.',
              examples: ['2025-12-24T11:00:16+00:00'],
              readOnly: true,
            }),
            Type.Null(),
          ]),
        ),
        expiresAt: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
              examples: ['2025-12-24T11:00:16+00:00'],
            }),
            Type.Null(),
          ]),
        ),
        allowedMethods: Type.Optional(PaymentLinkMethodsSchema),
        applicationFee: Type.Optional(
          Type.Object(
            {
              amount: AmountSchema,
              description: Type.String({
                maxLength: 255,
                description:
                  'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
                examples: ['Platform fee'],
              }),
            },
            {
              description:
                "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
            },
          ),
        ),
        sequenceType: Type.Optional(PaymentLinkSequenceTypeSchema),
        customerId: Type.Optional(
          Type.Union([
            Type.String({
              description:
                '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
              examples: ['cst_XimFHuaEzd'],
            }),
            Type.Null(),
          ]),
        ),
        testmode: Type.Optional(TestmodeCreateSchema),
        _links: Type.Optional(
          Type.Object(
            { self: UrlSchema, paymentLink: UrlSchema },
            {
              description:
                'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
              readOnly: true,
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links/:paymentLinkId',
    tbValidator('param', Type.Object({ paymentLinkId: PaymentLinkTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payment-links/:paymentLinkId',
    tbValidator('param', Type.Object({ paymentLinkId: PaymentLinkTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', Type.Object({ testmode: Type.Optional(TestmodeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/payment-links/:paymentLinkId',
    tbValidator('param', Type.Object({ paymentLinkId: PaymentLinkTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        description: Type.Optional(
          Type.String({
            maxLength: 255,
            description:
              "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
            examples: ['Chess Board'],
          }),
        ),
        minimumAmount: Type.Optional(AmountSchema),
        archived: Type.Optional(
          Type.Boolean({
            description:
              'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
            examples: [false],
          }),
        ),
        allowedMethods: Type.Optional(PaymentLinkMethodsSchema),
        lines: Type.Optional(
          Type.Union([
            Type.Array(PaymentLineItemSchema, {
              description:
                'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
            }),
            Type.Null(),
          ]),
        ),
        billingAddress: Type.Optional(PaymentAddressSchema),
        shippingAddress: Type.Optional(PaymentAddressSchema),
        testmode: Type.Optional(TestmodePatchSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links/:paymentLinkId/payments',
    tbValidator('param', Type.Object({ paymentLinkId: PaymentLinkTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(PaymentTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(TerminalTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/:terminalId',
    tbValidator('param', Type.Object({ terminalId: TerminalTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/pairing-codes',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        profileId: Type.Optional(Type.String({ examples: ['pfl_QkEhN94Ba'] })),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/pairing-codes',
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        profileId: Type.String({
          description: 'The ID of the profile to pair the terminal with.',
          examples: ['pfl_jA9bC4DkFj3G'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/pairing-codes/:pairingCodeId',
    tbValidator('param', Type.Object({ pairingCodeId: TerminalPairingCodeTokenSchema })),
    tbValidator(
      'query',
      Type.Object({ include: Type.Optional(Type.Union([Type.String(), Type.Null()])) }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/terminals/pairing-codes/:pairingCodeId',
    tbValidator('param', Type.Object({ pairingCodeId: TerminalPairingCodeTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/disputes',
    tbValidator('param', Type.Object({ paymentId: PaymentTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        from: Type.Optional(
          Type.Union([Type.String({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] }), Type.Null()]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(
          Type.Union([Type.String({ examples: ['dsp_7MgL4wea46qkRcoTZjWEH'] }), Type.Null()]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        status: Type.Optional(DisputeStatusSchema),
        paymentId: Type.Optional(PaymentTokenSchema),
        'sort[responseDueBefore]': Type.Optional(DisputeSortResponseDueBeforeSchema),
        'sort[updatedAt]': Type.Optional(DisputeSortUpdatedAtSchema),
        updatedSince: Type.Optional(
          Type.Union([
            Type.String({ format: 'date-time', examples: ['2026-01-15T10:30:00Z'] }),
            Type.Null(),
          ]),
        ),
        cursor: Type.Optional(
          Type.Union([Type.String({ examples: ['opaque-cursor-value'] }), Type.Null()]),
        ),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId',
    tbValidator('param', Type.Object({ disputeId: DisputeTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        embed: Type.Optional(DisputeEmbedSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId/defenses',
    tbValidator('param', Type.Object({ disputeId: DisputeTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        from: Type.Optional(
          Type.Union([Type.String({ examples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'] }), Type.Null()]),
        ),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:disputeId/defenses',
    tbValidator('param', Type.Object({ disputeId: DisputeTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([
            Type.String({ maxLength: 64, examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
            Type.Null(),
          ]),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', CreateDefenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:disputeId/resolutions',
    tbValidator('param', Type.Object({ disputeId: DisputeTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.Union([
            Type.String({ maxLength: 64, examples: ['123e4567-e89b-12d3-a456-426614174000'] }),
            Type.Null(),
          ]),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', Type.Object({ type: ResolutionTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId/defenses/:defenseId',
    tbValidator(
      'param',
      Type.Object({ disputeId: DisputeTokenSchema, defenseId: DisputeDefenseTokenSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/files',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        purpose: Type.Optional(FilePurposeSchema),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/files',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'form',
      Type.Object({
        file: Type.String({
          description:
            'A file to upload. Make sure that the specifications follow RFC 2388, which defines file transfers\nfor the multipart/form-data protocol.',
          examples: ['shipping-receipt.pdf'],
        }),
        purpose: FilePurposeSchema,
        profileId: Type.Optional(
          Type.String({
            description:
              'The identifier referring to the [profile](get-profile) this entity will belong to.',
            examples: ['pfl_5B8cwPMGnU'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/files/:fileId',
    tbValidator('param', Type.Object({ fileId: FileTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/routes',
    tbValidator('param', Type.Object({ paymentId: PaymentTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/routes',
    tbValidator('param', Type.Object({ paymentId: PaymentTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', RouteCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/routes/:routeId',
    tbValidator(
      'param',
      Type.Object({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(CustomerTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', EntityCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId',
    tbValidator('param', Type.Object({ customerId: CustomerTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId',
    tbValidator('param', Type.Object({ customerId: CustomerTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', Type.Object({ testmode: Type.Optional(TestmodeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/customers/:customerId',
    tbValidator('param', Type.Object({ customerId: CustomerTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        EntityCustomerSchema,
        Type.Object({ testmode: Type.Optional(TestmodePatchSchema) }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/payments',
    tbValidator('param', Type.Object({ customerId: CustomerTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(PaymentTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        profileId: Type.Optional(ProfileTokenSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/payments',
    tbValidator('param', Type.Object({ customerId: CustomerTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/mandates',
    tbValidator('param', Type.Object({ customerId: CustomerTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(MandateTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        scopes: Type.Optional(Type.Array(MandateScopesSchema)),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/mandates',
    tbValidator('param', Type.Object({ customerId: CustomerTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', MandateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/mandates/:mandateId',
    tbValidator(
      'param',
      Type.Object({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/mandates/:mandateId',
    tbValidator(
      'param',
      Type.Object({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', Type.Object({ testmode: Type.Optional(TestmodeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions',
    tbValidator('param', Type.Object({ customerId: CustomerTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(SubscriptionTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/subscriptions',
    tbValidator('param', Type.Object({ customerId: CustomerTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    tbValidator(
      'param',
      Type.Object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    tbValidator(
      'param',
      Type.Object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', Type.Object({ testmode: Type.Optional(TestmodeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    tbValidator(
      'param',
      Type.Object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        amount: Type.Optional(AmountSchema),
        description: Type.Optional(
          Type.String({
            description:
              "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
            examples: ['Subscription of streaming channel'],
          }),
        ),
        interval: Type.Optional(
          Type.String({
            pattern: '^\\d+ (days?|weeks?|months?)$',
            description:
              'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
            examples: ['1 months'],
          }),
        ),
        startDate: Type.Optional(
          Type.String({
            description: 'The start date of the subscription in `YYYY-MM-DD` format.',
            examples: ['2025-01-01'],
          }),
        ),
        times: Type.Optional(
          Type.Integer({
            description:
              'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
            examples: [6],
          }),
        ),
        metadata: Type.Optional(MetadataSchema),
        webhookUrl: Type.Optional(
          Type.String({
            description:
              "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
            examples: ['https://example.com/webhook'],
          }),
        ),
        mandateId: Type.Optional(MandateTokenSchema),
        testmode: Type.Optional(TestmodePatchSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        profileId: Type.Optional(
          Type.Union([Type.String({ examples: ['pfl_QkEhN94Ba'] }), Type.Null()]),
        ),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId/payments',
    tbValidator(
      'param',
      Type.Object({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(PaymentTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        profileId: Type.Optional(ProfileTokenSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sales-invoices',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sales-invoices',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', SalesInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sales-invoices/:salesInvoiceId',
    tbValidator('param', Type.Object({ salesInvoiceId: SalesInvoiceTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sales-invoices/:salesInvoiceId',
    tbValidator('param', Type.Object({ salesInvoiceId: SalesInvoiceTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', DeleteValuesSalesInvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/sales-invoices/:salesInvoiceId',
    tbValidator('param', Type.Object({ salesInvoiceId: SalesInvoiceTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Intersect([
        UpdateValuesSalesInvoiceSchema,
        Type.Object({ testmode: Type.Optional(TestmodePatchSchema) }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts',
    tbValidator(
      'query',
      Type.Object({
        iban: Type.Optional(Type.String({ examples: ['NL95MLLE1234567890'] })),
        from: Type.Optional(BusinessAccountTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/accounts',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(Type.String()),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          minLength: 1,
          maxLength: 80,
          description: 'The name of the business account, as shown to the account holder.',
          examples: ['Main Checking Account'],
        }),
        currency: AccountCurrencySchema,
        testmode: Type.Optional(OauthTestmodeCreateSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId',
    tbValidator('param', Type.Object({ businessAccountId: BusinessAccountTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions',
    tbValidator('param', Type.Object({ businessAccountId: BusinessAccountTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        creditDebitIndicator: Type.Optional(CreditDebitIndicatorSchema),
        processedAfter: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-02-01T00:00:00+00:00'] }),
        ),
        processedBefore: Type.Optional(
          Type.String({ format: 'date-time', examples: ['2025-02-26T23:59:59+00:00'] }),
        ),
        from: Type.Optional(BusinessAccountTransactionTokenSchema),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions/:transactionId',
    tbValidator(
      'param',
      Type.Object({
        businessAccountId: BusinessAccountTokenSchema,
        transactionId: BusinessAccountTransactionTokenSchema,
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/transfers',
    tbValidator(
      'header',
      Type.Object({
        'x-client-signature': Type.String(),
        'x-client-signed-at': Type.String(),
        'idempotency-key': Type.String(),
      }),
    ),
    tbValidator('json', TransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/transfers/:businessAccountsTransferId',
    tbValidator(
      'param',
      Type.Object({ businessAccountsTransferId: BusinessAccountTransferTokenSchema }),
    ),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/payee-verifications',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', VerificationOfPayeeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/draft-transfers',
    tbValidator(
      'query',
      Type.Object({
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        status: Type.Optional(DraftTransferStatusSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/draft-transfers',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', CreateDraftTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    tbValidator('param', Type.Object({ draftTransferId: DraftTransferTokenSchema })),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    tbValidator('param', Type.Object({ draftTransferId: DraftTransferTokenSchema })),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', Type.Object({ testmode: Type.Optional(TestmodeSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payouts',
    tbValidator(
      'query',
      Type.Object({
        balanceId: Type.Optional(
          Type.Union([
            Type.String({ pattern: '^bal_.+', examples: ['bal_gVMhHKqSSRYJyPsuoPNFH'] }),
            Type.Null(),
          ]),
        ),
        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
        limit: Type.Optional(
          Type.Union([
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 250,
                () => 'must be <= 250',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
            Type.Null(),
          ]),
        ),
        sort: Type.Optional(SortingSchema),
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payouts',
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    tbValidator('json', PayoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payouts/:payoutId',
    tbValidator(
      'param',
      Type.Object({ payoutId: Type.String({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payouts/:payoutId',
    tbValidator(
      'param',
      Type.Object({ payoutId: Type.String({ examples: ['payout_j8NvRAM2WNZtsykpLEX8J'] }) }),
    ),
    tbValidator(
      'query',
      Type.Object({
        testmode: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'idempotency-key': Type.Optional(
          Type.String({ examples: ['123e4567-e89b-12d3-a456-426'] }),
        ),
        'x-client-signature': Type.Optional(Type.String({ examples: ['MEUCIQDx8sJvK3z...'] })),
        'x-client-signed-at': Type.Optional(Type.String({ examples: ['2025-01-01T12:00:00Z'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
