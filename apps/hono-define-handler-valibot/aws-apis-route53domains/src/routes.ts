import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OperationIdSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type OperationId = v.InferOutput<typeof OperationIdSchema>

export const AcceptDomainTransferFromAnotherAwsAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The AcceptDomainTransferFromAnotherAwsAccount response includes the following element.',
  ),
)

export type AcceptDomainTransferFromAnotherAwsAccountResponse = v.InferOutput<
  typeof AcceptDomainTransferFromAnotherAwsAccountResponseSchema
>

export const DomainNameSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type DomainName = v.InferOutput<typeof DomainNameSchema>

export const StringSchema = v.string()

export type String = v.InferOutput<typeof StringSchema>

export const AcceptDomainTransferFromAnotherAwsAccountRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the domain that was specified when another Amazon Web Services account submitted a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a> request. ',
        ),
      ),
    ]),
    Password: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The password that was returned by the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a> request. ',
        ),
      ),
    ]),
  }),
  v.description(
    'The AcceptDomainTransferFromAnotherAwsAccount request includes the following elements.',
  ),
)

export type AcceptDomainTransferFromAnotherAwsAccountRequest = v.InferOutput<
  typeof AcceptDomainTransferFromAnotherAwsAccountRequestSchema
>

export const InvalidInputSchema = v.any()

export type InvalidInput = v.InferOutput<typeof InvalidInputSchema>

export const OperationLimitExceededSchema = v.any()

export type OperationLimitExceeded = v.InferOutput<typeof OperationLimitExceededSchema>

export const DomainLimitExceededSchema = v.any()

export type DomainLimitExceeded = v.InferOutput<typeof DomainLimitExceededSchema>

export const UnsupportedTLDSchema = v.any()

export type UnsupportedTLD = v.InferOutput<typeof UnsupportedTLDSchema>

export const AssociateDelegationSignerToDomainResponseSchema = v.partial(
  v.object({
    OperationId: v.intersect([
      OperationIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        ),
      ),
    ]),
  }),
)

export type AssociateDelegationSignerToDomainResponse = v.InferOutput<
  typeof AssociateDelegationSignerToDomainResponseSchema
>

export const NullableIntegerSchema = v.pipe(v.number(), v.integer())

export type NullableInteger = v.InferOutput<typeof NullableIntegerSchema>

export const DnssecPublicKeySchema = v.pipe(v.string(), v.maxCodePoints(32768))

export type DnssecPublicKey = v.InferOutput<typeof DnssecPublicKeySchema>

export const DnssecSigningAttributesSchema = v.pipe(
  v.partial(
    v.object({
      Algorithm: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(' Algorithm which was used to generate the digest from the public key. '),
        ),
      ]),
      Flags: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Defines the type of key. It can be either a KSK (key-signing-key, value 257) or ZSK (zone-signing-key, value 256). Using KSK is always encouraged. Only use ZSK if your DNS provider isn't Route 53 and you don’t have KSK available.</p> <p>If you have KSK and ZSK keys, always use KSK to create a delegations signer (DS) record. If you have ZSK keys only – use ZSK to create a DS record.</p>",
          ),
        ),
      ]),
      PublicKey: v.intersect([
        DnssecPublicKeySchema,
        v.pipe(
          v.any(),
          v.description(
            ' The base64-encoded public key part of the key pair that is passed to the registry. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'Information about a delegation signer (DS) record that was created in the registry by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>. ',
  ),
)

export type DnssecSigningAttributes = v.InferOutput<typeof DnssecSigningAttributesSchema>

export const AssociateDelegationSignerToDomainRequestSchema = v.object({
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('The name of the domain.')),
  ]),
  SigningAttributes: v.intersect([
    DnssecSigningAttributesSchema,
    v.pipe(
      v.any(),
      v.description(
        'The information about a key, including the algorithm, public key-value, and flags.',
      ),
    ),
  ]),
})

export type AssociateDelegationSignerToDomainRequest = v.InferOutput<
  typeof AssociateDelegationSignerToDomainRequestSchema
>

export const DuplicateRequestSchema = v.any()

export type DuplicateRequest = v.InferOutput<typeof DuplicateRequestSchema>

export const TLDRulesViolationSchema = v.any()

export type TLDRulesViolation = v.InferOutput<typeof TLDRulesViolationSchema>

export const DnssecLimitExceededSchema = v.any()

export type DnssecLimitExceeded = v.InferOutput<typeof DnssecLimitExceededSchema>

export const CancelDomainTransferToAnotherAwsAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier that <code>TransferDomainToAnotherAwsAccount</code> returned to track the progress of the request. Because the transfer request was canceled, the value is no longer valid, and you can't use <code>GetOperationDetail</code> to query the operation status.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The <code>CancelDomainTransferToAnotherAwsAccount</code> response includes the following element.',
  ),
)

export type CancelDomainTransferToAnotherAwsAccountResponse = v.InferOutput<
  typeof CancelDomainTransferToAnotherAwsAccountResponseSchema
>

export const CancelDomainTransferToAnotherAwsAccountRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the domain for which you want to cancel the transfer to another Amazon Web Services account.',
        ),
      ),
    ]),
  }),
  v.description(
    'The CancelDomainTransferToAnotherAwsAccount request includes the following element.',
  ),
)

export type CancelDomainTransferToAnotherAwsAccountRequest = v.InferOutput<
  typeof CancelDomainTransferToAnotherAwsAccountRequestSchema
>

export const DomainAvailabilitySchema = v.picklist([
  'AVAILABLE',
  'AVAILABLE_RESERVED',
  'AVAILABLE_PREORDER',
  'UNAVAILABLE',
  'UNAVAILABLE_PREMIUM',
  'UNAVAILABLE_RESTRICTED',
  'RESERVED',
  'DONT_KNOW',
])

export type DomainAvailability = v.InferOutput<typeof DomainAvailabilitySchema>

export const CheckDomainAvailabilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      Availability: v.intersect([
        DomainAvailabilitySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Whether the domain name is available for registering.</p> <note> <p>You can register only domains designated as <code>AVAILABLE</code>.</p> </note> <p>Valid values:</p> <dl> <dt>AVAILABLE</dt> <dd> <p>The domain name is available.</p> </dd> <dt>AVAILABLE_RESERVED</dt> <dd> <p>The domain name is reserved under specific conditions.</p> </dd> <dt>AVAILABLE_PREORDER</dt> <dd> <p>The domain name is available and can be preordered.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>The TLD registry didn't reply with a definitive answer about whether the domain name is available. Route 53 can return this response for a variety of reasons, for example, the registry is performing maintenance. Try again later.</p> </dd> <dt>PENDING</dt> <dd> <p>The TLD registry didn't return a response in the expected amount of time. When the response is delayed, it usually takes just a few extra seconds. You can resubmit the request immediately.</p> </dd> <dt>RESERVED</dt> <dd> <p>The domain name has been reserved for another person or organization.</p> </dd> <dt>UNAVAILABLE</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_PREMIUM</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_RESTRICTED</dt> <dd> <p>The domain name is forbidden.</p> </dd> </dl>",
          ),
        ),
      ]),
    }),
  ),
  v.description('The CheckDomainAvailability response includes the following elements.'),
)

export type CheckDomainAvailabilityResponse = v.InferOutput<
  typeof CheckDomainAvailabilityResponseSchema
>

export const LangCodeSchema = v.pipe(v.string(), v.maxCodePoints(3))

export type LangCode = v.InferOutput<typeof LangCodeSchema>

export const CheckDomainAvailabilityRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the domain that you want to get availability for. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul> <p>Internationalized domain names are not supported for some top-level domains. To determine whether the TLD that you want to use supports internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html#domain-name-format-idns">Formatting Internationalized Domain Names</a>. </p>',
        ),
      ),
    ]),
    IdnLangCode: v.optional(
      v.intersect([LangCodeSchema, v.pipe(v.any(), v.description('Reserved for future use.'))]),
    ),
  }),
  v.description('The CheckDomainAvailability request contains the following elements.'),
)

export type CheckDomainAvailabilityRequest = v.InferOutput<
  typeof CheckDomainAvailabilityRequestSchema
>

export const TransferableSchema = v.pipe(
  v.picklist([
    'TRANSFERABLE',
    'UNTRANSFERABLE',
    'DONT_KNOW',
    'DOMAIN_IN_OWN_ACCOUNT',
    'DOMAIN_IN_ANOTHER_ACCOUNT',
    'PREMIUM_DOMAIN',
  ]),
  v.description(
    "<p>Whether the domain name can be transferred to Route 53.</p> <note> <p>You can transfer only domains that have a value of <code>TRANSFERABLE</code> or <code>Transferable</code>.</p> </note> <p>Valid values:</p> <dl> <dt>TRANSFERABLE</dt> <dd> <p>The domain name can be transferred to Route 53.</p> </dd> <dt>UNTRANSFERRABLE</dt> <dd> <p>The domain name can't be transferred to Route 53.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>Reserved for future use.</p> </dd> <dt>DOMAIN_IN_OWN_ACCOUNT</dt> <dd> <p>The domain already exists in the current Amazon Web Services account.</p> </dd> <dt>DOMAIN_IN_ANOTHER_ACCOUNT</dt> <dd> <p> the domain exists in another Amazon Web Services account.</p> </dd> <dt>PREMIUM_DOMAIN</dt> <dd> <p>Premium domain transfer is not supported.</p> </dd> </dl>",
  ),
)

export type Transferable = v.InferOutput<typeof TransferableSchema>

export const DomainTransferabilitySchema = v.pipe(
  v.partial(v.object({ Transferable: TransferableSchema })),
  v.description(
    'A complex type that contains information about whether the specified domain can be transferred to Route 53.',
  ),
)

export type DomainTransferability = v.InferOutput<typeof DomainTransferabilitySchema>

export const CheckDomainTransferabilityResponseSchema = v.pipe(
  v.partial(
    v.object({
      Transferability: v.intersect([
        DomainTransferabilitySchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about whether the specified domain can be transferred to Route 53.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The CheckDomainTransferability response includes the following elements.'),
)

export type CheckDomainTransferabilityResponse = v.InferOutput<
  typeof CheckDomainTransferabilityResponseSchema
>

export const DomainAuthCodeSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type DomainAuthCode = v.InferOutput<typeof DomainAuthCodeSchema>

export const CheckDomainTransferabilityRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the domain that you want to transfer to Route 53. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    AuthCode: v.optional(
      v.intersect([
        DomainAuthCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the registrar for the top-level domain (TLD) requires an authorization code to transfer the domain, the code that you got from the current registrar for the domain.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The CheckDomainTransferability request contains the following elements.'),
)

export type CheckDomainTransferabilityRequest = v.InferOutput<
  typeof CheckDomainTransferabilityRequestSchema
>

export const DeleteDomainResponseSchema = v.partial(
  v.object({
    OperationId: v.intersect([
      OperationIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        ),
      ),
    ]),
  }),
)

export type DeleteDomainResponse = v.InferOutput<typeof DeleteDomainResponseSchema>

export const DeleteDomainRequestSchema = v.object({
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('Name of the domain to be deleted.')),
  ]),
})

export type DeleteDomainRequest = v.InferOutput<typeof DeleteDomainRequestSchema>

export const DeleteTagsForDomainResponseSchema = v.partial(v.object({}))

export type DeleteTagsForDomainResponse = v.InferOutput<typeof DeleteTagsForDomainResponseSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagKeyListSchema = v.array(TagKeySchema)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const DeleteTagsForDomainRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The domain for which you want to delete one or more tags.')),
    ]),
    TagsToDelete: v.intersect([
      TagKeyListSchema,
      v.pipe(v.any(), v.description('A list of tag keys to delete.')),
    ]),
  }),
  v.description('The DeleteTagsForDomainRequest includes the following elements.'),
)

