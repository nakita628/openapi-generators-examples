import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const OperationIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type OperationId = typeof OperationIdSchema.infer

export const AcceptDomainTransferFromAnotherAwsAccountResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
    ),
  ),
}).describe(
  'The AcceptDomainTransferFromAnotherAwsAccount response includes the following element.',
)

export type AcceptDomainTransferFromAnotherAwsAccountResponse =
  typeof AcceptDomainTransferFromAnotherAwsAccountResponseSchema.infer

export const DomainNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type DomainName = typeof DomainNameSchema.infer

export const StringSchema = type('string')

export type String = typeof StringSchema.infer

export const AcceptDomainTransferFromAnotherAwsAccountRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that was specified when another Amazon Web Services account submitted a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a> request. ',
    ),
  ),
  Password: type(StringSchema).and(
    type('unknown').describe(
      'The password that was returned by the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a> request. ',
    ),
  ),
}).describe(
  'The AcceptDomainTransferFromAnotherAwsAccount request includes the following elements.',
)

export type AcceptDomainTransferFromAnotherAwsAccountRequest =
  typeof AcceptDomainTransferFromAnotherAwsAccountRequestSchema.infer

export const InvalidInputSchema = type('unknown')

export type InvalidInput = typeof InvalidInputSchema.infer

export const OperationLimitExceededSchema = type('unknown')

export type OperationLimitExceeded = typeof OperationLimitExceededSchema.infer

export const DomainLimitExceededSchema = type('unknown')

export type DomainLimitExceeded = typeof DomainLimitExceededSchema.infer

export const UnsupportedTLDSchema = type('unknown')

export type UnsupportedTLD = typeof UnsupportedTLDSchema.infer

export const AssociateDelegationSignerToDomainResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'The identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
    ),
  ),
})

export type AssociateDelegationSignerToDomainResponse =
  typeof AssociateDelegationSignerToDomainResponseSchema.infer

export const NullableIntegerSchema = type('number.integer')

export type NullableInteger = typeof NullableIntegerSchema.infer

export const DnssecPublicKeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'),
)

export type DnssecPublicKey = typeof DnssecPublicKeySchema.infer

export const DnssecSigningAttributesSchema = type({
  'Algorithm?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      ' Algorithm which was used to generate the digest from the public key. ',
    ),
  ),
  'Flags?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      "<p>Defines the type of key. It can be either a KSK (key-signing-key, value 257) or ZSK (zone-signing-key, value 256). Using KSK is always encouraged. Only use ZSK if your DNS provider isn't Route 53 and you don’t have KSK available.</p> <p>If you have KSK and ZSK keys, always use KSK to create a delegations signer (DS) record. If you have ZSK keys only – use ZSK to create a DS record.</p>",
    ),
  ),
  'PublicKey?': type(DnssecPublicKeySchema).and(
    type('unknown').describe(
      ' The base64-encoded public key part of the key pair that is passed to the registry. ',
    ),
  ),
}).describe(
  'Information about a delegation signer (DS) record that was created in the registry by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>. ',
)

export type DnssecSigningAttributes = typeof DnssecSigningAttributesSchema.infer

export const AssociateDelegationSignerToDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(type('unknown').describe('The name of the domain.')),
  SigningAttributes: type(DnssecSigningAttributesSchema).and(
    type('unknown').describe(
      'The information about a key, including the algorithm, public key-value, and flags.',
    ),
  ),
})

export type AssociateDelegationSignerToDomainRequest =
  typeof AssociateDelegationSignerToDomainRequestSchema.infer

export const DuplicateRequestSchema = type('unknown')

export type DuplicateRequest = typeof DuplicateRequestSchema.infer

export const TLDRulesViolationSchema = type('unknown')

export type TLDRulesViolation = typeof TLDRulesViolationSchema.infer

export const DnssecLimitExceededSchema = type('unknown')

export type DnssecLimitExceeded = typeof DnssecLimitExceededSchema.infer

export const CancelDomainTransferToAnotherAwsAccountResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      "The identifier that <code>TransferDomainToAnotherAwsAccount</code> returned to track the progress of the request. Because the transfer request was canceled, the value is no longer valid, and you can't use <code>GetOperationDetail</code> to query the operation status.",
    ),
  ),
}).describe(
  'The <code>CancelDomainTransferToAnotherAwsAccount</code> response includes the following element.',
)

export type CancelDomainTransferToAnotherAwsAccountResponse =
  typeof CancelDomainTransferToAnotherAwsAccountResponseSchema.infer

export const CancelDomainTransferToAnotherAwsAccountRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain for which you want to cancel the transfer to another Amazon Web Services account.',
    ),
  ),
}).describe('The CancelDomainTransferToAnotherAwsAccount request includes the following element.')

export type CancelDomainTransferToAnotherAwsAccountRequest =
  typeof CancelDomainTransferToAnotherAwsAccountRequestSchema.infer

export const DomainAvailabilitySchema = type(
  "'AVAILABLE' | 'AVAILABLE_RESERVED' | 'AVAILABLE_PREORDER' | 'UNAVAILABLE' | 'UNAVAILABLE_PREMIUM' | 'UNAVAILABLE_RESTRICTED' | 'RESERVED' | 'DONT_KNOW'",
)

export type DomainAvailability = typeof DomainAvailabilitySchema.infer

export const CheckDomainAvailabilityResponseSchema = type({
  'Availability?': type(DomainAvailabilitySchema).and(
    type('unknown').describe(
      "<p>Whether the domain name is available for registering.</p> <note> <p>You can register only domains designated as <code>AVAILABLE</code>.</p> </note> <p>Valid values:</p> <dl> <dt>AVAILABLE</dt> <dd> <p>The domain name is available.</p> </dd> <dt>AVAILABLE_RESERVED</dt> <dd> <p>The domain name is reserved under specific conditions.</p> </dd> <dt>AVAILABLE_PREORDER</dt> <dd> <p>The domain name is available and can be preordered.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>The TLD registry didn't reply with a definitive answer about whether the domain name is available. Route 53 can return this response for a variety of reasons, for example, the registry is performing maintenance. Try again later.</p> </dd> <dt>PENDING</dt> <dd> <p>The TLD registry didn't return a response in the expected amount of time. When the response is delayed, it usually takes just a few extra seconds. You can resubmit the request immediately.</p> </dd> <dt>RESERVED</dt> <dd> <p>The domain name has been reserved for another person or organization.</p> </dd> <dt>UNAVAILABLE</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_PREMIUM</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_RESTRICTED</dt> <dd> <p>The domain name is forbidden.</p> </dd> </dl>",
    ),
  ),
}).describe('The CheckDomainAvailability response includes the following elements.')

export type CheckDomainAvailabilityResponse = typeof CheckDomainAvailabilityResponseSchema.infer

export const LangCodeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'),
)

export type LangCode = typeof LangCodeSchema.infer

export const CheckDomainAvailabilityRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      '<p>The name of the domain that you want to get availability for. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul> <p>Internationalized domain names are not supported for some top-level domains. To determine whether the TLD that you want to use supports internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html#domain-name-format-idns">Formatting Internationalized Domain Names</a>. </p>',
    ),
  ),
  'IdnLangCode?': type(LangCodeSchema).and(type('unknown').describe('Reserved for future use.')),
}).describe('The CheckDomainAvailability request contains the following elements.')

export type CheckDomainAvailabilityRequest = typeof CheckDomainAvailabilityRequestSchema.infer

export const TransferableSchema = type(
  "'TRANSFERABLE' | 'UNTRANSFERABLE' | 'DONT_KNOW' | 'DOMAIN_IN_OWN_ACCOUNT' | 'DOMAIN_IN_ANOTHER_ACCOUNT' | 'PREMIUM_DOMAIN'",
).describe(
  "<p>Whether the domain name can be transferred to Route 53.</p> <note> <p>You can transfer only domains that have a value of <code>TRANSFERABLE</code> or <code>Transferable</code>.</p> </note> <p>Valid values:</p> <dl> <dt>TRANSFERABLE</dt> <dd> <p>The domain name can be transferred to Route 53.</p> </dd> <dt>UNTRANSFERRABLE</dt> <dd> <p>The domain name can't be transferred to Route 53.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>Reserved for future use.</p> </dd> <dt>DOMAIN_IN_OWN_ACCOUNT</dt> <dd> <p>The domain already exists in the current Amazon Web Services account.</p> </dd> <dt>DOMAIN_IN_ANOTHER_ACCOUNT</dt> <dd> <p> the domain exists in another Amazon Web Services account.</p> </dd> <dt>PREMIUM_DOMAIN</dt> <dd> <p>Premium domain transfer is not supported.</p> </dd> </dl>",
)

export type Transferable = typeof TransferableSchema.infer

export const DomainTransferabilitySchema = type({ 'Transferable?': TransferableSchema }).describe(
  'A complex type that contains information about whether the specified domain can be transferred to Route 53.',
)

export type DomainTransferability = typeof DomainTransferabilitySchema.infer

export const CheckDomainTransferabilityResponseSchema = type({
  'Transferability?': type(DomainTransferabilitySchema).and(
    type('unknown').describe(
      'A complex type that contains information about whether the specified domain can be transferred to Route 53.',
    ),
  ),
}).describe('The CheckDomainTransferability response includes the following elements.')

export type CheckDomainTransferabilityResponse =
  typeof CheckDomainTransferabilityResponseSchema.infer

export const DomainAuthCodeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type DomainAuthCode = typeof DomainAuthCodeSchema.infer

export const CheckDomainTransferabilityRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      '<p>The name of the domain that you want to transfer to Route 53. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul>',
    ),
  ),
  'AuthCode?': type(DomainAuthCodeSchema).and(
    type('unknown').describe(
      'If the registrar for the top-level domain (TLD) requires an authorization code to transfer the domain, the code that you got from the current registrar for the domain.',
    ),
  ),
}).describe('The CheckDomainTransferability request contains the following elements.')

export type CheckDomainTransferabilityRequest = typeof CheckDomainTransferabilityRequestSchema.infer

export const DeleteDomainResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
    ),
  ),
})

export type DeleteDomainResponse = typeof DeleteDomainResponseSchema.infer

export const DeleteDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('Name of the domain to be deleted.'),
  ),
})

export type DeleteDomainRequest = typeof DeleteDomainRequestSchema.infer

export const DeleteTagsForDomainResponseSchema = type({})

export type DeleteTagsForDomainResponse = typeof DeleteTagsForDomainResponseSchema.infer

export const TagKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type TagKey = typeof TagKeySchema.infer

export const TagKeyListSchema = type(TagKeySchema).array()

export type TagKeyList = typeof TagKeyListSchema.infer

export const DeleteTagsForDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The domain for which you want to delete one or more tags.'),
  ),
  TagsToDelete: type(TagKeyListSchema).and(
    type('unknown').describe('A list of tag keys to delete.'),
  ),
}).describe('The DeleteTagsForDomainRequest includes the following elements.')

export type DeleteTagsForDomainRequest = typeof DeleteTagsForDomainRequestSchema.infer

