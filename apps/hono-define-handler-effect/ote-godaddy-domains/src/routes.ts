import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ErrorFieldSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: Schema.String.annotate({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  pathRelated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    }),
  ),
})

export type ErrorField = Schema.Schema.Type<typeof ErrorFieldSchema>

export const ActionReasonSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.String.check(Schema.isPattern(/^[A-Z_][A-Z0-9_]*$/)).annotate({
      description:
        'Short identifier, suitable for indicating the reason for the current status and how to handle within client code',
    }),
    fields: Schema.optionalKey(
      Schema.Array(ErrorFieldSchema).annotate({
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'Human-readable, English description of the code' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['code', 'fields', 'message'].includes(key)),
  ),
)

export type ActionReason = Schema.Schema.Type<typeof ActionReasonSchema>

export const ActionSchema = Schema.Struct({
  completedAt: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp indicating when the action was completed' }),
  ),
  createdAt: Schema.String.annotate({
    description: 'Timestamp indicating when the action was created',
  }),
  modifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the action was last modified',
    }),
  ),
  origination: Schema.Literals(['USER', 'SYSTEM']).annotate({
    description:
      "The origination of the action<br/><ul><li><strong style='margin-left: 12px;'>USER</strong> - These are user requests.</li><li><strong style='margin-left: 12px;'>SYSTEM</strong> - These are system processing actions.</li></ul>",
  }),
  reason: Schema.optionalKey(ActionReasonSchema),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A client provided identifier (via X-Request-Id header) used for tracking individual requests',
    }),
  ),
  startedAt: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp indicating when the action was started' }),
  ),
  status: Schema.Literals(['ACCEPTED', 'AWAITING', 'CANCELLED', 'FAILED', 'PENDING', 'SUCCESS'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('ACCEPTED')))
    .annotate({
      description:
        "The current status of the action<br/><ul><li><strong style='margin-left: 12px;'>ACCEPTED</strong> - The action has been queued, processing has not started.</li><li><strong style='margin-left: 12px;'>AWAITING</strong> - The action is waiting on a user input.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - The action has been cancelled by the user.</li><li><strong style='margin-left: 12px;'>FAILED</strong> - An error occurred while the action was processing, no more processing will be performed.</li><li><strong style='margin-left: 12px;'>PENDING</strong> - The action is being processed.</li><li><strong style='margin-left: 12px;'>SUCCESS</strong> - The action has completed, no additional processing is required.</li></ul>",
    }),
  type: Schema.Literals([
    'AUTH_CODE_PURCHASE',
    'AUTH_CODE_REGENERATE',
    'AUTO_RENEWAL',
    'BACKORDER_PURCHASE',
    'BACKORDER_DELETE',
    'BACKORDER_UPDATE',
    'CONTACT_CREATE',
    'CONTACT_DELETE',
    'CONTACT_UPDATE',
    'DNS_VERIFICATION',
    'DNSSEC_CREATE',
    'DNSSEC_DELETE',
    'DOMAIN_DELETE',
    'DOMAIN_UPDATE',
    'DOMAIN_UPDATE_CONTACTS',
    'DOMAIN_UPDATE_NAME_SERVERS',
    'EXPIRY',
    'HOST_CREATE',
    'HOST_DELETE',
    'ICANN_VERIFICATION',
    'MIGRATE',
    'MIGRATE_IN',
    'PREMIUM',
    'PRIVACY_PURCHASE',
    'PRIVACY_DELETE',
    'REDEEM',
    'REGISTER',
    'RENEW',
    'RENEW_UNDO',
    'TRADE',
    'TRADE_CANCEL',
    'TRADE_PURCHASE',
    'TRADE_PURCHASE_AUTH_TEXT_MESSAGE',
    'TRADE_RESEND_AUTH_EMAIL',
    'TRANSFER',
    'TRANSFER_IN',
    'TRANSFER_IN_CANCEL',
    'TRANSFER_OUT',
    'TRANSFER_OUT_ACCEPT',
    'TRANSFER_OUT_REJECT',
    'TRANSFER_OUT_REQUESTED',
    'TRANSIT',
  ]).annotate({
    description:
      "The type of action being performed<br/><ul><li><strong style='margin-left: 12px;'>AUTH_CODE_PURCHASE</strong> - Request for an auth code for a .de domain via POST /v2/customers/{customerId}/domains/{domain}/purchaseAuthCode.</li><li><strong style='margin-left: 12px;'>AUTH_CODE_REGENERATE</strong> - Request to regenerate the authCode for a domain via POST /v2/customers/{customerId}/domains/{domain}/regenerateAuthCode</li><li><strong style='margin-left: 12px;'>AUTO_RENEWAL</strong> - A Domain Auto Renew is in progress.</li><li><strong style='margin-left: 12px;'>BACKORDER_PURCHASE</strong> - Request to purchase a domain backorder via POST /v2/customers/{customerId}/domains/backorders/purchase.</li><li><strong style='margin-left: 12px;'>BACKORDER_DELETE</strong> - Request to cancel the current domain backorder via DELETE /v2/customers/{customerId}/domains/backorders/{domain}.</li><li><strong style='margin-left: 12px;'>BACKORDER_UPDATE</strong> - Request update the current domain backorder via PATCH /v2/customers/{customerId}/domains/backorders/{domain}.</li><li><strong style='margin-left: 12px;'>CONTACT_CREATE</strong> - Request to create a contact via POST /v2/customers/{customerId}/domains/contacts.</li><li><strong style='margin-left: 12px;'>CONTACT_DELETE</strong> - Request to delete a contact via DELETE /v2/customers/{customerId}/domains/contacts/{contactId}</li><li><strong style='margin-left: 12px;'>CONTACT_UPDATE</strong> - Request to update a contact via PATCH /v2/customers/{customerId}/domains/contacts/{contactId}</li><li><strong style='margin-left: 12px;'>DNS_VERIFICATION</strong> - Domain requires zone file setup.</li><li><strong style='margin-left: 12px;'>DNSSEC_CREATE</strong> - Request to create DNSSEC record for the domain via PATCH /v2/customers/{customerId}/domains/{domain}/dnssecRecords.</li><li><strong style='margin-left: 12px;'>DNSSEC_DELETE</strong> - Request to delete DNSSEC record for the domain via DELETE /v2/customers/{customerId}/domains/{domain}/dnssecRecords.</li><li><strong style='margin-left: 12px;'>DOMAIN_DELETE</strong> - Request to delete the domain via DELETE /v2/customers/{customerId}/domains/{domain}</li><li><strong style='margin-left: 12px;'>DOMAIN_UPDATE</strong> - Request to update the domain via PATCH /v2/customers/{customerId}/domains/{domain}</li><li><strong style='margin-left: 12px;'>DOMAIN_UPDATE_CONTACTS</strong> -Request to update the domain contacts via PATCH /v2/customers/{customerId}/domains/{domain}/contacts</li><li><strong style='margin-left: 12px;'>DOMAIN_UPDATE_NAME_SERVERS</strong> - Request to update the domain name servers via PUT /v2/customers/{customerId}/domains/{domain}/nameServers</li><li><strong style='margin-left: 12px;'>EXPIRY</strong> - A Domain Expiration is in progress.</li><li><strong style='margin-left: 12px;'>HOST_CREATE</strong> - Request to create a hostname via PUT /v2/customers/{customerId}/domains/{domain}/hosts/{hostname}</li><li><strong style='margin-left: 12px;'>HOST_DELETE</strong> - Request to delete a hostname via DELETE /v2/customers/{customerId}/domains/{domain}/hosts/{hostname}</li><li><strong style='margin-left: 12px;'>ICANN_VERIFICATION</strong> - Domain requires registrant verification for Icann.</li><li><strong style='margin-left: 12px;'>PREMIUM</strong> - Premium Domain domain sale is in progress.</li><li><strong style='margin-left: 12px;'>PRIVACY_PURCHASE</strong> - Request to purchase privacy for a domain via POST /v2/customers/{customerId}/domains/{domain}/privacy/purchase</li><li><strong style='margin-left: 12px;'>PRIVACY_DELETE</strong> - Request to remove privacy from a domain via DELETE /v2/customers/{customerId}/domains/{domain}/privacy</li><li><strong style='margin-left: 12px;'>REDEEM</strong> - Request to redeem a domain via POST /v2/customers/{customerId}/domains/{domain}/redeem</li><li><strong style='margin-left: 12px;'>REGISTER</strong> - Request to register a domain via POST /v2/customers/{customerId}/domains/{domain}/register</li><li><strong style='margin-left: 12px;'>RENEW</strong> - Request to renew a domain via POST /v2/customers/{customerId}/domains/{domain}/renew</li><li><strong style='margin-left: 12px;'>RENEW_UNDO</strong> - Request to undo a renewal for a uk domain via POST /v2/customers/{customerId}/domains/{domain}/undoRenew</li><li><strong style='margin-left: 12px;'>TRADE</strong> - A domain trade request is in progress</li><li><strong style='margin-left: 12px;'>TRADE_CANCEL</strong> - Request to cancel a trade for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradeCancel</li><li><strong style='margin-left: 12px;'>TRADE_PURCHASE</strong> - Request to purchase a trade for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradePurchase</li><li><strong style='margin-left: 12px;'>TRADE_PURCHASE_AUTH_TEXT_MESSAGE</strong> - Request for a trade purchase text message for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradePurchaseAuthorizationTextMessage</li><li><strong style='margin-left: 12px;'>TRADE_RESEND_AUTH_EMAIL</strong> - Request to resend the trade auth email message for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradeResendAuthorizationEmail</li><li><strong style='margin-left: 12px;'>TRANSFER</strong> - Request to transfer a domain via POST /v2/customers/{customerId}/domains/{domain}/transfer</li><li><strong style='margin-left: 12px;'>TRANSFER_IN</strong> - A domain transfer in request is in progress.</li><li><strong style='margin-left: 12px;'>TRANSFER_IN_CANCEL</strong> - Request to cancel a domain transfer via POST /v2/customers/{customerId}/domains/{domain}/transferInCancel</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT</strong> - A domain transfer out request is in progress.</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT_ACCEPT</strong> - Request to accept a transfer out request for a domain via POST /v2/customers/{customerId}/domains/{domain}/transferOutAccept</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT_REJECT</strong> - Request to reject a transfer out request for a domain via POST /v2/customers/{customerId}/domains/{domain}/transferOutReject</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT_REQUESTED</strong> - Request to transfer out for a domain (.de) via POST /v2/customers/{customerId}/domains/{domain}/transferOut</li><li><strong style='margin-left: 12px;'>TRANSIT</strong> - Request to transit a de or at domain at the registry via POST /v2/customers/{customerId}/domains/{domain}/transit</li></ul>",
  }),
})

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const AddressSchema = Schema.Struct({
  address1: Schema.String,
  address2: Schema.optionalKey(Schema.String),
  city: Schema.String,
  country: Schema.Literals([
    'AC',
    'AD',
    'AE',
    'AF',
    'AG',
    'AI',
    'AL',
    'AM',
    'AO',
    'AQ',
    'AR',
    'AS',
    'AT',
    'AU',
    'AW',
    'AX',
    'AZ',
    'BA',
    'BB',
    'BD',
    'BE',
    'BF',
    'BG',
    'BH',
    'BI',
    'BJ',
    'BM',
    'BN',
    'BO',
    'BQ',
    'BR',
    'BS',
    'BT',
    'BV',
    'BW',
    'BY',
    'BZ',
    'CA',
    'CC',
    'CD',
    'CF',
    'CG',
    'CH',
    'CI',
    'CK',
    'CL',
    'CM',
    'CN',
    'CO',
    'CR',
    'CV',
    'CW',
    'CX',
    'CY',
    'CZ',
    'DE',
    'DJ',
    'DK',
    'DM',
    'DO',
    'DZ',
    'EC',
    'EE',
    'EG',
    'EH',
    'ER',
    'ES',
    'ET',
    'FI',
    'FJ',
    'FK',
    'FM',
    'FO',
    'FR',
    'GA',
    'GB',
    'GD',
    'GE',
    'GF',
    'GG',
    'GH',
    'GI',
    'GL',
    'GM',
    'GN',
    'GP',
    'GQ',
    'GR',
    'GS',
    'GT',
    'GU',
    'GW',
    'GY',
    'HK',
    'HM',
    'HN',
    'HR',
    'HT',
    'HU',
    'ID',
    'IE',
    'IL',
    'IM',
    'IN',
    'IO',
    'IQ',
    'IS',
    'IT',
    'JE',
    'JM',
    'JO',
    'JP',
    'KE',
    'KG',
    'KH',
    'KI',
    'KM',
    'KN',
    'KR',
    'KV',
    'KW',
    'KY',
    'KZ',
    'LA',
    'LB',
    'LC',
    'LI',
    'LK',
    'LR',
    'LS',
    'LT',
    'LU',
    'LV',
    'LY',
    'MA',
    'MC',
    'MD',
    'ME',
    'MG',
    'MH',
    'MK',
    'ML',
    'MM',
    'MN',
    'MO',
    'MP',
    'MQ',
    'MR',
    'MS',
    'MT',
    'MU',
    'MV',
    'MW',
    'MX',
    'MY',
    'MZ',
    'NA',
    'NC',
    'NE',
    'NF',
    'NG',
    'NI',
    'NL',
    'NO',
    'NP',
    'NR',
    'NU',
    'NZ',
    'OM',
    'PA',
    'PE',
    'PF',
    'PG',
    'PH',
    'PK',
    'PL',
    'PM',
    'PN',
    'PR',
    'PS',
    'PT',
    'PW',
    'PY',
    'QA',
    'RE',
    'RO',
    'RS',
    'RU',
    'RW',
    'SA',
    'SB',
    'SC',
    'SE',
    'SG',
    'SH',
    'SI',
    'SJ',
    'SK',
    'SL',
    'SM',
    'SN',
    'SO',
    'SR',
    'ST',
    'SV',
    'SX',
    'SZ',
    'TC',
    'TD',
    'TF',
    'TG',
    'TH',
    'TJ',
    'TK',
    'TL',
    'TM',
    'TN',
    'TO',
    'TP',
    'TR',
    'TT',
    'TV',
    'TW',
    'TZ',
    'UA',
    'UG',
    'UM',
    'US',
    'UY',
    'UZ',
    'VA',
    'VC',
    'VE',
    'VG',
    'VI',
    'VN',
    'VU',
    'WF',
    'WS',
    'YE',
    'YT',
    'ZA',
    'ZM',
    'ZW',
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed('US')))
    .annotate({
      description:
        "Two-letter ISO country code to be used as a hint for target region<br/><br/>\nNOTE: These are sample values, there are many\n<a href='http://www.iso.org/iso/country_codes.htm'>more</a>",
    }),
  postalCode: Schema.String.annotate({ description: 'Postal or zip code' }),
  state: Schema.String.annotate({ description: 'State or province or territory' }),
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const DNSRecordSchema = Schema.Struct({
  data: Schema.String,
  name: Schema.String,
  port: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ).annotate({ description: 'Service port (SRV only)' }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Record priority (MX and SRV only)',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Service protocol (SRV only)' }),
  ),
  service: Schema.optionalKey(Schema.String.annotate({ description: 'Service type (SRV only)' })),
  ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  type: Schema.Literals(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Record weight (SRV only)' }),
  ),
})