export type DeleteTagsForDomainRequest = v.InferOutput<typeof DeleteTagsForDomainRequestSchema>

export const DisableDomainAutoRenewResponseSchema = v.partial(v.object({}))

export type DisableDomainAutoRenewResponse = v.InferOutput<
  typeof DisableDomainAutoRenewResponseSchema
>

export const DisableDomainAutoRenewRequestSchema = v.object({
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the domain that you want to disable automatic renewal for.'),
    ),
  ]),
})

export type DisableDomainAutoRenewRequest = v.InferOutput<
  typeof DisableDomainAutoRenewRequestSchema
>

export const DisableDomainTransferLockResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The DisableDomainTransferLock response includes the following element.'),
)

export type DisableDomainTransferLockResponse = v.InferOutput<
  typeof DisableDomainTransferLockResponseSchema
>

export const DisableDomainTransferLockRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain that you want to remove the transfer lock for.'),
      ),
    ]),
  }),
  v.description('The DisableDomainTransferLock request includes the following element.'),
)

export type DisableDomainTransferLockRequest = v.InferOutput<
  typeof DisableDomainTransferLockRequestSchema
>

export const DisassociateDelegationSignerFromDomainResponseSchema = v.partial(
  v.object({
    OperationId: v.intersect([
      OperationIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        ),
      ),
    ]),
  }),
)

export type DisassociateDelegationSignerFromDomainResponse = v.InferOutput<
  typeof DisassociateDelegationSignerFromDomainResponseSchema
>

export const DisassociateDelegationSignerFromDomainRequestSchema = v.object({
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description('Name of the domain.')),
  ]),
  Id: v.intersect([
    StringSchema,
    v.pipe(
      v.any(),
      v.description(
        'An internal identification number assigned to each DS record after it’s created. You can retrieve it as part of DNSSEC information returned by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetDomainDetail.html">GetDomainDetail</a>.',
      ),
    ),
  ]),
})

export type DisassociateDelegationSignerFromDomainRequest = v.InferOutput<
  typeof DisassociateDelegationSignerFromDomainRequestSchema
>

export const EnableDomainAutoRenewResponseSchema = v.partial(v.object({}))

export type EnableDomainAutoRenewResponse = v.InferOutput<
  typeof EnableDomainAutoRenewResponseSchema
>

export const EnableDomainAutoRenewRequestSchema = v.object({
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description('The name of the domain that you want to enable automatic renewal for.'),
    ),
  ]),
})

export type EnableDomainAutoRenewRequest = v.InferOutput<typeof EnableDomainAutoRenewRequestSchema>

export const EnableDomainTransferLockResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier for tracking the progress of the request. To use this ID to query the operation status, use GetOperationDetail.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The EnableDomainTransferLock response includes the following elements.'),
)

export type EnableDomainTransferLockResponse = v.InferOutput<
  typeof EnableDomainTransferLockResponseSchema
>

export const EnableDomainTransferLockRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain that you want to set the transfer lock for.'),
      ),
    ]),
  }),
  v.description('A request to set the transfer lock for the specified domain.'),
)

export type EnableDomainTransferLockRequest = v.InferOutput<
  typeof EnableDomainTransferLockRequestSchema
>

export const ReachabilityStatusSchema = v.picklist(['PENDING', 'DONE', 'EXPIRED'])

export type ReachabilityStatus = v.InferOutput<typeof ReachabilityStatusSchema>

export const GetContactReachabilityStatusResponseSchema = v.partial(
  v.object({
    domainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The domain name for which you requested the reachability status.'),
      ),
    ]),
    status: v.intersect([
      ReachabilityStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Whether the registrant contact has responded. Values include the following:</p> <dl> <dt>PENDING</dt> <dd> <p>We sent the confirmation email and haven't received a response yet.</p> </dd> <dt>DONE</dt> <dd> <p>We sent the email and got confirmation from the registrant contact.</p> </dd> <dt>EXPIRED</dt> <dd> <p>The time limit expired before the registrant contact responded.</p> </dd> </dl>",
        ),
      ),
    ]),
  }),
)

export type GetContactReachabilityStatusResponse = v.InferOutput<
  typeof GetContactReachabilityStatusResponseSchema
>

export const GetContactReachabilityStatusRequestSchema = v.partial(
  v.object({
    domainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the domain for which you want to know whether the registrant contact has confirmed that the email address is valid.',
        ),
      ),
    ]),
  }),
)

export type GetContactReachabilityStatusRequest = v.InferOutput<
  typeof GetContactReachabilityStatusRequestSchema
>

export const HostNameSchema = v.pipe(v.string(), v.regex(/[a-zA-Z0-9_\-.]*/), v.maxCodePoints(255))

export type HostName = v.InferOutput<typeof HostNameSchema>

export const GlueIpSchema = v.pipe(v.string(), v.maxCodePoints(45))

export type GlueIp = v.InferOutput<typeof GlueIpSchema>

export const GlueIpListSchema = v.array(GlueIpSchema)

export type GlueIpList = v.InferOutput<typeof GlueIpListSchema>