export const DisableDomainAutoRenewResponseSchema = type({})

export type DisableDomainAutoRenewResponse = typeof DisableDomainAutoRenewResponseSchema.infer

export const DisableDomainAutoRenewRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that you want to disable automatic renewal for.',
    ),
  ),
})

export type DisableDomainAutoRenewRequest = typeof DisableDomainAutoRenewRequestSchema.infer

export const DisableDomainTransferLockResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
    ),
  ),
}).describe('The DisableDomainTransferLock response includes the following element.')

export type DisableDomainTransferLockResponse = typeof DisableDomainTransferLockResponseSchema.infer

export const DisableDomainTransferLockRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that you want to remove the transfer lock for.',
    ),
  ),
}).describe('The DisableDomainTransferLock request includes the following element.')

export type DisableDomainTransferLockRequest = typeof DisableDomainTransferLockRequestSchema.infer

export const DisassociateDelegationSignerFromDomainResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
    ),
  ),
})

export type DisassociateDelegationSignerFromDomainResponse =
  typeof DisassociateDelegationSignerFromDomainResponseSchema.infer

export const DisassociateDelegationSignerFromDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(type('unknown').describe('Name of the domain.')),
  Id: type(StringSchema).and(
    type('unknown').describe(
      'An internal identification number assigned to each DS record after it’s created. You can retrieve it as part of DNSSEC information returned by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetDomainDetail.html">GetDomainDetail</a>.',
    ),
  ),
})

export type DisassociateDelegationSignerFromDomainRequest =
  typeof DisassociateDelegationSignerFromDomainRequestSchema.infer

export const EnableDomainAutoRenewResponseSchema = type({})

export type EnableDomainAutoRenewResponse = typeof EnableDomainAutoRenewResponseSchema.infer

export const EnableDomainAutoRenewRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that you want to enable automatic renewal for.',
    ),
  ),
})

export type EnableDomainAutoRenewRequest = typeof EnableDomainAutoRenewRequestSchema.infer

export const EnableDomainTransferLockResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'Identifier for tracking the progress of the request. To use this ID to query the operation status, use GetOperationDetail.',
    ),
  ),
}).describe('The EnableDomainTransferLock response includes the following elements.')

export type EnableDomainTransferLockResponse = typeof EnableDomainTransferLockResponseSchema.infer

export const EnableDomainTransferLockRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain that you want to set the transfer lock for.'),
  ),
}).describe('A request to set the transfer lock for the specified domain.')

export type EnableDomainTransferLockRequest = typeof EnableDomainTransferLockRequestSchema.infer

export const ReachabilityStatusSchema = type("'PENDING' | 'DONE' | 'EXPIRED'")

export type ReachabilityStatus = typeof ReachabilityStatusSchema.infer

export const GetContactReachabilityStatusResponseSchema = type({
  'domainName?': type(DomainNameSchema).and(
    type('unknown').describe('The domain name for which you requested the reachability status.'),
  ),
  'status?': type(ReachabilityStatusSchema).and(
    type('unknown').describe(
      "<p>Whether the registrant contact has responded. Values include the following:</p> <dl> <dt>PENDING</dt> <dd> <p>We sent the confirmation email and haven't received a response yet.</p> </dd> <dt>DONE</dt> <dd> <p>We sent the email and got confirmation from the registrant contact.</p> </dd> <dt>EXPIRED</dt> <dd> <p>The time limit expired before the registrant contact responded.</p> </dd> </dl>",
    ),
  ),
})

export type GetContactReachabilityStatusResponse =
  typeof GetContactReachabilityStatusResponseSchema.infer

export const GetContactReachabilityStatusRequestSchema = type({
  'domainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain for which you want to know whether the registrant contact has confirmed that the email address is valid.',
    ),
  ),
})

export type GetContactReachabilityStatusRequest =
  typeof GetContactReachabilityStatusRequestSchema.infer

export const HostNameSchema = type('string')
  .and(/[a-zA-Z0-9_\-.]*/)
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type HostName = typeof HostNameSchema.infer

export const GlueIpSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'),
)

export type GlueIp = typeof GlueIpSchema.infer

export const GlueIpListSchema = type(GlueIpSchema).array()

export type GlueIpList = typeof GlueIpListSchema.infer

export const NameserverSchema = type({
  Name: type(HostNameSchema).and(
    type('unknown').describe(
      '<p>The fully qualified host name of the name server.</p> <p>Constraint: Maximum 255 characters</p>',
    ),
  ),
  'GlueIps?': type(GlueIpListSchema).and(
    type('unknown').describe(
      '<p>Glue IP address of a name server entry. Glue IP addresses are required only when the name of the name server is a subdomain of the domain. For example, if your domain is example.com and the name server for the domain is ns.example.com, you need to specify the IP address for ns.example.com.</p> <p>Constraints: The list can contain only one IPv4 and one IPv6 address.</p>',
    ),
  ),
}).describe('Name server includes the following elements.')

export type Nameserver = typeof NameserverSchema.infer

export const NameserverListSchema = type(NameserverSchema).array()

export type NameserverList = typeof NameserverListSchema.infer

export const BooleanSchema = type('boolean')

export type Boolean = typeof BooleanSchema.infer

export const ContactNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type ContactName = typeof ContactNameSchema.infer

export const ContactTypeSchema = type(
  "'PERSON' | 'COMPANY' | 'ASSOCIATION' | 'PUBLIC_BODY' | 'RESELLER'",
)

export type ContactType = typeof ContactTypeSchema.infer

export const AddressLineSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type AddressLine = typeof AddressLineSchema.infer

export const CitySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type City = typeof CitySchema.infer

export const StateSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type State = typeof StateSchema.infer

export const CountryCodeSchema = type.enumerated(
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
)

export type CountryCode = typeof CountryCodeSchema.infer

export const ZipCodeSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type ZipCode = typeof ZipCodeSchema.infer

export const ContactNumberSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'),
)

export type ContactNumber = typeof ContactNumberSchema.infer

export const EmailSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 254 || ctx.mustBe('at most 254 characters'),
)

export type Email = typeof EmailSchema.infer

export const ExtraParamNameSchema = type.enumerated(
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
)

export type ExtraParamName = typeof ExtraParamNameSchema.infer

export const ExtraParamValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'),
)

export type ExtraParamValue = typeof ExtraParamValueSchema.infer

