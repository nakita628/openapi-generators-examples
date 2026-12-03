import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const ErrorFieldSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    message: Type.Optional(
      Type.String({
        description:
          'Human-readable, English description of the problem with the contents of the field',
      }),
    ),
    path: Type.String({
      description:
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    }),
    pathRelated: Type.Optional(
      Type.String({
        description:
          'JSONPath referring to a field containing an error, which is referenced by `path`',
      }),
    ),
  },
  { ref: 'ErrorField' },
)

export type ErrorField = Static<typeof ErrorFieldSchema>

export const ActionReasonSchema = Type.Object(
  {
    code: Type.String({
      pattern: '^[A-Z_][A-Z0-9_]*$',
      description:
        'Short identifier, suitable for indicating the reason for the current status and how to handle within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the code' }),
    ),
  },
  { ref: 'ActionReason', additionalProperties: false },
)

export type ActionReason = Static<typeof ActionReasonSchema>

export const ActionSchema = Type.Object(
  {
    completedAt: Type.Optional(
      Type.String({ description: 'Timestamp indicating when the action was completed' }),
    ),
    createdAt: Type.String({ description: 'Timestamp indicating when the action was created' }),
    modifiedAt: Type.Optional(
      Type.String({ description: 'Timestamp indicating when the action was last modified' }),
    ),
    origination: Type.Union([Type.Literal('USER'), Type.Literal('SYSTEM')], {
      description:
        "The origination of the action<br/><ul><li><strong style='margin-left: 12px;'>USER</strong> - These are user requests.</li><li><strong style='margin-left: 12px;'>SYSTEM</strong> - These are system processing actions.</li></ul>",
    }),
    reason: Type.Optional(ActionReasonSchema),
    requestId: Type.Optional(
      Type.String({
        description:
          'A client provided identifier (via X-Request-Id header) used for tracking individual requests',
      }),
    ),
    startedAt: Type.Optional(
      Type.String({ description: 'Timestamp indicating when the action was started' }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCEPTED'),
          Type.Literal('AWAITING'),
          Type.Literal('CANCELLED'),
          Type.Literal('FAILED'),
          Type.Literal('PENDING'),
          Type.Literal('SUCCESS'),
        ],
        {
          description:
            "The current status of the action<br/><ul><li><strong style='margin-left: 12px;'>ACCEPTED</strong> - The action has been queued, processing has not started.</li><li><strong style='margin-left: 12px;'>AWAITING</strong> - The action is waiting on a user input.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - The action has been cancelled by the user.</li><li><strong style='margin-left: 12px;'>FAILED</strong> - An error occurred while the action was processing, no more processing will be performed.</li><li><strong style='margin-left: 12px;'>PENDING</strong> - The action is being processed.</li><li><strong style='margin-left: 12px;'>SUCCESS</strong> - The action has completed, no additional processing is required.</li></ul>",
          default: 'ACCEPTED',
        },
      ),
    ),
    type: Type.Union(
      [
        Type.Literal('AUTH_CODE_PURCHASE'),
        Type.Literal('AUTH_CODE_REGENERATE'),
        Type.Literal('AUTO_RENEWAL'),
        Type.Literal('BACKORDER_PURCHASE'),
        Type.Literal('BACKORDER_DELETE'),
        Type.Literal('BACKORDER_UPDATE'),
        Type.Literal('CONTACT_CREATE'),
        Type.Literal('CONTACT_DELETE'),
        Type.Literal('CONTACT_UPDATE'),
        Type.Literal('DNS_VERIFICATION'),
        Type.Literal('DNSSEC_CREATE'),
        Type.Literal('DNSSEC_DELETE'),
        Type.Literal('DOMAIN_DELETE'),
        Type.Literal('DOMAIN_UPDATE'),
        Type.Literal('DOMAIN_UPDATE_CONTACTS'),
        Type.Literal('DOMAIN_UPDATE_NAME_SERVERS'),
        Type.Literal('EXPIRY'),
        Type.Literal('HOST_CREATE'),
        Type.Literal('HOST_DELETE'),
        Type.Literal('ICANN_VERIFICATION'),
        Type.Literal('MIGRATE'),
        Type.Literal('MIGRATE_IN'),
        Type.Literal('PREMIUM'),
        Type.Literal('PRIVACY_PURCHASE'),
        Type.Literal('PRIVACY_DELETE'),
        Type.Literal('REDEEM'),
        Type.Literal('REGISTER'),
        Type.Literal('RENEW'),
        Type.Literal('RENEW_UNDO'),
        Type.Literal('TRADE'),
        Type.Literal('TRADE_CANCEL'),
        Type.Literal('TRADE_PURCHASE'),
        Type.Literal('TRADE_PURCHASE_AUTH_TEXT_MESSAGE'),
        Type.Literal('TRADE_RESEND_AUTH_EMAIL'),
        Type.Literal('TRANSFER'),
        Type.Literal('TRANSFER_IN'),
        Type.Literal('TRANSFER_IN_CANCEL'),
        Type.Literal('TRANSFER_OUT'),
        Type.Literal('TRANSFER_OUT_ACCEPT'),
        Type.Literal('TRANSFER_OUT_REJECT'),
        Type.Literal('TRANSFER_OUT_REQUESTED'),
        Type.Literal('TRANSIT'),
      ],
      {
        description:
          "The type of action being performed<br/><ul><li><strong style='margin-left: 12px;'>AUTH_CODE_PURCHASE</strong> - Request for an auth code for a .de domain via POST /v2/customers/{customerId}/domains/{domain}/purchaseAuthCode.</li><li><strong style='margin-left: 12px;'>AUTH_CODE_REGENERATE</strong> - Request to regenerate the authCode for a domain via POST /v2/customers/{customerId}/domains/{domain}/regenerateAuthCode</li><li><strong style='margin-left: 12px;'>AUTO_RENEWAL</strong> - A Domain Auto Renew is in progress.</li><li><strong style='margin-left: 12px;'>BACKORDER_PURCHASE</strong> - Request to purchase a domain backorder via POST /v2/customers/{customerId}/domains/backorders/purchase.</li><li><strong style='margin-left: 12px;'>BACKORDER_DELETE</strong> - Request to cancel the current domain backorder via DELETE /v2/customers/{customerId}/domains/backorders/{domain}.</li><li><strong style='margin-left: 12px;'>BACKORDER_UPDATE</strong> - Request update the current domain backorder via PATCH /v2/customers/{customerId}/domains/backorders/{domain}.</li><li><strong style='margin-left: 12px;'>CONTACT_CREATE</strong> - Request to create a contact via POST /v2/customers/{customerId}/domains/contacts.</li><li><strong style='margin-left: 12px;'>CONTACT_DELETE</strong> - Request to delete a contact via DELETE /v2/customers/{customerId}/domains/contacts/{contactId}</li><li><strong style='margin-left: 12px;'>CONTACT_UPDATE</strong> - Request to update a contact via PATCH /v2/customers/{customerId}/domains/contacts/{contactId}</li><li><strong style='margin-left: 12px;'>DNS_VERIFICATION</strong> - Domain requires zone file setup.</li><li><strong style='margin-left: 12px;'>DNSSEC_CREATE</strong> - Request to create DNSSEC record for the domain via PATCH /v2/customers/{customerId}/domains/{domain}/dnssecRecords.</li><li><strong style='margin-left: 12px;'>DNSSEC_DELETE</strong> - Request to delete DNSSEC record for the domain via DELETE /v2/customers/{customerId}/domains/{domain}/dnssecRecords.</li><li><strong style='margin-left: 12px;'>DOMAIN_DELETE</strong> - Request to delete the domain via DELETE /v2/customers/{customerId}/domains/{domain}</li><li><strong style='margin-left: 12px;'>DOMAIN_UPDATE</strong> - Request to update the domain via PATCH /v2/customers/{customerId}/domains/{domain}</li><li><strong style='margin-left: 12px;'>DOMAIN_UPDATE_CONTACTS</strong> -Request to update the domain contacts via PATCH /v2/customers/{customerId}/domains/{domain}/contacts</li><li><strong style='margin-left: 12px;'>DOMAIN_UPDATE_NAME_SERVERS</strong> - Request to update the domain name servers via PUT /v2/customers/{customerId}/domains/{domain}/nameServers</li><li><strong style='margin-left: 12px;'>EXPIRY</strong> - A Domain Expiration is in progress.</li><li><strong style='margin-left: 12px;'>HOST_CREATE</strong> - Request to create a hostname via PUT /v2/customers/{customerId}/domains/{domain}/hosts/{hostname}</li><li><strong style='margin-left: 12px;'>HOST_DELETE</strong> - Request to delete a hostname via DELETE /v2/customers/{customerId}/domains/{domain}/hosts/{hostname}</li><li><strong style='margin-left: 12px;'>ICANN_VERIFICATION</strong> - Domain requires registrant verification for Icann.</li><li><strong style='margin-left: 12px;'>PREMIUM</strong> - Premium Domain domain sale is in progress.</li><li><strong style='margin-left: 12px;'>PRIVACY_PURCHASE</strong> - Request to purchase privacy for a domain via POST /v2/customers/{customerId}/domains/{domain}/privacy/purchase</li><li><strong style='margin-left: 12px;'>PRIVACY_DELETE</strong> - Request to remove privacy from a domain via DELETE /v2/customers/{customerId}/domains/{domain}/privacy</li><li><strong style='margin-left: 12px;'>REDEEM</strong> - Request to redeem a domain via POST /v2/customers/{customerId}/domains/{domain}/redeem</li><li><strong style='margin-left: 12px;'>REGISTER</strong> - Request to register a domain via POST /v2/customers/{customerId}/domains/{domain}/register</li><li><strong style='margin-left: 12px;'>RENEW</strong> - Request to renew a domain via POST /v2/customers/{customerId}/domains/{domain}/renew</li><li><strong style='margin-left: 12px;'>RENEW_UNDO</strong> - Request to undo a renewal for a uk domain via POST /v2/customers/{customerId}/domains/{domain}/undoRenew</li><li><strong style='margin-left: 12px;'>TRADE</strong> - A domain trade request is in progress</li><li><strong style='margin-left: 12px;'>TRADE_CANCEL</strong> - Request to cancel a trade for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradeCancel</li><li><strong style='margin-left: 12px;'>TRADE_PURCHASE</strong> - Request to purchase a trade for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradePurchase</li><li><strong style='margin-left: 12px;'>TRADE_PURCHASE_AUTH_TEXT_MESSAGE</strong> - Request for a trade purchase text message for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradePurchaseAuthorizationTextMessage</li><li><strong style='margin-left: 12px;'>TRADE_RESEND_AUTH_EMAIL</strong> - Request to resend the trade auth email message for a domain via POST /v2/customers/{customerId}/domains/{domain}/tradeResendAuthorizationEmail</li><li><strong style='margin-left: 12px;'>TRANSFER</strong> - Request to transfer a domain via POST /v2/customers/{customerId}/domains/{domain}/transfer</li><li><strong style='margin-left: 12px;'>TRANSFER_IN</strong> - A domain transfer in request is in progress.</li><li><strong style='margin-left: 12px;'>TRANSFER_IN_CANCEL</strong> - Request to cancel a domain transfer via POST /v2/customers/{customerId}/domains/{domain}/transferInCancel</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT</strong> - A domain transfer out request is in progress.</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT_ACCEPT</strong> - Request to accept a transfer out request for a domain via POST /v2/customers/{customerId}/domains/{domain}/transferOutAccept</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT_REJECT</strong> - Request to reject a transfer out request for a domain via POST /v2/customers/{customerId}/domains/{domain}/transferOutReject</li><li><strong style='margin-left: 12px;'>TRANSFER_OUT_REQUESTED</strong> - Request to transfer out for a domain (.de) via POST /v2/customers/{customerId}/domains/{domain}/transferOut</li><li><strong style='margin-left: 12px;'>TRANSIT</strong> - Request to transit a de or at domain at the registry via POST /v2/customers/{customerId}/domains/{domain}/transit</li></ul>",
      },
    ),
  },
  { ref: 'Action' },
)

