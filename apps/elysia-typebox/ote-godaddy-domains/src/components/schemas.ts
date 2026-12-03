import { t } from 'elysia'

export const ErrorFieldSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  message: t.Optional(
    t.String({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: t.String({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  pathRelated: t.Optional(
    t.String({
      description:
        'JSONPath referring to a field containing an error, which is referenced by `path`',
    }),
  ),
})

export const ActionReasonSchema = t.Object(
  {
    code: t.String({
      pattern: '^[A-Z_][A-Z0-9_]*$',
      description:
        'Short identifier, suitable for indicating the reason for the current status and how to handle within client code',
    }),
    fields: t.Optional(
      t.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: t.Optional(
      t.String({ description: 'Human-readable, English description of the code' }),
    ),
  },
  { additionalProperties: false },
)

export const ActionSchema = t.Object({
  completedAt: t.Optional(
    t.String({ description: 'Timestamp indicating when the action was completed' }),
  ),
  createdAt: t.String({ description: 'Timestamp indicating when the action was created' }),
  modifiedAt: t.Optional(
    t.String({ description: 'Timestamp indicating when the action was last modified' }),
  ),
  origination: t.UnionEnum(['USER', 'SYSTEM'], {
    description:
      "The origination of the action<br/><ul><li><strong style='margin-left: 12px;'>USER</strong> - These are user requests.</li><li><strong style='margin-left: 12px;'>SYSTEM</strong> - These are system processing actions.</li></ul>",
    default: undefined,
  }),
  reason: t.Optional(ActionReasonSchema),
  requestId: t.Optional(
    t.String({
      description:
        'A client provided identifier (via X-Request-Id header) used for tracking individual requests',
    }),
  ),
  startedAt: t.Optional(
    t.String({ description: 'Timestamp indicating when the action was started' }),
  ),
  status: t.UnionEnum(['ACCEPTED', 'AWAITING', 'CANCELLED', 'FAILED', 'PENDING', 'SUCCESS'], {
    description:
      "The current status of the action<br/><ul><li><strong style='margin-left: 12px;'>ACCEPTED</strong> - The action has been queued, processing has not started.</li><li><strong style='margin-left: 12px;'>AWAITING</strong> - The action is waiting on a user input.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - The action has been cancelled by the user.</li><li><strong style='margin-left: 12px;'>FAILED</strong> - An error occurred while the action was processing, no more processing will be performed.</li><li><strong style='margin-left: 12px;'>PENDING</strong> - The action is being processed.</li><li><strong style='margin-left: 12px;'>SUCCESS</strong> - The action has completed, no additional processing is required.</li></ul>",
    default: 'ACCEPTED',
  }),
  type: t.UnionEnum(
    [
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
    ],
    {
      description:
        "The type of action being performed<br/><ul><li><strong style='margin-left: 12px;'>AUTH_CODE_PURCHASE</strong> - Request for an auth code for a .de domain via POST /v2/customers/{customerId}/domains/{domain}/purchaseAuthCode.</li><li><strong style='margin-left: 12px;'>AUTH_CODE_REGENERATE</strong> - Request to regenerate the authCode for a domain via POST /v2/customers/{customerId}/domains/{domain}/regenerateAuthCode</li><li><strong style='margin-left: 12px;'>AUTO_RENEWAL</strong> - A Domain Auto Renew is in progress.</li><li><strong style='margin-left: 12px;'>BACKORDER_PURCHASE</strong> - Request to purchase a domain backorder via POST /v2/customers/{customerId}/domains/backorders/purchase.</li><li><strong style='margin-left: 12px;'>BACKORDER_DELETE</strong> - Request to cancel the current domain backorder via DELETE /v2/customers/{customerId}/domains/backorders/{domain}.</li><li><strong style='margin-left: 12px;'>BACKORDER_UPDATE</strong> - Request update the current domain backorder via PATCH /v2/customers/{customerId}/domains/backorders/{domain}.</li><li><strong style='margin-left: 12px;'>CONTACT_CREATE</strong> - Request to create a contact via POST /v2/customers/{customerId}/domains/contacts.</li><li><strong style='margin-left: 12px;'>CONTACT_DELETE</strong> - Request to delete a contact via DELETE /v2/customers/{customerId}/domains/contacts/{contactId}</li><li><strong style='margin-left: 12px;'>CONTACT_UPDATE</strong> - Request to update a contact via PATCH /v2/customers/{customerId}/domains/contacts/{contactId}</li><li><strong style='margin-left: 12px;'>DNS_VERIFICATION</strong> - Domain requires zone file setup.</li><li><strong style='margin-left: 12px;'>DNSSEC_CREATE</strong> - Request to create DNSSEC record for the domain via PATCH /v2/customers/{customerId}/domains/{domain}/dnssecRecords.</li><li><strong style='margin-left: 12px;'>DNSSEC_DELETE</strong> - Request to delete DNSSEC record for the domain via DELETE /v2/customers/{customerId}/domains/{domain}/dnssecRecords.</li><li><strong style='margin-left: 12px;'>DOMAIN_DELETE</strong> - Request to delete the domain via DELETE /v2/customers/{customerId}/domains/{domain}</li><li><strong style='margin-left: 12px;'>DOMAIN_UPDATE</strong> - Request to update the domain via PATCH /v2/customers/{customerId}/domains/{domain}</li><li><strong style='margin-left: 12px;'>DOMAIN_UPDATE_CONTACTS</strong> -Request to update the domain contacts via PATCH /v2/customers/{customerId}/domains/{domain}/contacts</li><li><strong style='margin-left: 12px;'>DOMAIN_UPDATE_NAME_SERVERS</strong> - Request to update the domain name servers via PUT /v2/customers/{customerId}/domains/{domain}/nameServers</li><li><strong style='margin-left: 12px;'>EXPIRY</strong> - A Domain Expiration is in progress.</li><li><strong style='margin-left: 12px;'>HOST_CREATE</strong> - Request to create a hostname via PUT /v2/customers/{customerId}/domains/{domain}/hosts/{hostname}</li><li><strong style='margin-left: 12px;'>HOST_DELETE</strong> - Request to delete a hostname via DELETE /v2/customers/{customerId}/domains/{domain}/hosts/{hostname}</li><li><strong style='margin-left: 12px;'>ICANN_VERIFICATION</strong> - Domain requires registrant verification for Icann.</li><li><strong style='margin-left: 12px;'>PREMIUM</strong> - Premium Domain domain sale is in progress.</li><li><strong style='margin-left: 12px;'>PRIVACY_PURCHASE</strong> - Request to purchase privacy for a domain via POST /v2/customers/{customerId}/domains/{domain}/privacy/purchase</li><li><strong style='margin-left: 12px;'>PRIVACY_DELETE</strong> - Request to remove privacy from a domain via DELETE /v2/customers/{customerId}/domains/{domain}/privacy</li><li><strong style='margin-left: 12px;'>REDEEM</strong> - Request to redeem a domain via POST /v2/customers/{customerId}/domains/{domain}/redeem</li><li><strong style='margin-left: 12px;'>REGISTER</strong> - Request to register a domain via POST /v2/customers/{customerId}/domains/{domain}/register</li><li><strong style='margin-left: 12px;'>RENEW</strong> - Request to renew a domain via POST /v2/customers/{customerId}/domains/{domain}/renew</li><li><strong style='margin-left: 12px;'>RENEW_UNDO</strong> - Request to undo a renewal for a uk domain via POST /v2/customers/{customerId}/domains/{domain}/undoRenew</li><li><strong style='margin-left: 12px;'>TRADE</strong> - A domain trade request is in progress</li><li><strong style='margin-left: 12px;'>TRADE_CANCEL</strong> - Request to cancel a trade for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradeCancel</li><li><strong style='margin-left: 12px;'>TRADE_PURCHASE</strong> - Request to purchase a trade for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradePurchase</li><li><strong style='margin-left: 12px;'>TRADE_PURCHASE_AUTH_TEXT_MESSAGE</strong> - Request for a trade purchase text message for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradePurchaseAuthorizationTextMessage</li><li><strong style='margin-left: 12px;'>TRADE_RESEND_AUTH_EMAIL</strong> - Request to resend the trade auth email message for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradeResendAuthorizationEmail</li><li><strong style='margin-left: 12px;'>TRANSFER</strong> - Request to transfer a domain via POST /v2/customers/{customerId}/domains/{domain}/transfer</li><li><strong style='margin-left: 12px;'>TRANSFER_IN</strong> - A domain transfer in request is in progress.</li><li><strong style='margin-left: 12px;'>TRANSFER_IN_CANCEL</strong> - Request to cancel a domain transfer via POST /v2/customers/{customerId}/domains/{domain}/transferInCancel</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT</strong> - A domain transfer out request is in progress.</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT_ACCEPT</strong> - Request to accept a transfer out request for a domain via POST /v2/customers/{customerId}/domains/{domain}/transferOutAccept</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT_REJECT</strong> - Request to reject a transfer out request for a domain via POST /v2/customers/{customerId}/domains/{domain}/transferOutReject</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT_REQUESTED</strong> - Request to transfer out for a domain (.de) via POST /v2/customers/{customerId}/domains/{domain}/transferOut</li><li><strong style='margin-left: 12px;'>TRANSIT</strong> - Request to transit a de or at domain at the registry via POST /v2/customers/{customerId}/domains/{domain}/transit</li></ul>",
      default: undefined,
    },
  ),
})

export const AddressSchema = t.Object({
  address1: t.String(),
  address2: t.Optional(t.String()),
  city: t.String(),
  country: t.UnionEnum(
    [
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
    ],
    {
      description:
        "Two-letter ISO country code to be used as a hint for target region<br/><br/>\nNOTE: These are sample values, there are many\n<a href='http://www.iso.org/iso/country_codes.htm'>more</a>",
      default: 'US',
    },
  ),
  postalCode: t.String({ description: 'Postal or zip code' }),
  state: t.String({ description: 'State or province or territory' }),
})

export const DNSRecordSchema = t.Object({
  data: t.String(),
  name: t.String(),
  port: t.Optional(
    t.Integer({ minimum: 1, maximum: 65535, description: 'Service port (SRV only)' }),
  ),
  priority: t.Optional(
    t.Integer({
      format: 'integer-positive',
      maximum: 9007199254740991,
      description: 'Record priority (MX and SRV only)',
    }),
  ),
  protocol: t.Optional(t.String({ description: 'Service protocol (SRV only)' })),
  service: t.Optional(t.String({ description: 'Service type (SRV only)' })),
  ttl: t.Optional(t.Integer({ format: 'integer-positive', maximum: 9007199254740991 })),
  type: t.UnionEnum(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT'], {
    default: undefined,
  }),
  weight: t.Optional(
    t.Integer({
      format: 'integer-positive',
      maximum: 9007199254740991,
      description: 'Record weight (SRV only)',
    }),
  ),
})

export const ArrayOfDNSRecordSchema = t.Array(DNSRecordSchema)

export const ConsentSchema = t.Object({
  agreedAt: t.String({
    description: 'Timestamp indicating when the end-user consented to these legal agreements',
  }),
  agreedBy: t.String({
    description:
      "Originating client IP address of the end-user's computer when they consented to these legal agreements",
  }),
  agreementKeys: t.Array(t.String(), {
    description:
      'Unique identifiers of the legal agreements to which the end-user has agreed, as returned from the/domains/agreements endpoint',
  }),
})

export const ConsentDomainUpdateSchema = t.Object({
  agreedAt: t.String({
    description: 'Timestamp indicating when the end-user consented to these agreements',
  }),
  agreedBy: t.String({
    description:
      "Originating client IP address of the end-user's computer when they consented to the agreements",
  }),
  agreementKeys: t.Array(t.Literal('EXPOSE_WHOIS'), {
    description:
      "Unique identifiers of the agreements to which the end-user has agreed, as required by the elements being updated<br/><ul><li><strong style='margin-left: 12px;'>EXPOSE_WHOIS</strong> - Required when the exposeWhois field is updated to true</li></ul>",
  }),
})

export const ConsentRedemptionSchema = t.Object(
  {
    agreedAt: t.String({
      description: 'Timestamp indicating when the end-user consented to these legal agreements',
    }),
    agreedBy: t.String({
      description:
        "Originating client IP address of the end-user's computer when they consented to these legal agreements",
    }),
    currency: t.String({
      pattern: '^[A-Z][A-Z][A-Z]$',
      description: 'Currency in which the `price` and `fee` are listed',
      default: 'USD',
    }),
    fee: t.Integer({
      format: 'currency-micro-unit',
      maximum: 9007199254740991,
      description:
        'Fee charged for the domain redemption. Please use GET /v2/customers/{customerId}/domains/{domain} to retrieve the redemption fee and currency for the domain',
    }),
    price: t.Integer({
      format: 'currency-micro-unit',
      maximum: 9007199254740991,
      description:
        'Price for the domain renewal (if domain renewal required for redemption). Please use GET /v2/customers/{customerId}/domains/{domain} to retrieve the redemption price and currency for the domain',
    }),
  },
  { additionalProperties: false },
)

export const ContactSchema = t.Object({
  addressMailing: AddressSchema,
  email: t.String({ format: 'email' }),
  fax: t.Optional(t.String()),
  jobTitle: t.Optional(t.String()),
  nameFirst: t.String(),
  nameLast: t.String(),
  nameMiddle: t.Optional(t.String()),
  organization: t.Optional(t.String()),
  phone: t.String(),
})

export const ContactDomainSchema = t.Object({
  _createdAt: t.Optional(
    t.String({ description: 'Timestamp indicating when the contact was created' }),
  ),
  _deleted: t.Optional(
    t.Boolean({
      description: 'Flag indicating if the contact has been logically deleted in the system',
    }),
  ),
  _modifiedAt: t.Optional(
    t.String({ description: 'Timestamp indicating when the contact was last modified' }),
  ),
  _revision: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The current revision number of the contact.',
    }),
  ),
  addressMailing: AddressSchema,
  contactId: t.Optional(t.String({ description: 'Unique identifier for this Contact' })),
  email: t.String({ format: 'email', maxLength: 80 }),
  encoding: t.Optional(
    t.UnionEnum(['ASCII', 'UTF-8'], {
      description:
        "The encoding of the contact data<br/><ul><li><strong style='margin-left: 12px;'>ASCII</strong> - Data contains only ASCII characters that are not region or language specific</li><li><strong style='margin-left: 12px;'>UTF-8</strong> - Data contains characters that are specific to a region or language</li></ul>",
      default: 'ASCII',
    }),
  ),
  exposeWhois: t.Boolean({
    description: 'Whether or not the contact details should be shown in the WHOIS',
  }),
  fax: t.Optional(t.String({ maxLength: 17 })),
  jobTitle: t.Optional(t.String()),
  metadata: t.Optional(
    t.Object(
      {},
      {
        description:
          'The contact eligibility data fields as specified by GET /v2/customers/{customerId}/domains/contacts/schema/{tld}',
      },
    ),
  ),
  nameFirst: t.String({ maxLength: 30 }),
  nameLast: t.String({ maxLength: 30 }),
  nameMiddle: t.Optional(t.String()),
  organization: t.Optional(t.String({ maxLength: 100 })),
  phone: t.String({ maxLength: 17 }),
  tlds: t.Optional(
    t.Array(t.String(), { description: 'The tlds that this contact can be assigned to' }),
  ),
})

