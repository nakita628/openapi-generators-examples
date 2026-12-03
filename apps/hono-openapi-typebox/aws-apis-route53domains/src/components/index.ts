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

export const OperationIdSchema = Type.String({ ref: 'OperationId', maxLength: 255 })

export type OperationId = Static<typeof OperationIdSchema>

export const AcceptDomainTransferFromAnotherAwsAccountResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'AcceptDomainTransferFromAnotherAwsAccountResponse',
    description:
      'The AcceptDomainTransferFromAnotherAwsAccount response includes the following element.',
  },
)

export type AcceptDomainTransferFromAnotherAwsAccountResponse = Static<
  typeof AcceptDomainTransferFromAnotherAwsAccountResponseSchema
>

export const DomainNameSchema = Type.String({ ref: 'DomainName', maxLength: 255 })

export type DomainName = Static<typeof DomainNameSchema>

export const StringSchema = Type.String({ ref: 'String' })

export type String = Static<typeof StringSchema>

export const AcceptDomainTransferFromAnotherAwsAccountRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'The name of the domain that was specified when another Amazon Web Services account submitted a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a> request. ',
      }),
    ]),
    Password: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The password that was returned by the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a> request. ',
      }),
    ]),
  },
  {
    ref: 'AcceptDomainTransferFromAnotherAwsAccountRequest',
    description:
      'The AcceptDomainTransferFromAnotherAwsAccount request includes the following elements.',
  },
)

export type AcceptDomainTransferFromAnotherAwsAccountRequest = Static<
  typeof AcceptDomainTransferFromAnotherAwsAccountRequestSchema
>

export const InvalidInputSchema = Type.Any({ ref: 'InvalidInput' })

export type InvalidInput = Static<typeof InvalidInputSchema>

export const OperationLimitExceededSchema = Type.Any({ ref: 'OperationLimitExceeded' })

export type OperationLimitExceeded = Static<typeof OperationLimitExceededSchema>

export const DomainLimitExceededSchema = Type.Any({ ref: 'DomainLimitExceeded' })

export type DomainLimitExceeded = Static<typeof DomainLimitExceededSchema>

export const UnsupportedTLDSchema = Type.Any({ ref: 'UnsupportedTLD' })

export type UnsupportedTLD = Static<typeof UnsupportedTLDSchema>

export const AssociateDelegationSignerToDomainResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'The identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
      ]),
    ),
  },
  { ref: 'AssociateDelegationSignerToDomainResponse' },
)

export type AssociateDelegationSignerToDomainResponse = Static<
  typeof AssociateDelegationSignerToDomainResponseSchema
>

export const NullableIntegerSchema = Type.Integer({ ref: 'NullableInteger' })

export type NullableInteger = Static<typeof NullableIntegerSchema>

export const DnssecPublicKeySchema = Type.String({ ref: 'DnssecPublicKey', maxLength: 32768 })

export type DnssecPublicKey = Static<typeof DnssecPublicKeySchema>

export const DnssecSigningAttributesSchema = Type.Object(
  {
    Algorithm: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description: ' Algorithm which was used to generate the digest from the public key. ',
        }),
      ]),
    ),
    Flags: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            "<p>Defines the type of key. It can be either a KSK (key-signing-key, value 257) or ZSK (zone-signing-key, value 256). Using KSK is always encouraged. Only use ZSK if your DNS provider isn't Route 53 and you don’t have KSK available.</p> <p>If you have KSK and ZSK keys, always use KSK to create a delegations signer (DS) record. If you have ZSK keys only – use ZSK to create a DS record.</p>",
        }),
      ]),
    ),
    PublicKey: Type.Optional(
      Type.Intersect([
        DnssecPublicKeySchema,
        Type.Any({
          description:
            ' The base64-encoded public key part of the key pair that is passed to the registry. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DnssecSigningAttributes',
    description:
      'Information about a delegation signer (DS) record that was created in the registry by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>. ',
  },
)

export type DnssecSigningAttributes = Static<typeof DnssecSigningAttributesSchema>

export const AssociateDelegationSignerToDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain.' }),
    ]),
    SigningAttributes: Type.Intersect([
      DnssecSigningAttributesSchema,
      Type.Any({
        description:
          'The information about a key, including the algorithm, public key-value, and flags.',
      }),
    ]),
  },
  { ref: 'AssociateDelegationSignerToDomainRequest' },
)

export type AssociateDelegationSignerToDomainRequest = Static<
  typeof AssociateDelegationSignerToDomainRequestSchema
>

export const DuplicateRequestSchema = Type.Any({ ref: 'DuplicateRequest' })

export type DuplicateRequest = Static<typeof DuplicateRequestSchema>

export const TLDRulesViolationSchema = Type.Any({ ref: 'TLDRulesViolation' })

export type TLDRulesViolation = Static<typeof TLDRulesViolationSchema>

export const DnssecLimitExceededSchema = Type.Any({ ref: 'DnssecLimitExceeded' })

export type DnssecLimitExceeded = Static<typeof DnssecLimitExceededSchema>

export const CancelDomainTransferToAnotherAwsAccountResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            "The identifier that <code>TransferDomainToAnotherAwsAccount</code> returned to track the progress of the request. Because the transfer request was canceled, the value is no longer valid, and you can't use <code>GetOperationDetail</code> to query the operation status.",
        }),
      ]),
    ),
  },
  {
    ref: 'CancelDomainTransferToAnotherAwsAccountResponse',
    description:
      'The <code>CancelDomainTransferToAnotherAwsAccount</code> response includes the following element.',
  },
)

export type CancelDomainTransferToAnotherAwsAccountResponse = Static<
  typeof CancelDomainTransferToAnotherAwsAccountResponseSchema
>

export const CancelDomainTransferToAnotherAwsAccountRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'The name of the domain for which you want to cancel the transfer to another Amazon Web Services account.',
      }),
    ]),
  },
  {
    ref: 'CancelDomainTransferToAnotherAwsAccountRequest',
    description:
      'The CancelDomainTransferToAnotherAwsAccount request includes the following element.',
  },
)

export type CancelDomainTransferToAnotherAwsAccountRequest = Static<
  typeof CancelDomainTransferToAnotherAwsAccountRequestSchema
>

export const DomainAvailabilitySchema = Type.Union(
  [
    Type.Literal('AVAILABLE'),
    Type.Literal('AVAILABLE_RESERVED'),
    Type.Literal('AVAILABLE_PREORDER'),
    Type.Literal('UNAVAILABLE'),
    Type.Literal('UNAVAILABLE_PREMIUM'),
    Type.Literal('UNAVAILABLE_RESTRICTED'),
    Type.Literal('RESERVED'),
    Type.Literal('DONT_KNOW'),
  ],
  { ref: 'DomainAvailability' },
)

export type DomainAvailability = Static<typeof DomainAvailabilitySchema>

export const CheckDomainAvailabilityResponseSchema = Type.Object(
  {
    Availability: Type.Optional(
      Type.Intersect([
        DomainAvailabilitySchema,
        Type.Any({
          description:
            "<p>Whether the domain name is available for registering.</p> <note> <p>You can register only domains designated as <code>AVAILABLE</code>.</p> </note> <p>Valid values:</p> <dl> <dt>AVAILABLE</dt> <dd> <p>The domain name is available.</p> </dd> <dt>AVAILABLE_RESERVED</dt> <dd> <p>The domain name is reserved under specific conditions.</p> </dd> <dt>AVAILABLE_PREORDER</dt> <dd> <p>The domain name is available and can be preordered.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>The TLD registry didn't reply with a definitive answer about whether the domain name is available. Route 53 can return this response for a variety of reasons, for example, the registry is performing maintenance. Try again later.</p> </dd> <dt>PENDING</dt> <dd> <p>The TLD registry didn't return a response in the expected amount of time. When the response is delayed, it usually takes just a few extra seconds. You can resubmit the request immediately.</p> </dd> <dt>RESERVED</dt> <dd> <p>The domain name has been reserved for another person or organization.</p> </dd> <dt>UNAVAILABLE</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_PREMIUM</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_RESTRICTED</dt> <dd> <p>The domain name is forbidden.</p> </dd> </dl>",
        }),
      ]),
    ),
  },
  {
    ref: 'CheckDomainAvailabilityResponse',
    description: 'The CheckDomainAvailability response includes the following elements.',
  },
)

export type CheckDomainAvailabilityResponse = Static<typeof CheckDomainAvailabilityResponseSchema>

export const LangCodeSchema = Type.String({ ref: 'LangCode', maxLength: 3 })

export type LangCode = Static<typeof LangCodeSchema>

export const CheckDomainAvailabilityRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          '<p>The name of the domain that you want to get availability for. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul> <p>Internationalized domain names are not supported for some top-level domains. To determine whether the TLD that you want to use supports internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html#domain-name-format-idns">Formatting Internationalized Domain Names</a>. </p>',
      }),
    ]),
    IdnLangCode: Type.Optional(
      Type.Intersect([LangCodeSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
  },
  {
    ref: 'CheckDomainAvailabilityRequest',
    description: 'The CheckDomainAvailability request contains the following elements.',
  },
)

export type CheckDomainAvailabilityRequest = Static<typeof CheckDomainAvailabilityRequestSchema>

export const TransferableSchema = Type.Union(
  [
    Type.Literal('TRANSFERABLE'),
    Type.Literal('UNTRANSFERABLE'),
    Type.Literal('DONT_KNOW'),
    Type.Literal('DOMAIN_IN_OWN_ACCOUNT'),
    Type.Literal('DOMAIN_IN_ANOTHER_ACCOUNT'),
    Type.Literal('PREMIUM_DOMAIN'),
  ],
  {
    ref: 'Transferable',
    description:
      "<p>Whether the domain name can be transferred to Route 53.</p> <note> <p>You can transfer only domains that have a value of <code>TRANSFERABLE</code> or <code>Transferable</code>.</p> </note> <p>Valid values:</p> <dl> <dt>TRANSFERABLE</dt> <dd> <p>The domain name can be transferred to Route 53.</p> </dd> <dt>UNTRANSFERRABLE</dt> <dd> <p>The domain name can't be transferred to Route 53.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>Reserved for future use.</p> </dd> <dt>DOMAIN_IN_OWN_ACCOUNT</dt> <dd> <p>The domain already exists in the current Amazon Web Services account.</p> </dd> <dt>DOMAIN_IN_ANOTHER_ACCOUNT</dt> <dd> <p> the domain exists in another Amazon Web Services account.</p> </dd> <dt>PREMIUM_DOMAIN</dt> <dd> <p>Premium domain transfer is not supported.</p> </dd> </dl>",
  },
)

export type Transferable = Static<typeof TransferableSchema>

export const DomainTransferabilitySchema = Type.Object(
  { Transferable: Type.Optional(TransferableSchema) },
  {
    ref: 'DomainTransferability',
    description:
      'A complex type that contains information about whether the specified domain can be transferred to Route 53.',
  },
)

export type DomainTransferability = Static<typeof DomainTransferabilitySchema>

export const CheckDomainTransferabilityResponseSchema = Type.Object(
  {
    Transferability: Type.Optional(
      Type.Intersect([
        DomainTransferabilitySchema,
        Type.Any({
          description:
            'A complex type that contains information about whether the specified domain can be transferred to Route 53.',
        }),
      ]),
    ),
  },
  {
    ref: 'CheckDomainTransferabilityResponse',
    description: 'The CheckDomainTransferability response includes the following elements.',
  },
)

export type CheckDomainTransferabilityResponse = Static<
  typeof CheckDomainTransferabilityResponseSchema
>

export const DomainAuthCodeSchema = Type.String({ ref: 'DomainAuthCode', maxLength: 1024 })

export type DomainAuthCode = Static<typeof DomainAuthCodeSchema>

export const CheckDomainTransferabilityRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          '<p>The name of the domain that you want to transfer to Route 53. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul>',
      }),
    ]),
    AuthCode: Type.Optional(
      Type.Intersect([
        DomainAuthCodeSchema,
        Type.Any({
          description:
            'If the registrar for the top-level domain (TLD) requires an authorization code to transfer the domain, the code that you got from the current registrar for the domain.',
        }),
      ]),
    ),
  },
  {
    ref: 'CheckDomainTransferabilityRequest',
    description: 'The CheckDomainTransferability request contains the following elements.',
  },
)