export const ExtraParamSchema = type({
  Name: type(ExtraParamNameSchema).and(
    type('unknown').describe(
      '<p>The name of an additional parameter that is required by a top-level domain. Here are the top-level domains that require additional parameters and the names of the parameters that they require:</p> <dl> <dt>.com.au and .net.au</dt> <dd> <ul> <li> <p> <code>AU_ID_NUMBER</code> </p> </li> <li> <p> <code>AU_ID_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>ABN</code> (Australian business number)</p> </li> <li> <p> <code>ACN</code> (Australian company number)</p> </li> <li> <p> <code>TM</code> (Trademark number)</p> </li> </ul> </li> </ul> </dd> <dt>.ca</dt> <dd> <ul> <li> <p> <code>BRAND_NUMBER</code> </p> </li> <li> <p> <code>CA_BUSINESS_ENTITY_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>BANK</code> (Bank)</p> </li> <li> <p> <code>COMMERCIAL_COMPANY</code> (Commercial company)</p> </li> <li> <p> <code>COMPANY</code> (Company)</p> </li> <li> <p> <code>COOPERATION</code> (Cooperation)</p> </li> <li> <p> <code>COOPERATIVE</code> (Cooperative)</p> </li> <li> <p> <code>COOPRIX</code> (Cooprix)</p> </li> <li> <p> <code>CORP</code> (Corporation)</p> </li> <li> <p> <code>CREDIT_UNION</code> (Credit union)</p> </li> <li> <p> <code>FOMIA</code> (Federation of mutual insurance associations)</p> </li> <li> <p> <code>INC</code> (Incorporated)</p> </li> <li> <p> <code>LTD</code> (Limited)</p> </li> <li> <p> <code>LTEE</code> (Limitée)</p> </li> <li> <p> <code>LLC</code> (Limited liability corporation)</p> </li> <li> <p> <code>LLP</code> (Limited liability partnership)</p> </li> <li> <p> <code>LTE</code> (Lte.)</p> </li> <li> <p> <code>MBA</code> (Mutual benefit association)</p> </li> <li> <p> <code>MIC</code> (Mutual insurance company)</p> </li> <li> <p> <code>NFP</code> (Not-for-profit corporation)</p> </li> <li> <p> <code>SA</code> (S.A.)</p> </li> <li> <p> <code>SAVINGS_COMPANY</code> (Savings company)</p> </li> <li> <p> <code>SAVINGS_UNION</code> (Savings union)</p> </li> <li> <p> <code>SARL</code> (Société à responsabilité limitée)</p> </li> <li> <p> <code>TRUST</code> (Trust)</p> </li> <li> <p> <code>ULC</code> (Unlimited liability corporation)</p> </li> </ul> </li> <li> <p> <code>CA_LEGAL_TYPE</code> </p> <p>When <code>ContactType</code> is <code>PERSON</code>, valid values include the following:</p> <ul> <li> <p> <code>ABO</code> (Aboriginal Peoples indigenous to Canada)</p> </li> <li> <p> <code>CCT</code> (Canadian citizen)</p> </li> <li> <p> <code>LGR</code> (Legal Representative of a Canadian Citizen or Permanent Resident)</p> </li> <li> <p> <code>RES</code> (Permanent resident of Canada)</p> </li> </ul> <p>When <code>ContactType</code> is a value other than <code>PERSON</code>, valid values include the following:</p> <ul> <li> <p> <code>ASS</code> (Canadian unincorporated association)</p> </li> <li> <p> <code>CCO</code> (Canadian corporation)</p> </li> <li> <p> <code>EDU</code> (Canadian educational institution)</p> </li> <li> <p> <code>GOV</code> (Government or government entity in Canada)</p> </li> <li> <p> <code>HOP</code> (Canadian Hospital)</p> </li> <li> <p> <code>INB</code> (Indian Band recognized by the Indian Act of Canada)</p> </li> <li> <p> <code>LAM</code> (Canadian Library, Archive, or Museum)</p> </li> <li> <p> <code>MAJ</code> (Her/His Majesty the Queen/King)</p> </li> <li> <p> <code>OMK</code> (Official mark registered in Canada)</p> </li> <li> <p> <code>PLT</code> (Canadian Political Party)</p> </li> <li> <p> <code>PRT</code> (Partnership Registered in Canada)</p> </li> <li> <p> <code>TDM</code> (Trademark registered in Canada)</p> </li> <li> <p> <code>TRD</code> (Canadian Trade Union)</p> </li> <li> <p> <code>TRS</code> (Trust established in Canada)</p> </li> </ul> </li> </ul> </dd> <dt>.es</dt> <dd> <ul> <li> <p> <code>ES_IDENTIFICATION</code> </p> <p>The value of <code>ES_IDENTIFICATION</code> depends on the following values:</p> <ul> <li> <p>The value of <code>ES_LEGAL_FORM</code> </p> </li> <li> <p>The value of <code>ES_IDENTIFICATION_TYPE</code> </p> </li> </ul> <p> <b>If <code>ES_LEGAL_FORM</code> is any value other than <code>INDIVIDUAL</code>:</b> </p> <ul> <li> <p>Specify 1 letter + 8 numbers (CIF [Certificado de Identificación Fiscal])</p> </li> <li> <p>Example: B12345678</p> </li> </ul> <p> <b>If <code>ES_LEGAL_FORM</code> is <code>INDIVIDUAL</code>, the value that you specify for <code>ES_IDENTIFICATION</code> depends on the value of <code>ES_IDENTIFICATION_TYPE</code>:</b> </p> <ul> <li> <p>If <code>ES_IDENTIFICATION_TYPE</code> is <code>DNI_AND_NIF</code> (for Spanish contacts):</p> <ul> <li> <p>Specify 8 numbers + 1 letter (DNI [Documento Nacional de Identidad], NIF [Número de Identificación Fiscal])</p> </li> <li> <p>Example: 12345678M</p> </li> </ul> </li> <li> <p>If <code>ES_IDENTIFICATION_TYPE</code> is <code>NIE</code> (for foreigners with legal residence):</p> <ul> <li> <p>Specify 1 letter + 7 numbers + 1 letter ( NIE [Número de Identidad de Extranjero])</p> </li> <li> <p>Example: Y1234567X</p> </li> </ul> </li> <li> <p>If <code>ES_IDENTIFICATION_TYPE</code> is <code>OTHER</code> (for contacts outside of Spain):</p> <ul> <li> <p>Specify a passport number, drivers license number, or national identity card number</p> </li> </ul> </li> </ul> </li> <li> <p> <code>ES_IDENTIFICATION_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>DNI_AND_NIF</code> (For Spanish contacts)</p> </li> <li> <p> <code>NIE</code> (For foreigners with legal residence)</p> </li> <li> <p> <code>OTHER</code> (For contacts outside of Spain)</p> </li> </ul> </li> <li> <p> <code>ES_LEGAL_FORM</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>ASSOCIATION</code> </p> </li> <li> <p> <code>CENTRAL_GOVERNMENT_BODY</code> </p> </li> <li> <p> <code>CIVIL_SOCIETY</code> </p> </li> <li> <p> <code>COMMUNITY_OF_OWNERS</code> </p> </li> <li> <p> <code>COMMUNITY_PROPERTY</code> </p> </li> <li> <p> <code>CONSULATE</code> </p> </li> <li> <p> <code>COOPERATIVE</code> </p> </li> <li> <p> <code>DESIGNATION_OF_ORIGIN_SUPERVISORY_COUNCIL</code> </p> </li> <li> <p> <code>ECONOMIC_INTEREST_GROUP</code> </p> </li> <li> <p> <code>EMBASSY</code> </p> </li> <li> <p> <code>ENTITY_MANAGING_NATURAL_AREAS</code> </p> </li> <li> <p> <code>FARM_PARTNERSHIP</code> </p> </li> <li> <p> <code>FOUNDATION</code> </p> </li> <li> <p> <code>GENERAL_AND_LIMITED_PARTNERSHIP</code> </p> </li> <li> <p> <code>GENERAL_PARTNERSHIP</code> </p> </li> <li> <p> <code>INDIVIDUAL</code> </p> </li> <li> <p> <code>LIMITED_COMPANY</code> </p> </li> <li> <p> <code>LOCAL_AUTHORITY</code> </p> </li> <li> <p> <code>LOCAL_PUBLIC_ENTITY</code> </p> </li> <li> <p> <code>MUTUAL_INSURANCE_COMPANY</code> </p> </li> <li> <p> <code>NATIONAL_PUBLIC_ENTITY</code> </p> </li> <li> <p> <code>ORDER_OR_RELIGIOUS_INSTITUTION</code> </p> </li> <li> <p> <code>OTHERS (Only for contacts outside of Spain)</code> </p> </li> <li> <p> <code>POLITICAL_PARTY</code> </p> </li> <li> <p> <code>PROFESSIONAL_ASSOCIATION</code> </p> </li> <li> <p> <code>PUBLIC_LAW_ASSOCIATION</code> </p> </li> <li> <p> <code>PUBLIC_LIMITED_COMPANY</code> </p> </li> <li> <p> <code>REGIONAL_GOVERNMENT_BODY</code> </p> </li> <li> <p> <code>REGIONAL_PUBLIC_ENTITY</code> </p> </li> <li> <p> <code>SAVINGS_BANK</code> </p> </li> <li> <p> <code>SPANISH_OFFICE</code> </p> </li> <li> <p> <code>SPORTS_ASSOCIATION</code> </p> </li> <li> <p> <code>SPORTS_FEDERATION</code> </p> </li> <li> <p> <code>SPORTS_LIMITED_COMPANY</code> </p> </li> <li> <p> <code>TEMPORARY_ALLIANCE_OF_ENTERPRISES</code> </p> </li> <li> <p> <code>TRADE_UNION</code> </p> </li> <li> <p> <code>WORKER_OWNED_COMPANY</code> </p> </li> <li> <p> <code>WORKER_OWNED_LIMITED_COMPANY</code> </p> </li> </ul> </li> </ul> </dd> <dt>.eu</dt> <dd> <ul> <li> <p> <code> EU_COUNTRY_OF_CITIZENSHIP</code> </p> </li> </ul> </dd> <dt>.fi</dt> <dd> <ul> <li> <p> <code>BIRTH_DATE_IN_YYYY_MM_DD</code> </p> </li> <li> <p> <code>FI_BUSINESS_NUMBER</code> </p> </li> <li> <p> <code>FI_ID_NUMBER</code> </p> </li> <li> <p> <code>FI_NATIONALITY</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>FINNISH</code> </p> </li> <li> <p> <code>NOT_FINNISH</code> </p> </li> </ul> </li> <li> <p> <code>FI_ORGANIZATION_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>COMPANY</code> </p> </li> <li> <p> <code>CORPORATION</code> </p> </li> <li> <p> <code>GOVERNMENT</code> </p> </li> <li> <p> <code>INSTITUTION</code> </p> </li> <li> <p> <code>POLITICAL_PARTY</code> </p> </li> <li> <p> <code>PUBLIC_COMMUNITY</code> </p> </li> <li> <p> <code>TOWNSHIP</code> </p> </li> </ul> </li> </ul> </dd> <dt>.fr</dt> <dd> <ul> <li> <p> <code>BIRTH_CITY</code> </p> </li> <li> <p> <code>BIRTH_COUNTRY</code> </p> </li> <li> <p> <code>BIRTH_DATE_IN_YYYY_MM_DD</code> </p> </li> <li> <p> <code>BIRTH_DEPARTMENT</code>: Specify the INSEE code that corresponds with the department where the contact was born. If the contact was born somewhere other than France or its overseas departments, specify <code>99</code>. For more information, including a list of departments and the corresponding INSEE numbers, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Departments_of_France">Departments of France</a>.</p> </li> <li> <p> <code>BRAND_NUMBER</code> </p> </li> </ul> </dd> <dt>.it</dt> <dd> <ul> <li> <p> <code>IT_NATIONALITY</code> </p> </li> <li> <p> <code>IT_PIN</code> </p> </li> <li> <p> <code>IT_REGISTRANT_ENTITY_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>FOREIGNERS</code> </p> </li> <li> <p> <code>FREELANCE_WORKERS</code> (Freelance workers and professionals)</p> </li> <li> <p> <code>ITALIAN_COMPANIES</code> (Italian companies and one-person companies)</p> </li> <li> <p> <code>NON_PROFIT_ORGANIZATIONS</code> </p> </li> <li> <p> <code>OTHER_SUBJECTS</code> </p> </li> <li> <p> <code>PUBLIC_ORGANIZATIONS</code> </p> </li> </ul> </li> </ul> </dd> <dt>.ru</dt> <dd> <ul> <li> <p> <code>BIRTH_DATE_IN_YYYY_MM_DD</code> </p> </li> <li> <p> <code>RU_PASSPORT_DATA</code> </p> </li> </ul> </dd> <dt>.se</dt> <dd> <ul> <li> <p> <code>BIRTH_COUNTRY</code> </p> </li> <li> <p> <code>SE_ID_NUMBER</code> </p> </li> </ul> </dd> <dt>.sg</dt> <dd> <ul> <li> <p> <code>SG_ID_NUMBER</code> </p> </li> </ul> </dd> <dt>.uk, .co.uk, .me.uk, and .org.uk</dt> <dd> <ul> <li> <p> <code>UK_CONTACT_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>CRC</code> (UK Corporation by Royal Charter)</p> </li> <li> <p> <code>FCORP</code> (Non-UK Corporation)</p> </li> <li> <p> <code>FIND</code> (Non-UK Individual, representing self)</p> </li> <li> <p> <code>FOTHER</code> (Non-UK Entity that does not fit into any other category)</p> </li> <li> <p> <code>GOV</code> (UK Government Body)</p> </li> <li> <p> <code>IND</code> (UK Individual (representing self))</p> </li> <li> <p> <code>IP</code> (UK Industrial/Provident Registered Company)</p> </li> <li> <p> <code>LLP</code> (UK Limited Liability Partnership)</p> </li> <li> <p> <code>LTD</code> (UK Limited Company)</p> </li> <li> <p> <code>OTHER</code> (UK Entity that does not fit into any other category)</p> </li> <li> <p> <code>PLC</code> (UK Public Limited Company)</p> </li> <li> <p> <code>PTNR</code> (UK Partnership)</p> </li> <li> <p> <code>RCHAR</code> (UK Registered Charity)</p> </li> <li> <p> <code>SCH</code> (UK School)</p> </li> <li> <p> <code>STAT</code> (UK Statutory Body)</p> </li> <li> <p> <code>STRA</code> (UK Sole Trader)</p> </li> </ul> </li> <li> <p> <code>UK_COMPANY_NUMBER</code> </p> </li> </ul> </dd> </dl> <p>In addition, many TLDs require a <code>VAT_NUMBER</code>.</p>',
    ),
  ),
  Value: type(ExtraParamValueSchema).and(
    type('unknown').describe('The value that corresponds with the name of an extra parameter.'),
  ),
}).describe('ExtraParam includes the following elements.')

export type ExtraParam = typeof ExtraParamSchema.infer

export const ExtraParamListSchema = type(ExtraParamSchema).array()

export type ExtraParamList = typeof ExtraParamListSchema.infer

