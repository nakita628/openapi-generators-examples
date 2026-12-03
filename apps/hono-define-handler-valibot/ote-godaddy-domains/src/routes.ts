import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ErrorFieldSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  message: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Human-readable, English description of the problem with the contents of the field',
      ),
    ),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    ),
  ),
  pathRelated: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'JSONPath referring to a field containing an error, which is referenced by `path`',
      ),
    ),
  ),
})

export type ErrorField = v.InferOutput<typeof ErrorFieldSchema>

export const ActionReasonSchema = v.strictObject({
  code: v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z_][A-Z0-9_]*$/)),
    v.description(
      'Short identifier, suitable for indicating the reason for the current status and how to handle within client code',
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.array(ErrorFieldSchema),
      v.description('List of the specific fields, and the errors found with their contents'),
    ),
  ),
  message: v.optional(
    v.pipe(v.string(), v.description('Human-readable, English description of the code')),
  ),
})

export type ActionReason = v.InferOutput<typeof ActionReasonSchema>

export const ActionSchema = v.object({
  completedAt: v.optional(
    v.pipe(v.string(), v.description('Timestamp indicating when the action was completed')),
  ),
  createdAt: v.pipe(v.string(), v.description('Timestamp indicating when the action was created')),
  modifiedAt: v.optional(
    v.pipe(v.string(), v.description('Timestamp indicating when the action was last modified')),
  ),
  origination: v.pipe(
    v.picklist(['USER', 'SYSTEM']),
    v.description(
      "The origination of the action<br/><ul><li><strong style='margin-left: 12px;'>USER</strong> - These are user requests.</li><li><strong style='margin-left: 12px;'>SYSTEM</strong> - These are system processing actions.</li></ul>",
    ),
  ),
  reason: v.optional(ActionReasonSchema),
  requestId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A client provided identifier (via X-Request-Id header) used for tracking individual requests',
      ),
    ),
  ),
  startedAt: v.optional(
    v.pipe(v.string(), v.description('Timestamp indicating when the action was started')),
  ),
  status: v.pipe(
    v.optional(
      v.picklist(['ACCEPTED', 'AWAITING', 'CANCELLED', 'FAILED', 'PENDING', 'SUCCESS']),
      'ACCEPTED',
    ),
    v.description(
      "The current status of the action<br/><ul><li><strong style='margin-left: 12px;'>ACCEPTED</strong> - The action has been queued, processing has not started.</li><li><strong style='margin-left: 12px;'>AWAITING</strong> - The action is waiting on a user input.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - The action has been cancelled by the user.</li><li><strong style='margin-left: 12px;'>FAILED</strong> - An error occurred while the action was processing, no more processing will be performed.</li><li><strong style='margin-left: 12px;'>PENDING</strong> - The action is being processed.</li><li><strong style='margin-left: 12px;'>SUCCESS</strong> - The action has completed, no additional processing is required.</li></ul>",
    ),
  ),
  type: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The type of action being performed<br/><ul><li><strong style='margin-left: 12px;'>AUTH_CODE_PURCHASE</strong> - Request for an auth code for a .de domain via POST /v2/customers/{customerId}/domains/{domain}/purchaseAuthCode.</li><li><strong style='margin-left: 12px;'>AUTH_CODE_REGENERATE</strong> - Request to regenerate the authCode for a domain via POST /v2/customers/{customerId}/domains/{domain}/regenerateAuthCode</li><li><strong style='margin-left: 12px;'>AUTO_RENEWAL</strong> - A Domain Auto Renew is in progress.</li><li><strong style='margin-left: 12px;'>BACKORDER_PURCHASE</strong> - Request to purchase a domain backorder via POST /v2/customers/{customerId}/domains/backorders/purchase.</li><li><strong style='margin-left: 12px;'>BACKORDER_DELETE</strong> - Request to cancel the current domain backorder via DELETE /v2/customers/{customerId}/domains/backorders/{domain}.</li><li><strong style='margin-left: 12px;'>BACKORDER_UPDATE</strong> - Request update the current domain backorder via PATCH /v2/customers/{customerId}/domains/backorders/{domain}.</li><li><strong style='margin-left: 12px;'>CONTACT_CREATE</strong> - Request to create a contact via POST /v2/customers/{customerId}/domains/contacts.</li><li><strong style='margin-left: 12px;'>CONTACT_DELETE</strong> - Request to delete a contact via DELETE /v2/customers/{customerId}/domains/contacts/{contactId}</li><li><strong style='margin-left: 12px;'>CONTACT_UPDATE</strong> - Request to update a contact via PATCH /v2/customers/{customerId}/domains/contacts/{contactId}</li><li><strong style='margin-left: 12px;'>DNS_VERIFICATION</strong> - Domain requires zone file setup.</li><li><strong style='margin-left: 12px;'>DNSSEC_CREATE</strong> - Request to create DNSSEC record for the domain via PATCH /v2/customers/{customerId}/domains/{domain}/dnssecRecords.</li><li><strong style='margin-left: 12px;'>DNSSEC_DELETE</strong> - Request to delete DNSSEC record for the domain via DELETE /v2/customers/{customerId}/domains/{domain}/dnssecRecords.</li><li><strong style='margin-left: 12px;'>DOMAIN_DELETE</strong> - Request to delete the domain via DELETE /v2/customers/{customerId}/domains/{domain}</li><li><strong style='margin-left: 12px;'>DOMAIN_UPDATE</strong> - Request to update the domain via PATCH /v2/customers/{customerId}/domains/{domain}</li><li><strong style='margin-left: 12px;'>DOMAIN_UPDATE_CONTACTS</strong> -Request to update the domain contacts via PATCH /v2/customers/{customerId}/domains/{domain}/contacts</li><li><strong style='margin-left: 12px;'>DOMAIN_UPDATE_NAME_SERVERS</strong> - Request to update the domain name servers via PUT /v2/customers/{customerId}/domains/{domain}/nameServers</li><li><strong style='margin-left: 12px;'>EXPIRY</strong> - A Domain Expiration is in progress.</li><li><strong style='margin-left: 12px;'>HOST_CREATE</strong> - Request to create a hostname via PUT /v2/customers/{customerId}/domains/{domain}/hosts/{hostname}</li><li><strong style='margin-left: 12px;'>HOST_DELETE</strong> - Request to delete a hostname via DELETE /v2/customers/{customerId}/domains/{domain}/hosts/{hostname}</li><li><strong style='margin-left: 12px;'>ICANN_VERIFICATION</strong> - Domain requires registrant verification for Icann.</li><li><strong style='margin-left: 12px;'>PREMIUM</strong> - Premium Domain domain sale is in progress.</li><li><strong style='margin-left: 12px;'>PRIVACY_PURCHASE</strong> - Request to purchase privacy for a domain via POST /v2/customers/{customerId}/domains/{domain}/privacy/purchase</li><li><strong style='margin-left: 12px;'>PRIVACY_DELETE</strong> - Request to remove privacy from a domain via DELETE /v2/customers/{customerId}/domains/{domain}/privacy</li><li><strong style='margin-left: 12px;'>REDEEM</strong> - Request to redeem a domain via POST /v2/customers/{customerId}/domains/{domain}/redeem</li><li><strong style='margin-left: 12px;'>REGISTER</strong> - Request to register a domain via POST /v2/customers/{customerId}/domains/{domain}/register</li><li><strong style='margin-left: 12px;'>RENEW</strong> - Request to renew a domain via POST /v2/customers/{customerId}/domains/{domain}/renew</li><li><strong style='margin-left: 12px;'>RENEW_UNDO</strong> - Request to undo a renewal for a uk domain via POST /v2/customers/{customerId}/domains/{domain}/undoRenew</li><li><strong style='margin-left: 12px;'>TRADE</strong> - A domain trade request is in progress</li><li><strong style='margin-left: 12px;'>TRADE_CANCEL</strong> - Request to cancel a trade for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradeCancel</li><li><strong style='margin-left: 12px;'>TRADE_PURCHASE</strong> - Request to purchase a trade for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradePurchase</li><li><strong style='margin-left: 12px;'>TRADE_PURCHASE_AUTH_TEXT_MESSAGE</strong> - Request for a trade purchase text message for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradePurchaseAuthorizationTextMessage</li><li><strong style='margin-left: 12px;'>TRADE_RESEND_AUTH_EMAIL</strong> - Request to resend the trade auth email message for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradeResendAuthorizationEmail</li><li><strong style='margin-left: 12px;'>TRANSFER</strong> - Request to transfer a domain via POST /v2/customers/{customerId}/domains/{domain}/transfer</li><li><strong style='margin-left: 12px;'>TRANSFER_IN</strong> - A domain transfer in request is in progress.</li><li><strong style='margin-left: 12px;'>TRANSFER_IN_CANCEL</strong> - Request to cancel a domain transfer via POST /v2/customers/{customerId}/domains/{domain}/transferInCancel</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT</strong> - A domain transfer out request is in progress.</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT_ACCEPT</strong> - Request to accept a transfer out request for a domain via POST /v2/customers/{customerId}/domains/{domain}/transferOutAccept</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT_REJECT</strong> - Request to reject a transfer out request for a domain via POST /v2/customers/{customerId}/domains/{domain}/transferOutReject</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT_REQUESTED</strong> - Request to transfer out for a domain (.de) via POST /v2/customers/{customerId}/domains/{domain}/transferOut</li><li><strong style='margin-left: 12px;'>TRANSIT</strong> - Request to transit a de or at domain at the registry via POST /v2/customers/{customerId}/domains/{domain}/transit</li></ul>",
    ),
  ),
})

export type Action = v.InferOutput<typeof ActionSchema>