export type CheckDomainTransferabilityRequest = Static<
  typeof CheckDomainTransferabilityRequestSchema
>

export const DeleteDomainResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteDomainResponse' },
)

export type DeleteDomainResponse = Static<typeof DeleteDomainResponseSchema>

export const DeleteDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'Name of the domain to be deleted.' }),
    ]),
  },
  { ref: 'DeleteDomainRequest' },
)

export type DeleteDomainRequest = Static<typeof DeleteDomainRequestSchema>

export const DeleteTagsForDomainResponseSchema = Type.Object(
  {},
  { ref: 'DeleteTagsForDomainResponse' },
)

export type DeleteTagsForDomainResponse = Static<typeof DeleteTagsForDomainResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagKeyListSchema = Type.Array(TagKeySchema, { ref: 'TagKeyList' })

export type TagKeyList = Static<typeof TagKeyListSchema>

export const DeleteTagsForDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The domain for which you want to delete one or more tags.' }),
    ]),
    TagsToDelete: Type.Intersect([
      TagKeyListSchema,
      Type.Any({ description: 'A list of tag keys to delete.' }),
    ]),
  },
  {
    ref: 'DeleteTagsForDomainRequest',
    description: 'The DeleteTagsForDomainRequest includes the following elements.',
  },
)

export type DeleteTagsForDomainRequest = Static<typeof DeleteTagsForDomainRequestSchema>

export const DisableDomainAutoRenewResponseSchema = Type.Object(
  {},
  { ref: 'DisableDomainAutoRenewResponse' },
)

export type DisableDomainAutoRenewResponse = Static<typeof DisableDomainAutoRenewResponseSchema>

export const DisableDomainAutoRenewRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain that you want to disable automatic renewal for.',
      }),
    ]),
  },
  { ref: 'DisableDomainAutoRenewRequest' },
)

export type DisableDomainAutoRenewRequest = Static<typeof DisableDomainAutoRenewRequestSchema>

export const DisableDomainTransferLockResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'DisableDomainTransferLockResponse',
    description: 'The DisableDomainTransferLock response includes the following element.',
  },
)

export type DisableDomainTransferLockResponse = Static<
  typeof DisableDomainTransferLockResponseSchema
>

export const DisableDomainTransferLockRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain that you want to remove the transfer lock for.',
      }),
    ]),
  },
  {
    ref: 'DisableDomainTransferLockRequest',
    description: 'The DisableDomainTransferLock request includes the following element.',
  },
)

export type DisableDomainTransferLockRequest = Static<typeof DisableDomainTransferLockRequestSchema>

export const DisassociateDelegationSignerFromDomainResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
      ]),
    ),
  },
  { ref: 'DisassociateDelegationSignerFromDomainResponse' },
)

export type DisassociateDelegationSignerFromDomainResponse = Static<
  typeof DisassociateDelegationSignerFromDomainResponseSchema
>

export const DisassociateDelegationSignerFromDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'Name of the domain.' }),
    ]),
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'An internal identification number assigned to each DS record after it’s created. You can retrieve it as part of DNSSEC information returned by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetDomainDetail.html">GetDomainDetail</a>.',
      }),
    ]),
  },
  { ref: 'DisassociateDelegationSignerFromDomainRequest' },
)

export type DisassociateDelegationSignerFromDomainRequest = Static<
  typeof DisassociateDelegationSignerFromDomainRequestSchema
>

export const EnableDomainAutoRenewResponseSchema = Type.Object(
  {},
  { ref: 'EnableDomainAutoRenewResponse' },
)

export type EnableDomainAutoRenewResponse = Static<typeof EnableDomainAutoRenewResponseSchema>

export const EnableDomainAutoRenewRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain that you want to enable automatic renewal for.',
      }),
    ]),
  },
  { ref: 'EnableDomainAutoRenewRequest' },
)

export type EnableDomainAutoRenewRequest = Static<typeof EnableDomainAutoRenewRequestSchema>

export const EnableDomainTransferLockResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'Identifier for tracking the progress of the request. To use this ID to query the operation status, use GetOperationDetail.',
        }),
      ]),
    ),
  },
  {
    ref: 'EnableDomainTransferLockResponse',
    description: 'The EnableDomainTransferLock response includes the following elements.',
  },
)

export type EnableDomainTransferLockResponse = Static<typeof EnableDomainTransferLockResponseSchema>

export const EnableDomainTransferLockRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain that you want to set the transfer lock for.',
      }),
    ]),
  },
  {
    ref: 'EnableDomainTransferLockRequest',
    description: 'A request to set the transfer lock for the specified domain.',
  },
)

export type EnableDomainTransferLockRequest = Static<typeof EnableDomainTransferLockRequestSchema>

export const ReachabilityStatusSchema = Type.Union(
  [Type.Literal('PENDING'), Type.Literal('DONE'), Type.Literal('EXPIRED')],
  { ref: 'ReachabilityStatus' },
)

export type ReachabilityStatus = Static<typeof ReachabilityStatusSchema>

export const GetContactReachabilityStatusResponseSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description: 'The domain name for which you requested the reachability status.',
        }),
      ]),
    ),
    status: Type.Optional(
      Type.Intersect([
        ReachabilityStatusSchema,
        Type.Any({
          description:
            "<p>Whether the registrant contact has responded. Values include the following:</p> <dl> <dt>PENDING</dt> <dd> <p>We sent the confirmation email and haven't received a response yet.</p> </dd> <dt>DONE</dt> <dd> <p>We sent the email and got confirmation from the registrant contact.</p> </dd> <dt>EXPIRED</dt> <dd> <p>The time limit expired before the registrant contact responded.</p> </dd> </dl>",
        }),
      ]),
    ),
  },
  { ref: 'GetContactReachabilityStatusResponse' },
)

export type GetContactReachabilityStatusResponse = Static<
  typeof GetContactReachabilityStatusResponseSchema
>

export const GetContactReachabilityStatusRequestSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description:
            'The name of the domain for which you want to know whether the registrant contact has confirmed that the email address is valid.',
        }),
      ]),
    ),
  },
  { ref: 'GetContactReachabilityStatusRequest' },
)

export type GetContactReachabilityStatusRequest = Static<
  typeof GetContactReachabilityStatusRequestSchema
>

export const HostNameSchema = Type.String({
  ref: 'HostName',
  pattern: '[a-zA-Z0-9_\\-.]*',
  maxLength: 255,
})

export type HostName = Static<typeof HostNameSchema>

export const GlueIpSchema = Type.String({ ref: 'GlueIp', maxLength: 45 })

export type GlueIp = Static<typeof GlueIpSchema>

export const GlueIpListSchema = Type.Array(GlueIpSchema, { ref: 'GlueIpList' })

export type GlueIpList = Static<typeof GlueIpListSchema>

export const NameserverSchema = Type.Object(
  {
    Name: Type.Intersect([
      HostNameSchema,
      Type.Any({
        description:
          '<p>The fully qualified host name of the name server.</p> <p>Constraint: Maximum 255 characters</p>',
      }),
    ]),
    GlueIps: Type.Optional(
      Type.Intersect([
        GlueIpListSchema,
        Type.Any({
          description:
            '<p>Glue IP address of a name server entry. Glue IP addresses are required only when the name of the name server is a subdomain of the domain. For example, if your domain is example.com and the name server for the domain is ns.example.com, you need to specify the IP address for ns.example.com.</p> <p>Constraints: The list can contain only one IPv4 and one IPv6 address.</p>',
        }),
      ]),
    ),
  },
  { ref: 'Nameserver', description: 'Name server includes the following elements.' },
)

export type Nameserver = Static<typeof NameserverSchema>

export const NameserverListSchema = Type.Array(NameserverSchema, { ref: 'NameserverList' })

export type NameserverList = Static<typeof NameserverListSchema>