export const ContactDetailSchema = type({
  'FirstName?': type(ContactNameSchema).and(type('unknown').describe('First name of contact.')),
  'LastName?': type(ContactNameSchema).and(type('unknown').describe('Last name of contact.')),
  'ContactType?': type(ContactTypeSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the contact is a person, company, association, or public organization. Note the following:</p> <ul> <li> <p>If you specify a value other than <code>PERSON</code>, you must also specify a value for <code>OrganizationName</code>.</p> </li> <li> <p>For some TLDs, the privacy protection available depends on the value that you specify for <code>Contact Type</code>. For the privacy protection settings for your TLD, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i> </p> </li> <li> <p>For .es domains, the value of <code>ContactType</code> must be <code>PERSON</code> for all three contacts.</p> </li> </ul>',
    ),
  ),
  'OrganizationName?': type(ContactNameSchema).and(
    type('unknown').describe(
      'Name of the organization for contact types other than <code>PERSON</code>.',
    ),
  ),
  'AddressLine1?': type(AddressLineSchema).and(
    type('unknown').describe("First line of the contact's address."),
  ),
  'AddressLine2?': type(AddressLineSchema).and(
    type('unknown').describe("Second line of contact's address, if any."),
  ),
  'City?': type(CitySchema).and(type('unknown').describe("The city of the contact's address.")),
  'State?': type(StateSchema).and(
    type('unknown').describe("The state or province of the contact's city."),
  ),
  'CountryCode?': type(CountryCodeSchema).and(
    type('unknown').describe("Code for the country of the contact's address."),
  ),
  'ZipCode?': type(ZipCodeSchema).and(
    type('unknown').describe("The zip or postal code of the contact's address."),
  ),
  'PhoneNumber?': type(ContactNumberSchema).and(
    type('unknown').describe(
      '<p>The phone number of the contact.</p> <p>Constraints: Phone number must be specified in the format "+[country dialing code].[number including any area code&gt;]". For example, a US phone number might appear as <code>"+1.1234567890"</code>.</p>',
    ),
  ),
  'Email?': type(EmailSchema).and(type('unknown').describe('Email address of the contact.')),
  'Fax?': type(ContactNumberSchema).and(
    type('unknown').describe(
      '<p>Fax number of the contact.</p> <p>Constraints: Phone number must be specified in the format "+[country dialing code].[number including any area code]". For example, a US phone number might appear as <code>"+1.1234567890"</code>.</p>',
    ),
  ),
  'ExtraParams?': type(ExtraParamListSchema).and(
    type('unknown').describe(
      'A list of name-value pairs for parameters required by certain top-level domains.',
    ),
  ),
}).describe('ContactDetail includes the following elements.')

export type ContactDetail = typeof ContactDetailSchema.infer

export const RegistrarNameSchema = type('string')

export type RegistrarName = typeof RegistrarNameSchema.infer

export const RegistrarWhoIsServerSchema = type('string')

export type RegistrarWhoIsServer = typeof RegistrarWhoIsServerSchema.infer

export const RegistrarUrlSchema = type('string')

export type RegistrarUrl = typeof RegistrarUrlSchema.infer

export const RegistryDomainIdSchema = type('string')

export type RegistryDomainId = typeof RegistryDomainIdSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Timestamp = typeof TimestampSchema.infer

export const ResellerSchema = type('string')

export type Reseller = typeof ResellerSchema.infer

export const DNSSecSchema = type('string')

export type DNSSec = typeof DNSSecSchema.infer

export const DomainStatusSchema = type('string')

export type DomainStatus = typeof DomainStatusSchema.infer

export const DomainStatusListSchema = type(DomainStatusSchema).array()

export type DomainStatusList = typeof DomainStatusListSchema.infer

export const DnssecKeySchema = type({
  'Algorithm?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      '<p>The number of the public key’s cryptographic algorithm according to an <a href="https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xml">IANA</a> assignment. </p> <p>If Route 53 is your DNS service, set this to 13.</p> <p>For more information about enabling DNSSEC signing, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec-enable-signing.html">Enabling DNSSEC signing and establishing a chain of trust</a>.</p>',
    ),
  ),
  'Flags?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      "<p>Defines the type of key. It can be either a KSK (key-signing-key, value 257) or ZSK (zone-signing-key, value 256). Using KSK is always encouraged. Only use ZSK if your DNS provider isn't Route 53 and you don’t have KSK available.</p> <p>If you have KSK and ZSK keys, always use KSK to create a delegations signer (DS) record. If you have ZSK keys only – use ZSK to create a DS record.</p>",
    ),
  ),
  'PublicKey?': type(DnssecPublicKeySchema).and(
    type('unknown').describe(
      'The base64-encoded public key part of the key pair that is passed to the registry .',
    ),
  ),
  'DigestType?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      '<p> The number of the DS digest algorithm according to an IANA assignment.</p> <p>For more information, see <a href="https://www.iana.org/assignments/ds-rr-types/ds-rr-types.xhtml">IANA</a> for DNSSEC Delegation Signer (DS) Resource Record (RR) Type Digest Algorithms. </p>',
    ),
  ),
  'Digest?': type(StringSchema).and(
    type('unknown').describe(
      '<p> The delegation signer digest.</p> <p>Digest is calculated from the public key provided using specified digest algorithm and this digest is the actual value returned from the registry nameservers as the value of DS records. </p>',
    ),
  ),
  'KeyTag?': type(NullableIntegerSchema).and(
    type('unknown').describe(
      ' A numeric identification of the DNSKEY record referred to by this DS record. ',
    ),
  ),
  'Id?': type(StringSchema).and(
    type('unknown').describe(
      ' An ID assigned to each DS record created by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>. ',
    ),
  ),
}).describe(
  '<p>Information about the DNSSEC key.</p> <p>You get this from your DNS provider and then give it to Route 53 (by using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>) to pass it to the registry to establish the chain of trust.</p>',
)

export type DnssecKey = typeof DnssecKeySchema.infer

export const DnssecKeyListSchema = type(DnssecKeySchema).array()

export type DnssecKeyList = typeof DnssecKeyListSchema.infer

export const GetDomainDetailResponseSchema = type({
  'DomainName?': type(DomainNameSchema).and(type('unknown').describe('The name of a domain.')),
  'Nameservers?': type(NameserverListSchema).and(
    type('unknown').describe('The name servers of the domain.'),
  ),
  'AutoRenew?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether the domain registration is set to renew automatically.',
    ),
  ),
  'AdminContact?': type(ContactDetailSchema).and(
    type('unknown').describe('Provides details about the domain administrative contact.'),
  ),
  'RegistrantContact?': type(ContactDetailSchema).and(
    type('unknown').describe('Provides details about the domain registrant.'),
  ),
  'TechContact?': type(ContactDetailSchema).and(
    type('unknown').describe('Provides details about the domain technical contact.'),
  ),
  'AdminPrivacy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether contact information is concealed from WHOIS queries. If the value is <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If the value is <code>false</code>, WHOIS queries return the information that you entered for the admin contact.',
    ),
  ),
  'RegistrantPrivacy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether contact information is concealed from WHOIS queries. If the value is <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If the value is <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (domain owner).',
    ),
  ),
  'TechPrivacy?': type(BooleanSchema).and(
    type('unknown').describe(
      'Specifies whether contact information is concealed from WHOIS queries. If the value is <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If the value is <code>false</code>, WHOIS queries return the information that you entered for the technical contact.',
    ),
  ),
  'RegistrarName?': type(RegistrarNameSchema).and(
    type('unknown').describe(
      'Name of the registrar of the domain as identified in the registry. Domains with a .com, .net, or .org TLD are registered by Amazon Registrar. All other domains are registered by our registrar associate, Gandi. The value for domains that are registered by Gandi is <code>"GANDI SAS"</code>. ',
    ),
  ),
  'WhoIsServer?': type(RegistrarWhoIsServerSchema).and(
    type('unknown').describe(
      'The fully qualified name of the WHOIS server that can answer the WHOIS query for the domain.',
    ),
  ),
  'RegistrarUrl?': type(RegistrarUrlSchema).and(
    type('unknown').describe('Web address of the registrar.'),
  ),
  'AbuseContactEmail?': type(EmailSchema).and(
    type('unknown').describe(
      'Email address to contact to report incorrect contact information for a domain, to report that the domain is being used to send spam, to report that someone is cybersquatting on a domain name, or report some other type of abuse.',
    ),
  ),
  'AbuseContactPhone?': type(ContactNumberSchema).and(
    type('unknown').describe('Phone number for reporting abuse.'),
  ),
  'RegistryDomainId?': type(RegistryDomainIdSchema).and(
    type('unknown').describe('Reserved for future use.'),
  ),
  'CreationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date when the domain was created as found in the response to a WHOIS query. The date and time is in Unix time format and Coordinated Universal time (UTC).',
    ),
  ),
  'UpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The last updated date of the domain as found in the response to a WHOIS query. The date and time is in Unix time format and Coordinated Universal time (UTC).',
    ),
  ),
  'ExpirationDate?': type(TimestampSchema).and(
    type('unknown').describe(
      'The date when the registration for the domain is set to expire. The date and time is in Unix time format and Coordinated Universal time (UTC).',
    ),
  ),
  'Reseller?': type(ResellerSchema).and(
    type('unknown').describe(
      'Reseller of the domain. Domains registered or transferred using Route 53 domains will have <code>"Amazon"</code> as the reseller. ',
    ),
  ),
  'DnsSec?': type(DNSSecSchema).and(type('unknown').describe('Deprecated.')),
  'StatusList?': type(DomainStatusListSchema).and(
    type('unknown').describe(
      '<p>An array of domain name status codes, also known as Extensible Provisioning Protocol (EPP) status codes.</p> <p>ICANN, the organization that maintains a central database of domain names, has developed a set of domain name status codes that tell you the status of a variety of operations on a domain name, for example, registering a domain name, transferring a domain name to another registrar, renewing the registration for a domain name, and so on. All registrars use this same set of status codes.</p> <p>For a current list of domain name status codes and an explanation of what each code means, go to the <a href="https://www.icann.org/">ICANN website</a> and search for <code>epp status codes</code>. (Search on the ICANN website; web searches sometimes return an old version of the document.)</p>',
    ),
  ),
  'DnssecKeys?': type(DnssecKeyListSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the DNSSEC configuration.',
    ),
  ),
}).describe('The GetDomainDetail response includes the following elements.')

export type GetDomainDetailResponse = typeof GetDomainDetailResponseSchema.infer

export const GetDomainDetailRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that you want to get detailed information about.',
    ),
  ),
}).describe('The GetDomainDetail request includes the following element.')

export type GetDomainDetailRequest = typeof GetDomainDetailRequestSchema.infer

export const DomainSuggestionSchema = type({
  'DomainName?': type(DomainNameSchema).and(type('unknown').describe('A suggested domain name.')),
  'Availability?': type(StringSchema).and(
    type('unknown').describe(
      "<p>Whether the domain name is available for registering.</p> <note> <p>You can register only the domains that are designated as <code>AVAILABLE</code>.</p> </note> <p>Valid values:</p> <dl> <dt>AVAILABLE</dt> <dd> <p>The domain name is available.</p> </dd> <dt>AVAILABLE_RESERVED</dt> <dd> <p>The domain name is reserved under specific conditions.</p> </dd> <dt>AVAILABLE_PREORDER</dt> <dd> <p>The domain name is available and can be preordered.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>The TLD registry didn't reply with a definitive answer about whether the domain name is available. Route 53 can return this response for a variety of reasons, for example, the registry is performing maintenance. Try again later.</p> </dd> <dt>PENDING</dt> <dd> <p>The TLD registry didn't return a response in the expected amount of time. When the response is delayed, it usually takes just a few extra seconds. You can resubmit the request immediately.</p> </dd> <dt>RESERVED</dt> <dd> <p>The domain name has been reserved for another person or organization.</p> </dd> <dt>UNAVAILABLE</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_PREMIUM</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_RESTRICTED</dt> <dd> <p>The domain name is forbidden.</p> </dd> </dl>",
    ),
  ),
}).describe('Information about one suggested domain name.')