export type DNSRecord = Schema.Schema.Type<typeof DNSRecordSchema>

export const ArrayOfDNSRecordSchema = Schema.Array(DNSRecordSchema)

export type ArrayOfDNSRecord = Schema.Schema.Type<typeof ArrayOfDNSRecordSchema>

export const ConsentSchema = Schema.Struct({
  agreedAt: Schema.String.annotate({
    description: 'Timestamp indicating when the end-user consented to these legal agreements',
  }),
  agreedBy: Schema.String.annotate({
    description:
      "Originating client IP address of the end-user's computer when they consented to these legal agreements",
  }),
  agreementKeys: Schema.Array(Schema.String).annotate({
    description:
      'Unique identifiers of the legal agreements to which the end-user has agreed, as returned from the/domains/agreements endpoint',
  }),
})

export type Consent = Schema.Schema.Type<typeof ConsentSchema>

export const ConsentDomainUpdateSchema = Schema.Struct({
  agreedAt: Schema.String.annotate({
    description: 'Timestamp indicating when the end-user consented to these agreements',
  }),
  agreedBy: Schema.String.annotate({
    description:
      "Originating client IP address of the end-user's computer when they consented to the agreements",
  }),
  agreementKeys: Schema.Array(Schema.Literal('EXPOSE_WHOIS')).annotate({
    description:
      "Unique identifiers of the agreements to which the end-user has agreed, as required by the elements being updated<br/><ul><li><strong style='margin-left: 12px;'>EXPOSE_WHOIS</strong> - Required when the exposeWhois field is updated to true</li></ul>",
  }),
})

export type ConsentDomainUpdate = Schema.Schema.Type<typeof ConsentDomainUpdateSchema>

export const ConsentRedemptionSchema = Schema.StructWithRest(
  Schema.Struct({
    agreedAt: Schema.String.annotate({
      description: 'Timestamp indicating when the end-user consented to these legal agreements',
    }),
    agreedBy: Schema.String.annotate({
      description:
        "Originating client IP address of the end-user's computer when they consented to these legal agreements",
    }),
    currency: Schema.String.check(Schema.isPattern(/^[A-Z][A-Z][A-Z]$/))
      .pipe(Schema.withDecodingDefault(Effect.succeed('USD')))
      .annotate({ description: 'Currency in which the `price` and `fee` are listed' }),
    fee: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Fee charged for the domain redemption. Please use GET /v2/customers/{customerId}/domains/{domain} to retrieve the redemption fee and currency for the domain',
    }),
    price: Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Price for the domain renewal (if domain renewal required for redemption). Please use GET /v2/customers/{customerId}/domains/{domain} to retrieve the redemption price and currency for the domain',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['agreedAt', 'agreedBy', 'currency', 'fee', 'price'].includes(key),
    ),
  ),
)

export type ConsentRedemption = Schema.Schema.Type<typeof ConsentRedemptionSchema>

export const ContactSchema = Schema.Struct({
  addressMailing: AddressSchema,
  email: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
  fax: Schema.optionalKey(Schema.String),
  jobTitle: Schema.optionalKey(Schema.String),
  nameFirst: Schema.String,
  nameLast: Schema.String,
  nameMiddle: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(Schema.String),
  phone: Schema.String,
})

export type Contact = Schema.Schema.Type<typeof ContactSchema>

export const ContactDomainSchema = Schema.Struct({
  _createdAt: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp indicating when the contact was created' }),
  ),
  _deleted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Flag indicating if the contact has been logically deleted in the system',
    }),
  ),
  _modifiedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Timestamp indicating when the contact was last modified',
    }),
  ),
  _revision: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The current revision number of the contact.',
    }),
  ),
  addressMailing: AddressSchema,
  contactId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for this Contact' }),
  ),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    Schema.makeFilter((input) => [...input].length <= 80, {
      expected: 'a string of at most 80 characters',
    }),
  ),
  encoding: Schema.Literals(['ASCII', 'UTF-8'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('ASCII')))
    .annotate({
      description:
        "The encoding of the contact data<br/><ul><li><strong style='margin-left: 12px;'>ASCII</strong> - Data contains only ASCII characters that are not region or language specific</li><li><strong style='margin-left: 12px;'>UTF-8</strong> - Data contains characters that are specific to a region or language</li></ul>",
    }),
  exposeWhois: Schema.Boolean.annotate({
    description: 'Whether or not the contact details should be shown in the WHOIS',
  }),
  fax: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 17, {
        expected: 'a string of at most 17 characters',
      }),
    ),
  ),
  jobTitle: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The contact eligibility data fields as specified by GET /v2/customers/{customerId}/domains/contacts/schema/{tld}',
    }),
  ),
  nameFirst: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ),
  nameLast: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 30, {
      expected: 'a string of at most 30 characters',
    }),
  ),
  nameMiddle: Schema.optionalKey(Schema.String),
  organization: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 100, {
        expected: 'a string of at most 100 characters',
      }),
    ),
  ),
  phone: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 17, {
      expected: 'a string of at most 17 characters',
    }),
  ),
  tlds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The tlds that this contact can be assigned to',
    }),
  ),
})

export type ContactDomain = Schema.Schema.Type<typeof ContactDomainSchema>

export const DNSRecordCreateTypeSchema = Schema.Struct({
  data: Schema.String,
  name: Schema.String,
  port: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ).annotate({ description: 'Service port (SRV only)' }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Record priority (MX and SRV only)',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Service protocol (SRV only)' }),
  ),
  service: Schema.optionalKey(Schema.String.annotate({ description: 'Service type (SRV only)' })),
  ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Record weight (SRV only)' }),
  ),
})

export type DNSRecordCreateType = Schema.Schema.Type<typeof DNSRecordCreateTypeSchema>

export const DNSRecordCreateTypeNameSchema = Schema.Struct({
  data: Schema.String,
  port: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ).annotate({ description: 'Service port (SRV only)' }),
  ),
  priority: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Record priority (MX and SRV only)',
    }),
  ),
  protocol: Schema.optionalKey(
    Schema.String.annotate({ description: 'Service protocol (SRV only)' }),
  ),
  service: Schema.optionalKey(Schema.String.annotate({ description: 'Service type (SRV only)' })),
  ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  weight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'Record weight (SRV only)' }),
  ),
})

export type DNSRecordCreateTypeName = Schema.Schema.Type<typeof DNSRecordCreateTypeNameSchema>

export const DomainAvailableResponseSchema = Schema.Struct({
  available: Schema.Boolean.annotate({
    description: 'Whether or not the domain name is available',
  }),
  currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
    description: 'Currency in which the `price` is listed. Only returned if tld is offered',
  }),
  definitive: Schema.Boolean.annotate({
    description:
      'Whether or not the `available` answer has been definitively verified with the registry',
  }),
  domain: Schema.String.annotate({ description: 'Domain name' }),
  period: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Number of years included in the price. Only returned if tld is offered',
    }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Price of the domain excluding taxes or fees. Only returned if tld is offered',
    }),
  ),
})

export type DomainAvailableResponse = Schema.Schema.Type<typeof DomainAvailableResponseSchema>

export const DomainAvailableBulkSchema = Schema.Struct({
  domains: Schema.Array(DomainAvailableResponseSchema).annotate({
    description: 'Domain available response array',
  }),
})

export type DomainAvailableBulk = Schema.Schema.Type<typeof DomainAvailableBulkSchema>

export const DomainAvailableErrorSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  domain: Schema.String.annotate({ description: 'Domain name' }),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
  path: Schema.String.annotate({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  status: Schema.Number.check(Schema.isInt()).annotate({
    description: 'HTTP status code that would return for a single check',
  }),
})

export type DomainAvailableError = Schema.Schema.Type<typeof DomainAvailableErrorSchema>

export const DomainAvailableBulkMixedSchema = Schema.Struct({
  domains: Schema.Array(DomainAvailableResponseSchema).annotate({
    description: 'Domain available response array',
  }),
  errors: Schema.optionalKey(
    Schema.Array(DomainAvailableErrorSchema).annotate({
      description: 'Errors encountered while performing a domain available check',
    }),
  ),
})

export type DomainAvailableBulkMixed = Schema.Schema.Type<typeof DomainAvailableBulkMixedSchema>

export const DomainContactsSchema = Schema.Struct({
  contactAdmin: Schema.optionalKey(ContactSchema),
  contactBilling: Schema.optionalKey(ContactSchema),
  contactRegistrant: ContactSchema,
  contactTech: Schema.optionalKey(ContactSchema),
})

export type DomainContacts = Schema.Schema.Type<typeof DomainContactsSchema>