export const BooleanSchema = Type.Boolean({ ref: 'Boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const ContactNameSchema = Type.String({ ref: 'ContactName', maxLength: 255 })

export type ContactName = Static<typeof ContactNameSchema>

export const ContactTypeSchema = Type.Union(
  [
    Type.Literal('PERSON'),
    Type.Literal('COMPANY'),
    Type.Literal('ASSOCIATION'),
    Type.Literal('PUBLIC_BODY'),
    Type.Literal('RESELLER'),
  ],
  { ref: 'ContactType' },
)

export type ContactType = Static<typeof ContactTypeSchema>

export const AddressLineSchema = Type.String({ ref: 'AddressLine', maxLength: 255 })

export type AddressLine = Static<typeof AddressLineSchema>

export const CitySchema = Type.String({ ref: 'City', maxLength: 255 })

export type City = Static<typeof CitySchema>

export const StateSchema = Type.String({ ref: 'State', maxLength: 255 })

export type State = Static<typeof StateSchema>

export const CountryCodeSchema = Type.Union(
  [
    Type.Literal('AC'),
    Type.Literal('AD'),
    Type.Literal('AE'),
    Type.Literal('AF'),
    Type.Literal('AG'),
    Type.Literal('AI'),
    Type.Literal('AL'),
    Type.Literal('AM'),
    Type.Literal('AN'),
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
    Type.Literal('BL'),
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
    Type.Literal('CU'),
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
    Type.Literal('IR'),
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
    Type.Literal('KP'),
    Type.Literal('KR'),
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
    Type.Literal('MF'),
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
    Type.Literal('SD'),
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
    Type.Literal('SS'),
    Type.Literal('ST'),
    Type.Literal('SV'),
    Type.Literal('SX'),
    Type.Literal('SY'),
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
  { ref: 'CountryCode' },
)

export type CountryCode = Static<typeof CountryCodeSchema>

export const ZipCodeSchema = Type.String({ ref: 'ZipCode', maxLength: 255 })

export type ZipCode = Static<typeof ZipCodeSchema>

export const ContactNumberSchema = Type.String({ ref: 'ContactNumber', maxLength: 30 })

export type ContactNumber = Static<typeof ContactNumberSchema>

export const EmailSchema = Type.String({ ref: 'Email', maxLength: 254 })

export type Email = Static<typeof EmailSchema>

export const ExtraParamNameSchema = Type.Union(
  [
    Type.Literal('DUNS_NUMBER'),
    Type.Literal('BRAND_NUMBER'),
    Type.Literal('BIRTH_DEPARTMENT'),
    Type.Literal('BIRTH_DATE_IN_YYYY_MM_DD'),
    Type.Literal('BIRTH_COUNTRY'),
    Type.Literal('BIRTH_CITY'),
    Type.Literal('DOCUMENT_NUMBER'),
    Type.Literal('AU_ID_NUMBER'),
    Type.Literal('AU_ID_TYPE'),
    Type.Literal('CA_LEGAL_TYPE'),
    Type.Literal('CA_BUSINESS_ENTITY_TYPE'),
    Type.Literal('CA_LEGAL_REPRESENTATIVE'),
    Type.Literal('CA_LEGAL_REPRESENTATIVE_CAPACITY'),
    Type.Literal('ES_IDENTIFICATION'),
    Type.Literal('ES_IDENTIFICATION_TYPE'),
    Type.Literal('ES_LEGAL_FORM'),
    Type.Literal('FI_BUSINESS_NUMBER'),
    Type.Literal('FI_ID_NUMBER'),
    Type.Literal('FI_NATIONALITY'),
    Type.Literal('FI_ORGANIZATION_TYPE'),
    Type.Literal('IT_NATIONALITY'),
    Type.Literal('IT_PIN'),
    Type.Literal('IT_REGISTRANT_ENTITY_TYPE'),
    Type.Literal('RU_PASSPORT_DATA'),
    Type.Literal('SE_ID_NUMBER'),
    Type.Literal('SG_ID_NUMBER'),
    Type.Literal('VAT_NUMBER'),
    Type.Literal('UK_CONTACT_TYPE'),
    Type.Literal('UK_COMPANY_NUMBER'),
    Type.Literal('EU_COUNTRY_OF_CITIZENSHIP'),
    Type.Literal('AU_PRIORITY_TOKEN'),
  ],
  { ref: 'ExtraParamName' },
)

export type ExtraParamName = Static<typeof ExtraParamNameSchema>

export const ExtraParamValueSchema = Type.String({ ref: 'ExtraParamValue', maxLength: 2048 })

export type ExtraParamValue = Static<typeof ExtraParamValueSchema>

export const ExtraParamSchema = Type.Object(
  {
    Name: Type.Intersect([
      ExtraParamNameSchema,
      Type.Any({
        description:
          '<p>The name of an additional parameter that is required by a top-level domain. Here are the top-level domains that require additional parameters and the names of the parameters that they require:</p> <dl> <dt>.com.au and .net.au</dt> <dd> <ul> <li> <p> <code>AU_ID_NUMBER</code> </p> </li> <li> <p> <code>AU_ID_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>ABN</code> (Australian business number)</p> </li> <li> <p> <code>ACN</code> (Australian company number)</p> </li> <li> <p> <code>TM</code> (Trademark number)</p> </li> </ul> </li> </ul> </dd> <dt>.ca</dt> <dd> <ul> <li> <p> <code>BRAND_NUMBER</code> </p> </li> <li> <p> <code>CA_BUSINESS_ENTITY_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>BANK</code> (Bank)</p> </li> <li> <p> <code>COMMERCIAL_COMPANY</code> (Commercial company)</p> </li> <li> <p> <code>COMPANY</code> (Company)</p> </li> <li> <p> <code>COOPERATION</code> (Cooperation)</p> </li> <li> <p> <code>COOPERATIVE</code> (Cooperative)</p> </li> <li> <p> <code>COOPRIX</code> (Cooprix)</p> </li> <li> <p> <code>CORP</code> (Corporation)</p> </li> <li> <p> <code>CREDIT_UNION</code> (Credit union)</p> </li> <li> <p> <code>FOMIA</code> (Federation of mutual insurance associations)</p> </li> <li> <p> <code>INC</code> (Incorporated)</p> </li> <li> <p> <code>LTD</code> (Limited)</p> </li> <li> <p> <code>LTEE</code> (Limitée)</p> </li> <li> <p> <code>LLC</code> (Limited liability corporation)</p> </li> <li> <p> <code>LLP</code> (Limited liability partnership)</p> </li> <li> <p> <code>LTE</code> (Lte.)</p> </li> <li> <p> <code>MBA</code> (Mutual benefit association)</p> </li> <li> <p> <code>MIC</code> (Mutual insurance company)</p> </li> <li> <p> <code>NFP</code> (Not-for-profit corporation)</p> </li> <li> <p> <code>SA</code> (S.A.)</p> </li> <li> <p> <code>SAVINGS_COMPANY</code> (Savings company)</p> </li> <li> <p> <code>SAVINGS_UNION</code> (Savings union)</p> </li> <li> <p> <code>SARL</code> (Société à responsabilité limitée)</p> </li> <li> <p> <code>TRUST</code> (Trust)</p> </li> <li> <p> <code>ULC</code> (Unlimited liability corporation)</p> </li> </ul> </li> <li> <p> <code>CA_LEGAL_TYPE</code> </p> <p>When <code>ContactType</code> is <code>PERSON</code>, valid values include the following:</p> <ul> <li> <p> <code>ABO</code> (Aboriginal Peoples indigenous to Canada)</p> </li> <li> <p> <code>CCT</code> (Canadian citizen)</p> </li> <li> <p> <code>LGR</code> (Legal Representative of a Canadian Citizen or Permanent Resident)</p> </li> <li> <p> <code>RES</code> (Permanent resident of Canada)</p> </li> </ul> <p>When <code>ContactType</code> is a value other than <code>PERSON</code>, valid values include the following:</p> <ul> <li> <p> <code>ASS</code> (Canadian unincorporated association)</p> </li> <li> <p> <code>CCO</code> (Canadian corporation)</p> </li> <li> <p> <code>EDU</code> (Canadian educational institution)</p> </li> <li> <p> <code>GOV</code> (Government or government entity in Canada)</p> </li> <li> <p> <code>HOP</code> (Canadian Hospital)</p> </li> <li> <p> <code>INB</code> (Indian Band recognized by the Indian Act of Canada)</p> </li> <li> <p> <code>LAM</code> (Canadian Library, Archive, or Museum)</p> </li> <li> <p> <code>MAJ</code> (Her/His Majesty the Queen/King)</p> </li> <li> <p> <code>OMK</code> (Official mark registered in Canada)</p> </li> <li> <p> <code>PLT</code> (Canadian Political Party)</p> </li> <li> <p> <code>PRT</code> (Partnership Registered in Canada)</p> </li> <li> <p> <code>TDM</code> (Trademark registered in Canada)</p> </li> <li> <p> <code>TRD</code> (Canadian Trade Union)</p> </li> <li> <p> <code>TRS</code> (Trust established in Canada)</p> </li> </ul> </li> </ul> </dd> <dt>.es</dt> <dd> <ul> <li> <p> <code>ES_IDENTIFICATION</code> </p> <p>The value of <code>ES_IDENTIFICATION</code> depends on the following values:</p> <ul> <li> <p>The value of <code>ES_LEGAL_FORM</code> </p> </li> <li> <p>The value of <code>ES_IDENTIFICATION_TYPE</code> </p> </li> </ul> <p> <b>If <code>ES_LEGAL_FORM</code> is any value other than <code>INDIVIDUAL</code>:</b> </p> <ul> <li> <p>Specify 1 letter + 8 numbers (CIF [Certificado de Identificación Fiscal])</p> </li> <li> <p>Example: B12345678</p> </li> </ul> <p> <b>If <code>ES_LEGAL_FORM</code> is <code>INDIVIDUAL</code>, the value that you specify for <code>ES_IDENTIFICATION</code> depends on the value of <code>ES_IDENTIFICATION_TYPE</code>:</b> </p> <ul> <li> <p>If <code>ES_IDENTIFICATION_TYPE</code> is <code>DNI_AND_NIF</code> (for Spanish contacts):</p> <ul> <li> <p>Specify 8 numbers + 1 letter (DNI [Documento Nacional de Identidad], NIF [Número de Identificación Fiscal])</p> </li> <li> <p>Example: 12345678M</p> </li> </ul> </li> <li> <p>If <code>ES_IDENTIFICATION_TYPE</code> is <code>NIE</code> (for foreigners with legal residence):</p> <ul> <li> <p>Specify 1 letter + 7 numbers + 1 letter ( NIE [Número de Identidad de Extranjero])</p> </li> <li> <p>Example: Y1234567X</p> </li> </ul> </li> <li> <p>If <code>ES_IDENTIFICATION_TYPE</code> is <code>OTHER</code> (for contacts outside of Spain):</p> <ul> <li> <p>Specify a passport number, drivers license number, or national identity card number</p> </li> </ul> </li> </ul> </li> <li> <p> <code>ES_IDENTIFICATION_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>DNI_AND_NIF</code> (For Spanish contacts)</p> </li> <li> <p> <code>NIE</code> (For foreigners with legal residence)</p> </li> <li> <p> <code>OTHER</code> (For contacts outside of Spain)</p> </li> </ul> </li> <li> <p> <code>ES_LEGAL_FORM</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>ASSOCIATION</code> </p> </li> <li> <p> <code>CENTRAL_GOVERNMENT_BODY</code> </p> </li> <li> <p> <code>CIVIL_SOCIETY</code> </p> </li> <li> <p> <code>COMMUNITY_OF_OWNERS</code> </p> </li> <li> <p> <code>COMMUNITY_PROPERTY</code> </p> </li> <li> <p> <code>CONSULATE</code> </p> </li> <li> <p> <code>COOPERATIVE</code> </p> </li> <li> <p> <code>DESIGNATION_OF_ORIGIN_SUPERVISORY_COUNCIL</code> </p> </li> <li> <p> <code>ECONOMIC_INTEREST_GROUP</code> </p> </li> <li> <p> <code>EMBASSY</code> </p> </li> <li> <p> <code>ENTITY_MANAGING_NATURAL_AREAS</code> </p> </li> <li> <p> <code>FARM_PARTNERSHIP</code> </p> </li> <li> <p> <code>FOUNDATION</code> </p> </li> <li> <p> <code>GENERAL_AND_LIMITED_PARTNERSHIP</code> </p> </li> <li> <p> <code>GENERAL_PARTNERSHIP</code> </p> </li> <li> <p> <code>INDIVIDUAL</code> </p> </li> <li> <p> <code>LIMITED_COMPANY</code> </p> </li> <li> <p> <code>LOCAL_AUTHORITY</code> </p> </li> <li> <p> <code>LOCAL_PUBLIC_ENTITY</code> </p> </li> <li> <p> <code>MUTUAL_INSURANCE_COMPANY</code> </p> </li> <li> <p> <code>NATIONAL_PUBLIC_ENTITY</code> </p> </li> <li> <p> <code>ORDER_OR_RELIGIOUS_INSTITUTION</code> </p> </li> <li> <p> <code>OTHERS (Only for contacts outside of Spain)</code> </p> </li> <li> <p> <code>POLITICAL_PARTY</code> </p> </li> <li> <p> <code>PROFESSIONAL_ASSOCIATION</code> </p> </li> <li> <p> <code>PUBLIC_LAW_ASSOCIATION</code> </p> </li> <li> <p> <code>PUBLIC_LIMITED_COMPANY</code> </p> </li> <li> <p> <code>REGIONAL_GOVERNMENT_BODY</code> </p> </li> <li> <p> <code>REGIONAL_PUBLIC_ENTITY</code> </p> </li> <li> <p> <code>SAVINGS_BANK</code> </p> </li> <li> <p> <code>SPANISH_OFFICE</code> </p> </li> <li> <p> <code>SPORTS_ASSOCIATION</code> </p> </li> <li> <p> <code>SPORTS_FEDERATION</code> </p> </li> <li> <p> <code>SPORTS_LIMITED_COMPANY</code> </p> </li> <li> <p> <code>TEMPORARY_ALLIANCE_OF_ENTERPRISES</code> </p> </li> <li> <p> <code>TRADE_UNION</code> </p> </li> <li> <p> <code>WORKER_OWNED_COMPANY</code> </p> </li> <li> <p> <code>WORKER_OWNED_LIMITED_COMPANY</code> </p> </li> </ul> </li> </ul> </dd> <dt>.eu</dt> <dd> <ul> <li> <p> <code> EU_COUNTRY_OF_CITIZENSHIP</code> </p> </li> </ul> </dd> <dt>.fi</dt> <dd> <ul> <li> <p> <code>BIRTH_DATE_IN_YYYY_MM_DD</code> </p> </li> <li> <p> <code>FI_BUSINESS_NUMBER</code> </p> </li> <li> <p> <code>FI_ID_NUMBER</code> </p> </li> <li> <p> <code>FI_NATIONALITY</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>FINNISH</code> </p> </li> <li> <p> <code>NOT_FINNISH</code> </p> </li> </ul> </li> <li> <p> <code>FI_ORGANIZATION_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>COMPANY</code> </p> </li> <li> <p> <code>CORPORATION</code> </p> </li> <li> <p> <code>GOVERNMENT</code> </p> </li> <li> <p> <code>INSTITUTION</code> </p> </li> <li> <p> <code>POLITICAL_PARTY</code> </p> </li> <li> <p> <code>PUBLIC_COMMUNITY</code> </p> </li> <li> <p> <code>TOWNSHIP</code> </p> </li> </ul> </li> </ul> </dd> <dt>.fr</dt> <dd> <ul> <li> <p> <code>BIRTH_CITY</code> </p> </li> <li> <p> <code>BIRTH_COUNTRY</code> </p> </li> <li> <p> <code>BIRTH_DATE_IN_YYYY_MM_DD</code> </p> </li> <li> <p> <code>BIRTH_DEPARTMENT</code>: Specify the INSEE code that corresponds with the department where the contact was born. If the contact was born somewhere other than France or its overseas departments, specify <code>99</code>. For more information, including a list of departments and the corresponding INSEE numbers, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Departments_of_France">Departments of France</a>.</p> </li> <li> <p> <code>BRAND_NUMBER</code> </p> </li> </ul> </dd> <dt>.it</dt> <dd> <ul> <li> <p> <code>IT_NATIONALITY</code> </p> </li> <li> <p> <code>IT_PIN</code> </p> </li> <li> <p> <code>IT_REGISTRANT_ENTITY_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>FOREIGNERS</code> </p> </li> <li> <p> <code>FREELANCE_WORKERS</code> (Freelance workers and professionals)</p> </li> <li> <p> <code>ITALIAN_COMPANIES</code> (Italian companies and one-person companies)</p> </li> <li> <p> <code>NON_PROFIT_ORGANIZATIONS</code> </p> </li> <li> <p> <code>OTHER_SUBJECTS</code> </p> </li> <li> <p> <code>PUBLIC_ORGANIZATIONS</code> </p> </li> </ul> </li> </ul> </dd> <dt>.ru</dt> <dd> <ul> <li> <p> <code>BIRTH_DATE_IN_YYYY_MM_DD</code> </p> </li> <li> <p> <code>RU_PASSPORT_DATA</code> </p> </li> </ul> </dd> <dt>.se</dt> <dd> <ul> <li> <p> <code>BIRTH_COUNTRY</code> </p> </li> <li> <p> <code>SE_ID_NUMBER</code> </p> </li> </ul> </dd> <dt>.sg</dt> <dd> <ul> <li> <p> <code>SG_ID_NUMBER</code> </p> </li> </ul> </dd> <dt>.uk, .co.uk, .me.uk, and .org.uk</dt> <dd> <ul> <li> <p> <code>UK_CONTACT_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>CRC</code> (UK Corporation by Royal Charter)</p> </li> <li> <p> <code>FCORP</code> (Non-UK Corporation)</p> </li> <li> <p> <code>FIND</code> (Non-UK Individual, representing self)</p> </li> <li> <p> <code>FOTHER</code> (Non-UK Entity that does not fit into any other category)</p> </li> <li> <p> <code>GOV</code> (UK Government Body)</p> </li> <li> <p> <code>IND</code> (UK Individual (representing self))</p> </li> <li> <p> <code>IP</code> (UK Industrial/Provident Registered Company)</p> </li> <li> <p> <code>LLP</code> (UK Limited Liability Partnership)</p> </li> <li> <p> <code>LTD</code> (UK Limited Company)</p> </li> <li> <p> <code>OTHER</code> (UK Entity that does not fit into any other category)</p> </li> <li> <p> <code>PLC</code> (UK Public Limited Company)</p> </li> <li> <p> <code>PTNR</code> (UK Partnership)</p> </li> <li> <p> <code>RCHAR</code> (UK Registered Charity)</p> </li> <li> <p> <code>SCH</code> (UK School)</p> </li> <li> <p> <code>STAT</code> (UK Statutory Body)</p> </li> <li> <p> <code>STRA</code> (UK Sole Trader)</p> </li> </ul> </li> <li> <p> <code>UK_COMPANY_NUMBER</code> </p> </li> </ul> </dd> </dl> <p>In addition, many TLDs require a <code>VAT_NUMBER</code>.</p>',
      }),
    ]),
    Value: Type.Intersect([
      ExtraParamValueSchema,
      Type.Any({ description: 'The value that corresponds with the name of an extra parameter.' }),
    ]),
  },
  { ref: 'ExtraParam', description: 'ExtraParam includes the following elements.' },
)

export type ExtraParam = Static<typeof ExtraParamSchema>

export const ExtraParamListSchema = Type.Array(ExtraParamSchema, { ref: 'ExtraParamList' })

export type ExtraParamList = Static<typeof ExtraParamListSchema>

export const ContactDetailSchema = Type.Object(
  {
    FirstName: Type.Optional(
      Type.Intersect([ContactNameSchema, Type.Any({ description: 'First name of contact.' })]),
    ),
    LastName: Type.Optional(
      Type.Intersect([ContactNameSchema, Type.Any({ description: 'Last name of contact.' })]),
    ),
    ContactType: Type.Optional(
      Type.Intersect([
        ContactTypeSchema,
        Type.Any({
          description:
            '<p>Indicates whether the contact is a person, company, association, or public organization. Note the following:</p> <ul> <li> <p>If you specify a value other than <code>PERSON</code>, you must also specify a value for <code>OrganizationName</code>.</p> </li> <li> <p>For some TLDs, the privacy protection available depends on the value that you specify for <code>Contact Type</code>. For the privacy protection settings for your TLD, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i> </p> </li> <li> <p>For .es domains, the value of <code>ContactType</code> must be <code>PERSON</code> for all three contacts.</p> </li> </ul>',
        }),
      ]),
    ),
    OrganizationName: Type.Optional(
      Type.Intersect([
        ContactNameSchema,
        Type.Any({
          description: 'Name of the organization for contact types other than <code>PERSON</code>.',
        }),
      ]),
    ),
    AddressLine1: Type.Optional(
      Type.Intersect([
        AddressLineSchema,
        Type.Any({ description: "First line of the contact's address." }),
      ]),
    ),
    AddressLine2: Type.Optional(
      Type.Intersect([
        AddressLineSchema,
        Type.Any({ description: "Second line of contact's address, if any." }),
      ]),
    ),
    City: Type.Optional(
      Type.Intersect([CitySchema, Type.Any({ description: "The city of the contact's address." })]),
    ),
    State: Type.Optional(
      Type.Intersect([
        StateSchema,
        Type.Any({ description: "The state or province of the contact's city." }),
      ]),
    ),
    CountryCode: Type.Optional(
      Type.Intersect([
        CountryCodeSchema,
        Type.Any({ description: "Code for the country of the contact's address." }),
      ]),
    ),
    ZipCode: Type.Optional(
      Type.Intersect([
        ZipCodeSchema,
        Type.Any({ description: "The zip or postal code of the contact's address." }),
      ]),
    ),
    PhoneNumber: Type.Optional(
      Type.Intersect([
        ContactNumberSchema,
        Type.Any({
          description:
            '<p>The phone number of the contact.</p> <p>Constraints: Phone number must be specified in the format "+[country dialing code].[number including any area code&gt;]". For example, a US phone number might appear as <code>"+1.1234567890"</code>.</p>',
        }),
      ]),
    ),
    Email: Type.Optional(
      Type.Intersect([EmailSchema, Type.Any({ description: 'Email address of the contact.' })]),
    ),
    Fax: Type.Optional(
      Type.Intersect([
        ContactNumberSchema,
        Type.Any({
          description:
            '<p>Fax number of the contact.</p> <p>Constraints: Phone number must be specified in the format "+[country dialing code].[number including any area code]". For example, a US phone number might appear as <code>"+1.1234567890"</code>.</p>',
        }),
      ]),
    ),
    ExtraParams: Type.Optional(
      Type.Intersect([
        ExtraParamListSchema,
        Type.Any({
          description:
            'A list of name-value pairs for parameters required by certain top-level domains.',
        }),
      ]),
    ),
  },
  { ref: 'ContactDetail', description: 'ContactDetail includes the following elements.' },
)

export type ContactDetail = Static<typeof ContactDetailSchema>

export const RegistrarNameSchema = Type.String({ ref: 'RegistrarName' })

export type RegistrarName = Static<typeof RegistrarNameSchema>

export const RegistrarWhoIsServerSchema = Type.String({ ref: 'RegistrarWhoIsServer' })

export type RegistrarWhoIsServer = Static<typeof RegistrarWhoIsServerSchema>

export const RegistrarUrlSchema = Type.String({ ref: 'RegistrarUrl' })

export type RegistrarUrl = Static<typeof RegistrarUrlSchema>

export const RegistryDomainIdSchema = Type.String({ ref: 'RegistryDomainId' })

export type RegistryDomainId = Static<typeof RegistryDomainIdSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ResellerSchema = Type.String({ ref: 'Reseller' })

export type Reseller = Static<typeof ResellerSchema>

export const DNSSecSchema = Type.String({ ref: 'DNSSec' })

export type DNSSec = Static<typeof DNSSecSchema>

export const DomainStatusSchema = Type.String({ ref: 'DomainStatus' })

export type DomainStatus = Static<typeof DomainStatusSchema>

export const DomainStatusListSchema = Type.Array(DomainStatusSchema, { ref: 'DomainStatusList' })

export type DomainStatusList = Static<typeof DomainStatusListSchema>

export const DnssecKeySchema = Type.Object(
  {
    Algorithm: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            '<p>The number of the public key’s cryptographic algorithm according to an <a href="https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xml">IANA</a> assignment. </p> <p>If Route 53 is your DNS service, set this to 13.</p> <p>For more information about enabling DNSSEC signing, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec-enable-signing.html">Enabling DNSSEC signing and establishing a chain of trust</a>.</p>',
        }),
      ]),
    ),
    Flags: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            "<p>Defines the type of key. It can be either a KSK (key-signing-key, value 257) or ZSK (zone-signing-key, value 256). Using KSK is always encouraged. Only use ZSK if your DNS provider isn't Route 53 and you don’t have KSK available.</p> <p>If you have KSK and ZSK keys, always use KSK to create a delegations signer (DS) record. If you have ZSK keys only – use ZSK to create a DS record.</p>",
        }),
      ]),
    ),
    PublicKey: Type.Optional(
      Type.Intersect([
        DnssecPublicKeySchema,
        Type.Any({
          description:
            'The base64-encoded public key part of the key pair that is passed to the registry .',
        }),
      ]),
    ),
    DigestType: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            '<p> The number of the DS digest algorithm according to an IANA assignment.</p> <p>For more information, see <a href="https://www.iana.org/assignments/ds-rr-types/ds-rr-types.xhtml">IANA</a> for DNSSEC Delegation Signer (DS) Resource Record (RR) Type Digest Algorithms. </p>',
        }),
      ]),
    ),
    Digest: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p> The delegation signer digest.</p> <p>Digest is calculated from the public key provided using specified digest algorithm and this digest is the actual value returned from the registry nameservers as the value of DS records. </p>',
        }),
      ]),
    ),
    KeyTag: Type.Optional(
      Type.Intersect([
        NullableIntegerSchema,
        Type.Any({
          description:
            ' A numeric identification of the DNSKEY record referred to by this DS record. ',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            ' An ID assigned to each DS record created by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>. ',
        }),
      ]),
    ),
  },
  {
    ref: 'DnssecKey',
    description:
      '<p>Information about the DNSSEC key.</p> <p>You get this from your DNS provider and then give it to Route 53 (by using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>) to pass it to the registry to establish the chain of trust.</p>',
  },
)

