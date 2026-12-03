import { t } from 'elysia'

export const OperationIdSchema = t.String({ maxLength: 255 })

export const AcceptDomainTransferFromAnotherAwsAccountResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  {
    description:
      'The AcceptDomainTransferFromAnotherAwsAccount response includes the following element.',
  },
)

export const DomainNameSchema = t.String({ maxLength: 255 })

export const StringSchema = t.String()

export const AcceptDomainTransferFromAnotherAwsAccountRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    Password: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    title: 'AcceptDomainTransferFromAnotherAwsAccountRequest',
    description:
      'The AcceptDomainTransferFromAnotherAwsAccount request includes the following elements.',
  },
)

export const InvalidInputSchema = t.Unknown()

export const OperationLimitExceededSchema = t.Unknown()

export const DomainLimitExceededSchema = t.Unknown()

export const UnsupportedTLDSchema = t.Unknown()

export const AssociateDelegationSignerToDomainResponseSchema = t.Object({
  OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])),
})

export const NullableIntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const DnssecPublicKeySchema = t.String({ maxLength: 32768 })

export const DnssecSigningAttributesSchema = t.Object(
  {
    Algorithm: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Flags: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    PublicKey: t.Optional(t.Intersect([DnssecPublicKeySchema, t.Unknown()])),
  },
  {
    description:
      'Information about a delegation signer (DS) record that was created in the registry by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>. ',
  },
)

export const AssociateDelegationSignerToDomainRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    SigningAttributes: t.Intersect([DnssecSigningAttributesSchema, t.Unknown()]),
  },
  { title: 'AssociateDelegationSignerToDomainRequest' },
)

export const DuplicateRequestSchema = t.Unknown()

export const TLDRulesViolationSchema = t.Unknown()

export const DnssecLimitExceededSchema = t.Unknown()

export const CancelDomainTransferToAnotherAwsAccountResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  {
    description:
      'The <code>CancelDomainTransferToAnotherAwsAccount</code> response includes the following element.',
  },
)

export const CancelDomainTransferToAnotherAwsAccountRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  {
    title: 'CancelDomainTransferToAnotherAwsAccountRequest',
    description:
      'The CancelDomainTransferToAnotherAwsAccount request includes the following element.',
  },
)

export const DomainAvailabilitySchema = t.UnionEnum(
  [
    'AVAILABLE',
    'AVAILABLE_RESERVED',
    'AVAILABLE_PREORDER',
    'UNAVAILABLE',
    'UNAVAILABLE_PREMIUM',
    'UNAVAILABLE_RESTRICTED',
    'RESERVED',
    'DONT_KNOW',
  ],
  { default: undefined },
)

export const CheckDomainAvailabilityResponseSchema = t.Object(
  { Availability: t.Optional(t.Intersect([DomainAvailabilitySchema, t.Unknown()])) },
  { description: 'The CheckDomainAvailability response includes the following elements.' },
)

export const LangCodeSchema = t.String({ maxLength: 3 })

export const CheckDomainAvailabilityRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    IdnLangCode: t.Optional(t.Intersect([LangCodeSchema, t.Unknown()])),
  },
  {
    title: 'CheckDomainAvailabilityRequest',
    description: 'The CheckDomainAvailability request contains the following elements.',
  },
)

export const TransferableSchema = t.UnionEnum(
  [
    'TRANSFERABLE',
    'UNTRANSFERABLE',
    'DONT_KNOW',
    'DOMAIN_IN_OWN_ACCOUNT',
    'DOMAIN_IN_ANOTHER_ACCOUNT',
    'PREMIUM_DOMAIN',
  ],
  {
    description:
      "<p>Whether the domain name can be transferred to Route 53.</p> <note> <p>You can transfer only domains that have a value of <code>TRANSFERABLE</code> or <code>Transferable</code>.</p> </note> <p>Valid values:</p> <dl> <dt>TRANSFERABLE</dt> <dd> <p>The domain name can be transferred to Route 53.</p> </dd> <dt>UNTRANSFERRABLE</dt> <dd> <p>The domain name can't be transferred to Route 53.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>Reserved for future use.</p> </dd> <dt>DOMAIN_IN_OWN_ACCOUNT</dt> <dd> <p>The domain already exists in the current Amazon Web Services account.</p> </dd> <dt>DOMAIN_IN_ANOTHER_ACCOUNT</dt> <dd> <p> the domain exists in another Amazon Web Services account.</p> </dd> <dt>PREMIUM_DOMAIN</dt> <dd> <p>Premium domain transfer is not supported.</p> </dd> </dl>",
    default: undefined,
  },
)

