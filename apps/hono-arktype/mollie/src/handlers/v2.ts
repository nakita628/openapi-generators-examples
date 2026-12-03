import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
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
      type({
        'currency?': 'string | null',
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId',
    sValidator('param', type({ balanceId: BalanceTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/primary',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId/report',
    sValidator('param', type({ balanceId: BalanceTokenSchema })),
    sValidator(
      'query',
      type({
        from: 'string',
        until: 'string',
        'grouping?': BalanceReportGroupingSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/balances/:balanceId/transactions',
    sValidator('param', type({ balanceId: BalanceTokenSchema })),
    sValidator(
      'query',
      type({
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/reports',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', CreateReportRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/reports/:reportId',
    sValidator('param', type({ reportId: ReportTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements',
    sValidator(
      'query',
      type({
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'balanceId?': type(BalanceTokenSchema).or('null'),
        'year?': 'string | null',
        'month?': 'string | null',
        'currencies?': type(CurrenciesSchema).or('null'),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId',
    sValidator('param', type({ settlementId: SettlementTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/open',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/next',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/payments',
    sValidator('param', type({ settlementId: SettlementTokenSchema })),
    sValidator(
      'query',
      type({
        'from?': PaymentTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'profileId?': ProfileTokenSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/captures',
    sValidator('param', type({ settlementId: SettlementTokenSchema })),
    sValidator(
      'query',
      type({
        'from?': CaptureTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'embed?': 'string | null',
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/refunds',
    sValidator('param', type({ settlementId: SettlementTokenSchema })),
    sValidator(
      'query',
      type({
        'from?': RefundTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'embed?': 'string | null',
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/settlements/:settlementId/chargebacks',
    sValidator('param', type({ settlementId: SettlementTokenSchema })),
    sValidator(
      'query',
      type({
        'from?': ChargebackTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'embed?': 'string | null',
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices',
    sValidator(
      'query',
      type({
        'reference?': 'string | null',
        'year?': 'string | null',
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/invoices/:invoiceId',
    sValidator('param', type({ invoiceId: InvoiceTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/permissions',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/permissions/:permissionId',
    sValidator('param', type({ permissionId: PermissionTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/:organizationId',
    sValidator('param', type({ organizationId: OrganizationTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/me',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/organizations/me/partner',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles',
    sValidator(
      'query',
      type({
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', ProfileRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles/:profileId',
    sValidator('param', type({ profileId: ProfileTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId',
    sValidator('param', type({ profileId: ProfileTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/profiles/:profileId',
    sValidator('param', type({ profileId: ProfileTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string | null').describe(
          "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
        ),
        'website?': type('string | null').describe(
          "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
        ),
        'email?': type('string | null').describe(
          "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
        ),
        'phone?': type('string | null').describe(
          "The phone number associated with the profile's trade name or brand.",
        ),
        'description?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'),
          ),
        )
          .or('null')
          .describe("The products or services offered by the profile's website or application."),
        'countriesOfActivity?': type('string[] | null').describe(
          "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
        ),
        'businessCategory?': type('string | null').describe(
          "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
        ),
        'mode?': ModeSchema.describe(
          'Updating a profile from `test` mode to `live` mode will trigger a verification process, where we review\nthe profile before it can start accepting payments.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/profiles/me',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/onboarding/me',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/onboarding/me',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'organization?': type({
          'name?': type('string').describe('The name of the organization.'),
          'address?': AddressSchema.describe('The address of the organization.'),
          'registrationNumber?': type('string').describe(
            'The registration number of the organization at their local chamber of commerce.',
          ),
          'vatNumber?': type('string | null').describe(
            'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
          ),
          'vatRegulation?': OnboardingVatRegulationSchema,
        }),
        'profile?': type({
          'name?': type('string').describe(
            "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
          ),
          'url?': type('string').describe(
            "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
          ),
          'email?': type('string').describe(
            "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
          ),
          'phone?': type('string').describe(
            "The phone number associated with the profile's trade name or brand.",
          ),
          'description?': type('string | null').describe(
            "The products or services offered by the profile's website or application.",
          ),
          'businessCategory?': type('string').describe(
            "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
          ),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/capabilities',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/clients',
    sValidator(
      'query',
      type({
        'embed?': 'string | null',
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/clients/:organizationId',
    sValidator('param', type({ organizationId: OrganizationTokenSchema })),
    sValidator('query', type({ 'embed?': 'string | null' })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/client-links',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', ClientLinkRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks',
    sValidator(
      'query',
      type({
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'eventTypes?': WebhookEventTypesSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        name: type('string').describe('A name that identifies the webhook.'),
        url: type('string').describe(
          'The URL Mollie will send the events to. This URL must be publicly accessible.',
        ),
        eventTypes: type(
          type(WebhookEventTypesSchema)
            .array()
            .describe(
              "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
            ),
        ).or(WebhookEventTypesSchema),
        'testmode?': OauthTestmodeCreateSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/webhooks/:webhookId',
    sValidator('param', type({ webhookId: WebhookTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/webhooks/:webhookId',
    sValidator('param', type({ webhookId: WebhookTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', type({ 'testmode?': OauthTestmodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/webhooks/:webhookId',
    sValidator('param', type({ webhookId: WebhookTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'name?': type('string').describe('A name that identifies the webhook.'),
        'url?': type('string').describe(
          'The URL Mollie will send the events to. This URL must be publicly accessible.',
        ),
        'eventTypes?': type(
          type(WebhookEventTypesSchema)
            .array()
            .describe(
              "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
            ),
        ).or(WebhookEventTypesSchema),
        'testmode?': TestmodePatchSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/webhooks/:webhookId/ping',
    sValidator('param', type({ webhookId: WebhookTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', type({ 'testmode?': OauthTestmodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/events/:webhookEventId',
    sValidator('param', type({ webhookEventId: WebhookEventTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/balance-transfers',
    sValidator(
      'query',
      type({
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/connect/balance-transfers',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', EntityBalanceTransferSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/connect/balance-transfers/:balanceTransferId',
    sValidator('param', type({ balanceTransferId: ConnectBalanceTransferTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments',
    sValidator(
      'query',
      type({
        'from?': PaymentTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'profileId?': ProfileTokenSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments',
    sValidator('query', type({ 'include?': 'string | null' })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId',
    sValidator('param', type({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      type({
        'include?': 'string | null',
        'embed?': 'string | null',
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payments/:paymentId',
    sValidator('param', type({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', type({ 'testmode?': TestmodeCreateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/payments/:paymentId',
    sValidator('param', type({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'description?': DescriptionSchema,
        'redirectUrl?': RedirectUrlSchema,
        'cancelUrl?': CancelUrlSchema,
        'webhookUrl?': WebhookUrlSchema,
        'metadata?': MetadataSchema,
        'method?': MethodRequestSchema,
        'locale?': Locale2Schema,
        'dueDate?': DueDateSchema,
        'restrictPaymentMethodsToCountry?': RestrictPaymentMethodsToCountrySchema,
        'testmode?': TestmodePatchSchema,
        'issuer?': IssuerSchema,
        'billingAddress?': BillingAddressSchema,
        'shippingAddress?': ShippingAddressSchema,
        'billingEmail?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/release-authorization',
    sValidator('param', type({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', type({ 'profileId?': ProfileIdSchema, 'testmode?': TestmodeCreateSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/unmatched-credit-transfers',
    sValidator(
      'query',
      type({
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId',
    sValidator('param', type({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/match',
    sValidator('param', type({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', UnmatchedCreditTransferMatchRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/unmatched-credit-transfers/:unmatchedCreditTransferId/return',
    sValidator('param', type({ unmatchedCreditTransferId: UnmatchedCreditTransferTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sessions',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', SessionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sessions/:sessionId',
    sValidator('param', type({ sessionId: SessionTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods',
    sValidator(
      'query',
      type({
        'sequenceType?': SequenceTypeSchema,
        'locale?': LocaleSchema,
        'amount?': AmountSchema,
        'resource?': MethodResourceParameterSchema,
        'billingCountry?': 'string',
        'includeWallets?': MethodIncludeWalletsParameterSchema,
        'orderLineCategories?': LineCategoriesSchema,
        'profileId?': ProfileTokenSchema,
        'include?': 'string | null',
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods/all',
    sValidator(
      'query',
      type({
        'locale?': LocaleSchema,
        'amount?': AmountSchema,
        'include?': 'string | null',
        'sequenceType?': SequenceTypeSchema,
        'profileId?': ProfileTokenSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/methods/:methodId',
    sValidator('param', type({ methodId: MethodIdSchema })),
    sValidator(
      'query',
      type({
        'locale?': LocaleSchema,
        'currency?': 'string',
        'profileId?': ProfileTokenSchema,
        'include?': 'string | null',
        'sequenceType?': SequenceTypeSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles/:profileId/methods/:methodId',
    sValidator('param', type({ profileId: ProfileTokenSchema, methodId: MethodIdSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId/methods/:methodId',
    sValidator('param', type({ profileId: ProfileTokenSchema, methodId: MethodIdSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/profiles/:profileId/methods/:methodId/issuers/:issuerId',
    sValidator(
      'param',
      type({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'contractId?': type('string | null').describe(
          'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/profiles/:profileId/methods/:methodId/issuers/:issuerId',
    sValidator(
      'param',
      type({
        profileId: ProfileTokenSchema,
        methodId: MethodIdWithIssuerSchema,
        issuerId: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/refunds',
    sValidator('param', type({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      type({
        'from?': RefundTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'embed?': 'string | null',
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/refunds',
    sValidator('param', type({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', RefundRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/refunds/:refundId',
    sValidator('param', type({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema })),
    sValidator(
      'query',
      type({
        'embed?': 'string | null',
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payments/:paymentId/refunds/:refundId',
    sValidator('param', type({ paymentId: PaymentTokenSchema, refundId: RefundTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/refunds',
    sValidator(
      'query',
      type({
        'from?': RefundTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'embed?': 'string | null',
        'profileId?': ProfileTokenSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/chargebacks',
    sValidator('param', type({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      type({
        'from?': ChargebackTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'embed?': 'string | null',
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/chargebacks/:chargebackId',
    sValidator(
      'param',
      type({ paymentId: PaymentTokenSchema, chargebackId: ChargebackTokenSchema }),
    ),
    sValidator(
      'query',
      type({
        'embed?': 'string | null',
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/chargebacks',
    sValidator(
      'query',
      type({
        'from?': ChargebackTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'embed?': 'string | null',
        'sort?': SortingSchema,
        'profileId?': type(ProfileTokenSchema).or('null'),
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/captures',
    sValidator('param', type({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      type({
        'from?': CaptureTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'embed?': 'string | null',
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/captures',
    sValidator('param', type({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', EntityCaptureSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/captures/:captureId',
    sValidator('param', type({ paymentId: PaymentTokenSchema, captureId: CaptureTokenSchema })),
    sValidator(
      'query',
      type({
        'embed?': 'string | null',
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/wallets/applepay/sessions',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        validationUrl: type('string').describe(
          'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
        ),
        domain: type('string').describe(
          "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
        ),
        'profileId?': type(ProfileTokenSchema)
          .or('null')
          .describe(
            'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in\nthe creation request. For organization-level credentials such as OAuth access tokens however, the\n`profileId` parameter is required.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links',
    sValidator(
      'query',
      type({
        'from?': PaymentLinkTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payment-links',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'resource?': type('string').describe(
          'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
        ),
        'id?': PaymentLinkTokenSchema.describe(
          'The identifier uniquely referring to this payment link. Example: `pl_4Y0eZitmBnQ6IDoMqZQKh`.',
        ),
        'mode?': ModeSchema,
        description: type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
          ),
        'amount?': AmountNullableSchema.describe(
          'The amount of the payment link. If no amount is provided initially, the customer will be prompted to enter an\namount.',
        ),
        'minimumAmount?': AmountNullableSchema.describe(
          'The minimum amount of the payment link. This property is only allowed when there is no amount provided. The\ncustomer will be prompted to enter a value greater than or equal to the minimum amount.',
        ),
        'archived?': type('boolean').describe(
          'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
        ),
        'redirectUrl?': type('string | null').describe(
          'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
        ),
        'webhookUrl?': type('string | null').describe(
          "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
        ),
        'lines?': type(type(PaymentLineItemSchema).array())
          .or('null')
          .describe(
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
          ),
        'billingAddress?': PaymentAddressSchema.describe(
          "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
        ),
        'shippingAddress?': PaymentAddressSchema.describe(
          "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
        ),
        'profileId?': type('string | null').describe(
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
        ),
        'reusable?': type('boolean | null').describe(
          'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
        ),
        'createdAt?': CreatedAtSchema,
        'paidAt?': type('string | null').describe(
          'The date and time the payment link became paid, in ISO 8601 format.',
        ),
        'expiresAt?': type('string | null').describe(
          'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
        ),
        'allowedMethods?': PaymentLinkMethodsSchema,
        'applicationFee?': type({
          amount: AmountSchema.describe(
            "The fee that you wish to charge.\n\nBe careful to leave enough space for Mollie's own fees to be deducted as well. For example, you cannot charge\na €0.99 fee on a €1.00 payment.",
          ),
          description: type('string')
            .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
            .describe(
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
            ),
        }).describe(
          "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
        ),
        'sequenceType?': PaymentLinkSequenceTypeSchema.describe(
          'If set to `first`, a payment mandate is established right after a payment is made by the customer.\n\nDefaults to `oneoff`, which is a regular payment link and will not establish a mandate after payment.\n\nThe mandate ID can be retrieved by making a call to the\n[Payment Link Payments Endpoint](get-payment-link-payments).',
        ),
        'customerId?': type('string | null').describe(
          '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
        ),
        'testmode?': TestmodeCreateSchema,
        '_links?': type({
          self: UrlSchema,
          paymentLink: UrlSchema.describe(
            'The URL your customer should visit to make the payment. This is where you should redirect the customer to.',
          ),
        }).describe(
          'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links/:paymentLinkId',
    sValidator('param', type({ paymentLinkId: PaymentLinkTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payment-links/:paymentLinkId',
    sValidator('param', type({ paymentLinkId: PaymentLinkTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', type({ 'testmode?': TestmodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/payment-links/:paymentLinkId',
    sValidator('param', type({ paymentLinkId: PaymentLinkTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
          .describe(
            "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
          ),
        'minimumAmount?': AmountSchema.describe(
          'The minimum amount of the payment link. This property is only allowed when there is no amount provided.\nThe customer will be prompted to enter a value greater than or equal to the minimum amount.',
        ),
        'archived?': type('boolean').describe(
          'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
        ),
        'allowedMethods?': PaymentLinkMethodsSchema,
        'lines?': type(type(PaymentLineItemSchema).array())
          .or('null')
          .describe(
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
          ),
        'billingAddress?': PaymentAddressSchema.describe(
          "The customer's billing address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.\n\nRequired for payment method `in3`, `klarna`, `billie` and `riverty`.",
        ),
        'shippingAddress?': PaymentAddressSchema.describe(
          "The customer's shipping address details. We advise to provide these details to improve fraud protection and\nconversion.\n\nShould include `email` or a valid postal address consisting of `streetAndNumber`, `postalCode`, `city` and\n`country`.",
        ),
        'testmode?': TestmodePatchSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payment-links/:paymentLinkId/payments',
    sValidator('param', type({ paymentLinkId: PaymentLinkTokenSchema })),
    sValidator(
      'query',
      type({
        'from?': PaymentTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals',
    sValidator(
      'query',
      type({
        'from?': TerminalTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/:terminalId',
    sValidator('param', type({ terminalId: TerminalTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/pairing-codes',
    sValidator(
      'query',
      type({
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'profileId?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/terminals/pairing-codes',
    sValidator('query', type({ 'include?': 'string | null' })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        profileId: type('string').describe('The ID of the profile to pair the terminal with.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/terminals/pairing-codes/:pairingCodeId',
    sValidator('param', type({ pairingCodeId: TerminalPairingCodeTokenSchema })),
    sValidator('query', type({ 'include?': 'string | null' })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/terminals/pairing-codes/:pairingCodeId',
    sValidator('param', type({ pairingCodeId: TerminalPairingCodeTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/disputes',
    sValidator('param', type({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes',
    sValidator(
      'query',
      type({
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'status?': DisputeStatusSchema,
        'paymentId?': PaymentTokenSchema,
        'sort[responseDueBefore]?': DisputeSortResponseDueBeforeSchema,
        'sort[updatedAt]?': DisputeSortUpdatedAtSchema,
        'updatedSince?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'cursor?': 'string | null',
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId',
    sValidator('param', type({ disputeId: DisputeTokenSchema })),
    sValidator(
      'query',
      type({
        'embed?': DisputeEmbedSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId/defenses',
    sValidator('param', type({ disputeId: DisputeTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:disputeId/defenses',
    sValidator('param', type({ disputeId: DisputeTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
          ),
        ).or('null'),
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', CreateDefenseRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/disputes/:disputeId/resolutions',
    sValidator('param', type({ disputeId: DisputeTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
          ),
        ).or('null'),
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', type({ type: ResolutionTypeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/disputes/:disputeId/defenses/:defenseId',
    sValidator(
      'param',
      type({ disputeId: DisputeTokenSchema, defenseId: DisputeDefenseTokenSchema }),
    ),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/files',
    sValidator(
      'query',
      type({
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'from?': 'string | null',
        'purpose?': FilePurposeSchema,
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/files',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'form',
      type({
        file: type('File').describe(
          'A file to upload. Make sure that the specifications follow RFC 2388, which defines file transfers\nfor the multipart/form-data protocol.',
        ),
        purpose: FilePurposeSchema,
        'profileId?': type('string').describe(
          'The identifier referring to the [profile](get-profile) this entity will belong to.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/files/:fileId',
    sValidator('param', type({ fileId: FileTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/routes',
    sValidator('param', type({ paymentId: PaymentTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payments/:paymentId/routes',
    sValidator('param', type({ paymentId: PaymentTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', RouteCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentId/routes/:routeId',
    sValidator('param', type({ paymentId: PaymentTokenSchema, routeId: ConnectRouteTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers',
    sValidator(
      'query',
      type({
        'from?': CustomerTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', EntityCustomerSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId',
    sValidator('param', type({ customerId: CustomerTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId',
    sValidator('param', type({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', type({ 'testmode?': TestmodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/customers/:customerId',
    sValidator('param', type({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', type(EntityCustomerSchema).and(type({ 'testmode?': TestmodePatchSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/payments',
    sValidator('param', type({ customerId: CustomerTokenSchema })),
    sValidator(
      'query',
      type({
        'from?': PaymentTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'profileId?': ProfileTokenSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/payments',
    sValidator('param', type({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', PaymentRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/mandates',
    sValidator('param', type({ customerId: CustomerTokenSchema })),
    sValidator(
      'query',
      type({
        'from?': MandateTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'scopes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(MandateScopesSchema).array(),
        ),
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/mandates',
    sValidator('param', type({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', MandateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/mandates/:mandateId',
    sValidator('param', type({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/mandates/:mandateId',
    sValidator('param', type({ customerId: CustomerTokenSchema, mandateId: MandateTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', type({ 'testmode?': TestmodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions',
    sValidator('param', type({ customerId: CustomerTokenSchema })),
    sValidator(
      'query',
      type({
        'from?': SubscriptionTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/customers/:customerId/subscriptions',
    sValidator('param', type({ customerId: CustomerTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', SubscriptionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    sValidator(
      'param',
      type({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    sValidator(
      'param',
      type({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', type({ 'testmode?': TestmodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/customers/:customerId/subscriptions/:subscriptionId',
    sValidator(
      'param',
      type({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        'amount?': AmountSchema.describe(
          'Update the amount for future payments of this subscription.',
        ),
        'description?': type('string').describe(
          "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
        ),
        'interval?': type('string')
          .and(/^\d+ (days?|weeks?|months?)$/)
          .describe(
            'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
          ),
        'startDate?': type('string').describe(
          'The start date of the subscription in `YYYY-MM-DD` format.',
        ),
        'times?': type('number.integer').describe(
          'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
        ),
        'metadata?': MetadataSchema.describe(
          'Provide any data you like, for example a string or a JSON object. We will save the data alongside the\nentity. Whenever you fetch the entity with our API, we will also include the metadata. You can use up to\napproximately 1kB.\n\nAny metadata added to the subscription will be automatically forwarded to the payments generated for it.',
        ),
        'webhookUrl?': type('string').describe(
          "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
        ),
        'mandateId?': MandateTokenSchema.describe(
          'The mandate used for this subscription, if any.',
        ),
        'testmode?': TestmodePatchSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/subscriptions',
    sValidator(
      'query',
      type({
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'profileId?': 'string | null',
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/customers/:customerId/subscriptions/:subscriptionId/payments',
    sValidator(
      'param',
      type({ customerId: CustomerTokenSchema, subscriptionId: SubscriptionTokenSchema }),
    ),
    sValidator(
      'query',
      type({
        'from?': PaymentTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'profileId?': ProfileTokenSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sales-invoices',
    sValidator(
      'query',
      type({
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/sales-invoices',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', SalesInvoiceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/sales-invoices/:salesInvoiceId',
    sValidator('param', type({ salesInvoiceId: SalesInvoiceTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/sales-invoices/:salesInvoiceId',
    sValidator('param', type({ salesInvoiceId: SalesInvoiceTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', DeleteValuesSalesInvoiceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/v2/sales-invoices/:salesInvoiceId',
    sValidator('param', type({ salesInvoiceId: SalesInvoiceTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type(UpdateValuesSalesInvoiceSchema).and(type({ 'testmode?': TestmodePatchSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts',
    sValidator(
      'query',
      type({
        'iban?': 'string',
        'from?': BusinessAccountTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/accounts',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator(
      'json',
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
          .describe('The name of the business account, as shown to the account holder.'),
        currency: AccountCurrencySchema,
        'testmode?': OauthTestmodeCreateSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId',
    sValidator('param', type({ businessAccountId: BusinessAccountTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions',
    sValidator('param', type({ businessAccountId: BusinessAccountTokenSchema })),
    sValidator(
      'query',
      type({
        'creditDebitIndicator?': CreditDebitIndicatorSchema,
        'processedAfter?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'processedBefore?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'from?': BusinessAccountTransactionTokenSchema,
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/accounts/:businessAccountId/transactions/:transactionId',
    sValidator(
      'param',
      type({
        businessAccountId: BusinessAccountTokenSchema,
        transactionId: BusinessAccountTransactionTokenSchema,
      }),
    ),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/transfers',
    sValidator(
      'header',
      type({
        'x-client-signature': 'string',
        'x-client-signed-at': 'string',
        'idempotency-key': 'string',
      }),
    ),
    sValidator('json', TransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/transfers/:businessAccountsTransferId',
    sValidator('param', type({ businessAccountsTransferId: BusinessAccountTransferTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/payee-verifications',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', VerificationOfPayeeRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/draft-transfers',
    sValidator(
      'query',
      type({
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'status?': DraftTransferStatusSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/business-accounts/draft-transfers',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', CreateDraftTransferRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    sValidator('param', type({ draftTransferId: DraftTransferTokenSchema })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/business-accounts/draft-transfers/:draftTransferId',
    sValidator('param', type({ draftTransferId: DraftTransferTokenSchema })),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', type({ 'testmode?': TestmodeSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payouts',
    sValidator(
      'query',
      type({
        'balanceId?': type(type('string').and(/^bal_.+/)).or('null'),
        'from?': 'string | null',
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= 1 & number.integer <= 250'),
          ).or('null'),
        ),
        'sort?': SortingSchema,
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/payouts',
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    sValidator('json', PayoutRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payouts/:payoutId',
    sValidator('param', type({ payoutId: 'string' })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/payouts/:payoutId',
    sValidator('param', type({ payoutId: 'string' })),
    sValidator(
      'query',
      type({
        'testmode?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'idempotency-key?': 'string',
        'x-client-signature?': 'string',
        'x-client-signed-at?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
