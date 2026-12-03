import { t, type UnwrapSchema } from 'elysia'
import {
  AccountConfigurationSchema,
  AccountHolderSchema,
  CardProgramSchema,
  CarrierSchema,
  DigitalCardArtSchema,
  EventSchema,
  EventSubscriptionSchema,
  KybSchema,
  KybDelegatedSchema,
  KycSchema,
  KycExemptSchema,
  MessageAttemptSchema,
  NetworkProgramSchema,
  SettlementDetailSchema,
  ShippingAddressSchema,
  BalanceSchema,
  BankVerifiedCreateBankAccountApiRequestSchema,
  BookTransferTransactionSchema,
  BulkOrderResponseSchema,
  CaseActivitySchema,
  CaseCardSchema,
  CaseTransactionSchema,
  DisputeEvidenceSchema,
  DisputeV1Schema,
  DocumentSchema,
  ErrorSchema,
  EventTypeSchema,
  ExternallyVerifiedCreateBankAccountApiRequestSchema,
  FileSchema,
  FinancialAccountBalanceSchema,
  FinancialAccountTransactionSchema,
  KybKycPatchResponseSchema,
  KybPatchRequestSchema,
  KycPatchRequestSchema,
  MonitoringCaseSchema,
  NonPciCardResponseSchema,
  PatchRequestSchema,
  PatchResponseSchema,
  PaymentTransactionSchema,
  QueueSchema,
  RequiredDocumentSchema,
  SpendLimitDurationSchema,
  StatusReasonsSchema,
  TagsSchema,
  TagsPatchSchema,
  TokenizationSchema,
  UnverifiedCreateBankAccountApiRequestSchema,
} from '../../components/schemas'