export const DomainTransferabilitySchema = t.Object(
  { Transferable: t.Optional(TransferableSchema) },
  {
    description:
      'A complex type that contains information about whether the specified domain can be transferred to Route 53.',
  },
)

export const CheckDomainTransferabilityResponseSchema = t.Object(
  { Transferability: t.Optional(t.Intersect([DomainTransferabilitySchema, t.Unknown()])) },
  { description: 'The CheckDomainTransferability response includes the following elements.' },
)

export const DomainAuthCodeSchema = t.String({ maxLength: 1024 })

export const CheckDomainTransferabilityRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    AuthCode: t.Optional(t.Intersect([DomainAuthCodeSchema, t.Unknown()])),
  },
  {
    title: 'CheckDomainTransferabilityRequest',
    description: 'The CheckDomainTransferability request contains the following elements.',
  },
)

export const DeleteDomainResponseSchema = t.Object({
  OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])),
})

export const DeleteDomainRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  { title: 'DeleteDomainRequest' },
)

export const DeleteTagsForDomainResponseSchema = t.Object({})

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagKeyListSchema = t.Array(TagKeySchema)

export const DeleteTagsForDomainRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    TagsToDelete: t.Intersect([TagKeyListSchema, t.Unknown()]),
  },
  {
    title: 'DeleteTagsForDomainRequest',
    description: 'The DeleteTagsForDomainRequest includes the following elements.',
  },
)

export const DisableDomainAutoRenewResponseSchema = t.Object({})

export const DisableDomainAutoRenewRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  { title: 'DisableDomainAutoRenewRequest' },
)

export const DisableDomainTransferLockResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { description: 'The DisableDomainTransferLock response includes the following element.' },
)

export const DisableDomainTransferLockRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  {
    title: 'DisableDomainTransferLockRequest',
    description: 'The DisableDomainTransferLock request includes the following element.',
  },
)

export const DisassociateDelegationSignerFromDomainResponseSchema = t.Object({
  OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])),
})

export const DisassociateDelegationSignerFromDomainRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    Id: t.Intersect([StringSchema, t.Unknown()]),
  },
  { title: 'DisassociateDelegationSignerFromDomainRequest' },
)

export const EnableDomainAutoRenewResponseSchema = t.Object({})

export const EnableDomainAutoRenewRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  { title: 'EnableDomainAutoRenewRequest' },
)

export const EnableDomainTransferLockResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { description: 'The EnableDomainTransferLock response includes the following elements.' },
)

export const EnableDomainTransferLockRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  {
    title: 'EnableDomainTransferLockRequest',
    description: 'A request to set the transfer lock for the specified domain.',
  },
)

export const ReachabilityStatusSchema = t.UnionEnum(['PENDING', 'DONE', 'EXPIRED'], {
  default: undefined,
})

export const GetContactReachabilityStatusResponseSchema = t.Object({
  domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
  status: t.Optional(t.Intersect([ReachabilityStatusSchema, t.Unknown()])),
})

export const GetContactReachabilityStatusRequestSchema = t.Object(
  { domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])) },
  { title: 'GetContactReachabilityStatusRequest' },
)

export const HostNameSchema = t.String({ pattern: '[a-zA-Z0-9_\\-.]*', maxLength: 255 })

export const GlueIpSchema = t.String({ maxLength: 45 })

export const GlueIpListSchema = t.Array(GlueIpSchema)

export const NameserverSchema = t.Object(
  {
    Name: t.Intersect([HostNameSchema, t.Unknown()]),
    GlueIps: t.Optional(t.Intersect([GlueIpListSchema, t.Unknown()])),
  },
  { description: 'Name server includes the following elements.' },
)

export const NameserverListSchema = t.Array(NameserverSchema)

export const BooleanSchema = t.Boolean()

export const ContactNameSchema = t.String({ maxLength: 255 })