export const DNSRecordCreateTypeSchema = t.Object({
  data: t.String(),
  name: t.String(),
  port: t.Optional(
    t.Integer({ minimum: 1, maximum: 65535, description: 'Service port (SRV only)' }),
  ),
  priority: t.Optional(
    t.Integer({
      format: 'integer-positive',
      maximum: 9007199254740991,
      description: 'Record priority (MX and SRV only)',
    }),
  ),
  protocol: t.Optional(t.String({ description: 'Service protocol (SRV only)' })),
  service: t.Optional(t.String({ description: 'Service type (SRV only)' })),
  ttl: t.Optional(t.Integer({ format: 'integer-positive', maximum: 9007199254740991 })),
  weight: t.Optional(
    t.Integer({
      format: 'integer-positive',
      maximum: 9007199254740991,
      description: 'Record weight (SRV only)',
    }),
  ),
})

export const DNSRecordCreateTypeNameSchema = t.Object({
  data: t.String(),
  port: t.Optional(
    t.Integer({ minimum: 1, maximum: 65535, description: 'Service port (SRV only)' }),
  ),
  priority: t.Optional(
    t.Integer({
      format: 'integer-positive',
      maximum: 9007199254740991,
      description: 'Record priority (MX and SRV only)',
    }),
  ),
  protocol: t.Optional(t.String({ description: 'Service protocol (SRV only)' })),
  service: t.Optional(t.String({ description: 'Service type (SRV only)' })),
  ttl: t.Optional(t.Integer({ format: 'integer-positive', maximum: 9007199254740991 })),
  weight: t.Optional(
    t.Integer({
      format: 'integer-positive',
      maximum: 9007199254740991,
      description: 'Record weight (SRV only)',
    }),
  ),
})