export type Action = Static<typeof ActionSchema>

export const AddressSchema = Type.Object(
  {
    address1: Type.String(),
    address2: Type.Optional(Type.String()),
    city: Type.String(),
    country: Type.Optional(
      Type.Union(
        [
          Type.Literal('AC'),
          Type.Literal('AD'),
          Type.Literal('AE'),
          Type.Literal('AF'),
          Type.Literal('AG'),
          Type.Literal('AI'),
          Type.Literal('AL'),
          Type.Literal('AM'),
          Type.Literal('AO'),
          Type.Literal('AQ'),
          Type.Literal('AR'),
          Type.Literal('AS'),
          Type.Literal('AT'),
          Type.Literal('AU'),
          Type.Literal('AW'),
          Type.Literal('AX'),
          Type.Literal('AZ'),
          Type.Literal('BA'),
          Type.Literal('BB'),
          Type.Literal('BD'),
          Type.Literal('BE'),
          Type.Literal('BF'),
          Type.Literal('BG'),
          Type.Literal('BH'),
          Type.Literal('BI'),
          Type.Literal('BJ'),
          Type.Literal('BM'),
          Type.Literal('BN'),
          Type.Literal('BO'),
          Type.Literal('BQ'),
          Type.Literal('BR'),
          Type.Literal('BS'),
          Type.Literal('BT'),
          Type.Literal('BV'),
          Type.Literal('BW'),
          Type.Literal('BY'),
          Type.Literal('BZ'),
          Type.Literal('CA'),
          Type.Literal('CC'),
          Type.Literal('CD'),
          Type.Literal('CF'),
          Type.Literal('CG'),
          Type.Literal('CH'),
          Type.Literal('CI'),
          Type.Literal('CK'),
          Type.Literal('CL'),
          Type.Literal('CM'),
          Type.Literal('CN'),
          Type.Literal('CO'),
          Type.Literal('CR'),
          Type.Literal('CV'),
          Type.Literal('CW'),
          Type.Literal('CX'),
          Type.Literal('CY'),
          Type.Literal('CZ'),
          Type.Literal('DE'),
          Type.Literal('DJ'),
          Type.Literal('DK'),
          Type.Literal('DM'),
          Type.Literal('DO'),
          Type.Literal('DZ'),
          Type.Literal('EC'),
          Type.Literal('EE'),
          Type.Literal('EG'),
          Type.Literal('EH'),
          Type.Literal('ER'),
          Type.Literal('ES'),
          Type.Literal('ET'),
          Type.Literal('FI'),
          Type.Literal('FJ'),
          Type.Literal('FK'),
          Type.Literal('FM'),
          Type.Literal('FO'),
          Type.Literal('FR'),
          Type.Literal('GA'),
          Type.Literal('GB'),
          Type.Literal('GD'),
          Type.Literal('GE'),
          Type.Literal('GF'),
          Type.Literal('GG'),
          Type.Literal('GH'),
          Type.Literal('GI'),
          Type.Literal('GL'),
          Type.Literal('GM'),
          Type.Literal('GN'),
          Type.Literal('GP'),
          Type.Literal('GQ'),
          Type.Literal('GR'),
          Type.Literal('GS'),
          Type.Literal('GT'),
          Type.Literal('GU'),
          Type.Literal('GW'),
          Type.Literal('GY'),
          Type.Literal('HK'),
          Type.Literal('HM'),
          Type.Literal('HN'),
          Type.Literal('HR'),
          Type.Literal('HT'),
          Type.Literal('HU'),
          Type.Literal('ID'),
          Type.Literal('IE'),
          Type.Literal('IL'),
          Type.Literal('IM'),
          Type.Literal('IN'),
          Type.Literal('IO'),
          Type.Literal('IQ'),
          Type.Literal('IS'),
          Type.Literal('IT'),
          Type.Literal('JE'),
          Type.Literal('JM'),
          Type.Literal('JO'),
          Type.Literal('JP'),
          Type.Literal('KE'),
          Type.Literal('KG'),
          Type.Literal('KH'),
          Type.Literal('KI'),
          Type.Literal('KM'),
          Type.Literal('KN'),
          Type.Literal('KR'),
          Type.Literal('KV'),
          Type.Literal('KW'),
          Type.Literal('KY'),
          Type.Literal('KZ'),
          Type.Literal('LA'),
          Type.Literal('LB'),
          Type.Literal('LC'),
          Type.Literal('LI'),
          Type.Literal('LK'),
          Type.Literal('LR'),
          Type.Literal('LS'),
          Type.Literal('LT'),
          Type.Literal('LU'),
          Type.Literal('LV'),
          Type.Literal('LY'),
          Type.Literal('MA'),
          Type.Literal('MC'),
          Type.Literal('MD'),
          Type.Literal('ME'),
          Type.Literal('MG'),
          Type.Literal('MH'),
          Type.Literal('MK'),
          Type.Literal('ML'),
          Type.Literal('MM'),
          Type.Literal('MN'),
          Type.Literal('MO'),
          Type.Literal('MP'),
          Type.Literal('MQ'),
          Type.Literal('MR'),
          Type.Literal('MS'),
          Type.Literal('MT'),
          Type.Literal('MU'),
          Type.Literal('MV'),
          Type.Literal('MW'),
          Type.Literal('MX'),
          Type.Literal('MY'),
          Type.Literal('MZ'),
          Type.Literal('NA'),
          Type.Literal('NC'),
          Type.Literal('NE'),
          Type.Literal('NF'),
          Type.Literal('NG'),
          Type.Literal('NI'),
          Type.Literal('NL'),
          Type.Literal('NO'),
          Type.Literal('NP'),
          Type.Literal('NR'),
          Type.Literal('NU'),
          Type.Literal('NZ'),
          Type.Literal('OM'),
          Type.Literal('PA'),
          Type.Literal('PE'),
          Type.Literal('PF'),
          Type.Literal('PG'),
          Type.Literal('PH'),
          Type.Literal('PK'),
          Type.Literal('PL'),
          Type.Literal('PM'),
          Type.Literal('PN'),
          Type.Literal('PR'),
          Type.Literal('PS'),
          Type.Literal('PT'),
          Type.Literal('PW'),
          Type.Literal('PY'),
          Type.Literal('QA'),
          Type.Literal('RE'),
          Type.Literal('RO'),
          Type.Literal('RS'),
          Type.Literal('RU'),
          Type.Literal('RW'),
          Type.Literal('SA'),
          Type.Literal('SB'),
          Type.Literal('SC'),
          Type.Literal('SE'),
          Type.Literal('SG'),
          Type.Literal('SH'),
          Type.Literal('SI'),
          Type.Literal('SJ'),
          Type.Literal('SK'),
          Type.Literal('SL'),
          Type.Literal('SM'),
          Type.Literal('SN'),
          Type.Literal('SO'),
          Type.Literal('SR'),
          Type.Literal('ST'),
          Type.Literal('SV'),
          Type.Literal('SX'),
          Type.Literal('SZ'),
          Type.Literal('TC'),
          Type.Literal('TD'),
          Type.Literal('TF'),
          Type.Literal('TG'),
          Type.Literal('TH'),
          Type.Literal('TJ'),
          Type.Literal('TK'),
          Type.Literal('TL'),
          Type.Literal('TM'),
          Type.Literal('TN'),
          Type.Literal('TO'),
          Type.Literal('TP'),
          Type.Literal('TR'),
          Type.Literal('TT'),
          Type.Literal('TV'),
          Type.Literal('TW'),
          Type.Literal('TZ'),
          Type.Literal('UA'),
          Type.Literal('UG'),
          Type.Literal('UM'),
          Type.Literal('US'),
          Type.Literal('UY'),
          Type.Literal('UZ'),
          Type.Literal('VA'),
          Type.Literal('VC'),
          Type.Literal('VE'),
          Type.Literal('VG'),
          Type.Literal('VI'),
          Type.Literal('VN'),
          Type.Literal('VU'),
          Type.Literal('WF'),
          Type.Literal('WS'),
          Type.Literal('YE'),
          Type.Literal('YT'),
          Type.Literal('ZA'),
          Type.Literal('ZM'),
          Type.Literal('ZW'),
        ],
        {
          description:
            "Two-letter ISO country code to be used as a hint for target region<br/><br/>\nNOTE: These are sample values, there are many\n<a href='http://www.iso.org/iso/country_codes.htm'>more</a>",
          default: 'US',
        },
      ),
    ),
    postalCode: Type.String({ description: 'Postal or zip code' }),
    state: Type.String({ description: 'State or province or territory' }),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const DNSRecordSchema = Type.Object(
  {
    data: Type.String(),
    name: Type.String(),
    port: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 65535, description: 'Service port (SRV only)' }),
    ),
    priority: Type.Optional(Type.Integer({ description: 'Record priority (MX and SRV only)' })),
    protocol: Type.Optional(Type.String({ description: 'Service protocol (SRV only)' })),
    service: Type.Optional(Type.String({ description: 'Service type (SRV only)' })),
    ttl: Type.Optional(Type.Integer()),
    type: Type.Union([
      Type.Literal('A'),
      Type.Literal('AAAA'),
      Type.Literal('CNAME'),
      Type.Literal('MX'),
      Type.Literal('NS'),
      Type.Literal('SOA'),
      Type.Literal('SRV'),
      Type.Literal('TXT'),
    ]),
    weight: Type.Optional(Type.Integer({ description: 'Record weight (SRV only)' })),
  },
  { ref: 'DNSRecord' },
)

export type DNSRecord = Static<typeof DNSRecordSchema>

export const ArrayOfDNSRecordSchema = Type.Array(DNSRecordSchema, { ref: 'ArrayOfDNSRecord' })

export type ArrayOfDNSRecord = Static<typeof ArrayOfDNSRecordSchema>

export const ConsentSchema = Type.Object(
  {
    agreedAt: Type.String({
      description: 'Timestamp indicating when the end-user consented to these legal agreements',
    }),
    agreedBy: Type.String({
      description:
        "Originating client IP address of the end-user's computer when they consented to these legal agreements",
    }),
    agreementKeys: Type.Array(Type.String(), {
      description:
        'Unique identifiers of the legal agreements to which the end-user has agreed, as returned from the/domains/agreements endpoint',
    }),
  },
  { ref: 'Consent' },
)

export type Consent = Static<typeof ConsentSchema>

export const ConsentDomainUpdateSchema = Type.Object(
  {
    agreedAt: Type.String({
      description: 'Timestamp indicating when the end-user consented to these agreements',
    }),
    agreedBy: Type.String({
      description:
        "Originating client IP address of the end-user's computer when they consented to the agreements",
    }),
    agreementKeys: Type.Array(Type.Literal('EXPOSE_WHOIS'), {
      description:
        "Unique identifiers of the agreements to which the end-user has agreed, as required by the elements being updated<br/><ul><li><strong style='margin-left: 12px;'>EXPOSE_WHOIS</strong> - Required when the exposeWhois field is updated to true</li></ul>",
    }),
  },
  { ref: 'ConsentDomainUpdate' },
)

export type ConsentDomainUpdate = Static<typeof ConsentDomainUpdateSchema>

export const ConsentRedemptionSchema = Type.Object(
  {
    agreedAt: Type.String({
      description: 'Timestamp indicating when the end-user consented to these legal agreements',
    }),
    agreedBy: Type.String({
      description:
        "Originating client IP address of the end-user's computer when they consented to these legal agreements",
    }),
    currency: Type.Optional(
      Type.String({
        pattern: '^[A-Z][A-Z][A-Z]$',
        description: 'Currency in which the `price` and `fee` are listed',
        default: 'USD',
      }),
    ),
    fee: Type.Integer({
      description:
        'Fee charged for the domain redemption. Please use GET /v2/customers/{customerId}/domains/{domain} to retrieve the redemption fee and currency for the domain',
    }),
    price: Type.Integer({
      description:
        'Price for the domain renewal (if domain renewal required for redemption). Please use GET /v2/customers/{customerId}/domains/{domain} to retrieve the redemption price and currency for the domain',
    }),
  },
  { ref: 'ConsentRedemption', additionalProperties: false },
)