export const AddressSchema = v.object({
  address1: v.string(),
  address2: v.optional(v.string()),
  city: v.string(),
  country: v.pipe(
    v.optional(
      v.picklist([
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
      'US',
    ),
    v.description(
      "Two-letter ISO country code to be used as a hint for target region<br/><br/>\nNOTE: These are sample values, there are many\n<a href='http://www.iso.org/iso/country_codes.htm'>more</a>",
    ),
  ),
  postalCode: v.pipe(v.string(), v.description('Postal or zip code')),
  state: v.pipe(v.string(), v.description('State or province or territory')),
})

export type Address = v.InferOutput<typeof AddressSchema>

export const DNSRecordSchema = v.object({
  data: v.string(),
  name: v.string(),
  port: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
      v.description('Service port (SRV only)'),
    ),
  ),
  priority: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Record priority (MX and SRV only)')),
  ),
  protocol: v.optional(v.pipe(v.string(), v.description('Service protocol (SRV only)'))),
  service: v.optional(v.pipe(v.string(), v.description('Service type (SRV only)'))),
  ttl: v.optional(v.pipe(v.number(), v.integer())),
  type: v.picklist(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
  weight: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Record weight (SRV only)')),
  ),
})

export type DNSRecord = v.InferOutput<typeof DNSRecordSchema>

export const ArrayOfDNSRecordSchema = v.array(DNSRecordSchema)

export type ArrayOfDNSRecord = v.InferOutput<typeof ArrayOfDNSRecordSchema>

export const ConsentSchema = v.object({
  agreedAt: v.pipe(
    v.string(),
    v.description('Timestamp indicating when the end-user consented to these legal agreements'),
  ),
  agreedBy: v.pipe(
    v.string(),
    v.description(
      "Originating client IP address of the end-user's computer when they consented to these legal agreements",
    ),
  ),
  agreementKeys: v.pipe(
    v.array(v.string()),
    v.description(
      'Unique identifiers of the legal agreements to which the end-user has agreed, as returned from the/domains/agreements endpoint',
    ),
  ),
})

export type Consent = v.InferOutput<typeof ConsentSchema>

export const ConsentDomainUpdateSchema = v.object({
  agreedAt: v.pipe(
    v.string(),
    v.description('Timestamp indicating when the end-user consented to these agreements'),
  ),
  agreedBy: v.pipe(
    v.string(),
    v.description(
      "Originating client IP address of the end-user's computer when they consented to the agreements",
    ),
  ),
  agreementKeys: v.pipe(
    v.array(v.literal('EXPOSE_WHOIS')),
    v.description(
      "Unique identifiers of the agreements to which the end-user has agreed, as required by the elements being updated<br/><ul><li><strong style='margin-left: 12px;'>EXPOSE_WHOIS</strong> - Required when the exposeWhois field is updated to true</li></ul>",
    ),
  ),
})

export type ConsentDomainUpdate = v.InferOutput<typeof ConsentDomainUpdateSchema>

export const ConsentRedemptionSchema = v.strictObject({
  agreedAt: v.pipe(
    v.string(),
    v.description('Timestamp indicating when the end-user consented to these legal agreements'),
  ),
  agreedBy: v.pipe(
    v.string(),
    v.description(
      "Originating client IP address of the end-user's computer when they consented to these legal agreements",
    ),
  ),
  currency: v.pipe(
    v.optional(v.pipe(v.string(), v.regex(/^[A-Z][A-Z][A-Z]$/)), 'USD'),
    v.description('Currency in which the `price` and `fee` are listed'),
  ),
  fee: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Fee charged for the domain redemption. Please use GET /v2/customers/{customerId}/domains/{domain} to retrieve the redemption fee and currency for the domain',
    ),
  ),
  price: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Price for the domain renewal (if domain renewal required for redemption). Please use GET /v2/customers/{customerId}/domains/{domain} to retrieve the redemption price and currency for the domain',
    ),
  ),
})

export type ConsentRedemption = v.InferOutput<typeof ConsentRedemptionSchema>

export const ContactSchema = v.object({
  addressMailing: AddressSchema,
  email: v.pipe(v.string(), v.email()),
  fax: v.optional(v.string()),
  jobTitle: v.optional(v.string()),
  nameFirst: v.string(),
  nameLast: v.string(),
  nameMiddle: v.optional(v.string()),
  organization: v.optional(v.string()),
  phone: v.string(),
})

export type Contact = v.InferOutput<typeof ContactSchema>

export const ContactDomainSchema = v.object({
  _createdAt: v.optional(
    v.pipe(v.string(), v.description('Timestamp indicating when the contact was created')),
  ),
  _deleted: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Flag indicating if the contact has been logically deleted in the system'),
    ),
  ),
  _modifiedAt: v.optional(
    v.pipe(v.string(), v.description('Timestamp indicating when the contact was last modified')),
  ),
  _revision: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The current revision number of the contact.'),
    ),
  ),
  addressMailing: AddressSchema,
  contactId: v.optional(v.pipe(v.string(), v.description('Unique identifier for this Contact'))),
  email: v.pipe(v.string(), v.email(), v.maxCodePoints(80)),
  encoding: v.pipe(
    v.optional(v.picklist(['ASCII', 'UTF-8']), 'ASCII'),
    v.description(
      "The encoding of the contact data<br/><ul><li><strong style='margin-left: 12px;'>ASCII</strong> - Data contains only ASCII characters that are not region or language specific</li><li><strong style='margin-left: 12px;'>UTF-8</strong> - Data contains characters that are specific to a region or language</li></ul>",
    ),
  ),
  exposeWhois: v.pipe(
    v.boolean(),
    v.description('Whether or not the contact details should be shown in the WHOIS'),
  ),
  fax: v.optional(v.pipe(v.string(), v.maxCodePoints(17))),
  jobTitle: v.optional(v.string()),
  metadata: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'The contact eligibility data fields as specified by GET /v2/customers/{customerId}/domains/contacts/schema/{tld}',
      ),
    ),
  ),
  nameFirst: v.pipe(v.string(), v.maxCodePoints(30)),
  nameLast: v.pipe(v.string(), v.maxCodePoints(30)),
  nameMiddle: v.optional(v.string()),
  organization: v.optional(v.pipe(v.string(), v.maxCodePoints(100))),
  phone: v.pipe(v.string(), v.maxCodePoints(17)),
  tlds: v.optional(
    v.pipe(v.array(v.string()), v.description('The tlds that this contact can be assigned to')),
  ),
})

export type ContactDomain = v.InferOutput<typeof ContactDomainSchema>

export const DNSRecordCreateTypeSchema = v.object({
  data: v.string(),
  name: v.string(),
  port: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
      v.description('Service port (SRV only)'),
    ),
  ),
  priority: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Record priority (MX and SRV only)')),
  ),
  protocol: v.optional(v.pipe(v.string(), v.description('Service protocol (SRV only)'))),
  service: v.optional(v.pipe(v.string(), v.description('Service type (SRV only)'))),
  ttl: v.optional(v.pipe(v.number(), v.integer())),
  weight: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Record weight (SRV only)')),
  ),
})

export type DNSRecordCreateType = v.InferOutput<typeof DNSRecordCreateTypeSchema>

export const DNSRecordCreateTypeNameSchema = v.object({
  data: v.string(),
  port: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
      v.description('Service port (SRV only)'),
    ),
  ),
  priority: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Record priority (MX and SRV only)')),
  ),
  protocol: v.optional(v.pipe(v.string(), v.description('Service protocol (SRV only)'))),
  service: v.optional(v.pipe(v.string(), v.description('Service type (SRV only)'))),
  ttl: v.optional(v.pipe(v.number(), v.integer())),
  weight: v.optional(
    v.pipe(v.pipe(v.number(), v.integer()), v.description('Record weight (SRV only)')),
  ),
})

export type DNSRecordCreateTypeName = v.InferOutput<typeof DNSRecordCreateTypeNameSchema>

export const DomainAvailableResponseSchema = v.object({
  available: v.pipe(v.boolean(), v.description('Whether or not the domain name is available')),
  currency: v.pipe(
    v.optional(v.string(), 'USD'),
    v.description('Currency in which the `price` is listed. Only returned if tld is offered'),
  ),
  definitive: v.pipe(
    v.boolean(),
    v.description(
      'Whether or not the `available` answer has been definitively verified with the registry',
    ),
  ),
  domain: v.pipe(v.string(), v.description('Domain name')),
  period: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of years included in the price. Only returned if tld is offered'),
    ),
  ),
  price: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Price of the domain excluding taxes or fees. Only returned if tld is offered'),
    ),
  ),
})

export type DomainAvailableResponse = v.InferOutput<typeof DomainAvailableResponseSchema>

export const DomainAvailableBulkSchema = v.object({
  domains: v.pipe(
    v.array(DomainAvailableResponseSchema),
    v.description('Domain available response array'),
  ),
})

export type DomainAvailableBulk = v.InferOutput<typeof DomainAvailableBulkSchema>

export const DomainAvailableErrorSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  domain: v.pipe(v.string(), v.description('Domain name')),
  message: v.optional(
    v.pipe(v.string(), v.description('Human-readable, English description of the error')),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    ),
  ),
  status: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('HTTP status code that would return for a single check'),
  ),
})

export type DomainAvailableError = v.InferOutput<typeof DomainAvailableErrorSchema>

export const DomainAvailableBulkMixedSchema = v.object({
  domains: v.pipe(
    v.array(DomainAvailableResponseSchema),
    v.description('Domain available response array'),
  ),
  errors: v.optional(
    v.pipe(
      v.array(DomainAvailableErrorSchema),
      v.description('Errors encountered while performing a domain available check'),
    ),
  ),
})