export const DomainAvailableResponseSchema = t.Object({
  available: t.Boolean({ description: 'Whether or not the domain name is available' }),
  currency: t.Optional(
    t.String({
      description: 'Currency in which the `price` is listed. Only returned if tld is offered',
      default: 'USD',
    }),
  ),
  definitive: t.Boolean({
    description:
      'Whether or not the `available` answer has been definitively verified with the registry',
  }),
  domain: t.String({ description: 'Domain name' }),
  period: t.Optional(
    t.Integer({
      format: 'integer-positive',
      maximum: 9007199254740991,
      description: 'Number of years included in the price. Only returned if tld is offered',
    }),
  ),
  price: t.Optional(
    t.Integer({
      format: 'currency-micro-unit',
      maximum: 9007199254740991,
      description: 'Price of the domain excluding taxes or fees. Only returned if tld is offered',
    }),
  ),
})

export const DomainAvailableBulkSchema = t.Object({
  domains: t.Array(DomainAvailableResponseSchema, {
    description: 'Domain available response array',
  }),
})

export const DomainAvailableErrorSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  domain: t.String({ description: 'Domain name' }),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
  path: t.String({
    description:
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
  }),
  status: t.Integer({
    maximum: 9007199254740991,
    description: 'HTTP status code that would return for a single check',
  }),
})

export const DomainAvailableBulkMixedSchema = t.Object({
  domains: t.Array(DomainAvailableResponseSchema, {
    description: 'Domain available response array',
  }),
  errors: t.Optional(
    t.Array(DomainAvailableErrorSchema, {
      description: 'Errors encountered while performing a domain available check',
    }),
  ),
})

export const DomainContactsSchema = t.Object({
  contactAdmin: t.Optional(ContactSchema),
  contactBilling: t.Optional(ContactSchema),
  contactRegistrant: ContactSchema,
  contactTech: t.Optional(ContactSchema),
})

export const DomainContactsV2Schema = t.Object(
  {
    admin: t.Optional(ContactDomainSchema),
    billing: t.Optional(ContactDomainSchema),
    registrant: t.Optional(ContactDomainSchema),
    tech: t.Optional(ContactDomainSchema),
  },
  { additionalProperties: false },
)

export const VerificationDomainNameSchema = t.Object({
  status: t.UnionEnum(['APPROVED', 'PENDING', 'REJECTED', 'UNABLE_TO_RETRIEVE_STATUS'], {
    description: 'Status of the domain name verification',
    default: undefined,
  }),
})

export const VerificationRealNameSchema = t.Object({
  status: t.UnionEnum(
    [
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
    ],
    {
      description:
        "Status of the real name verification<br/><ul> <li><strong style='margin-left: 12px;'>APPROVED</strong> - All is well</li> <li><strong style='margin-left: 12px;'>PENDING</strong> - Real name verification is working its way through the workflow</li> <li><strong style='margin-left: 12px;'>REJECTED_DOCUMENT_OUTDATED</strong> - Local government verification shows there is a newer version of your document.  Upload the latest version of the document and retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_BUSINESS_LICENSE</strong> - Business license is expired</li> <li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_ORGANIZATION_CODE</strong> - Organization code certificate number has expired</li> <li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_DOCUMENT_NAME</strong> - There isn’t a clear name on your uploaded document, please upload a different document to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_IDENTIFICATION</strong> - Registrant identification is not clear.  Upload a better image to retry</li> <li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_IDENTIFICATION</strong> - Registrant identification is incomplete</li> <li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_REGISTRATION_LETTER</strong> - Registration letter is incomplete</li> <li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_IDENTITY_CARD</strong> - Provided identity card is inconsistent with the identity card on record</li> <li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_ORGANIZATION_CODE</strong> - Provided organization information is inconsistent with the results obtained using the submitted organization code</li> <li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_REGISTRANT_NAME</strong> - Name on the registrant identification does not match the name in the system</li> <li><strong style='margin-left: 12px;'>REJECTED_INVALID_BUSINESS_LICENSE_OR_ORGANIZATION_CODE</strong> - Your document contains an invalid business license or organization code certificate number</li> <li><strong style='margin-left: 12px;'>REJECTED_INVALID_DOCUMENT</strong> - Document is invalid.  Please upload another document to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_ID</strong> - Business id does not match the business id in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_NAME</strong> - Business name does not match the business name in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_ID</strong> - Document id does not match the id in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_NAME</strong> - Document name does not match the name in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_TYPE</strong> - Document type does not match the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_INFO</strong> - The information provided for the registrant does not match the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_LOCALITY</strong> - Registrant region is overseas, but a local identity document was provided</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_NAME</strong> - Registrant name has been changed, so the request must be resubmitted</li> <li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_OPEN</strong> - Registrant identification could not be opened.  Please upload the document again to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_VERIFY</strong> - Unable to initiate verification.  Please upload the document again to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_UNKNOWN_ERROR</strong> - Document was rejected due to an unknown error. For more information, contact customer support</li> <li><strong style='margin-left: 12px;'>UNABLE_TO_RETRIEVE_STATUS</strong> - Unable to retrieve status for the real name verification process.  Retry, if this status persists, contact customer support</li> </ul>",
      default: undefined,
    },
  ),
})

export const VerificationsDomainSchema = t.Object({
  domainName: t.Optional(VerificationDomainNameSchema),
  realName: t.Optional(VerificationRealNameSchema),
})

export const DomainDetailSchema = t.Object({
  authCode: t.String({ description: 'Authorization code for transferring the Domain' }),
  contactAdmin: ContactSchema,
  contactBilling: ContactSchema,
  contactRegistrant: ContactSchema,
  contactTech: ContactSchema,
  createdAt: t.Date({ description: 'Date and time when this domain was created' }),
  deletedAt: t.Optional(t.Date({ description: 'Date and time when this domain was deleted' })),
  domain: t.String({ description: 'Name of the domain' }),
  domainId: t.Number({ format: 'double', description: 'Unique identifier for this Domain' }),
  expirationProtected: t.Boolean({
    description: 'Whether or not the domain is protected from expiration',
  }),
  expires: t.Optional(t.Date({ description: 'Date and time when this domain will expire' })),
  exposeWhois: t.Optional(
    t.Boolean({
      description: 'Whether or not the domain contact details should be shown in the WHOIS',
    }),
  ),
  holdRegistrar: t.Boolean({
    description: 'Whether or not the domain is on-hold by the registrar',
  }),
  locked: t.Boolean({ description: 'Whether or not the domain is locked to prevent transfers' }),
  nameServers: t.Array(t.String(), { description: 'Fully-qualified domain names for DNS servers' }),
  privacy: t.Boolean({ description: 'Whether or not the domain has privacy protection' }),
  registrarCreatedAt: t.Optional(
    t.String({ description: 'Date and time when this domain was created by the registrar' }),
  ),
  renewAuto: t.Boolean({
    description: 'Whether or not the domain is configured to automatically renew',
  }),
  renewDeadline: t.Date({ description: 'Date the domain must renew on' }),
  status: t.String({
    description:
      "Processing status of the domain<br/><ul>\n<li><strong style='margin-left: 12px;'>ACTIVE</strong> - All is well</li>\n<li><strong style='margin-left: 12px;'>AWAITING*</strong> - System is waiting for the end-user to complete an action</li>\n<li><strong style='margin-left: 12px;'>CANCELLED*</strong> - Domain has been cancelled, and may or may not be reclaimable</li>\n<li><strong style='margin-left: 12px;'>CONFISCATED</strong> - Domain has been confiscated, usually for abuse, chargeback, or fraud</li>\n<li><strong style='margin-left: 12px;'>DISABLED*</strong> - Domain has been disabled</li>\n<li><strong style='margin-left: 12px;'>EXCLUDED*</strong> - Domain has been excluded from Firehose registration</li>\n<li><strong style='margin-left: 12px;'>EXPIRED*</strong> - Domain has expired</li>\n<li><strong style='margin-left: 12px;'>FAILED*</strong> - Domain has failed a required action, and the system is no longer retrying</li>\n<li><strong style='margin-left: 12px;'>HELD*</strong> - Domain has been placed on hold, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>LOCKED*</strong> - Domain has been locked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PARKED*</strong> - Domain has been parked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PENDING*</strong> - Domain is working its way through an automated workflow</li>\n<li><strong style='margin-left: 12px;'>RESERVED*</strong> - Domain is reserved, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>REVERTED</strong> - Domain has been reverted, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>SUSPENDED*</strong> - Domain has been suspended, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>TRANSFERRED*</strong> - Domain has been transferred out</li>\n<li><strong style='margin-left: 12px;'>UNKNOWN</strong> - Domain is in an unknown state</li>\n<li><strong style='margin-left: 12px;'>UNLOCKED*</strong> - Domain has been unlocked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UNPARKED*</strong> - Domain has been unparked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UPDATED*</strong> - Domain ownership has been transferred to another account</li>\n</ul>",
  }),
  subaccountId: t.Optional(
    t.String({ description: 'Reseller subaccount shopperid who can manage the domain' }),
  ),
  transferAwayEligibleAt: t.Optional(
    t.Date({ description: 'Date and time when this domain is eligible to transfer' }),
  ),
  transferProtected: t.Boolean({
    description: 'Whether or not the domain is protected from transfer',
  }),
  verifications: t.Optional(VerificationsDomainSchema),
})