export type ConsentRedemption = Static<typeof ConsentRedemptionSchema>

export const ContactSchema = Type.Object(
  {
    addressMailing: AddressSchema,
    email: Type.String({ format: 'email' }),
    fax: Type.Optional(Type.String()),
    jobTitle: Type.Optional(Type.String()),
    nameFirst: Type.String(),
    nameLast: Type.String(),
    nameMiddle: Type.Optional(Type.String()),
    organization: Type.Optional(Type.String()),
    phone: Type.String(),
  },
  { ref: 'Contact' },
)

export type Contact = Static<typeof ContactSchema>

export const ContactDomainSchema = Type.Object(
  {
    _createdAt: Type.Optional(
      Type.String({ description: 'Timestamp indicating when the contact was created' }),
    ),
    _deleted: Type.Optional(
      Type.Boolean({
        description: 'Flag indicating if the contact has been logically deleted in the system',
      }),
    ),
    _modifiedAt: Type.Optional(
      Type.String({ description: 'Timestamp indicating when the contact was last modified' }),
    ),
    _revision: Type.Optional(
      Type.Integer({ description: 'The current revision number of the contact.' }),
    ),
    addressMailing: AddressSchema,
    contactId: Type.Optional(Type.String({ description: 'Unique identifier for this Contact' })),
    email: Type.String({ format: 'email', maxLength: 80 }),
    encoding: Type.Optional(
      Type.Union([Type.Literal('ASCII'), Type.Literal('UTF-8')], {
        description:
          "The encoding of the contact data<br/><ul><li><strong style='margin-left: 12px;'>ASCII</strong> - Data contains only ASCII characters that are not region or language specific</li><li><strong style='margin-left: 12px;'>UTF-8</strong> - Data contains characters that are specific to a region or language</li></ul>",
        default: 'ASCII',
      }),
    ),
    exposeWhois: Type.Boolean({
      description: 'Whether or not the contact details should be shown in the WHOIS',
    }),
    fax: Type.Optional(Type.String({ maxLength: 17 })),
    jobTitle: Type.Optional(Type.String()),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The contact eligibility data fields as specified by GET /v2/customers/{customerId}/domains/contacts/schema/{tld}',
        },
      ),
    ),
    nameFirst: Type.String({ maxLength: 30 }),
    nameLast: Type.String({ maxLength: 30 }),
    nameMiddle: Type.Optional(Type.String()),
    organization: Type.Optional(Type.String({ maxLength: 100 })),
    phone: Type.String({ maxLength: 17 }),
    tlds: Type.Optional(
      Type.Array(Type.String(), { description: 'The tlds that this contact can be assigned to' }),
    ),
  },
  { ref: 'ContactDomain' },
)

export type ContactDomain = Static<typeof ContactDomainSchema>

export const DNSRecordCreateTypeSchema = Type.Object(
  {
    data: Type.String(),
    name: Type.String(),
    port: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 65535, description: 'Service port (SRV only)' }),
    ),
    priority: Type.Optional(Type.Integer({ description: 'Record priority (MX and SRV only)' })),
    protocol: Type.Optional(Type.String({ description: 'Service protocol (SRV only)' })),
    service: Type.Optional(Type.String({ description: 'Service type (SRV only)' })),
    ttl: Type.Optional(Type.Integer()),
    weight: Type.Optional(Type.Integer({ description: 'Record weight (SRV only)' })),
  },
  { ref: 'DNSRecordCreateType' },
)

export type DNSRecordCreateType = Static<typeof DNSRecordCreateTypeSchema>

export const DNSRecordCreateTypeNameSchema = Type.Object(
  {
    data: Type.String(),
    port: Type.Optional(
      Type.Integer({ minimum: 1, maximum: 65535, description: 'Service port (SRV only)' }),
    ),
    priority: Type.Optional(Type.Integer({ description: 'Record priority (MX and SRV only)' })),
    protocol: Type.Optional(Type.String({ description: 'Service protocol (SRV only)' })),
    service: Type.Optional(Type.String({ description: 'Service type (SRV only)' })),
    ttl: Type.Optional(Type.Integer()),
    weight: Type.Optional(Type.Integer({ description: 'Record weight (SRV only)' })),
  },
  { ref: 'DNSRecordCreateTypeName' },
)

export type DNSRecordCreateTypeName = Static<typeof DNSRecordCreateTypeNameSchema>

export const DomainAvailableResponseSchema = Type.Object(
  {
    available: Type.Boolean({ description: 'Whether or not the domain name is available' }),
    currency: Type.Optional(
      Type.String({
        description: 'Currency in which the `price` is listed. Only returned if tld is offered',
        default: 'USD',
      }),
    ),
    definitive: Type.Boolean({
      description:
        'Whether or not the `available` answer has been definitively verified with the registry',
    }),
    domain: Type.String({ description: 'Domain name' }),
    period: Type.Optional(
      Type.Integer({
        description: 'Number of years included in the price. Only returned if tld is offered',
      }),
    ),
    price: Type.Optional(
      Type.Integer({
        description: 'Price of the domain excluding taxes or fees. Only returned if tld is offered',
      }),
    ),
  },
  { ref: 'DomainAvailableResponse' },
)

export type DomainAvailableResponse = Static<typeof DomainAvailableResponseSchema>

export const DomainAvailableBulkSchema = Type.Object(
  {
    domains: Type.Array(DomainAvailableResponseSchema, {
      description: 'Domain available response array',
    }),
  },
  { ref: 'DomainAvailableBulk' },
)

export type DomainAvailableBulk = Static<typeof DomainAvailableBulkSchema>

export const DomainAvailableErrorSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    domain: Type.String({ description: 'Domain name' }),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
    path: Type.String({
      description:
        "<ul>\n<li style='margin-left: 12px;'>JSONPath referring to a field containing an error</li>\n<strong style='margin-left: 12px;'>OR</strong>\n<li style='margin-left: 12px;'>JSONPath referring to a field that refers to an object containing an error, with more detail in `pathRelated`</li>\n</ul>",
    }),
    status: Type.Integer({ description: 'HTTP status code that would return for a single check' }),
  },
  { ref: 'DomainAvailableError' },
)

export type DomainAvailableError = Static<typeof DomainAvailableErrorSchema>

export const DomainAvailableBulkMixedSchema = Type.Object(
  {
    domains: Type.Array(DomainAvailableResponseSchema, {
      description: 'Domain available response array',
    }),
    errors: Type.Optional(
      Type.Array(DomainAvailableErrorSchema, {
        description: 'Errors encountered while performing a domain available check',
      }),
    ),
  },
  { ref: 'DomainAvailableBulkMixed' },
)

export type DomainAvailableBulkMixed = Static<typeof DomainAvailableBulkMixedSchema>

export const DomainContactsSchema = Type.Object(
  {
    contactAdmin: Type.Optional(ContactSchema),
    contactBilling: Type.Optional(ContactSchema),
    contactRegistrant: ContactSchema,
    contactTech: Type.Optional(ContactSchema),
  },
  { ref: 'DomainContacts' },
)

export type DomainContacts = Static<typeof DomainContactsSchema>

export const DomainContactsV2Schema = Type.Object(
  {
    admin: Type.Optional(ContactDomainSchema),
    billing: Type.Optional(ContactDomainSchema),
    registrant: Type.Optional(ContactDomainSchema),
    tech: Type.Optional(ContactDomainSchema),
  },
  { ref: 'DomainContactsV2', additionalProperties: false },
)

export type DomainContactsV2 = Static<typeof DomainContactsV2Schema>

export const VerificationDomainNameSchema = Type.Object(
  {
    status: Type.Union(
      [
        Type.Literal('APPROVED'),
        Type.Literal('PENDING'),
        Type.Literal('REJECTED'),
        Type.Literal('UNABLE_TO_RETRIEVE_STATUS'),
      ],
      { description: 'Status of the domain name verification' },
    ),
  },
  { ref: 'VerificationDomainName' },
)

export type VerificationDomainName = Static<typeof VerificationDomainNameSchema>

export const VerificationRealNameSchema = Type.Object(
  {
    status: Type.Union(
      [
        Type.Literal('APPROVED'),
        Type.Literal('PENDING'),
        Type.Literal('REJECTED_DOCUMENT_OUTDATED'),
        Type.Literal('REJECTED_EXPIRED_BUSINESS_LICENSE'),
        Type.Literal('REJECTED_EXPIRED_ORGANIZATION_CODE'),
        Type.Literal('REJECTED_ILLEGIBLE_DOCUMENT_NAME'),
        Type.Literal('REJECTED_ILLEGIBLE_IDENTIFICATION'),
        Type.Literal('REJECTED_INCOMPLETE_IDENTIFICATION'),
        Type.Literal('REJECTED_INCOMPLETE_REGISTRATION_LETTER'),
        Type.Literal('REJECTED_INCONSISTENT_IDENTITY_CARD'),
        Type.Literal('REJECTED_INCONSISTENT_ORGANIZATION_CODE'),
        Type.Literal('REJECTED_INCONSISTENT_REGISTRANT_NAME'),
        Type.Literal('REJECTED_INVALID_BUSINESS_LICENSE_OR_ORGANIZATION_CODE'),
        Type.Literal('REJECTED_INVALID_DOCUMENT'),
        Type.Literal('REJECTED_MISMATCH_BUSINESS_ID'),
        Type.Literal('REJECTED_MISMATCH_BUSINESS_NAME'),
        Type.Literal('REJECTED_MISMATCH_DOCUMENT_ID'),
        Type.Literal('REJECTED_MISMATCH_DOCUMENT_NAME'),
        Type.Literal('REJECTED_MISMATCH_DOCUMENT_TYPE'),
        Type.Literal('REJECTED_MISMATCH_REGISTRANT_INFO'),
        Type.Literal('REJECTED_MISMATCH_REGISTRANT_LOCALITY'),
        Type.Literal('REJECTED_MISMATCH_REGISTRANT_NAME'),
        Type.Literal('REJECTED_UNABLE_TO_OPEN'),
        Type.Literal('REJECTED_UNABLE_TO_VERIFY'),
        Type.Literal('REJECTED_UNKNOWN_ERROR'),
        Type.Literal('UNABLE_TO_RETRIEVE_STATUS'),
      ],
      {
        description:
          "Status of the real name verification<br/><ul> <li><strong style='margin-left: 12px;'>APPROVED</strong> - All is well</li> <li><strong style='margin-left: 12px;'>PENDING</strong> - Real name verification is working its way through the workflow</li> <li><strong style='margin-left: 12px;'>REJECTED_DOCUMENT_OUTDATED</strong> - Local government verification shows there is a newer version of your document.  Upload the latest version of the document and retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_BUSINESS_LICENSE</strong> - Business license is expired</li> <li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_ORGANIZATION_CODE</strong> - Organization code certificate number has expired</li> <li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_DOCUMENT_NAME</strong> - There isn’t a clear name on your uploaded document, please upload a different document to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_IDENTIFICATION</strong> - Registrant identification is not clear.  Upload a better image to retry</li> <li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_IDENTIFICATION</strong> - Registrant identification is incomplete</li> <li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_REGISTRATION_LETTER</strong> - Registration letter is incomplete</li> <li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_IDENTITY_CARD</strong> - Provided identity card is inconsistent with the identity card on record</li> <li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_ORGANIZATION_CODE</strong> - Provided organization information is inconsistent with the results obtained using the submitted organization code</li> <li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_REGISTRANT_NAME</strong> - Name on the registrant identification does not match the name in the system</li> <li><strong style='margin-left: 12px;'>REJECTED_INVALID_BUSINESS_LICENSE_OR_ORGANIZATION_CODE</strong> - Your document contains an invalid business license or organization code certificate number</li> <li><strong style='margin-left: 12px;'>REJECTED_INVALID_DOCUMENT</strong> - Document is invalid.  Please upload another document to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_ID</strong> - Business id does not match the business id in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_NAME</strong> - Business name does not match the business name in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_ID</strong> - Document id does not match the id in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_NAME</strong> - Document name does not match the name in the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_TYPE</strong> - Document type does not match the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_INFO</strong> - The information provided for the registrant does not match the document</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_LOCALITY</strong> - Registrant region is overseas, but a local identity document was provided</li> <li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_NAME</strong> - Registrant name has been changed, so the request must be resubmitted</li> <li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_OPEN</strong> - Registrant identification could not be opened.  Please upload the document again to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_VERIFY</strong> - Unable to initiate verification.  Please upload the document again to retry real name verification</li> <li><strong style='margin-left: 12px;'>REJECTED_UNKNOWN_ERROR</strong> - Document was rejected due to an unknown error. For more information, contact customer support</li> <li><strong style='margin-left: 12px;'>UNABLE_TO_RETRIEVE_STATUS</strong> - Unable to retrieve status for the real name verification process.  Retry, if this status persists, contact customer support</li> </ul>",
      },
    ),
  },
  { ref: 'VerificationRealName' },
)