export type DomainAvailableBulkMixed = v.InferOutput<typeof DomainAvailableBulkMixedSchema>

export const DomainContactsSchema = v.object({
  contactAdmin: v.optional(ContactSchema),
  contactBilling: v.optional(ContactSchema),
  contactRegistrant: ContactSchema,
  contactTech: v.optional(ContactSchema),
})

export type DomainContacts = v.InferOutput<typeof DomainContactsSchema>

export const DomainContactsV2Schema = v.partial(
  v.strictObject({
    admin: ContactDomainSchema,
    billing: ContactDomainSchema,
    registrant: ContactDomainSchema,
    tech: ContactDomainSchema,
  }),
)

export type DomainContactsV2 = v.InferOutput<typeof DomainContactsV2Schema>

export const VerificationDomainNameSchema = v.object({
  status: v.pipe(
    v.picklist(['APPROVED', 'PENDING', 'REJECTED', 'UNABLE_TO_RETRIEVE_STATUS']),
    v.description('Status of the domain name verification'),
  ),
})

export type VerificationDomainName = v.InferOutput<typeof VerificationDomainNameSchema>

export const VerificationRealNameSchema = v.object({
  status: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "Status of the real name verification<br/><ul> <li><strong style='margin-left: 12px;'>APPROVED</strong> - All is well</li> <li><strong style='margin-left: 12px;'>PENDING</strong> - Real name verification is working its way through the workflow</li> <li><strong style='margin-left: 12px;'>REJECTED_DOCUMENT_OUTDATED</strong> - Local government verification shows there is a newer version of your document.  Upload the latest version of the document and retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_BUSINESS_LICENSE</strong> - Business license is expired</li> <li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_ORGANIZATION_CODE</strong> - Organization code certificate number has expired</li> <li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_DOCUMENT_NAME</strong> - There isn’t a clear name on your uploaded document, please upload a different document to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_IDENTIFICATION</strong> - Registrant identification is not clear.  Upload a better image to retry</li> <li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_IDENTIFICATION</strong> - Registrant identification is incomplete</li> <li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_REGISTRATION_LETTER</strong> - Registration letter is incomplete</li> <li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_IDENTITY_CARD</strong> - Provided identity card is inconsistent with the identity card on record</li> <li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_ORGANIZATION_CODE</strong> - Provided organization information is inconsistent with the results obtained using the submitted organization code</li> <li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_REGISTRANT_NAME</strong> - Name on the registrant identification does not match the name in the system</li> <li><strong style='margin-left: 12px;'>REJECTED_INVALID_BUSINESS_LICENSE_OR_ORGANIZATION_CODE</strong> - Your document contains an invalid business license or organization code certificate number</li> <li><strong style='margin-left: 12px;'>REJECTED_INVALID_DOCUMENT</strong> - Document is invalid.  Please upload another document to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_ID</strong> - Business id does not match the business id in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_NAME</strong> - Business name does not match the business name in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_ID</strong> - Document id does not match the id in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_NAME</strong> - Document name does not match the name in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_TYPE</strong> - Document type does not match the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_INFO</strong> - The information provided for the registrant does not match the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_LOCALITY</strong> - Registrant region is overseas, but a local identity document was provided</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_NAME</strong> - Registrant name has been changed, so the request must be resubmitted</li> <li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_OPEN</strong> - Registrant identification could not be opened.  Please upload the document again to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_VERIFY</strong> - Unable to initiate verification.  Please upload the document again to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_UNKNOWN_ERROR</strong> - Document was rejected due to an unknown error. For more information, contact customer support</li> <li><strong style='margin-left: 12px;'>UNABLE_TO_RETRIEVE_STATUS</strong> - Unable to retrieve status for the real name verification process.  Retry, if this status persists, contact customer support</li> </ul>",
    ),
  ),
})

export type VerificationRealName = v.InferOutput<typeof VerificationRealNameSchema>

export const VerificationsDomainSchema = v.partial(
  v.object({ domainName: VerificationDomainNameSchema, realName: VerificationRealNameSchema }),
)

export type VerificationsDomain = v.InferOutput<typeof VerificationsDomainSchema>

export const DomainDetailSchema = v.object({
  authCode: v.pipe(v.string(), v.description('Authorization code for transferring the Domain')),
  contactAdmin: ContactSchema,
  contactBilling: ContactSchema,
  contactRegistrant: ContactSchema,
  contactTech: ContactSchema,
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date and time when this domain was created'),
  ),
  deletedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this domain was deleted'),
    ),
  ),
  domain: v.pipe(v.string(), v.description('Name of the domain')),
  domainId: v.pipe(v.number(), v.description('Unique identifier for this Domain')),
  expirationProtected: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is protected from expiration'),
  ),
  expires: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this domain will expire'),
    ),
  ),
  exposeWhois: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether or not the domain contact details should be shown in the WHOIS'),
    ),
  ),
  holdRegistrar: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is on-hold by the registrar'),
  ),
  locked: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is locked to prevent transfers'),
  ),
  nameServers: v.pipe(
    v.array(v.string()),
    v.description('Fully-qualified domain names for DNS servers'),
  ),
  privacy: v.pipe(v.boolean(), v.description('Whether or not the domain has privacy protection')),
  registrarCreatedAt: v.optional(
    v.pipe(
      v.string(),
      v.description('Date and time when this domain was created by the registrar'),
    ),
  ),
  renewAuto: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is configured to automatically renew'),
  ),
  renewDeadline: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the domain must renew on'),
  ),
  status: v.pipe(
    v.string(),
    v.description(
      "Processing status of the domain<br/><ul>\n<li><strong style='margin-left: 12px;'>ACTIVE</strong> - All is well</li>\n<li><strong style='margin-left: 12px;'>AWAITING*</strong> - System is waiting for the end-user to complete an action</li>\n<li><strong style='margin-left: 12px;'>CANCELLED*</strong> - Domain has been cancelled, and may or may not be reclaimable</li>\n<li><strong style='margin-left: 12px;'>CONFISCATED</strong> - Domain has been confiscated, usually for abuse, chargeback, or fraud</li>\n<li><strong style='margin-left: 12px;'>DISABLED*</strong> - Domain has been disabled</li>\n<li><strong style='margin-left: 12px;'>EXCLUDED*</strong> - Domain has been excluded from Firehose registration</li>\n<li><strong style='margin-left: 12px;'>EXPIRED*</strong> - Domain has expired</li>\n<li><strong style='margin-left: 12px;'>FAILED*</strong> - Domain has failed a required action, and the system is no longer retrying</li>\n<li><strong style='margin-left: 12px;'>HELD*</strong> - Domain has been placed on hold, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>LOCKED*</strong> - Domain has been locked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PARKED*</strong> - Domain has been parked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PENDING*</strong> - Domain is working its way through an automated workflow</li>\n<li><strong style='margin-left: 12px;'>RESERVED*</strong> - Domain is reserved, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>REVERTED</strong> - Domain has been reverted, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>SUSPENDED*</strong> - Domain has been suspended, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>TRANSFERRED*</strong> - Domain has been transferred out</li>\n<li><strong style='margin-left: 12px;'>UNKNOWN</strong> - Domain is in an unknown state</li>\n<li><strong style='margin-left: 12px;'>UNLOCKED*</strong> - Domain has been unlocked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UNPARKED*</strong> - Domain has been unparked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UPDATED*</strong> - Domain ownership has been transferred to another account</li>\n</ul>",
    ),
  ),
  subaccountId: v.optional(
    v.pipe(v.string(), v.description('Reseller subaccount shopperid who can manage the domain')),
  ),
  transferAwayEligibleAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this domain is eligible to transfer'),
    ),
  ),
  transferProtected: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is protected from transfer'),
  ),
  verifications: v.optional(VerificationsDomainSchema),
})

export type DomainDetail = v.InferOutput<typeof DomainDetailSchema>

export const DomainDnssecSchema = v.object({
  algorithm: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "This identifies the cryptographic algorithm used to generate the signature<br/><ul><li><strong style='margin-left: 12px;'>RSAMD5</strong> - [01] DRSA/MD5 </li><li><strong style='margin-left: 12px;'>DSA</strong> - [03] DSA/SHA1</li><li><strong style='margin-left: 12px;'>RSASHA1</strong> - [05] RSA/SHA-1</li><li><strong style='margin-left: 12px;'>DSA_NSEC3_SHA1</strong> - [06] DSA-NSEC3-SHA1</li><li><strong style='margin-left: 12px;'>RSASHA1_NSEC3_SHA1</strong> - [07] RSASHA1-NSEC3-SHA1</li><li><strong style='margin-left: 12px;'>RSASHA256</strong> - [08] RSA/SHA-256</li><li><strong style='margin-left: 12px;'>RSASHA512</strong> - [10] RSA/SHA-512</li><li><strong style='margin-left: 12px;'>ECC_GOST</strong> - [12] GOST R 34.10-2001</li><li><strong style='margin-left: 12px;'>ECDSAP256SHA256</strong> - [13] ECDSA Curve P-256 with SHA-256</li><li><strong style='margin-left: 12px;'>ECDSAP384SHA384</strong> - [14] ECDSA Curve P-384 with SHA-384</li><li><strong style='margin-left: 12px;'>ED25519</strong> - [15] Ed25519</li><li><strong style='margin-left: 12px;'>ED448</strong> - [16] Ed448</li></ul>",
    ),
  ),
  digest: v.optional(v.pipe(v.string(), v.description('The digest is an alpha-numeric value'))),
  digestType: v.optional(
    v.pipe(
      v.picklist(['SHA1', 'SHA256', 'GOST', 'SHA384']),
      v.description(
        "This identifies the algorithm used to construct the digest<br/><ul><li><strong style='margin-left: 12px;'>SHA1</strong> - [01] SHA-1</li><li><strong style='margin-left: 12px;'>SHA256</strong> - [02] SHA-256</li><li><strong style='margin-left: 12px;'>GOST</strong> - [03] GOST R 34.11-94</li><li><strong style='margin-left: 12px;'>SHA384</strong> - [04] SHA-384</li></ul>",
      ),
    ),
  ),
  flags: v.optional(
    v.pipe(
      v.picklist(['ZSK', 'KSK']),
      v.description(
        "This identifies the key type; either a Zone-Signing Key or a Key-Signing Key<br/><ul><li><strong style='margin-left: 12px;'>ZSK</strong> - [256] Zone-Signing Key</li><li><strong style='margin-left: 12px;'>KSK</strong> - [257] Key-Signing Key</li></ul>",
      ),
    ),
  ),
  keyTag: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.maxValue(65536)),
      v.description(
        'This is an integer value less than 65536 used to identify the DNSSEC record for the domain name.',
      ),
    ),
  ),
  maxSignatureLife: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'This specifies the validity period for the signature. The value is expressed in seconds. You can use any integer value larger than zero',
      ),
    ),
  ),
  publicKey: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Registries use this value to encrypt DS records. Decryption requires a matching public key',
      ),
    ),
  ),
})

