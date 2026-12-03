import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['EUR'] }),
          ),
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceId: BalanceTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId/report',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceId: BalanceTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.String.annotate({ jsonSchemaExamples: ['2024-01-01'] }),
          until: Schema.String.annotate({ jsonSchemaExamples: ['2024-02-01'] }),
          grouping: Schema.optionalKey(BalanceReportGroupingSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ balanceId: BalanceTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateReportRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/:reportId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ reportId: ReportTokenSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          balanceId: Schema.optionalKey(Schema.NullOr(BalanceTokenSchema)),
          year: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2025'] }),
          ),
          month: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['1'] }),
          ),
          currencies: Schema.optionalKey(
            Schema.NullOr(CurrenciesSchema).annotate({ jsonSchemaExamples: ['EUR', 'EUR,GBP'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ settlementId: SettlementTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/payments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ settlementId: SettlementTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(PaymentTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          profileId: Schema.optionalKey(ProfileTokenSchema),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/captures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ settlementId: SettlementTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(CaptureTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/refunds',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ settlementId: SettlementTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(RefundTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/chargebacks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ settlementId: SettlementTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(ChargebackTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reference: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['2024.10000'] }),
          ),
          year: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [2024] }),
          ),
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices/:invoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ invoiceId: InvoiceTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/permissions/:permissionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ permissionId: PermissionTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: OrganizationTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ProfileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ profileId: ProfileTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ profileId: ProfileTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/profiles/:profileId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ profileId: ProfileTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
              jsonSchemaExamples: ['My new website name'],
            }),
          ),
          website: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
              jsonSchemaExamples: ['https://example.com'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
              jsonSchemaExamples: ['test@mollie.com'],
            }),
          ),
          phone: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: "The phone number associated with the profile's trade name or brand.",
              jsonSchemaExamples: ['+31208202071'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 500, {
                  expected: 'a string of at most 500 characters',
                }),
              ),
            ).annotate({
              description:
                "The products or services offered by the profile's website or application.",
              jsonSchemaExamples: ['My website description'],
            }),
          ),
          countriesOfActivity: Schema.optionalKey(
            Schema.NullOr(Schema.Array(Schema.String)).annotate({
              description:
                "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
              jsonSchemaExamples: [['NL', 'GB']],
            }),
          ),
          businessCategory: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
              jsonSchemaExamples: ['OTHER_MERCHANDISE'],
            }),
          ),
          mode: Schema.optionalKey(
            ModeSchema.annotate({
              description:
                'Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review\nthe profile before it can start accepting payments.',
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          organization: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'The name of the organization.',
                  jsonSchemaExamples: ['Mollie B.V.'],
                }),
              ),
              address: Schema.optionalKey(
                AddressSchema.annotate({ description: 'The address of the organization.' }),
              ),
              registrationNumber: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'The registration number of the organization at their local chamber of commerce.',
                  jsonSchemaExamples: ['30204462'],
                }),
              ),
              vatNumber: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
                  jsonSchemaExamples: ['NL815839091B01'],
                }),
              ),
              vatRegulation: Schema.optionalKey(OnboardingVatRegulationSchema),
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Struct({
              name: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
                  jsonSchemaExamples: ['Mollie'],
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
                  jsonSchemaExamples: ['https://www.mollie.com'],
                }),
              ),
              email: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
                  jsonSchemaExamples: ['info@mollie.com'],
                }),
              ),
              phone: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The phone number associated with the profile's trade name or brand.",
                  jsonSchemaExamples: ['+31208202070'],
                }),
              ),
              description: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({
                  description:
                    "The products or services offered by the profile's website or application.",
                  jsonSchemaExamples: ['Payment service provider'],
                }),
              ),
              businessCategory: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
                  jsonSchemaExamples: ['MONEY_SERVICES'],
                }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/clients/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: OrganizationTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ embed: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ClientLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          eventTypes: Schema.optionalKey(WebhookEventTypesSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.annotate({
            description: 'A name that identifies the webhook.',
            jsonSchemaExamples: ['Webhook #1'],
          }),
          url: Schema.String.annotate({
            description:
              'The URL Mollie will send the events to. This URL must be publicly accessible.',
            jsonSchemaExamples: ['https://mollie.com/'],
          }),
          eventTypes: Schema.Union([
            Schema.Array(WebhookEventTypesSchema).annotate({
              description:
                "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
            }),
            WebhookEventTypesSchema,
          ]),
          testmode: Schema.optionalKey(OauthTestmodeCreateSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookId: WebhookTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookId: WebhookTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ testmode: Schema.optionalKey(OauthTestmodeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/webhooks/:webhookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookId: WebhookTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A name that identifies the webhook.',
              jsonSchemaExamples: ['Webhook #1'],
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The URL Mollie will send the events to. This URL must be publicly accessible.',
              jsonSchemaExamples: ['https://mollie.com/'],
            }),
          ),
          eventTypes: Schema.optionalKey(
            Schema.Union([
              Schema.Array(WebhookEventTypesSchema).annotate({
                description:
                  "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
              }),
              WebhookEventTypesSchema,
            ]),
          ),
          testmode: Schema.optionalKey(TestmodePatchSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks/:webhookId/ping',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookId: WebhookTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ testmode: Schema.optionalKey(OauthTestmodeSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/:webhookEventId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ webhookEventId: WebhookEventTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntityBalanceTransferSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/balance-transfers/:balanceTransferId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ balanceTransferId: ConnectBalanceTransferTokenSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(PaymentTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ include: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.NullOr(Schema.String)),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payments/:paymentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ testmode: Schema.optionalKey(TestmodeCreateSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/payments/:paymentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(DescriptionSchema),
          redirectUrl: Schema.optionalKey(RedirectUrlSchema),
          cancelUrl: Schema.optionalKey(CancelUrlSchema),
          webhookUrl: Schema.optionalKey(WebhookUrlSchema),
          metadata: Schema.optionalKey(MetadataSchema),
          method: Schema.optionalKey(MethodRequestSchema),
          locale: Schema.optionalKey(Locale2Schema),
          dueDate: Schema.optionalKey(DueDateSchema),
          restrictPaymentMethodsToCountry: Schema.optionalKey(
            RestrictPaymentMethodsToCountrySchema,
          ),
          testmode: Schema.optionalKey(TestmodePatchSchema),
          issuer: Schema.optionalKey(IssuerSchema),
          billingAddress: Schema.optionalKey(BillingAddressSchema),
          shippingAddress: Schema.optionalKey(ShippingAddressSchema),
          billingEmail: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['test@example.com'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/release-authorization',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.optionalKey(ProfileIdSchema),
          testmode: Schema.optionalKey(TestmodeCreateSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/unmatched-credit-transfers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UnmatchedCreditTransferMatchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/return',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SessionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sessions/:sessionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ sessionId: SessionTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sequenceType: Schema.optionalKey(SequenceTypeSchema),
          locale: Schema.optionalKey(LocaleSchema),
          amount: Schema.optionalKey(AmountSchema),
          resource: Schema.optionalKey(MethodResourceParameterSchema),
          billingCountry: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['DE'] }),
          ),
          includeWallets: Schema.optionalKey(MethodIncludeWalletsParameterSchema),
          orderLineCategories: Schema.optionalKey(LineCategoriesSchema),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          include: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(LocaleSchema),
          amount: Schema.optionalKey(AmountSchema),
          include: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sequenceType: Schema.optionalKey(SequenceTypeSchema),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods/:methodId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ methodId: MethodIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locale: Schema.optionalKey(LocaleSchema),
          currency: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['EUR'] })),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          include: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sequenceType: Schema.optionalKey(SequenceTypeSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles/:profileId/methods/:methodId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId/methods/:methodId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ profileId: ProfileTokenSchema, methodId: MethodIdSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: ProfileTokenSchema,
          methodId: MethodIdWithIssuerSchema,
          issuerId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['edenred-france-sports'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contractId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
              jsonSchemaExamples: ['ideal'],
            }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: ProfileTokenSchema,
          methodId: MethodIdWithIssuerSchema,
          issuerId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ jsonSchemaExamples: ['edenred-france-sports'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/refunds',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(RefundTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/refunds',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RefundRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/refunds/:refundId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payments/:paymentId/refunds/:refundId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(RefundTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/chargebacks',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(ChargebackTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentId: PaymentTokenSchema, chargebackId: ChargebackTokenSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(ChargebackTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          sort: Schema.optionalKey(SortingSchema),
          profileId: Schema.optionalKey(Schema.NullOr(ProfileTokenSchema)),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/captures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(CaptureTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/captures',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntityCaptureSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/captures/:captureId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentId: PaymentTokenSchema, captureId: CaptureTokenSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          embed: Schema.optionalKey(Schema.NullOr(Schema.String)),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          validationUrl: Schema.String.annotate({
            description:
              'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
            jsonSchemaExamples: [
              'https://apple-pay-gateway-cert.apple.com/paymentservices/paymentSession',
            ],
          }),
          domain: Schema.String.annotate({
            description:
              "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
            jsonSchemaExamples: ['pay.myshop.com'],
          }),
          profileId: Schema.optionalKey(
            Schema.NullOr(ProfileTokenSchema).annotate({
              description:
                'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in\nthe creation request. For organization-level credentials such as OAuth access tokens however, the\n`profileId` parameter is required.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(PaymentLinkTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          resource: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
              jsonSchemaExamples: ['payment-link'],
              readOnly: true,
            }),
          ),
          id: Schema.optionalKey(
            PaymentLinkTokenSchema.annotate({
              description:
                'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
              readOnly: true,
            }),
          ),
          mode: Schema.optionalKey(ModeSchema),
          description: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
            jsonSchemaExamples: ['Chess Board'],
          }),
          amount: Schema.optionalKey(
            AmountNullableSchema.annotate({
              description:
                'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
            }),
          ),
          minimumAmount: Schema.optionalKey(
            AmountNullableSchema.annotate({
              description:
                'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
              jsonSchemaExamples: [false],
              readOnly: true,
            }),
          ),
          redirectUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
              jsonSchemaExamples: ['https://webshop.example.org/payment-links/redirect/'],
            }),
          ),
          webhookUrl: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
              jsonSchemaExamples: ['https://webshop.example.org/payment-links/webhook/'],
            }),
          ),
          lines: Schema.optionalKey(
            Schema.NullOr(Schema.Array(PaymentLineItemSchema)).annotate({
              description:
                'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
            }),
          ),
          billingAddress: Schema.optionalKey(
            PaymentAddressSchema.annotate({
              description:
                "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
            }),
          ),
          shippingAddress: Schema.optionalKey(
            PaymentAddressSchema.annotate({
              description:
                "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
            }),
          ),
          profileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
              jsonSchemaExamples: ['pfl_QkEhN94Ba'],
            }),
          ),
          reusable: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description:
                'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
              jsonSchemaExamples: [false],
            }),
          ),
          createdAt: Schema.optionalKey(CreatedAtSchema),
          paidAt: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The date and time the payment link became paid, in ISO 8601 format.',
              jsonSchemaExamples: ['2025-12-24T11:00:16+00:00'],
              readOnly: true,
            }),
          ),
          expiresAt: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
              jsonSchemaExamples: ['2025-12-24T11:00:16+00:00'],
            }),
          ),
          allowedMethods: Schema.optionalKey(PaymentLinkMethodsSchema),
          applicationFee: Schema.optionalKey(
            Schema.Struct({
              amount: AmountSchema.annotate({
                description:
                  "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
              }),
              description: Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 255, {
                  expected: 'a string of at most 255 characters',
                }),
              ).annotate({
                description:
                  'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
                jsonSchemaExamples: ['Platform fee'],
              }),
            }).annotate({
              description:
                "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
            }),
          ),
          sequenceType: Schema.optionalKey(
            PaymentLinkSequenceTypeSchema.annotate({
              description:
                'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
            }),
          ),
          customerId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description:
                '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
              jsonSchemaExamples: ['cst_XimFHuaEzd'],
            }),
          ),
          testmode: Schema.optionalKey(TestmodeCreateSchema),
          _links: Schema.optionalKey(
            Schema.Struct({
              self: UrlSchema,
              paymentLink: UrlSchema.annotate({
                description:
                  'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
              }),
            }).annotate({
              description:
                'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
              readOnly: true,
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links/:paymentLinkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentLinkId: PaymentLinkTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payment-links/:paymentLinkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentLinkId: PaymentLinkTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ testmode: Schema.optionalKey(TestmodeSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/payment-links/:paymentLinkId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentLinkId: PaymentLinkTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description:
                "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
              jsonSchemaExamples: ['Chess Board'],
            }),
          ),
          minimumAmount: Schema.optionalKey(
            AmountSchema.annotate({
              description:
                'The minimum amount of the payment link. This property is only allowed when there is no amount provided.\nThe customer will be prompted to enter a value greater than or equal to the minimum amount.',
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
              jsonSchemaExamples: [false],
            }),
          ),
          allowedMethods: Schema.optionalKey(PaymentLinkMethodsSchema),
          lines: Schema.optionalKey(
            Schema.NullOr(Schema.Array(PaymentLineItemSchema)).annotate({
              description:
                'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
            }),
          ),
          billingAddress: Schema.optionalKey(
            PaymentAddressSchema.annotate({
              description:
                "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
            }),
          ),
          shippingAddress: Schema.optionalKey(
            PaymentAddressSchema.annotate({
              description:
                "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
            }),
          ),
          testmode: Schema.optionalKey(TestmodePatchSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links/:paymentLinkId/payments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentLinkId: PaymentLinkTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(PaymentTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(TerminalTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/:terminalId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ terminalId: TerminalTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          profileId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['pfl_QkEhN94Ba'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/pairing-codes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ include: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profileId: Schema.String.annotate({
            description: 'The ID of the profile to pair the terminal with.',
            jsonSchemaExamples: ['pfl_jA9bC4DkFj3G'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/pairing-codes/:pairingCodeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pairingCodeId: TerminalPairingCodeTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ include: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/terminals/pairing-codes/:pairingCodeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ pairingCodeId: TerminalPairingCodeTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/disputes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          from: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['dsp_7MgL4wea46qkRcoTZjWEH'],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['dsp_7MgL4wea46qkRcoTZjWEH'],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [10] }),
          ),
          status: Schema.optionalKey(DisputeStatusSchema),
          paymentId: Schema.optionalKey(PaymentTokenSchema),
          'sort[responseDueBefore]': Schema.optionalKey(DisputeSortResponseDueBeforeSchema),
          'sort[updatedAt]': Schema.optionalKey(DisputeSortUpdatedAtSchema),
          updatedSince: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ jsonSchemaExamples: ['2026-01-15T10:30:00Z'] }),
          ),
          cursor: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['opaque-cursor-value'] }),
          ),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ disputeId: DisputeTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          embed: Schema.optionalKey(DisputeEmbedSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId/defenses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ disputeId: DisputeTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
          from: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              jsonSchemaExamples: ['dspd_5B8cwPMGnU6qLbRvo7qEZo'],
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [10] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:disputeId/defenses',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ disputeId: DisputeTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateDefenseRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:disputeId/resolutions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ disputeId: DisputeTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 64, {
                  expected: 'a string of at most 64 characters',
                }),
              ),
            ).annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426614174000'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ type: ResolutionTypeSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId/defenses/:defenseId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ disputeId: DisputeTokenSchema, defenseId: DisputeDefenseTokenSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          purpose: Schema.optionalKey(FilePurposeSchema),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.instanceOf(File).annotate({
            description:
              'A file to upload. Make sure that the specifications follow RFC 2388, which defines file transfers\nfor the multipart/form-data protocol.',
            jsonSchemaExamples: ['shipping-receipt.pdf'],
          }),
          purpose: FilePurposeSchema,
          profileId: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The identifier referring to the [profile](get-profile) this entity will belong to.',
              jsonSchemaExamples: ['pfl_5B8cwPMGnU'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/files/:fileId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ fileId: FileTokenSchema }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/routes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/routes',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: PaymentTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RouteCreateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/routes/:routeId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(CustomerTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EntityCustomerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ testmode: Schema.optionalKey(TestmodeSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/customers/:customerId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = EntityCustomerSchema
          const M1 = Schema.Struct({ testmode: Schema.optionalKey(TestmodePatchSchema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/payments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(PaymentTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/payments',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PaymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/mandates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(MandateTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          scopes: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(MandateScopesSchema)),
            ),
          ),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/mandates',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MandateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/mandates/:mandateId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ testmode: Schema.optionalKey(TestmodeSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(SubscriptionTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/subscriptions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ customerId: CustomerTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SubscriptionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ testmode: Schema.optionalKey(TestmodeSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          amount: Schema.optionalKey(
            AmountSchema.annotate({
              description: 'Update the amount for future payments of this subscription.',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
              jsonSchemaExamples: ['Subscription of streaming channel'],
            }),
          ),
          interval: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^\d+ (days?|weeks?|months?)$/)).annotate({
              description:
                'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
              jsonSchemaExamples: ['1 months'],
            }),
          ),
          startDate: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The start date of the subscription in `YYYY-MM-DD` format.',
              jsonSchemaExamples: ['2025-01-01'],
            }),
          ),
          times: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
              jsonSchemaExamples: [6],
            }),
          ),
          metadata: Schema.optionalKey(
            MetadataSchema.annotate({
              description:
                'Provide any data you like, for example a string or a JSON object. We will save the data alongside the\nentity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to\napproximately 1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
            }),
          ),
          webhookUrl: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
              jsonSchemaExamples: ['https://example.com/webhook'],
            }),
          ),
          mandateId: Schema.optionalKey(
            MandateTokenSchema.annotate({
              description: 'The mandate used for this subscription, if any.',
            }),
          ),
          testmode: Schema.optionalKey(TestmodePatchSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          profileId: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['pfl_QkEhN94Ba'] }),
          ),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(PaymentTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          profileId: Schema.optionalKey(ProfileTokenSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SalesInvoiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sales-invoices/:salesInvoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ salesInvoiceId: SalesInvoiceTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sales-invoices/:salesInvoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ salesInvoiceId: SalesInvoiceTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(DeleteValuesSalesInvoiceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/sales-invoices/:salesInvoiceId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ salesInvoiceId: SalesInvoiceTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = UpdateValuesSalesInvoiceSchema
          const M1 = Schema.Struct({ testmode: Schema.optionalKey(TestmodePatchSchema) })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          iban: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['NL95MLLE1234567890'] }),
          ),
          from: Schema.optionalKey(BusinessAccountTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(Schema.String),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 80, {
              expected: 'a string of at most 80 characters',
            }),
          ).annotate({
            description: 'The name of the business account, as shown to the account holder.',
            jsonSchemaExamples: ['Main Checking Account'],
          }),
          currency: AccountCurrencySchema,
          testmode: Schema.optionalKey(OauthTestmodeCreateSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ businessAccountId: BusinessAccountTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ businessAccountId: BusinessAccountTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          creditDebitIndicator: Schema.optionalKey(CreditDebitIndicatorSchema),
          processedAfter: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-02-01T00:00:00+00:00'] }),
          ),
          processedBefore: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2025-02-26T23:59:59+00:00'] }),
          ),
          from: Schema.optionalKey(BusinessAccountTransactionTokenSchema),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          businessAccountId: BusinessAccountTokenSchema,
          transactionId: BusinessAccountTransactionTokenSchema,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-client-signature': Schema.String,
          'x-client-signed-at': Schema.String,
          'idempotency-key': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(TransferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/transfers/:businessAccountsTransferId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ businessAccountsTransferId: BusinessAccountTransferTokenSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(VerificationOfPayeeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/draft-transfers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          status: Schema.optionalKey(DraftTransferStatusSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateDraftTransferRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ draftTransferId: DraftTransferTokenSchema })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ draftTransferId: DraftTransferTokenSchema })),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ testmode: Schema.optionalKey(TestmodeSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payouts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          balanceId: Schema.optionalKey(
            Schema.NullOr(Schema.String.check(Schema.isPattern(/^bal_.+/))).annotate({
              jsonSchemaExamples: ['bal_gVMhHKqSSRYJyPsuoPNFH'],
            }),
          ),
          from: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.NullOr(
                  Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(250),
                    ),
                ),
              ),
            ).annotate({ jsonSchemaExamples: [50] }),
          ),
          sort: Schema.optionalKey(SortingSchema),
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PayoutRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payouts/:payoutId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payoutId: Schema.String.annotate({
            jsonSchemaExamples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payoutId: Schema.String.annotate({
            jsonSchemaExamples: ['payout_j8NvRAM2WNZtsykpLEX8J'],
          }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          testmode: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({ jsonSchemaExamples: [false] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'idempotency-key': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['123e4567-e89b-12d3-a456-426'] }),
          ),
          'x-client-signature': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MEUCIQDx8sJvK3z...'] }),
          ),
          'x-client-signed-at': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2025-01-01T12:00:00Z'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