export type VerificationRealName = Static<typeof VerificationRealNameSchema>

export const VerificationsDomainSchema = Type.Object(
  {
    domainName: Type.Optional(VerificationDomainNameSchema),
    realName: Type.Optional(VerificationRealNameSchema),
  },
  { ref: 'VerificationsDomain' },
)

export type VerificationsDomain = Static<typeof VerificationsDomainSchema>

export const DomainDetailSchema = Type.Object(
  {
    authCode: Type.String({ description: 'Authorization code for transferring the Domain' }),
    contactAdmin: ContactSchema,
    contactBilling: ContactSchema,
    contactRegistrant: ContactSchema,
    contactTech: ContactSchema,
    createdAt: Type.String({
      format: 'date-time',
      description: 'Date and time when this domain was created',
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this domain was deleted',
      }),
    ),
    domain: Type.String({ description: 'Name of the domain' }),
    domainId: Type.Number({ description: 'Unique identifier for this Domain' }),
    expirationProtected: Type.Boolean({
      description: 'Whether or not the domain is protected from expiration',
    }),
    expires: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this domain will expire',
      }),
    ),
    exposeWhois: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the domain contact details should be shown in the WHOIS',
      }),
    ),
    holdRegistrar: Type.Boolean({
      description: 'Whether or not the domain is on-hold by the registrar',
    }),
    locked: Type.Boolean({
      description: 'Whether or not the domain is locked to prevent transfers',
    }),
    nameServers: Type.Array(Type.String(), {
      description: 'Fully-qualified domain names for DNS servers',
    }),
    privacy: Type.Boolean({ description: 'Whether or not the domain has privacy protection' }),
    registrarCreatedAt: Type.Optional(
      Type.String({ description: 'Date and time when this domain was created by the registrar' }),
    ),
    renewAuto: Type.Boolean({
      description: 'Whether or not the domain is configured to automatically renew',
    }),
    renewDeadline: Type.String({
      format: 'date-time',
      description: 'Date the domain must renew on',
    }),
    status: Type.String({
      description:
        "Processing status of the domain<br/><ul>\n<li><strong style='margin-left: 12px;'>ACTIVE</strong> - All is well</li>\n<li><strong style='margin-left: 12px;'>AWAITING*</strong> - System is waiting for the end-user to complete an action</li>\n<li><strong style='margin-left: 12px;'>CANCELLED*</strong> - Domain has been cancelled, and may or may not be reclaimable</li>\n<li><strong style='margin-left: 12px;'>CONFISCATED</strong> - Domain has been confiscated, usually for abuse, chargeback, or fraud</li>\n<li><strong style='margin-left: 12px;'>DISABLED*</strong> - Domain has been disabled</li>\n<li><strong style='margin-left: 12px;'>EXCLUDED*</strong> - Domain has been excluded from Firehose registration</li>\n<li><strong style='margin-left: 12px;'>EXPIRED*</strong> - Domain has expired</li>\n<li><strong style='margin-left: 12px;'>FAILED*</strong> - Domain has failed a required action, and the system is no longer retrying</li>\n<li><strong style='margin-left: 12px;'>HELD*</strong> - Domain has been placed on hold, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>LOCKED*</strong> - Domain has been locked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PARKED*</strong> - Domain has been parked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PENDING*</strong> - Domain is working its way through an automated workflow</li>\n<li><strong style='margin-left: 12px;'>RESERVED*</strong> - Domain is reserved, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>REVERTED</strong> - Domain has been reverted, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>SUSPENDED*</strong> - Domain has been suspended, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>TRANSFERRED*</strong> - Domain has been transferred out</li>\n<li><strong style='margin-left: 12px;'>UNKNOWN</strong> - Domain is in an unknown state</li>\n<li><strong style='margin-left: 12px;'>UNLOCKED*</strong> - Domain has been unlocked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UNPARKED*</strong> - Domain has been unparked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UPDATED*</strong> - Domain ownership has been transferred to another account</li>\n</ul>",
    }),
    subaccountId: Type.Optional(
      Type.String({ description: 'Reseller subaccount shopperid who can manage the domain' }),
    ),
    transferAwayEligibleAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this domain is eligible to transfer',
      }),
    ),
    transferProtected: Type.Boolean({
      description: 'Whether or not the domain is protected from transfer',
    }),
    verifications: Type.Optional(VerificationsDomainSchema),
  },
  { ref: 'DomainDetail' },
)

export type DomainDetail = Static<typeof DomainDetailSchema>

export const DomainDnssecSchema = Type.Object(
  {
    algorithm: Type.Union(
      [
        Type.Literal('RSAMD5'),
        Type.Literal('DH'),
        Type.Literal('DSA'),
        Type.Literal('RSASHA1'),
        Type.Literal('DSA_NSEC3_SHA1'),
        Type.Literal('RSASHA1_NSEC3_SHA1'),
        Type.Literal('RSASHA256'),
        Type.Literal('RSASHA512'),
        Type.Literal('ECC_GOST'),
        Type.Literal('ECDSAP256SHA256'),
        Type.Literal('ECDSAP384SHA384'),
        Type.Literal('ED25519'),
        Type.Literal('ED448'),
        Type.Literal('PRIVATEDNS'),
        Type.Literal('PRIVATEOID'),
      ],
      {
        description:
          "This identifies the cryptographic algorithm used to generate the signature<br/><ul><li><strong style='margin-left: 12px;'>RSAMD5</strong> - [01] DRSA/MD5 </li><li><strong style='margin-left: 12px;'>DSA</strong> - [03] DSA/SHA1</li><li><strong style='margin-left: 12px;'>RSASHA1</strong> - [05] RSA/SHA-1</li><li><strong style='margin-left: 12px;'>DSA_NSEC3_SHA1</strong> - [06] DSA-NSEC3-SHA1</li><li><strong style='margin-left: 12px;'>RSASHA1_NSEC3_SHA1</strong> - [07] RSASHA1-NSEC3-SHA1</li><li><strong style='margin-left: 12px;'>RSASHA256</strong> - [08] RSA/SHA-256</li><li><strong style='margin-left: 12px;'>RSASHA512</strong> - [10] RSA/SHA-512</li><li><strong style='margin-left: 12px;'>ECC_GOST</strong> - [12] GOST R 34.10-2001</li><li><strong style='margin-left: 12px;'>ECDSAP256SHA256</strong> - [13] ECDSA Curve P-256 with SHA-256</li><li><strong style='margin-left: 12px;'>ECDSAP384SHA384</strong> - [14] ECDSA Curve P-384 with SHA-384</li><li><strong style='margin-left: 12px;'>ED25519</strong> - [15] Ed25519</li><li><strong style='margin-left: 12px;'>ED448</strong> - [16] Ed448</li></ul>",
      },
    ),
    digest: Type.Optional(Type.String({ description: 'The digest is an alpha-numeric value' })),
    digestType: Type.Optional(
      Type.Union(
        [
          Type.Literal('SHA1'),
          Type.Literal('SHA256'),
          Type.Literal('GOST'),
          Type.Literal('SHA384'),
        ],
        {
          description:
            "This identifies the algorithm used to construct the digest<br/><ul><li><strong style='margin-left: 12px;'>SHA1</strong> - [01] SHA-1</li><li><strong style='margin-left: 12px;'>SHA256</strong> - [02] SHA-256</li><li><strong style='margin-left: 12px;'>GOST</strong> - [03] GOST R 34.11-94</li><li><strong style='margin-left: 12px;'>SHA384</strong> - [04] SHA-384</li></ul>",
        },
      ),
    ),
    flags: Type.Optional(
      Type.Union([Type.Literal('ZSK'), Type.Literal('KSK')], {
        description:
          "This identifies the key type; either a Zone-Signing Key or a Key-Signing Key<br/><ul><li><strong style='margin-left: 12px;'>ZSK</strong> - [256] Zone-Signing Key</li><li><strong style='margin-left: 12px;'>KSK</strong> - [257] Key-Signing Key</li></ul>",
      }),
    ),
    keyTag: Type.Optional(
      Type.Integer({
        maximum: 65536,
        description:
          'This is an integer value less than 65536 used to identify the DNSSEC record for the domain name.',
      }),
    ),
    maxSignatureLife: Type.Optional(
      Type.Integer({
        description:
          'This specifies the validity period for the signature. The value is expressed in seconds. You can use any integer value larger than zero',
      }),
    ),
    publicKey: Type.Optional(
      Type.String({
        description:
          'Registries use this value to encrypt DS records. Decryption requires a matching public key',
      }),
    ),
  },
  { ref: 'DomainDnssec' },
)

export type DomainDnssec = Static<typeof DomainDnssecSchema>

export const RenewalDetailsSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({
        pattern: '^[A-Z][A-Z][A-Z]$',
        description: 'Currency in which the `price` is listed',
        default: 'USD',
      }),
    ),
    price: Type.Integer({ description: 'Price for the domain renewal excluding taxes or fees' }),
    renewable: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the domain is eligble for renewal based on status',
      }),
    ),
  },
  { ref: 'RenewalDetails' },
)

export type RenewalDetails = Static<typeof RenewalDetailsSchema>