export const ContactTypeSchema = t.UnionEnum(
  ['PERSON', 'COMPANY', 'ASSOCIATION', 'PUBLIC_BODY', 'RESELLER'],
  { default: undefined },
)

export const AddressLineSchema = t.String({ maxLength: 255 })

export const CitySchema = t.String({ maxLength: 255 })

export const StateSchema = t.String({ maxLength: 255 })

export const CountryCodeSchema = t.UnionEnum(
  [
    'AC',
    'AD',
    'AE',
    'AF',
    'AG',
    'AI',
    'AL',
    'AM',
    'AN',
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
    'BL',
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
    'CU',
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
    'IR',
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
    'KP',
    'KR',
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
    'MF',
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
    'SD',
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
    'SS',
    'ST',
    'SV',
    'SX',
    'SY',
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
  { default: undefined },
)

export const ZipCodeSchema = t.String({ maxLength: 255 })

export const ContactNumberSchema = t.String({ maxLength: 30 })

export const EmailSchema = t.String({ maxLength: 254 })

export const ExtraParamNameSchema = t.UnionEnum(
  [
    'DUNS_NUMBER',
    'BRAND_NUMBER',
    'BIRTH_DEPARTMENT',
    'BIRTH_DATE_IN_YYYY_MM_DD',
    'BIRTH_COUNTRY',
    'BIRTH_CITY',
    'DOCUMENT_NUMBER',
    'AU_ID_NUMBER',
    'AU_ID_TYPE',
    'CA_LEGAL_TYPE',
    'CA_BUSINESS_ENTITY_TYPE',
    'CA_LEGAL_REPRESENTATIVE',
    'CA_LEGAL_REPRESENTATIVE_CAPACITY',
    'ES_IDENTIFICATION',
    'ES_IDENTIFICATION_TYPE',
    'ES_LEGAL_FORM',
    'FI_BUSINESS_NUMBER',
    'FI_ID_NUMBER',
    'FI_NATIONALITY',
    'FI_ORGANIZATION_TYPE',
    'IT_NATIONALITY',
    'IT_PIN',
    'IT_REGISTRANT_ENTITY_TYPE',
    'RU_PASSPORT_DATA',
    'SE_ID_NUMBER',
    'SG_ID_NUMBER',
    'VAT_NUMBER',
    'UK_CONTACT_TYPE',
    'UK_COMPANY_NUMBER',
    'EU_COUNTRY_OF_CITIZENSHIP',
    'AU_PRIORITY_TOKEN',
  ],
  { default: undefined },
)

export const ExtraParamValueSchema = t.String({ maxLength: 2048 })

export const ExtraParamSchema = t.Object(
  {
    Name: t.Intersect([ExtraParamNameSchema, t.Unknown()]),
    Value: t.Intersect([ExtraParamValueSchema, t.Unknown()]),
  },
  { description: 'ExtraParam includes the following elements.' },
)

export const ExtraParamListSchema = t.Array(ExtraParamSchema)

export const ContactDetailSchema = t.Object(
  {
    FirstName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    LastName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    ContactType: t.Optional(t.Intersect([ContactTypeSchema, t.Unknown()])),
    OrganizationName: t.Optional(t.Intersect([ContactNameSchema, t.Unknown()])),
    AddressLine1: t.Optional(t.Intersect([AddressLineSchema, t.Unknown()])),
    AddressLine2: t.Optional(t.Intersect([AddressLineSchema, t.Unknown()])),
    City: t.Optional(t.Intersect([CitySchema, t.Unknown()])),
    State: t.Optional(t.Intersect([StateSchema, t.Unknown()])),
    CountryCode: t.Optional(t.Intersect([CountryCodeSchema, t.Unknown()])),
    ZipCode: t.Optional(t.Intersect([ZipCodeSchema, t.Unknown()])),
    PhoneNumber: t.Optional(t.Intersect([ContactNumberSchema, t.Unknown()])),
    Email: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    Fax: t.Optional(t.Intersect([ContactNumberSchema, t.Unknown()])),
    ExtraParams: t.Optional(t.Intersect([ExtraParamListSchema, t.Unknown()])),
  },
  { description: 'ContactDetail includes the following elements.' },
)

export const RegistrarNameSchema = t.String()

export const RegistrarWhoIsServerSchema = t.String()

export const RegistrarUrlSchema = t.String()

export const RegistryDomainIdSchema = t.String()

export const TimestampSchema = t.Date()

export const ResellerSchema = t.String()

export const DNSSecSchema = t.String()

export const DomainStatusSchema = t.String()

export const DomainStatusListSchema = t.Array(DomainStatusSchema)

export const DnssecKeySchema = t.Object(
  {
    Algorithm: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Flags: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    PublicKey: t.Optional(t.Intersect([DnssecPublicKeySchema, t.Unknown()])),
    DigestType: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Digest: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyTag: t.Optional(t.Intersect([NullableIntegerSchema, t.Unknown()])),
    Id: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about the DNSSEC key.</p> <p>You get this from your DNS provider and then give it to Route 53 (by using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>) to pass it to the registry to establish the chain of trust.</p>',
  },
)

export const DnssecKeyListSchema = t.Array(DnssecKeySchema)

export const GetDomainDetailResponseSchema = t.Object(
  {
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    Nameservers: t.Optional(t.Intersect([NameserverListSchema, t.Unknown()])),
    AutoRenew: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AdminContact: t.Optional(t.Intersect([ContactDetailSchema, t.Unknown()])),
    RegistrantContact: t.Optional(t.Intersect([ContactDetailSchema, t.Unknown()])),
    TechContact: t.Optional(t.Intersect([ContactDetailSchema, t.Unknown()])),
    AdminPrivacy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RegistrantPrivacy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TechPrivacy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RegistrarName: t.Optional(t.Intersect([RegistrarNameSchema, t.Unknown()])),
    WhoIsServer: t.Optional(t.Intersect([RegistrarWhoIsServerSchema, t.Unknown()])),
    RegistrarUrl: t.Optional(t.Intersect([RegistrarUrlSchema, t.Unknown()])),
    AbuseContactEmail: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
    AbuseContactPhone: t.Optional(t.Intersect([ContactNumberSchema, t.Unknown()])),
    RegistryDomainId: t.Optional(t.Intersect([RegistryDomainIdSchema, t.Unknown()])),
    CreationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    UpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    ExpirationDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Reseller: t.Optional(t.Intersect([ResellerSchema, t.Unknown()])),
    DnsSec: t.Optional(t.Intersect([DNSSecSchema, t.Unknown()])),
    StatusList: t.Optional(t.Intersect([DomainStatusListSchema, t.Unknown()])),
    DnssecKeys: t.Optional(t.Intersect([DnssecKeyListSchema, t.Unknown()])),
  },
  { description: 'The GetDomainDetail response includes the following elements.' },
)

export const GetDomainDetailRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  {
    title: 'GetDomainDetailRequest',
    description: 'The GetDomainDetail request includes the following element.',
  },
)