export const NameserverSchema = v.pipe(
  v.object({
    Name: v.intersect([
      HostNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The fully qualified host name of the name server.</p> <p>Constraint: Maximum 255 characters</p>',
        ),
      ),
    ]),
    GlueIps: v.optional(
      v.intersect([
        GlueIpListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Glue IP address of a name server entry. Glue IP addresses are required only when the name of the name server is a subdomain of the domain. For example, if your domain is example.com and the name server for the domain is ns.example.com, you need to specify the IP address for ns.example.com.</p> <p>Constraints: The list can contain only one IPv4 and one IPv6 address.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('Name server includes the following elements.'),
)

export type Nameserver = v.InferOutput<typeof NameserverSchema>

export const NameserverListSchema = v.array(NameserverSchema)

export type NameserverList = v.InferOutput<typeof NameserverListSchema>

export const BooleanSchema = v.boolean()

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const ContactNameSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type ContactName = v.InferOutput<typeof ContactNameSchema>

export const ContactTypeSchema = v.picklist([
  'PERSON',
  'COMPANY',
  'ASSOCIATION',
  'PUBLIC_BODY',
  'RESELLER',
])

export type ContactType = v.InferOutput<typeof ContactTypeSchema>

export const AddressLineSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type AddressLine = v.InferOutput<typeof AddressLineSchema>

export const CitySchema = v.pipe(v.string(), v.maxCodePoints(255))

export type City = v.InferOutput<typeof CitySchema>

export const StateSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type State = v.InferOutput<typeof StateSchema>

export const CountryCodeSchema = v.picklist([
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
])

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const ZipCodeSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type ZipCode = v.InferOutput<typeof ZipCodeSchema>

export const ContactNumberSchema = v.pipe(v.string(), v.maxCodePoints(30))

export type ContactNumber = v.InferOutput<typeof ContactNumberSchema>

export const EmailSchema = v.pipe(v.string(), v.maxCodePoints(254))

export type Email = v.InferOutput<typeof EmailSchema>

export const ExtraParamNameSchema = v.picklist([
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
])

export type ExtraParamName = v.InferOutput<typeof ExtraParamNameSchema>

export const ExtraParamValueSchema = v.pipe(v.string(), v.maxCodePoints(2048))

export type ExtraParamValue = v.InferOutput<typeof ExtraParamValueSchema>

export const ExtraParamSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ExtraParamNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of an additional parameter that is required by a top-level domain. Here are the top-level domains that require additional parameters and the names of the parameters that they require:</p> <dl> <dt>.com.au and .net.au</dt> <dd> <ul> <li> <p> <code>AU_ID_NUMBER</code> </p> </li> <li> <p> <code>AU_ID_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>ABN</code> (Australian business number)</p> </li> <li> <p> <code>ACN</code> (Australian company number)</p> </li> <li> <p> <code>TM</code> (Trademark number)</p> </li> </ul> </li> </ul> </dd> <dt>.ca</dt> <dd> <ul> <li> <p> <code>BRAND_NUMBER</code> </p> </li> <li> <p> <code>CA_BUSINESS_ENTITY_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>BANK</code> (Bank)</p> </li> <li> <p> <code>COMMERCIAL_COMPANY</code> (Commercial company)</p> </li> <li> <p> <code>COMPANY</code> (Company)</p> </li> <li> <p> <code>COOPERATION</code> (Cooperation)</p> </li> <li> <p> <code>COOPERATIVE</code> (Cooperative)</p> </li> <li> <p> <code>COOPRIX</code> (Cooprix)</p> </li> <li> <p> <code>CORP</code> (Corporation)</p> </li> <li> <p> <code>CREDIT_UNION</code> (Credit union)</p> </li> <li> <p> <code>FOMIA</code> (Federation of mutual insurance associations)</p> </li> <li> <p> <code>INC</code> (Incorporated)</p> </li> <li> <p> <code>LTD</code> (Limited)</p> </li> <li> <p> <code>LTEE</code> (Limitée)</p> </li> <li> <p> <code>LLC</code> (Limited liability corporation)</p> </li> <li> <p> <code>LLP</code> (Limited liability partnership)</p> </li> <li> <p> <code>LTE</code> (Lte.)</p> </li> <li> <p> <code>MBA</code> (Mutual benefit association)</p> </li> <li> <p> <code>MIC</code> (Mutual insurance company)</p> </li> <li> <p> <code>NFP</code> (Not-for-profit corporation)</p> </li> <li> <p> <code>SA</code> (S.A.)</p> </li> <li> <p> <code>SAVINGS_COMPANY</code> (Savings company)</p> </li> <li> <p> <code>SAVINGS_UNION</code> (Savings union)</p> </li> <li> <p> <code>SARL</code> (Société à responsabilité limitée)</p> </li> <li> <p> <code>TRUST</code> (Trust)</p> </li> <li> <p> <code>ULC</code> (Unlimited liability corporation)</p> </li> </ul> </li> <li> <p> <code>CA_LEGAL_TYPE</code> </p> <p>When <code>ContactType</code> is <code>PERSON</code>, valid values include the following:</p> <ul> <li> <p> <code>ABO</code> (Aboriginal Peoples indigenous to Canada)</p> </li> <li> <p> <code>CCT</code> (Canadian citizen)</p> </li> <li> <p> <code>LGR</code> (Legal Representative of a Canadian Citizen or Permanent Resident)</p> </li> <li> <p> <code>RES</code> (Permanent resident of Canada)</p> </li> </ul> <p>When <code>ContactType</code> is a value other than <code>PERSON</code>, valid values include the following:</p> <ul> <li> <p> <code>ASS</code> (Canadian unincorporated association)</p> </li> <li> <p> <code>CCO</code> (Canadian corporation)</p> </li> <li> <p> <code>EDU</code> (Canadian educational institution)</p> </li> <li> <p> <code>GOV</code> (Government or government entity in Canada)</p> </li> <li> <p> <code>HOP</code> (Canadian Hospital)</p> </li> <li> <p> <code>INB</code> (Indian Band recognized by the Indian Act of Canada)</p> </li> <li> <p> <code>LAM</code> (Canadian Library, Archive, or Museum)</p> </li> <li> <p> <code>MAJ</code> (Her/His Majesty the Queen/King)</p> </li> <li> <p> <code>OMK</code> (Official mark registered in Canada)</p> </li> <li> <p> <code>PLT</code> (Canadian Political Party)</p> </li> <li> <p> <code>PRT</code> (Partnership Registered in Canada)</p> </li> <li> <p> <code>TDM</code> (Trademark registered in Canada)</p> </li> <li> <p> <code>TRD</code> (Canadian Trade Union)</p> </li> <li> <p> <code>TRS</code> (Trust established in Canada)</p> </li> </ul> </li> </ul> </dd> <dt>.es</dt> <dd> <ul> <li> <p> <code>ES_IDENTIFICATION</code> </p> <p>The value of <code>ES_IDENTIFICATION</code> depends on the following values:</p> <ul> <li> <p>The value of <code>ES_LEGAL_FORM</code> </p> </li> <li> <p>The value of <code>ES_IDENTIFICATION_TYPE</code> </p> </li> </ul> <p> <b>If <code>ES_LEGAL_FORM</code> is any value other than <code>INDIVIDUAL</code>:</b> </p> <ul> <li> <p>Specify 1 letter + 8 numbers (CIF [Certificado de Identificación Fiscal])</p> </li> <li> <p>Example: B12345678</p> </li> </ul> <p> <b>If <code>ES_LEGAL_FORM</code> is <code>INDIVIDUAL</code>, the value that you specify for <code>ES_IDENTIFICATION</code> depends on the value of <code>ES_IDENTIFICATION_TYPE</code>:</b> </p> <ul> <li> <p>If <code>ES_IDENTIFICATION_TYPE</code> is <code>DNI_AND_NIF</code> (for Spanish contacts):</p> <ul> <li> <p>Specify 8 numbers + 1 letter (DNI [Documento Nacional de Identidad], NIF [Número de Identificación Fiscal])</p> </li> <li> <p>Example: 12345678M</p> </li> </ul> </li> <li> <p>If <code>ES_IDENTIFICATION_TYPE</code> is <code>NIE</code> (for foreigners with legal residence):</p> <ul> <li> <p>Specify 1 letter + 7 numbers + 1 letter ( NIE [Número de Identidad de Extranjero])</p> </li> <li> <p>Example: Y1234567X</p> </li> </ul> </li> <li> <p>If <code>ES_IDENTIFICATION_TYPE</code> is <code>OTHER</code> (for contacts outside of Spain):</p> <ul> <li> <p>Specify a passport number, drivers license number, or national identity card number</p> </li> </ul> </li> </ul> </li> <li> <p> <code>ES_IDENTIFICATION_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>DNI_AND_NIF</code> (For Spanish contacts)</p> </li> <li> <p> <code>NIE</code> (For foreigners with legal residence)</p> </li> <li> <p> <code>OTHER</code> (For contacts outside of Spain)</p> </li> </ul> </li> <li> <p> <code>ES_LEGAL_FORM</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>ASSOCIATION</code> </p> </li> <li> <p> <code>CENTRAL_GOVERNMENT_BODY</code> </p> </li> <li> <p> <code>CIVIL_SOCIETY</code> </p> </li> <li> <p> <code>COMMUNITY_OF_OWNERS</code> </p> </li> <li> <p> <code>COMMUNITY_PROPERTY</code> </p> </li> <li> <p> <code>CONSULATE</code> </p> </li> <li> <p> <code>COOPERATIVE</code> </p> </li> <li> <p> <code>DESIGNATION_OF_ORIGIN_SUPERVISORY_COUNCIL</code> </p> </li> <li> <p> <code>ECONOMIC_INTEREST_GROUP</code> </p> </li> <li> <p> <code>EMBASSY</code> </p> </li> <li> <p> <code>ENTITY_MANAGING_NATURAL_AREAS</code> </p> </li> <li> <p> <code>FARM_PARTNERSHIP</code> </p> </li> <li> <p> <code>FOUNDATION</code> </p> </li> <li> <p> <code>GENERAL_AND_LIMITED_PARTNERSHIP</code> </p> </li> <li> <p> <code>GENERAL_PARTNERSHIP</code> </p> </li> <li> <p> <code>INDIVIDUAL</code> </p> </li> <li> <p> <code>LIMITED_COMPANY</code> </p> </li> <li> <p> <code>LOCAL_AUTHORITY</code> </p> </li> <li> <p> <code>LOCAL_PUBLIC_ENTITY</code> </p> </li> <li> <p> <code>MUTUAL_INSURANCE_COMPANY</code> </p> </li> <li> <p> <code>NATIONAL_PUBLIC_ENTITY</code> </p> </li> <li> <p> <code>ORDER_OR_RELIGIOUS_INSTITUTION</code> </p> </li> <li> <p> <code>OTHERS (Only for contacts outside of Spain)</code> </p> </li> <li> <p> <code>POLITICAL_PARTY</code> </p> </li> <li> <p> <code>PROFESSIONAL_ASSOCIATION</code> </p> </li> <li> <p> <code>PUBLIC_LAW_ASSOCIATION</code> </p> </li> <li> <p> <code>PUBLIC_LIMITED_COMPANY</code> </p> </li> <li> <p> <code>REGIONAL_GOVERNMENT_BODY</code> </p> </li> <li> <p> <code>REGIONAL_PUBLIC_ENTITY</code> </p> </li> <li> <p> <code>SAVINGS_BANK</code> </p> </li> <li> <p> <code>SPANISH_OFFICE</code> </p> </li> <li> <p> <code>SPORTS_ASSOCIATION</code> </p> </li> <li> <p> <code>SPORTS_FEDERATION</code> </p> </li> <li> <p> <code>SPORTS_LIMITED_COMPANY</code> </p> </li> <li> <p> <code>TEMPORARY_ALLIANCE_OF_ENTERPRISES</code> </p> </li> <li> <p> <code>TRADE_UNION</code> </p> </li> <li> <p> <code>WORKER_OWNED_COMPANY</code> </p> </li> <li> <p> <code>WORKER_OWNED_LIMITED_COMPANY</code> </p> </li> </ul> </li> </ul> </dd> <dt>.eu</dt> <dd> <ul> <li> <p> <code> EU_COUNTRY_OF_CITIZENSHIP</code> </p> </li> </ul> </dd> <dt>.fi</dt> <dd> <ul> <li> <p> <code>BIRTH_DATE_IN_YYYY_MM_DD</code> </p> </li> <li> <p> <code>FI_BUSINESS_NUMBER</code> </p> </li> <li> <p> <code>FI_ID_NUMBER</code> </p> </li> <li> <p> <code>FI_NATIONALITY</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>FINNISH</code> </p> </li> <li> <p> <code>NOT_FINNISH</code> </p> </li> </ul> </li> <li> <p> <code>FI_ORGANIZATION_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>COMPANY</code> </p> </li> <li> <p> <code>CORPORATION</code> </p> </li> <li> <p> <code>GOVERNMENT</code> </p> </li> <li> <p> <code>INSTITUTION</code> </p> </li> <li> <p> <code>POLITICAL_PARTY</code> </p> </li> <li> <p> <code>PUBLIC_COMMUNITY</code> </p> </li> <li> <p> <code>TOWNSHIP</code> </p> </li> </ul> </li> </ul> </dd> <dt>.fr</dt> <dd> <ul> <li> <p> <code>BIRTH_CITY</code> </p> </li> <li> <p> <code>BIRTH_COUNTRY</code> </p> </li> <li> <p> <code>BIRTH_DATE_IN_YYYY_MM_DD</code> </p> </li> <li> <p> <code>BIRTH_DEPARTMENT</code>: Specify the INSEE code that corresponds with the department where the contact was born. If the contact was born somewhere other than France or its overseas departments, specify <code>99</code>. For more information, including a list of departments and the corresponding INSEE numbers, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Departments_of_France">Departments of France</a>.</p> </li> <li> <p> <code>BRAND_NUMBER</code> </p> </li> </ul> </dd> <dt>.it</dt> <dd> <ul> <li> <p> <code>IT_NATIONALITY</code> </p> </li> <li> <p> <code>IT_PIN</code> </p> </li> <li> <p> <code>IT_REGISTRANT_ENTITY_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>FOREIGNERS</code> </p> </li> <li> <p> <code>FREELANCE_WORKERS</code> (Freelance workers and professionals)</p> </li> <li> <p> <code>ITALIAN_COMPANIES</code> (Italian companies and one-person companies)</p> </li> <li> <p> <code>NON_PROFIT_ORGANIZATIONS</code> </p> </li> <li> <p> <code>OTHER_SUBJECTS</code> </p> </li> <li> <p> <code>PUBLIC_ORGANIZATIONS</code> </p> </li> </ul> </li> </ul> </dd> <dt>.ru</dt> <dd> <ul> <li> <p> <code>BIRTH_DATE_IN_YYYY_MM_DD</code> </p> </li> <li> <p> <code>RU_PASSPORT_DATA</code> </p> </li> </ul> </dd> <dt>.se</dt> <dd> <ul> <li> <p> <code>BIRTH_COUNTRY</code> </p> </li> <li> <p> <code>SE_ID_NUMBER</code> </p> </li> </ul> </dd> <dt>.sg</dt> <dd> <ul> <li> <p> <code>SG_ID_NUMBER</code> </p> </li> </ul> </dd> <dt>.uk, .co.uk, .me.uk, and .org.uk</dt> <dd> <ul> <li> <p> <code>UK_CONTACT_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>CRC</code> (UK Corporation by Royal Charter)</p> </li> <li> <p> <code>FCORP</code> (Non-UK Corporation)</p> </li> <li> <p> <code>FIND</code> (Non-UK Individual, representing self)</p> </li> <li> <p> <code>FOTHER</code> (Non-UK Entity that does not fit into any other category)</p> </li> <li> <p> <code>GOV</code> (UK Government Body)</p> </li> <li> <p> <code>IND</code> (UK Individual (representing self))</p> </li> <li> <p> <code>IP</code> (UK Industrial/Provident Registered Company)</p> </li> <li> <p> <code>LLP</code> (UK Limited Liability Partnership)</p> </li> <li> <p> <code>LTD</code> (UK Limited Company)</p> </li> <li> <p> <code>OTHER</code> (UK Entity that does not fit into any other category)</p> </li> <li> <p> <code>PLC</code> (UK Public Limited Company)</p> </li> <li> <p> <code>PTNR</code> (UK Partnership)</p> </li> <li> <p> <code>RCHAR</code> (UK Registered Charity)</p> </li> <li> <p> <code>SCH</code> (UK School)</p> </li> <li> <p> <code>STAT</code> (UK Statutory Body)</p> </li> <li> <p> <code>STRA</code> (UK Sole Trader)</p> </li> </ul> </li> <li> <p> <code>UK_COMPANY_NUMBER</code> </p> </li> </ul> </dd> </dl> <p>In addition, many TLDs require a <code>VAT_NUMBER</code>.</p>',
        ),
      ),
    ]),
    Value: v.intersect([
      ExtraParamValueSchema,
      v.pipe(
        v.any(),
        v.description('The value that corresponds with the name of an extra parameter.'),
      ),
    ]),
  }),
  v.description('ExtraParam includes the following elements.'),
)