export const VerificationsDomainV2Schema = Type.Object(
  {
    domainName: Type.Optional(
      Type.Union(
        [
          Type.Literal('APPROVED'),
          Type.Literal('PENDING'),
          Type.Literal('REJECTED'),
          Type.Literal('UNABLE_TO_RETRIEVE_STATUS'),
        ],
        {
          description:
            'Status of the verification of the domain name against a prohibited list maintained by the government',
        },
      ),
    ),
    icann: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPLETED'),
          Type.Literal('PENDING'),
          Type.Literal('UNABLE_TO_RETRIEVE_STATUS'),
        ],
        {
          description:
            "Status of the Icann verification of domain registrant contact by completing email and/or phone verification<br/><ul><li><strong style='margin-left: 12px;'>COMPLETED</strong> - Icann verification has been completed.</li><li><strong style='margin-left: 12px;'>PENDING</strong> - Icann verification has not been completed.</li></ul>",
        },
      ),
    ),
    realName: Type.Optional(
      Type.Union(
        [
          Type.Literal('APPROVED'),
          Type.Literal('PENDING'),
          Type.Literal('REJECTED_DOCUMENT_OUTDATED'),
          Type.Literal('REJECTED_EXPIRED_BUSINESS_LICENSE'),
          Type.Literal('REJECTED_EXPIRED_ORGANIZATION_CODE'),
          Type.Literal('REJECTED_ILLEGIBLE_DOCUMENT_NAME'),
          Type.Literal('REJECTED_ILLEGIBLE_IDENTIFICATION'),
          Type.Literal('REJECTED_INCOMPLETE_IDENTIFICATION'),
          Type.Literal('REJECTED_INCOMPLETE_REGISTRATION_LETTER'),
          Type.Literal('REJECTED_INCONSISTENT_IDENTITY_CARD'),
          Type.Literal('REJECTED_INCONSISTENT_ORGANIZATION_CODE'),
          Type.Literal('REJECTED_INCONSISTENT_REGISTRANT_NAME'),
          Type.Literal('REJECTED_INVALID_BUSINESS_LICENSE_OR_ORGANIZATION_CODE'),
          Type.Literal('REJECTED_INVALID_DOCUMENT'),
          Type.Literal('REJECTED_MISMATCH_BUSINESS_ID'),
          Type.Literal('REJECTED_MISMATCH_BUSINESS_NAME'),
          Type.Literal('REJECTED_MISMATCH_DOCUMENT_ID'),
          Type.Literal('REJECTED_MISMATCH_DOCUMENT_NAME'),
          Type.Literal('REJECTED_MISMATCH_DOCUMENT_TYPE'),
          Type.Literal('REJECTED_MISMATCH_REGISTRANT_INFO'),
          Type.Literal('REJECTED_MISMATCH_REGISTRANT_LOCALITY'),
          Type.Literal('REJECTED_MISMATCH_REGISTRANT_NAME'),
          Type.Literal('REJECTED_UNABLE_TO_OPEN'),
          Type.Literal('REJECTED_UNABLE_TO_VERIFY'),
          Type.Literal('REJECTED_UNKNOWN_ERROR'),
          Type.Literal('UNABLE_TO_RETRIEVE_STATUS'),
        ],
        {
          description:
            "Status of the real name verification of an identity by comparing registration data against government issued documents<br/><ul><li><strong style='margin-left: 12px;'>APPROVED</strong> - All is well</li><li><strong style='margin-left: 12px;'>PENDING</strong> - Real name verification is working its way through the workflow</li><li><strong style='margin-left: 12px;'>REJECTED_DOCUMENT_OUTDATED</strong> - Local government verification shows there is a newer version of your document.  Upload the latest version of the document and retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_BUSINESS_LICENSE</strong> - Business license is expired</li><li><strong style='margin-left: 12px;'>REJECTED_EXPIRED_ORGANIZATION_CODE</strong> - Organization code certificate number has expired</li><li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_DOCUMENT_NAME</strong> - There isn’t a clear name on your uploaded document, please upload a different document to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_ILLEGIBLE_IDENTIFICATION</strong> - Registrant identification is not clear.  Upload a better image to retry</li><li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_IDENTIFICATION</strong> - Registrant identification is incomplete</li><li><strong style='margin-left: 12px;'>REJECTED_INCOMPLETE_REGISTRATION_LETTER</strong> - Registration letter is incomplete</li><li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_IDENTITY_CARD</strong> - Provided identity card is inconsistent with the identity card on record</li><li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_ORGANIZATION_CODE</strong> - Provided organization information is inconsistent with the results obtained using the submitted organization code</li><li><strong style='margin-left: 12px;'>REJECTED_INCONSISTENT_REGISTRANT_NAME</strong> - Name on the registrant identification does not match the name in the system</li><li><strong style='margin-left: 12px;'>REJECTED_INVALID_BUSINESS_LICENSE_OR_ORGANIZATION_CODE</strong> - Your document contains an invalid business license or organization code certificate number</li><li><strong style='margin-left: 12px;'>REJECTED_INVALID_DOCUMENT</strong> - Document is invalid.  Please upload another document to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_ID</strong> - Business id does not match the business id in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_BUSINESS_NAME</strong> - Business name does not match the business name in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_ID</strong> - Document id does not match the id in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_NAME</strong> - Document name does not match the name in the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_DOCUMENT_TYPE</strong> - Document type does not match the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_INFO</strong> - The information provided for the registrant does not match the document</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_LOCALITY</strong> - Registrant region is overseas, but a local identity document was provided</li><li><strong style='margin-left: 12px;'>REJECTED_MISMATCH_REGISTRANT_NAME</strong> - Registrant name has been changed, so the request must be resubmitted</li><li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_OPEN</strong> - Registrant identification could not be opened.  Please upload the document again to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_UNABLE_TO_VERIFY</strong> - Unable to initiate verification.  Please upload the document again to retry real name verification</li><li><strong style='margin-left: 12px;'>REJECTED_UNKNOWN_ERROR</strong> - Document was rejected due to an unknown error. For more information, contact customer support</li><li><strong style='margin-left: 12px;'>UNABLE_TO_RETRIEVE_STATUS</strong> - Unable to retrieve status for the real name verification process.  Retry, if this status persists, contact customer support</li></ul>",
        },
      ),
    ),
  },
  { ref: 'VerificationsDomainV2', additionalProperties: false },
)

export type VerificationsDomainV2 = Static<typeof VerificationsDomainV2Schema>

export const DomainDetailV2Schema = Type.Object(
  {
    actions: Type.Optional(
      Type.Array(ActionSchema, {
        description: 'List of current actions in progress for this domain',
      }),
    ),
    authCode: Type.String({ description: 'Authorization code for transferring the Domain' }),
    contacts: DomainContactsV2Schema,
    createdAt: Type.String({ description: 'Date and time when this domain was created' }),
    deletedAt: Type.Optional(
      Type.String({ description: 'Date and time when this domain was deleted' }),
    ),
    dnssecRecords: Type.Optional(
      Type.Array(DomainDnssecSchema, {
        description: 'List of active DNSSEC records for this domain',
      }),
    ),
    domain: Type.String({ description: 'Name of the domain' }),
    domainId: Type.String({ description: 'Unique identifier for this Domain' }),
    expirationProtected: Type.Boolean({
      description: 'Whether or not the domain is protected from expiration',
    }),
    expiresAt: Type.Optional(
      Type.String({ description: 'Date and time when this domain will expire' }),
    ),
    holdRegistrar: Type.Boolean({
      description: 'Whether or not the domain is on-hold by the registrar',
    }),
    hostnames: Type.Optional(
      Type.Array(Type.String(), { description: 'Hostnames owned by the domain' }),
    ),
    locked: Type.Boolean({
      description: 'Whether or not the domain is locked to prevent transfers',
    }),
    modifiedAt: Type.Optional(
      Type.String({ description: 'Date and time when this domain was last modified' }),
    ),
    nameServers: Type.Array(Type.String(), {
      description: 'Fully-qualified domain names for DNS servers',
    }),
    privacy: Type.Boolean({ description: 'Whether or not the domain has privacy protection' }),
    registrarCreatedAt: Type.Optional(
      Type.String({ description: 'Date and time when this domain was created by the registrar' }),
    ),
    registryStatusCodes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('ADD_PERIOD'),
          Type.Literal('AUTO_RENEW_PERIOD'),
          Type.Literal('CLIENT_DELETE_PROHIBITED'),
          Type.Literal('CLIENT_HOLD'),
          Type.Literal('CLIENT_RENEW_PROHIBITED'),
          Type.Literal('CLIENT_TRANSFER_PROHIBITED'),
          Type.Literal('CLIENT_UPDATE_PROHIBITED'),
          Type.Literal('INACTIVE'),
          Type.Literal('OK'),
          Type.Literal('PENDING_CREATE'),
          Type.Literal('PENDING_DELETE'),
          Type.Literal('PENDING_RENEW'),
          Type.Literal('PENDING_RESTORE'),
          Type.Literal('PENDING_TRANSFER'),
          Type.Literal('PENDING_UPDATE'),
          Type.Literal('REDEMPTION_PERIOD'),
          Type.Literal('RENEW_PERIOD'),
          Type.Literal('SERVER_DELETE_PROHIBITED'),
          Type.Literal('SERVER_HOLD'),
          Type.Literal('SERVER_RENEW_PROHIBITED'),
          Type.Literal('SERVER_TRANSFER_PROHIBITED'),
          Type.Literal('SERVER_UPDATE_PROHIBITED'),
          Type.Literal('TRANSFER_PERIOD'),
        ]),
        {
          description:
            "The current registry status codes of the domain<br/><ul><li><strong style='margin-left: 12px;'>ADD_PERIOD</strong> - This grace period is provided after the initial registration of a domain name.</li><li><strong style='margin-left: 12px;'>AUTO_RENEW_PERIOD</strong> - This grace period is provided after a domain name registration period expires and is extended (renewed) automatically by the registry.</li><li><strong style='margin-left: 12px;'>CLIENT_DELETE_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to delete the domain.</li><li><strong style='margin-left: 12px;'>CLIENT_HOLD</strong> - This status code tells your domain's registry to not activate your domain in the DNS and as a consequence, it will not resolve.</li><li><strong style='margin-left: 12px;'>CLIENT_RENEW_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to renew your domain.</li><li><strong style='margin-left: 12px;'>CLIENT_TRANSFER_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to transfer the domain from your current registrar to another.</li><li><strong style='margin-left: 12px;'>CLIENT_UPDATE_PROHIBITED</strong> - This status code tells your domain's registry to reject requests to update the domain.</li><li><strong style='margin-left: 12px;'>INACTIVE</strong> - This status code indicates that delegation information (name servers) has not been associated with your domain.</li><li><strong style='margin-left: 12px;'>OK</strong> - This is the standard status for a domain, meaning it has no pending operations or prohibitions.</li><li><strong style='margin-left: 12px;'>PENDING_CREATE</strong> - This status code indicates that a request to create your domain has been received and is being processed.</li><li><strong style='margin-left: 12px;'>PENDING_DELETE</strong> - This status code indicates that the domain is either in a redemption period if combined with either REDEMPTION_PERIOD or PENDING_RESTORE, if not combined with these, then indicates that the redemption period for the domain has ended and domain will be be purged and dropped from the registry database.</li><li><strong style='margin-left: 12px;'>PENDING_RENEW</strong> - This status code indicates that a request to renew your domain has been received and is being processed.</li><li><strong style='margin-left: 12px;'>PENDING_RESTORE</strong> - This status code indicates that your registrar has asked the registry to restore your domain that was in REDEMPTION_PERIOD status</li><li><strong style='margin-left: 12px;'>PENDING_TRANSFER</strong> - This status code indicates that a request to transfer your domain to a new registrar has been received and is being processed.</li><li><strong style='margin-left: 12px;'>PENDING_UPDATE</strong> - This status code indicates that a request to update your domain has been received and is being processed.</li><li><strong style='margin-left: 12px;'>REDEMPTION_PERIOD</strong> - This status code indicates that your registrar has asked the registry to delete your domain.</li><li><strong style='margin-left: 12px;'>RENEW_PERIOD</strong> - This grace period is provided after a domain name registration period is explicitly extended (renewed) by the registrar.</li><li><strong style='margin-left: 12px;'>SERVER_DELETE_PROHIBITED</strong> - This status code prevents your domain from being deleted. </li><li><strong style='margin-left: 12px;'>SERVER_HOLD</strong> - This status code is set by your domain's Registry Operator. Your domain is not activated in the DNS.</li><li><strong style='margin-left: 12px;'>SERVER_RENEW_PROHIBITED</strong> - This status code indicates your domain's Registry Operator will not allow your registrar to renew your domain.</li><li><strong style='margin-left: 12px;'>SERVER_TRANSFER_PROHIBITED</strong> - This status code prevents your domain from being transferred from your current registrar to another. </li><li><strong style='margin-left: 12px;'>SERVER_UPDATE_PROHIBITED</strong> - This status code locks your domain preventing it from being updated.</li><li><strong style='margin-left: 12px;'>TRANSFER_PERIOD</strong> - This grace period is provided after the successful transfer of a domain name from one registrar to another. </li></ul>",
        },
      ),
    ),
    renewAuto: Type.Boolean({
      description: 'Whether or not the domain is configured to automatically renew',
    }),
    renewDeadline: Type.String({ description: 'Date the domain must renew on' }),
    renewal: Type.Optional(RenewalDetailsSchema),
    status: Type.Union(
      [
        Type.Literal('ACTIVE'),
        Type.Literal('CANCELLED'),
        Type.Literal('DELETED_REDEEMABLE'),
        Type.Literal('EXPIRED'),
        Type.Literal('FAILED'),
        Type.Literal('LOCKED_REGISTRAR'),
        Type.Literal('PARKED'),
        Type.Literal('HELD_REGISTRAR'),
        Type.Literal('OWNERSHIP_CHANGED'),
        Type.Literal('PENDING_TRANSFER'),
        Type.Literal('PENDING_REGISTRATION'),
        Type.Literal('REPOSSESSED'),
        Type.Literal('SUSPENDED'),
        Type.Literal('TRANSFERRED'),
      ],
      {
        description:
          "The current status of the domain<br/><ul><li><strong style='margin-left: 12px;'>ACTIVE</strong> - Domain has been registered and is active.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - Domain has been cancelled by the user or system, and is not be reclaimable.</li><li><strong style='margin-left: 12px;'>DELETED_REDEEMABLE</strong> - Domain is deleted but is redeemable.</li><li><strong style='margin-left: 12px;'>EXPIRED</strong> - Domain has expired.</li><li><strong style='margin-left: 12px;'>FAILED</strong> - Domain registration or transfer error.</li><li><strong style='margin-left: 12px;'>LOCKED_REGISTRAR</strong> - Domain is locked at the registrar - this is usually the result of a spam, abuse, etc.</li><li><strong style='margin-left: 12px;'>PARKED</strong> - Domain has been parked.</li><li><strong style='margin-left: 12px;'>HELD_REGISTRAR</strong> - Domain is held at the registrar and cannot be transferred or modified - this is usually the result of a dispute.</li><li><strong style='margin-left: 12px;'>OWNERSHIP_CHANGED</strong> - Domain has been moved to another account.</li><li><strong style='margin-left: 12px;'>PENDING_TRANSFER</strong> - Domain transfer has been requested and is pending the transfer process.</li><li><strong style='margin-left: 12px;'>PENDING_REGISTRATION</strong> - Domain is pending setup at the registry.</li><li><strong style='margin-left: 12px;'>REPOSSESSED</strong> - Domain has been confiscated - this is usually the result of a chargeback, fraud, abuse, etc.).</li><li><strong style='margin-left: 12px;'>SUSPENDED</strong> - Domain is in violation and has been suspended.</li><li><strong style='margin-left: 12px;'>TRANSFERRED</strong> - Domain has been transferred to another registrar.</li></ul>",
      },
    ),
    subaccountId: Type.Optional(
      Type.String({ description: 'Reseller subaccount shopperid who can manage the domain' }),
    ),
    transferAwayEligibleAt: Type.Optional(
      Type.String({ description: 'Date and time when this domain is eligible to transfer' }),
    ),
    transferProtected: Type.Boolean({
      description: 'Whether or not the domain is protected from transfer',
    }),
    verifications: Type.Optional(VerificationsDomainV2Schema),
  },
  { ref: 'DomainDetailV2', additionalProperties: false },
)