export const DomainSuggestionSchema = t.Object(
  {
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    Availability: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Information about one suggested domain name.' },
)

export const DomainSuggestionsListSchema = t.Array(DomainSuggestionSchema)

export const GetDomainSuggestionsResponseSchema = t.Object({
  SuggestionsList: t.Optional(t.Intersect([DomainSuggestionsListSchema, t.Unknown()])),
})

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const GetDomainSuggestionsRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    SuggestionCount: t.Intersect([IntegerSchema, t.Unknown()]),
    OnlyAvailable: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { title: 'GetDomainSuggestionsRequest' },
)

export const OperationStatusSchema = t.UnionEnum(
  ['SUBMITTED', 'IN_PROGRESS', 'ERROR', 'SUCCESSFUL', 'FAILED'],
  { default: undefined },
)

export const ErrorMessageSchema = t.String()

export const OperationTypeSchema = t.UnionEnum(
  [
    'REGISTER_DOMAIN',
    'DELETE_DOMAIN',
    'TRANSFER_IN_DOMAIN',
    'UPDATE_DOMAIN_CONTACT',
    'UPDATE_NAMESERVER',
    'CHANGE_PRIVACY_PROTECTION',
    'DOMAIN_LOCK',
    'ENABLE_AUTORENEW',
    'DISABLE_AUTORENEW',
    'ADD_DNSSEC',
    'REMOVE_DNSSEC',
    'EXPIRE_DOMAIN',
    'TRANSFER_OUT_DOMAIN',
    'CHANGE_DOMAIN_OWNER',
    'RENEW_DOMAIN',
    'PUSH_DOMAIN',
    'INTERNAL_TRANSFER_OUT_DOMAIN',
    'INTERNAL_TRANSFER_IN_DOMAIN',
  ],
  { default: undefined },
)