export const DomainDnssecSchema = t.Object({
  algorithm: t.UnionEnum(
    [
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
    ],
    {
      description:
        "This identifies the cryptographic algorithm used to generate the signature<br/><ul><li><strong style='margin-left: 12px;'>RSAMD5</strong> - [01] DRSA/MD5 </li><li><strong style='margin-left: 12px;'>DSA</strong> - [03] DSA/SHA1</li><li><strong style='margin-left: 12px;'>RSASHA1</strong> - [05] RSA/SHA-1</li><li><strong style='margin-left: 12px;'>DSA_NSEC3_SHA1</strong> - [06] DSA-NSEC3-SHA1</li><li><strong style='margin-left: 12px;'>RSASHA1_NSEC3_SHA1</strong> - [07] RSASHA1-NSEC3-SHA1</li><li><strong style='margin-left: 12px;'>RSASHA256</strong> - [08] RSA/SHA-256</li><li><strong style='margin-left: 12px;'>RSASHA512</strong> - [10] RSA/SHA-512</li><li><strong style='margin-left: 12px;'>ECC_GOST</strong> - [12] GOST R 34.10-2001</li><li><strong style='margin-left: 12px;'>ECDSAP256SHA256</strong> - [13] ECDSA Curve P-256 with SHA-256</li><li><strong style='margin-left: 12px;'>ECDSAP384SHA384</strong> - [14] ECDSA Curve P-384 with SHA-384</li><li><strong style='margin-left: 12px;'>ED25519</strong> - [15] Ed25519</li><li><strong style='margin-left: 12px;'>ED448</strong> - [16] Ed448</li></ul>",
      default: undefined,
    },
  ),
  digest: t.Optional(t.String({ description: 'The digest is an alpha-numeric value' })),
  digestType: t.Optional(
    t.UnionEnum(['SHA1', 'SHA256', 'GOST', 'SHA384'], {
      description:
        "This identifies the algorithm used to construct the digest<br/><ul><li><strong style='margin-left: 12px;'>SHA1</strong> - [01] SHA-1</li><li><strong style='margin-left: 12px;'>SHA256</strong> - [02] SHA-256</li><li><strong style='margin-left: 12px;'>GOST</strong> - [03] GOST R 34.11-94</li><li><strong style='margin-left: 12px;'>SHA384</strong> - [04] SHA-384</li></ul>",
      default: undefined,
    }),
  ),
  flags: t.Optional(
    t.UnionEnum(['ZSK', 'KSK'], {
      description:
        "This identifies the key type; either a Zone-Signing Key or a Key-Signing Key<br/><ul><li><strong style='margin-left: 12px;'>ZSK</strong> - [256] Zone-Signing Key</li><li><strong style='margin-left: 12px;'>KSK</strong> - [257] Key-Signing Key</li></ul>",
      default: undefined,
    }),
  ),
  keyTag: t.Optional(
    t.Integer({
      format: 'integer-positive',
      maximum: 65536,
      description:
        'This is an integer value less than 65536 used to identify the DNSSEC record for the domain name.',
    }),
  ),
  maxSignatureLife: t.Optional(
    t.Integer({
      format: 'integer-positive',
      maximum: 9007199254740991,
      description:
        'This specifies the validity period for the signature. The value is expressed in seconds. You can use any integer value larger than zero',
    }),
  ),
  publicKey: t.Optional(
    t.String({
      description:
        'Registries use this value to encrypt DS records. Decryption requires a matching public key',
    }),
  ),
})

export const RenewalDetailsSchema = t.Object({
  currency: t.String({
    pattern: '^[A-Z][A-Z][A-Z]$',
    description: 'Currency in which the `price` is listed',
    default: 'USD',
  }),
  price: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Price for the domain renewal excluding taxes or fees',
  }),
  renewable: t.Optional(
    t.Boolean({ description: 'Whether or not the domain is eligble for renewal based on status' }),
  ),
})

export const VerificationsDomainV2Schema = t.Object(
  {
    domainName: t.Optional(
      t.UnionEnum(['APPROVED', 'PENDING', 'REJECTED', 'UNABLE_TO_RETRIEVE_STATUS'], {
        description:
          'Status of the verification of the domain name against a prohibited list maintained by the government',
        default: undefined,
      }),
    ),
    icann: t.Optional(
      t.UnionEnum(['COMPLETED', 'PENDING', 'UNABLE_TO_RETRIEVE_STATUS'], {
        description:
          "Status of the Icann verification of domain registrant contact by completing email and/or phone verification<br/><ul><li><strong style='margin-left: 12px;'>COMPLETED</strong> - Icann verification has been completed.</li><li><strong style='margin-left: 12px;'>PENDING</strong> - Icann verification has not been completed.</li></ul>",
        default: undefined,
      }),
    ),
    realName: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            "Status of the real name verification of an identity by comparing registration data against government issued documents<br/><ul><li><strong style='margin-left: 12px;'>APPROVED</strong> - All is well</li><li><strong style='margin-left: 12px;'>PENDING</strong> - Real name verification is working its way through the workflow</li><li><strong style='margin-left: 12px;'>REJECTED_DOCUMENT_OUTDATED</strong> - Local government verification shows there is a newer version of your document.  Upload the latest version of the document and retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_BUSINESS_LICENSE</strong> - Business license is expired</li><li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_ORGANIZATION_CODE</strong> - Organization code certificate number has expired</li><li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_DOCUMENT_NAME</strong> - There isn’t a clear name on your uploaded document, please upload a different document to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_IDENTIFICATION</strong> - Registrant identification is not clear.  Upload a better image to retry</li><li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_IDENTIFICATION</strong> - Registrant identification is incomplete</li><li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_REGISTRATION_LETTER</strong> - Registration letter is incomplete</li><li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_IDENTITY_CARD</strong> - Provided identity card is inconsistent with the identity card on record</li><li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_ORGANIZATION_CODE</strong> - Provided organization information is inconsistent with the results obtained using the submitted organization code</li><li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_REGISTRANT_NAME</strong> - Name on the registrant identification does not match the name in the system</li><li><strong style='margin-left: 12px;'>REJECTED_INVALID_BUSINESS_LICENSE_OR_ORGANIZATION_CODE</strong> - Your document contains an invalid business license or organization code certificate number</li><li><strong style='margin-left: 12px;'>REJECTED_INVALID_DOCUMENT</strong> - Document is invalid.  Please upload another document to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_ID</strong> - Business id does not match the business id in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_NAME</strong> - Business name does not match the business name in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_ID</strong> - Document id does not match the id in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_NAME</strong> - Document name does not match the name in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_TYPE</strong> - Document type does not match the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_INFO</strong> - The information provided for the registrant does not match the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_LOCALITY</strong> - Registrant region is overseas, but a local identity document was provided</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_NAME</strong> - Registrant name has been changed, so the request must be resubmitted</li><li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_OPEN</strong> - Registrant identification could not be opened.  Please upload the document again to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_VERIFY</strong> - Unable to initiate verification.  Please upload the document again to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_UNKNOWN_ERROR</strong> - Document was rejected due to an unknown error. For more information, contact customer support</li><li><strong style='margin-left: 12px;'>UNABLE_TO_RETRIEVE_STATUS</strong> - Unable to retrieve status for the real name verification process.  Retry, if this status persists, contact customer support</li></ul>",
          default: undefined,
        },
      ),
    ),
  },
  { additionalProperties: false },
)