export type ExtraParam = v.InferOutput<typeof ExtraParamSchema>

export const ExtraParamListSchema = v.array(ExtraParamSchema)

export type ExtraParamList = v.InferOutput<typeof ExtraParamListSchema>

export const ContactDetailSchema = v.pipe(
  v.partial(
    v.object({
      FirstName: v.intersect([
        ContactNameSchema,
        v.pipe(v.any(), v.description('First name of contact.')),
      ]),
      LastName: v.intersect([
        ContactNameSchema,
        v.pipe(v.any(), v.description('Last name of contact.')),
      ]),
      ContactType: v.intersect([
        ContactTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the contact is a person, company, association, or public organization. Note the following:</p> <ul> <li> <p>If you specify a value other than <code>PERSON</code>, you must also specify a value for <code>OrganizationName</code>.</p> </li> <li> <p>For some TLDs, the privacy protection available depends on the value that you specify for <code>Contact Type</code>. For the privacy protection settings for your TLD, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i> </p> </li> <li> <p>For .es domains, the value of <code>ContactType</code> must be <code>PERSON</code> for all three contacts.</p> </li> </ul>',
          ),
        ),
      ]),
      OrganizationName: v.intersect([
        ContactNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of the organization for contact types other than <code>PERSON</code>.',
          ),
        ),
      ]),
      AddressLine1: v.intersect([
        AddressLineSchema,
        v.pipe(v.any(), v.description("First line of the contact's address.")),
      ]),
      AddressLine2: v.intersect([
        AddressLineSchema,
        v.pipe(v.any(), v.description("Second line of contact's address, if any.")),
      ]),
      City: v.intersect([
        CitySchema,
        v.pipe(v.any(), v.description("The city of the contact's address.")),
      ]),
      State: v.intersect([
        StateSchema,
        v.pipe(v.any(), v.description("The state or province of the contact's city.")),
      ]),
      CountryCode: v.intersect([
        CountryCodeSchema,
        v.pipe(v.any(), v.description("Code for the country of the contact's address.")),
      ]),
      ZipCode: v.intersect([
        ZipCodeSchema,
        v.pipe(v.any(), v.description("The zip or postal code of the contact's address.")),
      ]),
      PhoneNumber: v.intersect([
        ContactNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The phone number of the contact.</p> <p>Constraints: Phone number must be specified in the format "+[country dialing code].[number including any area code&gt;]". For example, a US phone number might appear as <code>"+1.1234567890"</code>.</p>',
          ),
        ),
      ]),
      Email: v.intersect([
        EmailSchema,
        v.pipe(v.any(), v.description('Email address of the contact.')),
      ]),
      Fax: v.intersect([
        ContactNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Fax number of the contact.</p> <p>Constraints: Phone number must be specified in the format "+[country dialing code].[number including any area code]". For example, a US phone number might appear as <code>"+1.1234567890"</code>.</p>',
          ),
        ),
      ]),
      ExtraParams: v.intersect([
        ExtraParamListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of name-value pairs for parameters required by certain top-level domains.',
          ),
        ),
      ]),
    }),
  ),
  v.description('ContactDetail includes the following elements.'),
)

export type ContactDetail = v.InferOutput<typeof ContactDetailSchema>

export const RegistrarNameSchema = v.string()

export type RegistrarName = v.InferOutput<typeof RegistrarNameSchema>

export const RegistrarWhoIsServerSchema = v.string()

export type RegistrarWhoIsServer = v.InferOutput<typeof RegistrarWhoIsServerSchema>

export const RegistrarUrlSchema = v.string()

export type RegistrarUrl = v.InferOutput<typeof RegistrarUrlSchema>

export const RegistryDomainIdSchema = v.string()

export type RegistryDomainId = v.InferOutput<typeof RegistryDomainIdSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ResellerSchema = v.string()

export type Reseller = v.InferOutput<typeof ResellerSchema>

export const DNSSecSchema = v.string()

export type DNSSec = v.InferOutput<typeof DNSSecSchema>

export const DomainStatusSchema = v.string()

export type DomainStatus = v.InferOutput<typeof DomainStatusSchema>

export const DomainStatusListSchema = v.array(DomainStatusSchema)

export type DomainStatusList = v.InferOutput<typeof DomainStatusListSchema>

export const DnssecKeySchema = v.pipe(
  v.partial(
    v.object({
      Algorithm: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of the public key’s cryptographic algorithm according to an <a href="https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xml">IANA</a> assignment. </p> <p>If Route 53 is your DNS service, set this to 13.</p> <p>For more information about enabling DNSSEC signing, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec-enable-signing.html">Enabling DNSSEC signing and establishing a chain of trust</a>.</p>',
          ),
        ),
      ]),
      Flags: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Defines the type of key. It can be either a KSK (key-signing-key, value 257) or ZSK (zone-signing-key, value 256). Using KSK is always encouraged. Only use ZSK if your DNS provider isn't Route 53 and you don’t have KSK available.</p> <p>If you have KSK and ZSK keys, always use KSK to create a delegations signer (DS) record. If you have ZSK keys only – use ZSK to create a DS record.</p>",
          ),
        ),
      ]),
      PublicKey: v.intersect([
        DnssecPublicKeySchema,
        v.pipe(
          v.any(),
          v.description(
            'The base64-encoded public key part of the key pair that is passed to the registry .',
          ),
        ),
      ]),
      DigestType: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The number of the DS digest algorithm according to an IANA assignment.</p> <p>For more information, see <a href="https://www.iana.org/assignments/ds-rr-types/ds-rr-types.xhtml">IANA</a> for DNSSEC Delegation Signer (DS) Resource Record (RR) Type Digest Algorithms. </p>',
          ),
        ),
      ]),
      Digest: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> The delegation signer digest.</p> <p>Digest is calculated from the public key provided using specified digest algorithm and this digest is the actual value returned from the registry nameservers as the value of DS records. </p>',
          ),
        ),
      ]),
      KeyTag: v.intersect([
        NullableIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            ' A numeric identification of the DNSKEY record referred to by this DS record. ',
          ),
        ),
      ]),
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            ' An ID assigned to each DS record created by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>. ',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    '<p>Information about the DNSSEC key.</p> <p>You get this from your DNS provider and then give it to Route 53 (by using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>) to pass it to the registry to establish the chain of trust.</p>',
  ),
)

export type DnssecKey = v.InferOutput<typeof DnssecKeySchema>

export const DnssecKeyListSchema = v.array(DnssecKeySchema)

export type DnssecKeyList = v.InferOutput<typeof DnssecKeyListSchema>

export const GetDomainDetailResponseSchema = v.pipe(
  v.partial(
    v.object({
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description('The name of a domain.')),
      ]),
      Nameservers: v.intersect([
        NameserverListSchema,
        v.pipe(v.any(), v.description('The name servers of the domain.')),
      ]),
      AutoRenew: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Specifies whether the domain registration is set to renew automatically.'),
        ),
      ]),
      AdminContact: v.intersect([
        ContactDetailSchema,
        v.pipe(v.any(), v.description('Provides details about the domain administrative contact.')),
      ]),
      RegistrantContact: v.intersect([
        ContactDetailSchema,
        v.pipe(v.any(), v.description('Provides details about the domain registrant.')),
      ]),
      TechContact: v.intersect([
        ContactDetailSchema,
        v.pipe(v.any(), v.description('Provides details about the domain technical contact.')),
      ]),
      AdminPrivacy: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether contact information is concealed from WHOIS queries. If the value is <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If the value is <code>false</code>, WHOIS queries return the information that you entered for the admin contact.',
          ),
        ),
      ]),
      RegistrantPrivacy: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether contact information is concealed from WHOIS queries. If the value is <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If the value is <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (domain owner).',
          ),
        ),
      ]),
      TechPrivacy: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specifies whether contact information is concealed from WHOIS queries. If the value is <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If the value is <code>false</code>, WHOIS queries return the information that you entered for the technical contact.',
          ),
        ),
      ]),
      RegistrarName: v.intersect([
        RegistrarNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'Name of the registrar of the domain as identified in the registry. Domains with a .com, .net, or .org TLD are registered by Amazon Registrar. All other domains are registered by our registrar associate, Gandi. The value for domains that are registered by Gandi is <code>"GANDI SAS"</code>. ',
          ),
        ),
      ]),
      WhoIsServer: v.intersect([
        RegistrarWhoIsServerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The fully qualified name of the WHOIS server that can answer the WHOIS query for the domain.',
          ),
        ),
      ]),
      RegistrarUrl: v.intersect([
        RegistrarUrlSchema,
        v.pipe(v.any(), v.description('Web address of the registrar.')),
      ]),
      AbuseContactEmail: v.intersect([
        EmailSchema,
        v.pipe(
          v.any(),
          v.description(
            'Email address to contact to report incorrect contact information for a domain, to report that the domain is being used to send spam, to report that someone is cybersquatting on a domain name, or report some other type of abuse.',
          ),
        ),
      ]),
      AbuseContactPhone: v.intersect([
        ContactNumberSchema,
        v.pipe(v.any(), v.description('Phone number for reporting abuse.')),
      ]),
      RegistryDomainId: v.intersect([
        RegistryDomainIdSchema,
        v.pipe(v.any(), v.description('Reserved for future use.')),
      ]),
      CreationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the domain was created as found in the response to a WHOIS query. The date and time is in Unix time format and Coordinated Universal time (UTC).',
          ),
        ),
      ]),
      UpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last updated date of the domain as found in the response to a WHOIS query. The date and time is in Unix time format and Coordinated Universal time (UTC).',
          ),
        ),
      ]),
      ExpirationDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date when the registration for the domain is set to expire. The date and time is in Unix time format and Coordinated Universal time (UTC).',
          ),
        ),
      ]),
      Reseller: v.intersect([
        ResellerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Reseller of the domain. Domains registered or transferred using Route 53 domains will have <code>"Amazon"</code> as the reseller. ',
          ),
        ),
      ]),
      DnsSec: v.intersect([DNSSecSchema, v.pipe(v.any(), v.description('Deprecated.'))]),
      StatusList: v.intersect([
        DomainStatusListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An array of domain name status codes, also known as Extensible Provisioning Protocol (EPP) status codes.</p> <p>ICANN, the organization that maintains a central database of domain names, has developed a set of domain name status codes that tell you the status of a variety of operations on a domain name, for example, registering a domain name, transferring a domain name to another registrar, renewing the registration for a domain name, and so on. All registrars use this same set of status codes.</p> <p>For a current list of domain name status codes and an explanation of what each code means, go to the <a href="https://www.icann.org/">ICANN website</a> and search for <code>epp status codes</code>. (Search on the ICANN website; web searches sometimes return an old version of the document.)</p>',
          ),
        ),
      ]),
      DnssecKeys: v.intersect([
        DnssecKeyListSchema,
        v.pipe(
          v.any(),
          v.description('A complex type that contains information about the DNSSEC configuration.'),
        ),
      ]),
    }),
  ),
  v.description('The GetDomainDetail response includes the following elements.'),
)

export type GetDomainDetailResponse = v.InferOutput<typeof GetDomainDetailResponseSchema>