export const StatusFlagSchema = t.UnionEnum(
  [
    'PENDING_ACCEPTANCE',
    'PENDING_CUSTOMER_ACTION',
    'PENDING_AUTHORIZATION',
    'PENDING_PAYMENT_VERIFICATION',
    'PENDING_SUPPORT_CASE',
  ],
  { default: undefined },
)

export const GetOperationDetailResponseSchema = t.Object(
  {
    OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OperationStatusSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([OperationTypeSchema, t.Unknown()])),
    SubmittedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    StatusFlag: t.Optional(t.Intersect([StatusFlagSchema, t.Unknown()])),
  },
  { description: 'The GetOperationDetail response includes the following elements.' },
)

export const GetOperationDetailRequestSchema = t.Object(
  { OperationId: t.Intersect([OperationIdSchema, t.Unknown()]) },
  {
    title: 'GetOperationDetailRequest',
    description:
      'The <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> request includes the following element.',
  },
)

export const DomainSummarySchema = t.Object(
  {
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    AutoRenew: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TransferLock: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Expiry: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Summary information about one domain.' },
)

export const DomainSummaryListSchema = t.Array(DomainSummarySchema)

export const PageMarkerSchema = t.String({ maxLength: 4096 })

export const ListDomainsResponseSchema = t.Object(
  {
    Domains: t.Optional(t.Intersect([DomainSummaryListSchema, t.Unknown()])),
    NextPageMarker: t.Optional(t.Intersect([PageMarkerSchema, t.Unknown()])),
  },
  { description: 'The ListDomains response includes the following elements.' },
)

export const ListDomainsAttributeNameSchema = t.UnionEnum(['DomainName', 'Expiry'], {
  default: undefined,
})

export const OperatorSchema = t.UnionEnum(['LE', 'GE', 'BEGINS_WITH'], { default: undefined })

export const ValueSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ValuesSchema = t.Array(ValueSchema, { minItems: 1, maxItems: 1 })

export const FilterConditionSchema = t.Object(
  {
    Name: t.Intersect([ListDomainsAttributeNameSchema, t.Unknown()]),
    Operator: t.Intersect([OperatorSchema, t.Unknown()]),
    Values: t.Intersect([ValuesSchema, t.Unknown()]),
  },
  {
    description:
      'Information for the filtering of a list of domains returned by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains__ListDomains.html">ListDomains</a>.',
  },
)

export const FilterConditionsSchema = t.Array(FilterConditionSchema)

export const SortOrderSchema = t.UnionEnum(['ASC', 'DESC'], { default: undefined })

export const SortConditionSchema = t.Object(
  {
    Name: t.Intersect([ListDomainsAttributeNameSchema, t.Unknown()]),
    SortOrder: t.Intersect([SortOrderSchema, t.Unknown()]),
  },
  { description: 'Information for sorting a list of domains.' },
)

export const PageMaxItemsSchema = t.Integer({ maximum: 100 })

export const ListDomainsRequestSchema = t.Object(
  {
    FilterConditions: t.Optional(t.Intersect([FilterConditionsSchema, t.Unknown()])),
    SortCondition: t.Optional(t.Intersect([SortConditionSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([PageMarkerSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([PageMaxItemsSchema, t.Unknown()])),
  },
  {
    title: 'ListDomainsRequest',
    description: 'The ListDomains request includes the following elements.',
  },
)

export const OperationSummarySchema = t.Object(
  {
    OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OperationStatusSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([OperationTypeSchema, t.Unknown()])),
    SubmittedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    Message: t.Optional(t.Intersect([ErrorMessageSchema, t.Unknown()])),
    StatusFlag: t.Optional(t.Intersect([StatusFlagSchema, t.Unknown()])),
    LastUpdatedDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'OperationSummary includes the following elements.' },
)

export const OperationSummaryListSchema = t.Array(OperationSummarySchema)

export const ListOperationsResponseSchema = t.Object(
  {
    Operations: t.Optional(t.Intersect([OperationSummaryListSchema, t.Unknown()])),
    NextPageMarker: t.Optional(t.Intersect([PageMarkerSchema, t.Unknown()])),
  },
  { description: 'The ListOperations response includes the following elements.' },
)

export const OperationStatusListSchema = t.Array(OperationStatusSchema, { maxItems: 5 })

export const OperationTypeListSchema = t.Array(OperationTypeSchema, { maxItems: 18 })

export const ListOperationsSortAttributeNameSchema = t.Literal('SubmittedDate')

export const ListOperationsRequestSchema = t.Object(
  {
    SubmittedSince: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([PageMarkerSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([PageMaxItemsSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([OperationStatusListSchema, t.Unknown()])),
    Type: t.Optional(t.Intersect([OperationTypeListSchema, t.Unknown()])),
    SortBy: t.Optional(t.Intersect([ListOperationsSortAttributeNameSchema, t.Unknown()])),
    SortOrder: t.Optional(t.Intersect([SortOrderSchema, t.Unknown()])),
  },
  {
    title: 'ListOperationsRequest',
    description: 'The ListOperations request includes the following elements.',
  },
)

export const DomainPriceNameSchema = t.String({ minLength: 1, maxLength: 255 })

export const PriceSchema = t.Number({ format: 'double' })

export const CurrencySchema = t.String({ minLength: 3, maxLength: 3 })

export const PriceWithCurrencySchema = t.Object(
  {
    Price: t.Intersect([PriceSchema, t.Unknown()]),
    Currency: t.Intersect([CurrencySchema, t.Unknown()]),
  },
  { description: 'Currency-specific price information.' },
)

export const DomainPriceSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([DomainPriceNameSchema, t.Unknown()])),
    RegistrationPrice: t.Optional(t.Intersect([PriceWithCurrencySchema, t.Unknown()])),
    TransferPrice: t.Optional(t.Intersect([PriceWithCurrencySchema, t.Unknown()])),
    RenewalPrice: t.Optional(t.Intersect([PriceWithCurrencySchema, t.Unknown()])),
    ChangeOwnershipPrice: t.Optional(t.Intersect([PriceWithCurrencySchema, t.Unknown()])),
    RestorationPrice: t.Optional(t.Intersect([PriceWithCurrencySchema, t.Unknown()])),
  },
  { description: 'Information about the domain price associated with a TLD.' },
)

export const DomainPriceListSchema = t.Array(DomainPriceSchema)

export const ListPricesResponseSchema = t.Object({
  Prices: t.Optional(t.Intersect([DomainPriceListSchema, t.Unknown()])),
  NextPageMarker: t.Optional(t.Intersect([PageMarkerSchema, t.Unknown()])),
})

export const TldNameSchema = t.String({ minLength: 2, maxLength: 255 })

export const ListPricesRequestSchema = t.Object(
  {
    Tld: t.Optional(t.Intersect([TldNameSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([PageMarkerSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([PageMaxItemsSchema, t.Unknown()])),
  },
  { title: 'ListPricesRequest' },
)

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Optional(t.Intersect([TagKeySchema, t.Unknown()])),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'Each tag includes the following elements.' },
)

export const TagListSchema = t.Array(TagSchema)

export const ListTagsForDomainResponseSchema = t.Object(
  { TagList: t.Optional(t.Intersect([TagListSchema, t.Unknown()])) },
  { description: 'The ListTagsForDomain response includes the following elements.' },
)

export const ListTagsForDomainRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  {
    title: 'ListTagsForDomainRequest',
    description: 'The ListTagsForDomainRequest includes the following elements.',
  },
)

export const LabelSchema = t.String({ minLength: 1, maxLength: 255 })

export const PushDomainRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    Target: t.Intersect([LabelSchema, t.Unknown()]),
  },
  { title: 'PushDomainRequest' },
)

export const RegisterDomainResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { description: 'The RegisterDomain response includes the following element.' },
)

export const DurationInYearsSchema = t.Integer({ minimum: 1, maximum: 10 })

export const RegisterDomainRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    IdnLangCode: t.Optional(t.Intersect([LangCodeSchema, t.Unknown()])),
    DurationInYears: t.Intersect([DurationInYearsSchema, t.Unknown()]),
    AutoRenew: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AdminContact: t.Intersect([ContactDetailSchema, t.Unknown()]),
    RegistrantContact: t.Intersect([ContactDetailSchema, t.Unknown()]),
    TechContact: t.Intersect([ContactDetailSchema, t.Unknown()]),
    PrivacyProtectAdminContact: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivacyProtectRegistrantContact: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivacyProtectTechContact: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'RegisterDomainRequest',
    description: 'The RegisterDomain request includes the following elements.',
  },
)