export type DomainDetailV2 = Static<typeof DomainDetailV2Schema>

export const DomainForwardingMaskSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A short description of your website to display in search engine results.',
      }),
    ),
    keywords: Type.Optional(
      Type.String({
        description:
          'A list of comma-separated keywords that describes the content and purpose of your website.',
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'Displays at the top of the browser window and in search results.',
      }),
    ),
  },
  { ref: 'DomainForwardingMask' },
)

export type DomainForwardingMask = Static<typeof DomainForwardingMaskSchema>

export const DomainForwardingSchema = Type.Object(
  {
    fqdn: Type.String({
      description:
        'The fqdn (domain or sub domain) to forward (ex somedomain.com or sub.somedomain.com)',
    }),
    mask: Type.Optional(DomainForwardingMaskSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('MASKED'),
          Type.Literal('REDIRECT_PERMANENT'),
          Type.Literal('REDIRECT_TEMPORARY'),
        ],
        {
          description:
            "The type of fowarding to implement<br/><ul><li><strong style='margin-left: 12px;'>MASKED</strong> - Prevents the forwarded domain or subdomain URL from displaying in the browser's address bar.</li><li><strong style='margin-left: 12px;'>REDIRECT_PERMANENT*</strong> - Redirects to the url you specified in the forwardTo field using a `301 Moved Permanently` HTTP response. The HTTP 301 response code tells user-agents (including search engines) that the location has permanently moved.</li><li><strong style='margin-left: 12px;'>REDIRECT_TEMPORARY</strong> - Redirects to the url you specified in the forwardTo field using a `302 Found` HTTP response. The HTTP 302 response code tells user-agents (including search engines) that the location has temporarily moved.</li></ul>",
          default: 'REDIRECT_PERMANENT',
        },
      ),
    ),
    url: Type.String({
      description:
        'Forwards http(s) traffic to this destination url (ex. http://www.somedomain.com/)',
    }),
  },
  { ref: 'DomainForwarding' },
)

export type DomainForwarding = Static<typeof DomainForwardingSchema>

export const DomainForwardingCreateSchema = Type.Object(
  {
    mask: Type.Optional(DomainForwardingMaskSchema),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('MASKED'),
          Type.Literal('REDIRECT_PERMANENT'),
          Type.Literal('REDIRECT_TEMPORARY'),
        ],
        {
          description:
            "The type of fowarding to implement<br/><ul><li><strong style='margin-left: 12px;'>MASKED</strong> - Prevents the forwarded domain or subdomain URL from displaying in the browser's address bar.</li><li><strong style='margin-left: 12px;'>REDIRECT_PERMANENT*</strong> - Redirects to the url you specified in the forwardTo field using a `301 Moved Permanently` HTTP response. The HTTP 301 response code tells user-agents (including search engines) that the location has permanently moved.</li><li><strong style='margin-left: 12px;'>REDIRECT_TEMPORARY</strong> - Redirects to the url you specified in the forwardTo field using a `302 Found` HTTP response. The HTTP 302 response code tells user-agents (including search engines) that the location has temporarily moved.</li></ul>",
          default: 'REDIRECT_PERMANENT',
        },
      ),
    ),
    url: Type.String({
      description:
        'Forwards http(s) traffic to this destination url (ex. http://www.somedomain.com/)',
    }),
  },
  { ref: 'DomainForwardingCreate' },
)

export type DomainForwardingCreate = Static<typeof DomainForwardingCreateSchema>

export const DomainNotificationSchema = Type.Object(
  {
    addedAt: Type.Optional(
      Type.String({ description: 'The date the notification was added', default: '' }),
    ),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'The notification data for the given type as specifed by GET /v2/customers/{customerId}/domains/notifications/schema',
        },
      ),
    ),
    notificationId: Type.Optional(
      Type.String({
        description:
          'The notification ID to be used in POST /v2/customers/{customerId}/domains/notifications to acknowledge the notification',
        default: '',
      }),
    ),
    requestId: Type.Optional(
      Type.String({
        description:
          'A client provided identifier (via X-Request-Id header) indicating the request this notification is for',
      }),
    ),
    resource: Type.Optional(
      Type.String({ description: 'The resource the notification pertains to.', default: '' }),
    ),
    resourceType: Type.Union(
      [Type.Literal('CONTACT'), Type.Literal('DOMAIN'), Type.Literal('HOST')],
      { description: 'The type of resource the notification relates to' },
    ),
    status: Type.Union(
      [
        Type.Literal('AWAITING'),
        Type.Literal('CANCELLED'),
        Type.Literal('FAILED'),
        Type.Literal('PENDING'),
        Type.Literal('SUCCESS'),
      ],
      { description: 'The resulting status of the action.' },
    ),
    type: Type.Union(
      [
        Type.Literal('AUTH_CODE_PURCHASE'),
        Type.Literal('AUTH_CODE_REGENERATE'),
        Type.Literal('AUTO_RENEWAL'),
        Type.Literal('BACKORDER'),
        Type.Literal('BACKORDER_PURCHASE'),
        Type.Literal('BACKORDER_DELETE'),
        Type.Literal('BACKORDER_UPDATE'),
        Type.Literal('CONTACT_CREATE'),
        Type.Literal('CONTACT_DELETE'),
        Type.Literal('CONTACT_UPDATE'),
        Type.Literal('DNS_VERIFICATION'),
        Type.Literal('DNSSEC_CREATE'),
        Type.Literal('DNSSEC_DELETE'),
        Type.Literal('DOMAIN_DELETE'),
        Type.Literal('DOMAIN_UPDATE'),
        Type.Literal('DOMAIN_UPDATE_CONTACTS'),
        Type.Literal('DOMAIN_UPDATE_NAME_SERVERS'),
        Type.Literal('EXPIRY'),
        Type.Literal('HOST_CREATE'),
        Type.Literal('HOST_DELETE'),
        Type.Literal('ICANN_VERIFICATION'),
        Type.Literal('MIGRATE'),
        Type.Literal('MIGRATE_IN'),
        Type.Literal('PREMIUM'),
        Type.Literal('PRIVACY_PURCHASE'),
        Type.Literal('PRIVACY_DELETE'),
        Type.Literal('REDEEM'),
        Type.Literal('REGISTER'),
        Type.Literal('RENEW'),
        Type.Literal('RENEW_UNDO'),
        Type.Literal('TRADE'),
        Type.Literal('TRADE_CANCEL'),
        Type.Literal('TRADE_PURCHASE'),
        Type.Literal('TRADE_PURCHASE_AUTH_TEXT_MESSAGE'),
        Type.Literal('TRADE_RESEND_AUTH_EMAIL'),
        Type.Literal('TRANSFER'),
        Type.Literal('TRANSFER_IN'),
        Type.Literal('TRANSFER_IN_CANCEL'),
        Type.Literal('TRANSFER_OUT'),
        Type.Literal('TRANSFER_OUT_ACCEPT'),
        Type.Literal('TRANSFER_OUT_REJECT'),
        Type.Literal('TRANSFER_OUT_REQUESTED'),
        Type.Literal('TRANSIT'),
      ],
      { description: 'The type of action the notification relates to' },
    ),
  },
  { ref: 'DomainNotification' },
)

export type DomainNotification = Static<typeof DomainNotificationSchema>

export const DomainNotificationTypeSchema = Type.Object(
  {
    type: Type.Union(
      [
        Type.Literal('AUTH_CODE_PURCHASE'),
        Type.Literal('AUTH_CODE_REGENERATE'),
        Type.Literal('AUTO_RENEWAL'),
        Type.Literal('BACKORDER'),
        Type.Literal('BACKORDER_PURCHASE'),
        Type.Literal('BACKORDER_DELETE'),
        Type.Literal('BACKORDER_UPDATE'),
        Type.Literal('CONTACT_CREATE'),
        Type.Literal('CONTACT_DELETE'),
        Type.Literal('CONTACT_UPDATE'),
        Type.Literal('DNS_VERIFICATION'),
        Type.Literal('DNSSEC_CREATE'),
        Type.Literal('DNSSEC_DELETE'),
        Type.Literal('DOMAIN_DELETE'),
        Type.Literal('DOMAIN_UPDATE'),
        Type.Literal('DOMAIN_UPDATE_CONTACTS'),
        Type.Literal('DOMAIN_UPDATE_NAME_SERVERS'),
        Type.Literal('EXPIRY'),
        Type.Literal('HOST_CREATE'),
        Type.Literal('HOST_DELETE'),
        Type.Literal('ICANN_VERIFICATION'),
        Type.Literal('MIGRATE'),
        Type.Literal('MIGRATE_IN'),
        Type.Literal('PREMIUM'),
        Type.Literal('PRIVACY_PURCHASE'),
        Type.Literal('PRIVACY_DELETE'),
        Type.Literal('REDEEM'),
        Type.Literal('REGISTER'),
        Type.Literal('RENEW'),
        Type.Literal('RENEW_UNDO'),
        Type.Literal('TRADE'),
        Type.Literal('TRADE_CANCEL'),
        Type.Literal('TRADE_PURCHASE'),
        Type.Literal('TRADE_PURCHASE_AUTH_TEXT_MESSAGE'),
        Type.Literal('TRADE_RESEND_AUTH_EMAIL'),
        Type.Literal('TRANSFER'),
        Type.Literal('TRANSFER_IN'),
        Type.Literal('TRANSFER_IN_CANCEL'),
        Type.Literal('TRANSFER_OUT'),
        Type.Literal('TRANSFER_OUT_ACCEPT'),
        Type.Literal('TRANSFER_OUT_REJECT'),
        Type.Literal('TRANSFER_OUT_REQUESTED'),
        Type.Literal('TRANSIT'),
      ],
      { description: 'The notification type' },
    ),
  },
  { ref: 'DomainNotificationType' },
)