export type DomainSuggestion = typeof DomainSuggestionSchema.infer

export const DomainSuggestionsListSchema = type(DomainSuggestionSchema).array()

export type DomainSuggestionsList = typeof DomainSuggestionsListSchema.infer

export const GetDomainSuggestionsResponseSchema = type({
  'SuggestionsList?': type(DomainSuggestionsListSchema).and(
    type('unknown').describe(
      'A list of possible domain names. If you specified <code>true</code> for <code>OnlyAvailable</code> in the request, the list contains only domains that are available for registration.',
    ),
  ),
})

export type GetDomainSuggestionsResponse = typeof GetDomainSuggestionsResponseSchema.infer

export const IntegerSchema = type('number.integer')

export type Integer = typeof IntegerSchema.infer

export const GetDomainSuggestionsRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      '<p>A domain name that you want to use as the basis for a list of possible domain names. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul> <p>Internationalized domain names are not supported for some top-level domains. To determine whether the TLD that you want to use supports internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a>. </p>',
    ),
  ),
  SuggestionCount: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of suggested domain names that you want Route 53 to return. Specify a value between 1 and 50.',
    ),
  ),
  OnlyAvailable: type(BooleanSchema).and(
    type('unknown').describe(
      "If <code>OnlyAvailable</code> is <code>true</code>, Route 53 returns only domain names that are available. If <code>OnlyAvailable</code> is <code>false</code>, Route 53 returns domain names without checking whether they're available to be registered. To determine whether the domain is available, you can call <code>checkDomainAvailability</code> for each suggestion.",
    ),
  ),
})

export type GetDomainSuggestionsRequest = typeof GetDomainSuggestionsRequestSchema.infer

export const OperationStatusSchema = type(
  "'SUBMITTED' | 'IN_PROGRESS' | 'ERROR' | 'SUCCESSFUL' | 'FAILED'",
)

export type OperationStatus = typeof OperationStatusSchema.infer

export const ErrorMessageSchema = type('string')

export type ErrorMessage = typeof ErrorMessageSchema.infer

export const OperationTypeSchema = type.enumerated(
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
)

export type OperationType = typeof OperationTypeSchema.infer

export const StatusFlagSchema = type(
  "'PENDING_ACCEPTANCE' | 'PENDING_CUSTOMER_ACTION' | 'PENDING_AUTHORIZATION' | 'PENDING_PAYMENT_VERIFICATION' | 'PENDING_SUPPORT_CASE'",
)

export type StatusFlag = typeof StatusFlagSchema.infer

export const GetOperationDetailResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe('The identifier for the operation.'),
  ),
  'Status?': type(OperationStatusSchema).and(
    type('unknown').describe('The current status of the requested operation in the system.'),
  ),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe('Detailed information on the status including possible errors.'),
  ),
  'DomainName?': type(DomainNameSchema).and(type('unknown').describe('The name of a domain.')),
  'Type?': type(OperationTypeSchema).and(
    type('unknown').describe('The type of operation that was requested.'),
  ),
  'SubmittedDate?': type(TimestampSchema).and(
    type('unknown').describe('The date when the request was submitted.'),
  ),
  'LastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(' The date when the operation was last updated. '),
  ),
  'StatusFlag?': type(StatusFlagSchema).and(
    type('unknown').describe(
      '<p> Lists any outstanding operations that require customer action. Valid values are:</p> <ul> <li> <p> <code>PENDING_ACCEPTANCE</code>: The operation is waiting for acceptance from the account that is receiving the domain.</p> </li> <li> <p> <code>PENDING_CUSTOMER_ACTION</code>: The operation is waiting for customer action, for example, returning an email.</p> </li> <li> <p> <code>PENDING_AUTHORIZATION</code>: The operation is waiting for the form of authorization. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ResendOperationAuthorization.html">ResendOperationAuthorization</a>.</p> </li> <li> <p> <code>PENDING_PAYMENT_VERIFICATION</code>: The operation is waiting for the payment method to validate.</p> </li> <li> <p> <code>PENDING_SUPPORT_CASE</code>: The operation includes a support case and is waiting for its resolution.</p> </li> </ul>',
    ),
  ),
}).describe('The GetOperationDetail response includes the following elements.')

export type GetOperationDetailResponse = typeof GetOperationDetailResponseSchema.infer

export const GetOperationDetailRequestSchema = type({
  OperationId: type(OperationIdSchema).and(
    type('unknown').describe(
      'The identifier for the operation for which you want to get the status. Route 53 returned the identifier in the response to the original request.',
    ),
  ),
}).describe(
  'The <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> request includes the following element.',
)

export type GetOperationDetailRequest = typeof GetOperationDetailRequestSchema.infer

export const DomainSummarySchema = type({
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain that the summary information applies to.'),
  ),
  'AutoRenew?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether the domain is automatically renewed upon expiration.',
    ),
  ),
  'TransferLock?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether a domain is locked from unauthorized transfer to another party.',
    ),
  ),
  'Expiry?': type(TimestampSchema).and(
    type('unknown').describe(
      'Expiration date of the domain in Unix time format and Coordinated Universal Time (UTC).',
    ),
  ),
}).describe('Summary information about one domain.')

export type DomainSummary = typeof DomainSummarySchema.infer

export const DomainSummaryListSchema = type(DomainSummarySchema).array()

export type DomainSummaryList = typeof DomainSummaryListSchema.infer

export const PageMarkerSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
)

export type PageMarker = typeof PageMarkerSchema.infer

export const ListDomainsResponseSchema = type({
  'Domains?': type(DomainSummaryListSchema).and(type('unknown').describe('A list of domains.')),
  'NextPageMarker?': type(PageMarkerSchema).and(
    type('unknown').describe(
      'If there are more domains than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>.',
    ),
  ),
}).describe('The ListDomains response includes the following elements.')

export type ListDomainsResponse = typeof ListDomainsResponseSchema.infer

export const ListDomainsAttributeNameSchema = type("'DomainName' | 'Expiry'")

export type ListDomainsAttributeName = typeof ListDomainsAttributeNameSchema.infer

export const OperatorSchema = type("'LE' | 'GE' | 'BEGINS_WITH'")

export type Operator = typeof OperatorSchema.infer

export const ValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type Value = typeof ValueSchema.infer

export const ValuesSchema = type(type(ValueSchema).array()).and(type('unknown[] == 1'))

export type Values = typeof ValuesSchema.infer

export const FilterConditionSchema = type({
  Name: type(ListDomainsAttributeNameSchema).and(
    type('unknown').describe(
      'Name of the field which should be used for filtering the list of domains.',
    ),
  ),
  Operator: type(OperatorSchema).and(
    type('unknown').describe(
      '<p>The operator values for filtering domain names. The values can be:</p> <ul> <li> <p> <code>LE</code>: Less than, or equal to</p> </li> <li> <p> <code>GE</code>: Greater than, or equal to</p> </li> <li> <p> <code>BEGINS_WITH</code>: Begins with</p> </li> </ul>',
    ),
  ),
  Values: type(ValuesSchema).and(
    type('unknown').describe(
      ' An array of strings presenting values to compare. Only 1 item in the list is currently supported.',
    ),
  ),
}).describe(
  'Information for the filtering of a list of domains returned by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains__ListDomains.html">ListDomains</a>.',
)

export type FilterCondition = typeof FilterConditionSchema.infer

export const FilterConditionsSchema = type(FilterConditionSchema).array()

export type FilterConditions = typeof FilterConditionsSchema.infer

export const SortOrderSchema = type("'ASC' | 'DESC'")

export type SortOrder = typeof SortOrderSchema.infer

export const SortConditionSchema = type({
  Name: type(ListDomainsAttributeNameSchema).and(
    type('unknown').describe(
      'Field to be used for sorting the list of domains. It can be either the name or the expiration for a domain. Note that if <code>filterCondition</code> is used in the same <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains__ListDomains.html">ListDomains</a> call, the field used for sorting has to be the same as the field used for filtering.',
    ),
  ),
  SortOrder: type(SortOrderSchema).and(
    type('unknown').describe(
      'The sort order for a list of domains. Either ascending (ASC) or descending (DES).',
    ),
  ),
}).describe('Information for sorting a list of domains.')

export type SortCondition = typeof SortConditionSchema.infer

export const PageMaxItemsSchema = type('number.integer <= 100')

export type PageMaxItems = typeof PageMaxItemsSchema.infer

export const ListDomainsRequestSchema = type({
  'FilterConditions?': type(FilterConditionsSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the filters applied during the <code>ListDomains</code> request. The filter conditions can include domain name and domain expiration.',
    ),
  ),
  'SortCondition?': type(SortConditionSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the requested ordering of domains in the returned list.',
    ),
  ),
  'Marker?': type(PageMarkerSchema).and(
    type('unknown').describe(
      '<p>For an initial request for a list of domains, omit this element. If the number of domains that are associated with the current Amazon Web Services account is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional domains. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element.</p> <p>Constraints: The marker must match the value specified in the previous request.</p>',
    ),
  ),
  'MaxItems?': type(PageMaxItemsSchema).and(
    type('unknown').describe('<p>Number of domains to be returned.</p> <p>Default: 20</p>'),
  ),
}).describe('The ListDomains request includes the following elements.')

export type ListDomainsRequest = typeof ListDomainsRequestSchema.infer

export const OperationSummarySchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe('Identifier returned to track the requested action.'),
  ),
  'Status?': type(OperationStatusSchema).and(
    type('unknown').describe('The current status of the requested operation in the system.'),
  ),
  'Type?': type(OperationTypeSchema).and(type('unknown').describe('Type of the action requested.')),
  'SubmittedDate?': type(TimestampSchema).and(
    type('unknown').describe('The date when the request was submitted.'),
  ),
  'DomainName?': type(DomainNameSchema).and(type('unknown').describe(' Name of the domain. ')),
  'Message?': type(ErrorMessageSchema).and(
    type('unknown').describe(' Message about the operation. '),
  ),
  'StatusFlag?': type(StatusFlagSchema).and(
    type('unknown').describe(
      '<p> Automatically checks whether there are no outstanding operations on domains that need customer attention. </p> <p> Valid values are:</p> <ul> <li> <p> <code>PENDING_ACCEPTANCE</code>: The operation is waiting for acceptance from the account that is receiving the domain.</p> </li> <li> <p> <code>PENDING_CUSTOMER_ACTION</code>: The operation is waiting for customer action, for example, returning an email.</p> </li> <li> <p> <code>PENDING_AUTHORIZATION</code>: The operation is waiting for the form of authorization. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ResendOperationAuthorization.html">ResendOperationAuthorization</a>.</p> </li> <li> <p> <code>PENDING_PAYMENT_VERIFICATION</code>: The operation is waiting for the payment method to validate.</p> </li> <li> <p> <code>PENDING_SUPPORT_CASE</code>: The operation includes a support case and is waiting for its resolution.</p> </li> </ul>',
    ),
  ),
  'LastUpdatedDate?': type(TimestampSchema).and(
    type('unknown').describe(
      ' The date when the last change was made in Unix time format and Coordinated Universal Time (UTC). ',
    ),
  ),
}).describe('OperationSummary includes the following elements.')