export const RejectDomainTransferFromAnotherAwsAccountResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  {
    description:
      'The RejectDomainTransferFromAnotherAwsAccount response includes the following element.',
  },
)

export const RejectDomainTransferFromAnotherAwsAccountRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  {
    title: 'RejectDomainTransferFromAnotherAwsAccountRequest',
    description:
      'The RejectDomainTransferFromAnotherAwsAccount request includes the following element.',
  },
)

export const RenewDomainResponseSchema = t.Object({
  OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])),
})

export const CurrentExpiryYearSchema = t.Integer({ maximum: 9007199254740991 })

export const RenewDomainRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    DurationInYears: t.Optional(t.Intersect([DurationInYearsSchema, t.Unknown()])),
    CurrentExpiryYear: t.Intersect([CurrentExpiryYearSchema, t.Unknown()]),
  },
  {
    title: 'RenewDomainRequest',
    description:
      'A <code>RenewDomain</code> request includes the number of years that you want to renew for and the current expiration year.',
  },
)

export const ResendContactReachabilityEmailResponseSchema = t.Object({
  domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
  emailAddress: t.Optional(t.Intersect([EmailSchema, t.Unknown()])),
  isAlreadyVerified: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
})

export const ResendContactReachabilityEmailRequestSchema = t.Object(
  { domainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])) },
  { title: 'ResendContactReachabilityEmailRequest' },
)