export const DomainContactsV2Schema = Schema.StructWithRest(
  Schema.Struct({
    admin: Schema.optionalKey(ContactDomainSchema),
    billing: Schema.optionalKey(ContactDomainSchema),
    registrant: Schema.optionalKey(ContactDomainSchema),
    tech: Schema.optionalKey(ContactDomainSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['admin', 'billing', 'registrant', 'tech'].includes(key)),
  ),
)

export type DomainContactsV2 = Schema.Schema.Type<typeof DomainContactsV2Schema>

export const VerificationDomainNameSchema = Schema.Struct({
  status: Schema.Literals([
    'APPROVED',
    'PENDING',
    'REJECTED',
    'UNABLE_TO_RETRIEVE_STATUS',
  ]).annotate({ description: 'Status of the domain name verification' }),
})

export type VerificationDomainName = Schema.Schema.Type<typeof VerificationDomainNameSchema>

export const VerificationRealNameSchema = Schema.Struct({
  status: Schema.Literals([
    'APPROVED',
    'PENDING',
    'REJECTED_DOCUMENT_OUTDATED',
    'REJECTED_EXPIRED_BUSINESS_LICENSE',
    'REJECTED_EXPIRED_ORGANIZATION_CODE',
    'REJECTED_ILLEGIBLE_DOCUMENT_NAME',
    'REJECTED_ILLEGIBLE_IDENTIFICATION',
    'REJECTED_INCOMPLETE_IDENTIFICATION',
    'REJECTED_INCOMPLETE_REGISTRATION_LETTER',
    'REJECTED_INCONSISTENT_IDENTITY_CARD',
    'REJECTED_INCONSISTENT_ORGANIZATION_CODE',
    'REJECTED_INCONSISTENT_REGISTRANT_NAME',
    'REJECTED_INVALID_BUSINESS_LICENSE_OR_ORGANIZATION_CODE',
    'REJECTED_INVALID_DOCUMENT',
    'REJECTED_MISMATCH_BUSINESS_ID',
    'REJECTED_MISMATCH_BUSINESS_NAME',
    'REJECTED_MISMATCH_DOCUMENT_ID',
    'REJECTED_MISMATCH_DOCUMENT_NAME',
    'REJECTED_MISMATCH_DOCUMENT_TYPE',
    'REJECTED_MISMATCH_REGISTRANT_INFO',
    'REJECTED_MISMATCH_REGISTRANT_LOCALITY',
    'REJECTED_MISMATCH_REGISTRANT_NAME',
    'REJECTED_UNABLE_TO_OPEN',
    'REJECTED_UNABLE_TO_VERIFY',
    'REJECTED_UNKNOWN_ERROR',
    'UNABLE_TO_RETRIEVE_STATUS',
  ]).annotate({
    description:
      "Status of the real name verification<br/><ul> <li><strong style='margin-left: 12px;'>APPROVED</strong> - All is well</li> <li><strong style='margin-left: 12px;'>PENDING</strong> - Real name verification is working its way through the workflow</li> <li><strong style='margin-left: 12px;'>REJECTED_DOCUMENT_OUTDATED</strong> - Local government verification shows there is a newer version of your document.  Upload the latest version of the document and retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_BUSINESS_LICENSE</strong> - Business license is expired</li> <li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_ORGANIZATION_CODE</strong> - Organization code certificate number has expired</li> <li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_DOCUMENT_NAME</strong> - There isn’t a clear name on your uploaded document, please upload a different document to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_IDENTIFICATION</strong> - Registrant identification is not clear.  Upload a better image to retry</li> <li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_IDENTIFICATION</strong> - Registrant identification is incomplete</li> <li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_REGISTRATION_LETTER</strong> - Registration letter is incomplete</li> <li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_IDENTITY_CARD</strong> - Provided identity card is inconsistent with the identity card on record</li> <li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_ORGANIZATION_CODE</strong> - Provided organization information is inconsistent with the results obtained using the submitted organization code</li> <li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_REGISTRANT_NAME</strong> - Name on the registrant identification does not match the name in the system</li> <li><strong style='margin-left: 12px;'>REJECTED_INVALID_BUSINESS_LICENSE_OR_ORGANIZATION_CODE</strong> - Your document contains an invalid business license or organization code certificate number</li> <li><strong style='margin-left: 12px;'>REJECTED_INVALID_DOCUMENT</strong> - Document is invalid.  Please upload another document to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_ID</strong> - Business id does not match the business id in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_NAME</strong> - Business name does not match the business name in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_ID</strong> - Document id does not match the id in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_NAME</strong> - Document name does not match the name in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_TYPE</strong> - Document type does not match the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_INFO</strong> - The information provided for the registrant does not match the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_LOCALITY</strong> - Registrant region is overseas, but a local identity document was provided</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_NAME</strong> - Registrant name has been changed, so the request must be resubmitted</li> <li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_OPEN</strong> - Registrant identification could not be opened.  Please upload the document again to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_VERIFY</strong> - Unable to initiate verification.  Please upload the document again to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_UNKNOWN_ERROR</strong> - Document was rejected due to an unknown error. For more information, contact customer support</li> <li><strong style='margin-left: 12px;'>UNABLE_TO_RETRIEVE_STATUS</strong> - Unable to retrieve status for the real name verification process.  Retry, if this status persists, contact customer support</li> </ul>",
  }),
})

export type VerificationRealName = Schema.Schema.Type<typeof VerificationRealNameSchema>

export const VerificationsDomainSchema = Schema.Struct({
  domainName: Schema.optionalKey(VerificationDomainNameSchema),
  realName: Schema.optionalKey(VerificationRealNameSchema),
})

export type VerificationsDomain = Schema.Schema.Type<typeof VerificationsDomainSchema>

export const DomainDetailSchema = Schema.Struct({
  authCode: Schema.String.annotate({
    description: 'Authorization code for transferring the Domain',
  }),
  contactAdmin: ContactSchema,
  contactBilling: ContactSchema,
  contactRegistrant: ContactSchema,
  contactTech: ContactSchema,
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date and time when this domain was created' }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this domain was deleted' }),
  ),
  domain: Schema.String.annotate({ description: 'Name of the domain' }),
  domainId: Schema.Number.annotate({ description: 'Unique identifier for this Domain' }),
  expirationProtected: Schema.Boolean.annotate({
    description: 'Whether or not the domain is protected from expiration',
  }),
  expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this domain will expire' }),
  ),
  exposeWhois: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the domain contact details should be shown in the WHOIS',
    }),
  ),
  holdRegistrar: Schema.Boolean.annotate({
    description: 'Whether or not the domain is on-hold by the registrar',
  }),
  locked: Schema.Boolean.annotate({
    description: 'Whether or not the domain is locked to prevent transfers',
  }),
  nameServers: Schema.Array(Schema.String).annotate({
    description: 'Fully-qualified domain names for DNS servers',
  }),
  privacy: Schema.Boolean.annotate({
    description: 'Whether or not the domain has privacy protection',
  }),
  registrarCreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date and time when this domain was created by the registrar',
    }),
  ),
  renewAuto: Schema.Boolean.annotate({
    description: 'Whether or not the domain is configured to automatically renew',
  }),
  renewDeadline: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date the domain must renew on' }),
  status: Schema.String.annotate({
    description:
      "Processing status of the domain<br/><ul>\n<li><strong style='margin-left: 12px;'>ACTIVE</strong> - All is well</li>\n<li><strong style='margin-left: 12px;'>AWAITING*</strong> - System is waiting for the end-user to complete an action</li>\n<li><strong style='margin-left: 12px;'>CANCELLED*</strong> - Domain has been cancelled, and may or may not be reclaimable</li>\n<li><strong style='margin-left: 12px;'>CONFISCATED</strong> - Domain has been confiscated, usually for abuse, chargeback, or fraud</li>\n<li><strong style='margin-left: 12px;'>DISABLED*</strong> - Domain has been disabled</li>\n<li><strong style='margin-left: 12px;'>EXCLUDED*</strong> - Domain has been excluded from Firehose registration</li>\n<li><strong style='margin-left: 12px;'>EXPIRED*</strong> - Domain has expired</li>\n<li><strong style='margin-left: 12px;'>FAILED*</strong> - Domain has failed a required action, and the system is no longer retrying</li>\n<li><strong style='margin-left: 12px;'>HELD*</strong> - Domain has been placed on hold, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>LOCKED*</strong> - Domain has been locked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PARKED*</strong> - Domain has been parked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PENDING*</strong> - Domain is working its way through an automated workflow</li>\n<li><strong style='margin-left: 12px;'>RESERVED*</strong> - Domain is reserved, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>REVERTED</strong> - Domain has been reverted, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>SUSPENDED*</strong> - Domain has been suspended, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>TRANSFERRED*</strong> - Domain has been transferred out</li>\n<li><strong style='margin-left: 12px;'>UNKNOWN</strong> - Domain is in an unknown state</li>\n<li><strong style='margin-left: 12px;'>UNLOCKED*</strong> - Domain has been unlocked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UNPARKED*</strong> - Domain has been unparked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UPDATED*</strong> - Domain ownership has been transferred to another account</li>\n</ul>",
  }),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reseller subaccount shopperid who can manage the domain',
    }),
  ),
  transferAwayEligibleAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this domain is eligible to transfer' }),
  ),
  transferProtected: Schema.Boolean.annotate({
    description: 'Whether or not the domain is protected from transfer',
  }),
  verifications: Schema.optionalKey(VerificationsDomainSchema),
})

export type DomainDetail = Schema.Schema.Type<typeof DomainDetailSchema>

export const DomainDnssecSchema = Schema.Struct({
  algorithm: Schema.Literals([
    'RSAMD5',
    'DH',
    'DSA',
    'RSASHA1',
    'DSA_NSEC3_SHA1',
    'RSASHA1_NSEC3_SHA1',
    'RSASHA256',
    'RSASHA512',
    'ECC_GOST',
    'ECDSAP256SHA256',
    'ECDSAP384SHA384',
    'ED25519',
    'ED448',
    'PRIVATEDNS',
    'PRIVATEOID',
  ]).annotate({
    description:
      "This identifies the cryptographic algorithm used to generate the signature<br/><ul><li><strong style='margin-left: 12px;'>RSAMD5</strong> - [01] DRSA/MD5 </li><li><strong style='margin-left: 12px;'>DSA</strong> - [03] DSA/SHA1</li><li><strong style='margin-left: 12px;'>RSASHA1</strong> - [05] RSA/SHA-1</li><li><strong style='margin-left: 12px;'>DSA_NSEC3_SHA1</strong> - [06] DSA-NSEC3-SHA1</li><li><strong style='margin-left: 12px;'>RSASHA1_NSEC3_SHA1</strong> - [07] RSASHA1-NSEC3-SHA1</li><li><strong style='margin-left: 12px;'>RSASHA256</strong> - [08] RSA/SHA-256</li><li><strong style='margin-left: 12px;'>RSASHA512</strong> - [10] RSA/SHA-512</li><li><strong style='margin-left: 12px;'>ECC_GOST</strong> - [12] GOST R 34.10-2001</li><li><strong style='margin-left: 12px;'>ECDSAP256SHA256</strong> - [13] ECDSA Curve P-256 with SHA-256</li><li><strong style='margin-left: 12px;'>ECDSAP384SHA384</strong> - [14] ECDSA Curve P-384 with SHA-384</li><li><strong style='margin-left: 12px;'>ED25519</strong> - [15] Ed25519</li><li><strong style='margin-left: 12px;'>ED448</strong> - [16] Ed448</li></ul>",
  }),
  digest: Schema.optionalKey(
    Schema.String.annotate({ description: 'The digest is an alpha-numeric value' }),
  ),
  digestType: Schema.optionalKey(
    Schema.Literals(['SHA1', 'SHA256', 'GOST', 'SHA384']).annotate({
      description:
        "This identifies the algorithm used to construct the digest<br/><ul><li><strong style='margin-left: 12px;'>SHA1</strong> - [01] SHA-1</li><li><strong style='margin-left: 12px;'>SHA256</strong> - [02] SHA-256</li><li><strong style='margin-left: 12px;'>GOST</strong> - [03] GOST R 34.11-94</li><li><strong style='margin-left: 12px;'>SHA384</strong> - [04] SHA-384</li></ul>",
    }),
  ),
  flags: Schema.optionalKey(
    Schema.Literals(['ZSK', 'KSK']).annotate({
      description:
        "This identifies the key type; either a Zone-Signing Key or a Key-Signing Key<br/><ul><li><strong style='margin-left: 12px;'>ZSK</strong> - [256] Zone-Signing Key</li><li><strong style='margin-left: 12px;'>KSK</strong> - [257] Key-Signing Key</li></ul>",
    }),
  ),
  keyTag: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(65536)).annotate({
      description:
        'This is an integer value less than 65536 used to identify the DNSSEC record for the domain name.',
    }),
  ),
  maxSignatureLife: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'This specifies the validity period for the signature. The value is expressed in seconds. You can use any integer value larger than zero',
    }),
  ),
  publicKey: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Registries use this value to encrypt DS records. Decryption requires a matching public key',
    }),
  ),
})

export type DomainDnssec = Schema.Schema.Type<typeof DomainDnssecSchema>

export const RenewalDetailsSchema = Schema.Struct({
  currency: Schema.String.check(Schema.isPattern(/^[A-Z][A-Z][A-Z]$/))
    .pipe(Schema.withDecodingDefault(Effect.succeed('USD')))
    .annotate({ description: 'Currency in which the `price` is listed' }),
  price: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Price for the domain renewal excluding taxes or fees',
  }),
  renewable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the domain is eligble for renewal based on status',
    }),
  ),
})

export type RenewalDetails = Schema.Schema.Type<typeof RenewalDetailsSchema>