export const DomainDetailV2Schema = t.Object(
  {
    actions: t.Optional(
      t.Array(ActionSchema, { description: 'List of current actions in progress for this domain' }),
    ),
    authCode: t.String({ description: 'Authorization code for transferring the Domain' }),
    contacts: DomainContactsV2Schema,
    createdAt: t.String({ description: 'Date and time when this domain was created' }),
    deletedAt: t.Optional(t.String({ description: 'Date and time when this domain was deleted' })),
    dnssecRecords: t.Optional(
      t.Array(DomainDnssecSchema, { description: 'List of active DNSSEC records for this domain' }),
    ),
    domain: t.String({ description: 'Name of the domain' }),
    domainId: t.String({ description: 'Unique identifier for this Domain' }),
    expirationProtected: t.Boolean({
      description: 'Whether or not the domain is protected from expiration',
    }),
    expiresAt: t.Optional(t.String({ description: 'Date and time when this domain will expire' })),
    holdRegistrar: t.Boolean({
      description: 'Whether or not the domain is on-hold by the registrar',
    }),
    hostnames: t.Optional(t.Array(t.String(), { description: 'Hostnames owned by the domain' })),
    locked: t.Boolean({ description: 'Whether or not the domain is locked to prevent transfers' }),
    modifiedAt: t.Optional(
      t.String({ description: 'Date and time when this domain was last modified' }),
    ),
    nameServers: t.Array(t.String(), {
      description: 'Fully-qualified domain names for DNS servers',
    }),
    privacy: t.Boolean({ description: 'Whether or not the domain has privacy protection' }),
    registrarCreatedAt: t.Optional(
      t.String({ description: 'Date and time when this domain was created by the registrar' }),
    ),
    registryStatusCodes: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            "The current registry status codes of the domain<br/><ul><li><strong style='margin-left: 12px;'>ADD_PERIOD</strong> - This grace period is provided after the initial registration of a domain name.</li><li><strong style='margin-left: 12px;'>AUTO_RENEW_PERIOD</strong> - This grace period is provided after a domain name registration period expires and is extended (renewed) automatically by the registry.</li><li><strong style='margin-left: 12px;'>CLIENT_DELETE_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to delete the domain.</li><li><strong style='margin-left: 12px;'>CLIENT_HOLD</strong> - This status code tells your domain's registry to not activate your domain in the DNS and as a consequence, it will not resolve.</li><li><strong style='margin-left: 12px;'>CLIENT_RENEW_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to renew your domain.</li><li><strong style='margin-left: 12px;'>CLIENT_TRANSFER_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to transfer the domain from your current registrar to another.</li><li><strong style='margin-left: 12px;'>CLIENT_UPDATE_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to update the domain.</li><li><strong style='margin-left: 12px;'>INACTIVE</strong> - This status code indicates that delegation information (name servers) has not been associated with your domain.</li><li><strong style='margin-left: 12px;'>OK</strong> - This is the standard status for a domain, meaning it has no pending operations or prohibitions.</li><li><strong style='margin-left: 12px;'>PENDING_CREATE</strong> - This status code indicates that a request to create your domain has been received and is being processed.</li><li><strong style='margin-left: 12px;'>PENDING_DELETE</strong> - This status code indicates that the domain is either in a redemption period if combined with either REDEMPTION_PERIOD or PENDING_RESTORE, if not combined with these, then indicates that the redemption period for the domain has ended and domain will be be purged and dropped from the registry database.</li><li><strong style='margin-left: 12px;'>PENDING_RENEW</strong> - This status code indicates that a request to renew your domain has been received and is being processed.</li><li><strong style='margin-left: 12px;'>PENDING_RESTORE</strong> - This status code indicates that your registrar has asked the registry to restore your domain that was in REDEMPTION_PERIOD status</li><li><strong style='margin-left: 12px;'>PENDING_TRANSFER</strong> - This status code indicates that a request to transfer your domain to a new registrar has been received and is being processed.</li><li><strong style='margin-left: 12px;'>PENDING_UPDATE</strong> - This status code indicates that a request to update your domain has been received and is being processed.</li><li><strong style='margin-left: 12px;'>REDEMPTION_PERIOD</strong> - This status code indicates that your registrar has asked the registry to delete your domain.</li><li><strong style='margin-left: 12px;'>RENEW_PERIOD</strong> - This grace period is provided after a domain name registration period is explicitly extended (renewed) by the registrar.</li><li><strong style='margin-left: 12px;'>SERVER_DELETE_PROHIBITED</strong> - This status code prevents your domain from being deleted. </li><li><strong style='margin-left: 12px;'>SERVER_HOLD</strong> - This status code is set by your domain's Registry Operator. Your domain is not activated in the DNS.</li><li><strong style='margin-left: 12px;'>SERVER_RENEW_PROHIBITED</strong> - This status code indicates your domain's Registry Operator will not allow your registrar to renew your domain.</li><li><strong style='margin-left: 12px;'>SERVER_TRANSFER_PROHIBITED</strong> - This status code prevents your domain from being transferred from your current registrar to another. </li><li><strong style='margin-left: 12px;'>SERVER_UPDATE_PROHIBITED</strong> - This status code locks your domain preventing it from being updated.</li><li><strong style='margin-left: 12px;'>TRANSFER_PERIOD</strong> - This grace period is provided after the successful transfer of a domain name from one registrar to another. </li></ul>",
        },
      ),
    ),
    renewAuto: t.Boolean({
      description: 'Whether or not the domain is configured to automatically renew',
    }),
    renewDeadline: t.String({ description: 'Date the domain must renew on' }),
    renewal: t.Optional(RenewalDetailsSchema),
    status: t.UnionEnum(
      [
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
      ],
      {
        description:
          "The current status of the domain<br/><ul><li><strong style='margin-left: 12px;'>ACTIVE</strong> - Domain has been registered and is active.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - Domain has been cancelled by the user or system, and is not be reclaimable.</li><li><strong style='margin-left: 12px;'>DELETED_REDEEMABLE</strong> - Domain is deleted but is redeemable.</li><li><strong style='margin-left: 12px;'>EXPIRED</strong> - Domain has expired.</li><li><strong style='margin-left: 12px;'>FAILED</strong> - Domain registration or transfer error.</li><li><strong style='margin-left: 12px;'>LOCKED_REGISTRAR</strong> - Domain is locked at the registrar - this is usually the result of a spam, abuse, etc.</li><li><strong style='margin-left: 12px;'>PARKED</strong> - Domain has been parked.</li><li><strong style='margin-left: 12px;'>HELD_REGISTRAR</strong> - Domain is held at the registrar and cannot be transferred or modified - this is usually the result of a dispute.</li><li><strong style='margin-left: 12px;'>OWNERSHIP_CHANGED</strong> - Domain has been moved to another account.</li><li><strong style='margin-left: 12px;'>PENDING_TRANSFER</strong> - Domain transfer has been requested and is pending the transfer process.</li><li><strong style='margin-left: 12px;'>PENDING_REGISTRATION</strong> - Domain is pending setup at the registry.</li><li><strong style='margin-left: 12px;'>REPOSSESSED</strong> - Domain has been confiscated - this is usually the result of a chargeback, fraud, abuse, etc.).</li><li><strong style='margin-left: 12px;'>SUSPENDED</strong> - Domain is in violation and has been suspended.</li><li><strong style='margin-left: 12px;'>TRANSFERRED</strong> - Domain has been transferred to another registrar.</li></ul>",
        default: undefined,
      },
    ),
    subaccountId: t.Optional(
      t.String({ description: 'Reseller subaccount shopperid who can manage the domain' }),
    ),
    transferAwayEligibleAt: t.Optional(
      t.String({ description: 'Date and time when this domain is eligible to transfer' }),
    ),
    transferProtected: t.Boolean({
      description: 'Whether or not the domain is protected from transfer',
    }),
    verifications: t.Optional(VerificationsDomainV2Schema),
  },
  { additionalProperties: false },
)