export type DnssecKey = Static<typeof DnssecKeySchema>

export const DnssecKeyListSchema = Type.Array(DnssecKeySchema, { ref: 'DnssecKeyList' })

export type DnssecKeyList = Static<typeof DnssecKeyListSchema>

export const GetDomainDetailResponseSchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: 'The name of a domain.' })]),
    ),
    Nameservers: Type.Optional(
      Type.Intersect([
        NameserverListSchema,
        Type.Any({ description: 'The name servers of the domain.' }),
      ]),
    ),
    AutoRenew: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Specifies whether the domain registration is set to renew automatically.',
        }),
      ]),
    ),
    AdminContact: Type.Optional(
      Type.Intersect([
        ContactDetailSchema,
        Type.Any({ description: 'Provides details about the domain administrative contact.' }),
      ]),
    ),
    RegistrantContact: Type.Optional(
      Type.Intersect([
        ContactDetailSchema,
        Type.Any({ description: 'Provides details about the domain registrant.' }),
      ]),
    ),
    TechContact: Type.Optional(
      Type.Intersect([
        ContactDetailSchema,
        Type.Any({ description: 'Provides details about the domain technical contact.' }),
      ]),
    ),
    AdminPrivacy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether contact information is concealed from WHOIS queries. If the value is <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If the value is <code>false</code>, WHOIS queries return the information that you entered for the admin contact.',
        }),
      ]),
    ),
    RegistrantPrivacy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether contact information is concealed from WHOIS queries. If the value is <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If the value is <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (domain owner).',
        }),
      ]),
    ),
    TechPrivacy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Specifies whether contact information is concealed from WHOIS queries. If the value is <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If the value is <code>false</code>, WHOIS queries return the information that you entered for the technical contact.',
        }),
      ]),
    ),
    RegistrarName: Type.Optional(
      Type.Intersect([
        RegistrarNameSchema,
        Type.Any({
          description:
            'Name of the registrar of the domain as identified in the registry. Domains with a .com, .net, or .org TLD are registered by Amazon Registrar. All other domains are registered by our registrar associate, Gandi. The value for domains that are registered by Gandi is <code>"GANDI SAS"</code>. ',
        }),
      ]),
    ),
    WhoIsServer: Type.Optional(
      Type.Intersect([
        RegistrarWhoIsServerSchema,
        Type.Any({
          description:
            'The fully qualified name of the WHOIS server that can answer the WHOIS query for the domain.',
        }),
      ]),
    ),
    RegistrarUrl: Type.Optional(
      Type.Intersect([
        RegistrarUrlSchema,
        Type.Any({ description: 'Web address of the registrar.' }),
      ]),
    ),
    AbuseContactEmail: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            'Email address to contact to report incorrect contact information for a domain, to report that the domain is being used to send spam, to report that someone is cybersquatting on a domain name, or report some other type of abuse.',
        }),
      ]),
    ),
    AbuseContactPhone: Type.Optional(
      Type.Intersect([
        ContactNumberSchema,
        Type.Any({ description: 'Phone number for reporting abuse.' }),
      ]),
    ),
    RegistryDomainId: Type.Optional(
      Type.Intersect([
        RegistryDomainIdSchema,
        Type.Any({ description: 'Reserved for future use.' }),
      ]),
    ),
    CreationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date when the domain was created as found in the response to a WHOIS query. The date and time is in Unix time format and Coordinated Universal time (UTC).',
        }),
      ]),
    ),
    UpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The last updated date of the domain as found in the response to a WHOIS query. The date and time is in Unix time format and Coordinated Universal time (UTC).',
        }),
      ]),
    ),
    ExpirationDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The date when the registration for the domain is set to expire. The date and time is in Unix time format and Coordinated Universal time (UTC).',
        }),
      ]),
    ),
    Reseller: Type.Optional(
      Type.Intersect([
        ResellerSchema,
        Type.Any({
          description:
            'Reseller of the domain. Domains registered or transferred using Route 53 domains will have <code>"Amazon"</code> as the reseller. ',
        }),
      ]),
    ),
    DnsSec: Type.Optional(Type.Intersect([DNSSecSchema, Type.Any({ description: 'Deprecated.' })])),
    StatusList: Type.Optional(
      Type.Intersect([
        DomainStatusListSchema,
        Type.Any({
          description:
            '<p>An array of domain name status codes, also known as Extensible Provisioning Protocol (EPP) status codes.</p> <p>ICANN, the organization that maintains a central database of domain names, has developed a set of domain name status codes that tell you the status of a variety of operations on a domain name, for example, registering a domain name, transferring a domain name to another registrar, renewing the registration for a domain name, and so on. All registrars use this same set of status codes.</p> <p>For a current list of domain name status codes and an explanation of what each code means, go to the <a href="https://www.icann.org/">ICANN website</a> and search for <code>epp status codes</code>. (Search on the ICANN website; web searches sometimes return an old version of the document.)</p>',
        }),
      ]),
    ),
    DnssecKeys: Type.Optional(
      Type.Intersect([
        DnssecKeyListSchema,
        Type.Any({
          description: 'A complex type that contains information about the DNSSEC configuration.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetDomainDetailResponse',
    description: 'The GetDomainDetail response includes the following elements.',
  },
)

export type GetDomainDetailResponse = Static<typeof GetDomainDetailResponseSchema>

export const GetDomainDetailRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain that you want to get detailed information about.',
      }),
    ]),
  },
  {
    ref: 'GetDomainDetailRequest',
    description: 'The GetDomainDetail request includes the following element.',
  },
)