export const ResendOperationAuthorizationRequestSchema = t.Object(
  { OperationId: t.Intersect([OperationIdSchema, t.Unknown()]) },
  { title: 'ResendOperationAuthorizationRequest' },
)

export const RetrieveDomainAuthCodeResponseSchema = t.Object(
  { AuthCode: t.Optional(t.Intersect([DomainAuthCodeSchema, t.Unknown()])) },
  { description: 'The RetrieveDomainAuthCode response includes the following element.' },
)

export const RetrieveDomainAuthCodeRequestSchema = t.Object(
  { DomainName: t.Intersect([DomainNameSchema, t.Unknown()]) },
  {
    title: 'RetrieveDomainAuthCodeRequest',
    description:
      'A request for the authorization code for the specified domain. To transfer a domain to another registrar, you provide this value to the new registrar.',
  },
)

export const TransferDomainResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { description: 'The TransferDomain response includes the following element.' },
)

export const TransferDomainRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    IdnLangCode: t.Optional(t.Intersect([LangCodeSchema, t.Unknown()])),
    DurationInYears: t.Intersect([DurationInYearsSchema, t.Unknown()]),
    Nameservers: t.Optional(t.Intersect([NameserverListSchema, t.Unknown()])),
    AuthCode: t.Optional(t.Intersect([DomainAuthCodeSchema, t.Unknown()])),
    AutoRenew: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AdminContact: t.Intersect([ContactDetailSchema, t.Unknown()]),
    RegistrantContact: t.Intersect([ContactDetailSchema, t.Unknown()]),
    TechContact: t.Intersect([ContactDetailSchema, t.Unknown()]),
    PrivacyProtectAdminContact: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivacyProtectRegistrantContact: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    PrivacyProtectTechContact: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'TransferDomainRequest',
    description: 'The TransferDomain request includes the following elements.',
  },
)

export const TransferDomainToAnotherAwsAccountResponseSchema = t.Object(
  {
    OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])),
    Password: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'The <code>TransferDomainToAnotherAwsAccount</code> response includes the following elements.',
  },
)

export const AccountIdSchema = t.String({ pattern: '^(\\d{12})$', minLength: 12, maxLength: 12 })

export const TransferDomainToAnotherAwsAccountRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    AccountId: t.Intersect([AccountIdSchema, t.Unknown()]),
  },
  {
    title: 'TransferDomainToAnotherAwsAccountRequest',
    description: 'The TransferDomainToAnotherAwsAccount request includes the following elements.',
  },
)

export const UpdateDomainContactResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { description: 'The UpdateDomainContact response includes the following element.' },
)

export const ConsentSchema = t.Object(
  {
    MaxPrice: t.Intersect([PriceSchema, t.Unknown()]),
    Currency: t.Intersect([CurrencySchema, t.Unknown()]),
  },
  { description: " Customer's consent for the owner change request. " },
)

export const UpdateDomainContactRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    AdminContact: t.Optional(t.Intersect([ContactDetailSchema, t.Unknown()])),
    RegistrantContact: t.Optional(t.Intersect([ContactDetailSchema, t.Unknown()])),
    TechContact: t.Optional(t.Intersect([ContactDetailSchema, t.Unknown()])),
    Consent: t.Optional(t.Intersect([ConsentSchema, t.Unknown()])),
  },
  {
    title: 'UpdateDomainContactRequest',
    description: 'The UpdateDomainContact request includes the following elements.',
  },
)

export const UpdateDomainContactPrivacyResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { description: 'The UpdateDomainContactPrivacy response includes the following element.' },
)

export const UpdateDomainContactPrivacyRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    AdminPrivacy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    RegistrantPrivacy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    TechPrivacy: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  {
    title: 'UpdateDomainContactPrivacyRequest',
    description: 'The UpdateDomainContactPrivacy request includes the following elements.',
  },
)

export const UpdateDomainNameserversResponseSchema = t.Object(
  { OperationId: t.Optional(t.Intersect([OperationIdSchema, t.Unknown()])) },
  { description: 'The UpdateDomainNameservers response includes the following element.' },
)

export const FIAuthKeySchema = t.String({ minLength: 0, maxLength: 255 })

export const UpdateDomainNameserversRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    FIAuthKey: t.Optional(t.Intersect([FIAuthKeySchema, t.Unknown()])),
    Nameservers: t.Intersect([NameserverListSchema, t.Unknown()]),
  },
  {
    title: 'UpdateDomainNameserversRequest',
    description:
      '<p>Replaces the current set of name servers for the domain with the specified set of name servers. If you use Amazon Route 53 as your DNS service, specify the four name servers in the delegation set for the hosted zone for the domain.</p> <p>If successful, this operation returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email. </p>',
  },
)

export const UpdateTagsForDomainResponseSchema = t.Object({})

export const UpdateTagsForDomainRequestSchema = t.Object(
  {
    DomainName: t.Intersect([DomainNameSchema, t.Unknown()]),
    TagsToUpdate: t.Optional(t.Intersect([TagListSchema, t.Unknown()])),
  },
  {
    title: 'UpdateTagsForDomainRequest',
    description: 'The UpdateTagsForDomainRequest includes the following elements.',
  },
)

export const InvoiceIdSchema = t.String()

export const BillingRecordSchema = t.Object(
  {
    DomainName: t.Optional(t.Intersect([DomainNameSchema, t.Unknown()])),
    Operation: t.Optional(t.Intersect([OperationTypeSchema, t.Unknown()])),
    InvoiceId: t.Optional(t.Intersect([InvoiceIdSchema, t.Unknown()])),
    BillDate: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Price: t.Optional(t.Intersect([PriceSchema, t.Unknown()])),
  },
  { description: 'Information for one billing record.' },
)

export const BillingRecordsSchema = t.Array(BillingRecordSchema)

export const ViewBillingResponseSchema = t.Object(
  {
    NextPageMarker: t.Optional(t.Intersect([PageMarkerSchema, t.Unknown()])),
    BillingRecords: t.Optional(t.Intersect([BillingRecordsSchema, t.Unknown()])),
  },
  { description: 'The ViewBilling response includes the following elements.' },
)

export const ViewBillingRequestSchema = t.Object(
  {
    Start: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    End: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    Marker: t.Optional(t.Intersect([PageMarkerSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([PageMaxItemsSchema, t.Unknown()])),
  },
  {
    title: 'ViewBillingRequest',
    description: 'The ViewBilling request includes the following elements.',
  },
)
