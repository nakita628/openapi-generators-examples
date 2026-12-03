import { t, type UnwrapSchema } from 'elysia'
import {
  AccountCurrencySchema,
  AddressSchema,
  AmountSchema,
  AmountNullableSchema,
  BillingAddressSchema,
  CancelUrlSchema,
  CreatedAtSchema,
  DescriptionSchema,
  DueDateSchema,
  EntityCustomerSchema,
  IssuerSchema,
  Locale2Schema,
  MandateTokenSchema,
  MetadataSchema,
  MethodRequestSchema,
  ModeSchema,
  OauthTestmodeSchema,
  OauthTestmodeCreateSchema,
  OnboardingVatRegulationSchema,
  PaymentAddressSchema,
  PaymentLineItemSchema,
  PaymentLinkMethodsSchema,
  PaymentLinkSequenceTypeSchema,
  PaymentLinkTokenSchema,
  ProfileIdSchema,
  ProfileTokenSchema,
  RedirectUrlSchema,
  ResolutionTypeSchema,
  RestrictPaymentMethodsToCountrySchema,
  ShippingAddressSchema,
  TestmodeSchema,
  TestmodeCreateSchema,
  TestmodePatchSchema,
  UpdateValuesSalesInvoiceSchema,
  UrlSchema,
  WebhookEventTypesSchema,
  WebhookUrlSchema,
} from '../../components/schemas'