export type DomainDnssec = v.InferOutput<typeof DomainDnssecSchema>

export const RenewalDetailsSchema = v.object({
  currency: v.pipe(
    v.optional(v.pipe(v.string(), v.regex(/^[A-Z][A-Z][A-Z]$/)), 'USD'),
    v.description('Currency in which the `price` is listed'),
  ),
  price: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Price for the domain renewal excluding taxes or fees'),
  ),
  renewable: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether or not the domain is eligble for renewal based on status'),
    ),
  ),
})

export type RenewalDetails = v.InferOutput<typeof RenewalDetailsSchema>

export const VerificationsDomainV2Schema = v.partial(
  v.strictObject({
    domainName: v.pipe(
      v.picklist(['APPROVED', 'PENDING', 'REJECTED', 'UNABLE_TO_RETRIEVE_STATUS']),
      v.description(
        'Status of the verification of the domain name against a prohibited list maintained by the government',
      ),
    ),
    icann: v.pipe(
      v.picklist(['COMPLETED', 'PENDING', 'UNABLE_TO_RETRIEVE_STATUS']),
      v.description(
        "Status of the Icann verification of domain registrant contact by completing email and/or phone verification<br/><ul><li><strong style='margin-left: 12px;'>COMPLETED</strong> - Icann verification has been completed.</li><li><strong style='margin-left: 12px;'>PENDING</strong> - Icann verification has not been completed.</li></ul>",
      ),
    ),
    realName: v.pipe(
      v.picklist([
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
      ]),
      v.description(
        "Status of the real name verification of an identity by comparing registration data against government issued documents<br/><ul><li><strong style='margin-left: 12px;'>APPROVED</strong> - All is well</li><li><strong style='margin-left: 12px;'>PENDING</strong> - Real name verification is working its way through the workflow</li><li><strong style='margin-left: 12px;'>REJECTED_DOCUMENT_OUTDATED</strong> - Local government verification shows there is a newer version of your document.  Upload the latest version of the document and retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_BUSINESS_LICENSE</strong> - Business license is expired</li><li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_ORGANIZATION_CODE</strong> - Organization code certificate number has expired</li><li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_DOCUMENT_NAME</strong> - There isn’t a clear name on your uploaded document, please upload a different document to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_IDENTIFICATION</strong> - Registrant identification is not clear.  Upload a better image to retry</li><li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_IDENTIFICATION</strong> - Registrant identification is incomplete</li><li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_REGISTRATION_LETTER</strong> - Registration letter is incomplete</li><li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_IDENTITY_CARD</strong> - Provided identity card is inconsistent with the identity card on record</li><li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_ORGANIZATION_CODE</strong> - Provided organization information is inconsistent with the results obtained using the submitted organization code</li><li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_REGISTRANT_NAME</strong> - Name on the registrant identification does not match the name in the system</li><li><strong style='margin-left: 12px;'>REJECTED_INVALID_BUSINESS_LICENSE_OR_ORGANIZATION_CODE</strong> - Your document contains an invalid business license or organization code certificate number</li><li><strong style='margin-left: 12px;'>REJECTED_INVALID_DOCUMENT</strong> - Document is invalid.  Please upload another document to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_ID</strong> - Business id does not match the business id in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_NAME</strong> - Business name does not match the business name in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_ID</strong> - Document id does not match the id in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_NAME</strong> - Document name does not match the name in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_TYPE</strong> - Document type does not match the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_INFO</strong> - The information provided for the registrant does not match the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_LOCALITY</strong> - Registrant region is overseas, but a local identity document was provided</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_NAME</strong> - Registrant name has been changed, so the request must be resubmitted</li><li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_OPEN</strong> - Registrant identification could not be opened.  Please upload the document again to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_VERIFY</strong> - Unable to initiate verification.  Please upload the document again to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_UNKNOWN_ERROR</strong> - Document was rejected due to an unknown error. For more information, contact customer support</li><li><strong style='margin-left: 12px;'>UNABLE_TO_RETRIEVE_STATUS</strong> - Unable to retrieve status for the real name verification process.  Retry, if this status persists, contact customer support</li></ul>",
      ),
    ),
  }),
)

export type VerificationsDomainV2 = v.InferOutput<typeof VerificationsDomainV2Schema>

export const DomainDetailV2Schema = v.strictObject({
  actions: v.optional(
    v.pipe(
      v.array(ActionSchema),
      v.description('List of current actions in progress for this domain'),
    ),
  ),
  authCode: v.pipe(v.string(), v.description('Authorization code for transferring the Domain')),
  contacts: DomainContactsV2Schema,
  createdAt: v.pipe(v.string(), v.description('Date and time when this domain was created')),
  deletedAt: v.optional(
    v.pipe(v.string(), v.description('Date and time when this domain was deleted')),
  ),
  dnssecRecords: v.optional(
    v.pipe(
      v.array(DomainDnssecSchema),
      v.description('List of active DNSSEC records for this domain'),
    ),
  ),
  domain: v.pipe(v.string(), v.description('Name of the domain')),
  domainId: v.pipe(v.string(), v.description('Unique identifier for this Domain')),
  expirationProtected: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is protected from expiration'),
  ),
  expiresAt: v.optional(
    v.pipe(v.string(), v.description('Date and time when this domain will expire')),
  ),
  holdRegistrar: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is on-hold by the registrar'),
  ),
  hostnames: v.optional(
    v.pipe(v.array(v.string()), v.description('Hostnames owned by the domain')),
  ),
  locked: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is locked to prevent transfers'),
  ),
  modifiedAt: v.optional(
    v.pipe(v.string(), v.description('Date and time when this domain was last modified')),
  ),
  nameServers: v.pipe(
    v.array(v.string()),
    v.description('Fully-qualified domain names for DNS servers'),
  ),
  privacy: v.pipe(v.boolean(), v.description('Whether or not the domain has privacy protection')),
  registrarCreatedAt: v.optional(
    v.pipe(
      v.string(),
      v.description('Date and time when this domain was created by the registrar'),
    ),
  ),
  registryStatusCodes: v.optional(
    v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.description(
        "The current registry status codes of the domain<br/><ul><li><strong style='margin-left: 12px;'>ADD_PERIOD</strong> - This grace period is provided after the initial registration of a domain name.</li><li><strong style='margin-left: 12px;'>AUTO_RENEW_PERIOD</strong> - This grace period is provided after a domain name registration period expires and is extended (renewed) automatically by the registry.</li><li><strong style='margin-left: 12px;'>CLIENT_DELETE_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to delete the domain.</li><li><strong style='margin-left: 12px;'>CLIENT_HOLD</strong> - This status code tells your domain's registry to not activate your domain in the DNS and as a consequence, it will not resolve.</li><li><strong style='margin-left: 12px;'>CLIENT_RENEW_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to renew your domain.</li><li><strong style='margin-left: 12px;'>CLIENT_TRANSFER_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to transfer the domain from your current registrar to another.</li><li><strong style='margin-left: 12px;'>CLIENT_UPDATE_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to update the domain.</li><li><strong style='margin-left: 12px;'>INACTIVE</strong> - This status code indicates that delegation information (name servers) has not been associated with your domain.</li><li><strong style='margin-left: 12px;'>OK</strong> - This is the standard status for a domain, meaning it has no pending operations or prohibitions.</li><li><strong style='margin-left: 12px;'>PENDING_CREATE</strong> - This status code indicates that a request to create your domain has been received and is being processed.</li><li><strong style='margin-left: 12px;'>PENDING_DELETE</strong> - This status code indicates that the domain is either in a redemption period if combined with either REDEMPTION_PERIOD or PENDING_RESTORE, if not combined with these, then indicates that the redemption period for the domain has ended and domain will be be purged and dropped from the registry database.</li><li><strong style='margin-left: 12px;'>PENDING_RENEW</strong> - This status code indicates that a request to renew your domain has been received and is being processed.</li><li><strong style='margin-left: 12px;'>PENDING_RESTORE</strong> - This status code indicates that your registrar has asked the registry to restore your domain that was in REDEMPTION_PERIOD status</li><li><strong style='margin-left: 12px;'>PENDING_TRANSFER</strong> - This status code indicates that a request to transfer your domain to a new registrar has been received and is being processed.</li><li><strong style='margin-left: 12px;'>PENDING_UPDATE</strong> - This status code indicates that a request to update your domain has been received and is being processed.</li><li><strong style='margin-left: 12px;'>REDEMPTION_PERIOD</strong> - This status code indicates that your registrar has asked the registry to delete your domain.</li><li><strong style='margin-left: 12px;'>RENEW_PERIOD</strong> - This grace period is provided after a domain name registration period is explicitly extended (renewed) by the registrar.</li><li><strong style='margin-left: 12px;'>SERVER_DELETE_PROHIBITED</strong> - This status code prevents your domain from being deleted. </li><li><strong style='margin-left: 12px;'>SERVER_HOLD</strong> - This status code is set by your domain's Registry Operator. Your domain is not activated in the DNS.</li><li><strong style='margin-left: 12px;'>SERVER_RENEW_PROHIBITED</strong> - This status code indicates your domain's Registry Operator will not allow your registrar to renew your domain.</li><li><strong style='margin-left: 12px;'>SERVER_TRANSFER_PROHIBITED</strong> - This status code prevents your domain from being transferred from your current registrar to another. </li><li><strong style='margin-left: 12px;'>SERVER_UPDATE_PROHIBITED</strong> - This status code locks your domain preventing it from being updated.</li><li><strong style='margin-left: 12px;'>TRANSFER_PERIOD</strong> - This grace period is provided after the successful transfer of a domain name from one registrar to another. </li></ul>",
      ),
    ),
  ),
  renewAuto: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is configured to automatically renew'),
  ),
  renewDeadline: v.pipe(v.string(), v.description('Date the domain must renew on')),
  renewal: v.optional(RenewalDetailsSchema),
  status: v.pipe(
    v.picklist([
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
    ]),
    v.description(
      "The current status of the domain<br/><ul><li><strong style='margin-left: 12px;'>ACTIVE</strong> - Domain has been registered and is active.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - Domain has been cancelled by the user or system, and is not be reclaimable.</li><li><strong style='margin-left: 12px;'>DELETED_REDEEMABLE</strong> - Domain is deleted but is redeemable.</li><li><strong style='margin-left: 12px;'>EXPIRED</strong> - Domain has expired.</li><li><strong style='margin-left: 12px;'>FAILED</strong> - Domain registration or transfer error.</li><li><strong style='margin-left: 12px;'>LOCKED_REGISTRAR</strong> - Domain is locked at the registrar - this is usually the result of a spam, abuse, etc.</li><li><strong style='margin-left: 12px;'>PARKED</strong> - Domain has been parked.</li><li><strong style='margin-left: 12px;'>HELD_REGISTRAR</strong> - Domain is held at the registrar and cannot be transferred or modified - this is usually the result of a dispute.</li><li><strong style='margin-left: 12px;'>OWNERSHIP_CHANGED</strong> - Domain has been moved to another account.</li><li><strong style='margin-left: 12px;'>PENDING_TRANSFER</strong> - Domain transfer has been requested and is pending the transfer process.</li><li><strong style='margin-left: 12px;'>PENDING_REGISTRATION</strong> - Domain is pending setup at the registry.</li><li><strong style='margin-left: 12px;'>REPOSSESSED</strong> - Domain has been confiscated - this is usually the result of a chargeback, fraud, abuse, etc.).</li><li><strong style='margin-left: 12px;'>SUSPENDED</strong> - Domain is in violation and has been suspended.</li><li><strong style='margin-left: 12px;'>TRANSFERRED</strong> - Domain has been transferred to another registrar.</li></ul>",
    ),
  ),
  subaccountId: v.optional(
    v.pipe(v.string(), v.description('Reseller subaccount shopperid who can manage the domain')),
  ),
  transferAwayEligibleAt: v.optional(
    v.pipe(v.string(), v.description('Date and time when this domain is eligible to transfer')),
  ),
  transferProtected: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is protected from transfer'),
  ),
  verifications: v.optional(VerificationsDomainV2Schema),
})

