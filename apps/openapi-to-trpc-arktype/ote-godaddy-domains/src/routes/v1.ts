import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ArrayOfDNSRecordSchema,
  ConsentDomainUpdateSchema,
  ConsentSchema,
  ContactSchema,
  DNSRecordCreateTypeNameSchema,
  DNSRecordCreateTypeSchema,
  DNSRecordSchema,
  DomainAvailableBulkSchema,
  DomainAvailableResponseSchema,
  DomainDetailSchema,
  DomainPurchaseResponseSchema,
  DomainPurchaseSchema,
  DomainSuggestionSchema,
  DomainSummarySchema,
  JsonSchemaSchema,
  LegalAgreementSchema,
  TldSummarySchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1Domains: t.procedure
    .input(
      type({
        'statuses?': type(
          type.enumerated(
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
          ),
        ).array(),
        'statusGroups?': type(
          "'INACTIVE' | 'PRE_REGISTRATION' | 'REDEMPTION' | 'RENEWABLE' | 'VERIFICATION_ICANN' | 'VISIBLE'",
        ).array(),
        'limit?': 'number.integer >= 1 & number.integer <= 1000',
        'marker?': 'string',
        'includes?': type("'authCode' | 'contacts' | 'nameServers'").array(),
        'modifiedDate?': 'string',
      }),
    )
    .output(type(DomainSummarySchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DomainsAgreements: t.procedure
    .input(type({ tlds: 'string[]', privacy: 'boolean', 'forTransfer?': 'boolean' }))
    .output(type(LegalAgreementSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DomainsAvailable: t.procedure
    .input(
      type({
        domain: 'string',
        'checkType?': "'FAST' | 'FULL' | 'fast' | 'full'",
        'forTransfer?': 'boolean',
      }),
    )
    .output(DomainAvailableResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainsAvailable: t.procedure
    .input(type({ 'checkType?': "'FAST' | 'FULL' | 'fast' | 'full'", body: 'string[]' }))
    .output(DomainAvailableBulkSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainsContactsValidate: t.procedure
    .input(
      type({
        'marketId?': 'string',
        'contactAdmin?': ContactSchema,
        'contactBilling?': ContactSchema,
        'contactPresence?': ContactSchema,
        'contactRegistrant?': ContactSchema,
        'contactTech?': ContactSchema,
        domains: type('string[]').describe(
          'An array of domain names to be validated against. Alternatively, you can specify the extracted tlds. However, full domain names are required if the tld is `uk`',
        ),
        'entityType?': type
          .enumerated(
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
          )
          .describe('Canadian Presence Requirement (CA)'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainsPurchase: t.procedure
    .input(DomainPurchaseSchema)
    .output(DomainPurchaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DomainsPurchaseSchemaTld: t.procedure
    .input(type({ tld: 'string' }))
    .output(JsonSchemaSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainsPurchaseValidate: t.procedure.input(DomainPurchaseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DomainsSuggest: t.procedure
    .input(
      type({
        'query?': 'string',
        'country?': type.enumerated(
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
        ),
        'city?': 'string',
        'sources?': type(
          "'CC_TLD' | 'EXTENSION' | 'KEYWORD_SPIN' | 'PREMIUM' | 'cctld' | 'extension' | 'keywordspin' | 'premium'",
        ).array(),
        'tlds?': 'string[]',
        'lengthMax?': 'number.integer',
        'lengthMin?': 'number.integer',
        'limit?': 'number.integer',
        'waitMs?': 'number.integer',
      }),
    )
    .output(type(DomainSuggestionSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DomainsTlds: t.procedure.output(type(TldSummarySchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV1DomainsDomain: t.procedure
    .input(type({ domain: 'string' }))
    .output(DomainDetailSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DomainsDomain: t.procedure.input(type({ domain: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchV1DomainsDomain: t.procedure
    .input(
      type({
        domain: 'string',
        'consent?': ConsentDomainUpdateSchema,
        'exposeWhois?': type('boolean').describe(
          'Whether or not the domain contact details should be shown in the WHOIS',
        ),
        'locked?': type('boolean').describe(
          'Whether or not the domain should be locked to prevent transfers',
        ),
        'nameServers?': type('unknown[]').describe(
          'Fully-qualified domain names for Name Servers to associate with the domain',
        ),
        'renewAuto?': type('boolean').describe(
          'Whether or not the domain should be configured to automatically renew',
        ),
        'subaccountId?': type('string').describe(
          'Reseller subaccount shopperid who can manage the domain',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DomainsDomainContacts: t.procedure
    .input(
      type({
        domain: 'string',
        'contactAdmin?': ContactSchema,
        'contactBilling?': ContactSchema,
        contactRegistrant: ContactSchema,
        'contactTech?': ContactSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DomainsDomainPrivacy: t.procedure.input(type({ domain: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV1DomainsDomainPrivacyPurchase: t.procedure
    .input(type({ domain: 'string', consent: ConsentSchema }))
    .output(DomainPurchaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DomainsDomainRecords: t.procedure
    .input(type({ domain: 'string', body: type(DNSRecordSchema).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1DomainsDomainRecords: t.procedure
    .input(type({ domain: 'string', body: ArrayOfDNSRecordSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DomainsDomainRecordsType: t.procedure
    .input(
      type({
        domain: 'string',
        type: "'A' | 'AAAA' | 'CNAME' | 'MX' | 'NS' | 'SOA' | 'SRV' | 'TXT'",
        body: type(DNSRecordCreateTypeSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1DomainsDomainRecordsTypeName: t.procedure
    .input(
      type({
        domain: 'string',
        type: "'A' | 'AAAA' | 'CNAME' | 'MX' | 'NS' | 'SOA' | 'SRV' | 'TXT'",
        name: 'string',
        'offset?': 'number.integer',
        'limit?': 'number.integer',
      }),
    )
    .output(type(DNSRecordSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1DomainsDomainRecordsTypeName: t.procedure
    .input(
      type({
        domain: 'string',
        type: "'A' | 'AAAA' | 'CNAME' | 'MX' | 'NS' | 'SOA' | 'SRV' | 'TXT'",
        name: 'string',
        body: type(DNSRecordCreateTypeNameSchema).array(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1DomainsDomainRecordsTypeName: t.procedure
    .input(
      type({
        domain: 'string',
        type: "'A' | 'AAAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT'",
        name: 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainsDomainRenew: t.procedure
    .input(
      type({
        domain: 'string',
        'period?': type('number.integer >= 1 & number.integer <= 10').describe(
          'Number of years to extend the Domain. Must not exceed maximum for TLD. When omitted, defaults to `period` specified during original purchase',
        ),
      }),
    )
    .output(DomainPurchaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainsDomainTransfer: t.procedure
    .input(
      type({
        domain: 'string',
        authCode: type('string').describe(
          'Authorization code from registrar for transferring a domain',
        ),
        consent: ConsentSchema,
        'contactAdmin?': ContactSchema,
        'contactBilling?': ContactSchema,
        'contactRegistrant?': ContactSchema,
        'contactTech?': ContactSchema,
        'period?': type('number.integer >= 1 & number.integer <= 10').describe(
          'Can be more than 1 but no more than 10 years total including current registration length',
        ),
        'privacy?': type('boolean').describe('Whether or not privacy has been requested'),
        'renewAuto?': type('boolean').describe(
          'Whether or not the domain should be configured to automatically renew',
        ),
      }),
    )
    .output(DomainPurchaseResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1DomainsDomainVerifyRegistrantEmail: t.procedure
    .input(type({ domain: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