export type GetDomainDetailRequest = Static<typeof GetDomainDetailRequestSchema>

export const DomainSuggestionSchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: 'A suggested domain name.' })]),
    ),
    Availability: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>Whether the domain name is available for registering.</p> <note> <p>You can register only the domains that are designated as <code>AVAILABLE</code>.</p> </note> <p>Valid values:</p> <dl> <dt>AVAILABLE</dt> <dd> <p>The domain name is available.</p> </dd> <dt>AVAILABLE_RESERVED</dt> <dd> <p>The domain name is reserved under specific conditions.</p> </dd> <dt>AVAILABLE_PREORDER</dt> <dd> <p>The domain name is available and can be preordered.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>The TLD registry didn't reply with a definitive answer about whether the domain name is available. Route 53 can return this response for a variety of reasons, for example, the registry is performing maintenance. Try again later.</p> </dd> <dt>PENDING</dt> <dd> <p>The TLD registry didn't return a response in the expected amount of time. When the response is delayed, it usually takes just a few extra seconds. You can resubmit the request immediately.</p> </dd> <dt>RESERVED</dt> <dd> <p>The domain name has been reserved for another person or organization.</p> </dd> <dt>UNAVAILABLE</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_PREMIUM</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_RESTRICTED</dt> <dd> <p>The domain name is forbidden.</p> </dd> </dl>",
        }),
      ]),
    ),
  },
  { ref: 'DomainSuggestion', description: 'Information about one suggested domain name.' },
)

export type DomainSuggestion = Static<typeof DomainSuggestionSchema>

export const DomainSuggestionsListSchema = Type.Array(DomainSuggestionSchema, {
  ref: 'DomainSuggestionsList',
})

export type DomainSuggestionsList = Static<typeof DomainSuggestionsListSchema>

export const GetDomainSuggestionsResponseSchema = Type.Object(
  {
    SuggestionsList: Type.Optional(
      Type.Intersect([
        DomainSuggestionsListSchema,
        Type.Any({
          description:
            'A list of possible domain names. If you specified <code>true</code> for <code>OnlyAvailable</code> in the request, the list contains only domains that are available for registration.',
        }),
      ]),
    ),
  },
  { ref: 'GetDomainSuggestionsResponse' },
)

export type GetDomainSuggestionsResponse = Static<typeof GetDomainSuggestionsResponseSchema>

export const IntegerSchema = Type.Integer({ ref: 'Integer' })

export type Integer = Static<typeof IntegerSchema>

export const GetDomainSuggestionsRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          '<p>A domain name that you want to use as the basis for a list of possible domain names. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul> <p>Internationalized domain names are not supported for some top-level domains. To determine whether the TLD that you want to use supports internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a>. </p>',
      }),
    ]),
    SuggestionCount: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of suggested domain names that you want Route 53 to return. Specify a value between 1 and 50.',
      }),
    ]),
    OnlyAvailable: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "If <code>OnlyAvailable</code> is <code>true</code>, Route 53 returns only domain names that are available. If <code>OnlyAvailable</code> is <code>false</code>, Route 53 returns domain names without checking whether they're available to be registered. To determine whether the domain is available, you can call <code>checkDomainAvailability</code> for each suggestion.",
      }),
    ]),
  },
  { ref: 'GetDomainSuggestionsRequest' },
)

export type GetDomainSuggestionsRequest = Static<typeof GetDomainSuggestionsRequestSchema>

export const OperationStatusSchema = Type.Union(
  [
    Type.Literal('SUBMITTED'),
    Type.Literal('IN_PROGRESS'),
    Type.Literal('ERROR'),
    Type.Literal('SUCCESSFUL'),
    Type.Literal('FAILED'),
  ],
  { ref: 'OperationStatus' },
)

export type OperationStatus = Static<typeof OperationStatusSchema>

export const ErrorMessageSchema = Type.String({ ref: 'ErrorMessage' })

export type ErrorMessage = Static<typeof ErrorMessageSchema>

export const OperationTypeSchema = Type.Union(
  [
    Type.Literal('REGISTER_DOMAIN'),
    Type.Literal('DELETE_DOMAIN'),
    Type.Literal('TRANSFER_IN_DOMAIN'),
    Type.Literal('UPDATE_DOMAIN_CONTACT'),
    Type.Literal('UPDATE_NAMESERVER'),
    Type.Literal('CHANGE_PRIVACY_PROTECTION'),
    Type.Literal('DOMAIN_LOCK'),
    Type.Literal('ENABLE_AUTORENEW'),
    Type.Literal('DISABLE_AUTORENEW'),
    Type.Literal('ADD_DNSSEC'),
    Type.Literal('REMOVE_DNSSEC'),
    Type.Literal('EXPIRE_DOMAIN'),
    Type.Literal('TRANSFER_OUT_DOMAIN'),
    Type.Literal('CHANGE_DOMAIN_OWNER'),
    Type.Literal('RENEW_DOMAIN'),
    Type.Literal('PUSH_DOMAIN'),
    Type.Literal('INTERNAL_TRANSFER_OUT_DOMAIN'),
    Type.Literal('INTERNAL_TRANSFER_IN_DOMAIN'),
  ],
  { ref: 'OperationType' },
)

export type OperationType = Static<typeof OperationTypeSchema>

export const StatusFlagSchema = Type.Union(
  [
    Type.Literal('PENDING_ACCEPTANCE'),
    Type.Literal('PENDING_CUSTOMER_ACTION'),
    Type.Literal('PENDING_AUTHORIZATION'),
    Type.Literal('PENDING_PAYMENT_VERIFICATION'),
    Type.Literal('PENDING_SUPPORT_CASE'),
  ],
  { ref: 'StatusFlag' },
)

export type StatusFlag = Static<typeof StatusFlagSchema>

export const GetOperationDetailResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({ description: 'The identifier for the operation.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OperationStatusSchema,
        Type.Any({ description: 'The current status of the requested operation in the system.' }),
      ]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: 'Detailed information on the status including possible errors.' }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: 'The name of a domain.' })]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        OperationTypeSchema,
        Type.Any({ description: 'The type of operation that was requested.' }),
      ]),
    ),
    SubmittedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the request was submitted.' }),
      ]),
    ),
    LastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: ' The date when the operation was last updated. ' }),
      ]),
    ),
    StatusFlag: Type.Optional(
      Type.Intersect([
        StatusFlagSchema,
        Type.Any({
          description:
            '<p> Lists any outstanding operations that require customer action. Valid values are:</p> <ul> <li> <p> <code>PENDING_ACCEPTANCE</code>: The operation is waiting for acceptance from the account that is receiving the domain.</p> </li> <li> <p> <code>PENDING_CUSTOMER_ACTION</code>: The operation is waiting for customer action, for example, returning an email.</p> </li> <li> <p> <code>PENDING_AUTHORIZATION</code>: The operation is waiting for the form of authorization. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ResendOperationAuthorization.html">ResendOperationAuthorization</a>.</p> </li> <li> <p> <code>PENDING_PAYMENT_VERIFICATION</code>: The operation is waiting for the payment method to validate.</p> </li> <li> <p> <code>PENDING_SUPPORT_CASE</code>: The operation includes a support case and is waiting for its resolution.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'GetOperationDetailResponse',
    description: 'The GetOperationDetail response includes the following elements.',
  },
)

export type GetOperationDetailResponse = Static<typeof GetOperationDetailResponseSchema>

export const GetOperationDetailRequestSchema = Type.Object(
  {
    OperationId: Type.Intersect([
      OperationIdSchema,
      Type.Any({
        description:
          'The identifier for the operation for which you want to get the status. Route 53 returned the identifier in the response to the original request.',
      }),
    ]),
  },
  {
    ref: 'GetOperationDetailRequest',
    description:
      'The <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> request includes the following element.',
  },
)

export type GetOperationDetailRequest = Static<typeof GetOperationDetailRequestSchema>

export const DomainSummarySchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description: 'The name of the domain that the summary information applies to.',
        }),
      ]),
    ),
    AutoRenew: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description: 'Indicates whether the domain is automatically renewed upon expiration.',
        }),
      ]),
    ),
    TransferLock: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether a domain is locked from unauthorized transfer to another party.',
        }),
      ]),
    ),
    Expiry: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'Expiration date of the domain in Unix time format and Coordinated Universal Time (UTC).',
        }),
      ]),
    ),
  },
  { ref: 'DomainSummary', description: 'Summary information about one domain.' },
)