export const V1Model = {
  getAccountHoldersQuery: t.Object({
    external_id: t.Optional(t.String({ format: 'uuid' })),
    limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    first_name: t.Optional(t.String()),
    last_name: t.Optional(t.String()),
    legal_business_name: t.Optional(t.String()),
    phone_number: t.Optional(t.String()),
    email: t.Optional(t.String()),
    ending_before: t.Optional(t.String()),
    starting_after: t.Optional(t.String()),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  }),
  getAccountHoldersResponse200: t.Object({
    data: t.Array(AccountHolderSchema),
    has_more: t.Boolean({ description: 'Whether there are more accounts to be retrieved.' }),
  }),
  postAccountHoldersBody: t.Union([KybSchema, KybDelegatedSchema, KycSchema, KycExemptSchema]),
  postAccountHoldersResponse200: t.Object({
    account_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the account.',
    }),
    created: t.Optional(
      t.Date({ description: 'Timestamp of when the account holder was created.' }),
    ),
    external_id: t.Optional(
      t.String({
        description:
          'Customer-provided token that indicates a relationship with an object outside of the Lithic ecosystem.',
      }),
    ),
    status: t.UnionEnum(
      ['ACCEPTED', 'PENDING_REVIEW', 'PENDING_DOCUMENT', 'PENDING_RESUBMIT', 'REJECTED'],
      {
        description:
          'KYC and KYB evaluation states.\n\nNote:\n* `PENDING_REVIEW` is only applicable for the `KYB_BASIC` workflow.\n',
        default: undefined,
      },
    ),
    status_reasons: t.Array(StatusReasonsSchema, {
      description: 'Reason for the evaluation status.',
    }),
    required_documents: t.Optional(
      t.Array(RequiredDocumentSchema, {
        description:
          'Only present for "KYB_BASIC" workflow. A list of documents required for the account holder to be approved.',
      }),
    ),
    token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the account holder.',
    }),
  }),
  getAccountHolderParams: t.Object({ account_holder_token: t.String({ format: 'uuid' }) }),
  patchAccountHolderParams: t.Object({ account_holder_token: t.String({ format: 'uuid' }) }),
  patchAccountHolderBody: t.Union([
    KybPatchRequestSchema,
    KycPatchRequestSchema,
    PatchRequestSchema,
  ]),
  patchAccountHolderResponse200: t.Union([KybKycPatchResponseSchema, PatchResponseSchema]),
  getAccountHolderDocumentsParams: t.Object({ account_holder_token: t.String({ format: 'uuid' }) }),
  getAccountHolderDocumentsResponse200: t.Object({ data: t.Optional(t.Array(DocumentSchema)) }),
  postAccountHolderDocumentsParams: t.Object({
    account_holder_token: t.String({ format: 'uuid' }),
  }),
  postAccountHolderDocumentsBody: t.Object({
    document_type: t.UnionEnum(
      [
        'EIN_LETTER',
        'TAX_RETURN',
        'OPERATING_AGREEMENT',
        'CERTIFICATE_OF_FORMATION',
        'DRIVERS_LICENSE',
        'PASSPORT',
        'PASSPORT_CARD',
        'CERTIFICATE_OF_GOOD_STANDING',
        'ARTICLES_OF_INCORPORATION',
        'ARTICLES_OF_ORGANIZATION',
        'BYLAWS',
        'GOVERNMENT_BUSINESS_LICENSE',
        'PARTNERSHIP_AGREEMENT',
        'SS4_FORM',
        'BANK_STATEMENT',
        'UTILITY_BILL_STATEMENT',
        'SSN_CARD',
        'ITIN_LETTER',
        'FINCEN_BOI_REPORT',
      ],
      { description: 'The type of document to upload', default: undefined },
    ),
    entity_token: t.String({
      format: 'uuid',
      description: 'Globally unique identifier for the entity.',
    }),
  }),
  getAccountHolderDocumentByTokenParams: t.Object({
    account_holder_token: t.String({ format: 'uuid' }),
    document_token: t.String({ format: 'uuid' }),
  }),
  postAccountHolderEntitiesParams: t.Object({ account_holder_token: t.String({ format: 'uuid' }) }),
  deleteAccountHolderEntityParams: t.Object({
    account_holder_token: t.String({ format: 'uuid' }),
    entity_token: t.String({ format: 'uuid' }),
  }),
  getAccountsQuery: t.Object({
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getAccountsResponse200: t.Object({
    data: t.Array(AccountConfigurationSchema),
    has_more: t.Boolean({ description: 'Whether there are more accounts to be retrieved.' }),
  }),
  getAccountByTokenParams: t.Object({ account_token: t.String({ format: 'uuid' }) }),
  patchAccountByTokenParams: t.Object({ account_token: t.String({ format: 'uuid' }) }),
  patchAccountByTokenBody: t.Object({
    daily_spend_limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "Amount (in cents) for the account's daily spend limit (e.g. 100000 would be a $1,000 limit). A spend limit of 0 means that no daily spend limit is enforced.\nClients onboarded on or after February 1, 2026 have no default account spend limits. For clients onboarded before that date that do not use Auth Stream Access, new accounts have a default daily spend limit of $1,250\n",
      }),
    ),
    lifetime_spend_limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "Amount (in cents) for the account's lifetime spend limit (e.g. 100000 would be a $1,000 limit). Once this limit is reached, no transactions will be accepted on any card created for this account until the limit is updated. A spend limit of 0 means that no lifetime spend limit is enforced\n",
        default: 0,
      }),
    ),
    monthly_spend_limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          "Amount (in cents) for the account's monthly spend limit (e.g. 100000 would be a $1,000 limit). A spend limit of 0 means that no monthly spend limit is enforced.\nClients onboarded on or after February 1, 2026 have no default account spend limits. For clients onboarded before that date that do not use Auth Stream Access, new accounts have a default monthly spend limit of $5,000\n",
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['ACTIVE', 'PAUSED', 'CLOSED'], {
        description: 'Account states.',
        default: undefined,
      }),
    ),
    substatus: t.Optional(
      t.Union([
        t.UnionEnum(
          [
            'FRAUD_IDENTIFIED',
            'SUSPICIOUS_ACTIVITY',
            'RISK_VIOLATION',
            'END_USER_REQUEST',
            'ISSUER_REQUEST',
            'NOT_ACTIVE',
            'INTERNAL_REVIEW',
            'OTHER',
          ],
          {
            description:
              "Account state substatus values:\n* `FRAUD_IDENTIFIED` - The account has been recognized as being created or used with stolen or fabricated identity information, encompassing both true identity theft and synthetic identities.\n* `SUSPICIOUS_ACTIVITY` - The account has exhibited suspicious behavior, such as unauthorized access or fraudulent transactions, necessitating further investigation.\n* `RISK_VIOLATION` - The account has been involved in deliberate misuse by the legitimate account holder. Examples include disputing valid transactions without cause, falsely claiming non-receipt of goods, or engaging in intentional bust-out schemes to exploit account services.\n* `END_USER_REQUEST` - The account holder has voluntarily requested the closure of the account for personal reasons. This encompasses situations such as bankruptcy, other financial considerations, or the account holder's death.\n* `ISSUER_REQUEST` - The issuer has initiated the closure of the account due to business strategy, risk management, inactivity, product changes, regulatory concerns, or violations of terms and conditions.\n* `NOT_ACTIVE` - The account has not had any transactions or payment activity within a specified period. This status applies to accounts that are paused or closed due to inactivity.\n* `INTERNAL_REVIEW` - The account is temporarily paused pending further internal review. In future implementations, this status may prevent clients from activating the account via APIs until the review is completed.\n* `OTHER` - The reason for the account's current status does not fall into any of the above categories. A comment should be provided to specify the particular reason.\n",
            default: undefined,
          },
        ),
        t.Null(),
      ]),
    ),
    comment: t.Optional(
      t.String({ description: 'Additional context or information related to the account.' }),
    ),
    verification_address: t.Optional(
      t.Object(
        {
          address1: t.Optional(t.String()),
          address2: t.Optional(t.String()),
          city: t.Optional(t.String()),
          country: t.Optional(t.String()),
          postal_code: t.Optional(t.String()),
          state: t.Optional(t.String()),
        },
        {
          description:
            'Address used during Address Verification Service (AVS) checks during transactions if enabled via Auth Rules. This field is deprecated as AVS checks are no longer supported by Auth Rules. The field will be removed from the schema in a future release.',
          deprecated: true,
        },
      ),
    ),
  }),
  getAccountSpendLimitsParams: t.Object({ account_token: t.String({ format: 'uuid' }) }),
  getCardSignalsParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  getCardSignalsResponse400: t.Object({ error: t.Optional(t.String()) }),
  getCardSignalsResponse403: t.Object({ error: t.Optional(t.String()) }),
  getCardSignalsResponse404: t.Object({ error: t.Optional(t.String()) }),
  getAccountSignalsParams: t.Object({ account_token: t.String({ format: 'uuid' }) }),
  getAccountSignalsResponse400: t.Object({ error: t.Optional(t.String()) }),
  getAccountSignalsResponse403: t.Object({ error: t.Optional(t.String()) }),
  getAccountSignalsResponse404: t.Object({ error: t.Optional(t.String()) }),
  getAuthStreamSecretResponse200: t.Object({
    secret: t.Optional(
      t.String({
        example: 'whsec_1NDsYinMGr951KuDEaj78VtWzlyPaOnwUVagFiWIPJs=',
        description: 'The shared HMAC ASA secret',
      }),
    ),
  }),
  getBalancesQuery: t.Object({
    account_token: t.Optional(t.String({ format: 'uuid' })),
    business_account_token: t.Optional(t.String({ format: 'uuid' })),
    balance_date: t.Optional(t.Date()),
    financial_account_type: t.Optional(
      t.UnionEnum(['ISSUING', 'OPERATING', 'RESERVE', 'SECURITY'], { default: undefined }),
    ),
  }),
  getBalancesResponse200: t.Object({
    data: t.Array(BalanceSchema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  getCardProgramsQuery: t.Object({
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getCardProgramsResponse200: t.Object({
    data: t.Array(CardProgramSchema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  getCardProgramParams: t.Object({ card_program_token: t.String({ format: 'uuid' }) }),
  getCardsQuery: t.Object({
    account_token: t.Optional(t.String({ format: 'uuid' })),
    state: t.Optional(
      t.UnionEnum(['CLOSED', 'OPEN', 'PAUSED', 'PENDING_ACTIVATION', 'PENDING_FULFILLMENT'], {
        default: undefined,
      }),
    ),
    memo: t.Optional(t.String()),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getCardsResponse200: t.Object({
    data: t.Array(NonPciCardResponseSchema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  postCardsHeaders: t.Object({ 'idempotency-key': t.Optional(t.String({ maxLength: 255 })) }),
  postCardsBody: t.Object({
    account_token: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Globally unique identifier for the account that the card will be associated with. Required for programs enrolling users using the [/account\\_holders endpoint](https://docs.lithic.com/docs/account-holders-kyc). See [Managing Your Program](doc:managing-your-program) for more information.\n',
      }),
    ),
    card_program_token: t.Optional(
      t.String({
        format: 'uuid',
        example: '5e9483eb-8103-4e16-9794-2106111b2eca',
        description:
          "For card programs with more than one BIN range. This must be configured with Lithic before use. Identifies the card program/BIN range under which to create the card. If omitted, will utilize the program's default `card_program_token`. In Sandbox, use 00000000-0000-0000-1000-000000000000 and 00000000-0000-0000-2000-000000000000 to test creating cards on specific card programs.",
      }),
    ),
    bulk_order_token: t.Optional(
      t.String({
        format: 'uuid',
        example: '5e9483eb-8103-4e16-9794-2106111b2eca',
        description:
          'Globally unique identifier for an existing bulk order to associate this card with. When specified, the card will be added to the bulk order for batch shipment. Only applicable to cards of type PHYSICAL',
      }),
    ),
    carrier: t.Optional(CarrierSchema),
    digital_card_art_token: t.Optional(
      t.String({
        format: 'uuid',
        example: '5e9483eb-8103-4e16-9794-2106111b2eca',
        description:
          'Specifies the digital card art to be displayed in the user’s digital wallet after tokenization. This artwork must be approved by Mastercard and configured by Lithic to use. See [Flexible Card Art Guide](https://docs.lithic.com/docs/about-digital-wallets#flexible-card-art).',
      }),
    ),
    exp_month: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        example: '06',
        description:
          'Two digit (MM) expiry month. If neither `exp_month` nor `exp_year` is provided, an expiration date five years in the future will be generated. Five years is the maximum expiration date. Cards expire at the end of this month in UTC. A card with expiry month 01 can be used through 23:59:59 UTC on January 31 and is declined from 00:00:00 UTC on February 1.',
      }),
    ),
    exp_year: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        example: '2027',
        description:
          'Four digit (yyyy) expiry year. If neither `exp_month` nor `exp_year` is provided, an expiration date five years in the future will be generated. Five years is the maximum expiration date.',
      }),
    ),
    memo: t.Optional(
      t.String({ example: 'New Card', description: 'Friendly name to identify the card.' }),
    ),
    pin: t.Optional(
      t.String({
        description:
          'Encrypted PIN block (in base64). Applies to cards of type `PHYSICAL` and `VIRTUAL`. See [Encrypted PIN Block](https://docs.lithic.com/docs/cards#encrypted-pin-block).',
      }),
    ),
    product_id: t.Optional(
      t.String({
        example: '1',
        description:
          'Only applicable to cards of type `PHYSICAL`. This must be configured with Lithic before use. Specifies the configuration (i.e., physical card art) that the card should be manufactured with.',
      }),
    ),
    replacement_for: t.Optional(
      t.String({
        format: 'uuid',
        example: '5e9483eb-8103-4e16-9794-2106111b2eca',
        description:
          'Globally unique identifier for the card that this card will replace. If the card type is `PHYSICAL` it will be replaced by a `PHYSICAL` card. If the card type is `VIRTUAL` it will be replaced by a `VIRTUAL` card.',
      }),
    ),
    replacement_substatus: t.Optional(
      t.UnionEnum(
        [
          'LOST',
          'COMPROMISED',
          'DAMAGED',
          'END_USER_REQUEST',
          'ISSUER_REQUEST',
          'NOT_ACTIVE',
          'SUSPICIOUS_ACTIVITY',
          'INTERNAL_REVIEW',
          'EXPIRED',
          'UNDELIVERABLE',
          'OTHER',
        ],
        {
          description:
            "Card state substatus values for the card that this card will replace:\n* `LOST` - The physical card is no longer in the cardholder's possession due to being lost or never received by the cardholder.\n* `COMPROMISED` - Card information has been exposed, potentially leading to unauthorized access. This may involve physical card theft, cloning, or online data breaches.\n* `DAMAGED` - The physical card is not functioning properly, such as having chip failures or a demagnetized magnetic stripe.\n* `END_USER_REQUEST` - The cardholder requested the closure of the card for reasons unrelated to fraud or damage, such as switching to a different product or closing the account.\n* `ISSUER_REQUEST` - The issuer closed the card for reasons unrelated to fraud or damage, such as account inactivity, product or policy changes, or technology upgrades.\n* `NOT_ACTIVE` - The card hasn’t had any transaction activity for a specified period, applicable to statuses like `PAUSED` or `CLOSED`.\n* `SUSPICIOUS_ACTIVITY` - The card has one or more suspicious transactions or activities that require review. This can involve prompting the cardholder to confirm legitimate use or report confirmed fraud.\n* `INTERNAL_REVIEW` - The card is temporarily paused pending further internal review.\n* `EXPIRED` - The card has expired and has been closed without being reissued.\n* `UNDELIVERABLE` - The card cannot be delivered to the cardholder and has been returned.\n* `OTHER` - The reason for the status does not fall into any of the above categories. A comment should be provided to specify the reason.\n",
          default: undefined,
        },
      ),
    ),
    replacement_comment: t.Optional(
      t.String({
        description:
          'Additional context or information related to the card that this card will replace.',
      }),
    ),
    replacement_account_token: t.Optional(
      t.String({
        format: 'uuid',
        example: '5e9483eb-8103-4e16-9794-2106111b2eca',
        description:
          "Restricted field limited to select use cases. Lithic will reach out directly if this field should be used. Globally unique identifier for the replacement card's account. If this field is specified, `replacement_for` must also be specified. If `replacement_for` is specified and this field is omitted, the replacement card's account will be inferred from the card being replaced.",
      }),
    ),
    shipping_address: t.Optional(ShippingAddressSchema),
    shipping_method: t.Optional(
      t.UnionEnum(
        ['2_DAY', 'BULK', 'EXPEDITED', 'EXPRESS', 'PRIORITY', 'STANDARD', 'STANDARD_WITH_TRACKING'],
        {
          description:
            'Shipping method for the card. Only applies to cards of type PHYSICAL.\nUse of options besides `STANDARD` require additional permissions.\n\n* `STANDARD` - USPS regular mail or similar international option, with no tracking\n* `STANDARD_WITH_TRACKING` - USPS regular mail or similar international option, with tracking\n* `PRIORITY` - USPS Priority, 1-3 day shipping, with tracking\n* `EXPRESS` - FedEx or UPS depending on card manufacturer, Express, 3-day shipping, with tracking\n* `2_DAY` - FedEx or UPS depending on card manufacturer, 2-day shipping, with tracking\n* `EXPEDITED` - FedEx or UPS depending on card manufacturer, Standard Overnight or similar international option, with tracking\n* `BULK` - Card will be shipped as part of a bulk fulfillment order. The shipping method and timeline are inherited from the parent bulk order.\n',
          default: undefined,
        },
      ),
    ),
    spend_limit: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        example: 0,
        description:
          'Amount (in cents) to limit approved authorizations (e.g. 100000 would be a $1,000 limit). Transaction requests above the spend limit will be declined. Note that a spend limit of 0 is effectively no limit, and should only be used to reset or remove a prior limit. Only a limit of 1 or above will result in declined transactions due to checks against the card limit.',
      }),
    ),
    spend_limit_duration: t.Optional(SpendLimitDurationSchema),
    state: t.Optional(
      t.UnionEnum(['OPEN', 'PAUSED'], {
        description:
          'Card state values:\n* `OPEN` - Card will approve authorizations (if they match card and account parameters).\n* `PAUSED` - Card will decline authorizations, but can be resumed at a later time.\n',
        default: undefined,
      }),
    ),
    tags: t.Optional(TagsSchema),
    type: t.UnionEnum(
      ['MERCHANT_LOCKED', 'PHYSICAL', 'SINGLE_USE', 'VIRTUAL', 'UNLOCKED', 'DIGITAL_WALLET'],
      {
        description:
          'Card types:\n* `VIRTUAL` - Card will authorize at any merchant and can be added to a digital wallet like Apple Pay or Google Pay (if the card program is digital wallet-enabled).\n* `PHYSICAL` - Manufactured and sent to the cardholder. We offer white label branding, credit, ATM, PIN debit, chip/EMV, NFC and magstripe functionality. Reach out at [lithic.com/contact](https://lithic.com/contact) for more information.\n* `SINGLE_USE` - Card is closed upon first successful authorization.\n* `MERCHANT_LOCKED` - Card is locked to the first merchant that successfully authorizes the card.\n* `UNLOCKED` - *[Deprecated]* Similar behavior to VIRTUAL cards, please use VIRTUAL instead.\n* `DIGITAL_WALLET` - *[Deprecated]* Similar behavior to VIRTUAL cards, please use VIRTUAL instead.\n',
        default: 'VIRTUAL',
      },
    ),
  }),
  searchCardByPanBody: t.Object({
    pan: t.String({
      example: '4111111289144142',
      description: 'The PAN for the card being retrieved.',
    }),
  }),
  getCardByTokenParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  patchCardByTokenParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  patchCardByTokenBody: t.Object({
    digital_card_art_token: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-1000-000000000000',
        description:
          'Specifies the digital card art to be displayed in the user’s digital wallet after tokenization. This artwork must be approved by Mastercard and configured by Lithic to use. See [Flexible Card Art Guide](https://docs.lithic.com/docs/about-digital-wallets#flexible-card-art).',
      }),
    ),
    memo: t.Optional(
      t.String({ example: 'New Card', description: 'Friendly name to identify the card.' }),
    ),
    network_program_token: t.Optional(
      t.String({
        format: 'uuid',
        example: '00000000-0000-0000-1000-000000000000',
        description:
          "Globally unique identifier for the card's network program. Currently applicable to Visa cards participating in Account Level Management only.",
      }),
    ),
    pin: t.Optional(
      t.String({
        description:
          'Encrypted PIN block (in base64). Only applies to cards of type `PHYSICAL` and `VIRTUAL`. Changing PIN also resets PIN status to `OK`. See [Encrypted PIN Block](https://docs.lithic.com/docs/cards#encrypted-pin-block).',
      }),
    ),
    pin_status: t.Optional(
      t.Literal('OK', {
        description:
          'Indicates if a card is blocked due a PIN status issue (e.g. excessive incorrect attempts). Can only be set to `OK` to unblock a card.',
      }),
    ),
    spend_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 0,
        description:
          'Amount (in cents) to limit approved authorizations (e.g. 100000 would be a $1,000 limit). Transaction requests above the spend limit will be declined. Note that a spend limit of 0 is effectively no limit, and should only be used to reset or remove a prior limit. Only a limit of 1 or above will result in declined transactions due to checks against the card limit.',
      }),
    ),
    spend_limit_duration: t.Optional(SpendLimitDurationSchema),
    state: t.Optional(
      t.UnionEnum(['CLOSED', 'OPEN', 'PAUSED'], {
        description:
          'Card state values:\n* `CLOSED` - Card will no longer approve authorizations. Closing a card cannot be undone.\n* `OPEN` - Card will approve authorizations (if they match card and account parameters).\n* `PAUSED` - Card will decline authorizations, but can be resumed at a later time.\n',
        default: undefined,
      }),
    ),
    tags: t.Optional(TagsPatchSchema),
    substatus: t.Optional(
      t.UnionEnum(
        [
          'LOST',
          'COMPROMISED',
          'DAMAGED',
          'END_USER_REQUEST',
          'ISSUER_REQUEST',
          'NOT_ACTIVE',
          'SUSPICIOUS_ACTIVITY',
          'INTERNAL_REVIEW',
          'EXPIRED',
          'UNDELIVERABLE',
          'OTHER',
        ],
        {
          description:
            "Card state substatus values:\n* `LOST` - The physical card is no longer in the cardholder's possession due to being lost or never received by the cardholder.\n* `COMPROMISED` - Card information has been exposed, potentially leading to unauthorized access. This may involve physical card theft, cloning, or online data breaches.\n* `DAMAGED` - The physical card is not functioning properly, such as having chip failures or a demagnetized magnetic stripe.\n* `END_USER_REQUEST` - The cardholder requested the closure of the card for reasons unrelated to fraud or damage, such as switching to a different product or closing the account.\n* `ISSUER_REQUEST` - The issuer closed the card for reasons unrelated to fraud or damage, such as account inactivity, product or policy changes, or technology upgrades.\n* `NOT_ACTIVE` - The card hasn’t had any transaction activity for a specified period, applicable to statuses like `PAUSED` or `CLOSED`.\n* `SUSPICIOUS_ACTIVITY` - The card has one or more suspicious transactions or activities that require review. This can involve prompting the cardholder to confirm legitimate use or report confirmed fraud.\n* `INTERNAL_REVIEW` - The card is temporarily paused pending further internal review.\n* `EXPIRED` - The card has expired and has been closed without being reissued.\n* `UNDELIVERABLE` - The card cannot be delivered to the cardholder and has been returned.\n* `OTHER` - The reason for the status does not fall into any of the above categories. A comment should be provided to specify the reason.\n",
          default: undefined,
        },
      ),
    ),
    comment: t.Optional(
      t.String({ description: 'Additional context or information related to the card.' }),
    ),
  }),
  getCardBalanceParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  getCardBalanceQuery: t.Object({
    balance_date: t.Optional(t.Date()),
    last_transaction_event_token: t.Optional(t.String({ format: 'uuid' })),
  }),
  getCardBalanceResponse200: t.Object({
    data: t.Array(FinancialAccountBalanceSchema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  getCardFinancialTransactionsParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  getCardFinancialTransactionsQuery: t.Object({
    category: t.Optional(t.UnionEnum(['CARD', 'TRANSFER'], { default: undefined })),
    result: t.Optional(t.UnionEnum(['APPROVED', 'DECLINED'], { default: undefined })),
    status: t.Optional(
      t.UnionEnum(['DECLINED', 'EXPIRED', 'PENDING', 'RETURNED', 'SETTLED', 'VOIDED'], {
        default: undefined,
      }),
    ),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getCardFinancialTransactionsResponse200: t.Object({
    data: t.Array(FinancialAccountTransactionSchema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  getCardFinancialTransactionByTokenParams: t.Object({
    card_token: t.String({ format: 'uuid' }),
    financial_transaction_token: t.String({ format: 'uuid' }),
  }),
  postCardProvisionParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  postCardProvisionBody: t.Object({
    certificate: t.Optional(
      t.String({
        format: 'byte',
        description:
          "Only applicable if `digital_wallet` is `APPLE_PAY`. Omit to receive only `activationData` in the response. Apple's public leaf certificate. Base64 encoded in PEM format with headers `(-----BEGIN CERTIFICATE-----)` and trailers omitted. Provided by the device's wallet.",
      }),
    ),
    client_wallet_account_id: t.Optional(
      t.String({
        description:
          'Only applicable if `digital_wallet` is `GOOGLE_PAY` or `SAMSUNG_PAY`. Consumer ID that identifies the wallet account holder entity. Required for both wallets regardless of network, though the value is only used for cards on the Visa network and is ignored on Amex and Mastercard.',
      }),
    ),
    client_device_id: t.Optional(
      t.String({
        description:
          'Only applicable if `digital_wallet` is `GOOGLE_PAY` or `SAMSUNG_PAY`. Stable device identification set by the wallet provider. Required for both wallets regardless of network, though the value is only used for cards on the Visa network and is ignored on Amex and Mastercard.',
      }),
    ),
    digital_wallet: t.Optional(
      t.UnionEnum(['APPLE_PAY', 'GOOGLE_PAY', 'SAMSUNG_PAY'], {
        description: 'Name of digital wallet provider.',
        default: undefined,
      }),
    ),
    nonce: t.Optional(
      t.String({
        format: 'byte',
        description:
          "Only applicable if `digital_wallet` is `APPLE_PAY`. Omit to receive only `activationData` in the response. Base64 cryptographic nonce provided by the device's wallet.",
      }),
    ),
    nonce_signature: t.Optional(
      t.String({
        format: 'byte',
        description:
          "Only applicable if `digital_wallet` is `APPLE_PAY`. Omit to receive only `activationData` in the response. Base64 cryptographic nonce provided by the device's wallet.",
      }),
    ),
  }),
  postCardProvisionResponse200: t.Object({
    provisioning_payload: t.Optional(
      t.Union([
        t.String({
          description:
            "Base64 encoded JSON payload representing a payment card that can be passed to a device's digital wallet. Applies to Google and Samsung Pay wallets.",
        }),
        t.Object(
          {
            activationData: t.Optional(t.String()),
            ephemeralPublicKey: t.Optional(t.String()),
            encryptedData: t.Optional(t.String()),
          },
          {
            description:
              'Object containing the fields required to add a card to Apple Pay. Applies only to Apple Pay wallet.',
          },
        ),
      ]),
    ),
  }),
  postCardWebProvisionParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  postCardWebProvisionBody: t.Object({
    digital_wallet: t.Optional(
      t.UnionEnum(['APPLE_PAY', 'GOOGLE_PAY'], {
        description: 'Name of digital wallet provider.',
        default: undefined,
      }),
    ),
    server_session_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Only applicable if `digital_wallet` is GOOGLE_PAY. Google Pay Web Push Provisioning session identifier required for the FPAN flow.',
      }),
    ),
    client_device_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Only applicable if `digital_wallet` is GOOGLE_PAY. Google Pay Web Push Provisioning device identifier required for the tokenization flow',
      }),
    ),
    client_wallet_account_id: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Only applicable if `digital_wallet` is GOOGLE_PAY. Google Pay Web Push Provisioning wallet account identifier required for the tokenization flow',
      }),
    ),
  }),
  postCardReissueParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  postCardReissueBody: t.Object({
    carrier: t.Optional(CarrierSchema),
    product_id: t.Optional(
      t.String({
        description:
          'Specifies the configuration (e.g. physical card art) that the card should be manufactured with, and only applies to cards of type `PHYSICAL`. This must be configured with Lithic before use.\n',
      }),
    ),
    shipping_address: t.Optional(ShippingAddressSchema),
    shipping_method: t.Optional(
      t.UnionEnum(
        ['2_DAY', 'BULK', 'EXPEDITED', 'EXPRESS', 'PRIORITY', 'STANDARD', 'STANDARD_WITH_TRACKING'],
        {
          description:
            'Shipping method for the card. Only applies to cards of type PHYSICAL.\nUse of options besides `STANDARD` require additional permissions.\n\n* `STANDARD` - USPS regular mail or similar international option, with no tracking\n* `STANDARD_WITH_TRACKING` - USPS regular mail or similar international option, with tracking\n* `PRIORITY` - USPS Priority, 1-3 day shipping, with tracking\n* `EXPRESS` - FedEx or UPS depending on card manufacturer, Express, 3-day shipping, with tracking\n* `2_DAY` - FedEx or UPS depending on card manufacturer, 2-day shipping, with tracking\n* `EXPEDITED` - FedEx or UPS depending on card manufacturer, Standard Overnight or similar international option, with tracking\n* `BULK` - Card will be shipped as part of a bulk fulfillment order. The shipping method and timeline are inherited from the parent bulk order.\n',
          default: undefined,
        },
      ),
    ),
  }),
  postCardRenewParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  postCardRenewBody: t.Object({
    carrier: t.Optional(CarrierSchema),
    exp_month: t.Optional(
      t.String({
        minLength: 2,
        maxLength: 2,
        example: '06',
        description:
          'Two digit (MM) expiry month. If neither `exp_month` nor `exp_year` is provided, an expiration date five years in the future will be generated. Five years is the maximum expiration date. Cards expire at the end of this month in UTC. A card with expiry month 01 can be used through 23:59:59 UTC on January 31 and is declined from 00:00:00 UTC on February 1.',
      }),
    ),
    exp_year: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 4,
        example: '2027',
        description:
          'Four digit (yyyy) expiry year. If neither `exp_month` nor `exp_year` is provided, an expiration date five years in the future will be generated. Five years is the maximum expiration date.',
      }),
    ),
    product_id: t.Optional(
      t.String({
        description:
          'Specifies the configuration (e.g. physical card art) that the card should be manufactured with, and only applies to cards of type `PHYSICAL`. This must be configured with Lithic before use.\n',
      }),
    ),
    shipping_address: ShippingAddressSchema,
    shipping_method: t.Optional(
      t.UnionEnum(
        ['2_DAY', 'BULK', 'EXPEDITED', 'EXPRESS', 'PRIORITY', 'STANDARD', 'STANDARD_WITH_TRACKING'],
        {
          description:
            'Shipping method for the card. Only applies to cards of type PHYSICAL.\nUse of options besides `STANDARD` require additional permissions.\n\n* `STANDARD` - USPS regular mail or similar international option, with no tracking\n* `STANDARD_WITH_TRACKING` - USPS regular mail or similar international option, with tracking\n* `PRIORITY` - USPS Priority, 1-3 day shipping, with tracking\n* `EXPRESS` - FedEx or UPS depending on card manufacturer, Express, 3-day shipping, with tracking\n* `2_DAY` - FedEx or UPS depending on card manufacturer, 2-day shipping, with tracking\n* `EXPEDITED` - FedEx or UPS depending on card manufacturer, Standard Overnight or similar international option, with tracking\n* `BULK` - Card will be shipped as part of a bulk fulfillment order. The shipping method and timeline are inherited from the parent bulk order.\n',
          default: undefined,
        },
      ),
    ),
  }),
  postCardReassignAccountParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  postConvertPhysicalParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  postConvertPhysicalBody: t.Object({
    carrier: t.Optional(CarrierSchema),
    product_id: t.Optional(
      t.String({
        description:
          'Specifies the configuration (e.g. physical card art) that the card should be manufactured with, and only applies to cards of type `PHYSICAL`. This must be configured with Lithic before use.\n',
      }),
    ),
    shipping_address: ShippingAddressSchema,
    shipping_method: t.Optional(
      t.UnionEnum(
        ['2_DAY', 'BULK', 'EXPEDITED', 'EXPRESS', 'PRIORITY', 'STANDARD', 'STANDARD_WITH_TRACKING'],
        {
          description:
            'Shipping method for the card. Only applies to cards of type PHYSICAL.\nUse of options besides `STANDARD` require additional permissions.\n\n* `STANDARD` - USPS regular mail or similar international option, with no tracking\n* `STANDARD_WITH_TRACKING` - USPS regular mail or similar international option, with tracking\n* `PRIORITY` - USPS Priority, 1-3 day shipping, with tracking\n* `EXPRESS` - FedEx or UPS depending on card manufacturer, Express, 3-day shipping, with tracking\n* `2_DAY` - FedEx or UPS depending on card manufacturer, 2-day shipping, with tracking\n* `EXPEDITED` - FedEx or UPS depending on card manufacturer, Standard Overnight or similar international option, with tracking\n* `BULK` - Card will be shipped as part of a bulk fulfillment order. The shipping method and timeline are inherited from the parent bulk order.\n',
          default: undefined,
        },
      ),
    ),
  }),
  getCardSpendLimitsParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  createCardEmbedSessionParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  respondToAuthorizationChallengeParams: t.Object({ event_token: t.String({ format: 'uuid' }) }),
  respondToAuthorizationChallengeBody: t.Object(
    {
      response: t.UnionEnum(['APPROVE', 'DECLINE'], {
        description: 'Whether the cardholder has approved or declined the issued challenge',
        default: undefined,
      }),
    },
    {
      title: 'Authorization Challenge Response',
      description: "Card program's response to Authorization Challenge",
    },
  ),
  getCardBulkOrdersQuery: t.Object({
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getCardBulkOrdersResponse200: t.Object({
    data: t.Array(BulkOrderResponseSchema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  getCardBulkOrderParams: t.Object({ bulk_order_token: t.String({ format: 'uuid' }) }),
  patchCardBulkOrderParams: t.Object({ bulk_order_token: t.String({ format: 'uuid' }) }),
  getDigitalCardArtQuery: t.Object({
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getDigitalCardArtResponse200: t.Object({
    data: t.Array(DigitalCardArtSchema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  getDigitalCardArtByTokenParams: t.Object({
    digital_card_art_token: t.String({ format: 'uuid' }),
  }),
  getDisputesQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(
        [
          'ARBITRATION',
          'CASE_CLOSED',
          'CASE_WON',
          'NEW',
          'PENDING_CUSTOMER',
          'PREARBITRATION',
          'REPRESENTMENT',
          'SUBMITTED',
        ],
        { default: undefined },
      ),
    ),
    transaction_tokens: t.Optional(t.Array(t.String({ format: 'uuid' }), { maxItems: 50 })),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getDisputesResponse200: t.Object({
    data: t.Array(DisputeV1Schema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  postDisputesBody: t.Object({
    amount: t.Integer({ maximum: 9007199254740991, description: 'Amount for chargeback' }),
    customer_filed_date: t.Optional(
      t.Date({ description: 'Date the customer filed the chargeback request' }),
    ),
    customer_note: t.Optional(t.String({ description: 'Customer description' })),
    reason: t.UnionEnum(
      [
        'ATM_CASH_MISDISPENSE',
        'CANCELLED',
        'DUPLICATED',
        'FRAUD_CARD_NOT_PRESENT',
        'FRAUD_CARD_PRESENT',
        'FRAUD_OTHER',
        'GOODS_SERVICES_NOT_AS_DESCRIBED',
        'GOODS_SERVICES_NOT_RECEIVED',
        'INCORRECT_AMOUNT',
        'MISSING_AUTH',
        'OTHER',
        'PROCESSING_ERROR',
        'RECURRING_TRANSACTION_NOT_CANCELLED',
        'REFUND_NOT_PROCESSED',
      ],
      { description: 'Reason for chargeback', default: undefined },
    ),
    transaction_token: t.String({ format: 'uuid', description: 'Transaction for chargeback' }),
  }),
  getDisputeByTokenParams: t.Object({ dispute_token: t.String({ format: 'uuid' }) }),
  deleteDisputeByTokenParams: t.Object({ dispute_token: t.String({ format: 'uuid' }) }),
  updateDisputeByTokenParams: t.Object({ dispute_token: t.String({ format: 'uuid' }) }),
  updateDisputeByTokenBody: t.Object({
    amount: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Amount for chargeback' }),
    ),
    customer_filed_date: t.Optional(
      t.Date({ description: 'Date the customer filed the chargeback request' }),
    ),
    customer_note: t.Optional(t.String({ description: 'Customer description' })),
    reason: t.Optional(
      t.UnionEnum(
        [
          'ATM_CASH_MISDISPENSE',
          'CANCELLED',
          'DUPLICATED',
          'FRAUD_CARD_NOT_PRESENT',
          'FRAUD_CARD_PRESENT',
          'FRAUD_OTHER',
          'GOODS_SERVICES_NOT_AS_DESCRIBED',
          'GOODS_SERVICES_NOT_RECEIVED',
          'INCORRECT_AMOUNT',
          'MISSING_AUTH',
          'OTHER',
          'PROCESSING_ERROR',
          'RECURRING_TRANSACTION_NOT_CANCELLED',
          'REFUND_NOT_PROCESSED',
        ],
        { description: 'Reason for chargeback', default: undefined },
      ),
    ),
  }),
  getDisputeEvidencesParams: t.Object({ dispute_token: t.String({ format: 'uuid' }) }),
  getDisputeEvidencesQuery: t.Object({
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getDisputeEvidencesResponse200: t.Object({
    data: t.Array(DisputeEvidenceSchema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  postEvidenceDocumentParams: t.Object({ dispute_token: t.String({ format: 'uuid' }) }),
  postEvidenceDocumentBody: t.Object({
    filename: t.Optional(t.String({ description: 'Filename of the evidence.' })),
  }),
  getDisputeEvidenceByTokenParams: t.Object({
    evidence_token: t.String({ format: 'uuid' }),
    dispute_token: t.String({ format: 'uuid' }),
  }),
  deleteDisputeEvidenceByTokenParams: t.Object({
    evidence_token: t.String({ format: 'uuid' }),
    dispute_token: t.String({ format: 'uuid' }),
  }),
  getEmbedCardQuery: t.Object({ embed_request: t.String(), hmac: t.String() }),
  getCardEmbedQuery: t.Object({
    session: t.String(),
    type: t.UnionEnum(['PAN', 'CVV', 'EXP_MONTH', 'EXP_YEAR', 'PIN_SETTING'], {
      default: undefined,
    }),
    styles: t.Optional(t.String({ format: 'byte', maxLength: 4096 })),
    configuration: t.Optional(t.String({ format: 'byte', maxLength: 4096 })),
  }),
  getFraudReportParams: t.Object({
    transaction_token: t.String({ format: 'uuid', title: 'Transaction Token' }),
  }),
  createUpdateFraudReportParams: t.Object({
    transaction_token: t.String({ format: 'uuid', title: 'Transaction Token' }),
  }),
  listEnhancedTransactionDataParams: t.Object({
    transaction_token: t.String({ format: 'uuid', title: 'Transaction Token' }),
  }),
  expireAuthorizationParams: t.Object({
    transaction_token: t.String({ format: 'uuid', title: 'Transaction Token' }),
  }),
  routeTransactionParams: t.Object({
    transaction_token: t.String({ format: 'uuid', title: 'Transaction Token' }),
  }),
  routeTransactionBody: t.Object({
    financial_account_token: t.String({
      format: 'uuid',
      example: '00000000-0000-0000-0000-000000000000',
      description: 'The token of the financial account to route the transaction to.',
    }),
  }),
  getEnhancedTransactionDataParams: t.Object({
    event_token: t.String({ format: 'uuid', title: 'Event Token' }),
  }),
  getEventSubscriptionsQuery: t.Object({
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getEventSubscriptionsResponse200: t.Object({
    data: t.Array(EventSubscriptionSchema),
    has_more: t.Boolean(),
  }),
  createEventSubscriptionBody: t.Object({
    description: t.Optional(t.String({ description: 'Event subscription description.' })),
    disabled: t.Optional(
      t.Boolean({
        description: 'Whether the event subscription is active (false) or inactive (true).',
        default: false,
      }),
    ),
    event_types: t.Optional(
      t.Array(EventTypeSchema, {
        description:
          'Indicates types of events that will be sent to this subscription. If left blank, all types will be sent.',
      }),
    ),
    url: t.String({
      format: 'uri',
      description: 'URL to which event webhooks will be sent. URL must be a valid HTTPS address.',
    }),
  }),
  getEventSubscriptionParams: t.Object({ event_subscription_token: t.String() }),
  deleteEventSubscriptionParams: t.Object({ event_subscription_token: t.String() }),
  deleteEventSubscriptionBody: t.Object({}),
  updateEventSubscriptionParams: t.Object({ event_subscription_token: t.String() }),
  updateEventSubscriptionBody: t.Object({
    description: t.Optional(t.String({ description: 'Event subscription description.' })),
    disabled: t.Optional(
      t.Boolean({
        description: 'Whether the event subscription is active (false) or inactive (true).',
        default: false,
      }),
    ),
    event_types: t.Optional(
      t.Array(EventTypeSchema, {
        description:
          'Indicates types of events that will be sent to this subscription. If left blank, all types will be sent.',
      }),
    ),
    url: t.String({
      format: 'uri',
      description: 'URL to which event webhooks will be sent. URL must be a valid HTTPS address.',
    }),
  }),
  getMessageAttemptsForEventSubscriptionParams: t.Object({ event_subscription_token: t.String() }),
  getMessageAttemptsForEventSubscriptionQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['FAILED', 'PENDING', 'SENDING', 'SUCCESS'], { default: undefined }),
    ),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getMessageAttemptsForEventSubscriptionResponse200: t.Object({
    data: t.Array(MessageAttemptSchema),
    has_more: t.Boolean(),
  }),
  recoverEventSubscriptionParams: t.Object({ event_subscription_token: t.String() }),
  recoverEventSubscriptionQuery: t.Object({
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  }),
  recoverEventSubscriptionBody: t.Object({}),
  replayMissingEventSubscriptionParams: t.Object({ event_subscription_token: t.String() }),
  replayMissingEventSubscriptionQuery: t.Object({
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  }),
  getEventSubscriptionSecretParams: t.Object({ event_subscription_token: t.String() }),
  getEventSubscriptionSecretResponse200: t.Object({
    secret: t.Optional(t.String({ description: 'The secret for the event subscription.' })),
  }),
  rotateEventSubscriptionSecretParams: t.Object({ event_subscription_token: t.String() }),
  getEventsQuery: t.Object({
    event_types: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'account_holder_document.updated',
            'account_holder.created',
            'account_holder.updated',
            'account_holder.verification',
            'auth_rules.backtest_report.created',
            'balance.updated',
            'book_transfer_transaction.created',
            'book_transfer_transaction.updated',
            'card_authorization.challenge',
            'card_authorization.challenge_response',
            'card_transaction.enhanced_data.created',
            'card_transaction.enhanced_data.updated',
            'card_transaction.updated',
            'card.converted',
            'card.created',
            'card.pin_updated',
            'card.reissued',
            'card.renewed',
            'card.shipped',
            'card.updated',
            'claim_document.accepted',
            'claim_document.rejected',
            'claim_document.uploaded',
            'claim.created',
            'claim.updated',
            'digital_wallet.tokenization_result',
            'digital_wallet.tokenization_two_factor_authentication_code',
            'digital_wallet.tokenization_two_factor_authentication_code_sent',
            'digital_wallet.tokenization_updated',
            'dispute_evidence.upload_failed',
            'dispute_transaction.created',
            'dispute_transaction.updated',
            'dispute.updated',
            'embed.session_generated',
            'embed.viewed',
            'external_bank_account.created',
            'external_bank_account.updated',
            'external_payment.created',
            'external_payment.updated',
            'financial_account.created',
            'financial_account.updated',
            'funding_event.created',
            'internal_transaction.created',
            'internal_transaction.updated',
            'loan_tape.created',
            'loan_tape.updated',
            'management_operation.created',
            'management_operation.updated',
            'network_total.created',
            'network_total.updated',
            'payment_transaction.created',
            'payment_transaction.updated',
            'settlement_report.updated',
            'statements.created',
            'three_ds_authentication.challenge',
            'three_ds_authentication.created',
            'three_ds_authentication.updated',
            'tokenization.approval_request',
            'tokenization.result',
            'tokenization.two_factor_authentication_code',
            'tokenization.two_factor_authentication_code_sent',
            'tokenization.updated',
          ],
          {
            description:
              "The type of event that occurred. Possible values:\n\n- account_holder_document.updated: Occurs when an account holder's document upload status has been updated.\n- account_holder.created: Occurs when a new account_holder is created.\n- account_holder.updated: Occurs when an account_holder is updated.\n- account_holder.verification: Occurs when an asynchronous account_holder's verification is completed.\n- auth_rules.backtest_report.created: Auth Rules backtest report created.\n- balance.updated: Financial Account Balance Update\n- book_transfer_transaction.created: Occurs when a book transfer transaction is created.\n- book_transfer_transaction.updated: Occurs when a book transfer transaction is updated.\n- card_authorization.challenge: Occurs when an Out of Band challenge is issued during card authorization. The card program should issue its own challenge to the cardholder and then respond via [/v1/card_authorizations/{event_token}/challenge_response](https://docs.lithic.com/reference/respondtoauthorizationchallenge).\n- card_authorization.challenge_response: Occurs when a cardholder responds to a challenge during card authorization.\n- card_transaction.enhanced_data.created: Occurs when L2/L3 enhanced commercial data is processed for a transaction event.\n- card_transaction.enhanced_data.updated: Occurs when L2/L3 enhanced commercial data is reprocessed for a transaction event.\n- card_transaction.updated: Occurs when a card transaction happens.\n- card.converted: Occurs when a card is converted from virtual to physical cards.\n- card.created: Occurs when a new card is created.\n- card.pin_updated: Occurs when a card's PIN is set, changed, unblocked, or blocked due to excessive incorrect PIN attempts.\n- card.reissued: Occurs when a card is reissued.\n- card.renewed: Occurs when a card is renewed.\n- card.shipped: Occurs when a card is shipped.\n- card.updated: Occurs when a card is updated.\n- claim_document.accepted: Occurs when a claim document passes validation and is accepted.\n- claim_document.rejected: Occurs when a claim document fails validation and is rejected.\n- claim_document.uploaded: Occurs when a claim document is uploaded and begins validation.\n- claim.created: Occurs when a dispute intake claim is created.\n- claim.updated: Occurs when a dispute intake claim is updated, such as a status change or a change to its outstanding requirements.\n- digital_wallet.tokenization_result: Occurs when a tokenization request succeeded or failed.\n\nThis event will be deprecated in the future. We recommend using `tokenization.result` instead.\n- digital_wallet.tokenization_two_factor_authentication_code: Occurs when a tokenization request 2FA code is sent to the Lithic customer for self serve delivery.\n\nThis event will be deprecated in the future. We recommend using `tokenization.two_factor_authentication_code` instead.\n- digital_wallet.tokenization_two_factor_authentication_code_sent: Occurs when a tokenization request 2FA code is sent to our downstream messaging providers for delivery.\n\nThis event will be deprecated in the future. We recommend using `tokenization.two_factor_authentication_code_sent` instead.\n- digital_wallet.tokenization_updated: Occurs when a tokenization's status has changed.\n\nThis event will be deprecated in the future. We recommend using `tokenization.updated` instead.\n- dispute_evidence.upload_failed: Occurs when an evidence upload fails for a dispute filed through the Chargebacks API (`/v1/disputes`).\n\nThis event is not emitted for Managed Disputes.\n- dispute_transaction.created: Occurs when a new dispute transaction is created for a Managed Disputes case.\n- dispute_transaction.updated: Occurs when a dispute transaction for a Managed Disputes case is updated.\n- dispute.updated: Occurs when a dispute filed through the Chargebacks API (`/v1/disputes`) is created or updated.\n\nThis event is not emitted for Managed Disputes. Use `dispute_transaction.created` and `dispute_transaction.updated` instead.\n- embed.session_generated: Occurs when a card embed session is successfully generated.\n- embed.viewed: Occurs when a card detail is successfully revealed through an embed.\n- external_bank_account.created: Occurs when an external bank account is created.\n- external_bank_account.updated: Occurs when an external bank account is updated.\n- external_payment.created: Occurs when an external payment is created.\n- external_payment.updated: Occurs when an external payment is updated.\n- financial_account.created: Occurs when a financial account is created.\n- financial_account.updated: Occurs when a financial account is updated.\n- funding_event.created: Occurs when a funding event is created.\n- internal_transaction.created: Occurs when an internal adjustment is created.\n- internal_transaction.updated: Occurs when an internal adjustment is updated.\n- loan_tape.created: Occurs when a loan tape is created.\n- loan_tape.updated: Occurs when a loan tape is updated.\n- management_operation.created: Occurs when an management operation is created.\n- management_operation.updated: Occurs when an management operation is updated.\n- network_total.created: Occurs when a network total is created.\n- network_total.updated: Occurs when a network total is updated.\n- payment_transaction.created: Occurs when a payment transaction is created.\n- payment_transaction.updated: Occurs when a payment transaction is updated.\n- settlement_report.updated: Occurs when a settlement report is created or updated.\n- statements.created: Occurs when a statement has been created.\n- three_ds_authentication.challenge: The `three_ds_authentication.challenge` event. Upon receiving this request, the Card Program should issue its own challenge to the cardholder. After a cardholder challenge is successfully completed, the Card Program needs to respond back to Lithic by call to [/v1/three_ds_decisioning/challenge_response](https://docs.lithic.com/reference/postthreedschallengeresponse). Then the cardholder must navigate back to the merchant checkout flow to complete the transaction. Some merchants will include an `app_requestor_url` for app-based purchases; Lithic recommends triggering a redirect to that URL after the cardholder completes an app-based challenge.\n- three_ds_authentication.created: Occurs when a 3DS authentication is created.\n- three_ds_authentication.updated: Occurs when a 3DS authentication is updated (eg. challenge is completed).\n- tokenization.approval_request: Occurs when a tokenization approval request is made.\n- tokenization.result: Occurs when a tokenization request succeeded or failed.\n- tokenization.two_factor_authentication_code: Occurs when a tokenization request 2FA code is sent to the Lithic customer for self serve delivery.\n- tokenization.two_factor_authentication_code_sent: Occurs when a tokenization request 2FA code is sent to our downstream messaging providers for delivery.\n- tokenization.updated: Occurs when a tokenization's status has changed.\n",
            default: undefined,
          },
        ),
      ),
    ),
    with_content: t.Optional(t.Boolean()),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getEventsResponse200: t.Object({ data: t.Array(EventSchema), has_more: t.Boolean() }),
  getEventParams: t.Object({ event_token: t.String() }),
  getMessageAttemptsForEventParams: t.Object({ event_token: t.String() }),
  getMessageAttemptsForEventQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['FAILED', 'PENDING', 'SENDING', 'SUCCESS'], { default: undefined }),
    ),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getMessageAttemptsForEventResponse200: t.Object({
    data: t.Array(MessageAttemptSchema),
    has_more: t.Boolean(),
  }),
  resendEventParams: t.Object({ event_subscription_token: t.String(), event_token: t.String() }),
  resendEventBody: t.Object({}),
  getBlockchainRecipientParams: t.Object({
    blockchain_recipient_token: t.String({ format: 'uuid', title: 'Blockchain Recipient Token' }),
  }),
  searchExternalBankAccountsQuery: t.Object({
    account_token: t.Optional(t.String({ format: 'uuid', title: 'Account Token' })),
    account_types: t.Optional(
      t.Array(
        t.UnionEnum(['CHECKING', 'SAVINGS'], {
          title: 'Searchable Account Type',
          default: undefined,
        }),
        { title: 'Account Types' },
      ),
    ),
    countries: t.Optional(t.Array(t.String(), { title: 'Countries' })),
    owner_types: t.Optional(
      t.Array(
        t.UnionEnum(['INDIVIDUAL', 'BUSINESS'], { title: 'Owner Type', default: undefined }),
        { title: 'Owner Types' },
      ),
    ),
    states: t.Optional(
      t.Array(
        t.UnionEnum(['ENABLED', 'CLOSED', 'PAUSED'], {
          title: 'Account State',
          default: undefined,
        }),
        { title: 'Account States' },
      ),
    ),
    verification_states: t.Optional(
      t.Array(
        t.UnionEnum(['PENDING', 'ENABLED', 'FAILED_VERIFICATION', 'INSUFFICIENT_FUNDS'], {
          title: 'Verification State',
          default: undefined,
        }),
        { title: 'Verification States' },
      ),
    ),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  createExternalBankAccountBody: t.Union([
    BankVerifiedCreateBankAccountApiRequestSchema,
    ExternallyVerifiedCreateBankAccountApiRequestSchema,
    UnverifiedCreateBankAccountApiRequestSchema,
  ]),
  getExternalBankAccountByTokenParams: t.Object({
    external_bank_account_token: t.String({ format: 'uuid', title: 'External Bank Account Token' }),
  }),
  patchExternalBankAccountByTokenParams: t.Object({
    external_bank_account_token: t.String({ format: 'uuid', title: 'External Bank Account Token' }),
  }),
  verifyExternalBankAccountByMicroDepositsParams: t.Object({
    external_bank_account_token: t.String({ format: 'uuid', title: 'External Bank Account Token' }),
  }),
  pauseExternalBankAccountParams: t.Object({
    external_bank_account_token: t.String({ format: 'uuid', title: 'External Bank Account Token' }),
  }),
  retryMicroDepositParams: t.Object({
    external_bank_account_token: t.String({ format: 'uuid', title: 'External Bank Account Token' }),
  }),
  retryPrenoteParams: t.Object({
    external_bank_account_token: t.String({ format: 'uuid', title: 'External Bank Account Token' }),
  }),
  setVerificationMethodParams: t.Object({
    external_bank_account_token: t.String({ format: 'uuid', title: 'External Bank Account Token' }),
  }),
  unpauseExternalBankAccountParams: t.Object({
    external_bank_account_token: t.String({ format: 'uuid', title: 'External Bank Account Token' }),
  }),
  getExtendedCreditParams: t.Object({ credit_product_token: t.String() }),
  getPrimeRatesParams: t.Object({
    credit_product_token: t.String({
      title: 'Credit Product Token',
      description: 'Globally unique identifier for credit products.',
    }),
  }),
  getPrimeRatesQuery: t.Object({
    starting_after: t.Optional(t.Date()),
    ending_before: t.Optional(t.Date()),
  }),
  createPrimeRatesParams: t.Object({
    credit_product_token: t.String({
      title: 'Credit Product Token',
      description: 'Globally unique identifier for credit products.',
    }),
  }),
  getFinancialAccountsQuery: t.Object({
    account_token: t.Optional(t.String({ format: 'uuid' })),
    business_account_token: t.Optional(t.String({ format: 'uuid' })),
    type: t.Optional(
      t.UnionEnum(['ISSUING', 'OPERATING', 'RESERVE', 'SECURITY', 'EARLY_DIRECT_DEPOSIT_FLOAT'], {
        default: undefined,
      }),
    ),
  }),
  createFinancialAccountHeaders: t.Object({
    'idempotency-key': t.Optional(t.String({ maxLength: 255 })),
  }),
  getFinancialAccountByTokenParams: t.Object({
    financial_account_token: t.String({ format: 'uuid' }),
  }),
  updateFinancialAccountByTokenParams: t.Object({
    financial_account_token: t.String({ format: 'uuid' }),
  }),
  getBalanceParams: t.Object({ financial_account_token: t.String({ format: 'uuid' }) }),
  getBalanceQuery: t.Object({
    balance_date: t.Optional(t.Date()),
    last_transaction_event_token: t.Optional(t.String({ format: 'uuid' })),
  }),
  getBalanceResponse200: t.Object({
    data: t.Array(FinancialAccountBalanceSchema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  getOpenToBuyParams: t.Object({ financial_account_token: t.String({ format: 'uuid' }) }),
  getAccountCreditConfigurationParams: t.Object({
    financial_account_token: t.String({ format: 'uuid' }),
  }),
  patchAccountCreditConfigurationParams: t.Object({
    financial_account_token: t.String({ format: 'uuid' }),
  }),
  getFinancialTransactionsParams: t.Object({
    financial_account_token: t.String({ format: 'uuid' }),
  }),
  getFinancialTransactionsQuery: t.Object({
    category: t.Optional(
      t.UnionEnum(['ACH', 'CARD', 'INTERNAL', 'TRANSFER'], { default: undefined }),
    ),
    result: t.Optional(t.UnionEnum(['APPROVED', 'DECLINED'], { default: undefined })),
    status: t.Optional(
      t.UnionEnum(['DECLINED', 'EXPIRED', 'PENDING', 'RETURNED', 'SETTLED', 'VOIDED'], {
        default: undefined,
      }),
    ),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getFinancialTransactionsResponse200: t.Object({
    data: t.Array(FinancialAccountTransactionSchema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  getFinancialTransactionByTokenParams: t.Object({
    financial_account_token: t.String({ format: 'uuid' }),
    financial_transaction_token: t.String({ format: 'uuid' }),
  }),
  registerAccountNumberParams: t.Object({ financial_account_token: t.String({ format: 'uuid' }) }),
  getFinancialAccountHoldsParams: t.Object({
    financial_account_token: t.String({ format: 'uuid' }),
  }),
  getFinancialAccountHoldsQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['PENDING', 'SETTLED', 'EXPIRED', 'VOIDED'], {
        title: 'Hold Status',
        description: 'Status of a hold transaction',
        default: undefined,
      }),
    ),
    begin: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    end: t.Optional(t.Date()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  createHoldParams: t.Object({ financial_account_token: t.String({ format: 'uuid' }) }),
  getHoldParams: t.Object({ hold_token: t.String({ format: 'uuid' }) }),
  voidHoldParams: t.Object({ hold_token: t.String({ format: 'uuid' }) }),
  getStatementsParams: t.Object({
    financial_account_token: t.String({
      format: 'uuid',
      title: 'Financial Account Token',
      description: 'Globally unique identifier for financial account.',
    }),
  }),
  getStatementsQuery: t.Object({
    begin: t.Optional(
      t.Date({
        title: 'Begin',
        description:
          'Date string in RFC 3339 format. Only entries created on or after the specified date will be included.',
      }),
    ),
    end: t.Optional(
      t.Date({
        title: 'End',
        description:
          'Date string in RFC 3339 format. Only entries created before the specified date will be included.',
      }),
    ),
    ending_before: t.Optional(
      t.String({
        title: 'Ending Before',
        description:
          "A cursor representing an item's token before which a page of results should end. Used to retrieve the previous page of results before this item.",
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Page size (for pagination).',
        default: 50,
      }),
    ),
    starting_after: t.Optional(
      t.String({
        title: 'Starting After',
        description:
          "A cursor representing an item's token after which a page of results should begin. Used to retrieve the next page of results after this item.",
      }),
    ),
    include_initial_statements: t.Optional(
      t.Boolean({
        title: 'Include Initial Statements',
        description: 'Whether to include the initial statement. It is not included by default.',
        default: false,
      }),
    ),
  }),
  getStatementParams: t.Object({
    financial_account_token: t.String({
      format: 'uuid',
      title: 'Financial Account Token',
      description: 'Globally unique identifier for financial account.',
    }),
    statement_token: t.String({
      title: 'Statement Token',
      description: 'Globally unique identifier for statements.',
    }),
  }),
  getStatementLineItemsParams: t.Object({
    financial_account_token: t.String({
      format: 'uuid',
      title: 'Financial Account Token',
      description: 'Globally unique identifier for financial account.',
    }),
    statement_token: t.String({
      title: 'Statement Token',
      description: 'Globally unique identifier for statements.',
    }),
  }),
  getStatementLineItemsQuery: t.Object({
    ending_before: t.Optional(
      t.String({
        title: 'Ending Before',
        description:
          "A cursor representing an item's token before which a page of results should end. Used to retrieve the previous page of results before this item.",
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Page size (for pagination).',
        default: 50,
      }),
    ),
    starting_after: t.Optional(
      t.String({
        title: 'Starting After',
        description:
          "A cursor representing an item's token after which a page of results should begin. Used to retrieve the next page of results after this item.",
      }),
    ),
  }),
  getLoanTapesParams: t.Object({
    financial_account_token: t.String({
      format: 'uuid',
      title: 'Financial Account Token',
      description: 'Globally unique identifier for financial account.',
    }),
  }),
  getLoanTapesQuery: t.Object({
    begin: t.Optional(
      t.Date({
        title: 'Begin',
        description:
          'Date string in RFC 3339 format. Only entries created on or after the specified date will be included.',
      }),
    ),
    end: t.Optional(
      t.Date({
        title: 'End',
        description:
          'Date string in RFC 3339 format. Only entries created before the specified date will be included.',
      }),
    ),
    ending_before: t.Optional(
      t.String({
        title: 'Ending Before',
        description:
          "A cursor representing an item's token before which a page of results should end. Used to retrieve the previous page of results before this item.",
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Page size (for pagination).',
        default: 50,
      }),
    ),
    starting_after: t.Optional(
      t.String({
        title: 'Starting After',
        description:
          "A cursor representing an item's token after which a page of results should begin. Used to retrieve the next page of results after this item.",
      }),
    ),
  }),
  getLoanTapeParams: t.Object({
    financial_account_token: t.String({
      format: 'uuid',
      title: 'Financial Account Token',
      description: 'Globally unique identifier for financial account.',
    }),
    loan_tape_token: t.String({
      title: 'Loan Tape Token',
      description: 'Globally unique identifier for loan tape.',
    }),
  }),
  getLoanTapeConfigurationParams: t.Object({
    financial_account_token: t.String({
      format: 'uuid',
      title: 'Financial Account Token',
      description: 'Globally unique identifier for financial account.',
    }),
  }),
  getInstallmentPlansParams: t.Object({
    financial_account_token: t.String({
      format: 'uuid',
      title: 'Financial Account Token',
      description: 'Globally unique identifier for financial account.',
    }),
  }),
  getInstallmentPlansQuery: t.Object({
    ending_before: t.Optional(
      t.String({
        title: 'Ending Before',
        description:
          "A cursor representing an item's token before which a page of results should end. Used to retrieve the previous page of results before this item.",
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Page size (for pagination).',
        default: 50,
      }),
    ),
    state: t.Optional(
      t.Union(
        [
          t.UnionEnum(['PENDING', 'ACTIVE', 'REBUILD_IN_PROGRESS', 'FULLY_PAID', 'CANCELLED'], {
            title: 'Installment Plan State',
            description:
              'State of the installment plan. A plan is REBUILD_IN_PROGRESS while its loan tapes are being rebuilt, during which its payment totals are being recomputed and should not be treated as final',
            default: undefined,
          }),
          t.Null(),
        ],
        { title: 'State', description: 'Only installment plans in this state will be included.' },
      ),
    ),
    starting_after: t.Optional(
      t.String({
        title: 'Starting After',
        description:
          "A cursor representing an item's token after which a page of results should begin. Used to retrieve the next page of results after this item.",
      }),
    ),
  }),
  getInstallmentPlanParams: t.Object({
    financial_account_token: t.String({
      format: 'uuid',
      title: 'Financial Account Token',
      description: 'Globally unique identifier for financial account.',
    }),
    installment_plan_token: t.String({
      title: 'Installment Plan Token',
      description: 'Globally unique identifier for installment plan.',
    }),
  }),
  getInstallmentPlanStatementsParams: t.Object({
    financial_account_token: t.String({
      format: 'uuid',
      title: 'Financial Account Token',
      description: 'Globally unique identifier for financial account.',
    }),
    installment_plan_token: t.String({
      title: 'Installment Plan Token',
      description: 'Globally unique identifier for installment plan.',
    }),
  }),
  getInstallmentPlanStatementsQuery: t.Object({
    begin: t.Optional(
      t.Date({
        title: 'Begin',
        description:
          'Date string in RFC 3339 format. Only entries created on or after the specified date will be included.',
      }),
    ),
    end: t.Optional(
      t.Date({
        title: 'End',
        description:
          'Date string in RFC 3339 format. Only entries created before the specified date will be included.',
      }),
    ),
    ending_before: t.Optional(
      t.String({
        title: 'Ending Before',
        description:
          "A cursor representing an item's token before which a page of results should end. Used to retrieve the previous page of results before this item.",
      }),
    ),
    page_size: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 100,
        title: 'Page Size',
        description: 'Page size (for pagination).',
        default: 50,
      }),
    ),
    state: t.Optional(
      t.Union(
        [
          t.UnionEnum(['PENDING', 'ACTIVE', 'REBUILD_IN_PROGRESS', 'FULLY_PAID', 'CANCELLED'], {
            title: 'Installment Plan State',
            description:
              'State of the installment plan. A plan is REBUILD_IN_PROGRESS while its loan tapes are being rebuilt, during which its payment totals are being recomputed and should not be treated as final',
            default: undefined,
          }),
          t.Null(),
        ],
        {
          title: 'State',
          description: 'Only snapshots in which the plan was in this state will be included.',
        },
      ),
    ),
    starting_after: t.Optional(
      t.String({
        title: 'Starting After',
        description:
          "A cursor representing an item's token after which a page of results should begin. Used to retrieve the next page of results after this item.",
      }),
    ),
  }),
  getInstallmentPlanStatementParams: t.Object({
    financial_account_token: t.String({
      format: 'uuid',
      title: 'Financial Account Token',
      description: 'Globally unique identifier for financial account.',
    }),
    installment_plan_token: t.String({
      title: 'Installment Plan Token',
      description: 'Globally unique identifier for installment plan.',
    }),
    statement_token: t.String({
      title: 'Statement Token',
      description: 'Globally unique identifier for statement.',
    }),
  }),
  listInterestTierSchedulesParams: t.Object({
    financial_account_token: t.String({ format: 'uuid' }),
  }),
  listInterestTierSchedulesQuery: t.Object({
    after_date: t.Optional(t.Date()),
    before_date: t.Optional(t.Date()),
    for_date: t.Optional(t.Date()),
  }),
  createInterestTierScheduleParams: t.Object({
    financial_account_token: t.String({ format: 'uuid' }),
  }),
  getInterestTierScheduleParams: t.Object({
    effective_date: t.Date(),
    financial_account_token: t.String({ format: 'uuid' }),
  }),
  updateInterestTierScheduleParams: t.Object({
    effective_date: t.Date(),
    financial_account_token: t.String({ format: 'uuid' }),
  }),
  deleteInterestTierScheduleParams: t.Object({
    effective_date: t.Date(),
    financial_account_token: t.String({ format: 'uuid' }),
  }),
  updateFinancialAccountStatusParams: t.Object({
    financial_account_token: t.String({ format: 'uuid' }),
  }),
  listAccountActivityQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['DECLINED', 'EXPIRED', 'PENDING', 'RETURNED', 'REVERSED', 'SETTLED', 'VOIDED'], {
        default: undefined,
      }),
    ),
    result: t.Optional(t.UnionEnum(['APPROVED', 'DECLINED'], { default: undefined })),
    financial_account_token: t.Optional(t.String({ format: 'uuid' })),
    business_account_token: t.Optional(t.String({ format: 'uuid' })),
    account_token: t.Optional(t.String({ format: 'uuid' })),
    category: t.Optional(
      t.UnionEnum(
        [
          'ACH',
          'WIRE',
          'STABLECOIN',
          'INTRA_BANK',
          'BALANCE_OR_FUNDING',
          'FEE',
          'REWARD',
          'ADJUSTMENT',
          'DERECOGNITION',
          'DISPUTE',
          'CARD',
          'EXTERNAL_ACH',
          'EXTERNAL_CHECK',
          'EXTERNAL_FEDNOW',
          'EXTERNAL_RTP',
          'EXTERNAL_STABLECOIN',
          'EXTERNAL_TRANSFER',
          'EXTERNAL_WIRE',
          'MANAGEMENT_ADJUSTMENT',
          'MANAGEMENT_DISPUTE',
          'MANAGEMENT_FEE',
          'MANAGEMENT_REWARD',
          'MANAGEMENT_DISBURSEMENT',
          'HOLD',
          'PROGRAM_FUNDING',
          'PROGRAM_TRANSFER',
        ],
        {
          title: 'Transaction Category',
          description:
            'Note: Inbound wire transfers are coming soon (availability varies by partner bank). The WIRE category is a preview. To learn more, contact your customer success manager.',
          default: undefined,
        },
      ),
    ),
    begin: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    end: t.Optional(t.Date()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getAccountActivityParams: t.Object({ transaction_token: t.String({ format: 'uuid' }) }),
  searchPaymentsQuery: t.Object({
    financial_account_token: t.Optional(
      t.String({ format: 'uuid', title: 'Financial Account Token' }),
    ),
    business_account_token: t.Optional(
      t.String({ format: 'uuid', title: 'Business Account Token' }),
    ),
    account_token: t.Optional(t.String({ format: 'uuid', title: 'Account Token' })),
    result: t.Optional(
      t.UnionEnum(['APPROVED', 'DECLINED'], { title: 'Result', default: undefined }),
    ),
    status: t.Optional(
      t.UnionEnum(['DECLINED', 'PENDING', 'RETURNED', 'REVERSED', 'SETTLED'], {
        title: 'Status',
        default: undefined,
      }),
    ),
    category: t.Optional(
      t.UnionEnum(['ACH', 'STABLECOIN'], { title: 'Category', default: undefined }),
    ),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  searchPaymentsResponse200: t.Object({
    data: t.Array(PaymentTransactionSchema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  getPaymentByTokenParams: t.Object({
    payment_token: t.String({ format: 'uuid', title: 'Payment Token' }),
  }),
  retryPaymentParams: t.Object({
    payment_token: t.String({ format: 'uuid', title: 'Payment Token' }),
  }),
  returnPaymentParams: t.Object({
    payment_token: t.String({ format: 'uuid', title: 'Payment Token' }),
  }),
  returnPaymentResponse400: t.Object({
    message: t.Optional(
      t.String({
        description:
          '| Message | Description |\n|---|---|\n| Invalid account | The financial account token provided does not exist or is invalid |\n| Invalid return reason code: {code} | The return reason code provided is not a valid NACHA return code |\n| Return code RXX cannot be used for X accounts (SEC code: XYZ) | The return code is not valid for the account type (consumer vs non-consumer) |\n| Return window expired. RXX must be initiated within {time_window}. Transaction posted {days} days ago. | The return is being initiated outside the allowed time window for the return code |\n| date_of_death is required for return reason code RXX | The return code (R14 or R15) requires a date_of_death parameter |\n| date_of_death must be in YYYY-MM-DD format, got: {date} | The date_of_death parameter is not in the correct format |\n',
      }),
    ),
  }),
  returnPaymentResponse404: t.Object({
    message: t.Optional(
      t.String({
        description:
          '| Message | Description |\n|---|---|\n| Transaction not found for this instance | The payment token does not correspond to a transaction for this account |\n',
      }),
    ),
  }),
  returnPaymentResponse412: t.Object({
    message: t.Optional(
      t.String({
        description:
          '| Message | Description |\n|---|---|\n| Could only return ACH receipt | The transaction is not an ACH receipt (credit or debit) |\n| Cannot return an ACH receipt that has already been returned | A return has already been initiated for this payment |\n| Cannot return an ACH receipt that has not yet settled | The payment must be settled before it can be returned |\n',
      }),
    ),
  }),
  getSettlementDetailsParams: t.Object({ report_date: t.Date() }),
  getSettlementDetailsQuery: t.Object({
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 500, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getSettlementDetailsResponse200: t.Object({
    data: t.Array(SettlementDetailSchema),
    has_more: t.Boolean({ description: 'More data exists.' }),
  }),
  getSummaryParams: t.Object({ report_date: t.Date() }),
  listNetworkTotalsQuery: t.Object({
    report_date: t.Optional(t.Date()),
    report_date_begin: t.Optional(t.Date()),
    report_date_end: t.Optional(t.Date()),
    network: t.Optional(
      t.UnionEnum(['ALLPOINT', 'AMEX', 'VISA', 'MASTERCARD', 'MAESTRO', 'INTERLINK'], {
        default: undefined,
      }),
    ),
    institution_id: t.Optional(t.String()),
    settlement_institution_id: t.Optional(t.String()),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String({ format: 'uuid' })),
    ending_before: t.Optional(t.String({ format: 'uuid' })),
  }),
  getNetworkTotalParams: t.Object({ token: t.String({ format: 'uuid' }) }),
  getResponderEndpointsQuery: t.Object({
    type: t.UnionEnum(['AUTH_STREAM_ACCESS', 'THREE_DS_DECISIONING', 'TOKENIZATION_DECISIONING'], {
      default: undefined,
    }),
  }),
  getResponderEndpointsResponse200: t.Object({
    enrolled: t.Optional(
      t.Boolean({ description: 'True if the instance has an endpoint enrolled.' }),
    ),
    url: t.Optional(
      t.Union([
        t.String({
          format: 'uri',
          description: 'The URL of the currently enrolled endpoint or null.',
        }),
        t.Null(),
      ]),
    ),
  }),
  postResponderEndpointsBody: t.Object({
    type: t.Optional(
      t.UnionEnum(['AUTH_STREAM_ACCESS', 'THREE_DS_DECISIONING', 'TOKENIZATION_DECISIONING'], {
        description: 'The type of the endpoint.',
        default: undefined,
      }),
    ),
    url: t.Optional(
      t.String({
        format: 'uri',
        description: 'The URL for the responder endpoint (must be http(s)).',
      }),
    ),
  }),
  postResponderEndpointsResponse200: t.Object({
    enrolled: t.Optional(
      t.Boolean({ description: 'True if the endpoint was enrolled successfully.' }),
    ),
  }),
  deleteResponderEndpointQuery: t.Object({
    type: t.UnionEnum(['AUTH_STREAM_ACCESS', 'THREE_DS_DECISIONING', 'TOKENIZATION_DECISIONING'], {
      default: undefined,
    }),
  }),
  getIpRangesResponse200: t.Object({
    responders: t.Array(t.String(), {
      example: ['3.130.20.154/32', '18.227.57.16/32'],
      description: 'IP ranges that responder requests are sent from, in CIDR notation',
    }),
    updated: t.Date({ description: 'Date and time the IP ranges were last changed' }),
  }),
  postSimulateAuthorizationAdviceBody: t.Object({
    amount: t.Integer({
      minimum: 0,
      maximum: 2000000000,
      description:
        "Amount (in cents) to authorize. This amount will override the transaction's amount that was originally set by /v1/simulate/authorize.",
    }),
    token: t.String({
      format: 'uuid',
      description: 'The transaction token returned from the /v1/simulate/authorize. response.',
    }),
  }),
  postSimulateAuthorizationAdviceResponse201: t.Object({
    debugging_request_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Debugging request ID to share with Lithic Support team.',
      }),
    ),
    token: t.Optional(
      t.String({ format: 'uuid', description: 'A unique token to reference this transaction.' }),
    ),
  }),
  postSimulateAuthorizationAdviceResponse422: t.Intersect([
    ErrorSchema,
    t.Object({
      token: t.Optional(
        t.String({
          format: 'uuid',
          example: 'b68ba424-ab69-4cbc-a946-30d90181b621',
          description: 'A unique token to reference this transaction.',
        }),
      ),
    }),
  ]),
  postSimulateAuthorizeBody: t.Object({
    amount: t.Integer({
      minimum: 0,
      maximum: 2000000000,
      description:
        'Amount (in cents) to authorize. For credit authorizations and financial credit authorizations, any value entered will be converted into a negative amount in the simulated transaction. For example, entering 100 in this field will result in a -100 amount in the transaction. For balance inquiries, this field must be set to 0.',
    }),
    billing_currency: t.Optional(
      t.String({
        example: 'CAD',
        description:
          '3-character alphabetic ISO 4217 currency code for the cardholder billing amount. Permitted values are USD, GBP, EUR and CAD, and any other ISO 4217 code returns a 422. Defaults to USD',
      }),
    ),
    descriptor: t.String({
      minLength: 1,
      maxLength: 25,
      example: 'COFFEE SHOP',
      description: 'Merchant descriptor.',
    }),
    mcc: t.Optional(
      t.String({
        example: '5812',
        description:
          'Merchant category code for the transaction to be simulated. A four-digit number listed in ISO 18245.\nSupported merchant category codes can be found [here](https://docs.lithic.com/docs/transactions#merchant-category-codes-mccs).\n',
      }),
    ),
    merchant_acceptor_id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 15,
        example: 'OODKZAPJVN4YS7O',
        description: 'Unique identifier to identify the payment card acceptor.',
      }),
    ),
    merchant_acceptor_city: t.Optional(
      t.String({ maxLength: 13, example: 'LOS ANGELES', description: 'Merchant acceptor city' }),
    ),
    merchant_acceptor_state: t.Optional(
      t.String({
        maxLength: 3,
        example: 'CA',
        description: 'Merchant acceptor state/province (ISO 3166-2 subdivision code)',
      }),
    ),
    merchant_acceptor_country: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        example: 'USA',
        description: 'Merchant acceptor country code (ISO 3166-1 alpha-3)',
      }),
    ),
    merchant_amount: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Amount of the transaction to be simulated in currency specified in merchant_currency, including any acquirer fees.',
      }),
    ),
    merchant_currency: t.Optional(
      t.String({
        example: 'GBP',
        description:
          '3-character alphabetic ISO 4217 currency code for the merchant amount. Only used when merchant_amount is set, and defaults to GBP in that case. Without merchant_amount, the merchant amount uses the billing currency. Permitted values are USD, GBP, EUR and CAD, and any other ISO 4217 code returns a 422',
      }),
    ),
    pan: t.String({
      minLength: 16,
      maxLength: 16,
      example: '4111111289144142',
      description: 'Sixteen digit card number.',
    }),
    partial_approval_capable: t.Optional(
      t.Boolean({
        description:
          'Set to true if the terminal is capable of partial approval otherwise false.\nPartial approval is when part of a transaction is approved and another\npayment must be used for the remainder.\n',
      }),
    ),
    pin: t.Optional(
      t.String({
        minLength: 4,
        maxLength: 12,
        example: '1234',
        description: 'Simulate entering a PIN. If omitted, PIN check will not be performed.',
      }),
    ),
    settlement_currency: t.Optional(
      t.String({
        example: 'CAD',
        description:
          '3-character alphabetic ISO 4217 currency code for the settlement amount. Permitted values are USD, GBP, EUR and CAD, and any other ISO 4217 code returns a 422. Defaults to the value of billing_currency. Only single message (financial) authorizations carry a settlement amount, and the value is ignored for dual message authorizations',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'AUTHORIZATION',
          'BALANCE_INQUIRY',
          'CREDIT_AUTHORIZATION',
          'FINANCIAL_AUTHORIZATION',
          'FINANCIAL_CREDIT_AUTHORIZATION',
        ],
        {
          example: 'AUTHORIZATION',
          description:
            "Type of event to simulate.\n* `AUTHORIZATION` is a dual message purchase authorization, meaning a subsequent clearing step is required to settle the transaction.\n* `BALANCE_INQUIRY` is a $0 authorization requesting the balance held on the card, and is most often observed when a cardholder requests to view a card's balance at an ATM.\n* `CREDIT_AUTHORIZATION` is a dual message request from a merchant to authorize a refund, meaning a subsequent clearing step is required to settle the transaction.\n* `FINANCIAL_AUTHORIZATION` is a single message request from a merchant to debit funds immediately (such as an ATM withdrawal), and no subsequent clearing is required to settle the transaction.\n* `FINANCIAL_CREDIT_AUTHORIZATION` is a single message request from a merchant to credit funds immediately, and no subsequent clearing is required to settle the transaction.\n",
          default: 'AUTHORIZATION',
        },
      ),
    ),
  }),
  postSimulateAuthorizeResponse201: t.Object({
    debugging_request_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Debugging request ID to share with Lithic Support team.',
      }),
    ),
    token: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'A unique token to reference this transaction with later calls to void or clear the authorization.',
      }),
    ),
  }),
  postSimulateAuthorizeResponse422: t.Intersect([
    ErrorSchema,
    t.Object({
      token: t.Optional(
        t.String({
          format: 'uuid',
          example: 'b68ba424-ab69-4cbc-a946-30d90181b621',
          description: 'A unique token to reference this transaction.',
        }),
      ),
    }),
  ]),
  postSimulateClearingBody: t.Object({
    amount: t.Optional(
      t.Integer({
        maximum: 2000000000,
        description:
          "Amount (in cents) to clear. Typically this will match the amount in the original authorization, but can be higher or lower. The sign of this amount will automatically match the sign of the original authorization's amount. For example, entering 100 in this field will result in a -100 amount in the transaction, if the original authorization is a credit authorization.\n\nIf `amount` is not set, the full amount of the transaction will be cleared. This endpoint may be called multiple times against the same authorization to simulate a multiple-completion scenario, with each call creating a separate clearing event.\n",
      }),
    ),
    token: t.String({
      format: 'uuid',
      description: 'The transaction token returned from the /v1/simulate/authorize response.',
    }),
  }),
  postSimulateClearingResponse201: t.Object({
    debugging_request_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Debugging request ID to share with Lithic Support team.',
      }),
    ),
  }),
  postSimulateCreditAuthorizationAdviceBody: t.Object({
    amount: t.Integer({
      minimum: 0,
      maximum: 2000000000,
      description:
        'Amount (in cents). Any value entered will be converted into a negative amount in the simulated transaction. For example, entering 100 in this field will appear as a -100 amount in the transaction.',
    }),
    billing_currency: t.Optional(
      t.String({
        example: 'CAD',
        description:
          '3-character alphabetic ISO 4217 currency code for the cardholder billing amount. Permitted values are USD, GBP, EUR and CAD, and any other ISO 4217 code returns a 422. Defaults to USD',
      }),
    ),
    descriptor: t.String({
      minLength: 1,
      maxLength: 25,
      example: 'COFFEE SHOP',
      description: 'Merchant descriptor.',
    }),
    mcc: t.Optional(
      t.String({
        example: '5812',
        description:
          'Merchant category code for the transaction to be simulated. A four-digit number listed in ISO 18245.\nSupported merchant category codes can be found [here](https://docs.lithic.com/docs/transactions#merchant-category-codes-mccs).\n',
      }),
    ),
    merchant_acceptor_id: t.Optional(
      t.String({
        minLength: 1,
        maxLength: 15,
        example: 'XRKGDPOWEWQRRWU',
        description: 'Unique identifier to identify the payment card acceptor.',
      }),
    ),
    merchant_acceptor_city: t.Optional(
      t.String({ maxLength: 13, example: 'SEATTLE', description: 'Merchant acceptor city' }),
    ),
    merchant_acceptor_state: t.Optional(
      t.String({
        maxLength: 3,
        example: 'WA',
        description: 'Merchant acceptor state/province (ISO 3166-2 subdivision code)',
      }),
    ),
    merchant_acceptor_country: t.Optional(
      t.String({
        minLength: 3,
        maxLength: 3,
        example: 'USA',
        description: 'Merchant acceptor country code (ISO 3166-1 alpha-3)',
      }),
    ),
    pan: t.String({
      minLength: 16,
      maxLength: 16,
      example: '4111111289144142',
      description: 'Sixteen digit card number.',
    }),
  }),
  postSimulateCreditAuthorizationAdviceResponse201: t.Object({
    debugging_request_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Debugging request ID to share with Lithic Support team.',
      }),
    ),
    token: t.Optional(
      t.String({ format: 'uuid', description: 'A unique token to reference this transaction.' }),
    ),
  }),
  postSimulateCreditAuthorizationAdviceResponse422: t.Intersect([
    ErrorSchema,
    t.Object({
      token: t.Optional(
        t.String({
          format: 'uuid',
          example: 'b68ba424-ab69-4cbc-a946-30d90181b621',
          description: 'A unique token to reference this transaction.',
        }),
      ),
    }),
  ]),
  sendEventSubscriptionExampleParams: t.Object({ event_subscription_token: t.String() }),
  sendEventSubscriptionExampleBody: t.Object({ event_type: t.Optional(EventTypeSchema) }),
  simulatePaymentActionParams: t.Object({
    payment_token: t.String({ format: 'uuid', title: 'Payment Token' }),
  }),
  postSimulateReturnBody: t.Object({
    amount: t.Integer({
      minimum: 0,
      maximum: 2000000000,
      description: 'Amount (in cents) to authorize.',
    }),
    billing_currency: t.Optional(
      t.String({
        example: 'CAD',
        description:
          '3-character alphabetic ISO 4217 currency code for the cardholder billing amount. Permitted values are USD, GBP, EUR and CAD, and any other ISO 4217 code returns a 422. Defaults to USD',
      }),
    ),
    descriptor: t.String({
      minLength: 1,
      maxLength: 25,
      example: 'COFFEE SHOP',
      description: 'Merchant descriptor.',
    }),
    pan: t.String({
      minLength: 16,
      maxLength: 16,
      example: '4111111289144142',
      description: 'Sixteen digit card number.',
    }),
    settlement_currency: t.Optional(
      t.String({
        example: 'CAD',
        description:
          '3-character alphabetic ISO 4217 currency code for the settlement amount. Permitted values are USD, GBP, EUR and CAD, and any other ISO 4217 code returns a 422. Defaults to the value of billing_currency',
      }),
    ),
  }),
  postSimulateReturnResponse201: t.Object({
    debugging_request_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Debugging request ID to share with Lithic Support team.',
      }),
    ),
    token: t.Optional(
      t.String({ format: 'uuid', description: 'A unique token to reference this transaction.' }),
    ),
  }),
  postSimulateReturnResponse422: t.Intersect([
    ErrorSchema,
    t.Object({
      token: t.Optional(
        t.String({
          format: 'uuid',
          example: 'b68ba424-ab69-4cbc-a946-30d90181b621',
          description: 'A unique token to reference this transaction.',
        }),
      ),
    }),
  ]),
  postSimulateReturnReversalBody: t.Object({
    token: t.String({
      format: 'uuid',
      description: 'The transaction token returned from the /v1/simulate/authorize response.',
    }),
  }),
  postSimulateReturnReversalResponse201: t.Object({
    debugging_request_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Debugging request ID to share with Lithic Support team.',
      }),
    ),
  }),
  postSimulateTokenizationsBody: t.Object({
    account_score: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The account score (1-5) that represents how the Digital Wallet's view on how reputable an end user's account is.",
        default: 5,
      }),
    ),
    cvv: t.String({
      minLength: 3,
      maxLength: 4,
      example: '776',
      description: 'The three or four digit CVV for the card. AMEX cards use four digit CVVs.',
    }),
    device_score: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          "The device score (1-5) that represents how the Digital Wallet's view on how reputable an end user's device is.",
        default: 5,
      }),
    ),
    entity: t.Optional(
      t.String({
        description:
          'Optional field to specify the token requestor name for a merchant token simulation. Ignored when tokenization_source is not MERCHANT.',
      }),
    ),
    expiration_date: t.String({
      minLength: 5,
      maxLength: 5,
      description: "The expiration date of the card in 'MM/YY' format.",
    }),
    pan: t.String({
      minLength: 16,
      maxLength: 16,
      example: '4111111289144142',
      description: 'The sixteen digit card number.',
    }),
    tokenization_source: t.UnionEnum(['APPLE_PAY', 'GOOGLE', 'SAMSUNG_PAY', 'MERCHANT'], {
      description: 'The source of the tokenization request.',
      default: undefined,
    }),
    wallet_recommended_decision: t.Optional(
      t.UnionEnum(['APPROVED', 'DECLINED', 'REQUIRE_ADDITIONAL_AUTHENTICATION'], {
        description: "The decision that the Digital Wallet's recommend",
        default: 'APPROVED',
      }),
    ),
  }),
  postSimulateVoidBody: t.Object({
    amount: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 2000000000,
        description:
          'Amount (in cents) to void. Typically this will match the amount in the original authorization, but can be less. Applies to authorization reversals only. An authorization expiry will always apply to the full pending amount.',
      }),
    ),
    token: t.String({
      format: 'uuid',
      description: 'The transaction token returned from the /v1/simulate/authorize response.',
    }),
    type: t.Optional(
      t.UnionEnum(['AUTHORIZATION_EXPIRY', 'AUTHORIZATION_REVERSAL'], {
        example: 'AUTHORIZATION_EXPIRY',
        description:
          'Type of event to simulate. Defaults to `AUTHORIZATION_REVERSAL`.\n\n* `AUTHORIZATION_EXPIRY` indicates authorization has expired and been reversed by Lithic.\n* `AUTHORIZATION_REVERSAL` indicates authorization was reversed by the merchant.\n',
        default: 'AUTHORIZATION_REVERSAL',
      }),
    ),
  }),
  postSimulateVoidResponse201: t.Object({
    debugging_request_id: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Debugging request ID to share with Lithic Support team.',
      }),
    ),
  }),
  getStatusResponse200: t.Object({ message: t.Optional(t.String()) }),
  postSimulateAuthenticationResponse201: t.Object({
    token: t.Optional(
      t.String({
        format: 'uuid',
        description: 'Globally unique identifier for the 3DS authentication.',
      }),
    ),
  }),
  postSimulateEnterOtpBody: t.Object({
    token: t.String({
      format: 'uuid',
      description:
        'A unique token returned as part of a /v1/three_ds_authentication/simulate call that resulted in PENDING_CHALLENGE authentication result.',
    }),
    otp: t.String({ example: '123456', description: 'The OTP entered by the cardholder' }),
  }),
  getThreeDsAuthenticationByTokenParams: t.Object({
    three_ds_authentication_token: t.String({ format: 'uuid' }),
  }),
  getThreeDsDecisioningSecretResponse200: t.Object({
    secret: t.Optional(
      t.String({
        example: 'whsec_1NDsYinMGr951KuDEaj78VtWzlyPaOnwUVagFiWIPJs=',
        description: 'The 3DS Decisioning HMAC secret',
      }),
    ),
  }),
  getTokenizationDecisioningSecretResponse200: t.Object({
    secret: t.Optional(
      t.String({
        example: 'whsec_1NDsYinMGr951KuDEaj78VtWzlyPaOnwUVagFiWIPJs=',
        description: 'The Tokenization Decisioning HMAC secret',
      }),
    ),
  }),
  rotateTokenizationDecisioningSecretResponse200: t.Object({
    secret: t.Optional(
      t.String({
        example: 'whsec_1NDsYinMGr951KuDEaj78VtWzlyPaOnwUVagFiWIPJs=',
        description: 'The new Tokenization Decisioning HMAC secret',
      }),
    ),
  }),
  createTokenizationParams: t.Object({ card_token: t.String({ format: 'uuid' }) }),
  selectTfaMethodForTokenizationParams: t.Object({
    tokenization_token: t.String({ format: 'uuid' }),
  }),
  submitTfaForTokenizationParams: t.Object({ tokenization_token: t.String({ format: 'uuid' }) }),
  createPaymentCredentialsParams: t.Object({ tokenization_token: t.String({ format: 'uuid' }) }),
  getTokenizationsQuery: t.Object({
    account_token: t.Optional(t.String({ format: 'uuid' })),
    begin: t.Optional(t.Date()),
    card_token: t.Optional(t.String({ format: 'uuid' })),
    end: t.Optional(t.Date()),
    tokenization_channel: t.Optional(
      t.UnionEnum(['DIGITAL_WALLET', 'MERCHANT', 'AGENT_PAY', 'ALL'], { default: undefined }),
    ),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getTokenizationsResponse200: t.Object({
    data: t.Optional(t.Array(TokenizationSchema)),
    has_more: t.Optional(t.Boolean()),
  }),
  getTokenizationParams: t.Object({ tokenization_token: t.String({ format: 'uuid' }) }),
  pauseTokenizationParams: t.Object({ tokenization_token: t.String({ format: 'uuid' }) }),
  unpauseTokenizationParams: t.Object({ tokenization_token: t.String({ format: 'uuid' }) }),
  deactivateTokenizationParams: t.Object({ tokenization_token: t.String({ format: 'uuid' }) }),
  activateTokenizationParams: t.Object({ tokenization_token: t.String({ format: 'uuid' }) }),
  resendActivationCodeForTokenizationParams: t.Object({
    tokenization_token: t.String({ format: 'uuid' }),
  }),
  resendActivationCodeForTokenizationBody: t.Object({
    activation_method_type: t.Optional(
      t.UnionEnum(['EMAIL_TO_CARDHOLDER_ADDRESS', 'TEXT_TO_CARDHOLDER_NUMBER'], {
        description:
          'The communication method that the user has selected to use to receive the authentication code.\nSupported Values: Sms = "TEXT_TO_CARDHOLDER_NUMBER". Email = "EMAIL_TO_CARDHOLDER_ADDRESS"',
        default: undefined,
      }),
    ),
  }),
  updateDigitalCardArtForTokenizationParams: t.Object({
    tokenization_token: t.String({ format: 'uuid' }),
  }),
  updateDigitalCardArtForTokenizationBody: t.Object({
    digital_card_art_token: t.Optional(
      t.String({
        format: 'uuid',
        example: '5e9483eb-8103-4e16-9794-2106111b2eca',
        description:
          'Specifies the digital card art to be displayed in the user’s digital wallet for a tokenization. This artwork must be approved by the network and configured by Lithic to use. See [Flexible Card Art Guide](https://docs.lithic.com/docs/about-digital-wallets#flexible-card-art).',
      }),
    ),
  }),
  getTransactionsQuery: t.Object({
    account_token: t.Optional(t.String({ format: 'uuid' })),
    card_token: t.Optional(t.String({ format: 'uuid' })),
    result: t.Optional(t.UnionEnum(['APPROVED', 'DECLINED'], { default: undefined })),
    status: t.Optional(
      t.UnionEnum(['PENDING', 'VOIDED', 'SETTLED', 'DECLINED', 'EXPIRED'], {
        title: 'Card Transaction Status Filter',
        default: undefined,
      }),
    ),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getTransactionByTokenParams: t.Object({ transaction_token: t.String({ format: 'uuid' }) }),
  listTransactionMonitoringCasesQuery: t.Object({
    queue_token: t.Optional(t.String({ format: 'uuid' })),
    status: t.Optional(
      t.UnionEnum(['OPEN', 'ASSIGNED', 'IN_REVIEW', 'ESCALATED', 'RESOLVED', 'CLOSED'], {
        title: 'Case Status',
        description:
          'Status of a case as it progresses through the review workflow:\n  - `OPEN` - The case has been created and is still collecting matching transactions\n  - `ASSIGNED` - An analyst has been assigned and transaction collection has stopped\n  - `IN_REVIEW` - The case is actively being investigated\n  - `ESCALATED` - The case has been reviewed and requires additional oversight\n  - `RESOLVED` - A determination has been made and a resolution recorded\n  - `CLOSED` - The case is finalized\n',
        default: undefined,
      }),
    ),
    assignee: t.Optional(t.String()),
    rule_token: t.Optional(t.String({ format: 'uuid' })),
    transaction_token: t.Optional(t.String({ format: 'uuid' })),
    card_token: t.Optional(t.String({ format: 'uuid' })),
    account_token: t.Optional(t.String({ format: 'uuid' })),
    entity_token: t.Optional(t.String({ format: 'uuid' })),
    sort_by: t.Optional(
      t.UnionEnum(
        [
          'CREATED_ASC',
          'CREATED_DESC',
          'PRIORITY_DESC',
          'PRIORITY_ASC',
          'STATUS_DESC',
          'STATUS_ASC',
        ],
        {
          title: 'Case Sort Order',
          description:
            'Sort order for listing cases. Defaults to `CREATED_DESC` (newest first):\n  - `CREATED_ASC` - Oldest first\n  - `CREATED_DESC` - Newest first\n  - `PRIORITY_DESC` - Highest priority first\n  - `PRIORITY_ASC` - Lowest priority first\n  - `STATUS_DESC` - Furthest workflow stage first\n  - `STATUS_ASC` - Earliest workflow stage first\n',
          default: undefined,
        },
      ),
    ),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    starting_after: t.Optional(t.String({ format: 'uuid' })),
    ending_before: t.Optional(t.String({ format: 'uuid' })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  listTransactionMonitoringCasesResponse200: t.Object({
    data: t.Array(MonitoringCaseSchema),
    has_more: t.Boolean(),
  }),
  getTransactionMonitoringCaseParams: t.Object({ case_token: t.String({ format: 'uuid' }) }),
  updateTransactionMonitoringCaseParams: t.Object({ case_token: t.String({ format: 'uuid' }) }),
  listTransactionMonitoringCaseActivityParams: t.Object({
    case_token: t.String({ format: 'uuid' }),
  }),
  listTransactionMonitoringCaseActivityQuery: t.Object({
    starting_after: t.Optional(t.String({ format: 'uuid' })),
    ending_before: t.Optional(t.String({ format: 'uuid' })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  listTransactionMonitoringCaseActivityResponse200: t.Object({
    data: t.Array(CaseActivitySchema),
    has_more: t.Boolean(),
  }),
  listTransactionMonitoringCaseTransactionsParams: t.Object({
    case_token: t.String({ format: 'uuid' }),
  }),
  listTransactionMonitoringCaseTransactionsQuery: t.Object({
    starting_after: t.Optional(t.String({ format: 'uuid' })),
    ending_before: t.Optional(t.String({ format: 'uuid' })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  listTransactionMonitoringCaseTransactionsResponse200: t.Object({
    data: t.Array(CaseTransactionSchema),
    has_more: t.Boolean(),
  }),
  listTransactionMonitoringCaseCardsParams: t.Object({ case_token: t.String({ format: 'uuid' }) }),
  listTransactionMonitoringCaseCardsResponse200: t.Array(CaseCardSchema),
  createTransactionMonitoringCaseCommentParams: t.Object({
    case_token: t.String({ format: 'uuid' }),
  }),
  deleteTransactionMonitoringCaseCommentParams: t.Object({
    case_token: t.String({ format: 'uuid' }),
    comment_token: t.String({ format: 'uuid' }),
  }),
  updateTransactionMonitoringCaseCommentParams: t.Object({
    case_token: t.String({ format: 'uuid' }),
    comment_token: t.String({ format: 'uuid' }),
  }),
  listTransactionMonitoringCaseFilesParams: t.Object({ case_token: t.String({ format: 'uuid' }) }),
  listTransactionMonitoringCaseFilesQuery: t.Object({
    starting_after: t.Optional(t.String({ format: 'uuid' })),
    ending_before: t.Optional(t.String({ format: 'uuid' })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  listTransactionMonitoringCaseFilesResponse200: t.Object({
    data: t.Array(FileSchema),
    has_more: t.Boolean(),
  }),
  createTransactionMonitoringCaseFileParams: t.Object({ case_token: t.String({ format: 'uuid' }) }),
  getTransactionMonitoringCaseFileParams: t.Object({
    case_token: t.String({ format: 'uuid' }),
    file_token: t.String({ format: 'uuid' }),
  }),
  deleteTransactionMonitoringCaseFileParams: t.Object({
    case_token: t.String({ format: 'uuid' }),
    file_token: t.String({ format: 'uuid' }),
  }),
  listTransactionMonitoringQueuesQuery: t.Object({
    starting_after: t.Optional(t.String({ format: 'uuid' })),
    ending_before: t.Optional(t.String({ format: 'uuid' })),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
  }),
  listTransactionMonitoringQueuesResponse200: t.Object({
    data: t.Array(QueueSchema),
    has_more: t.Boolean(),
  }),
  getTransactionMonitoringQueueParams: t.Object({ queue_token: t.String({ format: 'uuid' }) }),
  deleteTransactionMonitoringQueueParams: t.Object({ queue_token: t.String({ format: 'uuid' }) }),
  updateTransactionMonitoringQueueParams: t.Object({ queue_token: t.String({ format: 'uuid' }) }),
  postTransferBody: t.Object({
    amount: t.Integer({
      maximum: 9007199254740991,
      description:
        'Amount to be transferred in the currency’s smallest unit (e.g., cents for USD). This should always be a positive value.',
    }),
    from: t.String({
      format: 'uuid',
      description:
        "Globally unique identifier for the financial account or card that will send the funds. Accepted type dependent on the program's use case.",
    }),
    memo: t.Optional(t.String({ description: 'Optional descriptor for the transfer.' })),
    to: t.String({
      format: 'uuid',
      description:
        "Globally unique identifier for the financial account or card that will receive the funds. Accepted type dependent on the program's use case.",
    }),
    token: t.Optional(
      t.String({
        format: 'uuid',
        description:
          'Customer-provided token that will serve as an idempotency token. This token will become the transaction token.',
      }),
    ),
  }),
  getTransferLimitsQuery: t.Object({ date: t.Optional(t.Date()) }),
  getBookTransfersQuery: t.Object({
    category: t.Optional(
      t.UnionEnum(
        [
          'ADJUSTMENT',
          'BALANCE_OR_FUNDING',
          'DERECOGNITION',
          'DISPUTE',
          'FEE',
          'INTERNAL',
          'REWARD',
          'PROGRAM_FUNDING',
          'PROGRAM_TRANSFER',
          'TRANSFER',
        ],
        { title: 'Book Transfer Category', default: undefined },
      ),
    ),
    financial_account_token: t.Optional(t.String({ format: 'uuid' })),
    business_account_token: t.Optional(
      t.String({ format: 'uuid', title: 'Business Account Token' }),
    ),
    account_token: t.Optional(t.String({ format: 'uuid', title: 'Account Token' })),
    result: t.Optional(t.UnionEnum(['APPROVED', 'DECLINED'], { default: undefined })),
    status: t.Optional(t.UnionEnum(['DECLINED', 'SETTLED'], { default: undefined })),
    begin: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    end: t.Optional(t.Date()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getBookTransfersResponse200: t.Object({
    data: t.Array(BookTransferTransactionSchema, { title: 'Data' }),
    has_more: t.Boolean({ title: 'More data exists' }),
  }),
  getBookTransferParams: t.Object({ book_transfer_token: t.String({ format: 'uuid' }) }),
  retryBookTransferParams: t.Object({ book_transfer_token: t.String({ format: 'uuid' }) }),
  reverseBookTransferParams: t.Object({ book_transfer_token: t.String({ format: 'uuid' }) }),
  reverseBookTransferBody: t.Object({
    memo: t.Optional(
      t.String({ maxLength: 512, description: 'Optional descriptor for the reversal.' }),
    ),
  }),
  getExternalPaymentsQuery: t.Object({
    category: t.Optional(
      t.UnionEnum(
        [
          'EXTERNAL_WIRE',
          'EXTERNAL_ACH',
          'EXTERNAL_CHECK',
          'EXTERNAL_FEDNOW',
          'EXTERNAL_RTP',
          'EXTERNAL_STABLECOIN',
          'EXTERNAL_TRANSFER',
        ],
        { title: 'External Payment Category', default: undefined },
      ),
    ),
    financial_account_token: t.Optional(t.String({ format: 'uuid' })),
    business_account_token: t.Optional(
      t.String({ format: 'uuid', title: 'Business Account Token' }),
    ),
    result: t.Optional(
      t.UnionEnum(['APPROVED', 'DECLINED'], { title: 'Transaction Result', default: undefined }),
    ),
    status: t.Optional(
      t.UnionEnum(['PENDING', 'SETTLED', 'DECLINED', 'REVERSED', 'CANCELED', 'RETURNED'], {
        title: 'Transaction Status',
        default: undefined,
      }),
    ),
    begin: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    end: t.Optional(t.Date()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getExternalPaymentParams: t.Object({ external_payment_token: t.String({ format: 'uuid' }) }),
  settleExternalPaymentParams: t.Object({ external_payment_token: t.String({ format: 'uuid' }) }),
  releaseExternalPaymentParams: t.Object({ external_payment_token: t.String({ format: 'uuid' }) }),
  cancelExternalPaymentParams: t.Object({ external_payment_token: t.String({ format: 'uuid' }) }),
  reverseExternalPaymentParams: t.Object({ external_payment_token: t.String({ format: 'uuid' }) }),
  getManagementOperationsQuery: t.Object({
    category: t.Optional(
      t.UnionEnum(
        [
          'MANAGEMENT_FEE',
          'MANAGEMENT_DISPUTE',
          'MANAGEMENT_REWARD',
          'MANAGEMENT_ADJUSTMENT',
          'MANAGEMENT_DISBURSEMENT',
        ],
        { title: 'Management Operation Category', default: undefined },
      ),
    ),
    financial_account_token: t.Optional(t.String({ format: 'uuid' })),
    business_account_token: t.Optional(
      t.String({ format: 'uuid', title: 'Business Account Token' }),
    ),
    status: t.Optional(
      t.UnionEnum(['PENDING', 'SETTLED', 'DECLINED', 'REVERSED', 'CANCELED', 'RETURNED'], {
        title: 'Transaction Status',
        default: undefined,
      }),
    ),
    begin: t.Optional(t.Date()),
    ending_before: t.Optional(t.String()),
    end: t.Optional(t.Date()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getManagementOperationParams: t.Object({
    management_operation_token: t.String({ format: 'uuid' }),
  }),
  reverseManagementOperationParams: t.Object({
    management_operation_token: t.String({ format: 'uuid' }),
  }),
  getNetworkProgramsQuery: t.Object({
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
  }),
  getNetworkProgramsResponse200: t.Object({
    data: t.Array(NetworkProgramSchema),
    has_more: t.Boolean({
      description: 'Whether there are more network programs to be retrieved.',
    }),
  }),
  getNetworkProgramParams: t.Object({ network_program_token: t.String({ format: 'uuid' }) }),
  getFundingEventsQuery: t.Object({
    begin: t.Optional(t.Date()),
    end: t.Optional(t.Date()),
    ending_before: t.Optional(t.String({ format: 'uuid' })),
    network_settlement_date: t.Optional(t.Date()),
    page_size: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 50 })),
    starting_after: t.Optional(t.String()),
  }),
  getFundingEventByIdParams: t.Object({ funding_event_token: t.String() }),
  getFundingEventDetailsByIdParams: t.Object({ funding_event_token: t.String({ format: 'uuid' }) }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