export const DomainForwardingMaskSchema = t.Object({
  description: t.Optional(
    t.String({
      description: 'A short description of your website to display in search engine results.',
    }),
  ),
  keywords: t.Optional(
    t.String({
      description:
        'A list of comma-separated keywords that describes the content and purpose of your website.',
    }),
  ),
  title: t.Optional(
    t.String({ description: 'Displays at the top of the browser window and in search results.' }),
  ),
})

export const DomainForwardingSchema = t.Object({
  fqdn: t.String({
    description:
      'The fqdn (domain or sub domain) to forward (ex somedomain.com or sub.somedomain.com)',
  }),
  mask: t.Optional(DomainForwardingMaskSchema),
  type: t.UnionEnum(['MASKED', 'REDIRECT_PERMANENT', 'REDIRECT_TEMPORARY'], {
    description:
      "The type of fowarding to implement<br/><ul><li><strong style='margin-left: 12px;'>MASKED</strong> - Prevents the forwarded domain or subdomain URL from displaying in the browser's address bar.</li><li><strong style='margin-left: 12px;'>REDIRECT_PERMANENT*</strong> - Redirects to the url you specified in the forwardTo field using a `301 Moved Permanently` HTTP response. The HTTP 301 response code tells user-agents (including search engines) that the location has permanently moved.</li><li><strong style='margin-left: 12px;'>REDIRECT_TEMPORARY</strong> - Redirects to the url you specified in the forwardTo field using a `302 Found` HTTP response. The HTTP 302 response code tells user-agents (including search engines) that the location has temporarily moved.</li></ul>",
    default: 'REDIRECT_PERMANENT',
  }),
  url: t.String({
    format: 'url',
    description:
      'Forwards http(s) traffic to this destination url (ex. http://www.somedomain.com/)',
  }),
})

export const DomainForwardingCreateSchema = t.Object({
  mask: t.Optional(DomainForwardingMaskSchema),
  type: t.UnionEnum(['MASKED', 'REDIRECT_PERMANENT', 'REDIRECT_TEMPORARY'], {
    description:
      "The type of fowarding to implement<br/><ul><li><strong style='margin-left: 12px;'>MASKED</strong> - Prevents the forwarded domain or subdomain URL from displaying in the browser's address bar.</li><li><strong style='margin-left: 12px;'>REDIRECT_PERMANENT*</strong> - Redirects to the url you specified in the forwardTo field using a `301 Moved Permanently` HTTP response. The HTTP 301 response code tells user-agents (including search engines) that the location has permanently moved.</li><li><strong style='margin-left: 12px;'>REDIRECT_TEMPORARY</strong> - Redirects to the url you specified in the forwardTo field using a `302 Found` HTTP response. The HTTP 302 response code tells user-agents (including search engines) that the location has temporarily moved.</li></ul>",
    default: 'REDIRECT_PERMANENT',
  }),
  url: t.String({
    format: 'url',
    description:
      'Forwards http(s) traffic to this destination url (ex. http://www.somedomain.com/)',
  }),
})

export const DomainNotificationSchema = t.Object({
  addedAt: t.String({ description: 'The date the notification was added', default: '' }),
  metadata: t.Optional(
    t.Object(
      {},
      {
        description:
          'The notification data for the given type as specifed by GET /v2/customers/{customerId}/domains/notifications/schema',
        default: '',
      },
    ),
  ),
  notificationId: t.String({
    description:
      'The notification ID to be used in POST /v2/customers/{customerId}/domains/notifications to acknowledge the notification',
    default: '',
  }),
  requestId: t.Optional(
    t.String({
      description:
        'A client provided identifier (via X-Request-Id header) indicating the request this notification is for',
    }),
  ),
  resource: t.String({ description: 'The resource the notification pertains to.', default: '' }),
  resourceType: t.UnionEnum(['CONTACT', 'DOMAIN', 'HOST'], {
    description: 'The type of resource the notification relates to',
    default: undefined,
  }),
  status: t.UnionEnum(['AWAITING', 'CANCELLED', 'FAILED', 'PENDING', 'SUCCESS'], {
    description: 'The resulting status of the action.',
    default: undefined,
  }),
  type: t.UnionEnum(
    [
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
    ],
    { description: 'The type of action the notification relates to', default: undefined },
  ),
})

export const DomainNotificationTypeSchema = t.Object({
  type: t.UnionEnum(
    [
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
    ],
    { description: 'The notification type', default: undefined },
  ),
})

export const DomainPurchaseSchema = t.Object({
  consent: ConsentSchema,
  contactAdmin: t.Optional(ContactSchema),
  contactBilling: t.Optional(ContactSchema),
  contactRegistrant: t.Optional(ContactSchema),
  contactTech: t.Optional(ContactSchema),
  domain: t.String({
    description:
      'For internationalized domain names with non-ascii characters, the domain name is converted to punycode before format and pattern validation rules are checked',
  }),
  nameServers: t.Optional(t.Array(t.String())),
  period: t.Optional(
    t.Integer({ format: 'integer-positive', minimum: 1, maximum: 10, default: 1 }),
  ),
  privacy: t.Optional(t.Boolean({ default: false })),
  renewAuto: t.Optional(t.Boolean({ default: true })),
})

export const DomainPurchaseResponseSchema = t.Object({
  currency: t.Optional(
    t.String({ description: 'Currency in which the `total` is listed', default: 'USD' }),
  ),
  itemCount: t.Integer({
    format: 'integer-positive',
    maximum: 9007199254740991,
    description: 'Number items included in the order',
  }),
  orderId: t.Integer({
    format: 'int64',
    maximum: 9007199254740991,
    description: 'Unique identifier of the order processed to purchase the domain',
  }),
  total: t.Integer({
    format: 'currency-micro-unit',
    maximum: 9007199254740991,
    description: 'Total cost of the domain and any selected add-ons',
  }),
})

export const DomainRedeemV2Schema = t.Object(
  { consent: ConsentRedemptionSchema },
  { additionalProperties: false },
)

export const DomainRenewSchema = t.Object({
  period: t.Optional(
    t.Integer({
      format: 'integer-positive',
      minimum: 1,
      maximum: 10,
      description:
        'Number of years to extend the Domain. Must not exceed maximum for TLD. When omitted, defaults to `period` specified during original purchase',
    }),
  ),
})

export const DomainSuggestionSchema = t.Object({
  domain: t.String({ description: 'Suggested domain name' }),
})