export type OperationSummary = typeof OperationSummarySchema.infer

export const OperationSummaryListSchema = type(OperationSummarySchema).array()

export type OperationSummaryList = typeof OperationSummaryListSchema.infer

export const ListOperationsResponseSchema = type({
  'Operations?': type(OperationSummaryListSchema).and(
    type('unknown').describe('Lists summaries of the operations.'),
  ),
  'NextPageMarker?': type(PageMarkerSchema).and(
    type('unknown').describe(
      'If there are more operations than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>.',
    ),
  ),
}).describe('The ListOperations response includes the following elements.')

export type ListOperationsResponse = typeof ListOperationsResponseSchema.infer

export const OperationStatusListSchema = type(type(OperationStatusSchema).array()).and(
  type('unknown[] <= 5'),
)

export type OperationStatusList = typeof OperationStatusListSchema.infer

export const OperationTypeListSchema = type(type(OperationTypeSchema).array()).and(
  type('unknown[] <= 18'),
)

export type OperationTypeList = typeof OperationTypeListSchema.infer

export const ListOperationsSortAttributeNameSchema = type("'SubmittedDate'")

export type ListOperationsSortAttributeName = typeof ListOperationsSortAttributeNameSchema.infer

export const ListOperationsRequestSchema = type({
  'SubmittedSince?': type(TimestampSchema).and(
    type('unknown').describe(
      'An optional parameter that lets you get information about all the operations that you submitted after a specified date and time. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
    ),
  ),
  'Marker?': type(PageMarkerSchema).and(
    type('unknown').describe(
      'For an initial request for a list of operations, omit this element. If the number of operations that are not yet complete is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional operations. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element.',
    ),
  ),
  'MaxItems?': type(PageMaxItemsSchema).and(
    type('unknown').describe('<p>Number of domains to be returned.</p> <p>Default: 20</p>'),
  ),
  'Status?': type(OperationStatusListSchema).and(
    type('unknown').describe(' The status of the operations. '),
  ),
  'Type?': type(OperationTypeListSchema).and(
    type('unknown').describe(' An arrays of the domains operation types. '),
  ),
  'SortBy?': type(ListOperationsSortAttributeNameSchema).and(
    type('unknown').describe(' The sort type for returned values. '),
  ),
  'SortOrder?': type(SortOrderSchema).and(
    type('unknown').describe(
      ' The sort order ofr returned values, either ascending or descending. ',
    ),
  ),
}).describe('The ListOperations request includes the following elements.')

export type ListOperationsRequest = typeof ListOperationsRequestSchema.infer

export const DomainPriceNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DomainPriceName = typeof DomainPriceNameSchema.infer

export const PriceSchema = type('number')

export type Price = typeof PriceSchema.infer

export const CurrencySchema = type('string').narrow(
  (data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'),
)

export type Currency = typeof CurrencySchema.infer

export const PriceWithCurrencySchema = type({
  Price: type(PriceSchema).and(
    type('unknown').describe('The price of a domain, in a specific currency.'),
  ),
  Currency: type(CurrencySchema).and(type('unknown').describe('The currency specifier.')),
}).describe('Currency-specific price information.')

export type PriceWithCurrency = typeof PriceWithCurrencySchema.infer

export const DomainPriceSchema = type({
  'Name?': type(DomainPriceNameSchema).and(
    type('unknown').describe('The name of the TLD for which the prices apply.'),
  ),
  'RegistrationPrice?': type(PriceWithCurrencySchema).and(
    type('unknown').describe('The price for domain registration with Route 53.'),
  ),
  'TransferPrice?': type(PriceWithCurrencySchema).and(
    type('unknown').describe('The price for transferring the domain registration to Route 53.'),
  ),
  'RenewalPrice?': type(PriceWithCurrencySchema).and(
    type('unknown').describe('The price for renewing domain registration with Route 53.'),
  ),
  'ChangeOwnershipPrice?': type(PriceWithCurrencySchema).and(
    type('unknown').describe('The price for changing domain ownership.'),
  ),
  'RestorationPrice?': type(PriceWithCurrencySchema).and(
    type('unknown').describe('The price for restoring the domain with Route 53.'),
  ),
}).describe('Information about the domain price associated with a TLD.')

export type DomainPrice = typeof DomainPriceSchema.infer

export const DomainPriceListSchema = type(DomainPriceSchema).array()

export type DomainPriceList = typeof DomainPriceListSchema.infer

export const ListPricesResponseSchema = type({
  'Prices?': type(DomainPriceListSchema).and(
    type('unknown').describe(
      'A complex type that includes all the pricing information. If you specify a TLD, this array contains only the pricing for that TLD.',
    ),
  ),
  'NextPageMarker?': type(PageMarkerSchema).and(
    type('unknown').describe(
      "<p>If there are more prices than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>. </p> <p>Used only for all TLDs. If you specify a TLD, don't specify a <code>NextPageMarker</code>.</p>",
    ),
  ),
})

export type ListPricesResponse = typeof ListPricesResponseSchema.infer

export const TldNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type TldName = typeof TldNameSchema.infer

export const ListPricesRequestSchema = type({
  'Tld?': type(TldNameSchema).and(
    type('unknown').describe(
      '<p>The TLD for which you want to receive the pricing information. For example. <code>.net</code>.</p> <p>If a <code>Tld</code> value is not provided, a list of prices for all TLDs supported by Route 53 is returned.</p>',
    ),
  ),
  'Marker?': type(PageMarkerSchema).and(
    type('unknown').describe(
      "<p>For an initial request for a list of prices, omit this element. If the number of prices that are not yet complete is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional prices. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element. </p> <p>Used only for all TLDs. If you specify a TLD, don't specify a <code>Marker</code>.</p>",
    ),
  ),
  'MaxItems?': type(PageMaxItemsSchema).and(
    type('unknown').describe(
      "<p>Number of <code>Prices</code> to be returned.</p> <p>Used only for all TLDs. If you specify a TLD, don't specify a <code>MaxItems</code>.</p>",
    ),
  ),
})

export type ListPricesRequest = typeof ListPricesRequestSchema.infer

export const TagValueSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(
    type('unknown').describe(
      '<p>The key (name) of a tag.</p> <p>Valid values: A-Z, a-z, 0-9, space, ".:/=+\\-@"</p> <p>Constraints: Each key can be 1-128 characters long.</p>',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      '<p>The value of a tag.</p> <p>Valid values: A-Z, a-z, 0-9, space, ".:/=+\\-@"</p> <p>Constraints: Each value can be 0-256 characters long.</p>',
    ),
  ),
}).describe('Each tag includes the following elements.')

export type Tag = typeof TagSchema.infer

export const TagListSchema = type(TagSchema).array()

export type TagList = typeof TagListSchema.infer

export const ListTagsForDomainResponseSchema = type({
  'TagList?': type(TagListSchema).and(
    type('unknown').describe('A list of the tags that are associated with the specified domain.'),
  ),
}).describe('The ListTagsForDomain response includes the following elements.')

export type ListTagsForDomainResponse = typeof ListTagsForDomainResponseSchema.infer

export const ListTagsForDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The domain for which you want to get a list of tags.'),
  ),
}).describe('The ListTagsForDomainRequest includes the following elements.')

export type ListTagsForDomainRequest = typeof ListTagsForDomainRequestSchema.infer

export const LabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Label = typeof LabelSchema.infer

export const PushDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(type('unknown').describe(' Name of the domain. ')),
  Target: type(LabelSchema).and(type('unknown').describe(' New IPS tag for the domain. ')),
})

export type PushDomainRequest = typeof PushDomainRequestSchema.infer

export const RegisterDomainResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
    ),
  ),
}).describe('The RegisterDomain response includes the following element.')

export type RegisterDomainResponse = typeof RegisterDomainResponseSchema.infer

export const DurationInYearsSchema = type('number.integer >= 1 & number.integer <= 10')

export type DurationInYears = typeof DurationInYearsSchema.infer

export const RegisterDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      '<p>The domain name that you want to register. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul> <p>Internationalized domain names are not supported for some top-level domains. To determine whether the TLD that you want to use supports internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html#domain-name-format-idns">Formatting Internationalized Domain Names</a>. </p>',
    ),
  ),
  'IdnLangCode?': type(LangCodeSchema).and(type('unknown').describe('Reserved for future use.')),
  DurationInYears: type(DurationInYearsSchema).and(
    type('unknown').describe(
      '<p>The number of years that you want to register the domain for. Domains are registered for a minimum of one year. The maximum period depends on the top-level domain. For the range of valid values for your domain, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Default: 1</p>',
    ),
  ),
  'AutoRenew?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the domain will be automatically renewed (<code>true</code>) or not (<code>false</code>). Auto renewal only takes effect after the account is charged.</p> <p>Default: <code>true</code> </p>',
    ),
  ),
  AdminContact: type(ContactDetailSchema).and(
    type('unknown').describe(
      'Provides detailed contact information. For information about the values that you specify for each element, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ContactDetail.html">ContactDetail</a>.',
    ),
  ),
  RegistrantContact: type(ContactDetailSchema).and(
    type('unknown').describe(
      'Provides detailed contact information. For information about the values that you specify for each element, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ContactDetail.html">ContactDetail</a>.',
    ),
  ),
  TechContact: type(ContactDetailSchema).and(
    type('unknown').describe(
      'Provides detailed contact information. For information about the values that you specify for each element, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ContactDetail.html">ContactDetail</a>.',
    ),
  ),
  'PrivacyProtectAdminContact?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the admin contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
    ),
  ),
  'PrivacyProtectRegistrantContact?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (the domain owner).</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
    ),
  ),
  'PrivacyProtectTechContact?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the technical contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
    ),
  ),
}).describe('The RegisterDomain request includes the following elements.')

export type RegisterDomainRequest = typeof RegisterDomainRequestSchema.infer

export const RejectDomainTransferFromAnotherAwsAccountResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      "The identifier that <code>TransferDomainToAnotherAwsAccount</code> returned to track the progress of the request. Because the transfer request was rejected, the value is no longer valid, and you can't use <code>GetOperationDetail</code> to query the operation status.",
    ),
  ),
}).describe(
  'The RejectDomainTransferFromAnotherAwsAccount response includes the following element.',
)