export const GetDomainDetailRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain that you want to get detailed information about.'),
      ),
    ]),
  }),
  v.description('The GetDomainDetail request includes the following element.'),
)

export type GetDomainDetailRequest = v.InferOutput<typeof GetDomainDetailRequestSchema>

export const DomainSuggestionSchema = v.pipe(
  v.partial(
    v.object({
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description('A suggested domain name.')),
      ]),
      Availability: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Whether the domain name is available for registering.</p> <note> <p>You can register only the domains that are designated as <code>AVAILABLE</code>.</p> </note> <p>Valid values:</p> <dl> <dt>AVAILABLE</dt> <dd> <p>The domain name is available.</p> </dd> <dt>AVAILABLE_RESERVED</dt> <dd> <p>The domain name is reserved under specific conditions.</p> </dd> <dt>AVAILABLE_PREORDER</dt> <dd> <p>The domain name is available and can be preordered.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>The TLD registry didn't reply with a definitive answer about whether the domain name is available. Route 53 can return this response for a variety of reasons, for example, the registry is performing maintenance. Try again later.</p> </dd> <dt>PENDING</dt> <dd> <p>The TLD registry didn't return a response in the expected amount of time. When the response is delayed, it usually takes just a few extra seconds. You can resubmit the request immediately.</p> </dd> <dt>RESERVED</dt> <dd> <p>The domain name has been reserved for another person or organization.</p> </dd> <dt>UNAVAILABLE</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_PREMIUM</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_RESTRICTED</dt> <dd> <p>The domain name is forbidden.</p> </dd> </dl>",
          ),
        ),
      ]),
    }),
  ),
  v.description('Information about one suggested domain name.'),
)

export type DomainSuggestion = v.InferOutput<typeof DomainSuggestionSchema>

export const DomainSuggestionsListSchema = v.array(DomainSuggestionSchema)

export type DomainSuggestionsList = v.InferOutput<typeof DomainSuggestionsListSchema>

export const GetDomainSuggestionsResponseSchema = v.partial(
  v.object({
    SuggestionsList: v.intersect([
      DomainSuggestionsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of possible domain names. If you specified <code>true</code> for <code>OnlyAvailable</code> in the request, the list contains only domains that are available for registration.',
        ),
      ),
    ]),
  }),
)

export type GetDomainSuggestionsResponse = v.InferOutput<typeof GetDomainSuggestionsResponseSchema>

export const IntegerSchema = v.pipe(v.number(), v.integer())

export type Integer = v.InferOutput<typeof IntegerSchema>

export const GetDomainSuggestionsRequestSchema = v.object({
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>A domain name that you want to use as the basis for a list of possible domain names. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul> <p>Internationalized domain names are not supported for some top-level domains. To determine whether the TLD that you want to use supports internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a>. </p>',
      ),
    ),
  ]),
  SuggestionCount: v.intersect([
    IntegerSchema,
    v.pipe(
      v.any(),
      v.description(
        'The number of suggested domain names that you want Route 53 to return. Specify a value between 1 and 50.',
      ),
    ),
  ]),
  OnlyAvailable: v.intersect([
    BooleanSchema,
    v.pipe(
      v.any(),
      v.description(
        "If <code>OnlyAvailable</code> is <code>true</code>, Route 53 returns only domain names that are available. If <code>OnlyAvailable</code> is <code>false</code>, Route 53 returns domain names without checking whether they're available to be registered. To determine whether the domain is available, you can call <code>checkDomainAvailability</code> for each suggestion.",
      ),
    ),
  ]),
})

export type GetDomainSuggestionsRequest = v.InferOutput<typeof GetDomainSuggestionsRequestSchema>

export const OperationStatusSchema = v.picklist([
  'SUBMITTED',
  'IN_PROGRESS',
  'ERROR',
  'SUCCESSFUL',
  'FAILED',
])

export type OperationStatus = v.InferOutput<typeof OperationStatusSchema>

export const ErrorMessageSchema = v.string()

export type ErrorMessage = v.InferOutput<typeof ErrorMessageSchema>

export const OperationTypeSchema = v.picklist([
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
])

export type OperationType = v.InferOutput<typeof OperationTypeSchema>

export const StatusFlagSchema = v.picklist([
  'PENDING_ACCEPTANCE',
  'PENDING_CUSTOMER_ACTION',
  'PENDING_AUTHORIZATION',
  'PENDING_PAYMENT_VERIFICATION',
  'PENDING_SUPPORT_CASE',
])

export type StatusFlag = v.InferOutput<typeof StatusFlagSchema>

export const GetOperationDetailResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(v.any(), v.description('The identifier for the operation.')),
      ]),
      Status: v.intersect([
        OperationStatusSchema,
        v.pipe(
          v.any(),
          v.description('The current status of the requested operation in the system.'),
        ),
      ]),
      Message: v.intersect([
        ErrorMessageSchema,
        v.pipe(
          v.any(),
          v.description('Detailed information on the status including possible errors.'),
        ),
      ]),
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description('The name of a domain.')),
      ]),
      Type: v.intersect([
        OperationTypeSchema,
        v.pipe(v.any(), v.description('The type of operation that was requested.')),
      ]),
      SubmittedDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date when the request was submitted.')),
      ]),
      LastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description(' The date when the operation was last updated. ')),
      ]),
      StatusFlag: v.intersect([
        StatusFlagSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Lists any outstanding operations that require customer action. Valid values are:</p> <ul> <li> <p> <code>PENDING_ACCEPTANCE</code>: The operation is waiting for acceptance from the account that is receiving the domain.</p> </li> <li> <p> <code>PENDING_CUSTOMER_ACTION</code>: The operation is waiting for customer action, for example, returning an email.</p> </li> <li> <p> <code>PENDING_AUTHORIZATION</code>: The operation is waiting for the form of authorization. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ResendOperationAuthorization.html">ResendOperationAuthorization</a>.</p> </li> <li> <p> <code>PENDING_PAYMENT_VERIFICATION</code>: The operation is waiting for the payment method to validate.</p> </li> <li> <p> <code>PENDING_SUPPORT_CASE</code>: The operation includes a support case and is waiting for its resolution.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description('The GetOperationDetail response includes the following elements.'),
)

export type GetOperationDetailResponse = v.InferOutput<typeof GetOperationDetailResponseSchema>

export const GetOperationDetailRequestSchema = v.pipe(
  v.object({
    OperationId: v.intersect([
      OperationIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier for the operation for which you want to get the status. Route 53 returned the identifier in the response to the original request.',
        ),
      ),
    ]),
  }),
  v.description(
    'The <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> request includes the following element.',
  ),
)

export type GetOperationDetailRequest = v.InferOutput<typeof GetOperationDetailRequestSchema>

export const DomainSummarySchema = v.pipe(
  v.partial(
    v.object({
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(
          v.any(),
          v.description('The name of the domain that the summary information applies to.'),
        ),
      ]),
      AutoRenew: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Indicates whether the domain is automatically renewed upon expiration.'),
        ),
      ]),
      TransferLock: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates whether a domain is locked from unauthorized transfer to another party.',
          ),
        ),
      ]),
      Expiry: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'Expiration date of the domain in Unix time format and Coordinated Universal Time (UTC).',
          ),
        ),
      ]),
    }),
  ),
  v.description('Summary information about one domain.'),
)

export type DomainSummary = v.InferOutput<typeof DomainSummarySchema>

export const DomainSummaryListSchema = v.array(DomainSummarySchema)

export type DomainSummaryList = v.InferOutput<typeof DomainSummaryListSchema>

export const PageMarkerSchema = v.pipe(v.string(), v.maxCodePoints(4096))

export type PageMarker = v.InferOutput<typeof PageMarkerSchema>

export const ListDomainsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Domains: v.intersect([
        DomainSummaryListSchema,
        v.pipe(v.any(), v.description('A list of domains.')),
      ]),
      NextPageMarker: v.intersect([
        PageMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are more domains than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The ListDomains response includes the following elements.'),
)

export type ListDomainsResponse = v.InferOutput<typeof ListDomainsResponseSchema>

export const ListDomainsAttributeNameSchema = v.picklist(['DomainName', 'Expiry'])

export type ListDomainsAttributeName = v.InferOutput<typeof ListDomainsAttributeNameSchema>

export const OperatorSchema = v.picklist(['LE', 'GE', 'BEGINS_WITH'])

export type Operator = v.InferOutput<typeof OperatorSchema>

export const ValueSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type Value = v.InferOutput<typeof ValueSchema>

export const ValuesSchema = v.pipe(v.array(ValueSchema), v.length(1))

export type Values = v.InferOutput<typeof ValuesSchema>

export const FilterConditionSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ListDomainsAttributeNameSchema,
      v.pipe(
        v.any(),
        v.description('Name of the field which should be used for filtering the list of domains.'),
      ),
    ]),
    Operator: v.intersect([
      OperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The operator values for filtering domain names. The values can be:</p> <ul> <li> <p> <code>LE</code>: Less than, or equal to</p> </li> <li> <p> <code>GE</code>: Greater than, or equal to</p> </li> <li> <p> <code>BEGINS_WITH</code>: Begins with</p> </li> </ul>',
        ),
      ),
    ]),
    Values: v.intersect([
      ValuesSchema,
      v.pipe(
        v.any(),
        v.description(
          ' An array of strings presenting values to compare. Only 1 item in the list is currently supported.',
        ),
      ),
    ]),
  }),
  v.description(
    'Information for the filtering of a list of domains returned by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains__ListDomains.html">ListDomains</a>.',
  ),
)

export type FilterCondition = v.InferOutput<typeof FilterConditionSchema>

export const FilterConditionsSchema = v.array(FilterConditionSchema)

export type FilterConditions = v.InferOutput<typeof FilterConditionsSchema>

export const SortOrderSchema = v.picklist(['ASC', 'DESC'])

export type SortOrder = v.InferOutput<typeof SortOrderSchema>

export const SortConditionSchema = v.pipe(
  v.object({
    Name: v.intersect([
      ListDomainsAttributeNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'Field to be used for sorting the list of domains. It can be either the name or the expiration for a domain. Note that if <code>filterCondition</code> is used in the same <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains__ListDomains.html">ListDomains</a> call, the field used for sorting has to be the same as the field used for filtering.',
        ),
      ),
    ]),
    SortOrder: v.intersect([
      SortOrderSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sort order for a list of domains. Either ascending (ASC) or descending (DES).',
        ),
      ),
    ]),
  }),
  v.description('Information for sorting a list of domains.'),
)

export type SortCondition = v.InferOutput<typeof SortConditionSchema>

export const PageMaxItemsSchema = v.pipe(v.number(), v.integer(), v.maxValue(100))

export type PageMaxItems = v.InferOutput<typeof PageMaxItemsSchema>

export const ListDomainsRequestSchema = v.pipe(
  v.partial(
    v.object({
      FilterConditions: v.intersect([
        FilterConditionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about the filters applied during the <code>ListDomains</code> request. The filter conditions can include domain name and domain expiration.',
          ),
        ),
      ]),
      SortCondition: v.intersect([
        SortConditionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about the requested ordering of domains in the returned list.',
          ),
        ),
      ]),
      Marker: v.intersect([
        PageMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For an initial request for a list of domains, omit this element. If the number of domains that are associated with the current Amazon Web Services account is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional domains. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element.</p> <p>Constraints: The marker must match the value specified in the previous request.</p>',
          ),
        ),
      ]),
      MaxItems: v.intersect([
        PageMaxItemsSchema,
        v.pipe(
          v.any(),
          v.description('<p>Number of domains to be returned.</p> <p>Default: 20</p>'),
        ),
      ]),
    }),
  ),
  v.description('The ListDomains request includes the following elements.'),
)