export type DomainDetailV2 = v.InferOutput<typeof DomainDetailV2Schema>

export const DomainForwardingMaskSchema = v.partial(
  v.object({
    description: v.pipe(
      v.string(),
      v.description('A short description of your website to display in search engine results.'),
    ),
    keywords: v.pipe(
      v.string(),
      v.description(
        'A list of comma-separated keywords that describes the content and purpose of your website.',
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('Displays at the top of the browser window and in search results.'),
    ),
  }),
)

export type DomainForwardingMask = v.InferOutput<typeof DomainForwardingMaskSchema>

export const DomainForwardingSchema = v.object({
  fqdn: v.pipe(
    v.string(),
    v.description(
      'The fqdn (domain or sub domain) to forward (ex somedomain.com or sub.somedomain.com)',
    ),
  ),
  mask: v.optional(DomainForwardingMaskSchema),
  type: v.pipe(
    v.optional(
      v.picklist(['MASKED', 'REDIRECT_PERMANENT', 'REDIRECT_TEMPORARY']),
      'REDIRECT_PERMANENT',
    ),
    v.description(
      "The type of fowarding to implement<br/><ul><li><strong style='margin-left: 12px;'>MASKED</strong> - Prevents the forwarded domain or subdomain URL from displaying in the browser's address bar.</li><li><strong style='margin-left: 12px;'>REDIRECT_PERMANENT*</strong> - Redirects to the url you specified in the forwardTo field using a `301 Moved Permanently` HTTP response. The HTTP 301 response code tells user-agents (including search engines) that the location has permanently moved.</li><li><strong style='margin-left: 12px;'>REDIRECT_TEMPORARY</strong> - Redirects to the url you specified in the forwardTo field using a `302 Found` HTTP response. The HTTP 302 response code tells user-agents (including search engines) that the location has temporarily moved.</li></ul>",
    ),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description(
      'Forwards http(s) traffic to this destination url (ex. http://www.somedomain.com/)',
    ),
  ),
})

export type DomainForwarding = v.InferOutput<typeof DomainForwardingSchema>

export const DomainForwardingCreateSchema = v.object({
  mask: v.optional(DomainForwardingMaskSchema),
  type: v.pipe(
    v.optional(
      v.picklist(['MASKED', 'REDIRECT_PERMANENT', 'REDIRECT_TEMPORARY']),
      'REDIRECT_PERMANENT',
    ),
    v.description(
      "The type of fowarding to implement<br/><ul><li><strong style='margin-left: 12px;'>MASKED</strong> - Prevents the forwarded domain or subdomain URL from displaying in the browser's address bar.</li><li><strong style='margin-left: 12px;'>REDIRECT_PERMANENT*</strong> - Redirects to the url you specified in the forwardTo field using a `301 Moved Permanently` HTTP response. The HTTP 301 response code tells user-agents (including search engines) that the location has permanently moved.</li><li><strong style='margin-left: 12px;'>REDIRECT_TEMPORARY</strong> - Redirects to the url you specified in the forwardTo field using a `302 Found` HTTP response. The HTTP 302 response code tells user-agents (including search engines) that the location has temporarily moved.</li></ul>",
    ),
  ),
  url: v.pipe(
    v.pipe(v.string(), v.url()),
    v.description(
      'Forwards http(s) traffic to this destination url (ex. http://www.somedomain.com/)',
    ),
  ),
})

export type DomainForwardingCreate = v.InferOutput<typeof DomainForwardingCreateSchema>

export const DomainNotificationSchema = v.object({
  addedAt: v.pipe(v.optional(v.string(), ''), v.description('The date the notification was added')),
  metadata: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'The notification data for the given type as specifed by GET /v2/customers/{customerId}/domains/notifications/schema',
      ),
    ),
  ),
  notificationId: v.pipe(
    v.optional(v.string(), ''),
    v.description(
      'The notification ID to be used in POST /v2/customers/{customerId}/domains/notifications to acknowledge the notification',
    ),
  ),
  requestId: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'A client provided identifier (via X-Request-Id header) indicating the request this notification is for',
      ),
    ),
  ),
  resource: v.pipe(
    v.optional(v.string(), ''),
    v.description('The resource the notification pertains to.'),
  ),
  resourceType: v.pipe(
    v.picklist(['CONTACT', 'DOMAIN', 'HOST']),
    v.description('The type of resource the notification relates to'),
  ),
  status: v.pipe(
    v.picklist(['AWAITING', 'CANCELLED', 'FAILED', 'PENDING', 'SUCCESS']),
    v.description('The resulting status of the action.'),
  ),
  type: v.pipe(
    v.picklist([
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
    v.description('The type of action the notification relates to'),
  ),
})

export type DomainNotification = v.InferOutput<typeof DomainNotificationSchema>

export const DomainNotificationTypeSchema = v.object({
  type: v.pipe(
    v.picklist([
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
    v.description('The notification type'),
  ),
})

export type DomainNotificationType = v.InferOutput<typeof DomainNotificationTypeSchema>

export const DomainPurchaseSchema = v.object({
  consent: ConsentSchema,
  contactAdmin: v.optional(ContactSchema),
  contactBilling: v.optional(ContactSchema),
  contactRegistrant: v.optional(ContactSchema),
  contactTech: v.optional(ContactSchema),
  domain: v.pipe(
    v.string(),
    v.description(
      'For internationalized domain names with non-ascii characters, the domain name is converted to punycode before format and pattern validation rules are checked',
    ),
  ),
  nameServers: v.optional(v.array(v.string())),
  period: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 1),
  privacy: v.optional(v.boolean(), false),
  renewAuto: v.optional(v.boolean(), true),
})

export type DomainPurchase = v.InferOutput<typeof DomainPurchaseSchema>

export const DomainPurchaseResponseSchema = v.object({
  currency: v.pipe(
    v.optional(v.string(), 'USD'),
    v.description('Currency in which the `total` is listed'),
  ),
  itemCount: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number items included in the order'),
  ),
  orderId: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('Unique identifier of the order processed to purchase the domain'),
  ),
  total: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Total cost of the domain and any selected add-ons'),
  ),
})