export const V2Model = {
  listBalancesQuery: t.Object({
    currency: t.Optional(t.Union([t.String({ example: 'EUR' }), t.Null()])),
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listBalancesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getBalanceParams: t.Object({
    balanceId: t.String({ pattern: '^bal_.+$', example: 'bal_gVMhHKqSSRYJyPsuoPNFH' }),
  }),
  getBalanceQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getBalanceHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getPrimaryBalanceHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getBalanceReportParams: t.Object({
    balanceId: t.String({ pattern: '^bal_.+$', example: 'bal_gVMhHKqSSRYJyPsuoPNFH' }),
  }),
  getBalanceReportQuery: t.Object({
    from: t.String({ example: '2024-01-01' }),
    until: t.String({ example: '2024-02-01' }),
    grouping: t.Optional(
      t.UnionEnum(['status-balances', 'transaction-categories'], {
        example: 'status-balances',
        default: undefined,
      }),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  getBalanceReportHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listBalanceTransactionsParams: t.Object({
    balanceId: t.String({ pattern: '^bal_.+$', example: 'bal_gVMhHKqSSRYJyPsuoPNFH' }),
  }),
  listBalanceTransactionsQuery: t.Object({
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listBalanceTransactionsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createReportHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getReportParams: t.Object({
    reportId: t.String({ pattern: '^rpt_.+$', example: 'rpt_XRAG3v9EUyCDcX99pJ2Vc' }),
  }),
  getReportHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listSettlementsQuery: t.Object({
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    balanceId: t.Optional(
      t.Union([t.String({ pattern: '^bal_.+$', example: 'bal_gVMhHKqSSRYJyPsuoPNFH' }), t.Null()]),
    ),
    year: t.Optional(t.Union([t.String({ example: '2025' }), t.Null()])),
    month: t.Optional(t.Union([t.String({ example: '1' }), t.Null()])),
    currencies: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'EUR',
            'GBP',
            'CHF',
            'DKK',
            'NOK',
            'PLN',
            'SEK',
            'USD',
            'CZK',
            'HUF',
            'AUD',
            'CAD',
            'RON',
          ],
          { example: 'EUR', examples: ['EUR', 'EUR,GBP'], default: undefined },
        ),
        t.Null(),
      ]),
    ),
  }),
  listSettlementsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getSettlementParams: t.Object({
    settlementId: t.String({ pattern: '^stl_.+$', example: 'stl_5B8cwPMGnU' }),
  }),
  getSettlementHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getOpenSettlementHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getNextSettlementHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listSettlementPaymentsParams: t.Object({
    settlementId: t.String({ pattern: '^stl_.+$', example: 'stl_5B8cwPMGnU' }),
  }),
  listSettlementPaymentsQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    profileId: t.Optional(
      t.String({
        pattern: '^pfl_.+$',
        example: 'pfl_5B8cwPMGnU',
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      }),
    ),
  }),
  listSettlementPaymentsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listSettlementCapturesParams: t.Object({
    settlementId: t.String({ pattern: '^stl_.+$', example: 'stl_5B8cwPMGnU' }),
  }),
  listSettlementCapturesQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^cpt_.+$', example: 'cpt_vytxeTZskVKR7C7WgdSP3d' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    embed: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  listSettlementCapturesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listSettlementRefundsParams: t.Object({
    settlementId: t.String({ pattern: '^stl_.+$', example: 'stl_5B8cwPMGnU' }),
  }),
  listSettlementRefundsQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^re_.+$', example: 're_5B8cwPMGnU' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    embed: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  listSettlementRefundsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listSettlementChargebacksParams: t.Object({
    settlementId: t.String({ pattern: '^stl_.+$', example: 'stl_5B8cwPMGnU' }),
  }),
  listSettlementChargebacksQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^chb_.+$', example: 'chb_xFzwUN4ci8HAmSGUACS4J' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    embed: t.Optional(t.Union([t.String(), t.Null()])),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listSettlementChargebacksHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listInvoicesQuery: t.Object({
    reference: t.Optional(t.Union([t.String({ example: '2024.10000' }), t.Null()])),
    year: t.Optional(t.Union([t.String({ example: 2024 }), t.Null()])),
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
  }),
  listInvoicesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getInvoiceParams: t.Object({
    invoiceId: t.String({ pattern: '^inv_.+$', example: 'inv_aHbjjdrUdm' }),
  }),
  getInvoiceHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listPermissionsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getPermissionParams: t.Object({
    permissionId: t.String({ minLength: 1, example: 'payments.read' }),
  }),
  getPermissionQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getPermissionHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getOrganizationParams: t.Object({
    organizationId: t.String({ pattern: '^org_.+$', example: 'org_1234567' }),
  }),
  getOrganizationQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getOrganizationHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getCurrentOrganizationHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getPartnerStatusHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listProfilesQuery: t.Object({
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  listProfilesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createProfileHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getProfileParams: t.Object({
    profileId: t.String({
      pattern: '^pfl_.+$',
      example: 'pfl_5B8cwPMGnU',
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
    }),
  }),
  getProfileQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getProfileHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  deleteProfileParams: t.Object({
    profileId: t.String({
      pattern: '^pfl_.+$',
      example: 'pfl_5B8cwPMGnU',
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
    }),
  }),
  deleteProfileHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  updateProfileParams: t.Object({
    profileId: t.String({
      pattern: '^pfl_.+$',
      example: 'pfl_5B8cwPMGnU',
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
    }),
  }),
  updateProfileHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  updateProfileBody: t.Object({
    name: t.Optional(
      t.Union([
        t.String({
          example: 'My new website name',
          description:
            "The profile's name, this will usually reflect the trade name or brand name of the profile's website or\napplication.",
        }),
        t.Null(),
      ]),
    ),
    website: t.Optional(
      t.Union([
        t.String({
          example: 'https://example.com',
          description:
            "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@` signs\nare allowed.",
        }),
        t.Null(),
      ]),
    ),
    email: t.Optional(
      t.Union([
        t.String({
          example: 'test@mollie.com',
          description:
            "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
        }),
        t.Null(),
      ]),
    ),
    phone: t.Optional(
      t.Union([
        t.String({
          example: '+31208202071',
          description: "The phone number associated with the profile's trade name or brand.",
        }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([
        t.String({
          maxLength: 500,
          example: 'My website description',
          description: "The products or services offered by the profile's website or application.",
        }),
        t.Null(),
      ]),
    ),
    countriesOfActivity: t.Optional(
      t.Union([
        t.Array(t.String(), {
          example: ['NL', 'GB'],
          description:
            "A list of countries where you expect that the majority of the profile's customers reside,\nin [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) format.",
        }),
        t.Null(),
      ]),
    ),
    businessCategory: t.Optional(
      t.Union([
        t.String({
          example: 'OTHER_MERCHANDISE',
          description:
            "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
        }),
        t.Null(),
      ]),
    ),
    mode: t.Optional(ModeSchema),
  }),
  getCurrentProfileHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getOnboardingStatusHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  submitOnboardingDataHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  submitOnboardingDataBody: t.Object({
    organization: t.Optional(
      t.Object({
        name: t.Optional(
          t.String({ example: 'Mollie B.V.', description: 'The name of the organization.' }),
        ),
        address: t.Optional(AddressSchema),
        registrationNumber: t.Optional(
          t.String({
            example: '30204462',
            description:
              'The registration number of the organization at their local chamber of commerce.',
          }),
        ),
        vatNumber: t.Optional(
          t.Union([
            t.String({
              example: 'NL815839091B01',
              description:
                'The VAT number of the organization, if based in the European Union or in The United Kingdom. VAT\nnumbers are verified against the international registry *VIES*.\n\nThe field can be omitted for merchants residing in other countries.',
            }),
            t.Null(),
          ]),
        ),
        vatRegulation: t.Optional(OnboardingVatRegulationSchema),
      }),
    ),
    profile: t.Optional(
      t.Object({
        name: t.Optional(
          t.String({
            example: 'Mollie',
            description:
              "The profile's name, this will usually reflect the trade name or brand name of the profile's website\nor application.",
          }),
        ),
        url: t.Optional(
          t.String({
            example: 'https://www.mollie.com',
            description:
              "The URL to the profile's website or application. Only `https` or `http` URLs are allowed. No `@`\nsigns are allowed.",
          }),
        ),
        email: t.Optional(
          t.String({
            example: 'info@mollie.com',
            description:
              "The email address associated with the profile's trade name or brand.\n\nIf the domain contains non-ASCII characters, encode it as Punycode per [RFC 3492](https://www.rfc-editor.org/rfc/rfc3492).",
          }),
        ),
        phone: t.Optional(
          t.String({
            example: '+31208202070',
            description: "The phone number associated with the profile's trade name or brand.",
          }),
        ),
        description: t.Optional(
          t.Union([
            t.String({
              example: 'Payment service provider',
              description:
                "The products or services offered by the profile's website or application.",
            }),
            t.Null(),
          ]),
        ),
        businessCategory: t.Optional(
          t.String({
            example: 'MONEY_SERVICES',
            description:
              "The industry associated with the profile's trade name or brand. Please refer to the\n[business category list](common-data-types) for all possible options.",
          }),
        ),
      }),
    ),
  }),
  listCapabilitiesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listClientsQuery: t.Object({
    embed: t.Optional(t.Union([t.String(), t.Null()])),
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  listClientsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getClientParams: t.Object({
    organizationId: t.String({ pattern: '^org_.+$', example: 'org_1234567' }),
  }),
  getClientQuery: t.Object({ embed: t.Optional(t.Union([t.String(), t.Null()])) }),
  getClientHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createClientLinkHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listWebhooksQuery: t.Object({
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    eventTypes: t.Optional(
      t.UnionEnum(
        [
          'payment.paid',
          'payment.authorized',
          'payment.failed',
          'payment.canceled',
          'payment.expired',
          'payment.pending',
          'refund.queued',
          'refund.pending',
          'refund.processing',
          'refund.refunded',
          'refund.failed',
          'refund.canceled',
          'chargeback.received',
          'chargeback.reversed',
          'capture.succeeded',
          'capture.failed',
          'payment-link.paid',
          'balance-transaction.created',
          'payout.initiated',
          'payout.processing-at-bank',
          'payout.completed',
          'payout.canceled',
          'payout.failed',
          'sales-invoice.created',
          'sales-invoice.issued',
          'sales-invoice.canceled',
          'sales-invoice.paid',
          'sales-invoice.e-invoice-failed',
          'sales-invoice.e-invoice-issued',
          'business-account-transfer.requested',
          'business-account-transfer.initiated',
          'business-account-transfer.pending-review',
          'business-account-transfer.processed',
          'business-account-transfer.failed',
          'business-account-transfer.blocked',
          'business-account-transfer.returned',
          'business-account-draft-transfer.created',
          'business-account-draft-transfer.approved',
          'business-account-draft-transfer.declined',
          'business-account.created',
          'unmatched-credit-transfer.received',
          'unmatched-credit-transfer.matched',
          'unmatched-credit-transfer.returned',
          'unmatched-credit-transfer.expired',
          'unmatched-credit-transfer.match.completed',
          'unmatched-credit-transfer.match.failed',
          'unmatched-credit-transfer.return.completed',
          'unmatched-credit-transfer.return.failed',
          'report.completed',
          'report.failed',
          'dispute.created',
          'dispute.updated',
          'dispute.resolved',
          'file.accepted',
          'file.rejected',
          'file.failed',
          '*',
        ],
        {
          example: 'payment-link.paid',
          description:
            "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
          default: undefined,
        },
      ),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listWebhooksHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createWebhookHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createWebhookBody: t.Object({
    name: t.String({ example: 'Webhook #1', description: 'A name that identifies the webhook.' }),
    url: t.String({
      example: 'https://mollie.com/',
      description: 'The URL Mollie will send the events to. This URL must be publicly accessible.',
    }),
    eventTypes: t.Union([
      t.Array(WebhookEventTypesSchema, {
        description:
          "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
      }),
      WebhookEventTypesSchema,
    ]),
    testmode: t.Optional(OauthTestmodeCreateSchema),
  }),
  getWebhookParams: t.Object({
    webhookId: t.String({ pattern: '^hook_.+$', example: 'hook_1234567890' }),
  }),
  getWebhookQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getWebhookHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  deleteWebhookParams: t.Object({
    webhookId: t.String({ pattern: '^hook_.+$', example: 'hook_1234567890' }),
  }),
  deleteWebhookHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  deleteWebhookBody: t.Object({ testmode: t.Optional(OauthTestmodeSchema) }),
  updateWebhookParams: t.Object({
    webhookId: t.String({ pattern: '^hook_.+$', example: 'hook_1234567890' }),
  }),
  updateWebhookHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  updateWebhookBody: t.Object({
    name: t.Optional(
      t.String({ example: 'Webhook #1', description: 'A name that identifies the webhook.' }),
    ),
    url: t.Optional(
      t.String({
        example: 'https://mollie.com/',
        description:
          'The URL Mollie will send the events to. This URL must be publicly accessible.',
      }),
    ),
    eventTypes: t.Optional(
      t.Union([
        t.Array(WebhookEventTypesSchema, {
          description:
            "The list of events to enable for this webhook. You may specify `'*'` to add all events, except those\nthat require explicit selection.",
        }),
        WebhookEventTypesSchema,
      ]),
    ),
    testmode: t.Optional(TestmodePatchSchema),
  }),
  testWebhookParams: t.Object({
    webhookId: t.String({ pattern: '^hook_.+$', example: 'hook_1234567890' }),
  }),
  testWebhookHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  testWebhookBody: t.Object({ testmode: t.Optional(OauthTestmodeSchema) }),
  getWebhookEventParams: t.Object({
    webhookEventId: t.String({ pattern: '^event_.+$', example: 'event_1234567890' }),
  }),
  getWebhookEventQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getWebhookEventHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listConnectBalanceTransfersQuery: t.Object({
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listConnectBalanceTransfersHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createConnectBalanceTransferHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getConnectBalanceTransferParams: t.Object({
    balanceTransferId: t.String({ pattern: '^cbtr_.+$', example: 'cbtr_j8NvRAM2WNZtsykpLEX8J' }),
  }),
  getConnectBalanceTransferQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getConnectBalanceTransferHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listPaymentsQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    profileId: t.Optional(
      t.String({
        pattern: '^pfl_.+$',
        example: 'pfl_5B8cwPMGnU',
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      }),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listPaymentsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createPaymentQuery: t.Object({ include: t.Optional(t.Union([t.String(), t.Null()])) }),
  createPaymentHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getPaymentParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
  }),
  getPaymentQuery: t.Object({
    include: t.Optional(t.Union([t.String(), t.Null()])),
    embed: t.Optional(t.Union([t.String(), t.Null()])),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  getPaymentHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  cancelPaymentParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
  }),
  cancelPaymentHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  cancelPaymentBody: t.Object({ testmode: t.Optional(TestmodeCreateSchema) }),
  updatePaymentParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
  }),
  updatePaymentHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  updatePaymentBody: t.Object({
    description: t.Optional(DescriptionSchema),
    redirectUrl: t.Optional(RedirectUrlSchema),
    cancelUrl: t.Optional(CancelUrlSchema),
    webhookUrl: t.Optional(WebhookUrlSchema),
    metadata: t.Optional(MetadataSchema),
    method: t.Optional(MethodRequestSchema),
    locale: t.Optional(Locale2Schema),
    dueDate: t.Optional(DueDateSchema),
    restrictPaymentMethodsToCountry: t.Optional(RestrictPaymentMethodsToCountrySchema),
    testmode: t.Optional(TestmodePatchSchema),
    issuer: t.Optional(IssuerSchema),
    billingAddress: t.Optional(BillingAddressSchema),
    shippingAddress: t.Optional(ShippingAddressSchema),
    billingEmail: t.Optional(t.String({ example: 'test@example.com' })),
  }),
  releaseAuthorizationParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
  }),
  releaseAuthorizationHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  releaseAuthorizationBody: t.Object({
    profileId: t.Optional(ProfileIdSchema),
    testmode: t.Optional(TestmodeCreateSchema),
  }),
  listUnmatchedCreditTransfersQuery: t.Object({
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  listUnmatchedCreditTransfersHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getUnmatchedCreditTransferParams: t.Object({
    unmatchedCreditTransferId: t.String({
      pattern: '^uct_.+$',
      example: 'uct_abcDEFghij123456789',
    }),
  }),
  getUnmatchedCreditTransferHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  matchUnmatchedCreditTransferParams: t.Object({
    unmatchedCreditTransferId: t.String({
      pattern: '^uct_.+$',
      example: 'uct_abcDEFghij123456789',
    }),
  }),
  matchUnmatchedCreditTransferHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  returnUnmatchedCreditTransferParams: t.Object({
    unmatchedCreditTransferId: t.String({
      pattern: '^uct_.+$',
      example: 'uct_abcDEFghij123456789',
    }),
  }),
  returnUnmatchedCreditTransferHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createSessionHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getSessionParams: t.Object({
    sessionId: t.String({ pattern: '^sess_.+$', example: 'sess_82jFYDTrLcCQV68NLDvMJ' }),
  }),
  getSessionHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listMethodsQuery: t.Object({
    sequenceType: t.Optional(
      t.UnionEnum(['oneoff', 'first', 'recurring'], { example: 'oneoff', default: undefined }),
    ),
    locale: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('ca_ES'),
            t.Literal('cs_CZ'),
            t.Literal('da_DK'),
            t.Literal('de_AT'),
            t.Literal('de_CH'),
            t.Literal('de_DE'),
            t.Literal('de_LU'),
            t.Literal('el_GR'),
            t.Literal('en_BE'),
            t.Literal('en_GB'),
            t.Literal('en_NL'),
            t.Literal('en_US'),
            t.Literal('es_ES'),
            t.Literal('fi_FI'),
            t.Literal('fr_BE'),
            t.Literal('fr_FR'),
            t.Literal('fr_LU'),
            t.Literal('hu_HU'),
            t.Literal('is_IS'),
            t.Literal('it_IT'),
            t.Literal('lt_LT'),
            t.Literal('lv_LV'),
            t.Literal('nb_NO'),
            t.Literal('nl_BE'),
            t.Literal('nl_NL'),
            t.Literal('pl_PL'),
            t.Literal('pt_PT'),
            t.Literal('sk_SK'),
            t.Literal('sl_SI'),
            t.Literal('sv_SE'),
            t.Literal('tr_TR'),
            t.Null(),
          ],
          {
            example: 'en_US',
            description: 'Sets the language for customer-facing content and communications.',
          },
        ),
        t.Null(),
      ]),
    ),
    amount: t.Optional(AmountSchema),
    resource: t.Optional(
      t.UnionEnum(['payments', 'orders'], { example: 'payments', default: undefined }),
    ),
    billingCountry: t.Optional(t.String({ example: 'DE' })),
    includeWallets: t.Optional(
      t.UnionEnum(['applepay', 'googlepay'], { example: 'applepay', default: undefined }),
    ),
    orderLineCategories: t.Optional(
      t.UnionEnum(['eco', 'gift', 'meal', 'sport_culture', 'additional', 'consume'], {
        example: 'eco',
        default: undefined,
      }),
    ),
    profileId: t.Optional(
      t.String({
        pattern: '^pfl_.+$',
        example: 'pfl_5B8cwPMGnU',
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      }),
    ),
    include: t.Optional(t.Union([t.String(), t.Null()])),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listMethodsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listAllMethodsQuery: t.Object({
    locale: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('ca_ES'),
            t.Literal('cs_CZ'),
            t.Literal('da_DK'),
            t.Literal('de_AT'),
            t.Literal('de_CH'),
            t.Literal('de_DE'),
            t.Literal('de_LU'),
            t.Literal('el_GR'),
            t.Literal('en_BE'),
            t.Literal('en_GB'),
            t.Literal('en_NL'),
            t.Literal('en_US'),
            t.Literal('es_ES'),
            t.Literal('fi_FI'),
            t.Literal('fr_BE'),
            t.Literal('fr_FR'),
            t.Literal('fr_LU'),
            t.Literal('hu_HU'),
            t.Literal('is_IS'),
            t.Literal('it_IT'),
            t.Literal('lt_LT'),
            t.Literal('lv_LV'),
            t.Literal('nb_NO'),
            t.Literal('nl_BE'),
            t.Literal('nl_NL'),
            t.Literal('pl_PL'),
            t.Literal('pt_PT'),
            t.Literal('sk_SK'),
            t.Literal('sl_SI'),
            t.Literal('sv_SE'),
            t.Literal('tr_TR'),
            t.Null(),
          ],
          {
            example: 'en_US',
            description: 'Sets the language for customer-facing content and communications.',
          },
        ),
        t.Null(),
      ]),
    ),
    amount: t.Optional(AmountSchema),
    include: t.Optional(t.Union([t.String(), t.Null()])),
    sequenceType: t.Optional(
      t.UnionEnum(['oneoff', 'first', 'recurring'], { example: 'oneoff', default: undefined }),
    ),
    profileId: t.Optional(
      t.String({
        pattern: '^pfl_.+$',
        example: 'pfl_5B8cwPMGnU',
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      }),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listAllMethodsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getMethodParams: t.Object({
    methodId: t.Union([
      t.UnionEnum(
        [
          'alma',
          'applepay',
          'bacs',
          'bancomatpay',
          'bancontact',
          'banktransfer',
          'belfius',
          'billie',
          'billink',
          'bizum',
          'blik',
          'creditcard',
          'directdebit',
          'eps',
          'giftcard',
          'googlepay',
          'ideal',
          'in3',
          'kbc',
          'klarna',
          'mbway',
          'mobilepay',
          'multibanco',
          'mybank',
          'paybybank',
          'paypal',
          'paysafecard',
          'pointofsale',
          'przelewy24',
          'riverty',
          'satispay',
          'swish',
          'trustly',
          'twint',
          'vipps',
          'voucher',
          'wero',
        ],
        {
          example: 'ideal',
          description:
            "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  }),
  getMethodQuery: t.Object({
    locale: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('ca_ES'),
            t.Literal('cs_CZ'),
            t.Literal('da_DK'),
            t.Literal('de_AT'),
            t.Literal('de_CH'),
            t.Literal('de_DE'),
            t.Literal('de_LU'),
            t.Literal('el_GR'),
            t.Literal('en_BE'),
            t.Literal('en_GB'),
            t.Literal('en_NL'),
            t.Literal('en_US'),
            t.Literal('es_ES'),
            t.Literal('fi_FI'),
            t.Literal('fr_BE'),
            t.Literal('fr_FR'),
            t.Literal('fr_LU'),
            t.Literal('hu_HU'),
            t.Literal('is_IS'),
            t.Literal('it_IT'),
            t.Literal('lt_LT'),
            t.Literal('lv_LV'),
            t.Literal('nb_NO'),
            t.Literal('nl_BE'),
            t.Literal('nl_NL'),
            t.Literal('pl_PL'),
            t.Literal('pt_PT'),
            t.Literal('sk_SK'),
            t.Literal('sl_SI'),
            t.Literal('sv_SE'),
            t.Literal('tr_TR'),
            t.Null(),
          ],
          {
            example: 'en_US',
            description: 'Sets the language for customer-facing content and communications.',
          },
        ),
        t.Null(),
      ]),
    ),
    currency: t.Optional(t.String({ example: 'EUR' })),
    profileId: t.Optional(
      t.String({
        pattern: '^pfl_.+$',
        example: 'pfl_5B8cwPMGnU',
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      }),
    ),
    include: t.Optional(t.Union([t.String(), t.Null()])),
    sequenceType: t.Optional(
      t.UnionEnum(['oneoff', 'first', 'recurring'], { example: 'oneoff', default: undefined }),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  getMethodHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  enableMethodParams: t.Object({
    profileId: t.String({
      pattern: '^pfl_.+$',
      example: 'pfl_5B8cwPMGnU',
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
    }),
    methodId: t.Union([
      t.UnionEnum(
        [
          'alma',
          'applepay',
          'bacs',
          'bancomatpay',
          'bancontact',
          'banktransfer',
          'belfius',
          'billie',
          'billink',
          'bizum',
          'blik',
          'creditcard',
          'directdebit',
          'eps',
          'giftcard',
          'googlepay',
          'ideal',
          'in3',
          'kbc',
          'klarna',
          'mbway',
          'mobilepay',
          'multibanco',
          'mybank',
          'paybybank',
          'paypal',
          'paysafecard',
          'pointofsale',
          'przelewy24',
          'riverty',
          'satispay',
          'swish',
          'trustly',
          'twint',
          'vipps',
          'voucher',
          'wero',
        ],
        {
          example: 'ideal',
          description:
            "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  }),
  enableMethodHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  disableMethodParams: t.Object({
    profileId: t.String({
      pattern: '^pfl_.+$',
      example: 'pfl_5B8cwPMGnU',
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
    }),
    methodId: t.Union([
      t.UnionEnum(
        [
          'alma',
          'applepay',
          'bacs',
          'bancomatpay',
          'bancontact',
          'banktransfer',
          'belfius',
          'billie',
          'billink',
          'bizum',
          'blik',
          'creditcard',
          'directdebit',
          'eps',
          'giftcard',
          'googlepay',
          'ideal',
          'in3',
          'kbc',
          'klarna',
          'mbway',
          'mobilepay',
          'multibanco',
          'mybank',
          'paybybank',
          'paypal',
          'paysafecard',
          'pointofsale',
          'przelewy24',
          'riverty',
          'satispay',
          'swish',
          'trustly',
          'twint',
          'vipps',
          'voucher',
          'wero',
        ],
        {
          example: 'ideal',
          description:
            "Normally, a payment method screen is shown. However, when using this parameter, you can choose a specific payment\nmethod and your customer will skip the selection screen and is sent directly to the chosen payment method. The\nparameter enables you to fully integrate the payment method selection into your website.\n\nYou can also specify the methods in an array. By doing so we will still show the payment method selection screen\nbut will only show the methods specified in the array. For example, you can use this functionality to only show\npayment methods from a specific country to your customer `['bancontact', 'belfius']`.",
          default: undefined,
        },
      ),
      t.Null(),
    ]),
  }),
  disableMethodHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  enableMethodIssuerParams: t.Object({
    profileId: t.String({
      pattern: '^pfl_.+$',
      example: 'pfl_5B8cwPMGnU',
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
    }),
    methodId: t.UnionEnum(['voucher', 'giftcard'], { example: 'voucher', default: undefined }),
    issuerId: t.String({ minLength: 1, example: 'edenred-france-sports' }),
  }),
  enableMethodIssuerHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  enableMethodIssuerBody: t.Object({
    contractId: t.Optional(
      t.Union([
        t.String({
          example: 'ideal',
          description:
            'When enabling a voucher issuer, an inbetween party may be involved which you have a contract with.\nProvide the contract ID for the first time you enable an issuer via this contractor.\n\nYou can update the contract ID as long as it is not approved yet, by repeating the API call with a\ndifferent contract ID.',
        }),
        t.Null(),
      ]),
    ),
  }),
  disableMethodIssuerParams: t.Object({
    profileId: t.String({
      pattern: '^pfl_.+$',
      example: 'pfl_5B8cwPMGnU',
      description:
        'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
    }),
    methodId: t.UnionEnum(['voucher', 'giftcard'], { example: 'voucher', default: undefined }),
    issuerId: t.String({ minLength: 1, example: 'edenred-france-sports' }),
  }),
  disableMethodIssuerHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listRefundsParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
  }),
  listRefundsQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^re_.+$', example: 're_5B8cwPMGnU' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    embed: t.Optional(t.Union([t.String(), t.Null()])),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listRefundsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createRefundParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
  }),
  createRefundHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getRefundParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
    refundId: t.String({ pattern: '^re_.+$', example: 're_5B8cwPMGnU' }),
  }),
  getRefundQuery: t.Object({
    embed: t.Optional(t.Union([t.String(), t.Null()])),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  getRefundHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  cancelRefundParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
    refundId: t.String({ pattern: '^re_.+$', example: 're_5B8cwPMGnU' }),
  }),
  cancelRefundQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  cancelRefundHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listAllRefundsQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^re_.+$', example: 're_5B8cwPMGnU' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    embed: t.Optional(t.Union([t.String(), t.Null()])),
    profileId: t.Optional(
      t.String({
        pattern: '^pfl_.+$',
        example: 'pfl_5B8cwPMGnU',
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      }),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listAllRefundsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listChargebacksParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
  }),
  listChargebacksQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^chb_.+$', example: 'chb_xFzwUN4ci8HAmSGUACS4J' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    embed: t.Optional(t.Union([t.String(), t.Null()])),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listChargebacksHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getChargebackParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
    chargebackId: t.String({ pattern: '^chb_.+$', example: 'chb_xFzwUN4ci8HAmSGUACS4J' }),
  }),
  getChargebackQuery: t.Object({
    embed: t.Optional(t.Union([t.String(), t.Null()])),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  getChargebackHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listAllChargebacksQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^chb_.+$', example: 'chb_xFzwUN4ci8HAmSGUACS4J' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    embed: t.Optional(t.Union([t.String(), t.Null()])),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    profileId: t.Optional(
      t.Union([
        t.String({
          pattern: '^pfl_.+$',
          example: 'pfl_5B8cwPMGnU',
          description:
            'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
        }),
        t.Null(),
      ]),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listAllChargebacksHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listCapturesParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
  }),
  listCapturesQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^cpt_.+$', example: 'cpt_vytxeTZskVKR7C7WgdSP3d' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    embed: t.Optional(t.Union([t.String(), t.Null()])),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listCapturesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createCaptureParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
  }),
  createCaptureHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getCaptureParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
    captureId: t.String({ pattern: '^cpt_.+$', example: 'cpt_vytxeTZskVKR7C7WgdSP3d' }),
  }),
  getCaptureQuery: t.Object({
    embed: t.Optional(t.Union([t.String(), t.Null()])),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  getCaptureHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  requestApplePayPaymentSessionHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  requestApplePayPaymentSessionBody: t.Object({
    validationUrl: t.String({
      example: 'https://apple-pay-gateway-cert.apple.com/paymentservices/paymentSession',
      description:
        'The validationUrl you got from the\n[ApplePayValidateMerchant event](https://developer.apple.com/documentation/apple_pay_on_the_web/applepayvalidatemerchantevent).\n\nA list of all\n[valid host names](https://developer.apple.com/documentation/apple_pay_on_the_web/setting_up_your_server)\nfor merchant validation is available. You should white list these in your application and reject any\n`validationUrl`s that have a host name not in the list.',
    }),
    domain: t.String({
      example: 'pay.myshop.com',
      description:
        "The domain of your web shop, that is visible in the browser's location bar. For example\n`pay.myshop.com`.",
    }),
    profileId: t.Optional(ProfileTokenSchema),
  }),
  listPaymentLinksQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^pl_.+$', example: 'pl_d9fQur83kFdhH8hIhaZfq' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listPaymentLinksHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createPaymentLinkHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createPaymentLinkBody: t.Object({
    resource: t.ReadonlyOptional(
      t.String({
        example: 'payment-link',
        description:
          'Indicates the response contains a payment link object. Will always contain the string `payment-link` for this\nendpoint.',
        readOnly: true,
      }),
    ),
    id: t.ReadonlyOptional(PaymentLinkTokenSchema),
    mode: t.Optional(ModeSchema),
    description: t.String({
      maxLength: 255,
      example: 'Chess Board',
      description:
        "A short description of the payment link. The description is visible in the Dashboard and will be shown on the\ncustomer's bank or card statement when possible.",
    }),
    amount: t.Optional(AmountNullableSchema),
    minimumAmount: t.Optional(AmountNullableSchema),
    archived: t.ReadonlyOptional(
      t.Boolean({
        example: false,
        description:
          'Whether the payment link is archived. Customers will not be able to complete payments on archived payment links.',
        readOnly: true,
      }),
    ),
    redirectUrl: t.Optional(
      t.Union([
        t.String({
          example: 'https://webshop.example.org/payment-links/redirect/',
          description:
            'The URL your customer will be redirected to after completing the payment process. If no redirect URL is provided,\nthe customer will be shown a generic message after completing the payment.',
        }),
        t.Null(),
      ]),
    ),
    webhookUrl: t.Optional(
      t.Union([
        t.String({
          example: 'https://webshop.example.org/payment-links/webhook/',
          description:
            "The webhook URL where we will send payment status updates to.\n\nThe webhookUrl is optional, but without a webhook you will miss out on important status changes to any payments\nresulting from the payment link.\n\nThe webhookUrl must be reachable from Mollie's point of view, so you cannot use `localhost`. If you want to use\nwebhook during development on `localhost`, you must use a tool like ngrok to have the webhooks delivered to your\nlocal machine.",
        }),
        t.Null(),
      ]),
    ),
    lines: t.Optional(
      t.Union([
        t.Array(PaymentLineItemSchema, {
          description:
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
        }),
        t.Null(),
      ]),
    ),
    billingAddress: t.Optional(PaymentAddressSchema),
    shippingAddress: t.Optional(PaymentAddressSchema),
    profileId: t.Optional(
      t.Union([
        t.String({
          example: 'pfl_QkEhN94Ba',
          description:
            'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` must not be sent in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
        }),
        t.Null(),
      ]),
    ),
    reusable: t.Optional(
      t.Union([
        t.Boolean({
          example: false,
          description:
            'Indicates whether the payment link is reusable. If this field is set to `true`, customers can make multiple\npayments using the same link.\n\nIf no value is specified, the field defaults to `false`, allowing only a single payment per link.',
        }),
        t.Null(),
      ]),
    ),
    createdAt: t.Optional(CreatedAtSchema),
    paidAt: t.ReadonlyOptional(
      t.Union([
        t.String({
          example: '2025-12-24T11:00:16+00:00',
          description: 'The date and time the payment link became paid, in ISO 8601 format.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    expiresAt: t.Optional(
      t.Union([
        t.String({
          example: '2025-12-24T11:00:16+00:00',
          description:
            'The date and time the payment link is set to expire, in ISO 8601 format. If no expiry date was provided up front,\nthe payment link will not expire automatically.',
        }),
        t.Null(),
      ]),
    ),
    allowedMethods: t.Optional(PaymentLinkMethodsSchema),
    applicationFee: t.Optional(
      t.Object(
        {
          amount: AmountSchema,
          description: t.String({
            maxLength: 255,
            example: 'Platform fee',
            description:
              'The description of the application fee. This will appear on settlement reports towards both you and the\nconnected merchant.',
          }),
        },
        {
          description:
            "With Mollie Connect you can charge fees on payment links that your app is processing on behalf of other Mollie\nmerchants.\n\nIf you use OAuth to create payment links on a connected merchant's account, you can charge a fee using this\n`applicationFee` parameter. If a payment on the payment link succeeds, the fee will be deducted from the merchant's balance and sent\nto your own account balance.",
        },
      ),
    ),
    sequenceType: t.Optional(PaymentLinkSequenceTypeSchema),
    customerId: t.Optional(
      t.Union([
        t.String({
          example: 'cst_XimFHuaEzd',
          description:
            '**Only relevant when `sequenceType` is set to `first`**\n\nThe ID of the [customer](get-customer) the payment link is being created for. If a value is not provided,\nthe customer will be required to input relevant information which will be used to establish a mandate after\nthe payment is made.',
        }),
        t.Null(),
      ]),
    ),
    testmode: t.Optional(TestmodeCreateSchema),
    _links: t.ReadonlyOptional(
      t.Object(
        { self: UrlSchema, paymentLink: UrlSchema },
        {
          description:
            'An object with several relevant URLs. Every URL object will contain an `href` and a `type` field.',
          readOnly: true,
        },
      ),
    ),
  }),
  getPaymentLinkParams: t.Object({
    paymentLinkId: t.String({ pattern: '^pl_.+$', example: 'pl_d9fQur83kFdhH8hIhaZfq' }),
  }),
  getPaymentLinkQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getPaymentLinkHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  deletePaymentLinkParams: t.Object({
    paymentLinkId: t.String({ pattern: '^pl_.+$', example: 'pl_d9fQur83kFdhH8hIhaZfq' }),
  }),
  deletePaymentLinkHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  deletePaymentLinkBody: t.Object({ testmode: t.Optional(TestmodeSchema) }),
  updatePaymentLinkParams: t.Object({
    paymentLinkId: t.String({ pattern: '^pl_.+$', example: 'pl_d9fQur83kFdhH8hIhaZfq' }),
  }),
  updatePaymentLinkHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  updatePaymentLinkBody: t.Object({
    description: t.Optional(
      t.String({
        maxLength: 255,
        example: 'Chess Board',
        description:
          "A short description of the payment link. The description is visible in the Dashboard and will be shown\non the customer's bank or card statement when possible.\n\nUpdating the description does not affect any previously existing payments created for this payment link.",
      }),
    ),
    minimumAmount: t.Optional(AmountSchema),
    archived: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Whether the payment link is archived. Customers will not be able to complete payments on archived\npayment links.',
      }),
    ),
    allowedMethods: t.Optional(PaymentLinkMethodsSchema),
    lines: t.Optional(
      t.Union([
        t.Array(PaymentLineItemSchema, {
          description:
            'Optionally provide the order lines for the payment. Each line contains details such as a description of the item\nordered and its price.\n\nAll lines must have the same currency as the payment.\n\nRequired for payment methods `billie`, `in3`, `klarna`, `riverty` and `voucher`.',
        }),
        t.Null(),
      ]),
    ),
    billingAddress: t.Optional(PaymentAddressSchema),
    shippingAddress: t.Optional(PaymentAddressSchema),
    testmode: t.Optional(TestmodePatchSchema),
  }),
  getPaymentLinkPaymentsParams: t.Object({
    paymentLinkId: t.String({ pattern: '^pl_.+$', example: 'pl_d9fQur83kFdhH8hIhaZfq' }),
  }),
  getPaymentLinkPaymentsQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  getPaymentLinkPaymentsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listTerminalsQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^term_.+$', example: 'term_vytxeTZskVKR7C7WgdSP3d' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listTerminalsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getTerminalParams: t.Object({
    terminalId: t.String({ pattern: '^term_.+$', example: 'term_vytxeTZskVKR7C7WgdSP3d' }),
  }),
  getTerminalQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getTerminalHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  terminalsListPairingCodesQuery: t.Object({
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    profileId: t.Optional(t.String({ example: 'pfl_QkEhN94Ba' })),
  }),
  terminalsListPairingCodesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  terminalsRequestPairingCodeQuery: t.Object({
    include: t.Optional(t.Union([t.String(), t.Null()])),
  }),
  terminalsRequestPairingCodeHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  terminalsRequestPairingCodeBody: t.Object({
    profileId: t.String({
      example: 'pfl_jA9bC4DkFj3G',
      description: 'The ID of the profile to pair the terminal with.',
    }),
  }),
  terminalsGetPairingCodeParams: t.Object({
    pairingCodeId: t.String({ example: 'termpc_R7gX5Ea9bC4DkFj3G' }),
  }),
  terminalsGetPairingCodeQuery: t.Object({ include: t.Optional(t.Union([t.String(), t.Null()])) }),
  terminalsGetPairingCodeHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  terminalsRevokePairingCodeParams: t.Object({
    pairingCodeId: t.String({ example: 'termpc_R7gX5Ea9bC4DkFj3G' }),
  }),
  terminalsRevokePairingCodeHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listPaymentDisputesParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
  }),
  listPaymentDisputesQuery: t.Object({
    testmode: t.Optional(t.Boolean({ example: false })),
    from: t.Optional(t.Union([t.String({ example: 'dsp_7MgL4wea46qkRcoTZjWEH' }), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 10 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  listPaymentDisputesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listDisputesQuery: t.Object({
    from: t.Optional(t.Union([t.String({ example: 'dsp_7MgL4wea46qkRcoTZjWEH' }), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 10 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    status: t.Optional(
      t.UnionEnum(['open', 'response-required', 'under-review', 'lost', 'won'], {
        example: 'response-required',
        description: 'The current status of the dispute.',
        default: undefined,
      }),
    ),
    paymentId: t.Optional(t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' })),
    'sort[responseDueBefore]': t.Optional(
      t.Union([
        t.Union([t.Literal('desc'), t.Null()], {
          example: 'desc',
          description: 'Sort direction for disputes ordered by response deadline.',
        }),
        t.Null(),
      ]),
    ),
    'sort[updatedAt]': t.Optional(
      t.Union([
        t.Union([t.Literal('asc'), t.Null()], {
          example: 'asc',
          description: 'Sort direction for disputes ordered by their latest update.',
        }),
        t.Null(),
      ]),
    ),
    updatedSince: t.Optional(t.Union([t.Date({ example: '2026-01-15T10:30:00Z' }), t.Null()])),
    cursor: t.Optional(t.Union([t.String({ example: 'opaque-cursor-value' }), t.Null()])),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listDisputesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getDisputeParams: t.Object({ disputeId: t.String({ example: 'dsp_5B8cwPMGnU' }) }),
  getDisputeQuery: t.Object({
    embed: t.Optional(
      t.Union([
        t.Union([t.Literal('evidence'), t.Literal('resolution'), t.Null()], {
          example: 'evidence',
          description: 'Related resources to include in the dispute response.',
        }),
        t.Null(),
      ]),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  getDisputeHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listDefensesParams: t.Object({ disputeId: t.String({ example: 'dsp_5B8cwPMGnU' }) }),
  listDefensesQuery: t.Object({
    testmode: t.Optional(t.Boolean({ example: false })),
    from: t.Optional(t.Union([t.String({ example: 'dspd_5B8cwPMGnU6qLbRvo7qEZo' }), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 10 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
  }),
  listDefensesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createDefenseParams: t.Object({ disputeId: t.String({ example: 'dsp_5B8cwPMGnU' }) }),
  createDefenseQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  createDefenseHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ maxLength: 64, example: '123e4567-e89b-12d3-a456-426614174000' }),
        t.Null(),
      ]),
    ),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createDisputeResolutionParams: t.Object({ disputeId: t.String({ example: 'dsp_5B8cwPMGnU' }) }),
  createDisputeResolutionQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  createDisputeResolutionHeaders: t.Object({
    'idempotency-key': t.Optional(
      t.Union([
        t.String({ maxLength: 64, example: '123e4567-e89b-12d3-a456-426614174000' }),
        t.Null(),
      ]),
    ),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createDisputeResolutionBody: t.Object({ type: ResolutionTypeSchema }),
  getDefenseParams: t.Object({
    disputeId: t.String({ example: 'dsp_5B8cwPMGnU' }),
    defenseId: t.String({ example: 'dspd_5B8cwPMGnU6qLbRvo7qEZo' }),
  }),
  getDefenseQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getDefenseHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listFilesQuery: t.Object({
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    from: t.Optional(t.Union([t.String(), t.Null()])),
    purpose: t.Optional(
      t.Literal('dispute-evidence', {
        example: 'dispute-evidence',
        description: 'The purpose of the file.',
      }),
    ),
  }),
  listFilesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  uploadFileHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  uploadFileBody: t.Form({
    file: t.File({
      example: 'shipping-receipt.pdf',
      description:
        'A file to upload. Make sure that the specifications follow RFC 2388, which defines file transfers\nfor the multipart/form-data protocol.',
    }),
    purpose: t.Literal('dispute-evidence', {
      example: 'dispute-evidence',
      description: 'The purpose of the file.',
    }),
    profileId: t.Optional(
      t.String({
        example: 'pfl_5B8cwPMGnU',
        description:
          'The identifier referring to the [profile](get-profile) this entity will belong to.',
      }),
    ),
  }),
  getFileParams: t.Object({ fileId: t.String({ example: 'file_1A2B3C4D5E' }) }),
  getFileHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  paymentListRoutesParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
  }),
  paymentListRoutesQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  paymentListRoutesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  paymentCreateRouteParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
  }),
  paymentCreateRouteHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  paymentGetRouteParams: t.Object({
    paymentId: t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' }),
    routeId: t.String({ pattern: '^crt_.+$', example: 'crt_dyARQ3JzCgtPDhU2Pbq3J' }),
  }),
  paymentGetRouteHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listCustomersQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listCustomersHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createCustomerHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getCustomerParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
  }),
  getCustomerQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getCustomerHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  deleteCustomerParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
  }),
  deleteCustomerHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  deleteCustomerBody: t.Object({ testmode: t.Optional(TestmodeSchema) }),
  updateCustomerParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
  }),
  updateCustomerHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  updateCustomerBody: t.Intersect([
    EntityCustomerSchema,
    t.Object({ testmode: t.Optional(TestmodePatchSchema) }),
  ]),
  listCustomerPaymentsParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
  }),
  listCustomerPaymentsQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    profileId: t.Optional(
      t.String({
        pattern: '^pfl_.+$',
        example: 'pfl_5B8cwPMGnU',
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      }),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listCustomerPaymentsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createCustomerPaymentParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
  }),
  createCustomerPaymentHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listMandatesParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
  }),
  listMandatesQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^mdt_.+$', example: 'mdt_5B8cwPMGnU' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    scopes: t.Optional(
      t.Array(
        t.UnionEnum(['customer-present', 'customer-not-present'], {
          example: 'customer-present',
          description:
            'An array defining the eligible use cases for the mandate. For creditcard mandates, this field will always be \npresent and can contain one or both of the following values:',
          default: undefined,
        }),
      ),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listMandatesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createMandateParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
  }),
  createMandateHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getMandateParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
    mandateId: t.String({ pattern: '^mdt_.+$', example: 'mdt_5B8cwPMGnU' }),
  }),
  getMandateQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getMandateHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  revokeMandateParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
    mandateId: t.String({ pattern: '^mdt_.+$', example: 'mdt_5B8cwPMGnU' }),
  }),
  revokeMandateHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  revokeMandateBody: t.Object({ testmode: t.Optional(TestmodeSchema) }),
  listSubscriptionsParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
  }),
  listSubscriptionsQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^sub_.+$', example: 'sub_5B8cwPMGnU' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listSubscriptionsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createSubscriptionParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
  }),
  createSubscriptionHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getSubscriptionParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
    subscriptionId: t.String({ pattern: '^sub_.+$', example: 'sub_5B8cwPMGnU' }),
  }),
  getSubscriptionQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getSubscriptionHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  cancelSubscriptionParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
    subscriptionId: t.String({ pattern: '^sub_.+$', example: 'sub_5B8cwPMGnU' }),
  }),
  cancelSubscriptionHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  cancelSubscriptionBody: t.Object({ testmode: t.Optional(TestmodeSchema) }),
  updateSubscriptionParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
    subscriptionId: t.String({ pattern: '^sub_.+$', example: 'sub_5B8cwPMGnU' }),
  }),
  updateSubscriptionHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  updateSubscriptionBody: t.Object({
    amount: t.Optional(AmountSchema),
    description: t.Optional(
      t.String({
        example: 'Subscription of streaming channel',
        description:
          "The subscription's description will be used as the description of the resulting individual payments and so showing\nup on the bank statement of the consumer.\n\n**Please note:** the description needs to be unique for the Customer in case it has multiple active subscriptions.",
      }),
    ),
    interval: t.Optional(
      t.String({
        pattern: '^\\d+ (days?|weeks?|months?)$',
        example: '1 months',
        description:
          'Interval to wait between payments, for example `1 month` or `14 days`.\n\nThe maximum interval is one year (`12 months`, `52 weeks`, or `365 days`).\n\nPossible values: `... days`, `... weeks`, `... months`.',
      }),
    ),
    startDate: t.Optional(
      t.String({
        example: '2025-01-01',
        description: 'The start date of the subscription in `YYYY-MM-DD` format.',
      }),
    ),
    times: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 6,
        description:
          'Total number of payments for the subscription. Once this number of payments is reached, the subscription is\nconsidered completed.\n\nTest mode subscriptions will get canceled automatically after 10 payments.',
      }),
    ),
    metadata: t.Optional(MetadataSchema),
    webhookUrl: t.Optional(
      t.String({
        example: 'https://example.com/webhook',
        description:
          "We will call this URL for any payment status changes of payments resulting from this subscription.\n\nThis webhook will receive **all** events for the subscription's payments. This may include payment\nfailures as well. Be sure to verify the payment's subscription ID and its status.",
      }),
    ),
    mandateId: t.Optional(MandateTokenSchema),
    testmode: t.Optional(TestmodePatchSchema),
  }),
  listAllSubscriptionsQuery: t.Object({
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    profileId: t.Optional(t.Union([t.String({ example: 'pfl_QkEhN94Ba' }), t.Null()])),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listAllSubscriptionsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listSubscriptionPaymentsParams: t.Object({
    customerId: t.String({ pattern: '^cst_.+$', example: 'cst_5B8cwPMGnU' }),
    subscriptionId: t.String({ pattern: '^sub_.+$', example: 'sub_5B8cwPMGnU' }),
  }),
  listSubscriptionPaymentsQuery: t.Object({
    from: t.Optional(t.String({ pattern: '^tr_.+$', example: 'tr_5B8cwPMGnU' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    profileId: t.Optional(
      t.String({
        pattern: '^pfl_.+$',
        example: 'pfl_5B8cwPMGnU',
        description:
          'The identifier referring to the [profile](get-profile) this entity belongs to.\n\nMost API credentials are linked to a single profile. In these cases the `profileId` can be omitted in the creation\nrequest. For organization-level credentials such as OAuth access tokens however, the `profileId` parameter is\nrequired.',
      }),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listSubscriptionPaymentsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listSalesInvoicesQuery: t.Object({
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listSalesInvoicesHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createSalesInvoiceHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getSalesInvoiceParams: t.Object({
    salesInvoiceId: t.String({ pattern: '^invoice_.+$', example: 'invoice_4Y0eZitmBnQ6IDoMqZQKh' }),
  }),
  getSalesInvoiceQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getSalesInvoiceHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  deleteSalesInvoiceParams: t.Object({
    salesInvoiceId: t.String({ pattern: '^invoice_.+$', example: 'invoice_4Y0eZitmBnQ6IDoMqZQKh' }),
  }),
  deleteSalesInvoiceHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  updateSalesInvoiceParams: t.Object({
    salesInvoiceId: t.String({ pattern: '^invoice_.+$', example: 'invoice_4Y0eZitmBnQ6IDoMqZQKh' }),
  }),
  updateSalesInvoiceHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  updateSalesInvoiceBody: t.Intersect([
    UpdateValuesSalesInvoiceSchema,
    t.Object({ testmode: t.Optional(TestmodePatchSchema) }),
  ]),
  listBusinessAccountsQuery: t.Object({
    iban: t.Optional(t.String({ example: 'NL95MLLE1234567890' })),
    from: t.Optional(t.String({ pattern: '^ba_.+$', example: 'ba_nopqrstuvwxyz23456789A' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listBusinessAccountsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createBusinessAccountHeaders: t.Object({
    'idempotency-key': t.Optional(t.String()),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createBusinessAccountBody: t.Object({
    name: t.String({
      minLength: 1,
      maxLength: 80,
      example: 'Main Checking Account',
      description: 'The name of the business account, as shown to the account holder.',
    }),
    currency: AccountCurrencySchema,
    testmode: t.Optional(OauthTestmodeCreateSchema),
  }),
  getBusinessAccountParams: t.Object({
    businessAccountId: t.String({ pattern: '^ba_.+$', example: 'ba_nopqrstuvwxyz23456789A' }),
  }),
  getBusinessAccountQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getBusinessAccountHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listBusinessAccountTransactionsParams: t.Object({
    businessAccountId: t.String({ pattern: '^ba_.+$', example: 'ba_nopqrstuvwxyz23456789A' }),
  }),
  listBusinessAccountTransactionsQuery: t.Object({
    creditDebitIndicator: t.ReadonlyOptional(
      t.UnionEnum(['credit', 'debit'], {
        example: 'debit',
        description:
          'Indicates whether the entry is a credit or debit from the perspective of the account holder.',
        readOnly: true,
        default: undefined,
      }),
    ),
    processedAfter: t.Optional(t.Date({ example: '2025-02-01T00:00:00+00:00' })),
    processedBefore: t.Optional(t.Date({ example: '2025-02-26T23:59:59+00:00' })),
    from: t.Optional(t.String({ pattern: '^batr_.+$', example: 'batr_87GByBuj4UCcUTEbs6aGJ' })),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listBusinessAccountTransactionsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getBusinessAccountTransactionParams: t.Object({
    businessAccountId: t.String({ pattern: '^ba_.+$', example: 'ba_nopqrstuvwxyz23456789A' }),
    transactionId: t.String({ pattern: '^batr_.+$', example: 'batr_87GByBuj4UCcUTEbs6aGJ' }),
  }),
  getBusinessAccountTransactionQuery: t.Object({
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  getBusinessAccountTransactionHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createTransferHeaders: t.Object({
    'x-client-signature': t.String(),
    'x-client-signed-at': t.String(),
    'idempotency-key': t.String(),
  }),
  getTransferParams: t.Object({
    businessAccountsTransferId: t.String({
      pattern: '^batrf_.+$',
      example: 'batrf_87GByBuj4UCcUTEbs6aGJ',
    }),
  }),
  getTransferQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getTransferHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  verifyPayeeHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  listDraftTransfersQuery: t.Object({
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    status: t.Optional(
      t.UnionEnum(['pending-review', 'approved', 'declined'], {
        example: 'pending-review',
        description: 'The status of the draft transfer.',
        default: undefined,
      }),
    ),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listDraftTransfersHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createDraftTransferHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getDraftTransferParams: t.Object({
    draftTransferId: t.String({ pattern: '^badrt_.+$', example: 'badrt_87GByBuj4UCcUTEbs6aGJ' }),
  }),
  getDraftTransferQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getDraftTransferHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  cancelDraftTransferParams: t.Object({
    draftTransferId: t.String({ pattern: '^badrt_.+$', example: 'badrt_87GByBuj4UCcUTEbs6aGJ' }),
  }),
  cancelDraftTransferHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  cancelDraftTransferBody: t.Object({ testmode: t.Optional(TestmodeSchema) }),
  listPayoutsQuery: t.Object({
    balanceId: t.Optional(
      t.Union([t.String({ pattern: '^bal_.+', example: 'bal_gVMhHKqSSRYJyPsuoPNFH' }), t.Null()]),
    ),
    from: t.Optional(t.Union([t.String(), t.Null()])),
    limit: t.Optional(
      t
        .Transform(
          t.Union([
            t.Literal('null'),
            t.Union([t.Integer({ minimum: 1, maximum: 250, example: 50 }), t.Null()]),
          ]),
        )
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { example: 'desc', default: undefined })),
    testmode: t.Optional(t.Boolean({ example: false })),
  }),
  listPayoutsHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  createPayoutHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  getPayoutParams: t.Object({ payoutId: t.String({ example: 'payout_j8NvRAM2WNZtsykpLEX8J' }) }),
  getPayoutQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  getPayoutHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
  cancelPayoutParams: t.Object({ payoutId: t.String({ example: 'payout_j8NvRAM2WNZtsykpLEX8J' }) }),
  cancelPayoutQuery: t.Object({ testmode: t.Optional(t.Boolean({ example: false })) }),
  cancelPayoutHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ example: '123e4567-e89b-12d3-a456-426' })),
    'x-client-signature': t.Optional(t.String({ example: 'MEUCIQDx8sJvK3z...' })),
    'x-client-signed-at': t.Optional(t.String({ example: '2025-01-01T12:00:00Z' })),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