export type DomainNotificationType = Static<typeof DomainNotificationTypeSchema>

export const DomainPurchaseSchema = Type.Object(
  {
    consent: ConsentSchema,
    contactAdmin: Type.Optional(ContactSchema),
    contactBilling: Type.Optional(ContactSchema),
    contactRegistrant: Type.Optional(ContactSchema),
    contactTech: Type.Optional(ContactSchema),
    domain: Type.String({
      description:
        'For internationalized domain names with non-ascii characters, the domain name is converted to punycode before format and pattern validation rules are checked',
    }),
    nameServers: Type.Optional(Type.Array(Type.String())),
    period: Type.Optional(Type.Integer({ minimum: 1, maximum: 10, default: 1 })),
    privacy: Type.Optional(Type.Boolean({ default: false })),
    renewAuto: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'DomainPurchase' },
)

export type DomainPurchase = Static<typeof DomainPurchaseSchema>

export const DomainPurchaseResponseSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.String({ description: 'Currency in which the `total` is listed', default: 'USD' }),
    ),
    itemCount: Type.Integer({ description: 'Number items included in the order' }),
    orderId: Type.Integer({
      description: 'Unique identifier of the order processed to purchase the domain',
    }),
    total: Type.Integer({ description: 'Total cost of the domain and any selected add-ons' }),
  },
  { ref: 'DomainPurchaseResponse' },
)

export type DomainPurchaseResponse = Static<typeof DomainPurchaseResponseSchema>

export const DomainRedeemV2Schema = Type.Object(
  { consent: ConsentRedemptionSchema },
  { ref: 'DomainRedeemV2', additionalProperties: false },
)

export type DomainRedeemV2 = Static<typeof DomainRedeemV2Schema>

export const DomainRenewSchema = Type.Object(
  {
    period: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description:
          'Number of years to extend the Domain. Must not exceed maximum for TLD. When omitted, defaults to `period` specified during original purchase',
      }),
    ),
  },
  { ref: 'DomainRenew' },
)

export type DomainRenew = Static<typeof DomainRenewSchema>

export const DomainSuggestionSchema = Type.Object(
  { domain: Type.String({ description: 'Suggested domain name' }) },
  { ref: 'DomainSuggestion' },
)

export type DomainSuggestion = Static<typeof DomainSuggestionSchema>

export const DomainSummarySchema = Type.Object(
  {
    authCode: Type.Optional(
      Type.String({ description: 'Authorization code for transferring the Domain' }),
    ),
    contactAdmin: Type.Optional(ContactSchema),
    contactBilling: Type.Optional(ContactSchema),
    contactRegistrant: ContactSchema,
    contactTech: Type.Optional(ContactSchema),
    createdAt: Type.String({
      format: 'date-time',
      description: 'Date and time when this domain was created',
    }),
    deletedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this domain was deleted',
      }),
    ),
    domain: Type.String({ description: 'Name of the domain' }),
    domainId: Type.Number({ description: 'Unique identifier for this Domain' }),
    expirationProtected: Type.Boolean({
      description: 'Whether or not the domain is protected from expiration',
    }),
    expires: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this domain will expire',
      }),
    ),
    exposeWhois: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the domain contact details should be shown in the WHOIS',
      }),
    ),
    holdRegistrar: Type.Boolean({
      description: 'Whether or not the domain is on-hold by the registrar',
    }),
    locked: Type.Boolean({
      description: 'Whether or not the domain is locked to prevent transfers',
    }),
    nameServers: Type.Optional(
      Type.Array(Type.String(), { description: 'Fully-qualified domain names for DNS servers' }),
    ),
    privacy: Type.Boolean({ description: 'Whether or not the domain has privacy protection' }),
    registrarCreatedAt: Type.Optional(
      Type.String({ description: 'Date and time when this domain was created by the registrar' }),
    ),
    renewAuto: Type.Boolean({
      description: 'Whether or not the domain is configured to automatically renew',
    }),
    renewDeadline: Type.String({
      format: 'date-time',
      description: 'Date the domain must renew on',
    }),
    renewable: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the domain is eligble for renewal based on status',
      }),
    ),
    status: Type.String({
      description:
        "Processing status of the domain<br/><ul>\n<li><strong style='margin-left: 12px;'>ACTIVE</strong> - All is well</li>\n<li><strong style='margin-left: 12px;'>AWAITING*</strong> - System is waiting for the end-user to complete an action</li>\n<li><strong style='margin-left: 12px;'>CANCELLED*</strong> - Domain has been cancelled, and may or may not be reclaimable</li>\n<li><strong style='margin-left: 12px;'>CONFISCATED</strong> - Domain has been confiscated, usually for abuse, chargeback, or fraud</li>\n<li><strong style='margin-left: 12px;'>DISABLED*</strong> - Domain has been disabled</li>\n<li><strong style='margin-left: 12px;'>EXCLUDED*</strong> - Domain has been excluded from Firehose registration</li>\n<li><strong style='margin-left: 12px;'>EXPIRED*</strong> - Domain has expired</li>\n<li><strong style='margin-left: 12px;'>FAILED*</strong> - Domain has failed a required action, and the system is no longer retrying</li>\n<li><strong style='margin-left: 12px;'>HELD*</strong> - Domain has been placed on hold, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>LOCKED*</strong> - Domain has been locked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PARKED*</strong> - Domain has been parked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>PENDING*</strong> - Domain is working its way through an automated workflow</li>\n<li><strong style='margin-left: 12px;'>RESERVED*</strong> - Domain is reserved, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>REVERTED</strong> - Domain has been reverted, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>SUSPENDED*</strong> - Domain has been suspended, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>TRANSFERRED*</strong> - Domain has been transferred out</li>\n<li><strong style='margin-left: 12px;'>UNKNOWN</strong> - Domain is in an unknown state</li>\n<li><strong style='margin-left: 12px;'>UNLOCKED*</strong> - Domain has been unlocked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UNPARKED*</strong> - Domain has been unparked, and likely requires intervention from Support</li>\n<li><strong style='margin-left: 12px;'>UPDATED*</strong> - Domain ownership has been transferred to another account</li>\n</ul>",
    }),
    transferAwayEligibleAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Date and time when this domain is eligible to transfer',
      }),
    ),
    transferProtected: Type.Boolean({
      description: 'Whether or not the domain is protected from transfer',
    }),
  },
  { ref: 'DomainSummary' },
)

export type DomainSummary = Static<typeof DomainSummarySchema>

export const DomainTransferInSchema = Type.Object(
  {
    authCode: Type.String({
      description: 'Authorization code from registrar for transferring a domain',
    }),
    consent: ConsentSchema,
    contactAdmin: Type.Optional(ContactSchema),
    contactBilling: Type.Optional(ContactSchema),
    contactRegistrant: Type.Optional(ContactSchema),
    contactTech: Type.Optional(ContactSchema),
    period: Type.Optional(
      Type.Integer({
        minimum: 1,
        maximum: 10,
        description:
          'Can be more than 1 but no more than 10 years total including current registration length',
        default: 1,
      }),
    ),
    privacy: Type.Optional(
      Type.Boolean({ description: 'Whether or not privacy has been requested', default: false }),
    ),
    renewAuto: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the domain should be configured to automatically renew',
        default: true,
      }),
    ),
  },
  { ref: 'DomainTransferIn' },
)

export type DomainTransferIn = Static<typeof DomainTransferInSchema>

export const DomainUpdateSchema = Type.Object(
  {
    consent: Type.Optional(ConsentDomainUpdateSchema),
    exposeWhois: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the domain contact details should be shown in the WHOIS',
      }),
    ),
    locked: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the domain should be locked to prevent transfers',
      }),
    ),
    nameServers: Type.Optional(
      Type.Array(Type.Any(), {
        description: 'Fully-qualified domain names for Name Servers to associate with the domain',
      }),
    ),
    renewAuto: Type.Optional(
      Type.Boolean({
        description: 'Whether or not the domain should be configured to automatically renew',
      }),
    ),
    subaccountId: Type.Optional(
      Type.String({ description: 'Reseller subaccount shopperid who can manage the domain' }),
    ),
  },
  { ref: 'DomainUpdate' },
)

export type DomainUpdate = Static<typeof DomainUpdateSchema>

export const DomainsContactsBulkSchema = Type.Object(
  {
    contactAdmin: Type.Optional(ContactSchema),
    contactBilling: Type.Optional(ContactSchema),
    contactPresence: Type.Optional(ContactSchema),
    contactRegistrant: Type.Optional(ContactSchema),
    contactTech: Type.Optional(ContactSchema),
    domains: Type.Array(Type.String(), {
      description:
        'An array of domain names to be validated against. Alternatively, you can specify the extracted tlds. However, full domain names are required if the tld is `uk`',
    }),
    entityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('ABORIGINAL'),
          Type.Literal('ASSOCIATION'),
          Type.Literal('CITIZEN'),
          Type.Literal('CORPORATION'),
          Type.Literal('EDUCATIONAL'),
          Type.Literal('GOVERNMENT'),
          Type.Literal('HOSPITAL'),
          Type.Literal('INDIAN_BAND'),
          Type.Literal('LEGAL_REPRESENTATIVE'),
          Type.Literal('LIBRARY_ARCHIVE_MUSEUM'),
          Type.Literal('MARK_REGISTERED'),
          Type.Literal('MARK_TRADE'),
          Type.Literal('PARTNERSHIP'),
          Type.Literal('POLITICAL_PARTY'),
          Type.Literal('RESIDENT_PERMANENT'),
          Type.Literal('TRUST'),
          Type.Literal('UNION'),
        ],
        { description: 'Canadian Presence Requirement (CA)' },
      ),
    ),
  },
  { ref: 'DomainsContactsBulk' },
)

export type DomainsContactsBulk = Static<typeof DomainsContactsBulkSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorFieldDomainContactsValidateSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    domains: Type.Array(Type.String(), {
      description:
        'An array of domain names the error is for. If tlds are specified in the request, `domains` will contain tlds. For example, if `domains` in request is ["test1.com", "test2.uk", "net"], and the field is invalid for com and net, then one of the `fields` in response will have ["test1.com", "net"] as `domains`',
    }),
    message: Type.Optional(
      Type.String({
        description:
          'Human-readable, English description of the problem with the contents of the field',
      }),
    ),
    path: Type.String({
      description:
        '1) JSONPath referring to the field within the data containing an error<br/>or<br/>2) JSONPath referring to an object containing an error',
    }),
    pathRelated: Type.Optional(
      Type.String({
        description:
          'JSONPath referring to the field on the object referenced by `path` containing an error',
      }),
    ),
  },
  { ref: 'ErrorFieldDomainContactsValidate' },
)

export type ErrorFieldDomainContactsValidate = Static<typeof ErrorFieldDomainContactsValidateSchema>

export const ErrorDomainContactsValidateSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldDomainContactsValidateSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
    stack: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Stack trace indicating where the error occurred.<br/>NOTE: This attribute <strong>MAY</strong> be included for Development and Test environments. However, it <strong>MUST NOT</strong> be exposed from OTE nor Production systems',
      }),
    ),
  },
  { ref: 'ErrorDomainContactsValidate' },
)

export type ErrorDomainContactsValidate = Static<typeof ErrorDomainContactsValidateSchema>