export type DomainPurchaseResponse = v.InferOutput<typeof DomainPurchaseResponseSchema>

export const DomainRedeemV2Schema = v.strictObject({ consent: ConsentRedemptionSchema })

export type DomainRedeemV2 = v.InferOutput<typeof DomainRedeemV2Schema>

export const DomainRenewSchema = v.partial(
  v.object({
    period: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
      v.description(
        'Number of years to extend the Domain. Must not exceed maximum for TLD. When omitted, defaults to `period` specified during original purchase',
      ),
    ),
  }),
)

export type DomainRenew = v.InferOutput<typeof DomainRenewSchema>

export const DomainSuggestionSchema = v.object({
  domain: v.pipe(v.string(), v.description('Suggested domain name')),
})

export type DomainSuggestion = v.InferOutput<typeof DomainSuggestionSchema>

export const DomainSummarySchema = v.object({
  authCode: v.optional(
    v.pipe(v.string(), v.description('Authorization code for transferring the Domain')),
  ),
  contactAdmin: v.optional(ContactSchema),
  contactBilling: v.optional(ContactSchema),
  contactRegistrant: ContactSchema,
  contactTech: v.optional(ContactSchema),
  createdAt: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date and time when this domain was created'),
  ),
  deletedAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this domain was deleted'),
    ),
  ),
  domain: v.pipe(v.string(), v.description('Name of the domain')),
  domainId: v.pipe(v.number(), v.description('Unique identifier for this Domain')),
  expirationProtected: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is protected from expiration'),
  ),
  expires: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this domain will expire'),
    ),
  ),
  exposeWhois: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether or not the domain contact details should be shown in the WHOIS'),
    ),
  ),
  holdRegistrar: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is on-hold by the registrar'),
  ),
  locked: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is locked to prevent transfers'),
  ),
  nameServers: v.optional(
    v.pipe(v.array(v.string()), v.description('Fully-qualified domain names for DNS servers')),
  ),
  privacy: v.pipe(v.boolean(), v.description('Whether or not the domain has privacy protection')),
  registrarCreatedAt: v.optional(
    v.pipe(
      v.string(),
      v.description('Date and time when this domain was created by the registrar'),
    ),
  ),
  renewAuto: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is configured to automatically renew'),
  ),
  renewDeadline: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Date the domain must renew on'),
  ),
  renewable: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Whether or not the domain is eligble for renewal based on status'),
    ),
  ),
  status: v.pipe(
    v.string(),
    v.description(
      "Processing status of the domain<br/><ul>\n<li><strong style='margin-left: 12px;'>ACTIVE</strong> - All is well</li>\n<li><strong style='margin-left: 12px;'>AWAITING*</strong> - System is waiting for the end-user to complete an action</li>\n<li><strong style='margin-left: 12px;'>CANCELLED*</strong> - Domain has been cancelled, and may or may not be reclaimable</li>\n<li><strong style='margin-left: 12px;'>CONFISCATED</strong> - Domain has been confiscated, usually for abuse, chargeback, or fraud</li>\n<li><strong style='margin-left: 12px;'>DISABLED*</strong> - Domain has been disabled</li>\n<li><strong style='margin-left: 12px;'>EXCLUDED*</strong> - Domain has been excluded from Firehose registration</li>\n<li><strong style='margin-left: 12px;'>EXPIRED*</strong> - Domain has expired</li>\n<li><strong style='margin-left: 12px;'>FAILED*</strong> - Domain has failed a required action, and the system is no longer retrying</li>\n<li><strong style='margin-left: 12px;'>HELD*</strong> - Domain has been placed on hold, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>LOCKED*</strong> - Domain has been locked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PARKED*</strong> - Domain has been parked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PENDING*</strong> - Domain is working its way through an automated workflow</li>\n<li><strong style='margin-left: 12px;'>RESERVED*</strong> - Domain is reserved, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>REVERTED</strong> - Domain has been reverted, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>SUSPENDED*</strong> - Domain has been suspended, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>TRANSFERRED*</strong> - Domain has been transferred out</li>\n<li><strong style='margin-left: 12px;'>UNKNOWN</strong> - Domain is in an unknown state</li>\n<li><strong style='margin-left: 12px;'>UNLOCKED*</strong> - Domain has been unlocked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UNPARKED*</strong> - Domain has been unparked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UPDATED*</strong> - Domain ownership has been transferred to another account</li>\n</ul>",
    ),
  ),
  transferAwayEligibleAt: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time when this domain is eligible to transfer'),
    ),
  ),
  transferProtected: v.pipe(
    v.boolean(),
    v.description('Whether or not the domain is protected from transfer'),
  ),
})

export type DomainSummary = v.InferOutput<typeof DomainSummarySchema>

export const DomainTransferInSchema = v.object({
  authCode: v.pipe(
    v.string(),
    v.description('Authorization code from registrar for transferring a domain'),
  ),
  consent: ConsentSchema,
  contactAdmin: v.optional(ContactSchema),
  contactBilling: v.optional(ContactSchema),
  contactRegistrant: v.optional(ContactSchema),
  contactTech: v.optional(ContactSchema),
  period: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)), 1),
    v.description(
      'Can be more than 1 but no more than 10 years total including current registration length',
    ),
  ),
  privacy: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Whether or not privacy has been requested'),
  ),
  renewAuto: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Whether or not the domain should be configured to automatically renew'),
  ),
})

export type DomainTransferIn = v.InferOutput<typeof DomainTransferInSchema>

export const DomainUpdateSchema = v.partial(
  v.object({
    consent: ConsentDomainUpdateSchema,
    exposeWhois: v.pipe(
      v.boolean(),
      v.description('Whether or not the domain contact details should be shown in the WHOIS'),
    ),
    locked: v.pipe(
      v.boolean(),
      v.description('Whether or not the domain should be locked to prevent transfers'),
    ),
    nameServers: v.pipe(
      v.array(v.any()),
      v.description('Fully-qualified domain names for Name Servers to associate with the domain'),
    ),
    renewAuto: v.pipe(
      v.boolean(),
      v.description('Whether or not the domain should be configured to automatically renew'),
    ),
    subaccountId: v.pipe(
      v.string(),
      v.description('Reseller subaccount shopperid who can manage the domain'),
    ),
  }),
)

export type DomainUpdate = v.InferOutput<typeof DomainUpdateSchema>

export const DomainsContactsBulkSchema = v.object({
  contactAdmin: v.optional(ContactSchema),
  contactBilling: v.optional(ContactSchema),
  contactPresence: v.optional(ContactSchema),
  contactRegistrant: v.optional(ContactSchema),
  contactTech: v.optional(ContactSchema),
  domains: v.pipe(
    v.array(v.string()),
    v.description(
      'An array of domain names to be validated against. Alternatively, you can specify the extracted tlds. However, full domain names are required if the tld is `uk`',
    ),
  ),
  entityType: v.optional(
    v.pipe(
      v.picklist([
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
      ]),
      v.description('Canadian Presence Requirement (CA)'),
    ),
  ),
})

export type DomainsContactsBulk = v.InferOutput<typeof DomainsContactsBulkSchema>

export const ErrorSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.array(ErrorFieldSchema),
      v.description('List of the specific fields, and the errors found with their contents'),
    ),
  ),
  message: v.optional(
    v.pipe(v.string(), v.description('Human-readable, English description of the error')),
  ),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorFieldDomainContactsValidateSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  domains: v.pipe(
    v.array(v.string()),
    v.description(
      'An array of domain names the error is for. If tlds are specified in the request, `domains` will contain tlds. For example, if `domains` in request is ["test1.com", "test2.uk", "net"], and the field is invalid for com and net, then one of the `fields` in response will have ["test1.com", "net"] as `domains`',
    ),
  ),
  message: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Human-readable, English description of the problem with the contents of the field',
      ),
    ),
  ),
  path: v.pipe(
    v.string(),
    v.description(
      '1) JSONPath referring to the field within the data containing an error<br/>or<br/>2) JSONPath referring to an object containing an error',
    ),
  ),
  pathRelated: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'JSONPath referring to the field on the object referenced by `path` containing an error',
      ),
    ),
  ),
})

export type ErrorFieldDomainContactsValidate = v.InferOutput<
  typeof ErrorFieldDomainContactsValidateSchema
>

export const ErrorDomainContactsValidateSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.array(ErrorFieldDomainContactsValidateSchema),
      v.description('List of the specific fields, and the errors found with their contents'),
    ),
  ),
  message: v.optional(
    v.pipe(v.string(), v.description('Human-readable, English description of the error')),
  ),
  stack: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'Stack trace indicating where the error occurred.<br/>NOTE: This attribute <strong>MAY</strong> be included for Development and Test environments. However, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
      ),
    ),
  ),
})

export type ErrorDomainContactsValidate = v.InferOutput<typeof ErrorDomainContactsValidateSchema>

export const ErrorLimitSchema = v.object({
  code: v.pipe(
    v.string(),
    v.description(
      'Short identifier for the error, suitable for indicating the specific error within client code',
    ),
  ),
  fields: v.optional(
    v.pipe(
      v.array(ErrorFieldSchema),
      v.description('List of the specific fields, and the errors found with their contents'),
    ),
  ),
  message: v.optional(
    v.pipe(v.string(), v.description('Human-readable, English description of the error')),
  ),
  retryAfterSec: v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Number of seconds to wait before attempting a similar request'),
  ),
})

export type ErrorLimit = v.InferOutput<typeof ErrorLimitSchema>

export const JsonDataTypeSchema = v.pipe(
  v.looseObject({
    format: v.optional(v.string()),
    pattern: v.optional(v.string()),
    type: v.string(),
  }),
  v.check((input) => ['$ref'].every((key) => key in input)),
)