export type DomainSummary = Static<typeof DomainSummarySchema>

export const DomainSummaryListSchema = Type.Array(DomainSummarySchema, { ref: 'DomainSummaryList' })

export type DomainSummaryList = Static<typeof DomainSummaryListSchema>

export const PageMarkerSchema = Type.String({ ref: 'PageMarker', maxLength: 4096 })

export type PageMarker = Static<typeof PageMarkerSchema>

export const ListDomainsResponseSchema = Type.Object(
  {
    Domains: Type.Optional(
      Type.Intersect([DomainSummaryListSchema, Type.Any({ description: 'A list of domains.' })]),
    ),
    NextPageMarker: Type.Optional(
      Type.Intersect([
        PageMarkerSchema,
        Type.Any({
          description:
            'If there are more domains than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListDomainsResponse',
    description: 'The ListDomains response includes the following elements.',
  },
)

export type ListDomainsResponse = Static<typeof ListDomainsResponseSchema>

export const ListDomainsAttributeNameSchema = Type.Union(
  [Type.Literal('DomainName'), Type.Literal('Expiry')],
  { ref: 'ListDomainsAttributeName' },
)

export type ListDomainsAttributeName = Static<typeof ListDomainsAttributeNameSchema>

export const OperatorSchema = Type.Union(
  [Type.Literal('LE'), Type.Literal('GE'), Type.Literal('BEGINS_WITH')],
  { ref: 'Operator' },
)

export type Operator = Static<typeof OperatorSchema>

export const ValueSchema = Type.String({ ref: 'Value', minLength: 1, maxLength: 1024 })

export type Value = Static<typeof ValueSchema>

export const ValuesSchema = Type.Array(ValueSchema, { ref: 'Values', minItems: 1, maxItems: 1 })

export type Values = Static<typeof ValuesSchema>

export const FilterConditionSchema = Type.Object(
  {
    Name: Type.Intersect([
      ListDomainsAttributeNameSchema,
      Type.Any({
        description: 'Name of the field which should be used for filtering the list of domains.',
      }),
    ]),
    Operator: Type.Intersect([
      OperatorSchema,
      Type.Any({
        description:
          '<p>The operator values for filtering domain names. The values can be:</p> <ul> <li> <p> <code>LE</code>: Less than, or equal to</p> </li> <li> <p> <code>GE</code>: Greater than, or equal to</p> </li> <li> <p> <code>BEGINS_WITH</code>: Begins with</p> </li> </ul>',
      }),
    ]),
    Values: Type.Intersect([
      ValuesSchema,
      Type.Any({
        description:
          ' An array of strings presenting values to compare. Only 1 item in the list is currently supported.',
      }),
    ]),
  },
  {
    ref: 'FilterCondition',
    description:
      'Information for the filtering of a list of domains returned by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains__ListDomains.html">ListDomains</a>.',
  },
)

export type FilterCondition = Static<typeof FilterConditionSchema>

export const FilterConditionsSchema = Type.Array(FilterConditionSchema, { ref: 'FilterConditions' })

export type FilterConditions = Static<typeof FilterConditionsSchema>

export const SortOrderSchema = Type.Union([Type.Literal('ASC'), Type.Literal('DESC')], {
  ref: 'SortOrder',
})

export type SortOrder = Static<typeof SortOrderSchema>

export const SortConditionSchema = Type.Object(
  {
    Name: Type.Intersect([
      ListDomainsAttributeNameSchema,
      Type.Any({
        description:
          'Field to be used for sorting the list of domains. It can be either the name or the expiration for a domain. Note that if <code>filterCondition</code> is used in the same <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains__ListDomains.html">ListDomains</a> call, the field used for sorting has to be the same as the field used for filtering.',
      }),
    ]),
    SortOrder: Type.Intersect([
      SortOrderSchema,
      Type.Any({
        description:
          'The sort order for a list of domains. Either ascending (ASC) or descending (DES).',
      }),
    ]),
  },
  { ref: 'SortCondition', description: 'Information for sorting a list of domains.' },
)

export type SortCondition = Static<typeof SortConditionSchema>

export const PageMaxItemsSchema = Type.Integer({ ref: 'PageMaxItems', maximum: 100 })

export type PageMaxItems = Static<typeof PageMaxItemsSchema>

export const ListDomainsRequestSchema = Type.Object(
  {
    FilterConditions: Type.Optional(
      Type.Intersect([
        FilterConditionsSchema,
        Type.Any({
          description:
            'A complex type that contains information about the filters applied during the <code>ListDomains</code> request. The filter conditions can include domain name and domain expiration.',
        }),
      ]),
    ),
    SortCondition: Type.Optional(
      Type.Intersect([
        SortConditionSchema,
        Type.Any({
          description:
            'A complex type that contains information about the requested ordering of domains in the returned list.',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        PageMarkerSchema,
        Type.Any({
          description:
            '<p>For an initial request for a list of domains, omit this element. If the number of domains that are associated with the current Amazon Web Services account is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional domains. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element.</p> <p>Constraints: The marker must match the value specified in the previous request.</p>',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        PageMaxItemsSchema,
        Type.Any({ description: '<p>Number of domains to be returned.</p> <p>Default: 20</p>' }),
      ]),
    ),
  },
  {
    ref: 'ListDomainsRequest',
    description: 'The ListDomains request includes the following elements.',
  },
)

export type ListDomainsRequest = Static<typeof ListDomainsRequestSchema>

export const OperationSummarySchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({ description: 'Identifier returned to track the requested action.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OperationStatusSchema,
        Type.Any({ description: 'The current status of the requested operation in the system.' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        OperationTypeSchema,
        Type.Any({ description: 'Type of the action requested.' }),
      ]),
    ),
    SubmittedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date when the request was submitted.' }),
      ]),
    ),
    DomainName: Type.Optional(
      Type.Intersect([DomainNameSchema, Type.Any({ description: ' Name of the domain. ' })]),
    ),
    Message: Type.Optional(
      Type.Intersect([
        ErrorMessageSchema,
        Type.Any({ description: ' Message about the operation. ' }),
      ]),
    ),
    StatusFlag: Type.Optional(
      Type.Intersect([
        StatusFlagSchema,
        Type.Any({
          description:
            '<p> Automatically checks whether there are no outstanding operations on domains that need customer attention. </p> <p> Valid values are:</p> <ul> <li> <p> <code>PENDING_ACCEPTANCE</code>: The operation is waiting for acceptance from the account that is receiving the domain.</p> </li> <li> <p> <code>PENDING_CUSTOMER_ACTION</code>: The operation is waiting for customer action, for example, returning an email.</p> </li> <li> <p> <code>PENDING_AUTHORIZATION</code>: The operation is waiting for the form of authorization. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ResendOperationAuthorization.html">ResendOperationAuthorization</a>.</p> </li> <li> <p> <code>PENDING_PAYMENT_VERIFICATION</code>: The operation is waiting for the payment method to validate.</p> </li> <li> <p> <code>PENDING_SUPPORT_CASE</code>: The operation includes a support case and is waiting for its resolution.</p> </li> </ul>',
        }),
      ]),
    ),
    LastUpdatedDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            ' The date when the last change was made in Unix time format and Coordinated Universal Time (UTC). ',
        }),
      ]),
    ),
  },
  { ref: 'OperationSummary', description: 'OperationSummary includes the following elements.' },
)

export type OperationSummary = Static<typeof OperationSummarySchema>

export const OperationSummaryListSchema = Type.Array(OperationSummarySchema, {
  ref: 'OperationSummaryList',
})

export type OperationSummaryList = Static<typeof OperationSummaryListSchema>