export const DomainSummarySchema = t.Object({
  authCode: t.Optional(t.String({ description: 'Authorization code for transferring the Domain' })),
  contactAdmin: t.Optional(ContactSchema),
  contactBilling: t.Optional(ContactSchema),
  contactRegistrant: ContactSchema,
  contactTech: t.Optional(ContactSchema),
  createdAt: t.Date({ description: 'Date and time when this domain was created' }),
  deletedAt: t.Optional(t.Date({ description: 'Date and time when this domain was deleted' })),
  domain: t.String({ description: 'Name of the domain' }),
  domainId: t.Number({ format: 'double', description: 'Unique identifier for this Domain' }),
  expirationProtected: t.Boolean({
    description: 'Whether or not the domain is protected from expiration',
  }),
  expires: t.Optional(t.Date({ description: 'Date and time when this domain will expire' })),
  exposeWhois: t.Optional(
    t.Boolean({
      description: 'Whether or not the domain contact details should be shown in the WHOIS',
    }),
  ),
  holdRegistrar: t.Boolean({
    description: 'Whether or not the domain is on-hold by the registrar',
  }),
  locked: t.Boolean({ description: 'Whether or not the domain is locked to prevent transfers' }),
  nameServers: t.Optional(
    t.Array(t.String(), { description: 'Fully-qualified domain names for DNS servers' }),
  ),
  privacy: t.Boolean({ description: 'Whether or not the domain has privacy protection' }),
  registrarCreatedAt: t.Optional(
    t.String({ description: 'Date and time when this domain was created by the registrar' }),
  ),
  renewAuto: t.Boolean({
    description: 'Whether or not the domain is configured to automatically renew',
  }),
  renewDeadline: t.Date({ description: 'Date the domain must renew on' }),
  renewable: t.Optional(
    t.Boolean({ description: 'Whether or not the domain is eligble for renewal based on status' }),
  ),
  status: t.String({
    description:
      "Processing status of the domain<br/><ul>\n<li><strong style='margin-left: 12px;'>ACTIVE</strong> - All is well</li>\n<li><strong style='margin-left: 12px;'>AWAITING*</strong> - System is waiting for the end-user to complete an action</li>\n<li><strong style='margin-left: 12px;'>CANCELLED*</strong> - Domain has been cancelled, and may or may not be reclaimable</li>\n<li><strong style='margin-left: 12px;'>CONFISCATED</strong> - Domain has been confiscated, usually for abuse, chargeback, or fraud</li>\n<li><strong style='margin-left: 12px;'>DISABLED*</strong> - Domain has been disabled</li>\n<li><strong style='margin-left: 12px;'>EXCLUDED*</strong> - Domain has been excluded from Firehose registration</li>\n<li><strong style='margin-left: 12px;'>EXPIRED*</strong> - Domain has expired</li>\n<li><strong style='margin-left: 12px;'>FAILED*</strong> - Domain has failed a required action, and the system is no longer retrying</li>\n<li><strong style='margin-left: 12px;'>HELD*</strong> - Domain has been placed on hold, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>LOCKED*</strong> - Domain has been locked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PARKED*</strong> - Domain has been parked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PENDING*</strong> - Domain is working its way through an automated workflow</li>\n<li><strong style='margin-left: 12px;'>RESERVED*</strong> - Domain is reserved, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>REVERTED</strong> - Domain has been reverted, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>SUSPENDED*</strong> - Domain has been suspended, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>TRANSFERRED*</strong> - Domain has been transferred out</li>\n<li><strong style='margin-left: 12px;'>UNKNOWN</strong> - Domain is in an unknown state</li>\n<li><strong style='margin-left: 12px;'>UNLOCKED*</strong> - Domain has been unlocked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UNPARKED*</strong> - Domain has been unparked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UPDATED*</strong> - Domain ownership has been transferred to another account</li>\n</ul>",
  }),
  transferAwayEligibleAt: t.Optional(
    t.Date({ description: 'Date and time when this domain is eligible to transfer' }),
  ),
  transferProtected: t.Boolean({
    description: 'Whether or not the domain is protected from transfer',
  }),
})

export const DomainTransferInSchema = t.Object({
  authCode: t.String({
    description: 'Authorization code from registrar for transferring a domain',
  }),
  consent: ConsentSchema,
  contactAdmin: t.Optional(ContactSchema),
  contactBilling: t.Optional(ContactSchema),
  contactRegistrant: t.Optional(ContactSchema),
  contactTech: t.Optional(ContactSchema),
  period: t.Optional(
    t.Integer({
      format: 'integer-positive',
      minimum: 1,
      maximum: 10,
      description:
        'Can be more than 1 but no more than 10 years total including current registration length',
      default: 1,
    }),
  ),
  privacy: t.Optional(
    t.Boolean({ description: 'Whether or not privacy has been requested', default: false }),
  ),
  renewAuto: t.Optional(
    t.Boolean({
      description: 'Whether or not the domain should be configured to automatically renew',
      default: true,
    }),
  ),
})

export const DomainUpdateSchema = t.Object({
  consent: t.Optional(ConsentDomainUpdateSchema),
  exposeWhois: t.Optional(
    t.Boolean({
      description: 'Whether or not the domain contact details should be shown in the WHOIS',
    }),
  ),
  locked: t.Optional(
    t.Boolean({ description: 'Whether or not the domain should be locked to prevent transfers' }),
  ),
  nameServers: t.Optional(
    t.Array(t.Unknown(), {
      description: 'Fully-qualified domain names for Name Servers to associate with the domain',
    }),
  ),
  renewAuto: t.Optional(
    t.Boolean({
      description: 'Whether or not the domain should be configured to automatically renew',
    }),
  ),
  subaccountId: t.Optional(
    t.String({ description: 'Reseller subaccount shopperid who can manage the domain' }),
  ),
})

export const DomainsContactsBulkSchema = t.Object({
  contactAdmin: t.Optional(ContactSchema),
  contactBilling: t.Optional(ContactSchema),
  contactPresence: t.Optional(ContactSchema),
  contactRegistrant: t.Optional(ContactSchema),
  contactTech: t.Optional(ContactSchema),
  domains: t.Array(t.String(), {
    description:
      'An array of domain names to be validated against. Alternatively, you can specify the extracted tlds. However, full domain names are required if the tld is `uk`',
  }),
  entityType: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { description: 'Canadian Presence Requirement (CA)', default: undefined },
    ),
  ),
})

export const ErrorSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
})

export const ErrorFieldDomainContactsValidateSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  domains: t.Array(t.String(), {
    description:
      'An array of domain names the error is for. If tlds are specified in the request, `domains` will contain tlds. For example, if `domains` in request is ["test1.com", "test2.uk", "net"], and the field is invalid for com and net, then one of the `fields` in response will have ["test1.com", "net"] as `domains`',
  }),
  message: t.Optional(
    t.String({
      description:
        'Human-readable, English description of the problem with the contents of the field',
    }),
  ),
  path: t.String({
    description:
      '1) JSONPath referring to the field within the data containing an error<br/>or<br/>2) JSONPath referring to an object containing an error',
  }),
  pathRelated: t.Optional(
    t.String({
      description:
        'JSONPath referring to the field on the object referenced by `path` containing an error',
    }),
  ),
})

export const ErrorDomainContactsValidateSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldDomainContactsValidateSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
  stack: t.Optional(
    t.Array(t.String(), {
      description:
        'Stack trace indicating where the error occurred.<br/>NOTE: This attribute <strong>MAY</strong> be included for Development and Test environments. However, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
    }),
  ),
})

export const ErrorLimitSchema = t.Object({
  code: t.String({
    description:
      'Short identifier for the error, suitable for indicating the specific error within client code',
  }),
  fields: t.Optional(
    t.Array(ErrorFieldSchema, {
      description: 'List of the specific fields, and the errors found with their contents',
    }),
  ),
  message: t.Optional(
    t.String({ description: 'Human-readable, English description of the error' }),
  ),
  retryAfterSec: t.Integer({
    format: 'integer-positive',
    maximum: 9007199254740991,
    description: 'Number of seconds to wait before attempting a similar request',
  }),
})

export const JsonDataTypeSchema = t.Object({
  format: t.Optional(t.String()),
  pattern: t.Optional(t.String()),
  type: t.String(),
})

export const JsonPropertySchema = t.Object({
  defaultValue: t.Optional(t.String()),
  format: t.Optional(t.String()),
  items: t.Optional(t.Object({})),
  maxItems: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  maximum: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  minItems: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  minimum: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  pattern: t.Optional(t.String()),
  required: t.Boolean(),
  type: t.String(),
})

export const JsonSchemaSchema = t.Recursive((Self) =>
  t.Object({
    id: t.String(),
    models: t.Object({}),
    properties: t.Object({}),
    required: t.Array(t.String()),
  }),
)

export const LegalAgreementSchema = t.Object({
  agreementKey: t.String({ description: 'Unique identifier for the legal agreement' }),
  content: t.String({ description: 'Contents of the legal agreement, suitable for embedding' }),
  title: t.String({ description: 'Title of the legal agreement' }),
  url: t.Optional(
    t.String({ format: 'url', description: 'URL to a page containing the legal agreement' }),
  ),
})