export const VerificationsDomainV2Schema = Schema.StructWithRest(
  Schema.Struct({
    domainName: Schema.optionalKey(
      Schema.Literals(['APPROVED', 'PENDING', 'REJECTED', 'UNABLE_TO_RETRIEVE_STATUS']).annotate({
        description:
          'Status of the verification of the domain name against a prohibited list maintained by the government',
      }),
    ),
    icann: Schema.optionalKey(
      Schema.Literals(['COMPLETED', 'PENDING', 'UNABLE_TO_RETRIEVE_STATUS']).annotate({
        description:
          "Status of the Icann verification of domain registrant contact by completing email and/or phone verification<br/><ul><li><strong style='margin-left: 12px;'>COMPLETED</strong> - Icann verification has been completed.</li><li><strong style='margin-left: 12px;'>PENDING</strong> - Icann verification has not been completed.</li></ul>",
      }),
    ),
    realName: Schema.optionalKey(
      Schema.Literals([
        'APPROVED',
        'PENDING',
        'REJECTED_DOCUMENT_OUTDATED',
        'REJECTED_EXPIRED_BUSINESS_LICENSE',
        'REJECTED_EXPIRED_ORGANIZATION_CODE',
        'REJECTED_ILLEGIBLE_DOCUMENT_NAME',
        'REJECTED_ILLEGIBLE_IDENTIFICATION',
        'REJECTED_INCOMPLETE_IDENTIFICATION',
        'REJECTED_INCOMPLETE_REGISTRATION_LETTER',
        'REJECTED_INCONSISTENT_IDENTITY_CARD',
        'REJECTED_INCONSISTENT_ORGANIZATION_CODE',
        'REJECTED_INCONSISTENT_REGISTRANT_NAME',
        'REJECTED_INVALID_BUSINESS_LICENSE_OR_ORGANIZATION_CODE',
        'REJECTED_INVALID_DOCUMENT',
        'REJECTED_MISMATCH_BUSINESS_ID',
        'REJECTED_MISMATCH_BUSINESS_NAME',
        'REJECTED_MISMATCH_DOCUMENT_ID',
        'REJECTED_MISMATCH_DOCUMENT_NAME',
        'REJECTED_MISMATCH_DOCUMENT_TYPE',
        'REJECTED_MISMATCH_REGISTRANT_INFO',
        'REJECTED_MISMATCH_REGISTRANT_LOCALITY',
        'REJECTED_MISMATCH_REGISTRANT_NAME',
        'REJECTED_UNABLE_TO_OPEN',
        'REJECTED_UNABLE_TO_VERIFY',
        'REJECTED_UNKNOWN_ERROR',
        'UNABLE_TO_RETRIEVE_STATUS',
      ]).annotate({
        description:
          "Status of the real name verification of an identity by comparing registration data against government issued documents<br/><ul><li><strong style='margin-left: 12px;'>APPROVED</strong> - All is well</li><li><strong style='margin-left: 12px;'>PENDING</strong> - Real name verification is working its way through the workflow</li><li><strong style='margin-left: 12px;'>REJECTED_DOCUMENT_OUTDATED</strong> - Local government verification shows there is a newer version of your document.  Upload the latest version of the document and retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_BUSINESS_LICENSE</strong> - Business license is expired</li><li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_ORGANIZATION_CODE</strong> - Organization code certificate number has expired</li><li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_DOCUMENT_NAME</strong> - There isn’t a clear name on your uploaded document, please upload a different document to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_IDENTIFICATION</strong> - Registrant identification is not clear.  Upload a better image to retry</li><li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_IDENTIFICATION</strong> - Registrant identification is incomplete</li><li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_REGISTRATION_LETTER</strong> - Registration letter is incomplete</li><li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_IDENTITY_CARD</strong> - Provided identity card is inconsistent with the identity card on record</li><li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_ORGANIZATION_CODE</strong> - Provided organization information is inconsistent with the results obtained using the submitted organization code</li><li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_REGISTRANT_NAME</strong> - Name on the registrant identification does not match the name in the system</li><li><strong style='margin-left: 12px;'>REJECTED_INVALID_BUSINESS_LICENSE_OR_ORGANIZATION_CODE</strong> - Your document contains an invalid business license or organization code certificate number</li><li><strong style='margin-left: 12px;'>REJECTED_INVALID_DOCUMENT</strong> - Document is invalid.  Please upload another document to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_ID</strong> - Business id does not match the business id in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_NAME</strong> - Business name does not match the business name in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_ID</strong> - Document id does not match the id in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_NAME</strong> - Document name does not match the name in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_TYPE</strong> - Document type does not match the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_INFO</strong> - The information provided for the registrant does not match the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_LOCALITY</strong> - Registrant region is overseas, but a local identity document was provided</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_NAME</strong> - Registrant name has been changed, so the request must be resubmitted</li><li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_OPEN</strong> - Registrant identification could not be opened.  Please upload the document again to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_VERIFY</strong> - Unable to initiate verification.  Please upload the document again to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_UNKNOWN_ERROR</strong> - Document was rejected due to an unknown error. For more information, contact customer support</li><li><strong style='margin-left: 12px;'>UNABLE_TO_RETRIEVE_STATUS</strong> - Unable to retrieve status for the real name verification process.  Retry, if this status persists, contact customer support</li></ul>",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['domainName', 'icann', 'realName'].includes(key)),
  ),
)

export type VerificationsDomainV2 = Schema.Schema.Type<typeof VerificationsDomainV2Schema>

export const DomainDetailV2Schema = Schema.StructWithRest(
  Schema.Struct({
    actions: Schema.optionalKey(
      Schema.Array(ActionSchema).annotate({
        description: 'List of current actions in progress for this domain',
      }),
    ),
    authCode: Schema.String.annotate({
      description: 'Authorization code for transferring the Domain',
    }),
    contacts: DomainContactsV2Schema,
    createdAt: Schema.String.annotate({
      description: 'Date and time when this domain was created',
    }),
    deletedAt: Schema.optionalKey(
      Schema.String.annotate({ description: 'Date and time when this domain was deleted' }),
    ),
    dnssecRecords: Schema.optionalKey(
      Schema.Array(DomainDnssecSchema).annotate({
        description: 'List of active DNSSEC records for this domain',
      }),
    ),
    domain: Schema.String.annotate({ description: 'Name of the domain' }),
    domainId: Schema.String.annotate({ description: 'Unique identifier for this Domain' }),
    expirationProtected: Schema.Boolean.annotate({
      description: 'Whether or not the domain is protected from expiration',
    }),
    expiresAt: Schema.optionalKey(
      Schema.String.annotate({ description: 'Date and time when this domain will expire' }),
    ),
    holdRegistrar: Schema.Boolean.annotate({
      description: 'Whether or not the domain is on-hold by the registrar',
    }),
    hostnames: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({ description: 'Hostnames owned by the domain' }),
    ),
    locked: Schema.Boolean.annotate({
      description: 'Whether or not the domain is locked to prevent transfers',
    }),
    modifiedAt: Schema.optionalKey(
      Schema.String.annotate({ description: 'Date and time when this domain was last modified' }),
    ),
    nameServers: Schema.Array(Schema.String).annotate({
      description: 'Fully-qualified domain names for DNS servers',
    }),
    privacy: Schema.Boolean.annotate({
      description: 'Whether or not the domain has privacy protection',
    }),
    registrarCreatedAt: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Date and time when this domain was created by the registrar',
      }),
    ),
    registryStatusCodes: Schema.optionalKey(
      Schema.Array(
        Schema.Literals([
          'ADD_PERIOD',
          'AUTO_RENEW_PERIOD',
          'CLIENT_DELETE_PROHIBITED',
          'CLIENT_HOLD',
          'CLIENT_RENEW_PROHIBITED',
          'CLIENT_TRANSFER_PROHIBITED',
          'CLIENT_UPDATE_PROHIBITED',
          'INACTIVE',
          'OK',
          'PENDING_CREATE',
          'PENDING_DELETE',
          'PENDING_RENEW',
          'PENDING_RESTORE',
          'PENDING_TRANSFER',
          'PENDING_UPDATE',
          'REDEMPTION_PERIOD',
          'RENEW_PERIOD',
          'SERVER_DELETE_PROHIBITED',
          'SERVER_HOLD',
          'SERVER_RENEW_PROHIBITED',
          'SERVER_TRANSFER_PROHIBITED',
          'SERVER_UPDATE_PROHIBITED',
          'TRANSFER_PERIOD',
        ]),
      ).annotate({
        description:
          "The current registry status codes of the domain<br/><ul><li><strong style='margin-left: 12px;'>ADD_PERIOD</strong> - This grace period is provided after the initial registration of a domain name.</li><li><strong style='margin-left: 12px;'>AUTO_RENEW_PERIOD</strong> - This grace period is provided after a domain name registration period expires and is extended (renewed) automatically by the registry.</li><li><strong style='margin-left: 12px;'>CLIENT_DELETE_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to delete the domain.</li><li><strong style='margin-left: 12px;'>CLIENT_HOLD</strong> - This status code tells your domain's registry to not activate your domain in the DNS and as a consequence, it will not resolve.</li><li><strong style='margin-left: 12px;'>CLIENT_RENEW_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to renew your domain.</li><li><strong style='margin-left: 12px;'>CLIENT_TRANSFER_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to transfer the domain from your current registrar to another.</li><li><strong style='margin-left: 12px;'>CLIENT_UPDATE_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to update the domain.</li><li><strong style='margin-left: 12px;'>INACTIVE</strong> - This status code indicates that delegation information (name servers) has not been associated with your domain.</li><li><strong style='margin-left: 12px;'>OK</strong> - This is the standard status for a domain, meaning it has no pending operations or prohibitions.</li><li><strong style='margin-left: 12px;'>PENDING_CREATE</strong> - This status code indicates that a request to create your domain has been received and is being processed.</li><li><strong style='margin-left: 12px;'>PENDING_DELETE</strong> - This status code indicates that the domain is either in a redemption period if combined with either REDEMPTION_PERIOD or PENDING_RESTORE, if not combined with these, then indicates that the redemption period for the domain has ended and domain will be be purged and dropped from the registry database.</li><li><strong style='margin-left: 12px;'>PENDING_RENEW</strong> - This status code indicates that a request to renew your domain has been received and is being processed.</li><li><strong style='margin-left: 12px;'>PENDING_RESTORE</strong> - This status code indicates that your registrar has asked the registry to restore your domain that was in REDEMPTION_PERIOD status</li><li><strong style='margin-left: 12px;'>PENDING_TRANSFER</strong> - This status code indicates that a request to transfer your domain to a new registrar has been received and is being processed.</li><li><strong style='margin-left: 12px;'>PENDING_UPDATE</strong> - This status code indicates that a request to update your domain has been received and is being processed.</li><li><strong style='margin-left: 12px;'>REDEMPTION_PERIOD</strong> - This status code indicates that your registrar has asked the registry to delete your domain.</li><li><strong style='margin-left: 12px;'>RENEW_PERIOD</strong> - This grace period is provided after a domain name registration period is explicitly extended (renewed) by the registrar.</li><li><strong style='margin-left: 12px;'>SERVER_DELETE_PROHIBITED</strong> - This status code prevents your domain from being deleted. </li><li><strong style='margin-left: 12px;'>SERVER_HOLD</strong> - This status code is set by your domain's Registry Operator. Your domain is not activated in the DNS.</li><li><strong style='margin-left: 12px;'>SERVER_RENEW_PROHIBITED</strong> - This status code indicates your domain's Registry Operator will not allow your registrar to renew your domain.</li><li><strong style='margin-left: 12px;'>SERVER_TRANSFER_PROHIBITED</strong> - This status code prevents your domain from being transferred from your current registrar to another. </li><li><strong style='margin-left: 12px;'>SERVER_UPDATE_PROHIBITED</strong> - This status code locks your domain preventing it from being updated.</li><li><strong style='margin-left: 12px;'>TRANSFER_PERIOD</strong> - This grace period is provided after the successful transfer of a domain name from one registrar to another. </li></ul>",
      }),
    ),
    renewAuto: Schema.Boolean.annotate({
      description: 'Whether or not the domain is configured to automatically renew',
    }),
    renewDeadline: Schema.String.annotate({ description: 'Date the domain must renew on' }),
    renewal: Schema.optionalKey(RenewalDetailsSchema),
    status: Schema.Literals([
      'ACTIVE',
      'CANCELLED',
      'DELETED_REDEEMABLE',
      'EXPIRED',
      'FAILED',
      'LOCKED_REGISTRAR',
      'PARKED',
      'HELD_REGISTRAR',
      'OWNERSHIP_CHANGED',
      'PENDING_TRANSFER',
      'PENDING_REGISTRATION',
      'REPOSSESSED',
      'SUSPENDED',
      'TRANSFERRED',
    ]).annotate({
      description:
        "The current status of the domain<br/><ul><li><strong style='margin-left: 12px;'>ACTIVE</strong> - Domain has been registered and is active.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - Domain has been cancelled by the user or system, and is not be reclaimable.</li><li><strong style='margin-left: 12px;'>DELETED_REDEEMABLE</strong> - Domain is deleted but is redeemable.</li><li><strong style='margin-left: 12px;'>EXPIRED</strong> - Domain has expired.</li><li><strong style='margin-left: 12px;'>FAILED</strong> - Domain registration or transfer error.</li><li><strong style='margin-left: 12px;'>LOCKED_REGISTRAR</strong> - Domain is locked at the registrar - this is usually the result of a spam, abuse, etc.</li><li><strong style='margin-left: 12px;'>PARKED</strong> - Domain has been parked.</li><li><strong style='margin-left: 12px;'>HELD_REGISTRAR</strong> - Domain is held at the registrar and cannot be transferred or modified - this is usually the result of a dispute.</li><li><strong style='margin-left: 12px;'>OWNERSHIP_CHANGED</strong> - Domain has been moved to another account.</li><li><strong style='margin-left: 12px;'>PENDING_TRANSFER</strong> - Domain transfer has been requested and is pending the transfer process.</li><li><strong style='margin-left: 12px;'>PENDING_REGISTRATION</strong> - Domain is pending setup at the registry.</li><li><strong style='margin-left: 12px;'>REPOSSESSED</strong> - Domain has been confiscated - this is usually the result of a chargeback, fraud, abuse, etc.).</li><li><strong style='margin-left: 12px;'>SUSPENDED</strong> - Domain is in violation and has been suspended.</li><li><strong style='margin-left: 12px;'>TRANSFERRED</strong> - Domain has been transferred to another registrar.</li></ul>",
    }),
    subaccountId: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Reseller subaccount shopperid who can manage the domain',
      }),
    ),
    transferAwayEligibleAt: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Date and time when this domain is eligible to transfer',
      }),
    ),
    transferProtected: Schema.Boolean.annotate({
      description: 'Whether or not the domain is protected from transfer',
    }),
    verifications: Schema.optionalKey(VerificationsDomainV2Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'actions',
        'authCode',
        'contacts',
        'createdAt',
        'deletedAt',
        'dnssecRecords',
        'domain',
        'domainId',
        'expirationProtected',
        'expiresAt',
        'holdRegistrar',
        'hostnames',
        'locked',
        'modifiedAt',
        'nameServers',
        'privacy',
        'registrarCreatedAt',
        'registryStatusCodes',
        'renewAuto',
        'renewDeadline',
        'renewal',
        'status',
        'subaccountId',
        'transferAwayEligibleAt',
        'transferProtected',
        'verifications',
      ].includes(key),
    ),
  ),
)

export type DomainDetailV2 = Schema.Schema.Type<typeof DomainDetailV2Schema>

export const DomainForwardingMaskSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A short description of your website to display in search engine results.',
    }),
  ),
  keywords: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A list of comma-separated keywords that describes the content and purpose of your website.',
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Displays at the top of the browser window and in search results.',
    }),
  ),
})

export type DomainForwardingMask = Schema.Schema.Type<typeof DomainForwardingMaskSchema>

export const DomainForwardingSchema = Schema.Struct({
  fqdn: Schema.String.annotate({
    description:
      'The fqdn (domain or sub domain) to forward (ex somedomain.com or sub.somedomain.com)',
  }),
  mask: Schema.optionalKey(DomainForwardingMaskSchema),
  type: Schema.Literals(['MASKED', 'REDIRECT_PERMANENT', 'REDIRECT_TEMPORARY'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('REDIRECT_PERMANENT')))
    .annotate({
      description:
        "The type of fowarding to implement<br/><ul><li><strong style='margin-left: 12px;'>MASKED</strong> - Prevents the forwarded domain or subdomain URL from displaying in the browser's address bar.</li><li><strong style='margin-left: 12px;'>REDIRECT_PERMANENT*</strong> - Redirects to the url you specified in the forwardTo field using a `301 Moved Permanently` HTTP response. The HTTP 301 response code tells user-agents (including search engines) that the location has permanently moved.</li><li><strong style='margin-left: 12px;'>REDIRECT_TEMPORARY</strong> - Redirects to the url you specified in the forwardTo field using a `302 Found` HTTP response. The HTTP 302 response code tells user-agents (including search engines) that the location has temporarily moved.</li></ul>",
    }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'Forwards http(s) traffic to this destination url (ex. http://www.somedomain.com/)',
  }),
})