export type JsonDataType = v.InferOutput<typeof JsonDataTypeSchema>

export const JsonPropertySchema = v.pipe(
  v.looseObject({
    defaultValue: v.optional(v.string()),
    format: v.optional(v.string()),
    items: v.optional(v.object({})),
    maxItems: v.optional(v.pipe(v.number(), v.integer())),
    maximum: v.optional(v.pipe(v.number(), v.integer())),
    minItems: v.optional(v.pipe(v.number(), v.integer())),
    minimum: v.optional(v.pipe(v.number(), v.integer())),
    pattern: v.optional(v.string()),
    required: v.boolean(),
    type: v.string(),
  }),
  v.check((input) => ['$ref'].every((key) => key in input)),
)

export type JsonProperty = v.InferOutput<typeof JsonPropertySchema>

type JsonSchemaType = {
  id: string
  models: { [key: string]: unknown }
  properties: { [key: string]: unknown }
  required: string[]
}

export const JsonSchemaSchema: v.GenericSchema<JsonSchemaType> = v.object({
  id: v.string(),
  models: v.object({}),
  properties: v.object({}),
  required: v.array(v.string()),
})

export type JsonSchema = v.InferOutput<typeof JsonSchemaSchema>

export const LegalAgreementSchema = v.object({
  agreementKey: v.pipe(v.string(), v.description('Unique identifier for the legal agreement')),
  content: v.pipe(
    v.string(),
    v.description('Contents of the legal agreement, suitable for embedding'),
  ),
  title: v.pipe(v.string(), v.description('Title of the legal agreement')),
  url: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('URL to a page containing the legal agreement'),
    ),
  ),
})

export type LegalAgreement = v.InferOutput<typeof LegalAgreementSchema>

export const MaintenanceSchema = v.strictObject({
  createdAt: v.pipe(
    v.string(),
    v.description('Date and time (UTC) when this maintenance was created'),
  ),
  endsAt: v.pipe(
    v.string(),
    v.description('Date and time (UTC) when this maintenance will complete'),
  ),
  environment: v.pipe(
    v.picklist(['OTE', 'PRODUCTION']),
    v.description(
      "The environment on which the maintenance will be performed<br/><ul><li><strong style='margin-left: 12px;'>OTE</strong> - The Operational Testing Environment.</li><li><strong style='margin-left: 12px;'>PRODUCTION</strong> - The Live Production Environment.</li></ul>",
    ),
  ),
  maintenanceId: v.pipe(v.string(), v.description('The identifier for the system maintenance')),
  modifiedAt: v.pipe(
    v.string(),
    v.description('Date and time (UTC) when this maintenance was last modified'),
  ),
  reason: v.pipe(
    v.picklist(['EMERGENCY', 'PLANNED']),
    v.description(
      "The reason for the maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>EMERGENCY</strong> - Unexpected Emergency maintenance.</li><li><strong style='margin-left: 12px;'>PLANNED</strong> - Planned system maintenance.</li></ul>",
    ),
  ),
  startsAt: v.pipe(
    v.string(),
    v.description('Date and time (UTC) when this maintenance will start'),
  ),
  status: v.pipe(
    v.picklist(['ACTIVE', 'CANCELLED']),
    v.description(
      "The status of maintenance<br/><ul><li><strong style='margin-left: 12px;'>ACTIVE</strong> - The upcoming maintenance is active.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - The upcoming maintenance has been cancelled.</li></ul>",
    ),
  ),
  summary: v.pipe(v.string(), v.description('A brief description of what is being performed')),
  tlds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'List of tlds that are in maintenance.  Generally only applies when `type` is REGISTRY',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['API', 'REGISTRY', 'UI']),
    v.description(
      "The type of maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>API</strong> - Programmatic Api components.</li><li><strong style='margin-left: 12px;'>REGISTRY</strong> - The underlying Registry providing the tld(s).</li><li><strong style='margin-left: 12px;'>UI</strong> - User Interface components.</li></ul>",
    ),
  ),
})

export type Maintenance = v.InferOutput<typeof MaintenanceSchema>

export const MaintenanceSystemSchema = v.strictObject({
  impact: v.pipe(
    v.array(v.picklist(['DELAYED', 'DOWN', 'NON_AUTHORITATIVE', 'PARTIAL'])),
    v.description(
      "The impact of the maintenance to the system<br/><ul><li><strong style='margin-left: 12px;'>DELAYED</strong> - This response generally applies to systems where the request is queued up and processed once the system is back online.</li><li><strong style='margin-left: 12px;'>DOWN</strong> - The system will be entirely offline; errors are expected.</li><li><strong style='margin-left: 12px;'>NON_AUTHORITATIVE</strong> - This response generally applies to DOMAIN_CHECKS and DOMAIN_MANAGEMENT `system` values where a cached answer will be supplied.</li><li><strong style='margin-left: 12px;'>PARTIAL</strong> - The system will experience partial feature outages; some errors are expected.</li></ul>",
    ),
  ),
  name: v.pipe(
    v.picklist([
      'DOMAIN_CHECKS',
      'DOMAIN_MANAGEMENT',
      'DOMAIN_REGISTRATION',
      'DOMAIN_REGISTRATION_DATA',
      'DOMAIN_RESOLUTION',
      'RESELLER_ADMIN_PORTAL',
      'RESELLER_STOREFRONT',
    ]),
    v.description(
      "The name of the system affected by the maintenance<br/><ul><li><strong style='margin-left: 12px;'>DOMAIN_CHECKS</strong> - Refers to domain availability checks.</li><li><strong style='margin-left: 12px;'>DOMAIN_MANAGEMENT</strong> - Refers to domain management options including various update options on the domain, contacts, records, etc.</li><li><strong style='margin-left: 12px;'>DOMAIN_REGISTRATION</strong> - Refers to domain registrations, renewals, transfers.</li><li><strong style='margin-left: 12px;'>DOMAIN_REGISTRATION_DATA</strong> - Refers to RDAP and WHOIS Service queries for domains.</li><li><strong style='margin-left: 12px;'>DOMAIN_RESOLUTION</strong> - Refers to DNS resolution for domains.</li><li><strong style='margin-left: 12px;'>RESELLER_ADMIN_PORTAL</strong> - Refers to Admin portals to manage the reseller account and settings.</li><li><strong style='margin-left: 12px;'>RESELLER_STOREFRONT</strong> - Refers to the Reseller Storefront features (Standard and Custom).</li></ul>",
    ),
  ),
})

export type MaintenanceSystem = v.InferOutput<typeof MaintenanceSystemSchema>

export const MaintenanceDetailSchema = v.strictObject({
  createdAt: v.pipe(
    v.string(),
    v.description('Date and time (UTC) when this maintenance was created'),
  ),
  endsAt: v.pipe(
    v.string(),
    v.description('Date and time (UTC) when this maintenance will complete'),
  ),
  environment: v.pipe(
    v.picklist(['OTE', 'PRODUCTION']),
    v.description(
      "The environment on which the maintenance will be performed<br/><ul><li><strong style='margin-left: 12px;'>OTE</strong> - The Operational Testing Environment.</li><li><strong style='margin-left: 12px;'>PRODUCTION</strong> - The Live Production Environment.</li></ul>",
    ),
  ),
  maintenanceId: v.pipe(v.string(), v.description('The identifier for the system maintenance')),
  modifiedAt: v.pipe(
    v.string(),
    v.description('Date and time (UTC) when this maintenance was last modified'),
  ),
  reason: v.pipe(
    v.picklist(['EMERGENCY', 'PLANNED']),
    v.description(
      "The reason for the maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>EMERGENCY</strong> - Unexpected Emergency maintenance.</li><li><strong style='margin-left: 12px;'>PLANNED</strong> - Planned system maintenance.</li></ul>",
    ),
  ),
  startsAt: v.pipe(
    v.string(),
    v.description('Date and time (UTC) when this maintenance will start'),
  ),
  status: v.pipe(
    v.picklist(['ACTIVE', 'CANCELLED']),
    v.description(
      "The status of maintenance<br/><ul><li><strong style='margin-left: 12px;'>ACTIVE</strong> - The upcoming maintenance is active.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - The upcoming maintenance has been cancelled.</li></ul>",
    ),
  ),
  summary: v.pipe(v.string(), v.description('A brief description of what is being performed')),
  systems: v.optional(
    v.pipe(
      v.array(MaintenanceSystemSchema),
      v.description('List of systems that are impacted by the maintenance.'),
    ),
  ),
  tlds: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'List of tlds that are in maintenance.  Generally only applies when `type` is REGISTRY',
      ),
    ),
  ),
  type: v.pipe(
    v.picklist(['API', 'REGISTRY', 'UI']),
    v.description(
      "The type of maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>API</strong> - Programmatic Api components.</li><li><strong style='margin-left: 12px;'>REGISTRY</strong> - The underlying Registry providing the tld(s).</li><li><strong style='margin-left: 12px;'>UI</strong> - User Interface components.</li></ul>",
    ),
  ),
})

export type MaintenanceDetail = v.InferOutput<typeof MaintenanceDetailSchema>

export const PrivacyPurchaseSchema = v.object({ consent: ConsentSchema })

export type PrivacyPurchase = v.InferOutput<typeof PrivacyPurchaseSchema>