export type RejectDomainTransferFromAnotherAwsAccountResponse =
  typeof RejectDomainTransferFromAnotherAwsAccountResponseSchema.infer

export const RejectDomainTransferFromAnotherAwsAccountRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that was specified when another Amazon Web Services account submitted a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a> request. ',
    ),
  ),
}).describe('The RejectDomainTransferFromAnotherAwsAccount request includes the following element.')

export type RejectDomainTransferFromAnotherAwsAccountRequest =
  typeof RejectDomainTransferFromAnotherAwsAccountRequestSchema.infer

export const RenewDomainResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
    ),
  ),
})

export type RenewDomainResponse = typeof RenewDomainResponseSchema.infer

export const CurrentExpiryYearSchema = type('number.integer')

export type CurrentExpiryYear = typeof CurrentExpiryYearSchema.infer

export const RenewDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain that you want to renew.'),
  ),
  'DurationInYears?': type(DurationInYearsSchema).and(
    type('unknown').describe(
      '<p>The number of years that you want to renew the domain for. The maximum number of years depends on the top-level domain. For the range of valid values for your domain, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Default: 1</p>',
    ),
  ),
  CurrentExpiryYear: type(CurrentExpiryYearSchema).and(
    type('unknown').describe(
      'The year when the registration for the domain is set to expire. This value must match the current expiration date for the domain.',
    ),
  ),
}).describe(
  'A <code>RenewDomain</code> request includes the number of years that you want to renew for and the current expiration year.',
)

export type RenewDomainRequest = typeof RenewDomainRequestSchema.infer

export const ResendContactReachabilityEmailResponseSchema = type({
  'domainName?': type(DomainNameSchema).and(
    type('unknown').describe('The domain name for which you requested a confirmation email.'),
  ),
  'emailAddress?': type(EmailSchema).and(
    type('unknown').describe(
      'The email address for the registrant contact at the time that we sent the verification email.',
    ),
  ),
  'isAlreadyVerified?': type(BooleanSchema).and(
    type('unknown').describe(
      " <code>True</code> if the email address for the registrant contact has already been verified, and <code>false</code> otherwise. If the email address has already been verified, we don't send another confirmation email.",
    ),
  ),
})

export type ResendContactReachabilityEmailResponse =
  typeof ResendContactReachabilityEmailResponseSchema.infer

export const ResendContactReachabilityEmailRequestSchema = type({
  'domainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain for which you want Route 53 to resend a confirmation email to the registrant contact.',
    ),
  ),
})

export type ResendContactReachabilityEmailRequest =
  typeof ResendContactReachabilityEmailRequestSchema.infer

export const ResendOperationAuthorizationRequestSchema = type({
  OperationId: type(OperationIdSchema).and(type('unknown').describe(' Operation ID. ')),
})

export type ResendOperationAuthorizationRequest =
  typeof ResendOperationAuthorizationRequestSchema.infer

export const RetrieveDomainAuthCodeResponseSchema = type({
  'AuthCode?': type(DomainAuthCodeSchema).and(
    type('unknown').describe('The authorization code for the domain.'),
  ),
}).describe('The RetrieveDomainAuthCode response includes the following element.')

export type RetrieveDomainAuthCodeResponse = typeof RetrieveDomainAuthCodeResponseSchema.infer

export const RetrieveDomainAuthCodeRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that you want to get an authorization code for.',
    ),
  ),
}).describe(
  'A request for the authorization code for the specified domain. To transfer a domain to another registrar, you provide this value to the new registrar.',
)

export type RetrieveDomainAuthCodeRequest = typeof RetrieveDomainAuthCodeRequestSchema.infer

export const TransferDomainResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
    ),
  ),
}).describe('The TransferDomain response includes the following element.')

export type TransferDomainResponse = typeof TransferDomainResponseSchema.infer

export const TransferDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      '<p>The name of the domain that you want to transfer to Route 53. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul>',
    ),
  ),
  'IdnLangCode?': type(LangCodeSchema).and(type('unknown').describe('Reserved for future use.')),
  DurationInYears: type(DurationInYearsSchema).and(
    type('unknown').describe(
      '<p>The number of years that you want to register the domain for. Domains are registered for a minimum of one year. The maximum period depends on the top-level domain.</p> <p>Default: 1</p>',
    ),
  ),
  'Nameservers?': type(NameserverListSchema).and(
    type('unknown').describe('Contains details for the host and glue IP addresses.'),
  ),
  'AuthCode?': type(DomainAuthCodeSchema).and(
    type('unknown').describe(
      'The authorization code for the domain. You get this value from the current registrar.',
    ),
  ),
  'AutoRenew?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Indicates whether the domain will be automatically renewed (true) or not (false). Auto renewal only takes effect after the account is charged.</p> <p>Default: true</p>',
    ),
  ),
  AdminContact: type(ContactDetailSchema).and(
    type('unknown').describe('Provides detailed contact information.'),
  ),
  RegistrantContact: type(ContactDetailSchema).and(
    type('unknown').describe('Provides detailed contact information.'),
  ),
  TechContact: type(ContactDetailSchema).and(
    type('unknown').describe('Provides detailed contact information.'),
  ),
  'PrivacyProtectAdminContact?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the admin contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
    ),
  ),
  'PrivacyProtectRegistrantContact?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (domain owner).</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
    ),
  ),
  'PrivacyProtectTechContact?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the technical contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
    ),
  ),
}).describe('The TransferDomain request includes the following elements.')

export type TransferDomainRequest = typeof TransferDomainRequestSchema.infer

export const TransferDomainToAnotherAwsAccountResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
    ),
  ),
  'Password?': type(StringSchema).and(
    type('unknown').describe(
      'To finish transferring a domain to another Amazon Web Services account, the account that the domain is being transferred to must submit an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AcceptDomainTransferFromAnotherAwsAccount.html">AcceptDomainTransferFromAnotherAwsAccount</a> request. The request must include the value of the <code>Password</code> element that was returned in the <code>TransferDomainToAnotherAwsAccount</code> response.',
    ),
  ),
}).describe(
  'The <code>TransferDomainToAnotherAwsAccount</code> response includes the following elements.',
)

export type TransferDomainToAnotherAwsAccountResponse =
  typeof TransferDomainToAnotherAwsAccountResponseSchema.infer

export const AccountIdSchema = type('string')
  .and(/^(\d{12})$/)
  .narrow((data, ctx) => [...data].length === 12 || ctx.mustBe('exactly 12 characters'))

export type AccountId = typeof AccountIdSchema.infer

export const TransferDomainToAnotherAwsAccountRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that you want to transfer from the current Amazon Web Services account to another account.',
    ),
  ),
  AccountId: type(AccountIdSchema).and(
    type('unknown').describe(
      'The account ID of the Amazon Web Services account that you want to transfer the domain to, for example, <code>111122223333</code>.',
    ),
  ),
}).describe('The TransferDomainToAnotherAwsAccount request includes the following elements.')

export type TransferDomainToAnotherAwsAccountRequest =
  typeof TransferDomainToAnotherAwsAccountRequestSchema.infer

export const UpdateDomainContactResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
    ),
  ),
}).describe('The UpdateDomainContact response includes the following element.')

export type UpdateDomainContactResponse = typeof UpdateDomainContactResponseSchema.infer

export const ConsentSchema = type({
  MaxPrice: type(PriceSchema).and(
    type('unknown').describe(' Maximum amount the customer agreed to accept. '),
  ),
  Currency: type(CurrencySchema).and(
    type('unknown').describe(' Currency for the <code>MaxPrice</code>. '),
  ),
}).describe(" Customer's consent for the owner change request. ")

export type Consent = typeof ConsentSchema.infer

export const UpdateDomainContactRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that you want to update contact information for.',
    ),
  ),
  'AdminContact?': type(ContactDetailSchema).and(
    type('unknown').describe('Provides detailed contact information.'),
  ),
  'RegistrantContact?': type(ContactDetailSchema).and(
    type('unknown').describe('Provides detailed contact information.'),
  ),
  'TechContact?': type(ContactDetailSchema).and(
    type('unknown').describe('Provides detailed contact information.'),
  ),
  'Consent?': type(ConsentSchema).and(
    type('unknown').describe(" Customer's consent for the owner change request. "),
  ),
}).describe('The UpdateDomainContact request includes the following elements.')

export type UpdateDomainContactRequest = typeof UpdateDomainContactRequestSchema.infer

export const UpdateDomainContactPrivacyResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'Identifier for tracking the progress of the request. To use this ID to query the operation status, use GetOperationDetail.',
    ),
  ),
}).describe('The UpdateDomainContactPrivacy response includes the following element.')

export type UpdateDomainContactPrivacyResponse =
  typeof UpdateDomainContactPrivacyResponseSchema.infer

export const UpdateDomainContactPrivacyRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that you want to update the privacy setting for.',
    ),
  ),
  'AdminPrivacy?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the admin contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note>',
    ),
  ),
  'RegistrantPrivacy?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (domain owner).</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note>',
    ),
  ),
  'TechPrivacy?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the technical contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note>',
    ),
  ),
}).describe('The UpdateDomainContactPrivacy request includes the following elements.')

export type UpdateDomainContactPrivacyRequest = typeof UpdateDomainContactPrivacyRequestSchema.infer

export const UpdateDomainNameserversResponseSchema = type({
  'OperationId?': type(OperationIdSchema).and(
    type('unknown').describe(
      'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
    ),
  ),
}).describe('The UpdateDomainNameservers response includes the following element.')

export type UpdateDomainNameserversResponse = typeof UpdateDomainNameserversResponseSchema.infer

export const FIAuthKeySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type FIAuthKey = typeof FIAuthKeySchema.infer

export const UpdateDomainNameserversRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The name of the domain that you want to change name servers for.'),
  ),
  'FIAuthKey?': type(FIAuthKeySchema).and(
    type('unknown').describe('The authorization key for .fi domains'),
  ),
  Nameservers: type(NameserverListSchema).and(
    type('unknown').describe('A list of new name servers for the domain.'),
  ),
}).describe(
  '<p>Replaces the current set of name servers for the domain with the specified set of name servers. If you use Amazon Route 53 as your DNS service, specify the four name servers in the delegation set for the hosted zone for the domain.</p> <p>If successful, this operation returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email. </p>',
)

export type UpdateDomainNameserversRequest = typeof UpdateDomainNameserversRequestSchema.infer

export const UpdateTagsForDomainResponseSchema = type({})

export type UpdateTagsForDomainResponse = typeof UpdateTagsForDomainResponseSchema.infer

export const UpdateTagsForDomainRequestSchema = type({
  DomainName: type(DomainNameSchema).and(
    type('unknown').describe('The domain for which you want to add or update tags.'),
  ),
  'TagsToUpdate?': type(TagListSchema).and(
    type('unknown').describe(
      'A list of the tag keys and values that you want to add or update. If you specify a key that already exists, the corresponding value will be replaced.',
    ),
  ),
}).describe('The UpdateTagsForDomainRequest includes the following elements.')