export type ListDomainsRequest = v.InferOutput<typeof ListDomainsRequestSchema>

export const OperationSummarySchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(v.any(), v.description('Identifier returned to track the requested action.')),
      ]),
      Status: v.intersect([
        OperationStatusSchema,
        v.pipe(
          v.any(),
          v.description('The current status of the requested operation in the system.'),
        ),
      ]),
      Type: v.intersect([
        OperationTypeSchema,
        v.pipe(v.any(), v.description('Type of the action requested.')),
      ]),
      SubmittedDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date when the request was submitted.')),
      ]),
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(v.any(), v.description(' Name of the domain. ')),
      ]),
      Message: v.intersect([
        ErrorMessageSchema,
        v.pipe(v.any(), v.description(' Message about the operation. ')),
      ]),
      StatusFlag: v.intersect([
        StatusFlagSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> Automatically checks whether there are no outstanding operations on domains that need customer attention. </p> <p> Valid values are:</p> <ul> <li> <p> <code>PENDING_ACCEPTANCE</code>: The operation is waiting for acceptance from the account that is receiving the domain.</p> </li> <li> <p> <code>PENDING_CUSTOMER_ACTION</code>: The operation is waiting for customer action, for example, returning an email.</p> </li> <li> <p> <code>PENDING_AUTHORIZATION</code>: The operation is waiting for the form of authorization. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ResendOperationAuthorization.html">ResendOperationAuthorization</a>.</p> </li> <li> <p> <code>PENDING_PAYMENT_VERIFICATION</code>: The operation is waiting for the payment method to validate.</p> </li> <li> <p> <code>PENDING_SUPPORT_CASE</code>: The operation includes a support case and is waiting for its resolution.</p> </li> </ul>',
          ),
        ),
      ]),
      LastUpdatedDate: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            ' The date when the last change was made in Unix time format and Coordinated Universal Time (UTC). ',
          ),
        ),
      ]),
    }),
  ),
  v.description('OperationSummary includes the following elements.'),
)

export type OperationSummary = v.InferOutput<typeof OperationSummarySchema>

export const OperationSummaryListSchema = v.array(OperationSummarySchema)

export type OperationSummaryList = v.InferOutput<typeof OperationSummaryListSchema>

export const ListOperationsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Operations: v.intersect([
        OperationSummaryListSchema,
        v.pipe(v.any(), v.description('Lists summaries of the operations.')),
      ]),
      NextPageMarker: v.intersect([
        PageMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are more operations than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The ListOperations response includes the following elements.'),
)

export type ListOperationsResponse = v.InferOutput<typeof ListOperationsResponseSchema>

export const OperationStatusListSchema = v.pipe(v.array(OperationStatusSchema), v.maxLength(5))

export type OperationStatusList = v.InferOutput<typeof OperationStatusListSchema>

export const OperationTypeListSchema = v.pipe(v.array(OperationTypeSchema), v.maxLength(18))

export type OperationTypeList = v.InferOutput<typeof OperationTypeListSchema>

export const ListOperationsSortAttributeNameSchema = v.literal('SubmittedDate')

export type ListOperationsSortAttributeName = v.InferOutput<
  typeof ListOperationsSortAttributeNameSchema
>

export const ListOperationsRequestSchema = v.pipe(
  v.partial(
    v.object({
      SubmittedSince: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'An optional parameter that lets you get information about all the operations that you submitted after a specified date and time. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
          ),
        ),
      ]),
      Marker: v.intersect([
        PageMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'For an initial request for a list of operations, omit this element. If the number of operations that are not yet complete is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional operations. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element.',
          ),
        ),
      ]),
      MaxItems: v.intersect([
        PageMaxItemsSchema,
        v.pipe(
          v.any(),
          v.description('<p>Number of domains to be returned.</p> <p>Default: 20</p>'),
        ),
      ]),
      Status: v.intersect([
        OperationStatusListSchema,
        v.pipe(v.any(), v.description(' The status of the operations. ')),
      ]),
      Type: v.intersect([
        OperationTypeListSchema,
        v.pipe(v.any(), v.description(' An arrays of the domains operation types. ')),
      ]),
      SortBy: v.intersect([
        ListOperationsSortAttributeNameSchema,
        v.pipe(v.any(), v.description(' The sort type for returned values. ')),
      ]),
      SortOrder: v.intersect([
        SortOrderSchema,
        v.pipe(
          v.any(),
          v.description(' The sort order ofr returned values, either ascending or descending. '),
        ),
      ]),
    }),
  ),
  v.description('The ListOperations request includes the following elements.'),
)

export type ListOperationsRequest = v.InferOutput<typeof ListOperationsRequestSchema>

export const DomainPriceNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type DomainPriceName = v.InferOutput<typeof DomainPriceNameSchema>

export const PriceSchema = v.number()

export type Price = v.InferOutput<typeof PriceSchema>

export const CurrencySchema = v.pipe(v.string(), v.codePoints(3))

export type Currency = v.InferOutput<typeof CurrencySchema>

export const PriceWithCurrencySchema = v.pipe(
  v.object({
    Price: v.intersect([
      PriceSchema,
      v.pipe(v.any(), v.description('The price of a domain, in a specific currency.')),
    ]),
    Currency: v.intersect([
      CurrencySchema,
      v.pipe(v.any(), v.description('The currency specifier.')),
    ]),
  }),
  v.description('Currency-specific price information.'),
)

export type PriceWithCurrency = v.InferOutput<typeof PriceWithCurrencySchema>

export const DomainPriceSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        DomainPriceNameSchema,
        v.pipe(v.any(), v.description('The name of the TLD for which the prices apply.')),
      ]),
      RegistrationPrice: v.intersect([
        PriceWithCurrencySchema,
        v.pipe(v.any(), v.description('The price for domain registration with Route 53.')),
      ]),
      TransferPrice: v.intersect([
        PriceWithCurrencySchema,
        v.pipe(
          v.any(),
          v.description('The price for transferring the domain registration to Route 53.'),
        ),
      ]),
      RenewalPrice: v.intersect([
        PriceWithCurrencySchema,
        v.pipe(v.any(), v.description('The price for renewing domain registration with Route 53.')),
      ]),
      ChangeOwnershipPrice: v.intersect([
        PriceWithCurrencySchema,
        v.pipe(v.any(), v.description('The price for changing domain ownership.')),
      ]),
      RestorationPrice: v.intersect([
        PriceWithCurrencySchema,
        v.pipe(v.any(), v.description('The price for restoring the domain with Route 53.')),
      ]),
    }),
  ),
  v.description('Information about the domain price associated with a TLD.'),
)

export type DomainPrice = v.InferOutput<typeof DomainPriceSchema>

export const DomainPriceListSchema = v.array(DomainPriceSchema)

export type DomainPriceList = v.InferOutput<typeof DomainPriceListSchema>

export const ListPricesResponseSchema = v.partial(
  v.object({
    Prices: v.intersect([
      DomainPriceListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that includes all the pricing information. If you specify a TLD, this array contains only the pricing for that TLD.',
        ),
      ),
    ]),
    NextPageMarker: v.intersect([
      PageMarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>If there are more prices than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>. </p> <p>Used only for all TLDs. If you specify a TLD, don't specify a <code>NextPageMarker</code>.</p>",
        ),
      ),
    ]),
  }),
)

export type ListPricesResponse = v.InferOutput<typeof ListPricesResponseSchema>

export const TldNameSchema = v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(255))

export type TldName = v.InferOutput<typeof TldNameSchema>

export const ListPricesRequestSchema = v.partial(
  v.object({
    Tld: v.intersect([
      TldNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The TLD for which you want to receive the pricing information. For example. <code>.net</code>.</p> <p>If a <code>Tld</code> value is not provided, a list of prices for all TLDs supported by Route 53 is returned.</p>',
        ),
      ),
    ]),
    Marker: v.intersect([
      PageMarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>For an initial request for a list of prices, omit this element. If the number of prices that are not yet complete is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional prices. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element. </p> <p>Used only for all TLDs. If you specify a TLD, don't specify a <code>Marker</code>.</p>",
        ),
      ),
    ]),
    MaxItems: v.intersect([
      PageMaxItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>Number of <code>Prices</code> to be returned.</p> <p>Used only for all TLDs. If you specify a TLD, don't specify a <code>MaxItems</code>.</p>",
        ),
      ),
    ]),
  }),
)

export type ListPricesRequest = v.InferOutput<typeof ListPricesRequestSchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The key (name) of a tag.</p> <p>Valid values: A-Z, a-z, 0-9, space, ".:/=+\\-@"</p> <p>Constraints: Each key can be 1-128 characters long.</p>',
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value of a tag.</p> <p>Valid values: A-Z, a-z, 0-9, space, ".:/=+\\-@"</p> <p>Constraints: Each value can be 0-256 characters long.</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Each tag includes the following elements.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.array(TagSchema)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ListTagsForDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      TagList: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description('A list of the tags that are associated with the specified domain.'),
        ),
      ]),
    }),
  ),
  v.description('The ListTagsForDomain response includes the following elements.'),
)

export type ListTagsForDomainResponse = v.InferOutput<typeof ListTagsForDomainResponseSchema>

export const ListTagsForDomainRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The domain for which you want to get a list of tags.')),
    ]),
  }),
  v.description('The ListTagsForDomainRequest includes the following elements.'),
)

export type ListTagsForDomainRequest = v.InferOutput<typeof ListTagsForDomainRequestSchema>

export const LabelSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type Label = v.InferOutput<typeof LabelSchema>

export const PushDomainRequestSchema = v.object({
  DomainName: v.intersect([
    DomainNameSchema,
    v.pipe(v.any(), v.description(' Name of the domain. ')),
  ]),
  Target: v.intersect([
    LabelSchema,
    v.pipe(v.any(), v.description(' New IPS tag for the domain. ')),
  ]),
})

export type PushDomainRequest = v.InferOutput<typeof PushDomainRequestSchema>

export const RegisterDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The RegisterDomain response includes the following element.'),
)

export type RegisterDomainResponse = v.InferOutput<typeof RegisterDomainResponseSchema>

export const DurationInYearsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))

export type DurationInYears = v.InferOutput<typeof DurationInYearsSchema>