export const ErrorLimitSchema = Type.Object(
  {
    code: Type.String({
      description:
        'Short identifier for the error, suitable for indicating the specific error within client code',
    }),
    fields: Type.Optional(
      Type.Array(ErrorFieldSchema, {
        description: 'List of the specific fields, and the errors found with their contents',
      }),
    ),
    message: Type.Optional(
      Type.String({ description: 'Human-readable, English description of the error' }),
    ),
    retryAfterSec: Type.Integer({
      description: 'Number of seconds to wait before attempting a similar request',
    }),
  },
  { ref: 'ErrorLimit' },
)

export type ErrorLimit = Static<typeof ErrorLimitSchema>

export const JsonDataTypeSchema = Type.Object(
  {
    format: Type.Optional(Type.String()),
    pattern: Type.Optional(Type.String()),
    type: Type.String(),
    $ref: Type.Unknown(),
  },
  { ref: 'JsonDataType' },
)

export type JsonDataType = Static<typeof JsonDataTypeSchema>

export const JsonPropertySchema = Type.Object(
  {
    defaultValue: Type.Optional(Type.String()),
    format: Type.Optional(Type.String()),
    items: Type.Optional(Type.Object({})),
    maxItems: Type.Optional(Type.Integer()),
    maximum: Type.Optional(Type.Integer()),
    minItems: Type.Optional(Type.Integer()),
    minimum: Type.Optional(Type.Integer()),
    pattern: Type.Optional(Type.String()),
    required: Type.Boolean(),
    type: Type.String(),
    $ref: Type.Unknown(),
  },
  { ref: 'JsonProperty' },
)

export type JsonProperty = Static<typeof JsonPropertySchema>

export const JsonSchemaSchema = Type.Cyclic(
  {
    JsonSchemaSchema: Type.Object({
      id: Type.String(),
      models: Type.Object({}),
      properties: Type.Object({}),
      required: Type.Array(Type.String()),
    }),
  },
  'JsonSchemaSchema',
  { ref: 'JsonSchema' },
)

export type JsonSchema = Static<typeof JsonSchemaSchema>

export const LegalAgreementSchema = Type.Object(
  {
    agreementKey: Type.String({ description: 'Unique identifier for the legal agreement' }),
    content: Type.String({
      description: 'Contents of the legal agreement, suitable for embedding',
    }),
    title: Type.String({ description: 'Title of the legal agreement' }),
    url: Type.Optional(
      Type.String({ description: 'URL to a page containing the legal agreement' }),
    ),
  },
  { ref: 'LegalAgreement' },
)

export type LegalAgreement = Static<typeof LegalAgreementSchema>

export const MaintenanceSchema = Type.Object(
  {
    createdAt: Type.String({
      description: 'Date and time (UTC) when this maintenance was created',
    }),
    endsAt: Type.String({ description: 'Date and time (UTC) when this maintenance will complete' }),
    environment: Type.Union([Type.Literal('OTE'), Type.Literal('PRODUCTION')], {
      description:
        "The environment on which the maintenance will be performed<br/><ul><li><strong style='margin-left: 12px;'>OTE</strong> - The Operational Testing Environment.</li><li><strong style='margin-left: 12px;'>PRODUCTION</strong> - The Live Production Environment.</li></ul>",
    }),
    maintenanceId: Type.String({ description: 'The identifier for the system maintenance' }),
    modifiedAt: Type.String({
      description: 'Date and time (UTC) when this maintenance was last modified',
    }),
    reason: Type.Union([Type.Literal('EMERGENCY'), Type.Literal('PLANNED')], {
      description:
        "The reason for the maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>EMERGENCY</strong> - Unexpected Emergency maintenance.</li><li><strong style='margin-left: 12px;'>PLANNED</strong> - Planned system maintenance.</li></ul>",
    }),
    startsAt: Type.String({ description: 'Date and time (UTC) when this maintenance will start' }),
    status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('CANCELLED')], {
      description:
        "The status of maintenance<br/><ul><li><strong style='margin-left: 12px;'>ACTIVE</strong> - The upcoming maintenance is active.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - The upcoming maintenance has been cancelled.</li></ul>",
    }),
    summary: Type.String({ description: 'A brief description of what is being performed' }),
    tlds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of tlds that are in maintenance.  Generally only applies when `type` is REGISTRY',
      }),
    ),
    type: Type.Union([Type.Literal('API'), Type.Literal('REGISTRY'), Type.Literal('UI')], {
      description:
        "The type of maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>API</strong> - Programmatic Api components.</li><li><strong style='margin-left: 12px;'>REGISTRY</strong> - The underlying Registry providing the tld(s).</li><li><strong style='margin-left: 12px;'>UI</strong> - User Interface components.</li></ul>",
    }),
  },
  { ref: 'Maintenance', additionalProperties: false },
)

export type Maintenance = Static<typeof MaintenanceSchema>

export const MaintenanceSystemSchema = Type.Object(
  {
    impact: Type.Array(
      Type.Union([
        Type.Literal('DELAYED'),
        Type.Literal('DOWN'),
        Type.Literal('NON_AUTHORITATIVE'),
        Type.Literal('PARTIAL'),
      ]),
      {
        description:
          "The impact of the maintenance to the system<br/><ul><li><strong style='margin-left: 12px;'>DELAYED</strong> - This response generally applies to systems where the request is queued up and processed once the system is back online.</li><li><strong style='margin-left: 12px;'>DOWN</strong> - The system will be entirely offline; errors are expected.</li><li><strong style='margin-left: 12px;'>NON_AUTHORITATIVE</strong> - This response generally applies to DOMAIN_CHECKS and DOMAIN_MANAGEMENT `system` values where a cached answer will be supplied.</li><li><strong style='margin-left: 12px;'>PARTIAL</strong> - The system will experience partial feature outages; some errors are expected.</li></ul>",
      },
    ),
    name: Type.Union(
      [
        Type.Literal('DOMAIN_CHECKS'),
        Type.Literal('DOMAIN_MANAGEMENT'),
        Type.Literal('DOMAIN_REGISTRATION'),
        Type.Literal('DOMAIN_REGISTRATION_DATA'),
        Type.Literal('DOMAIN_RESOLUTION'),
        Type.Literal('RESELLER_ADMIN_PORTAL'),
        Type.Literal('RESELLER_STOREFRONT'),
      ],
      {
        description:
          "The name of the system affected by the maintenance<br/><ul><li><strong style='margin-left: 12px;'>DOMAIN_CHECKS</strong> - Refers to domain availability checks.</li><li><strong style='margin-left: 12px;'>DOMAIN_MANAGEMENT</strong> - Refers to domain management options including various update options on the domain, contacts, records, etc.</li><li><strong style='margin-left: 12px;'>DOMAIN_REGISTRATION</strong> - Refers to domain registrations, renewals, transfers.</li><li><strong style='margin-left: 12px;'>DOMAIN_REGISTRATION_DATA</strong> - Refers to RDAP and WHOIS Service queries for domains.</li><li><strong style='margin-left: 12px;'>DOMAIN_RESOLUTION</strong> - Refers to DNS resolution for domains.</li><li><strong style='margin-left: 12px;'>RESELLER_ADMIN_PORTAL</strong> - Refers to Admin portals to manage the reseller account and settings.</li><li><strong style='margin-left: 12px;'>RESELLER_STOREFRONT</strong> - Refers to the Reseller Storefront features (Standard and Custom).</li></ul>",
      },
    ),
  },
  { ref: 'MaintenanceSystem', additionalProperties: false },
)

export type MaintenanceSystem = Static<typeof MaintenanceSystemSchema>

export const MaintenanceDetailSchema = Type.Object(
  {
    createdAt: Type.String({
      description: 'Date and time (UTC) when this maintenance was created',
    }),
    endsAt: Type.String({ description: 'Date and time (UTC) when this maintenance will complete' }),
    environment: Type.Union([Type.Literal('OTE'), Type.Literal('PRODUCTION')], {
      description:
        "The environment on which the maintenance will be performed<br/><ul><li><strong style='margin-left: 12px;'>OTE</strong> - The Operational Testing Environment.</li><li><strong style='margin-left: 12px;'>PRODUCTION</strong> - The Live Production Environment.</li></ul>",
    }),
    maintenanceId: Type.String({ description: 'The identifier for the system maintenance' }),
    modifiedAt: Type.String({
      description: 'Date and time (UTC) when this maintenance was last modified',
    }),
    reason: Type.Union([Type.Literal('EMERGENCY'), Type.Literal('PLANNED')], {
      description:
        "The reason for the maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>EMERGENCY</strong> - Unexpected Emergency maintenance.</li><li><strong style='margin-left: 12px;'>PLANNED</strong> - Planned system maintenance.</li></ul>",
    }),
    startsAt: Type.String({ description: 'Date and time (UTC) when this maintenance will start' }),
    status: Type.Union([Type.Literal('ACTIVE'), Type.Literal('CANCELLED')], {
      description:
        "The status of maintenance<br/><ul><li><strong style='margin-left: 12px;'>ACTIVE</strong> - The upcoming maintenance is active.</li><li><strong style='margin-left: 12px;'>CANCELLED</strong> - The upcoming maintenance has been cancelled.</li></ul>",
    }),
    summary: Type.String({ description: 'A brief description of what is being performed' }),
    systems: Type.Optional(
      Type.Array(MaintenanceSystemSchema, {
        description: 'List of systems that are impacted by the maintenance.',
      }),
    ),
    tlds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of tlds that are in maintenance.  Generally only applies when `type` is REGISTRY',
      }),
    ),
    type: Type.Union([Type.Literal('API'), Type.Literal('REGISTRY'), Type.Literal('UI')], {
      description:
        "The type of maintenance being performed<br/><ul><li><strong style='margin-left: 12px;'>API</strong> - Programmatic Api components.</li><li><strong style='margin-left: 12px;'>REGISTRY</strong> - The underlying Registry providing the tld(s).</li><li><strong style='margin-left: 12px;'>UI</strong> - User Interface components.</li></ul>",
    }),
  },
  { ref: 'MaintenanceDetail', additionalProperties: false },
)

export type MaintenanceDetail = Static<typeof MaintenanceDetailSchema>

export const PrivacyPurchaseSchema = Type.Object(
  { consent: ConsentSchema },
  { ref: 'PrivacyPurchase' },
)

export type PrivacyPurchase = Static<typeof PrivacyPurchaseSchema>

export const RealNameValidationSchema = Type.Object(
  {
    status: Type.Optional(
      Type.Union([
        Type.Literal('APPROVED'),
        Type.Literal('PENDING'),
        Type.Literal('PENDING_ASSOCIATION_WITH_DOMAIN'),
        Type.Literal('PENDING_SUBMISSION_TO_VERIFICATION_SERVICE'),
        Type.Literal('PENDING_VERIFICATION_SERVICE_REPLY'),
        Type.Literal('PENDING_SUBMISSION_TO_REGISTRY'),
        Type.Literal('PENDING_REGISTRY_REPLY'),
        Type.Literal('PENDING_DOMAIN_UPDATE'),
        Type.Literal('REJECTED'),
      ]),
    ),
  },
  { ref: 'RealNameValidation' },
)

export type RealNameValidation = Static<typeof RealNameValidationSchema>

export const TldSummarySchema = Type.Object(
  {
    name: Type.String({ description: 'Name of the top-level domain' }),
    type: Type.Optional(
      Type.Union([Type.Literal('COUNTRY_CODE'), Type.Literal('GENERIC')], {
        description: 'Type of the top-level domain',
        default: 'GENERIC',
      }),
    ),
  },
  { ref: 'TldSummary' },
)

export type TldSummary = Static<typeof TldSummarySchema>

export const DomainSchema = Type.Object({ id: Type.Optional(Type.Number()) }, { ref: 'domain' })

export type Domain = Static<typeof DomainSchema>

export const DomainPurchaseRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(DomainPurchaseSchema)) },
    'application/xml': { schema: resolver(toStandardSchemaV1(DomainPurchaseSchema)) },
    'text/xml': { schema: resolver(toStandardSchemaV1(DomainPurchaseSchema)) },
  },
  description:
    'An instance document expected to match the JSON schema returned by `./schema/{tld}`',
  required: true,
}