export const MaintenanceSchema = t.Object(
  {
    createdAt: t.String({ description: 'Date and time (UTC) when this maintenance was created' }),
    endsAt: t.String({ description: 'Date and time (UTC) when this maintenance will complete' }),
    environment: t.UnionEnum(['OTE', 'PRODUCTION'], {
      description:
        "The environment on which the maintenance will be performed<br/><ul><li><strong style='margin-left: 12px;'>OTE</strong> - The Operational Testing Environment.</li><li><strong style='margin-left: 12px;'>PRODUCTION</strong> - The Live Production Environment.</li></ul>",
      default: undefined,
    }),
    maintenanceId: t.String({ description: 'The identifier for the system maintenance' }),
    modifiedAt: t.String({
      description: 'Date and time (UTC) when this maintenance was last modified',
    }),
    reason: t.UnionEnum(['EMERGENCY', 'PLANNED'], {
      description:
        "The reason for the maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>EMERGENCY</strong> - Unexpected Emergency maintenance.</li><li><strong style='margin-left: 12px;'>PLANNED</strong> - Planned system maintenance.</li></ul>",
      default: undefined,
    }),
    startsAt: t.String({ description: 'Date and time (UTC) when this maintenance will start' }),
    status: t.UnionEnum(['ACTIVE', 'CANCELLED'], {
      description:
        "The status of maintenance<br/><ul><li><strong style='margin-left: 12px;'>ACTIVE</strong> - The upcoming maintenance is active.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - The upcoming maintenance has been cancelled.</li></ul>",
      default: undefined,
    }),
    summary: t.String({ description: 'A brief description of what is being performed' }),
    tlds: t.Optional(
      t.Array(t.String(), {
        description:
          'List of tlds that are in maintenance.  Generally only applies when `type` is REGISTRY',
      }),
    ),
    type: t.UnionEnum(['API', 'REGISTRY', 'UI'], {
      description:
        "The type of maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>API</strong> - Programmatic Api components.</li><li><strong style='margin-left: 12px;'>REGISTRY</strong> - The underlying Registry providing the tld(s).</li><li><strong style='margin-left: 12px;'>UI</strong> - User Interface components.</li></ul>",
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const MaintenanceSystemSchema = t.Object(
  {
    impact: t.Array(
      t.UnionEnum(['DELAYED', 'DOWN', 'NON_AUTHORITATIVE', 'PARTIAL'], { default: undefined }),
      {
        description:
          "The impact of the maintenance to the system<br/><ul><li><strong style='margin-left: 12px;'>DELAYED</strong> - This response generally applies to systems where the request is queued up and processed once the system is back online.</li><li><strong style='margin-left: 12px;'>DOWN</strong> - The system will be entirely offline; errors are expected.</li><li><strong style='margin-left: 12px;'>NON_AUTHORITATIVE</strong> - This response generally applies to DOMAIN_CHECKS and DOMAIN_MANAGEMENT `system` values where a cached answer will be supplied.</li><li><strong style='margin-left: 12px;'>PARTIAL</strong> - The system will experience partial feature outages; some errors are expected.</li></ul>",
      },
    ),
    name: t.UnionEnum(
      [
        'DOMAIN_CHECKS',
        'DOMAIN_MANAGEMENT',
        'DOMAIN_REGISTRATION',
        'DOMAIN_REGISTRATION_DATA',
        'DOMAIN_RESOLUTION',
        'RESELLER_ADMIN_PORTAL',
        'RESELLER_STOREFRONT',
      ],
      {
        description:
          "The name of the system affected by the maintenance<br/><ul><li><strong style='margin-left: 12px;'>DOMAIN_CHECKS</strong> - Refers to domain availability checks.</li><li><strong style='margin-left: 12px;'>DOMAIN_MANAGEMENT</strong> - Refers to domain management options including various update options on the domain, contacts, records, etc.</li><li><strong style='margin-left: 12px;'>DOMAIN_REGISTRATION</strong> - Refers to domain registrations, renewals, transfers.</li><li><strong style='margin-left: 12px;'>DOMAIN_REGISTRATION_DATA</strong> - Refers to RDAP and WHOIS Service queries for domains.</li><li><strong style='margin-left: 12px;'>DOMAIN_RESOLUTION</strong> - Refers to DNS resolution for domains.</li><li><strong style='margin-left: 12px;'>RESELLER_ADMIN_PORTAL</strong> - Refers to Admin portals to manage the reseller account and settings.</li><li><strong style='margin-left: 12px;'>RESELLER_STOREFRONT</strong> - Refers to the Reseller Storefront features (Standard and Custom).</li></ul>",
        default: undefined,
      },
    ),
  },
  { additionalProperties: false },
)

export const MaintenanceDetailSchema = t.Object(
  {
    createdAt: t.String({ description: 'Date and time (UTC) when this maintenance was created' }),
    endsAt: t.String({ description: 'Date and time (UTC) when this maintenance will complete' }),
    environment: t.UnionEnum(['OTE', 'PRODUCTION'], {
      description:
        "The environment on which the maintenance will be performed<br/><ul><li><strong style='margin-left: 12px;'>OTE</strong> - The Operational Testing Environment.</li><li><strong style='margin-left: 12px;'>PRODUCTION</strong> - The Live Production Environment.</li></ul>",
      default: undefined,
    }),
    maintenanceId: t.String({ description: 'The identifier for the system maintenance' }),
    modifiedAt: t.String({
      description: 'Date and time (UTC) when this maintenance was last modified',
    }),
    reason: t.UnionEnum(['EMERGENCY', 'PLANNED'], {
      description:
        "The reason for the maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>EMERGENCY</strong> - Unexpected Emergency maintenance.</li><li><strong style='margin-left: 12px;'>PLANNED</strong> - Planned system maintenance.</li></ul>",
      default: undefined,
    }),
    startsAt: t.String({ description: 'Date and time (UTC) when this maintenance will start' }),
    status: t.UnionEnum(['ACTIVE', 'CANCELLED'], {
      description:
        "The status of maintenance<br/><ul><li><strong style='margin-left: 12px;'>ACTIVE</strong> - The upcoming maintenance is active.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - The upcoming maintenance has been cancelled.</li></ul>",
      default: undefined,
    }),
    summary: t.String({ description: 'A brief description of what is being performed' }),
    systems: t.Optional(
      t.Array(MaintenanceSystemSchema, {
        description: 'List of systems that are impacted by the maintenance.',
      }),
    ),
    tlds: t.Optional(
      t.Array(t.String(), {
        description:
          'List of tlds that are in maintenance.  Generally only applies when `type` is REGISTRY',
      }),
    ),
    type: t.UnionEnum(['API', 'REGISTRY', 'UI'], {
      description:
        "The type of maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>API</strong> - Programmatic Api components.</li><li><strong style='margin-left: 12px;'>REGISTRY</strong> - The underlying Registry providing the tld(s).</li><li><strong style='margin-left: 12px;'>UI</strong> - User Interface components.</li></ul>",
      default: undefined,
    }),
  },
  { additionalProperties: false },
)

export const PrivacyPurchaseSchema = t.Object({ consent: ConsentSchema })

export const RealNameValidationSchema = t.Object({
  status: t.Optional(
    t.UnionEnum(
      [
        'APPROVED',
        'PENDING',
        'PENDING_ASSOCIATION_WITH_DOMAIN',
        'PENDING_SUBMISSION_TO_VERIFICATION_SERVICE',
        'PENDING_VERIFICATION_SERVICE_REPLY',
        'PENDING_SUBMISSION_TO_REGISTRY',
        'PENDING_REGISTRY_REPLY',
        'PENDING_DOMAIN_UPDATE',
        'REJECTED',
      ],
      { default: undefined },
    ),
  ),
})

export const TldSummarySchema = t.Object({
  name: t.String({ description: 'Name of the top-level domain' }),
  type: t.UnionEnum(['COUNTRY_CODE', 'GENERIC'], {
    description: 'Type of the top-level domain',
    default: 'GENERIC',
  }),
})

export const DomainSchema = t.Object({ id: t.Optional(t.Number({ format: 'double' })) })