export type UpdateTagsForDomainRequest = typeof UpdateTagsForDomainRequestSchema.infer

export const InvoiceIdSchema = type('string')

export type InvoiceId = typeof InvoiceIdSchema.infer

export const BillingRecordSchema = type({
  'DomainName?': type(DomainNameSchema).and(
    type('unknown').describe(
      'The name of the domain that the billing record applies to. If the domain name contains characters other than a-z, 0-9, and - (hyphen), such as an internationalized domain name, then this value is in Punycode. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html">DNS Domain Name Format</a> in the <i>Amazon Route 53 Developer Guide</i>.',
    ),
  ),
  'Operation?': type(OperationTypeSchema).and(
    type('unknown').describe('The operation that you were charged for.'),
  ),
  'InvoiceId?': type(InvoiceIdSchema).and(
    type('unknown').describe('The ID of the invoice that is associated with the billing record.'),
  ),
  'BillDate?': type(TimestampSchema).and(
    type('unknown').describe('The date that the operation was billed, in Unix format.'),
  ),
  'Price?': type(PriceSchema).and(
    type('unknown').describe(
      '<p>The price that you were charged for the operation, in US dollars.</p> <p>Example value: 12.0</p>',
    ),
  ),
}).describe('Information for one billing record.')

export type BillingRecord = typeof BillingRecordSchema.infer

export const BillingRecordsSchema = type(BillingRecordSchema).array()

export type BillingRecords = typeof BillingRecordsSchema.infer

export const ViewBillingResponseSchema = type({
  'NextPageMarker?': type(PageMarkerSchema).and(
    type('unknown').describe(
      'If there are more billing records than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>.',
    ),
  ),
  'BillingRecords?': type(BillingRecordsSchema).and(
    type('unknown').describe('A summary of billing records.'),
  ),
}).describe('The ViewBilling response includes the following elements.')

export type ViewBillingResponse = typeof ViewBillingResponseSchema.infer

export const ViewBillingRequestSchema = type({
  'Start?': type(TimestampSchema).and(
    type('unknown').describe(
      'The beginning date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
    ),
  ),
  'End?': type(TimestampSchema).and(
    type('unknown').describe(
      'The end date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
    ),
  ),
  'Marker?': type(PageMarkerSchema).and(
    type('unknown').describe(
      '<p>For an initial request for a list of billing records, omit this element. If the number of billing records that are associated with the current Amazon Web Services account during the specified period is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional billing records. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element. </p> <p>Constraints: The marker must match the value of <code>NextPageMarker</code> that was returned in the previous response.</p>',
    ),
  ),
  'MaxItems?': type(PageMaxItemsSchema).and(
    type('unknown').describe(
      '<p>The number of billing records to be returned.</p> <p>Default: 20</p>',
    ),
  ),
}).describe('The ViewBilling request includes the following elements.')

export type ViewBillingRequest = typeof ViewBillingRequestSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount'",
      })['~standard'],
    },
    json: { '~standard': AcceptDomainTransferFromAnotherAwsAccountRequestSchema['~standard'] },
    response: { '~standard': AcceptDomainTransferFromAnotherAwsAccountResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.AssociateDelegationSignerToDomain'",
      })['~standard'],
    },
    json: { '~standard': AssociateDelegationSignerToDomainRequestSchema['~standard'] },
    response: { '~standard': AssociateDelegationSignerToDomainResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount'",
      })['~standard'],
    },
    json: { '~standard': CancelDomainTransferToAnotherAwsAccountRequestSchema['~standard'] },
    response: { '~standard': CancelDomainTransferToAnotherAwsAccountResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.CheckDomainAvailability'",
    })['~standard'],
  },
  json: { '~standard': CheckDomainAvailabilityRequestSchema['~standard'] },
  response: { '~standard': CheckDomainAvailabilityResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.CheckDomainTransferability'",
      })['~standard'],
    },
    json: { '~standard': CheckDomainTransferabilityRequestSchema['~standard'] },
    response: { '~standard': CheckDomainTransferabilityResponseSchema['~standard'] },
  },
)

export const postXAmzTargetRoute53DomainsV20140515DeleteDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.DeleteDomain'",
    })['~standard'],
  },
  json: { '~standard': DeleteDomainRequestSchema['~standard'] },
  response: { '~standard': DeleteDomainResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515DeleteTagsForDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.DeleteTagsForDomain'",
    })['~standard'],
  },
  json: { '~standard': DeleteTagsForDomainRequestSchema['~standard'] },
  response: { '~standard': DeleteTagsForDomainResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.DisableDomainAutoRenew'",
    })['~standard'],
  },
  json: { '~standard': DisableDomainAutoRenewRequestSchema['~standard'] },
  response: { '~standard': DisableDomainAutoRenewResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515DisableDomainTransferLockHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.DisableDomainTransferLock'",
    })['~standard'],
  },
  json: { '~standard': DisableDomainTransferLockRequestSchema['~standard'] },
  response: { '~standard': DisableDomainTransferLockResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.DisassociateDelegationSignerFromDomain'",
      })['~standard'],
    },
    json: { '~standard': DisassociateDelegationSignerFromDomainRequestSchema['~standard'] },
    response: { '~standard': DisassociateDelegationSignerFromDomainResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.EnableDomainAutoRenew'",
    })['~standard'],
  },
  json: { '~standard': EnableDomainAutoRenewRequestSchema['~standard'] },
  response: { '~standard': EnableDomainAutoRenewResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515EnableDomainTransferLockHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.EnableDomainTransferLock'",
    })['~standard'],
  },
  json: { '~standard': EnableDomainTransferLockRequestSchema['~standard'] },
  response: { '~standard': EnableDomainTransferLockResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.GetContactReachabilityStatus'",
      })['~standard'],
    },
    json: { '~standard': GetContactReachabilityStatusRequestSchema['~standard'] },
    response: { '~standard': GetContactReachabilityStatusResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53DomainsV20140515GetDomainDetailHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.GetDomainDetail'",
    })['~standard'],
  },
  json: { '~standard': GetDomainDetailRequestSchema['~standard'] },
  response: { '~standard': GetDomainDetailResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515GetDomainSuggestionsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.GetDomainSuggestions'",
    })['~standard'],
  },
  json: { '~standard': GetDomainSuggestionsRequestSchema['~standard'] },
  response: { '~standard': GetDomainSuggestionsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515GetOperationDetailHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.GetOperationDetail'",
    })['~standard'],
  },
  json: { '~standard': GetOperationDetailRequestSchema['~standard'] },
  response: { '~standard': GetOperationDetailResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515ListDomainsHandler = defineHandler({
  query: { '~standard': type({ 'MaxItems?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.ListDomains'",
    })['~standard'],
  },
  json: { '~standard': ListDomainsRequestSchema['~standard'] },
  response: { '~standard': ListDomainsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515ListOperationsHandler = defineHandler({
  query: { '~standard': type({ 'MaxItems?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.ListOperations'",
    })['~standard'],
  },
  json: { '~standard': ListOperationsRequestSchema['~standard'] },
  response: { '~standard': ListOperationsResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515ListPricesHandler = defineHandler({
  query: { '~standard': type({ 'MaxItems?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.ListPrices'",
    })['~standard'],
  },
  json: { '~standard': ListPricesRequestSchema['~standard'] },
  response: { '~standard': ListPricesResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515ListTagsForDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.ListTagsForDomain'",
    })['~standard'],
  },
  json: { '~standard': ListTagsForDomainRequestSchema['~standard'] },
  response: { '~standard': ListTagsForDomainResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515PushDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.PushDomain'",
    })['~standard'],
  },
  json: { '~standard': PushDomainRequestSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515RegisterDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.RegisterDomain'",
    })['~standard'],
  },
  json: { '~standard': RegisterDomainRequestSchema['~standard'] },
  response: { '~standard': RegisterDomainResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount'",
      })['~standard'],
    },
    json: { '~standard': RejectDomainTransferFromAnotherAwsAccountRequestSchema['~standard'] },
    response: { '~standard': RejectDomainTransferFromAnotherAwsAccountResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53DomainsV20140515RenewDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.RenewDomain'",
    })['~standard'],
  },
  json: { '~standard': RenewDomainRequestSchema['~standard'] },
  response: { '~standard': RenewDomainResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.ResendContactReachabilityEmail'",
      })['~standard'],
    },
    json: { '~standard': ResendContactReachabilityEmailRequestSchema['~standard'] },
    response: { '~standard': ResendContactReachabilityEmailResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.ResendOperationAuthorization'",
      })['~standard'],
    },
    json: { '~standard': ResendOperationAuthorizationRequestSchema['~standard'] },
  })

export const postXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.RetrieveDomainAuthCode'",
    })['~standard'],
  },
  json: { '~standard': RetrieveDomainAuthCodeRequestSchema['~standard'] },
  response: { '~standard': RetrieveDomainAuthCodeResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515TransferDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.TransferDomain'",
    })['~standard'],
  },
  json: { '~standard': TransferDomainRequestSchema['~standard'] },
  response: { '~standard': TransferDomainResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountHandler =
  defineHandler({
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.TransferDomainToAnotherAwsAccount'",
      })['~standard'],
    },
    json: { '~standard': TransferDomainToAnotherAwsAccountRequestSchema['~standard'] },
    response: { '~standard': TransferDomainToAnotherAwsAccountResponseSchema['~standard'] },
  })

export const postXAmzTargetRoute53DomainsV20140515UpdateDomainContactHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.UpdateDomainContact'",
    })['~standard'],
  },
  json: { '~standard': UpdateDomainContactRequestSchema['~standard'] },
  response: { '~standard': UpdateDomainContactResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyHandler = defineHandler(
  {
    header: {
      '~standard': type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'Route53Domains_v20140515.UpdateDomainContactPrivacy'",
      })['~standard'],
    },
    json: { '~standard': UpdateDomainContactPrivacyRequestSchema['~standard'] },
    response: { '~standard': UpdateDomainContactPrivacyResponseSchema['~standard'] },
  },
)

export const postXAmzTargetRoute53DomainsV20140515UpdateDomainNameserversHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.UpdateDomainNameservers'",
    })['~standard'],
  },
  json: { '~standard': UpdateDomainNameserversRequestSchema['~standard'] },
  response: { '~standard': UpdateDomainNameserversResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515UpdateTagsForDomainHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.UpdateTagsForDomain'",
    })['~standard'],
  },
  json: { '~standard': UpdateTagsForDomainRequestSchema['~standard'] },
  response: { '~standard': UpdateTagsForDomainResponseSchema['~standard'] },
})

export const postXAmzTargetRoute53DomainsV20140515ViewBillingHandler = defineHandler({
  query: { '~standard': type({ 'MaxItems?': 'string', 'Marker?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Domains_v20140515.ViewBilling'",
    })['~standard'],
  },
  json: { '~standard': ViewBillingRequestSchema['~standard'] },
  response: { '~standard': ViewBillingResponseSchema['~standard'] },
})