export type DomainForwarding = Schema.Schema.Type<typeof DomainForwardingSchema>

export const DomainForwardingCreateSchema = Schema.Struct({
  mask: Schema.optionalKey(DomainForwardingMaskSchema),
  type: Schema.Literals(['MASKED', 'REDIRECT_PERMANENT', 'REDIRECT_TEMPORARY'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('REDIRECT_PERMANENT')))
    .annotate({
      description:
        "The type of fowarding to implement<br/><ul><li><strong style='margin-left: 12px;'>MASKED</strong> - Prevents the forwarded domain or subdomain URL from displaying in the browser's address bar.</li><li><strong style='margin-left: 12px;'>REDIRECT_PERMANENT*</strong> - Redirects to the url you specified in the forwardTo field using a `301 Moved Permanently` HTTP response. The HTTP 301 response code tells user-agents (including search engines) that the location has permanently moved.</li><li><strong style='margin-left: 12px;'>REDIRECT_TEMPORARY</strong> - Redirects to the url you specified in the forwardTo field using a `302 Found` HTTP response. The HTTP 302 response code tells user-agents (including search engines) that the location has temporarily moved.</li></ul>",
    }),
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description:
      'Forwards http(s) traffic to this destination url (ex. http://www.somedomain.com/)',
  }),
})

export type DomainForwardingCreate = Schema.Schema.Type<typeof DomainForwardingCreateSchema>

export const DomainNotificationSchema = Schema.Struct({
  addedAt: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'The date the notification was added',
  }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The notification data for the given type as specifed by GET /v2/customers/{customerId}/domains/notifications/schema',
    }),
  ),
  notificationId: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description:
      'The notification ID to be used in POST /v2/customers/{customerId}/domains/notifications to acknowledge the notification',
  }),
  requestId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A client provided identifier (via X-Request-Id header) indicating the request this notification is for',
    }),
  ),
  resource: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed(''))).annotate({
    description: 'The resource the notification pertains to.',
  }),
  resourceType: Schema.Literals(['CONTACT', 'DOMAIN', 'HOST']).annotate({
    description: 'The type of resource the notification relates to',
  }),
  status: Schema.Literals(['AWAITING', 'CANCELLED', 'FAILED', 'PENDING', 'SUCCESS']).annotate({
    description: 'The resulting status of the action.',
  }),
  type: Schema.Literals([
    'AUTH_CODE_PURCHASE',
    'AUTH_CODE_REGENERATE',
    'AUTO_RENEWAL',
    'BACKORDER',
    'BACKORDER_PURCHASE',
    'BACKORDER_DELETE',
    'BACKORDER_UPDATE',
    'CONTACT_CREATE',
    'CONTACT_DELETE',
    'CONTACT_UPDATE',
    'DNS_VERIFICATION',
    'DNSSEC_CREATE',
    'DNSSEC_DELETE',
    'DOMAIN_DELETE',
    'DOMAIN_UPDATE',
    'DOMAIN_UPDATE_CONTACTS',
    'DOMAIN_UPDATE_NAME_SERVERS',
    'EXPIRY',
    'HOST_CREATE',
    'HOST_DELETE',
    'ICANN_VERIFICATION',
    'MIGRATE',
    'MIGRATE_IN',
    'PREMIUM',
    'PRIVACY_PURCHASE',
    'PRIVACY_DELETE',
    'REDEEM',
    'REGISTER',
    'RENEW',
    'RENEW_UNDO',
    'TRADE',
    'TRADE_CANCEL',
    'TRADE_PURCHASE',
    'TRADE_PURCHASE_AUTH_TEXT_MESSAGE',
    'TRADE_RESEND_AUTH_EMAIL',
    'TRANSFER',
    'TRANSFER_IN',
    'TRANSFER_IN_CANCEL',
    'TRANSFER_OUT',
    'TRANSFER_OUT_ACCEPT',
    'TRANSFER_OUT_REJECT',
    'TRANSFER_OUT_REQUESTED',
    'TRANSIT',
  ]).annotate({ description: 'The type of action the notification relates to' }),
})

export type DomainNotification = Schema.Schema.Type<typeof DomainNotificationSchema>

export const DomainNotificationTypeSchema = Schema.Struct({
  type: Schema.Literals([
    'AUTH_CODE_PURCHASE',
    'AUTH_CODE_REGENERATE',
    'AUTO_RENEWAL',
    'BACKORDER',
    'BACKORDER_PURCHASE',
    'BACKORDER_DELETE',
    'BACKORDER_UPDATE',
    'CONTACT_CREATE',
    'CONTACT_DELETE',
    'CONTACT_UPDATE',
    'DNS_VERIFICATION',
    'DNSSEC_CREATE',
    'DNSSEC_DELETE',
    'DOMAIN_DELETE',
    'DOMAIN_UPDATE',
    'DOMAIN_UPDATE_CONTACTS',
    'DOMAIN_UPDATE_NAME_SERVERS',
    'EXPIRY',
    'HOST_CREATE',
    'HOST_DELETE',
    'ICANN_VERIFICATION',
    'MIGRATE',
    'MIGRATE_IN',
    'PREMIUM',
    'PRIVACY_PURCHASE',
    'PRIVACY_DELETE',
    'REDEEM',
    'REGISTER',
    'RENEW',
    'RENEW_UNDO',
    'TRADE',
    'TRADE_CANCEL',
    'TRADE_PURCHASE',
    'TRADE_PURCHASE_AUTH_TEXT_MESSAGE',
    'TRADE_RESEND_AUTH_EMAIL',
    'TRANSFER',
    'TRANSFER_IN',
    'TRANSFER_IN_CANCEL',
    'TRANSFER_OUT',
    'TRANSFER_OUT_ACCEPT',
    'TRANSFER_OUT_REJECT',
    'TRANSFER_OUT_REQUESTED',
    'TRANSIT',
  ]).annotate({ description: 'The notification type' }),
})

export type DomainNotificationType = Schema.Schema.Type<typeof DomainNotificationTypeSchema>

export const DomainPurchaseSchema = Schema.Struct({
  consent: ConsentSchema,
  contactAdmin: Schema.optionalKey(ContactSchema),
  contactBilling: Schema.optionalKey(ContactSchema),
  contactRegistrant: Schema.optionalKey(ContactSchema),
  contactTech: Schema.optionalKey(ContactSchema),
  domain: Schema.String.annotate({
    description:
      'For internationalized domain names with non-ascii characters, the domain name is converted to punycode before format and pattern validation rules are checked',
  }),
  nameServers: Schema.optionalKey(Schema.Array(Schema.String)),
  period: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
  privacy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  renewAuto: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
})

export type DomainPurchase = Schema.Schema.Type<typeof DomainPurchaseSchema>

export const DomainPurchaseResponseSchema = Schema.Struct({
  currency: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('USD'))).annotate({
    description: 'Currency in which the `total` is listed',
  }),
  itemCount: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number items included in the order',
  }),
  orderId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'Unique identifier of the order processed to purchase the domain' }),
  total: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Total cost of the domain and any selected add-ons',
  }),
})

export type DomainPurchaseResponse = Schema.Schema.Type<typeof DomainPurchaseResponseSchema>

export const DomainRedeemV2Schema = Schema.StructWithRest(
  Schema.Struct({ consent: ConsentRedemptionSchema }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['consent'].includes(key))))

export type DomainRedeemV2 = Schema.Schema.Type<typeof DomainRedeemV2Schema>

export const DomainRenewSchema = Schema.Struct({
  period: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10),
    ).annotate({
      description:
        'Number of years to extend the Domain. Must not exceed maximum for TLD. When omitted, defaults to `period` specified during original purchase',
    }),
  ),
})

export type DomainRenew = Schema.Schema.Type<typeof DomainRenewSchema>

export const DomainSuggestionSchema = Schema.Struct({
  domain: Schema.String.annotate({ description: 'Suggested domain name' }),
})

export type DomainSuggestion = Schema.Schema.Type<typeof DomainSuggestionSchema>

export const DomainSummarySchema = Schema.Struct({
  authCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Authorization code for transferring the Domain' }),
  ),
  contactAdmin: Schema.optionalKey(ContactSchema),
  contactBilling: Schema.optionalKey(ContactSchema),
  contactRegistrant: ContactSchema,
  contactTech: Schema.optionalKey(ContactSchema),
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date and time when this domain was created' }),
  deletedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this domain was deleted' }),
  ),
  domain: Schema.String.annotate({ description: 'Name of the domain' }),
  domainId: Schema.Number.annotate({ description: 'Unique identifier for this Domain' }),
  expirationProtected: Schema.Boolean.annotate({
    description: 'Whether or not the domain is protected from expiration',
  }),
  expires: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this domain will expire' }),
  ),
  exposeWhois: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the domain contact details should be shown in the WHOIS',
    }),
  ),
  holdRegistrar: Schema.Boolean.annotate({
    description: 'Whether or not the domain is on-hold by the registrar',
  }),
  locked: Schema.Boolean.annotate({
    description: 'Whether or not the domain is locked to prevent transfers',
  }),
  nameServers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Fully-qualified domain names for DNS servers',
    }),
  ),
  privacy: Schema.Boolean.annotate({
    description: 'Whether or not the domain has privacy protection',
  }),
  registrarCreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Date and time when this domain was created by the registrar',
    }),
  ),
  renewAuto: Schema.Boolean.annotate({
    description: 'Whether or not the domain is configured to automatically renew',
  }),
  renewDeadline: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'Date the domain must renew on' }),
  renewable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the domain is eligble for renewal based on status',
    }),
  ),
  status: Schema.String.annotate({
    description:
      "Processing status of the domain<br/><ul>\n<li><strong style='margin-left: 12px;'>ACTIVE</strong> - All is well</li>\n<li><strong style='margin-left: 12px;'>AWAITING*</strong> - System is waiting for the end-user to complete an action</li>\n<li><strong style='margin-left: 12px;'>CANCELLED*</strong> - Domain has been cancelled, and may or may not be reclaimable</li>\n<li><strong style='margin-left: 12px;'>CONFISCATED</strong> - Domain has been confiscated, usually for abuse, chargeback, or fraud</li>\n<li><strong style='margin-left: 12px;'>DISABLED*</strong> - Domain has been disabled</li>\n<li><strong style='margin-left: 12px;'>EXCLUDED*</strong> - Domain has been excluded from Firehose registration</li>\n<li><strong style='margin-left: 12px;'>EXPIRED*</strong> - Domain has expired</li>\n<li><strong style='margin-left: 12px;'>FAILED*</strong> - Domain has failed a required action, and the system is no longer retrying</li>\n<li><strong style='margin-left: 12px;'>HELD*</strong> - Domain has been placed on hold, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>LOCKED*</strong> - Domain has been locked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PARKED*</strong> - Domain has been parked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PENDING*</strong> - Domain is working its way through an automated workflow</li>\n<li><strong style='margin-left: 12px;'>RESERVED*</strong> - Domain is reserved, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>REVERTED</strong> - Domain has been reverted, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>SUSPENDED*</strong> - Domain has been suspended, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>TRANSFERRED*</strong> - Domain has been transferred out</li>\n<li><strong style='margin-left: 12px;'>UNKNOWN</strong> - Domain is in an unknown state</li>\n<li><strong style='margin-left: 12px;'>UNLOCKED*</strong> - Domain has been unlocked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UNPARKED*</strong> - Domain has been unparked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UPDATED*</strong> - Domain ownership has been transferred to another account</li>\n</ul>",
  }),
  transferAwayEligibleAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Date and time when this domain is eligible to transfer' }),
  ),
  transferProtected: Schema.Boolean.annotate({
    description: 'Whether or not the domain is protected from transfer',
  }),
})

export type DomainSummary = Schema.Schema.Type<typeof DomainSummarySchema>

export const DomainTransferInSchema = Schema.Struct({
  authCode: Schema.String.annotate({
    description: 'Authorization code from registrar for transferring a domain',
  }),
  consent: ConsentSchema,
  contactAdmin: Schema.optionalKey(ContactSchema),
  contactBilling: Schema.optionalKey(ContactSchema),
  contactRegistrant: Schema.optionalKey(ContactSchema),
  contactTech: Schema.optionalKey(ContactSchema),
  period: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(10),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Can be more than 1 but no more than 10 years total including current registration length',
    }),
  privacy: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description: 'Whether or not privacy has been requested',
  }),
  renewAuto: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Whether or not the domain should be configured to automatically renew',
  }),
})

export type DomainTransferIn = Schema.Schema.Type<typeof DomainTransferInSchema>

export const DomainUpdateSchema = Schema.Struct({
  consent: Schema.optionalKey(ConsentDomainUpdateSchema),
  exposeWhois: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the domain contact details should be shown in the WHOIS',
    }),
  ),
  locked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the domain should be locked to prevent transfers',
    }),
  ),
  nameServers: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description: 'Fully-qualified domain names for Name Servers to associate with the domain',
    }),
  ),
  renewAuto: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether or not the domain should be configured to automatically renew',
    }),
  ),
  subaccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Reseller subaccount shopperid who can manage the domain',
    }),
  ),
})

export type DomainUpdate = Schema.Schema.Type<typeof DomainUpdateSchema>