export const ListOperationsResponseSchema = Type.Object(
  {
    Operations: Type.Optional(
      Type.Intersect([
        OperationSummaryListSchema,
        Type.Any({ description: 'Lists summaries of the operations.' }),
      ]),
    ),
    NextPageMarker: Type.Optional(
      Type.Intersect([
        PageMarkerSchema,
        Type.Any({
          description:
            'If there are more operations than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListOperationsResponse',
    description: 'The ListOperations response includes the following elements.',
  },
)

export type ListOperationsResponse = Static<typeof ListOperationsResponseSchema>

export const OperationStatusListSchema = Type.Array(OperationStatusSchema, {
  ref: 'OperationStatusList',
  maxItems: 5,
})

export type OperationStatusList = Static<typeof OperationStatusListSchema>

export const OperationTypeListSchema = Type.Array(OperationTypeSchema, {
  ref: 'OperationTypeList',
  maxItems: 18,
})

export type OperationTypeList = Static<typeof OperationTypeListSchema>

export const ListOperationsSortAttributeNameSchema = Type.Literal('SubmittedDate', {
  ref: 'ListOperationsSortAttributeName',
})

export type ListOperationsSortAttributeName = Static<typeof ListOperationsSortAttributeNameSchema>

export const ListOperationsRequestSchema = Type.Object(
  {
    SubmittedSince: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'An optional parameter that lets you get information about all the operations that you submitted after a specified date and time. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        PageMarkerSchema,
        Type.Any({
          description:
            'For an initial request for a list of operations, omit this element. If the number of operations that are not yet complete is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional operations. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        PageMaxItemsSchema,
        Type.Any({ description: '<p>Number of domains to be returned.</p> <p>Default: 20</p>' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        OperationStatusListSchema,
        Type.Any({ description: ' The status of the operations. ' }),
      ]),
    ),
    Type: Type.Optional(
      Type.Intersect([
        OperationTypeListSchema,
        Type.Any({ description: ' An arrays of the domains operation types. ' }),
      ]),
    ),
    SortBy: Type.Optional(
      Type.Intersect([
        ListOperationsSortAttributeNameSchema,
        Type.Any({ description: ' The sort type for returned values. ' }),
      ]),
    ),
    SortOrder: Type.Optional(
      Type.Intersect([
        SortOrderSchema,
        Type.Any({
          description: ' The sort order ofr returned values, either ascending or descending. ',
        }),
      ]),
    ),
  },
  {
    ref: 'ListOperationsRequest',
    description: 'The ListOperations request includes the following elements.',
  },
)

export type ListOperationsRequest = Static<typeof ListOperationsRequestSchema>

export const DomainPriceNameSchema = Type.String({
  ref: 'DomainPriceName',
  minLength: 1,
  maxLength: 255,
})

export type DomainPriceName = Static<typeof DomainPriceNameSchema>

export const PriceSchema = Type.Number({ ref: 'Price' })

export type Price = Static<typeof PriceSchema>

export const CurrencySchema = Type.String({ ref: 'Currency', minLength: 3, maxLength: 3 })

export type Currency = Static<typeof CurrencySchema>

export const PriceWithCurrencySchema = Type.Object(
  {
    Price: Type.Intersect([
      PriceSchema,
      Type.Any({ description: 'The price of a domain, in a specific currency.' }),
    ]),
    Currency: Type.Intersect([
      CurrencySchema,
      Type.Any({ description: 'The currency specifier.' }),
    ]),
  },
  { ref: 'PriceWithCurrency', description: 'Currency-specific price information.' },
)

export type PriceWithCurrency = Static<typeof PriceWithCurrencySchema>

export const DomainPriceSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        DomainPriceNameSchema,
        Type.Any({ description: 'The name of the TLD for which the prices apply.' }),
      ]),
    ),
    RegistrationPrice: Type.Optional(
      Type.Intersect([
        PriceWithCurrencySchema,
        Type.Any({ description: 'The price for domain registration with Route 53.' }),
      ]),
    ),
    TransferPrice: Type.Optional(
      Type.Intersect([
        PriceWithCurrencySchema,
        Type.Any({
          description: 'The price for transferring the domain registration to Route 53.',
        }),
      ]),
    ),
    RenewalPrice: Type.Optional(
      Type.Intersect([
        PriceWithCurrencySchema,
        Type.Any({ description: 'The price for renewing domain registration with Route 53.' }),
      ]),
    ),
    ChangeOwnershipPrice: Type.Optional(
      Type.Intersect([
        PriceWithCurrencySchema,
        Type.Any({ description: 'The price for changing domain ownership.' }),
      ]),
    ),
    RestorationPrice: Type.Optional(
      Type.Intersect([
        PriceWithCurrencySchema,
        Type.Any({ description: 'The price for restoring the domain with Route 53.' }),
      ]),
    ),
  },
  { ref: 'DomainPrice', description: 'Information about the domain price associated with a TLD.' },
)

export type DomainPrice = Static<typeof DomainPriceSchema>

export const DomainPriceListSchema = Type.Array(DomainPriceSchema, { ref: 'DomainPriceList' })

export type DomainPriceList = Static<typeof DomainPriceListSchema>

export const ListPricesResponseSchema = Type.Object(
  {
    Prices: Type.Optional(
      Type.Intersect([
        DomainPriceListSchema,
        Type.Any({
          description:
            'A complex type that includes all the pricing information. If you specify a TLD, this array contains only the pricing for that TLD.',
        }),
      ]),
    ),
    NextPageMarker: Type.Optional(
      Type.Intersect([
        PageMarkerSchema,
        Type.Any({
          description:
            "<p>If there are more prices than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>. </p> <p>Used only for all TLDs. If you specify a TLD, don't specify a <code>NextPageMarker</code>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ListPricesResponse' },
)

export type ListPricesResponse = Static<typeof ListPricesResponseSchema>

export const TldNameSchema = Type.String({ ref: 'TldName', minLength: 2, maxLength: 255 })

export type TldName = Static<typeof TldNameSchema>

export const ListPricesRequestSchema = Type.Object(
  {
    Tld: Type.Optional(
      Type.Intersect([
        TldNameSchema,
        Type.Any({
          description:
            '<p>The TLD for which you want to receive the pricing information. For example. <code>.net</code>.</p> <p>If a <code>Tld</code> value is not provided, a list of prices for all TLDs supported by Route 53 is returned.</p>',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        PageMarkerSchema,
        Type.Any({
          description:
            "<p>For an initial request for a list of prices, omit this element. If the number of prices that are not yet complete is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional prices. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element. </p> <p>Used only for all TLDs. If you specify a TLD, don't specify a <code>Marker</code>.</p>",
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        PageMaxItemsSchema,
        Type.Any({
          description:
            "<p>Number of <code>Prices</code> to be returned.</p> <p>Used only for all TLDs. If you specify a TLD, don't specify a <code>MaxItems</code>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'ListPricesRequest' },
)

export type ListPricesRequest = Static<typeof ListPricesRequestSchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            '<p>The key (name) of a tag.</p> <p>Valid values: A-Z, a-z, 0-9, space, ".:/=+\\-@"</p> <p>Constraints: Each key can be 1-128 characters long.</p>',
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            '<p>The value of a tag.</p> <p>Valid values: A-Z, a-z, 0-9, space, ".:/=+\\-@"</p> <p>Constraints: Each value can be 0-256 characters long.</p>',
        }),
      ]),
    ),
  },
  { ref: 'Tag', description: 'Each tag includes the following elements.' },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(TagSchema, { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const ListTagsForDomainResponseSchema = Type.Object(
  {
    TagList: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description: 'A list of the tags that are associated with the specified domain.',
        }),
      ]),
    ),
  },
  {
    ref: 'ListTagsForDomainResponse',
    description: 'The ListTagsForDomain response includes the following elements.',
  },
)

export type ListTagsForDomainResponse = Static<typeof ListTagsForDomainResponseSchema>

export const ListTagsForDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The domain for which you want to get a list of tags.' }),
    ]),
  },
  {
    ref: 'ListTagsForDomainRequest',
    description: 'The ListTagsForDomainRequest includes the following elements.',
  },
)

export type ListTagsForDomainRequest = Static<typeof ListTagsForDomainRequestSchema>

export const LabelSchema = Type.String({ ref: 'Label', minLength: 1, maxLength: 255 })

export type Label = Static<typeof LabelSchema>

export const PushDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: ' Name of the domain. ' }),
    ]),
    Target: Type.Intersect([
      LabelSchema,
      Type.Any({ description: ' New IPS tag for the domain. ' }),
    ]),
  },
  { ref: 'PushDomainRequest' },
)

export type PushDomainRequest = Static<typeof PushDomainRequestSchema>

export const RegisterDomainResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'RegisterDomainResponse',
    description: 'The RegisterDomain response includes the following element.',
  },
)

export type RegisterDomainResponse = Static<typeof RegisterDomainResponseSchema>

export const DurationInYearsSchema = Type.Integer({
  ref: 'DurationInYears',
  minimum: 1,
  maximum: 10,
})

export type DurationInYears = Static<typeof DurationInYearsSchema>

export const RegisterDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          '<p>The domain name that you want to register. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul> <p>Internationalized domain names are not supported for some top-level domains. To determine whether the TLD that you want to use supports internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html#domain-name-format-idns">Formatting Internationalized Domain Names</a>. </p>',
      }),
    ]),
    IdnLangCode: Type.Optional(
      Type.Intersect([LangCodeSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
    DurationInYears: Type.Intersect([
      DurationInYearsSchema,
      Type.Any({
        description:
          '<p>The number of years that you want to register the domain for. Domains are registered for a minimum of one year. The maximum period depends on the top-level domain. For the range of valid values for your domain, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Default: 1</p>',
      }),
    ]),
    AutoRenew: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether the domain will be automatically renewed (<code>true</code>) or not (<code>false</code>). Auto renewal only takes effect after the account is charged.</p> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    AdminContact: Type.Intersect([
      ContactDetailSchema,
      Type.Any({
        description:
          'Provides detailed contact information. For information about the values that you specify for each element, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ContactDetail.html">ContactDetail</a>.',
      }),
    ]),
    RegistrantContact: Type.Intersect([
      ContactDetailSchema,
      Type.Any({
        description:
          'Provides detailed contact information. For information about the values that you specify for each element, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ContactDetail.html">ContactDetail</a>.',
      }),
    ]),
    TechContact: Type.Intersect([
      ContactDetailSchema,
      Type.Any({
        description:
          'Provides detailed contact information. For information about the values that you specify for each element, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ContactDetail.html">ContactDetail</a>.',
      }),
    ]),
    PrivacyProtectAdminContact: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the admin contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    PrivacyProtectRegistrantContact: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (the domain owner).</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    PrivacyProtectTechContact: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the technical contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'RegisterDomainRequest',
    description: 'The RegisterDomain request includes the following elements.',
  },
)

export type RegisterDomainRequest = Static<typeof RegisterDomainRequestSchema>

export const RejectDomainTransferFromAnotherAwsAccountResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            "The identifier that <code>TransferDomainToAnotherAwsAccount</code> returned to track the progress of the request. Because the transfer request was rejected, the value is no longer valid, and you can't use <code>GetOperationDetail</code> to query the operation status.",
        }),
      ]),
    ),
  },
  {
    ref: 'RejectDomainTransferFromAnotherAwsAccountResponse',
    description:
      'The RejectDomainTransferFromAnotherAwsAccount response includes the following element.',
  },
)

export type RejectDomainTransferFromAnotherAwsAccountResponse = Static<
  typeof RejectDomainTransferFromAnotherAwsAccountResponseSchema
>

export const RejectDomainTransferFromAnotherAwsAccountRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'The name of the domain that was specified when another Amazon Web Services account submitted a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a> request. ',
      }),
    ]),
  },
  {
    ref: 'RejectDomainTransferFromAnotherAwsAccountRequest',
    description:
      'The RejectDomainTransferFromAnotherAwsAccount request includes the following element.',
  },
)

export type RejectDomainTransferFromAnotherAwsAccountRequest = Static<
  typeof RejectDomainTransferFromAnotherAwsAccountRequestSchema
>

export const RenewDomainResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
      ]),
    ),
  },
  { ref: 'RenewDomainResponse' },
)

export type RenewDomainResponse = Static<typeof RenewDomainResponseSchema>

export const CurrentExpiryYearSchema = Type.Integer({ ref: 'CurrentExpiryYear' })

export type CurrentExpiryYear = Static<typeof CurrentExpiryYearSchema>

export const RenewDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain that you want to renew.' }),
    ]),
    DurationInYears: Type.Optional(
      Type.Intersect([
        DurationInYearsSchema,
        Type.Any({
          description:
            '<p>The number of years that you want to renew the domain for. The maximum number of years depends on the top-level domain. For the range of valid values for your domain, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Default: 1</p>',
        }),
      ]),
    ),
    CurrentExpiryYear: Type.Intersect([
      CurrentExpiryYearSchema,
      Type.Any({
        description:
          'The year when the registration for the domain is set to expire. This value must match the current expiration date for the domain.',
      }),
    ]),
  },
  {
    ref: 'RenewDomainRequest',
    description:
      'A <code>RenewDomain</code> request includes the number of years that you want to renew for and the current expiration year.',
  },
)

export type RenewDomainRequest = Static<typeof RenewDomainRequestSchema>

export const ResendContactReachabilityEmailResponseSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({ description: 'The domain name for which you requested a confirmation email.' }),
      ]),
    ),
    emailAddress: Type.Optional(
      Type.Intersect([
        EmailSchema,
        Type.Any({
          description:
            'The email address for the registrant contact at the time that we sent the verification email.',
        }),
      ]),
    ),
    isAlreadyVerified: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            " <code>True</code> if the email address for the registrant contact has already been verified, and <code>false</code> otherwise. If the email address has already been verified, we don't send another confirmation email.",
        }),
      ]),
    ),
  },
  { ref: 'ResendContactReachabilityEmailResponse' },
)

export type ResendContactReachabilityEmailResponse = Static<
  typeof ResendContactReachabilityEmailResponseSchema
>

export const ResendContactReachabilityEmailRequestSchema = Type.Object(
  {
    domainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description:
            'The name of the domain for which you want Route 53 to resend a confirmation email to the registrant contact.',
        }),
      ]),
    ),
  },
  { ref: 'ResendContactReachabilityEmailRequest' },
)

export type ResendContactReachabilityEmailRequest = Static<
  typeof ResendContactReachabilityEmailRequestSchema
>

export const ResendOperationAuthorizationRequestSchema = Type.Object(
  {
    OperationId: Type.Intersect([OperationIdSchema, Type.Any({ description: ' Operation ID. ' })]),
  },
  { ref: 'ResendOperationAuthorizationRequest' },
)

export type ResendOperationAuthorizationRequest = Static<
  typeof ResendOperationAuthorizationRequestSchema
>

export const RetrieveDomainAuthCodeResponseSchema = Type.Object(
  {
    AuthCode: Type.Optional(
      Type.Intersect([
        DomainAuthCodeSchema,
        Type.Any({ description: 'The authorization code for the domain.' }),
      ]),
    ),
  },
  {
    ref: 'RetrieveDomainAuthCodeResponse',
    description: 'The RetrieveDomainAuthCode response includes the following element.',
  },
)

export type RetrieveDomainAuthCodeResponse = Static<typeof RetrieveDomainAuthCodeResponseSchema>

export const RetrieveDomainAuthCodeRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain that you want to get an authorization code for.',
      }),
    ]),
  },
  {
    ref: 'RetrieveDomainAuthCodeRequest',
    description:
      'A request for the authorization code for the specified domain. To transfer a domain to another registrar, you provide this value to the new registrar.',
  },
)

export type RetrieveDomainAuthCodeRequest = Static<typeof RetrieveDomainAuthCodeRequestSchema>

export const TransferDomainResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'TransferDomainResponse',
    description: 'The TransferDomain response includes the following element.',
  },
)