export const RealNameValidationSchema = v.partial(
  v.object({
    status: v.picklist([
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
  }),
)

export type RealNameValidation = v.InferOutput<typeof RealNameValidationSchema>

export const TldSummarySchema = v.object({
  name: v.pipe(v.string(), v.description('Name of the top-level domain')),
  type: v.pipe(
    v.optional(v.picklist(['COUNTRY_CODE', 'GENERIC']), 'GENERIC'),
    v.description('Type of the top-level domain'),
  ),
})

export type TldSummary = v.InferOutput<typeof TldSummarySchema>

export const DomainSchema = v.partial(v.object({ id: v.number() }))

export type Domain = v.InferOutput<typeof DomainSchema>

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
  query: v.partial(
    v.object({
      statuses: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      statusGroups: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
            'INACTIVE',
            'PRE_REGISTRATION',
            'REDEMPTION',
            'RENEWABLE',
            'VERIFICATION_ICANN',
            'VISIBLE',
          ]),
        ),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      marker: v.string(),
      includes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['authCode', 'contacts', 'nameServers'])),
      ),
      modifiedDate: v.string(),
    }),
  ),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  response: v.array(DomainSummarySchema),
})

export const getV1DomainsAgreementsHandler = defineHandler({
  query: v.object({
    tlds: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(v.string()),
    ),
    privacy: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    forTransfer: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  header: v.object({ 'x-market-id': v.optional(v.string(), 'en-US') }),
  response: v.array(LegalAgreementSchema),
})

export const getV1DomainsAvailableHandler = defineHandler({
  query: v.object({
    domain: v.string(),
    checkType: v.optional(v.picklist(['FAST', 'FULL', 'fast', 'full']), 'FAST'),
    forTransfer: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: DomainAvailableResponseSchema,
})

export const postV1DomainsAvailableHandler = defineHandler({
  query: v.object({ checkType: v.optional(v.picklist(['FAST', 'FULL', 'fast', 'full']), 'FAST') }),
  json: v.array(v.string()),
  response: v.union([DomainAvailableBulkSchema, DomainAvailableBulkMixedSchema]),
})

export const postV1DomainsContactsValidateHandler = defineHandler({
  query: v.object({ marketId: v.optional(v.string(), 'en-US') }),
  header: v.object({
    'x-private-label-id': v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  json: DomainsContactsBulkSchema,
})

export const postV1DomainsPurchaseHandler = defineHandler({
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  json: DomainPurchaseSchema,
  response: DomainPurchaseResponseSchema,
})

export const getV1DomainsPurchaseSchemaTldHandler = defineHandler({
  param: v.object({ tld: v.string() }),
  response: JsonSchemaSchema,
})

export const postV1DomainsPurchaseValidateHandler = defineHandler({ json: DomainPurchaseSchema })

export const getV1DomainsSuggestHandler = defineHandler({
  query: v.object({
    query: v.optional(v.string()),
    country: v.optional(
      v.picklist([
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
    city: v.optional(v.string()),
    sources: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
    tlds: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    lengthMax: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    lengthMin: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    waitMs: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
  }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  response: v.array(DomainSuggestionSchema),
})

export const getV1DomainsTldsHandler = defineHandler({ response: v.array(TldSummarySchema) })

export const getV1DomainsDomainHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  response: DomainDetailSchema,
})

export const deleteV1DomainsDomainHandler = defineHandler({
  param: v.object({ domain: v.string() }),
})

export const patchV1DomainsDomainHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  json: DomainUpdateSchema,
})

export const patchV1DomainsDomainContactsHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  json: DomainContactsSchema,
})

export const deleteV1DomainsDomainPrivacyHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
})

export const postV1DomainsDomainPrivacyPurchaseHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  json: PrivacyPurchaseSchema,
  response: DomainPurchaseResponseSchema,
})

export const putV1DomainsDomainRecordsHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  json: v.array(DNSRecordSchema),
})

export const patchV1DomainsDomainRecordsHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  json: ArrayOfDNSRecordSchema,
})

export const putV1DomainsDomainRecordsTypeHandler = defineHandler({
  param: v.object({
    domain: v.string(),
    type: v.picklist(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
  }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  json: v.array(DNSRecordCreateTypeSchema),
})

export const getV1DomainsDomainRecordsTypeNameHandler = defineHandler({
  param: v.object({
    domain: v.string(),
    type: v.picklist(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
    name: v.string(),
  }),
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  response: v.array(DNSRecordSchema),
})

export const putV1DomainsDomainRecordsTypeNameHandler = defineHandler({
  param: v.object({
    domain: v.string(),
    type: v.picklist(['A', 'AAAA', 'CNAME', 'MX', 'NS', 'SOA', 'SRV', 'TXT']),
    name: v.string(),
  }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  json: v.array(DNSRecordCreateTypeNameSchema),
})

export const deleteV1DomainsDomainRecordsTypeNameHandler = defineHandler({
  param: v.object({
    domain: v.string(),
    type: v.picklist(['A', 'AAAA', 'CNAME', 'MX', 'SRV', 'TXT']),
    name: v.string(),
  }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
})

export const postV1DomainsDomainRenewHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  json: DomainRenewSchema,
  response: DomainPurchaseResponseSchema,
})

export const postV1DomainsDomainTransferHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
  json: DomainTransferInSchema,
  response: DomainPurchaseResponseSchema,
})

export const postV1DomainsDomainVerifyRegistrantEmailHandler = defineHandler({
  param: v.object({ domain: v.string() }),
  header: v.partial(v.object({ 'x-shopper-id': v.string() })),
})

export const getV2CustomersCustomerIdDomainsForwardsFqdnHandler = defineHandler({
  param: v.object({ customerId: v.string(), fqdn: v.string() }),
  query: v.partial(
    v.object({
      includeSubs: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.array(DomainForwardingSchema),
})

export const putV2CustomersCustomerIdDomainsForwardsFqdnHandler = defineHandler({
  param: v.object({ customerId: v.string(), fqdn: v.string() }),
  json: DomainForwardingCreateSchema,
})

export const postV2CustomersCustomerIdDomainsForwardsFqdnHandler = defineHandler({
  param: v.object({ customerId: v.string(), fqdn: v.string() }),
  json: DomainForwardingCreateSchema,
})

export const deleteV2CustomersCustomerIdDomainsForwardsFqdnHandler = defineHandler({
  param: v.object({ customerId: v.string(), fqdn: v.string() }),
})

export const getV2CustomersCustomerIdDomainsNotificationsHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
  header: v.partial(v.object({ 'x-request-id': v.string() })),
  response: DomainNotificationSchema,
})

export const getV2CustomersCustomerIdDomainsNotificationsOptInHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
  header: v.partial(v.object({ 'x-request-id': v.string() })),
  response: v.array(DomainNotificationSchema),
})

export const putV2CustomersCustomerIdDomainsNotificationsOptInHandler = defineHandler({
  param: v.object({ customerId: v.string() }),
  query: v.object({
    types: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.picklist([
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
  }),
  header: v.partial(v.object({ 'x-request-id': v.string() })),
})

export const getV2CustomersCustomerIdDomainsNotificationsSchemasTypeHandler = defineHandler({
  param: v.object({
    customerId: v.string(),
    type: v.picklist([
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
  header: v.partial(v.object({ 'x-request-id': v.string() })),
  response: JsonSchemaSchema,
})

export const postV2CustomersCustomerIdDomainsNotificationsNotificationIdAcknowledgeHandler =
  defineHandler({
    param: v.object({ customerId: v.string(), notificationId: v.string() }),
    header: v.partial(v.object({ 'x-request-id': v.string() })),
  })

export const getV2CustomersCustomerIdDomainsDomainHandler = defineHandler({
  param: v.object({ customerId: v.string(), domain: v.string() }),
  query: v.partial(
    v.object({
      includes: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['actions', 'contacts', 'dnssecRecords', 'registryStatusCodes'])),
      ),
    }),
  ),
  header: v.partial(v.object({ 'x-request-id': v.string() })),
  response: DomainDetailV2Schema,
})

export const getV2CustomersCustomerIdDomainsDomainActionsHandler = defineHandler({
  param: v.object({ customerId: v.string(), domain: v.string() }),
  header: v.partial(v.object({ 'x-request-id': v.string() })),
  response: v.array(ActionSchema),
})

export const getV2CustomersCustomerIdDomainsDomainActionsTypeHandler = defineHandler({
  param: v.object({
    customerId: v.string(),
    domain: v.string(),
    type: v.picklist([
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
  header: v.partial(v.object({ 'x-request-id': v.string() })),
  response: ActionSchema,
})

export const deleteV2CustomersCustomerIdDomainsDomainActionsTypeHandler = defineHandler({
  param: v.object({
    customerId: v.string(),
    domain: v.string(),
    type: v.picklist([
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
  header: v.partial(v.object({ 'x-request-id': v.string() })),
})

export const postV2CustomersCustomerIdDomainsDomainRedeemHandler = defineHandler({
  param: v.object({ customerId: v.string(), domain: v.string() }),
  header: v.partial(v.object({ 'x-request-id': v.string() })),
  json: DomainRedeemV2Schema,
})

export const postV2CustomersCustomerIdDomainsDomainTransferOutHandler = defineHandler({
  param: v.object({ customerId: v.string(), domain: v.string() }),
  query: v.object({ registrar: v.string() }),
  header: v.partial(v.object({ 'x-request-id': v.string() })),
})

export const getV2DomainsMaintenancesHandler = defineHandler({
  query: v.object({
    status: v.optional(v.picklist(['ACTIVE', 'CANCELLED'])),
    modifiedAtAfter: v.optional(v.string()),
    startsAtAfter: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
  }),
  header: v.partial(v.object({ 'x-request-id': v.string() })),
  response: MaintenanceSchema,
})

export const getV2DomainsMaintenancesMaintenanceIdHandler = defineHandler({
  param: v.object({ maintenanceId: v.string() }),
  header: v.partial(v.object({ 'x-request-id': v.string() })),
  response: MaintenanceDetailSchema,
})