export const DomainsContactsBulkSchema = Schema.Struct({
  contactAdmin: Schema.optionalKey(ContactSchema),
  contactBilling: Schema.optionalKey(ContactSchema),
  contactPresence: Schema.optionalKey(ContactSchema),
  contactRegistrant: Schema.optionalKey(ContactSchema),
  contactTech: Schema.optionalKey(ContactSchema),
  domains: Schema.Array(Schema.String).annotate({
    description:
      'An array of domain names to be validated against. Alternatively, you can specify the extracted tlds. However, full domain names are required if the tld is `uk`',
  }),
  entityType: Schema.optionalKey(
    Schema.Literals([
      'ABORIGINAL',
      'ASSOCIATION',
      'CITIZEN',
      'CORPORATION',
      'EDUCATIONAL',
      'GOVERNMENT',
      'HOSPITAL',
      'INDIAN_BAND',
      'LEGAL_REPRESENTATIVE',
      'LIBRARY_ARCHIVE_MUSEUM',
      'MARK_REGISTERED',
      'MARK_TRADE',
      'PARTNERSHIP',
      'POLITICAL_PARTY',
      'RESIDENT_PERMANENT',
      'TRUST',
      'UNION',
    ]).annotate({ description: 'Canadian Presence Requirement (CA)' }),
  ),
})

export type DomainsContactsBulk = Schema.Schema.Type<typeof DomainsContactsBulkSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorFieldDomainContactsValidateSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  domains: Schema.Array(Schema.String).annotate({
    description:
      'An array of domain names the error is for. If tlds are specified in the request, `domains` will contain tlds. For example, if `domains` in request is ["test1.com", "test2.uk", "net"], and the field is invalid for com and net, then one of the `fields` in response will have ["test1.com", "net"] as `domains`',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: Schema.String.annotate({
    description:
      '1) JSONPath referring to the field within the data containing an error<br/>or<br/>2) JSONPath referring to an object containing an error',
  }),
  pathRelated: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'JSONPath referring to the field on the object referenced by `path` containing an error',
    }),
  ),
})

export type ErrorFieldDomainContactsValidate = Schema.Schema.Type<
  typeof ErrorFieldDomainContactsValidateSchema
>

export const ErrorDomainContactsValidateSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldDomainContactsValidateSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
  stack: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Stack trace indicating where the error occurred.<br/>NOTE: This attribute <strong>MAY</strong> be included for Development and Test environments. However, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
    }),
  ),
})

export type ErrorDomainContactsValidate = Schema.Schema.Type<
  typeof ErrorDomainContactsValidateSchema
>

export const ErrorLimitSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: Schema.optionalKey(
    Schema.Array(ErrorFieldSchema).annotate({
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: Schema.Number.check(Schema.isInt()).annotate({
    description: 'Number of seconds to wait before attempting a similar request',
  }),
})

export type ErrorLimit = Schema.Schema.Type<typeof ErrorLimitSchema>

export const JsonDataTypeSchema = Schema.StructWithRest(
  Schema.Struct({
    format: Schema.optionalKey(Schema.String),
    pattern: Schema.optionalKey(Schema.String),
    type: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['$ref'].every((key) => key in input)))

export type JsonDataType = Schema.Schema.Type<typeof JsonDataTypeSchema>

export const JsonPropertySchema = Schema.StructWithRest(
  Schema.Struct({
    defaultValue: Schema.optionalKey(Schema.String),
    format: Schema.optionalKey(Schema.String),
    items: Schema.optionalKey(Schema.Struct({})),
    maxItems: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    maximum: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    minItems: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    minimum: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    pattern: Schema.optionalKey(Schema.String),
    required: Schema.Boolean,
    type: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => ['$ref'].every((key) => key in input)))

export type JsonProperty = Schema.Schema.Type<typeof JsonPropertySchema>

type JsonSchemaType = {
  id: string
  models: { [key: string]: unknown }
  properties: { [key: string]: unknown }
  required: readonly string[]
}

export const JsonSchemaSchema: Schema.Codec<JsonSchemaType, unknown> = Schema.Struct({
  id: Schema.String,
  models: Schema.Struct({}),
  properties: Schema.Struct({}),
  required: Schema.Array(Schema.String),
})

export type JsonSchema = Schema.Schema.Type<typeof JsonSchemaSchema>

export const LegalAgreementSchema = Schema.Struct({
  agreementKey: Schema.String.annotate({
    description: 'Unique identifier for the legal agreement',
  }),
  content: Schema.String.annotate({
    description: 'Contents of the legal agreement, suitable for embedding',
  }),
  title: Schema.String.annotate({ description: 'Title of the legal agreement' }),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'URL to a page containing the legal agreement',
    }),
  ),
})

export type LegalAgreement = Schema.Schema.Type<typeof LegalAgreementSchema>

export const MaintenanceSchema = Schema.StructWithRest(
  Schema.Struct({
    createdAt: Schema.String.annotate({
      description: 'Date and time (UTC) when this maintenance was created',
    }),
    endsAt: Schema.String.annotate({
      description: 'Date and time (UTC) when this maintenance will complete',
    }),
    environment: Schema.Literals(['OTE', 'PRODUCTION']).annotate({
      description:
        "The environment on which the maintenance will be performed<br/><ul><li><strong style='margin-left: 12px;'>OTE</strong> - The Operational Testing Environment.</li><li><strong style='margin-left: 12px;'>PRODUCTION</strong> - The Live Production Environment.</li></ul>",
    }),
    maintenanceId: Schema.String.annotate({
      description: 'The identifier for the system maintenance',
    }),
    modifiedAt: Schema.String.annotate({
      description: 'Date and time (UTC) when this maintenance was last modified',
    }),
    reason: Schema.Literals(['EMERGENCY', 'PLANNED']).annotate({
      description:
        "The reason for the maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>EMERGENCY</strong> - Unexpected Emergency maintenance.</li><li><strong style='margin-left: 12px;'>PLANNED</strong> - Planned system maintenance.</li></ul>",
    }),
    startsAt: Schema.String.annotate({
      description: 'Date and time (UTC) when this maintenance will start',
    }),
    status: Schema.Literals(['ACTIVE', 'CANCELLED']).annotate({
      description:
        "The status of maintenance<br/><ul><li><strong style='margin-left: 12px;'>ACTIVE</strong> - The upcoming maintenance is active.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - The upcoming maintenance has been cancelled.</li></ul>",
    }),
    summary: Schema.String.annotate({
      description: 'A brief description of what is being performed',
    }),
    tlds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of tlds that are in maintenance.  Generally only applies when `type` is REGISTRY',
      }),
    ),
    type: Schema.Literals(['API', 'REGISTRY', 'UI']).annotate({
      description:
        "The type of maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>API</strong> - Programmatic Api components.</li><li><strong style='margin-left: 12px;'>REGISTRY</strong> - The underlying Registry providing the tld(s).</li><li><strong style='margin-left: 12px;'>UI</strong> - User Interface components.</li></ul>",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'createdAt',
        'endsAt',
        'environment',
        'maintenanceId',
        'modifiedAt',
        'reason',
        'startsAt',
        'status',
        'summary',
        'tlds',
        'type',
      ].includes(key),
    ),
  ),
)

export type Maintenance = Schema.Schema.Type<typeof MaintenanceSchema>

export const MaintenanceSystemSchema = Schema.StructWithRest(
  Schema.Struct({
    impact: Schema.Array(
      Schema.Literals(['DELAYED', 'DOWN', 'NON_AUTHORITATIVE', 'PARTIAL']),
    ).annotate({
      description:
        "The impact of the maintenance to the system<br/><ul><li><strong style='margin-left: 12px;'>DELAYED</strong> - This response generally applies to systems where the request is queued up and processed once the system is back online.</li><li><strong style='margin-left: 12px;'>DOWN</strong> - The system will be entirely offline; errors are expected.</li><li><strong style='margin-left: 12px;'>NON_AUTHORITATIVE</strong> - This response generally applies to DOMAIN_CHECKS and DOMAIN_MANAGEMENT `system` values where a cached answer will be supplied.</li><li><strong style='margin-left: 12px;'>PARTIAL</strong> - The system will experience partial feature outages; some errors are expected.</li></ul>",
    }),
    name: Schema.Literals([
      'DOMAIN_CHECKS',
      'DOMAIN_MANAGEMENT',
      'DOMAIN_REGISTRATION',
      'DOMAIN_REGISTRATION_DATA',
      'DOMAIN_RESOLUTION',
      'RESELLER_ADMIN_PORTAL',
      'RESELLER_STOREFRONT',
    ]).annotate({
      description:
        "The name of the system affected by the maintenance<br/><ul><li><strong style='margin-left: 12px;'>DOMAIN_CHECKS</strong> - Refers to domain availability checks.</li><li><strong style='margin-left: 12px;'>DOMAIN_MANAGEMENT</strong> - Refers to domain management options including various update options on the domain, contacts, records, etc.</li><li><strong style='margin-left: 12px;'>DOMAIN_REGISTRATION</strong> - Refers to domain registrations, renewals, transfers.</li><li><strong style='margin-left: 12px;'>DOMAIN_REGISTRATION_DATA</strong> - Refers to RDAP and WHOIS Service queries for domains.</li><li><strong style='margin-left: 12px;'>DOMAIN_RESOLUTION</strong> - Refers to DNS resolution for domains.</li><li><strong style='margin-left: 12px;'>RESELLER_ADMIN_PORTAL</strong> - Refers to Admin portals to manage the reseller account and settings.</li><li><strong style='margin-left: 12px;'>RESELLER_STOREFRONT</strong> - Refers to the Reseller Storefront features (Standard and Custom).</li></ul>",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) => Object.keys(input).every((key) => ['impact', 'name'].includes(key))),
)

export type MaintenanceSystem = Schema.Schema.Type<typeof MaintenanceSystemSchema>

export const MaintenanceDetailSchema = Schema.StructWithRest(
  Schema.Struct({
    createdAt: Schema.String.annotate({
      description: 'Date and time (UTC) when this maintenance was created',
    }),
    endsAt: Schema.String.annotate({
      description: 'Date and time (UTC) when this maintenance will complete',
    }),
    environment: Schema.Literals(['OTE', 'PRODUCTION']).annotate({
      description:
        "The environment on which the maintenance will be performed<br/><ul><li><strong style='margin-left: 12px;'>OTE</strong> - The Operational Testing Environment.</li><li><strong style='margin-left: 12px;'>PRODUCTION</strong> - The Live Production Environment.</li></ul>",
    }),
    maintenanceId: Schema.String.annotate({
      description: 'The identifier for the system maintenance',
    }),
    modifiedAt: Schema.String.annotate({
      description: 'Date and time (UTC) when this maintenance was last modified',
    }),
    reason: Schema.Literals(['EMERGENCY', 'PLANNED']).annotate({
      description:
        "The reason for the maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>EMERGENCY</strong> - Unexpected Emergency maintenance.</li><li><strong style='margin-left: 12px;'>PLANNED</strong> - Planned system maintenance.</li></ul>",
    }),
    startsAt: Schema.String.annotate({
      description: 'Date and time (UTC) when this maintenance will start',
    }),
    status: Schema.Literals(['ACTIVE', 'CANCELLED']).annotate({
      description:
        "The status of maintenance<br/><ul><li><strong style='margin-left: 12px;'>ACTIVE</strong> - The upcoming maintenance is active.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - The upcoming maintenance has been cancelled.</li></ul>",
    }),
    summary: Schema.String.annotate({
      description: 'A brief description of what is being performed',
    }),
    systems: Schema.optionalKey(
      Schema.Array(MaintenanceSystemSchema).annotate({
        description: 'List of systems that are impacted by the maintenance.',
      }),
    ),
    tlds: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of tlds that are in maintenance.  Generally only applies when `type` is REGISTRY',
      }),
    ),
    type: Schema.Literals(['API', 'REGISTRY', 'UI']).annotate({
      description:
        "The type of maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>API</strong> - Programmatic Api components.</li><li><strong style='margin-left: 12px;'>REGISTRY</strong> - The underlying Registry providing the tld(s).</li><li><strong style='margin-left: 12px;'>UI</strong> - User Interface components.</li></ul>",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'createdAt',
        'endsAt',
        'environment',
        'maintenanceId',
        'modifiedAt',
        'reason',
        'startsAt',
        'status',
        'summary',
        'systems',
        'tlds',
        'type',
      ].includes(key),
    ),
  ),
)

export type MaintenanceDetail = Schema.Schema.Type<typeof MaintenanceDetailSchema>

export const PrivacyPurchaseSchema = Schema.Struct({ consent: ConsentSchema })

export type PrivacyPurchase = Schema.Schema.Type<typeof PrivacyPurchaseSchema>

export const RealNameValidationSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals([
      'APPROVED',
      'PENDING',
      'PENDING_ASSOCIATION_WITH_DOMAIN',
      'PENDING_SUBMISSION_TO_VERIFICATION_SERVICE',
      'PENDING_VERIFICATION_SERVICE_REPLY',
      'PENDING_SUBMISSION_TO_REGISTRY',
      'PENDING_REGISTRY_REPLY',
      'PENDING_DOMAIN_UPDATE',
      'REJECTED',
    ]),
  ),
})

export type RealNameValidation = Schema.Schema.Type<typeof RealNameValidationSchema>

export const TldSummarySchema = Schema.Struct({
  name: Schema.String.annotate({ description: 'Name of the top-level domain' }),
  type: Schema.Literals(['COUNTRY_CODE', 'GENERIC'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('GENERIC')))
    .annotate({ description: 'Type of the top-level domain' }),
})

export type TldSummary = Schema.Schema.Type<typeof TldSummarySchema>

export const DomainSchema = Schema.Struct({ id: Schema.optionalKey(Schema.Number) })

export type Domain = Schema.Schema.Type<typeof DomainSchema>

export const DomainPurchaseRequestBody = {
  content: {
    'application/json': { schema: DomainPurchaseSchema },
    'application/xml': { schema: DomainPurchaseSchema },
    'text/xml': { schema: DomainPurchaseSchema },
  },
  description:
    'An instance document expected to match the JSON schema returned by `./schema/{tld}`',
  required: true,
}