export type TransferDomainResponse = Static<typeof TransferDomainResponseSchema>

export const TransferDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          '<p>The name of the domain that you want to transfer to Route 53. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul>',
      }),
    ]),
    IdnLangCode: Type.Optional(
      Type.Intersect([LangCodeSchema, Type.Any({ description: 'Reserved for future use.' })]),
    ),
    DurationInYears: Type.Intersect([
      DurationInYearsSchema,
      Type.Any({
        description:
          '<p>The number of years that you want to register the domain for. Domains are registered for a minimum of one year. The maximum period depends on the top-level domain.</p> <p>Default: 1</p>',
      }),
    ]),
    Nameservers: Type.Optional(
      Type.Intersect([
        NameserverListSchema,
        Type.Any({ description: 'Contains details for the host and glue IP addresses.' }),
      ]),
    ),
    AuthCode: Type.Optional(
      Type.Intersect([
        DomainAuthCodeSchema,
        Type.Any({
          description:
            'The authorization code for the domain. You get this value from the current registrar.',
        }),
      ]),
    ),
    AutoRenew: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether the domain will be automatically renewed (true) or not (false). Auto renewal only takes effect after the account is charged.</p> <p>Default: true</p>',
        }),
      ]),
    ),
    AdminContact: Type.Intersect([
      ContactDetailSchema,
      Type.Any({ description: 'Provides detailed contact information.' }),
    ]),
    RegistrantContact: Type.Intersect([
      ContactDetailSchema,
      Type.Any({ description: 'Provides detailed contact information.' }),
    ]),
    TechContact: Type.Intersect([
      ContactDetailSchema,
      Type.Any({ description: 'Provides detailed contact information.' }),
    ]),
    PrivacyProtectAdminContact: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the admin contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    PrivacyProtectRegistrantContact: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (domain owner).</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
    PrivacyProtectTechContact: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the technical contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'TransferDomainRequest',
    description: 'The TransferDomain request includes the following elements.',
  },
)

export type TransferDomainRequest = Static<typeof TransferDomainRequestSchema>

export const TransferDomainToAnotherAwsAccountResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
      ]),
    ),
    Password: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'To finish transferring a domain to another Amazon Web Services account, the account that the domain is being transferred to must submit an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AcceptDomainTransferFromAnotherAwsAccount.html">AcceptDomainTransferFromAnotherAwsAccount</a> request. The request must include the value of the <code>Password</code> element that was returned in the <code>TransferDomainToAnotherAwsAccount</code> response.',
        }),
      ]),
    ),
  },
  {
    ref: 'TransferDomainToAnotherAwsAccountResponse',
    description:
      'The <code>TransferDomainToAnotherAwsAccount</code> response includes the following elements.',
  },
)

export type TransferDomainToAnotherAwsAccountResponse = Static<
  typeof TransferDomainToAnotherAwsAccountResponseSchema
>

export const AccountIdSchema = Type.String({
  ref: 'AccountId',
  pattern: '^(\\d{12})$',
  minLength: 12,
  maxLength: 12,
})

export type AccountId = Static<typeof AccountIdSchema>

export const TransferDomainToAnotherAwsAccountRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description:
          'The name of the domain that you want to transfer from the current Amazon Web Services account to another account.',
      }),
    ]),
    AccountId: Type.Intersect([
      AccountIdSchema,
      Type.Any({
        description:
          'The account ID of the Amazon Web Services account that you want to transfer the domain to, for example, <code>111122223333</code>.',
      }),
    ]),
  },
  {
    ref: 'TransferDomainToAnotherAwsAccountRequest',
    description: 'The TransferDomainToAnotherAwsAccount request includes the following elements.',
  },
)

export type TransferDomainToAnotherAwsAccountRequest = Static<
  typeof TransferDomainToAnotherAwsAccountRequestSchema
>

export const UpdateDomainContactResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDomainContactResponse',
    description: 'The UpdateDomainContact response includes the following element.',
  },
)

export type UpdateDomainContactResponse = Static<typeof UpdateDomainContactResponseSchema>

export const ConsentSchema = Type.Object(
  {
    MaxPrice: Type.Intersect([
      PriceSchema,
      Type.Any({ description: ' Maximum amount the customer agreed to accept. ' }),
    ]),
    Currency: Type.Intersect([
      CurrencySchema,
      Type.Any({ description: ' Currency for the <code>MaxPrice</code>. ' }),
    ]),
  },
  { ref: 'Consent', description: " Customer's consent for the owner change request. " },
)

export type Consent = Static<typeof ConsentSchema>

export const UpdateDomainContactRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain that you want to update contact information for.',
      }),
    ]),
    AdminContact: Type.Optional(
      Type.Intersect([
        ContactDetailSchema,
        Type.Any({ description: 'Provides detailed contact information.' }),
      ]),
    ),
    RegistrantContact: Type.Optional(
      Type.Intersect([
        ContactDetailSchema,
        Type.Any({ description: 'Provides detailed contact information.' }),
      ]),
    ),
    TechContact: Type.Optional(
      Type.Intersect([
        ContactDetailSchema,
        Type.Any({ description: 'Provides detailed contact information.' }),
      ]),
    ),
    Consent: Type.Optional(
      Type.Intersect([
        ConsentSchema,
        Type.Any({ description: " Customer's consent for the owner change request. " }),
      ]),
    ),
  },
  {
    ref: 'UpdateDomainContactRequest',
    description: 'The UpdateDomainContact request includes the following elements.',
  },
)

export type UpdateDomainContactRequest = Static<typeof UpdateDomainContactRequestSchema>

export const UpdateDomainContactPrivacyResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'Identifier for tracking the progress of the request. To use this ID to query the operation status, use GetOperationDetail.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDomainContactPrivacyResponse',
    description: 'The UpdateDomainContactPrivacy response includes the following element.',
  },
)

export type UpdateDomainContactPrivacyResponse = Static<
  typeof UpdateDomainContactPrivacyResponseSchema
>

export const UpdateDomainContactPrivacyRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({
        description: 'The name of the domain that you want to update the privacy setting for.',
      }),
    ]),
    AdminPrivacy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the admin contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note>',
        }),
      ]),
    ),
    RegistrantPrivacy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (domain owner).</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note>',
        }),
      ]),
    ),
    TechPrivacy: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the technical contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note>',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDomainContactPrivacyRequest',
    description: 'The UpdateDomainContactPrivacy request includes the following elements.',
  },
)

export type UpdateDomainContactPrivacyRequest = Static<
  typeof UpdateDomainContactPrivacyRequestSchema
>

export const UpdateDomainNameserversResponseSchema = Type.Object(
  {
    OperationId: Type.Optional(
      Type.Intersect([
        OperationIdSchema,
        Type.Any({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateDomainNameserversResponse',
    description: 'The UpdateDomainNameservers response includes the following element.',
  },
)

export type UpdateDomainNameserversResponse = Static<typeof UpdateDomainNameserversResponseSchema>

export const FIAuthKeySchema = Type.String({ ref: 'FIAuthKey', minLength: 0, maxLength: 255 })

export type FIAuthKey = Static<typeof FIAuthKeySchema>

export const UpdateDomainNameserversRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The name of the domain that you want to change name servers for.' }),
    ]),
    FIAuthKey: Type.Optional(
      Type.Intersect([
        FIAuthKeySchema,
        Type.Any({ description: 'The authorization key for .fi domains', deprecated: true }),
      ]),
    ),
    Nameservers: Type.Intersect([
      NameserverListSchema,
      Type.Any({ description: 'A list of new name servers for the domain.' }),
    ]),
  },
  {
    ref: 'UpdateDomainNameserversRequest',
    description:
      '<p>Replaces the current set of name servers for the domain with the specified set of name servers. If you use Amazon Route 53 as your DNS service, specify the four name servers in the delegation set for the hosted zone for the domain.</p> <p>If successful, this operation returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email. </p>',
  },
)

export type UpdateDomainNameserversRequest = Static<typeof UpdateDomainNameserversRequestSchema>

export const UpdateTagsForDomainResponseSchema = Type.Object(
  {},
  { ref: 'UpdateTagsForDomainResponse' },
)

export type UpdateTagsForDomainResponse = Static<typeof UpdateTagsForDomainResponseSchema>

export const UpdateTagsForDomainRequestSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      DomainNameSchema,
      Type.Any({ description: 'The domain for which you want to add or update tags.' }),
    ]),
    TagsToUpdate: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            'A list of the tag keys and values that you want to add or update. If you specify a key that already exists, the corresponding value will be replaced.',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateTagsForDomainRequest',
    description: 'The UpdateTagsForDomainRequest includes the following elements.',
  },
)

export type UpdateTagsForDomainRequest = Static<typeof UpdateTagsForDomainRequestSchema>

export const InvoiceIdSchema = Type.String({ ref: 'InvoiceId' })

export type InvoiceId = Static<typeof InvoiceIdSchema>

export const BillingRecordSchema = Type.Object(
  {
    DomainName: Type.Optional(
      Type.Intersect([
        DomainNameSchema,
        Type.Any({
          description:
            'The name of the domain that the billing record applies to. If the domain name contains characters other than a-z, 0-9, and - (hyphen), such as an internationalized domain name, then this value is in Punycode. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html">DNS Domain Name Format</a> in the <i>Amazon Route 53 Developer Guide</i>.',
        }),
      ]),
    ),
    Operation: Type.Optional(
      Type.Intersect([
        OperationTypeSchema,
        Type.Any({ description: 'The operation that you were charged for.' }),
      ]),
    ),
    InvoiceId: Type.Optional(
      Type.Intersect([
        InvoiceIdSchema,
        Type.Any({
          description: 'The ID of the invoice that is associated with the billing record.',
        }),
      ]),
    ),
    BillDate: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date that the operation was billed, in Unix format.' }),
      ]),
    ),
    Price: Type.Optional(
      Type.Intersect([
        PriceSchema,
        Type.Any({
          description:
            '<p>The price that you were charged for the operation, in US dollars.</p> <p>Example value: 12.0</p>',
        }),
      ]),
    ),
  },
  { ref: 'BillingRecord', description: 'Information for one billing record.' },
)

export type BillingRecord = Static<typeof BillingRecordSchema>

export const BillingRecordsSchema = Type.Array(BillingRecordSchema, { ref: 'BillingRecords' })

export type BillingRecords = Static<typeof BillingRecordsSchema>

export const ViewBillingResponseSchema = Type.Object(
  {
    NextPageMarker: Type.Optional(
      Type.Intersect([
        PageMarkerSchema,
        Type.Any({
          description:
            'If there are more billing records than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>.',
        }),
      ]),
    ),
    BillingRecords: Type.Optional(
      Type.Intersect([
        BillingRecordsSchema,
        Type.Any({ description: 'A summary of billing records.' }),
      ]),
    ),
  },
  {
    ref: 'ViewBillingResponse',
    description: 'The ViewBilling response includes the following elements.',
  },
)

export type ViewBillingResponse = Static<typeof ViewBillingResponseSchema>

export const ViewBillingRequestSchema = Type.Object(
  {
    Start: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The beginning date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
        }),
      ]),
    ),
    End: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'The end date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
        }),
      ]),
    ),
    Marker: Type.Optional(
      Type.Intersect([
        PageMarkerSchema,
        Type.Any({
          description:
            '<p>For an initial request for a list of billing records, omit this element. If the number of billing records that are associated with the current Amazon Web Services account during the specified period is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional billing records. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element. </p> <p>Constraints: The marker must match the value of <code>NextPageMarker</code> that was returned in the previous response.</p>',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        PageMaxItemsSchema,
        Type.Any({
          description: '<p>The number of billing records to be returned.</p> <p>Default: 20</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ViewBillingRequest',
    description: 'The ViewBilling request includes the following elements.',
  },
)

export type ViewBillingRequest = Static<typeof ViewBillingRequestSchema>

export const XAmzContentSha256ParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzDateParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzAlgorithmParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzCredentialParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSecurityTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XAmzSignedHeadersParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