export const RegisterDomainRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The domain name that you want to register. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul> <p>Internationalized domain names are not supported for some top-level domains. To determine whether the TLD that you want to use supports internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html#domain-name-format-idns">Formatting Internationalized Domain Names</a>. </p>',
        ),
      ),
    ]),
    IdnLangCode: v.optional(
      v.intersect([LangCodeSchema, v.pipe(v.any(), v.description('Reserved for future use.'))]),
    ),
    DurationInYears: v.intersect([
      DurationInYearsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of years that you want to register the domain for. Domains are registered for a minimum of one year. The maximum period depends on the top-level domain. For the range of valid values for your domain, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Default: 1</p>',
        ),
      ),
    ]),
    AutoRenew: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the domain will be automatically renewed (<code>true</code>) or not (<code>false</code>). Auto renewal only takes effect after the account is charged.</p> <p>Default: <code>true</code> </p>',
          ),
        ),
      ]),
    ),
    AdminContact: v.intersect([
      ContactDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides detailed contact information. For information about the values that you specify for each element, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ContactDetail.html">ContactDetail</a>.',
        ),
      ),
    ]),
    RegistrantContact: v.intersect([
      ContactDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides detailed contact information. For information about the values that you specify for each element, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ContactDetail.html">ContactDetail</a>.',
        ),
      ),
    ]),
    TechContact: v.intersect([
      ContactDetailSchema,
      v.pipe(
        v.any(),
        v.description(
          'Provides detailed contact information. For information about the values that you specify for each element, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ContactDetail.html">ContactDetail</a>.',
        ),
      ),
    ]),
    PrivacyProtectAdminContact: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the admin contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
          ),
        ),
      ]),
    ),
    PrivacyProtectRegistrantContact: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (the domain owner).</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
          ),
        ),
      ]),
    ),
    PrivacyProtectTechContact: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the technical contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('The RegisterDomain request includes the following elements.'),
)

export type RegisterDomainRequest = v.InferOutput<typeof RegisterDomainRequestSchema>

export const RejectDomainTransferFromAnotherAwsAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "The identifier that <code>TransferDomainToAnotherAwsAccount</code> returned to track the progress of the request. Because the transfer request was rejected, the value is no longer valid, and you can't use <code>GetOperationDetail</code> to query the operation status.",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The RejectDomainTransferFromAnotherAwsAccount response includes the following element.',
  ),
)

export type RejectDomainTransferFromAnotherAwsAccountResponse = v.InferOutput<
  typeof RejectDomainTransferFromAnotherAwsAccountResponseSchema
>

export const RejectDomainTransferFromAnotherAwsAccountRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the domain that was specified when another Amazon Web Services account submitted a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a> request. ',
        ),
      ),
    ]),
  }),
  v.description(
    'The RejectDomainTransferFromAnotherAwsAccount request includes the following element.',
  ),
)

export type RejectDomainTransferFromAnotherAwsAccountRequest = v.InferOutput<
  typeof RejectDomainTransferFromAnotherAwsAccountRequestSchema
>

export const RenewDomainResponseSchema = v.partial(
  v.object({
    OperationId: v.intersect([
      OperationIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        ),
      ),
    ]),
  }),
)

export type RenewDomainResponse = v.InferOutput<typeof RenewDomainResponseSchema>

export const CurrentExpiryYearSchema = v.pipe(v.number(), v.integer())

export type CurrentExpiryYear = v.InferOutput<typeof CurrentExpiryYearSchema>

export const RenewDomainRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The name of the domain that you want to renew.')),
    ]),
    DurationInYears: v.optional(
      v.intersect([
        DurationInYearsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of years that you want to renew the domain for. The maximum number of years depends on the top-level domain. For the range of valid values for your domain, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Default: 1</p>',
          ),
        ),
      ]),
    ),
    CurrentExpiryYear: v.intersect([
      CurrentExpiryYearSchema,
      v.pipe(
        v.any(),
        v.description(
          'The year when the registration for the domain is set to expire. This value must match the current expiration date for the domain.',
        ),
      ),
    ]),
  }),
  v.description(
    'A <code>RenewDomain</code> request includes the number of years that you want to renew for and the current expiration year.',
  ),
)

export type RenewDomainRequest = v.InferOutput<typeof RenewDomainRequestSchema>

export const ResendContactReachabilityEmailResponseSchema = v.partial(
  v.object({
    domainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The domain name for which you requested a confirmation email.'),
      ),
    ]),
    emailAddress: v.intersect([
      EmailSchema,
      v.pipe(
        v.any(),
        v.description(
          'The email address for the registrant contact at the time that we sent the verification email.',
        ),
      ),
    ]),
    isAlreadyVerified: v.intersect([
      BooleanSchema,
      v.pipe(
        v.any(),
        v.description(
          " <code>True</code> if the email address for the registrant contact has already been verified, and <code>false</code> otherwise. If the email address has already been verified, we don't send another confirmation email.",
        ),
      ),
    ]),
  }),
)

export type ResendContactReachabilityEmailResponse = v.InferOutput<
  typeof ResendContactReachabilityEmailResponseSchema
>

export const ResendContactReachabilityEmailRequestSchema = v.partial(
  v.object({
    domainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the domain for which you want Route 53 to resend a confirmation email to the registrant contact.',
        ),
      ),
    ]),
  }),
)

export type ResendContactReachabilityEmailRequest = v.InferOutput<
  typeof ResendContactReachabilityEmailRequestSchema
>

export const ResendOperationAuthorizationRequestSchema = v.object({
  OperationId: v.intersect([OperationIdSchema, v.pipe(v.any(), v.description(' Operation ID. '))]),
})

export type ResendOperationAuthorizationRequest = v.InferOutput<
  typeof ResendOperationAuthorizationRequestSchema
>

export const RetrieveDomainAuthCodeResponseSchema = v.pipe(
  v.partial(
    v.object({
      AuthCode: v.intersect([
        DomainAuthCodeSchema,
        v.pipe(v.any(), v.description('The authorization code for the domain.')),
      ]),
    }),
  ),
  v.description('The RetrieveDomainAuthCode response includes the following element.'),
)

export type RetrieveDomainAuthCodeResponse = v.InferOutput<
  typeof RetrieveDomainAuthCodeResponseSchema
>

export const RetrieveDomainAuthCodeRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain that you want to get an authorization code for.'),
      ),
    ]),
  }),
  v.description(
    'A request for the authorization code for the specified domain. To transfer a domain to another registrar, you provide this value to the new registrar.',
  ),
)

export type RetrieveDomainAuthCodeRequest = v.InferOutput<
  typeof RetrieveDomainAuthCodeRequestSchema
>

export const TransferDomainResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The TransferDomain response includes the following element.'),
)

export type TransferDomainResponse = v.InferOutput<typeof TransferDomainResponseSchema>

export const TransferDomainRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the domain that you want to transfer to Route 53. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul>',
        ),
      ),
    ]),
    IdnLangCode: v.optional(
      v.intersect([LangCodeSchema, v.pipe(v.any(), v.description('Reserved for future use.'))]),
    ),
    DurationInYears: v.intersect([
      DurationInYearsSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The number of years that you want to register the domain for. Domains are registered for a minimum of one year. The maximum period depends on the top-level domain.</p> <p>Default: 1</p>',
        ),
      ),
    ]),
    Nameservers: v.optional(
      v.intersect([
        NameserverListSchema,
        v.pipe(v.any(), v.description('Contains details for the host and glue IP addresses.')),
      ]),
    ),
    AuthCode: v.optional(
      v.intersect([
        DomainAuthCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The authorization code for the domain. You get this value from the current registrar.',
          ),
        ),
      ]),
    ),
    AutoRenew: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether the domain will be automatically renewed (true) or not (false). Auto renewal only takes effect after the account is charged.</p> <p>Default: true</p>',
          ),
        ),
      ]),
    ),
    AdminContact: v.intersect([
      ContactDetailSchema,
      v.pipe(v.any(), v.description('Provides detailed contact information.')),
    ]),
    RegistrantContact: v.intersect([
      ContactDetailSchema,
      v.pipe(v.any(), v.description('Provides detailed contact information.')),
    ]),
    TechContact: v.intersect([
      ContactDetailSchema,
      v.pipe(v.any(), v.description('Provides detailed contact information.')),
    ]),
    PrivacyProtectAdminContact: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the admin contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
          ),
        ),
      ]),
    ),
    PrivacyProtectRegistrantContact: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (domain owner).</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
          ),
        ),
      ]),
    ),
    PrivacyProtectTechContact: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the technical contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('The TransferDomain request includes the following elements.'),
)

export type TransferDomainRequest = v.InferOutput<typeof TransferDomainRequestSchema>

export const TransferDomainToAnotherAwsAccountResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          ),
        ),
      ]),
      Password: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'To finish transferring a domain to another Amazon Web Services account, the account that the domain is being transferred to must submit an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AcceptDomainTransferFromAnotherAwsAccount.html">AcceptDomainTransferFromAnotherAwsAccount</a> request. The request must include the value of the <code>Password</code> element that was returned in the <code>TransferDomainToAnotherAwsAccount</code> response.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'The <code>TransferDomainToAnotherAwsAccount</code> response includes the following elements.',
  ),
)

export type TransferDomainToAnotherAwsAccountResponse = v.InferOutput<
  typeof TransferDomainToAnotherAwsAccountResponseSchema
>

export const AccountIdSchema = v.pipe(v.string(), v.regex(/^(\d{12})$/), v.codePoints(12))

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const TransferDomainToAnotherAwsAccountRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the domain that you want to transfer from the current Amazon Web Services account to another account.',
        ),
      ),
    ]),
    AccountId: v.intersect([
      AccountIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The account ID of the Amazon Web Services account that you want to transfer the domain to, for example, <code>111122223333</code>.',
        ),
      ),
    ]),
  }),
  v.description('The TransferDomainToAnotherAwsAccount request includes the following elements.'),
)

export type TransferDomainToAnotherAwsAccountRequest = v.InferOutput<
  typeof TransferDomainToAnotherAwsAccountRequestSchema
>

export const UpdateDomainContactResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The UpdateDomainContact response includes the following element.'),
)

export type UpdateDomainContactResponse = v.InferOutput<typeof UpdateDomainContactResponseSchema>

export const ConsentSchema = v.pipe(
  v.object({
    MaxPrice: v.intersect([
      PriceSchema,
      v.pipe(v.any(), v.description(' Maximum amount the customer agreed to accept. ')),
    ]),
    Currency: v.intersect([
      CurrencySchema,
      v.pipe(v.any(), v.description(' Currency for the <code>MaxPrice</code>. ')),
    ]),
  }),
  v.description(" Customer's consent for the owner change request. "),
)

export type Consent = v.InferOutput<typeof ConsentSchema>

export const UpdateDomainContactRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain that you want to update contact information for.'),
      ),
    ]),
    AdminContact: v.optional(
      v.intersect([
        ContactDetailSchema,
        v.pipe(v.any(), v.description('Provides detailed contact information.')),
      ]),
    ),
    RegistrantContact: v.optional(
      v.intersect([
        ContactDetailSchema,
        v.pipe(v.any(), v.description('Provides detailed contact information.')),
      ]),
    ),
    TechContact: v.optional(
      v.intersect([
        ContactDetailSchema,
        v.pipe(v.any(), v.description('Provides detailed contact information.')),
      ]),
    ),
    Consent: v.optional(
      v.intersect([
        ConsentSchema,
        v.pipe(v.any(), v.description(" Customer's consent for the owner change request. ")),
      ]),
    ),
  }),
  v.description('The UpdateDomainContact request includes the following elements.'),
)

export type UpdateDomainContactRequest = v.InferOutput<typeof UpdateDomainContactRequestSchema>

export const UpdateDomainContactPrivacyResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier for tracking the progress of the request. To use this ID to query the operation status, use GetOperationDetail.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The UpdateDomainContactPrivacy response includes the following element.'),
)

export type UpdateDomainContactPrivacyResponse = v.InferOutput<
  typeof UpdateDomainContactPrivacyResponseSchema
>

export const UpdateDomainContactPrivacyRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain that you want to update the privacy setting for.'),
      ),
    ]),
    AdminPrivacy: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the admin contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note>',
          ),
        ),
      ]),
    ),
    RegistrantPrivacy: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (domain owner).</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note>',
          ),
        ),
      ]),
    ),
    TechPrivacy: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the technical contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note>',
          ),
        ),
      ]),
    ),
  }),
  v.description('The UpdateDomainContactPrivacy request includes the following elements.'),
)

export type UpdateDomainContactPrivacyRequest = v.InferOutput<
  typeof UpdateDomainContactPrivacyRequestSchema
>

export const UpdateDomainNameserversResponseSchema = v.pipe(
  v.partial(
    v.object({
      OperationId: v.intersect([
        OperationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          ),
        ),
      ]),
    }),
  ),
  v.description('The UpdateDomainNameservers response includes the following element.'),
)

export type UpdateDomainNameserversResponse = v.InferOutput<
  typeof UpdateDomainNameserversResponseSchema
>

export const FIAuthKeySchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))

export type FIAuthKey = v.InferOutput<typeof FIAuthKeySchema>

export const UpdateDomainNameserversRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the domain that you want to change name servers for.'),
      ),
    ]),
    FIAuthKey: v.optional(
      v.intersect([
        FIAuthKeySchema,
        v.pipe(
          v.any(),
          v.description('The authorization key for .fi domains'),
          v.metadata({ deprecated: true }),
        ),
      ]),
    ),
    Nameservers: v.intersect([
      NameserverListSchema,
      v.pipe(v.any(), v.description('A list of new name servers for the domain.')),
    ]),
  }),
  v.description(
    '<p>Replaces the current set of name servers for the domain with the specified set of name servers. If you use Amazon Route 53 as your DNS service, specify the four name servers in the delegation set for the hosted zone for the domain.</p> <p>If successful, this operation returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email. </p>',
  ),
)

export type UpdateDomainNameserversRequest = v.InferOutput<
  typeof UpdateDomainNameserversRequestSchema
>

export const UpdateTagsForDomainResponseSchema = v.partial(v.object({}))

export type UpdateTagsForDomainResponse = v.InferOutput<typeof UpdateTagsForDomainResponseSchema>

export const UpdateTagsForDomainRequestSchema = v.pipe(
  v.object({
    DomainName: v.intersect([
      DomainNameSchema,
      v.pipe(v.any(), v.description('The domain for which you want to add or update tags.')),
    ]),
    TagsToUpdate: v.optional(
      v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of the tag keys and values that you want to add or update. If you specify a key that already exists, the corresponding value will be replaced.',
          ),
        ),
      ]),
    ),
  }),
  v.description('The UpdateTagsForDomainRequest includes the following elements.'),
)

export type UpdateTagsForDomainRequest = v.InferOutput<typeof UpdateTagsForDomainRequestSchema>

export const InvoiceIdSchema = v.string()

export type InvoiceId = v.InferOutput<typeof InvoiceIdSchema>

export const BillingRecordSchema = v.pipe(
  v.partial(
    v.object({
      DomainName: v.intersect([
        DomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the domain that the billing record applies to. If the domain name contains characters other than a-z, 0-9, and - (hyphen), such as an internationalized domain name, then this value is in Punycode. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html">DNS Domain Name Format</a> in the <i>Amazon Route 53 Developer Guide</i>.',
          ),
        ),
      ]),
      Operation: v.intersect([
        OperationTypeSchema,
        v.pipe(v.any(), v.description('The operation that you were charged for.')),
      ]),
      InvoiceId: v.intersect([
        InvoiceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID of the invoice that is associated with the billing record.'),
        ),
      ]),
      BillDate: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date that the operation was billed, in Unix format.')),
      ]),
      Price: v.intersect([
        PriceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The price that you were charged for the operation, in US dollars.</p> <p>Example value: 12.0</p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('Information for one billing record.'),
)

export type BillingRecord = v.InferOutput<typeof BillingRecordSchema>

export const BillingRecordsSchema = v.array(BillingRecordSchema)

export type BillingRecords = v.InferOutput<typeof BillingRecordsSchema>

export const ViewBillingResponseSchema = v.pipe(
  v.partial(
    v.object({
      NextPageMarker: v.intersect([
        PageMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are more billing records than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>.',
          ),
        ),
      ]),
      BillingRecords: v.intersect([
        BillingRecordsSchema,
        v.pipe(v.any(), v.description('A summary of billing records.')),
      ]),
    }),
  ),
  v.description('The ViewBilling response includes the following elements.'),
)

export type ViewBillingResponse = v.InferOutput<typeof ViewBillingResponseSchema>

export const ViewBillingRequestSchema = v.pipe(
  v.partial(
    v.object({
      Start: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The beginning date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
          ),
        ),
      ]),
      End: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The end date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
          ),
        ),
      ]),
      Marker: v.intersect([
        PageMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For an initial request for a list of billing records, omit this element. If the number of billing records that are associated with the current Amazon Web Services account during the specified period is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional billing records. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element. </p> <p>Constraints: The marker must match the value of <code>NextPageMarker</code> that was returned in the previous response.</p>',
          ),
        ),
      ]),
      MaxItems: v.intersect([
        PageMaxItemsSchema,
        v.pipe(
          v.any(),
          v.description('<p>The number of billing records to be returned.</p> <p>Default: 20</p>'),
        ),
      ]),
    }),
  ),
  v.description('The ViewBilling request includes the following elements.'),
)

export type ViewBillingRequest = v.InferOutput<typeof ViewBillingRequestSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount',
      ),
    }),
    json: AcceptDomainTransferFromAnotherAwsAccountRequestSchema,
    response: AcceptDomainTransferFromAnotherAwsAccountResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Domains_v20140515.AssociateDelegationSignerToDomain'),
    }),
    json: AssociateDelegationSignerToDomainRequestSchema,
    response: AssociateDelegationSignerToDomainResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount'),
    }),
    json: CancelDomainTransferToAnotherAwsAccountRequestSchema,
    response: CancelDomainTransferToAnotherAwsAccountResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.CheckDomainAvailability'),
  }),
  json: CheckDomainAvailabilityRequestSchema,
  response: CheckDomainAvailabilityResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Domains_v20140515.CheckDomainTransferability'),
    }),
    json: CheckDomainTransferabilityRequestSchema,
    response: CheckDomainTransferabilityResponseSchema,
  },
)

export const postXAmzTargetRoute53DomainsV20140515DeleteDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.DeleteDomain'),
  }),
  json: DeleteDomainRequestSchema,
  response: DeleteDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515DeleteTagsForDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.DeleteTagsForDomain'),
  }),
  json: DeleteTagsForDomainRequestSchema,
  response: DeleteTagsForDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.DisableDomainAutoRenew'),
  }),
  json: DisableDomainAutoRenewRequestSchema,
  response: DisableDomainAutoRenewResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515DisableDomainTransferLockHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.DisableDomainTransferLock'),
  }),
  json: DisableDomainTransferLockRequestSchema,
  response: DisableDomainTransferLockResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Domains_v20140515.DisassociateDelegationSignerFromDomain'),
    }),
    json: DisassociateDelegationSignerFromDomainRequestSchema,
    response: DisassociateDelegationSignerFromDomainResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.EnableDomainAutoRenew'),
  }),
  json: EnableDomainAutoRenewRequestSchema,
  response: EnableDomainAutoRenewResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515EnableDomainTransferLockHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.EnableDomainTransferLock'),
  }),
  json: EnableDomainTransferLockRequestSchema,
  response: EnableDomainTransferLockResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Domains_v20140515.GetContactReachabilityStatus'),
    }),
    json: GetContactReachabilityStatusRequestSchema,
    response: GetContactReachabilityStatusResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515GetDomainDetailHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.GetDomainDetail'),
  }),
  json: GetDomainDetailRequestSchema,
  response: GetDomainDetailResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515GetDomainSuggestionsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.GetDomainSuggestions'),
  }),
  json: GetDomainSuggestionsRequestSchema,
  response: GetDomainSuggestionsResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515GetOperationDetailHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.GetOperationDetail'),
  }),
  json: GetOperationDetailRequestSchema,
  response: GetOperationDetailResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515ListDomainsHandler = defineHandler({
  query: v.partial(v.object({ MaxItems: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.ListDomains'),
  }),
  json: ListDomainsRequestSchema,
  response: ListDomainsResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515ListOperationsHandler = defineHandler({
  query: v.partial(v.object({ MaxItems: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.ListOperations'),
  }),
  json: ListOperationsRequestSchema,
  response: ListOperationsResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515ListPricesHandler = defineHandler({
  query: v.partial(v.object({ MaxItems: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.ListPrices'),
  }),
  json: ListPricesRequestSchema,
  response: ListPricesResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515ListTagsForDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.ListTagsForDomain'),
  }),
  json: ListTagsForDomainRequestSchema,
  response: ListTagsForDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515PushDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.PushDomain'),
  }),
  json: PushDomainRequestSchema,
})

export const postXAmzTargetRoute53DomainsV20140515RegisterDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.RegisterDomain'),
  }),
  json: RegisterDomainRequestSchema,
  response: RegisterDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
      ),
    }),
    json: RejectDomainTransferFromAnotherAwsAccountRequestSchema,
    response: RejectDomainTransferFromAnotherAwsAccountResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515RenewDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.RenewDomain'),
  }),
  json: RenewDomainRequestSchema,
  response: RenewDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Domains_v20140515.ResendContactReachabilityEmail'),
    }),
    json: ResendContactReachabilityEmailRequestSchema,
    response: ResendContactReachabilityEmailResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Domains_v20140515.ResendOperationAuthorization'),
    }),
    json: ResendOperationAuthorizationRequestSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.RetrieveDomainAuthCode'),
  }),
  json: RetrieveDomainAuthCodeRequestSchema,
  response: RetrieveDomainAuthCodeResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515TransferDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.TransferDomain'),
  }),
  json: TransferDomainRequestSchema,
  response: TransferDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Domains_v20140515.TransferDomainToAnotherAwsAccount'),
    }),
    json: TransferDomainToAnotherAwsAccountRequestSchema,
    response: TransferDomainToAnotherAwsAccountResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515UpdateDomainContactHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.UpdateDomainContact'),
  }),
  json: UpdateDomainContactRequestSchema,
  response: UpdateDomainContactResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyHandler = defineHandler(
  {
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('Route53Domains_v20140515.UpdateDomainContactPrivacy'),
    }),
    json: UpdateDomainContactPrivacyRequestSchema,
    response: UpdateDomainContactPrivacyResponseSchema,
  },
)

export const postXAmzTargetRoute53DomainsV20140515UpdateDomainNameserversHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.UpdateDomainNameservers'),
  }),
  json: UpdateDomainNameserversRequestSchema,
  response: UpdateDomainNameserversResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515UpdateTagsForDomainHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.UpdateTagsForDomain'),
  }),
  json: UpdateTagsForDomainRequestSchema,
  response: UpdateTagsForDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515ViewBillingHandler = defineHandler({
  query: v.partial(v.object({ MaxItems: v.string(), Marker: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('Route53Domains_v20140515.ViewBilling'),
  }),
  json: ViewBillingRequestSchema,
  response: ViewBillingResponseSchema,
})