export const getV1DomainsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      statuses: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'ACTIVE',
                'AWAITING_CLAIM_ACK',
                'AWAITING_DOCUMENT_AFTER_TRANSFER',
                'AWAITING_DOCUMENT_AFTER_UPDATE_ACCOUNT',
                'AWAITING_DOCUMENT_UPLOAD',
                'AWAITING_FAILED_TRANSFER_WHOIS_PRIVACY',
                'AWAITING_PAYMENT',
                'AWAITING_RENEWAL_TRANSFER_IN_COMPLETE',
                'AWAITING_TRANSFER_IN_ACK',
                'AWAITING_TRANSFER_IN_AUTH',
                'AWAITING_TRANSFER_IN_AUTO',
                'AWAITING_TRANSFER_IN_WHOIS',
                'AWAITING_TRANSFER_IN_WHOIS_FIX',
                'AWAITING_VERIFICATION_ICANN',
                'AWAITING_VERIFICATION_ICANN_MANUAL',
                'CANCELLED',
                'CANCELLED_HELD',
                'CANCELLED_REDEEMABLE',
                'CANCELLED_TRANSFER',
                'CONFISCATED',
                'DISABLED_SPECIAL',
                'EXCLUDED_INVALID_CLAIM_FIREHOSE',
                'EXPIRED_REASSIGNED',
                'FAILED_BACKORDER_CAPTURE',
                'FAILED_DROP_IMMEDIATE_THEN_ADD',
                'FAILED_PRE_REGISTRATION',
                'FAILED_REDEMPTION',
                'FAILED_REDEMPTION_REPORT',
                'FAILED_REGISTRATION',
                'FAILED_REGISTRATION_FIREHOSE',
                'FAILED_RESTORATION_REDEMPTION_MOCK',
                'FAILED_SETUP',
                'FAILED_TRANSFER_IN',
                'FAILED_TRANSFER_IN_BAD_STATUS',
                'FAILED_TRANSFER_IN_REGISTRY',
                'HELD_COURT_ORDERED',
                'HELD_DISPUTED',
                'HELD_EXPIRATION_PROTECTION',
                'HELD_EXPIRED_REDEMPTION_MOCK',
                'HELD_REGISTRAR_ADD',
                'HELD_REGISTRAR_REMOVE',
                'HELD_SHOPPER',
                'HELD_TEMPORARY',
                'LOCKED_ABUSE',
                'LOCKED_COPYRIGHT',
                'LOCKED_REGISTRY',
                'LOCKED_SUPER',
                'PARKED_AND_HELD',
                'PARKED_EXPIRED',
                'PARKED_VERIFICATION_ICANN',
                'PENDING_ABORT_CANCEL_SETUP',
                'PENDING_AGREEMENT_PRE_REGISTRATION',
                'PENDING_APPLY_RENEWAL_CREDITS',
                'PENDING_BACKORDER_CAPTURE',
                'PENDING_BLOCKED_REGISTRY',
                'PENDING_CANCEL_REGISTRANT_PROFILE',
                'PENDING_COMPLETE_REDEMPTION_WITHOUT_RECEIPT',
                'PENDING_COMPLETE_REGISTRANT_PROFILE',
                'PENDING_COO',
                'PENDING_COO_COMPLETE',
                'PENDING_DNS',
                'PENDING_DNS_ACTIVE',
                'PENDING_DNS_INACTIVE',
                'PENDING_DOCUMENT_VALIDATION',
                'PENDING_DOCUMENT_VERIFICATION',
                'PENDING_DROP_IMMEDIATE',
                'PENDING_DROP_IMMEDIATE_THEN_ADD',
                'PENDING_EPP_CREATE',
                'PENDING_EPP_DELETE',
                'PENDING_EPP_UPDATE',
                'PENDING_ESCALATION_REGISTRY',
                'PENDING_EXPIRATION',
                'PENDING_EXPIRATION_RESPONSE',
                'PENDING_EXPIRATION_SYNC',
                'PENDING_EXPIRED_REASSIGNMENT',
                'PENDING_EXPIRE_AUTO_ADD',
                'PENDING_EXTEND_REGISTRANT_PROFILE',
                'PENDING_FAILED_COO',
                'PENDING_FAILED_EPP_CREATE',
                'PENDING_FAILED_HELD',
                'PENDING_FAILED_PURCHASE_PREMIUM',
                'PENDING_FAILED_RECONCILE_FIREHOSE',
                'PENDING_FAILED_REDEMPTION_WITHOUT_RECEIPT',
                'PENDING_FAILED_RELEASE_PREMIUM',
                'PENDING_FAILED_RENEW_EXPIRATION_PROTECTION',
                'PENDING_FAILED_RESERVE_PREMIUM',
                'PENDING_FAILED_SUBMIT_FIREHOSE',
                'PENDING_FAILED_TRANSFER_ACK_PREMIUM',
                'PENDING_FAILED_TRANSFER_IN_ACK_PREMIUM',
                'PENDING_FAILED_TRANSFER_IN_PREMIUM',
                'PENDING_FAILED_TRANSFER_PREMIUM',
                'PENDING_FAILED_TRANSFER_SUBMIT_PREMIUM',
                'PENDING_FAILED_UNLOCK_PREMIUM',
                'PENDING_FAILED_UPDATE_API',
                'PENDING_FRAUD_VERIFICATION',
                'PENDING_FRAUD_VERIFIED',
                'PENDING_GET_CONTACTS',
                'PENDING_GET_HOSTS',
                'PENDING_GET_NAME_SERVERS',
                'PENDING_GET_STATUS',
                'PENDING_HOLD_ESCROW',
                'PENDING_HOLD_REDEMPTION',
                'PENDING_LOCK_CLIENT_REMOVE',
                'PENDING_LOCK_DATA_QUALITY',
                'PENDING_LOCK_THEN_HOLD_REDEMPTION',
                'PENDING_PARKING_DETERMINATION',
                'PENDING_PARK_INVALID_WHOIS',
                'PENDING_PARK_INVALID_WHOIS_REMOVAL',
                'PENDING_PURCHASE_PREMIUM',
                'PENDING_RECONCILE',
                'PENDING_RECONCILE_FIREHOSE',
                'PENDING_REDEMPTION',
                'PENDING_REDEMPTION_REPORT',
                'PENDING_REDEMPTION_REPORT_COMPLETE',
                'PENDING_REDEMPTION_REPORT_SUBMITTED',
                'PENDING_REDEMPTION_WITHOUT_RECEIPT',
                'PENDING_REDEMPTION_WITHOUT_RECEIPT_MOCK',
                'PENDING_RELEASE_PREMIUM',
                'PENDING_REMOVAL',
                'PENDING_REMOVAL_HELD',
                'PENDING_REMOVAL_PARKED',
                'PENDING_REMOVAL_UNPARK',
                'PENDING_RENEWAL',
                'PENDING_RENEW_EXPIRATION_PROTECTION',
                'PENDING_RENEW_INFINITE',
                'PENDING_RENEW_LOCKED',
                'PENDING_RENEW_WITHOUT_RECEIPT',
                'PENDING_REPORT_REDEMPTION_WITHOUT_RECEIPT',
                'PENDING_RESERVE_PREMIUM',
                'PENDING_RESET_VERIFICATION_ICANN',
                'PENDING_RESPONSE_FIREHOSE',
                'PENDING_RESTORATION',
                'PENDING_RESTORATION_INACTIVE',
                'PENDING_RESTORATION_REDEMPTION_MOCK',
                'PENDING_RETRY_EPP_CREATE',
                'PENDING_RETRY_HELD',
                'PENDING_SEND_AUTH_CODE',
                'PENDING_SETUP',
                'PENDING_SETUP_ABANDON',
                'PENDING_SETUP_AGREEMENT_LANDRUSH',
                'PENDING_SETUP_AGREEMENT_SUNRISE2_A',
                'PENDING_SETUP_AGREEMENT_SUNRISE2_B',
                'PENDING_SETUP_AGREEMENT_SUNRISE2_C',
                'PENDING_SETUP_AUTH',
                'PENDING_SETUP_DNS',
                'PENDING_SETUP_FAILED',
                'PENDING_SETUP_REVIEW',
                'PENDING_SETUP_SUNRISE',
                'PENDING_SETUP_SUNRISE_PRE',
                'PENDING_SETUP_SUNRISE_RESPONSE',
                'PENDING_SUBMIT_FAILURE',
                'PENDING_SUBMIT_FIREHOSE',
                'PENDING_SUBMIT_HOLD_FIREHOSE',
                'PENDING_SUBMIT_HOLD_LANDRUSH',
                'PENDING_SUBMIT_HOLD_SUNRISE',
                'PENDING_SUBMIT_LANDRUSH',
                'PENDING_SUBMIT_RESPONSE_FIREHOSE',
                'PENDING_SUBMIT_RESPONSE_LANDRUSH',
                'PENDING_SUBMIT_RESPONSE_SUNRISE',
                'PENDING_SUBMIT_SUCCESS_FIREHOSE',
                'PENDING_SUBMIT_SUCCESS_LANDRUSH',
                'PENDING_SUBMIT_SUCCESS_SUNRISE',
                'PENDING_SUBMIT_SUNRISE',
                'PENDING_SUBMIT_WAITING_LANDRUSH',
                'PENDING_SUCCESS_PRE_REGISTRATION',
                'PENDING_SUSPENDED_DATA_QUALITY',
                'PENDING_TRANSFER_ACK_PREMIUM',
                'PENDING_TRANSFER_IN',
                'PENDING_TRANSFER_IN_ACK',
                'PENDING_TRANSFER_IN_ACK_PREMIUM',
                'PENDING_TRANSFER_IN_BAD_REGISTRANT',
                'PENDING_TRANSFER_IN_CANCEL',
                'PENDING_TRANSFER_IN_CANCEL_REGISTRY',
                'PENDING_TRANSFER_IN_COMPLETE_ACK',
                'PENDING_TRANSFER_IN_DELETE',
                'PENDING_TRANSFER_IN_LOCK',
                'PENDING_TRANSFER_IN_NACK',
                'PENDING_TRANSFER_IN_NOTIFICATION',
                'PENDING_TRANSFER_IN_PREMIUM',
                'PENDING_TRANSFER_IN_RELEASE',
                'PENDING_TRANSFER_IN_RESPONSE',
                'PENDING_TRANSFER_IN_UNDERAGE',
                'PENDING_TRANSFER_OUT',
                'PENDING_TRANSFER_OUT_ACK',
                'PENDING_TRANSFER_OUT_NACK',
                'PENDING_TRANSFER_OUT_PREMIUM',
                'PENDING_TRANSFER_OUT_UNDERAGE',
                'PENDING_TRANSFER_OUT_VALIDATION',
                'PENDING_TRANSFER_PREMIUM',
                'PENDING_TRANSFER_PREMUIM',
                'PENDING_TRANSFER_SUBMIT_PREMIUM',
                'PENDING_UNLOCK_DATA_QUALITY',
                'PENDING_UNLOCK_PREMIUM',
                'PENDING_UPDATE',
                'PENDING_UPDATED_REGISTRANT_DATA_QUALITY',
                'PENDING_UPDATE_ACCOUNT',
                'PENDING_UPDATE_API',
                'PENDING_UPDATE_API_RESPONSE',
                'PENDING_UPDATE_AUTH',
                'PENDING_UPDATE_CONTACTS',
                'PENDING_UPDATE_CONTACTS_PRIVACY',
                'PENDING_UPDATE_DNS',
                'PENDING_UPDATE_DNS_SECURITY',
                'PENDING_UPDATE_ELIGIBILITY',
                'PENDING_UPDATE_EPP_CONTACTS',
                'PENDING_UPDATE_MEMBERSHIP',
                'PENDING_UPDATE_OWNERSHIP',
                'PENDING_UPDATE_OWNERSHIP_AUTH_AUCTION',
                'PENDING_UPDATE_OWNERSHIP_HELD',
                'PENDING_UPDATE_REGISTRANT',
                'PENDING_UPDATE_REPO',
                'PENDING_VALIDATION_DATA_QUALITY',
                'PENDING_VERIFICATION_FRAUD',
                'PENDING_VERIFICATION_STATUS',
                'PENDING_VERIFY_REGISTRANT_DATA_QUALITY',
                'RESERVED',
                'RESERVED_PREMIUM',
                'REVERTED',
                'SUSPENDED_VERIFICATION_ICANN',
                'TRANSFERRED_OUT',
                'UNLOCKED_ABUSE',
                'UNLOCKED_SUPER',
                'UNPARKED_AND_UNHELD',
                'UPDATED_OWNERSHIP',
                'UPDATED_OWNERSHIP_HELD',
              ]),
            ),
          ),
        ),
      ),
      statusGroups: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'INACTIVE',
                'PRE_REGISTRATION',
                'REDEMPTION',
                'RENEWABLE',
                'VERIFICATION_ICANN',
                'VISIBLE',
              ]),
            ),
          ),
        ),
      ),
      limit: Schema.optionalKey(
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
            Schema.isLessThanOrEqualTo(1000),
          ),
      ),
      marker: Schema.optionalKey(Schema.String),
      includes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Literals(['authCode', 'contacts', 'nameServers']))),
        ),
      ),
      modifiedDate: Schema.optionalKey(Schema.String),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DomainSummarySchema)),
})

export const getV1DomainsAgreementsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      tlds: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.String)),
      ),
      privacy: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      forTransfer: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-market-id': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en-US'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(LegalAgreementSchema)),
})

export const getV1DomainsAvailableHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.String,
      checkType: Schema.Literals(['FAST', 'FULL', 'fast', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('FAST')),
      ),
      forTransfer: Schema.String.check(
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
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(DomainAvailableResponseSchema),
})

export const postV1DomainsAvailableHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      checkType: Schema.Literals(['FAST', 'FULL', 'fast', 'full']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('FAST')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(Schema.String)),
  response: Schema.toStandardSchemaV1(
    Schema.Union([DomainAvailableBulkSchema, DomainAvailableBulkMixedSchema]),
  ),
})

export const postV1DomainsContactsValidateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      marketId: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('en-US'))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-private-label-id': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
    }),
  ),
  json: Schema.toStandardSchemaV1(DomainsContactsBulkSchema),
})

export const postV1DomainsPurchaseHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DomainPurchaseSchema),
  response: Schema.toStandardSchemaV1(DomainPurchaseResponseSchema),
})

export const getV1DomainsPurchaseSchemaTldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ tld: Schema.String })),
  response: Schema.toStandardSchemaV1(JsonSchemaSchema),
})

export const postV1DomainsPurchaseValidateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(DomainPurchaseSchema),
})

export const getV1DomainsSuggestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(Schema.String),
      country: Schema.optionalKey(
        Schema.Literals([
          'AC',
          'AD',
          'AE',
          'AF',
          'AG',
          'AI',
          'AL',
          'AM',
          'AO',
          'AQ',
          'AR',
          'AS',
          'AT',
          'AU',
          'AW',
          'AX',
          'AZ',
          'BA',
          'BB',
          'BD',
          'BE',
          'BF',
          'BG',
          'BH',
          'BI',
          'BJ',
          'BM',
          'BN',
          'BO',
          'BQ',
          'BR',
          'BS',
          'BT',
          'BV',
          'BW',
          'BY',
          'BZ',
          'CA',
          'CC',
          'CD',
          'CF',
          'CG',
          'CH',
          'CI',
          'CK',
          'CL',
          'CM',
          'CN',
          'CO',
          'CR',
          'CV',
          'CW',
          'CX',
          'CY',
          'CZ',
          'DE',
          'DJ',
          'DK',
          'DM',
          'DO',
          'DZ',
          'EC',
          'EE',
          'EG',
          'EH',
          'ER',
          'ES',
          'ET',
          'FI',
          'FJ',
          'FK',
          'FM',
          'FO',
          'FR',
          'GA',
          'GB',
          'GD',
          'GE',
          'GF',
          'GG',
          'GH',
          'GI',
          'GL',
          'GM',
          'GN',
          'GP',
          'GQ',
          'GR',
          'GS',
          'GT',
          'GU',
          'GW',
          'GY',
          'HK',
          'HM',
          'HN',
          'HR',
          'HT',
          'HU',
          'ID',
          'IE',
          'IL',
          'IM',
          'IN',
          'IO',
          'IQ',
          'IS',
          'IT',
          'JE',
          'JM',
          'JO',
          'JP',
          'KE',
          'KG',
          'KH',
          'KI',
          'KM',
          'KN',
          'KR',
          'KV',
          'KW',
          'KY',
          'KZ',
          'LA',
          'LB',
          'LC',
          'LI',
          'LK',
          'LR',
          'LS',
          'LT',
          'LU',
          'LV',
          'LY',
          'MA',
          'MC',
          'MD',
          'ME',
          'MG',
          'MH',
          'MK',
          'ML',
          'MM',
          'MN',
          'MO',
          'MP',
          'MQ',
          'MR',
          'MS',
          'MT',
          'MU',
          'MV',
          'MW',
          'MX',
          'MY',
          'MZ',
          'NA',
          'NC',
          'NE',
          'NF',
          'NG',
          'NI',
          'NL',
          'NO',
          'NP',
          'NR',
          'NU',
          'NZ',
          'OM',
          'PA',
          'PE',
          'PF',
          'PG',
          'PH',
          'PK',
          'PL',
          'PM',
          'PN',
          'PR',
          'PS',
          'PT',
          'PW',
          'PY',
          'QA',
          'RE',
          'RO',
          'RS',
          'RU',
          'RW',
          'SA',
          'SB',
          'SC',
          'SE',
          'SG',
          'SH',
          'SI',
          'SJ',
          'SK',
          'SL',
          'SM',
          'SN',
          'SO',
          'SR',
          'ST',
          'SV',
          'SX',
          'SZ',
          'TC',
          'TD',
          'TF',
          'TG',
          'TH',
          'TJ',
          'TK',
          'TL',
          'TM',
          'TN',
          'TO',
          'TP',
          'TR',
          'TT',
          'TV',
          'TW',
          'TZ',
          'UA',
          'UG',
          'UM',
          'US',
          'UY',
          'UZ',
          'VA',
          'VC',
          'VE',
          'VG',
          'VI',
          'VN',
          'VU',
          'WF',
          'WS',
          'YE',
          'YT',
          'ZA',
          'ZM',
          'ZW',
        ]),
      ),
      city: Schema.optionalKey(Schema.String),
      sources: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'CC_TLD',
                'EXTENSION',
                'KEYWORD_SPIN',
                'PREMIUM',
                'cctld',
                'extension',
                'keywordspin',
                'premium',
              ]),
            ),
          ),
        ),
      ),
      tlds: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      lengthMax: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      lengthMin: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      waitMs: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DomainSuggestionSchema)),
})

export const getV1DomainsTldsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Array(TldSummarySchema)),
})

export const getV1DomainsDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DomainDetailSchema),
})

export const deleteV1DomainsDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
})

export const patchV1DomainsDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DomainUpdateSchema),
})

export const patchV1DomainsDomainContactsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DomainContactsSchema),
})

export const deleteV1DomainsDomainPrivacyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postV1DomainsDomainPrivacyPurchaseHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(PrivacyPurchaseSchema),
  response: Schema.toStandardSchemaV1(DomainPurchaseResponseSchema),
})

export const putV1DomainsDomainRecordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(DNSRecordSchema)),
})

export const patchV1DomainsDomainRecordsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(ArrayOfDNSRecordSchema),
})

export const putV1DomainsDomainRecordsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.String,
      type: Schema.Literals(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(DNSRecordCreateTypeSchema)),
})

export const getV1DomainsDomainRecordsTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.String,
      type: Schema.Literals(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
      name: Schema.String,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DNSRecordSchema)),
})

export const putV1DomainsDomainRecordsTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.String,
      type: Schema.Literals(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
      name: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.Array(DNSRecordCreateTypeNameSchema)),
})

export const deleteV1DomainsDomainRecordsTypeNameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      domain: Schema.String,
      type: Schema.Literals(['A', 'AAAA', 'CNAME', 'MX', 'SRV', 'TXT']),
      name: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postV1DomainsDomainRenewHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DomainRenewSchema),
  response: Schema.toStandardSchemaV1(DomainPurchaseResponseSchema),
})

export const postV1DomainsDomainTransferHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DomainTransferInSchema),
  response: Schema.toStandardSchemaV1(DomainPurchaseResponseSchema),
})

export const postV1DomainsDomainVerifyRegistrantEmailHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-shopper-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV2CustomersCustomerIdDomainsForwardsFqdnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, fqdn: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includeSubs: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DomainForwardingSchema)),
})

export const putV2CustomersCustomerIdDomainsForwardsFqdnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, fqdn: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(DomainForwardingCreateSchema),
})

export const postV2CustomersCustomerIdDomainsForwardsFqdnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, fqdn: Schema.String }),
  ),
  json: Schema.toStandardSchemaV1(DomainForwardingCreateSchema),
})

export const deleteV2CustomersCustomerIdDomainsForwardsFqdnHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, fqdn: Schema.String }),
  ),
})

export const getV2CustomersCustomerIdDomainsNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DomainNotificationSchema),
})

export const getV2CustomersCustomerIdDomainsNotificationsOptInHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DomainNotificationSchema)),
})

export const putV2CustomersCustomerIdDomainsNotificationsOptInHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ customerId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      types: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Literals([
              'AUTH_CODE_PURCHASE',
              'AUTH_CODE_REGENERATE',
              'AUTO_RENEWAL',
              'BACKORDER',
              'BACKORDER_PURCHASE',
              'BACKORDER_DELETE',
              'BACKORDER_UPDATE',
              'CONTACT_CREATE',
              'CONTACT_DELETE',
              'CONTACT_UPDATE',
              'DNS_VERIFICATION',
              'DNSSEC_CREATE',
              'DNSSEC_DELETE',
              'DOMAIN_DELETE',
              'DOMAIN_UPDATE',
              'DOMAIN_UPDATE_CONTACTS',
              'DOMAIN_UPDATE_NAME_SERVERS',
              'EXPIRY',
              'HOST_CREATE',
              'HOST_DELETE',
              'ICANN_VERIFICATION',
              'MIGRATE',
              'MIGRATE_IN',
              'PREMIUM',
              'PRIVACY_PURCHASE',
              'PRIVACY_DELETE',
              'REDEEM',
              'REGISTER',
              'RENEW',
              'RENEW_UNDO',
              'TRADE',
              'TRADE_CANCEL',
              'TRADE_PURCHASE',
              'TRADE_PURCHASE_AUTH_TEXT_MESSAGE',
              'TRADE_RESEND_AUTH_EMAIL',
              'TRANSFER',
              'TRANSFER_IN',
              'TRANSFER_IN_CANCEL',
              'TRANSFER_OUT',
              'TRANSFER_OUT_ACCEPT',
              'TRANSFER_OUT_REJECT',
              'TRANSFER_OUT_REQUESTED',
              'TRANSIT',
            ]),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV2CustomersCustomerIdDomainsNotificationsSchemasTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.String,
      type: Schema.Literals([
        'AUTO_RENEWAL',
        'BACKORDER',
        'BACKORDER_PURCHASE',
        'EXPIRY',
        'PREMIUM',
        'PRIVACY_PURCHASE',
        'REDEEM',
        'REGISTER',
        'RENEW',
        'TRADE',
        'TRANSFER',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(JsonSchemaSchema),
})

export const postV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledgeHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ customerId: Schema.String, notificationId: Schema.String }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
    ),
  })

export const getV2CustomersCustomerIdDomainsDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, domain: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      includes: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals(['actions', 'contacts', 'dnssecRecords', 'registryStatusCodes']),
            ),
          ),
        ),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(DomainDetailV2Schema),
})

export const getV2CustomersCustomerIdDomainsDomainActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, domain: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ActionSchema)),
})

export const getV2CustomersCustomerIdDomainsDomainActionsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.String,
      domain: Schema.String,
      type: Schema.Literals([
        'AUTH_CODE_PURCHASE',
        'AUTH_CODE_REGENERATE',
        'AUTO_RENEWAL',
        'BACKORDER_PURCHASE',
        'BACKORDER_DELETE',
        'BACKORDER_UPDATE',
        'DNS_VERIFICATION',
        'DNSSEC_CREATE',
        'DNSSEC_DELETE',
        'DOMAIN_DELETE',
        'DOMAIN_UPDATE',
        'DOMAIN_UPDATE_CONTACTS',
        'DOMAIN_UPDATE_NAME_SERVERS',
        'EXPIRY',
        'ICANN_VERIFICATION',
        'MIGRATE',
        'MIGRATE_IN',
        'PREMIUM',
        'PRIVACY_PURCHASE',
        'PRIVACY_DELETE',
        'REDEEM',
        'REGISTER',
        'RENEW',
        'RENEW_UNDO',
        'TRADE',
        'TRADE_CANCEL',
        'TRADE_PURCHASE',
        'TRADE_PURCHASE_AUTH_TEXT_MESSAGE',
        'TRADE_RESEND_AUTH_EMAIL',
        'TRANSFER',
        'TRANSFER_IN',
        'TRANSFER_IN_CANCEL',
        'TRANSFER_OUT',
        'TRANSFER_OUT_ACCEPT',
        'TRANSFER_OUT_REJECT',
        'TRANSFER_OUT_REQUESTED',
        'TRANSIT',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(ActionSchema),
})

export const deleteV2CustomersCustomerIdDomainsDomainActionsTypeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      customerId: Schema.String,
      domain: Schema.String,
      type: Schema.Literals([
        'AUTH_CODE_PURCHASE',
        'AUTH_CODE_REGENERATE',
        'BACKORDER_PURCHASE',
        'BACKORDER_DELETE',
        'BACKORDER_UPDATE',
        'DNSSEC_CREATE',
        'DNSSEC_DELETE',
        'DOMAIN_DELETE',
        'DOMAIN_UPDATE',
        'DOMAIN_UPDATE_CONTACTS',
        'DOMAIN_UPDATE_NAME_SERVERS',
        'MIGRATE',
        'PRIVACY_PURCHASE',
        'PRIVACY_DELETE',
        'REDEEM',
        'REGISTER',
        'RENEW',
        'RENEW_UNDO',
        'TRADE',
        'TRADE_CANCEL',
        'TRADE_PURCHASE',
        'TRADE_PURCHASE_AUTH_TEXT_MESSAGE',
        'TRADE_RESEND_AUTH_EMAIL',
        'TRANSFER',
        'TRANSFER_IN_CANCEL',
        'TRANSFER_OUT_ACCEPT',
        'TRANSFER_OUT_REJECT',
        'TRANSFER_OUT_REQUESTED',
        'TRANSIT',
      ]),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const postV2CustomersCustomerIdDomainsDomainRedeemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, domain: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(DomainRedeemV2Schema),
})

export const postV2CustomersCustomerIdDomainsDomainTransferOutHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ customerId: Schema.String, domain: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ registrar: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getV2DomainsMaintenancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(Schema.Literals(['ACTIVE', 'CANCELLED'])),
      modifiedAtAfter: Schema.optionalKey(Schema.String),
      startsAtAfter: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MaintenanceSchema),
})

export const getV2DomainsMaintenancesMaintenanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ maintenanceId: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
  response: Schema.toStandardSchemaV1(MaintenanceDetailSchema),
})
