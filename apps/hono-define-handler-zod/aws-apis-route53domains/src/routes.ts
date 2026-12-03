import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const OperationIdSchema = z.string().max(255)

export type OperationId = z.infer<typeof OperationIdSchema>

export const AcceptDomainTransferFromAnotherAwsAccountResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The AcceptDomainTransferFromAnotherAwsAccount response includes the following element.',
  })

export type AcceptDomainTransferFromAnotherAwsAccountResponse = z.infer<
  typeof AcceptDomainTransferFromAnotherAwsAccountResponseSchema
>

export const DomainNameSchema = z.string().max(255)

export type DomainName = z.infer<typeof DomainNameSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const AcceptDomainTransferFromAnotherAwsAccountRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the domain that was specified when another Amazon Web Services account submitted a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a> request. ',
        }),
    ),
    Password: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The password that was returned by the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a> request. ',
        }),
    ),
  })
  .meta({
    description:
      'The AcceptDomainTransferFromAnotherAwsAccount request includes the following elements.',
  })

export type AcceptDomainTransferFromAnotherAwsAccountRequest = z.infer<
  typeof AcceptDomainTransferFromAnotherAwsAccountRequestSchema
>

export const InvalidInputSchema = z.any()

export type InvalidInput = z.infer<typeof InvalidInputSchema>

export const OperationLimitExceededSchema = z.any()

export type OperationLimitExceeded = z.infer<typeof OperationLimitExceededSchema>

export const DomainLimitExceededSchema = z.any()

export type DomainLimitExceeded = z.infer<typeof DomainLimitExceededSchema>

export const UnsupportedTLDSchema = z.any()

export type UnsupportedTLD = z.infer<typeof UnsupportedTLDSchema>

export const AssociateDelegationSignerToDomainResponseSchema = z.object({
  OperationId: z
    .intersection(
      OperationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
    )
    .exactOptional(),
})

export type AssociateDelegationSignerToDomainResponse = z.infer<
  typeof AssociateDelegationSignerToDomainResponseSchema
>

export const NullableIntegerSchema = z.int()

export type NullableInteger = z.infer<typeof NullableIntegerSchema>

export const DnssecPublicKeySchema = z.string().max(32768)

export type DnssecPublicKey = z.infer<typeof DnssecPublicKeySchema>

export const DnssecSigningAttributesSchema = z
  .object({
    Algorithm: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description: ' Algorithm which was used to generate the digest from the public key. ',
          }),
      )
      .exactOptional(),
    Flags: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>Defines the type of key. It can be either a KSK (key-signing-key, value 257) or ZSK (zone-signing-key, value 256). Using KSK is always encouraged. Only use ZSK if your DNS provider isn't Route 53 and you don’t have KSK available.</p> <p>If you have KSK and ZSK keys, always use KSK to create a delegations signer (DS) record. If you have ZSK keys only – use ZSK to create a DS record.</p>",
          }),
      )
      .exactOptional(),
    PublicKey: z
      .intersection(
        DnssecPublicKeySchema,
        z
          .any()
          .meta({
            description:
              ' The base64-encoded public key part of the key pair that is passed to the registry. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Information about a delegation signer (DS) record that was created in the registry by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>. ',
  })

export type DnssecSigningAttributes = z.infer<typeof DnssecSigningAttributesSchema>

export const AssociateDelegationSignerToDomainRequestSchema = z.object({
  DomainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'The name of the domain.' }),
  ),
  SigningAttributes: z.intersection(
    DnssecSigningAttributesSchema,
    z
      .any()
      .meta({
        description:
          'The information about a key, including the algorithm, public key-value, and flags.',
      }),
  ),
})

export type AssociateDelegationSignerToDomainRequest = z.infer<
  typeof AssociateDelegationSignerToDomainRequestSchema
>

export const DuplicateRequestSchema = z.any()

export type DuplicateRequest = z.infer<typeof DuplicateRequestSchema>

export const TLDRulesViolationSchema = z.any()

export type TLDRulesViolation = z.infer<typeof TLDRulesViolationSchema>

export const DnssecLimitExceededSchema = z.any()

export type DnssecLimitExceeded = z.infer<typeof DnssecLimitExceededSchema>

export const CancelDomainTransferToAnotherAwsAccountResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              "The identifier that <code>TransferDomainToAnotherAwsAccount</code> returned to track the progress of the request. Because the transfer request was canceled, the value is no longer valid, and you can't use <code>GetOperationDetail</code> to query the operation status.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>CancelDomainTransferToAnotherAwsAccount</code> response includes the following element.',
  })

export type CancelDomainTransferToAnotherAwsAccountResponse = z.infer<
  typeof CancelDomainTransferToAnotherAwsAccountResponseSchema
>

export const CancelDomainTransferToAnotherAwsAccountRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the domain for which you want to cancel the transfer to another Amazon Web Services account.',
        }),
    ),
  })
  .meta({
    description:
      'The CancelDomainTransferToAnotherAwsAccount request includes the following element.',
  })

export type CancelDomainTransferToAnotherAwsAccountRequest = z.infer<
  typeof CancelDomainTransferToAnotherAwsAccountRequestSchema
>

export const DomainAvailabilitySchema = z.enum([
  'AVAILABLE',
  'AVAILABLE_RESERVED',
  'AVAILABLE_PREORDER',
  'UNAVAILABLE',
  'UNAVAILABLE_PREMIUM',
  'UNAVAILABLE_RESTRICTED',
  'RESERVED',
  'DONT_KNOW',
])

export type DomainAvailability = z.infer<typeof DomainAvailabilitySchema>

export const CheckDomainAvailabilityResponseSchema = z
  .object({
    Availability: z
      .intersection(
        DomainAvailabilitySchema,
        z
          .any()
          .meta({
            description:
              "<p>Whether the domain name is available for registering.</p> <note> <p>You can register only domains designated as <code>AVAILABLE</code>.</p> </note> <p>Valid values:</p> <dl> <dt>AVAILABLE</dt> <dd> <p>The domain name is available.</p> </dd> <dt>AVAILABLE_RESERVED</dt> <dd> <p>The domain name is reserved under specific conditions.</p> </dd> <dt>AVAILABLE_PREORDER</dt> <dd> <p>The domain name is available and can be preordered.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>The TLD registry didn't reply with a definitive answer about whether the domain name is available. Route 53 can return this response for a variety of reasons, for example, the registry is performing maintenance. Try again later.</p> </dd> <dt>PENDING</dt> <dd> <p>The TLD registry didn't return a response in the expected amount of time. When the response is delayed, it usually takes just a few extra seconds. You can resubmit the request immediately.</p> </dd> <dt>RESERVED</dt> <dd> <p>The domain name has been reserved for another person or organization.</p> </dd> <dt>UNAVAILABLE</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_PREMIUM</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_RESTRICTED</dt> <dd> <p>The domain name is forbidden.</p> </dd> </dl>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The CheckDomainAvailability response includes the following elements.' })

export type CheckDomainAvailabilityResponse = z.infer<typeof CheckDomainAvailabilityResponseSchema>

export const LangCodeSchema = z.string().max(3)

export type LangCode = z.infer<typeof LangCodeSchema>

export const CheckDomainAvailabilityRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the domain that you want to get availability for. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul> <p>Internationalized domain names are not supported for some top-level domains. To determine whether the TLD that you want to use supports internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html#domain-name-format-idns">Formatting Internationalized Domain Names</a>. </p>',
        }),
    ),
    IdnLangCode: z
      .intersection(LangCodeSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
  })
  .meta({ description: 'The CheckDomainAvailability request contains the following elements.' })

export type CheckDomainAvailabilityRequest = z.infer<typeof CheckDomainAvailabilityRequestSchema>

export const TransferableSchema = z
  .enum([
    'TRANSFERABLE',
    'UNTRANSFERABLE',
    'DONT_KNOW',
    'DOMAIN_IN_OWN_ACCOUNT',
    'DOMAIN_IN_ANOTHER_ACCOUNT',
    'PREMIUM_DOMAIN',
  ])
  .meta({
    description:
      "<p>Whether the domain name can be transferred to Route 53.</p> <note> <p>You can transfer only domains that have a value of <code>TRANSFERABLE</code> or <code>Transferable</code>.</p> </note> <p>Valid values:</p> <dl> <dt>TRANSFERABLE</dt> <dd> <p>The domain name can be transferred to Route 53.</p> </dd> <dt>UNTRANSFERRABLE</dt> <dd> <p>The domain name can't be transferred to Route 53.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>Reserved for future use.</p> </dd> <dt>DOMAIN_IN_OWN_ACCOUNT</dt> <dd> <p>The domain already exists in the current Amazon Web Services account.</p> </dd> <dt>DOMAIN_IN_ANOTHER_ACCOUNT</dt> <dd> <p> the domain exists in another Amazon Web Services account.</p> </dd> <dt>PREMIUM_DOMAIN</dt> <dd> <p>Premium domain transfer is not supported.</p> </dd> </dl>",
  })

export type Transferable = z.infer<typeof TransferableSchema>

export const DomainTransferabilitySchema = z
  .object({ Transferable: TransferableSchema.exactOptional() })
  .meta({
    description:
      'A complex type that contains information about whether the specified domain can be transferred to Route 53.',
  })

export type DomainTransferability = z.infer<typeof DomainTransferabilitySchema>

export const CheckDomainTransferabilityResponseSchema = z
  .object({
    Transferability: z
      .intersection(
        DomainTransferabilitySchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains information about whether the specified domain can be transferred to Route 53.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The CheckDomainTransferability response includes the following elements.' })

export type CheckDomainTransferabilityResponse = z.infer<
  typeof CheckDomainTransferabilityResponseSchema
>

export const DomainAuthCodeSchema = z.string().max(1024)

export type DomainAuthCode = z.infer<typeof DomainAuthCodeSchema>

export const CheckDomainTransferabilityRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the domain that you want to transfer to Route 53. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul>',
        }),
    ),
    AuthCode: z
      .intersection(
        DomainAuthCodeSchema,
        z
          .any()
          .meta({
            description:
              'If the registrar for the top-level domain (TLD) requires an authorization code to transfer the domain, the code that you got from the current registrar for the domain.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The CheckDomainTransferability request contains the following elements.' })

export type CheckDomainTransferabilityRequest = z.infer<
  typeof CheckDomainTransferabilityRequestSchema
>

export const DeleteDomainResponseSchema = z.object({
  OperationId: z
    .intersection(
      OperationIdSchema,
      z
        .any()
        .meta({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
    )
    .exactOptional(),
})

export type DeleteDomainResponse = z.infer<typeof DeleteDomainResponseSchema>

export const DeleteDomainRequestSchema = z.object({
  DomainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'Name of the domain to be deleted.' }),
  ),
})

export type DeleteDomainRequest = z.infer<typeof DeleteDomainRequestSchema>

export const DeleteTagsForDomainResponseSchema = z.object({})

export type DeleteTagsForDomainResponse = z.infer<typeof DeleteTagsForDomainResponseSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagKeyListSchema = z.array(TagKeySchema)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const DeleteTagsForDomainRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The domain for which you want to delete one or more tags.' }),
    ),
    TagsToDelete: z.intersection(
      TagKeyListSchema,
      z.any().meta({ description: 'A list of tag keys to delete.' }),
    ),
  })
  .meta({ description: 'The DeleteTagsForDomainRequest includes the following elements.' })

export type DeleteTagsForDomainRequest = z.infer<typeof DeleteTagsForDomainRequestSchema>

export const DisableDomainAutoRenewResponseSchema = z.object({})

export type DisableDomainAutoRenewResponse = z.infer<typeof DisableDomainAutoRenewResponseSchema>

export const DisableDomainAutoRenewRequestSchema = z.object({
  DomainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the domain that you want to disable automatic renewal for.',
      }),
  ),
})

export type DisableDomainAutoRenewRequest = z.infer<typeof DisableDomainAutoRenewRequestSchema>

export const DisableDomainTransferLockResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The DisableDomainTransferLock response includes the following element.' })

export type DisableDomainTransferLockResponse = z.infer<
  typeof DisableDomainTransferLockResponseSchema
>

export const DisableDomainTransferLockRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the domain that you want to remove the transfer lock for.',
        }),
    ),
  })
  .meta({ description: 'The DisableDomainTransferLock request includes the following element.' })

export type DisableDomainTransferLockRequest = z.infer<
  typeof DisableDomainTransferLockRequestSchema
>

export const DisassociateDelegationSignerFromDomainResponseSchema = z.object({
  OperationId: z
    .intersection(
      OperationIdSchema,
      z
        .any()
        .meta({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
    )
    .exactOptional(),
})

export type DisassociateDelegationSignerFromDomainResponse = z.infer<
  typeof DisassociateDelegationSignerFromDomainResponseSchema
>

export const DisassociateDelegationSignerFromDomainRequestSchema = z.object({
  DomainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: 'Name of the domain.' }),
  ),
  Id: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'An internal identification number assigned to each DS record after it’s created. You can retrieve it as part of DNSSEC information returned by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetDomainDetail.html">GetDomainDetail</a>.',
      }),
  ),
})

export type DisassociateDelegationSignerFromDomainRequest = z.infer<
  typeof DisassociateDelegationSignerFromDomainRequestSchema
>

export const EnableDomainAutoRenewResponseSchema = z.object({})

export type EnableDomainAutoRenewResponse = z.infer<typeof EnableDomainAutoRenewResponseSchema>

export const EnableDomainAutoRenewRequestSchema = z.object({
  DomainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description: 'The name of the domain that you want to enable automatic renewal for.',
      }),
  ),
})

export type EnableDomainAutoRenewRequest = z.infer<typeof EnableDomainAutoRenewRequestSchema>

export const EnableDomainTransferLockResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier for tracking the progress of the request. To use this ID to query the operation status, use GetOperationDetail.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The EnableDomainTransferLock response includes the following elements.' })

export type EnableDomainTransferLockResponse = z.infer<
  typeof EnableDomainTransferLockResponseSchema
>

export const EnableDomainTransferLockRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the domain that you want to set the transfer lock for.',
        }),
    ),
  })
  .meta({ description: 'A request to set the transfer lock for the specified domain.' })

export type EnableDomainTransferLockRequest = z.infer<typeof EnableDomainTransferLockRequestSchema>

export const ReachabilityStatusSchema = z.enum(['PENDING', 'DONE', 'EXPIRED'])

export type ReachabilityStatus = z.infer<typeof ReachabilityStatusSchema>

export const GetContactReachabilityStatusResponseSchema = z.object({
  domainName: z
    .intersection(
      DomainNameSchema,
      z
        .any()
        .meta({ description: 'The domain name for which you requested the reachability status.' }),
    )
    .exactOptional(),
  status: z
    .intersection(
      ReachabilityStatusSchema,
      z
        .any()
        .meta({
          description:
            "<p>Whether the registrant contact has responded. Values include the following:</p> <dl> <dt>PENDING</dt> <dd> <p>We sent the confirmation email and haven't received a response yet.</p> </dd> <dt>DONE</dt> <dd> <p>We sent the email and got confirmation from the registrant contact.</p> </dd> <dt>EXPIRED</dt> <dd> <p>The time limit expired before the registrant contact responded.</p> </dd> </dl>",
        }),
    )
    .exactOptional(),
})

export type GetContactReachabilityStatusResponse = z.infer<
  typeof GetContactReachabilityStatusResponseSchema
>

export const GetContactReachabilityStatusRequestSchema = z.object({
  domainName: z
    .intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the domain for which you want to know whether the registrant contact has confirmed that the email address is valid.',
        }),
    )
    .exactOptional(),
})

export type GetContactReachabilityStatusRequest = z.infer<
  typeof GetContactReachabilityStatusRequestSchema
>

export const HostNameSchema = z
  .string()
  .regex(/[a-zA-Z0-9_\-.]*/)
  .max(255)

export type HostName = z.infer<typeof HostNameSchema>

export const GlueIpSchema = z.string().max(45)

export type GlueIp = z.infer<typeof GlueIpSchema>

export const GlueIpListSchema = z.array(GlueIpSchema)

export type GlueIpList = z.infer<typeof GlueIpListSchema>

export const NameserverSchema = z
  .object({
    Name: z.intersection(
      HostNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The fully qualified host name of the name server.</p> <p>Constraint: Maximum 255 characters</p>',
        }),
    ),
    GlueIps: z
      .intersection(
        GlueIpListSchema,
        z
          .any()
          .meta({
            description:
              '<p>Glue IP address of a name server entry. Glue IP addresses are required only when the name of the name server is a subdomain of the domain. For example, if your domain is example.com and the name server for the domain is ns.example.com, you need to specify the IP address for ns.example.com.</p> <p>Constraints: The list can contain only one IPv4 and one IPv6 address.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Name server includes the following elements.' })

export type Nameserver = z.infer<typeof NameserverSchema>

export const NameserverListSchema = z.array(NameserverSchema)

export type NameserverList = z.infer<typeof NameserverListSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const ContactNameSchema = z.string().max(255)

export type ContactName = z.infer<typeof ContactNameSchema>

export const ContactTypeSchema = z.enum([
  'PERSON',
  'COMPANY',
  'ASSOCIATION',
  'PUBLIC_BODY',
  'RESELLER',
])

export type ContactType = z.infer<typeof ContactTypeSchema>

export const AddressLineSchema = z.string().max(255)

export type AddressLine = z.infer<typeof AddressLineSchema>

export const CitySchema = z.string().max(255)

export type City = z.infer<typeof CitySchema>

export const StateSchema = z.string().max(255)

export type State = z.infer<typeof StateSchema>

export const CountryCodeSchema = z.enum([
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

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const ZipCodeSchema = z.string().max(255)

export type ZipCode = z.infer<typeof ZipCodeSchema>

export const ContactNumberSchema = z.string().max(30)

export type ContactNumber = z.infer<typeof ContactNumberSchema>

export const EmailSchema = z.string().max(254)

export type Email = z.infer<typeof EmailSchema>

export const ExtraParamNameSchema = z.enum([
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

export type ExtraParamName = z.infer<typeof ExtraParamNameSchema>

export const ExtraParamValueSchema = z.string().max(2048)

export type ExtraParamValue = z.infer<typeof ExtraParamValueSchema>

export const ExtraParamSchema = z
  .object({
    Name: z.intersection(
      ExtraParamNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of an additional parameter that is required by a top-level domain. Here are the top-level domains that require additional parameters and the names of the parameters that they require:</p> <dl> <dt>.com.au and .net.au</dt> <dd> <ul> <li> <p> <code>AU_ID_NUMBER</code> </p> </li> <li> <p> <code>AU_ID_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>ABN</code> (Australian business number)</p> </li> <li> <p> <code>ACN</code> (Australian company number)</p> </li> <li> <p> <code>TM</code> (Trademark number)</p> </li> </ul> </li> </ul> </dd> <dt>.ca</dt> <dd> <ul> <li> <p> <code>BRAND_NUMBER</code> </p> </li> <li> <p> <code>CA_BUSINESS_ENTITY_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>BANK</code> (Bank)</p> </li> <li> <p> <code>COMMERCIAL_COMPANY</code> (Commercial company)</p> </li> <li> <p> <code>COMPANY</code> (Company)</p> </li> <li> <p> <code>COOPERATION</code> (Cooperation)</p> </li> <li> <p> <code>COOPERATIVE</code> (Cooperative)</p> </li> <li> <p> <code>COOPRIX</code> (Cooprix)</p> </li> <li> <p> <code>CORP</code> (Corporation)</p> </li> <li> <p> <code>CREDIT_UNION</code> (Credit union)</p> </li> <li> <p> <code>FOMIA</code> (Federation of mutual insurance associations)</p> </li> <li> <p> <code>INC</code> (Incorporated)</p> </li> <li> <p> <code>LTD</code> (Limited)</p> </li> <li> <p> <code>LTEE</code> (Limitée)</p> </li> <li> <p> <code>LLC</code> (Limited liability corporation)</p> </li> <li> <p> <code>LLP</code> (Limited liability partnership)</p> </li> <li> <p> <code>LTE</code> (Lte.)</p> </li> <li> <p> <code>MBA</code> (Mutual benefit association)</p> </li> <li> <p> <code>MIC</code> (Mutual insurance company)</p> </li> <li> <p> <code>NFP</code> (Not-for-profit corporation)</p> </li> <li> <p> <code>SA</code> (S.A.)</p> </li> <li> <p> <code>SAVINGS_COMPANY</code> (Savings company)</p> </li> <li> <p> <code>SAVINGS_UNION</code> (Savings union)</p> </li> <li> <p> <code>SARL</code> (Société à responsabilité limitée)</p> </li> <li> <p> <code>TRUST</code> (Trust)</p> </li> <li> <p> <code>ULC</code> (Unlimited liability corporation)</p> </li> </ul> </li> <li> <p> <code>CA_LEGAL_TYPE</code> </p> <p>When <code>ContactType</code> is <code>PERSON</code>, valid values include the following:</p> <ul> <li> <p> <code>ABO</code> (Aboriginal Peoples indigenous to Canada)</p> </li> <li> <p> <code>CCT</code> (Canadian citizen)</p> </li> <li> <p> <code>LGR</code> (Legal Representative of a Canadian Citizen or Permanent Resident)</p> </li> <li> <p> <code>RES</code> (Permanent resident of Canada)</p> </li> </ul> <p>When <code>ContactType</code> is a value other than <code>PERSON</code>, valid values include the following:</p> <ul> <li> <p> <code>ASS</code> (Canadian unincorporated association)</p> </li> <li> <p> <code>CCO</code> (Canadian corporation)</p> </li> <li> <p> <code>EDU</code> (Canadian educational institution)</p> </li> <li> <p> <code>GOV</code> (Government or government entity in Canada)</p> </li> <li> <p> <code>HOP</code> (Canadian Hospital)</p> </li> <li> <p> <code>INB</code> (Indian Band recognized by the Indian Act of Canada)</p> </li> <li> <p> <code>LAM</code> (Canadian Library, Archive, or Museum)</p> </li> <li> <p> <code>MAJ</code> (Her/His Majesty the Queen/King)</p> </li> <li> <p> <code>OMK</code> (Official mark registered in Canada)</p> </li> <li> <p> <code>PLT</code> (Canadian Political Party)</p> </li> <li> <p> <code>PRT</code> (Partnership Registered in Canada)</p> </li> <li> <p> <code>TDM</code> (Trademark registered in Canada)</p> </li> <li> <p> <code>TRD</code> (Canadian Trade Union)</p> </li> <li> <p> <code>TRS</code> (Trust established in Canada)</p> </li> </ul> </li> </ul> </dd> <dt>.es</dt> <dd> <ul> <li> <p> <code>ES_IDENTIFICATION</code> </p> <p>The value of <code>ES_IDENTIFICATION</code> depends on the following values:</p> <ul> <li> <p>The value of <code>ES_LEGAL_FORM</code> </p> </li> <li> <p>The value of <code>ES_IDENTIFICATION_TYPE</code> </p> </li> </ul> <p> <b>If <code>ES_LEGAL_FORM</code> is any value other than <code>INDIVIDUAL</code>:</b> </p> <ul> <li> <p>Specify 1 letter + 8 numbers (CIF [Certificado de Identificación Fiscal])</p> </li> <li> <p>Example: B12345678</p> </li> </ul> <p> <b>If <code>ES_LEGAL_FORM</code> is <code>INDIVIDUAL</code>, the value that you specify for <code>ES_IDENTIFICATION</code> depends on the value of <code>ES_IDENTIFICATION_TYPE</code>:</b> </p> <ul> <li> <p>If <code>ES_IDENTIFICATION_TYPE</code> is <code>DNI_AND_NIF</code> (for Spanish contacts):</p> <ul> <li> <p>Specify 8 numbers + 1 letter (DNI [Documento Nacional de Identidad], NIF [Número de Identificación Fiscal])</p> </li> <li> <p>Example: 12345678M</p> </li> </ul> </li> <li> <p>If <code>ES_IDENTIFICATION_TYPE</code> is <code>NIE</code> (for foreigners with legal residence):</p> <ul> <li> <p>Specify 1 letter + 7 numbers + 1 letter ( NIE [Número de Identidad de Extranjero])</p> </li> <li> <p>Example: Y1234567X</p> </li> </ul> </li> <li> <p>If <code>ES_IDENTIFICATION_TYPE</code> is <code>OTHER</code> (for contacts outside of Spain):</p> <ul> <li> <p>Specify a passport number, drivers license number, or national identity card number</p> </li> </ul> </li> </ul> </li> <li> <p> <code>ES_IDENTIFICATION_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>DNI_AND_NIF</code> (For Spanish contacts)</p> </li> <li> <p> <code>NIE</code> (For foreigners with legal residence)</p> </li> <li> <p> <code>OTHER</code> (For contacts outside of Spain)</p> </li> </ul> </li> <li> <p> <code>ES_LEGAL_FORM</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>ASSOCIATION</code> </p> </li> <li> <p> <code>CENTRAL_GOVERNMENT_BODY</code> </p> </li> <li> <p> <code>CIVIL_SOCIETY</code> </p> </li> <li> <p> <code>COMMUNITY_OF_OWNERS</code> </p> </li> <li> <p> <code>COMMUNITY_PROPERTY</code> </p> </li> <li> <p> <code>CONSULATE</code> </p> </li> <li> <p> <code>COOPERATIVE</code> </p> </li> <li> <p> <code>DESIGNATION_OF_ORIGIN_SUPERVISORY_COUNCIL</code> </p> </li> <li> <p> <code>ECONOMIC_INTEREST_GROUP</code> </p> </li> <li> <p> <code>EMBASSY</code> </p> </li> <li> <p> <code>ENTITY_MANAGING_NATURAL_AREAS</code> </p> </li> <li> <p> <code>FARM_PARTNERSHIP</code> </p> </li> <li> <p> <code>FOUNDATION</code> </p> </li> <li> <p> <code>GENERAL_AND_LIMITED_PARTNERSHIP</code> </p> </li> <li> <p> <code>GENERAL_PARTNERSHIP</code> </p> </li> <li> <p> <code>INDIVIDUAL</code> </p> </li> <li> <p> <code>LIMITED_COMPANY</code> </p> </li> <li> <p> <code>LOCAL_AUTHORITY</code> </p> </li> <li> <p> <code>LOCAL_PUBLIC_ENTITY</code> </p> </li> <li> <p> <code>MUTUAL_INSURANCE_COMPANY</code> </p> </li> <li> <p> <code>NATIONAL_PUBLIC_ENTITY</code> </p> </li> <li> <p> <code>ORDER_OR_RELIGIOUS_INSTITUTION</code> </p> </li> <li> <p> <code>OTHERS (Only for contacts outside of Spain)</code> </p> </li> <li> <p> <code>POLITICAL_PARTY</code> </p> </li> <li> <p> <code>PROFESSIONAL_ASSOCIATION</code> </p> </li> <li> <p> <code>PUBLIC_LAW_ASSOCIATION</code> </p> </li> <li> <p> <code>PUBLIC_LIMITED_COMPANY</code> </p> </li> <li> <p> <code>REGIONAL_GOVERNMENT_BODY</code> </p> </li> <li> <p> <code>REGIONAL_PUBLIC_ENTITY</code> </p> </li> <li> <p> <code>SAVINGS_BANK</code> </p> </li> <li> <p> <code>SPANISH_OFFICE</code> </p> </li> <li> <p> <code>SPORTS_ASSOCIATION</code> </p> </li> <li> <p> <code>SPORTS_FEDERATION</code> </p> </li> <li> <p> <code>SPORTS_LIMITED_COMPANY</code> </p> </li> <li> <p> <code>TEMPORARY_ALLIANCE_OF_ENTERPRISES</code> </p> </li> <li> <p> <code>TRADE_UNION</code> </p> </li> <li> <p> <code>WORKER_OWNED_COMPANY</code> </p> </li> <li> <p> <code>WORKER_OWNED_LIMITED_COMPANY</code> </p> </li> </ul> </li> </ul> </dd> <dt>.eu</dt> <dd> <ul> <li> <p> <code> EU_COUNTRY_OF_CITIZENSHIP</code> </p> </li> </ul> </dd> <dt>.fi</dt> <dd> <ul> <li> <p> <code>BIRTH_DATE_IN_YYYY_MM_DD</code> </p> </li> <li> <p> <code>FI_BUSINESS_NUMBER</code> </p> </li> <li> <p> <code>FI_ID_NUMBER</code> </p> </li> <li> <p> <code>FI_NATIONALITY</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>FINNISH</code> </p> </li> <li> <p> <code>NOT_FINNISH</code> </p> </li> </ul> </li> <li> <p> <code>FI_ORGANIZATION_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>COMPANY</code> </p> </li> <li> <p> <code>CORPORATION</code> </p> </li> <li> <p> <code>GOVERNMENT</code> </p> </li> <li> <p> <code>INSTITUTION</code> </p> </li> <li> <p> <code>POLITICAL_PARTY</code> </p> </li> <li> <p> <code>PUBLIC_COMMUNITY</code> </p> </li> <li> <p> <code>TOWNSHIP</code> </p> </li> </ul> </li> </ul> </dd> <dt>.fr</dt> <dd> <ul> <li> <p> <code>BIRTH_CITY</code> </p> </li> <li> <p> <code>BIRTH_COUNTRY</code> </p> </li> <li> <p> <code>BIRTH_DATE_IN_YYYY_MM_DD</code> </p> </li> <li> <p> <code>BIRTH_DEPARTMENT</code>: Specify the INSEE code that corresponds with the department where the contact was born. If the contact was born somewhere other than France or its overseas departments, specify <code>99</code>. For more information, including a list of departments and the corresponding INSEE numbers, see the Wikipedia entry <a href="https://en.wikipedia.org/wiki/Departments_of_France">Departments of France</a>.</p> </li> <li> <p> <code>BRAND_NUMBER</code> </p> </li> </ul> </dd> <dt>.it</dt> <dd> <ul> <li> <p> <code>IT_NATIONALITY</code> </p> </li> <li> <p> <code>IT_PIN</code> </p> </li> <li> <p> <code>IT_REGISTRANT_ENTITY_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>FOREIGNERS</code> </p> </li> <li> <p> <code>FREELANCE_WORKERS</code> (Freelance workers and professionals)</p> </li> <li> <p> <code>ITALIAN_COMPANIES</code> (Italian companies and one-person companies)</p> </li> <li> <p> <code>NON_PROFIT_ORGANIZATIONS</code> </p> </li> <li> <p> <code>OTHER_SUBJECTS</code> </p> </li> <li> <p> <code>PUBLIC_ORGANIZATIONS</code> </p> </li> </ul> </li> </ul> </dd> <dt>.ru</dt> <dd> <ul> <li> <p> <code>BIRTH_DATE_IN_YYYY_MM_DD</code> </p> </li> <li> <p> <code>RU_PASSPORT_DATA</code> </p> </li> </ul> </dd> <dt>.se</dt> <dd> <ul> <li> <p> <code>BIRTH_COUNTRY</code> </p> </li> <li> <p> <code>SE_ID_NUMBER</code> </p> </li> </ul> </dd> <dt>.sg</dt> <dd> <ul> <li> <p> <code>SG_ID_NUMBER</code> </p> </li> </ul> </dd> <dt>.uk, .co.uk, .me.uk, and .org.uk</dt> <dd> <ul> <li> <p> <code>UK_CONTACT_TYPE</code> </p> <p>Valid values include the following:</p> <ul> <li> <p> <code>CRC</code> (UK Corporation by Royal Charter)</p> </li> <li> <p> <code>FCORP</code> (Non-UK Corporation)</p> </li> <li> <p> <code>FIND</code> (Non-UK Individual, representing self)</p> </li> <li> <p> <code>FOTHER</code> (Non-UK Entity that does not fit into any other category)</p> </li> <li> <p> <code>GOV</code> (UK Government Body)</p> </li> <li> <p> <code>IND</code> (UK Individual (representing self))</p> </li> <li> <p> <code>IP</code> (UK Industrial/Provident Registered Company)</p> </li> <li> <p> <code>LLP</code> (UK Limited Liability Partnership)</p> </li> <li> <p> <code>LTD</code> (UK Limited Company)</p> </li> <li> <p> <code>OTHER</code> (UK Entity that does not fit into any other category)</p> </li> <li> <p> <code>PLC</code> (UK Public Limited Company)</p> </li> <li> <p> <code>PTNR</code> (UK Partnership)</p> </li> <li> <p> <code>RCHAR</code> (UK Registered Charity)</p> </li> <li> <p> <code>SCH</code> (UK School)</p> </li> <li> <p> <code>STAT</code> (UK Statutory Body)</p> </li> <li> <p> <code>STRA</code> (UK Sole Trader)</p> </li> </ul> </li> <li> <p> <code>UK_COMPANY_NUMBER</code> </p> </li> </ul> </dd> </dl> <p>In addition, many TLDs require a <code>VAT_NUMBER</code>.</p>',
        }),
    ),
    Value: z.intersection(
      ExtraParamValueSchema,
      z
        .any()
        .meta({ description: 'The value that corresponds with the name of an extra parameter.' }),
    ),
  })
  .meta({ description: 'ExtraParam includes the following elements.' })

export type ExtraParam = z.infer<typeof ExtraParamSchema>

export const ExtraParamListSchema = z.array(ExtraParamSchema)

export type ExtraParamList = z.infer<typeof ExtraParamListSchema>

export const ContactDetailSchema = z
  .object({
    FirstName: z
      .intersection(ContactNameSchema, z.any().meta({ description: 'First name of contact.' }))
      .exactOptional(),
    LastName: z
      .intersection(ContactNameSchema, z.any().meta({ description: 'Last name of contact.' }))
      .exactOptional(),
    ContactType: z
      .intersection(
        ContactTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the contact is a person, company, association, or public organization. Note the following:</p> <ul> <li> <p>If you specify a value other than <code>PERSON</code>, you must also specify a value for <code>OrganizationName</code>.</p> </li> <li> <p>For some TLDs, the privacy protection available depends on the value that you specify for <code>Contact Type</code>. For the privacy protection settings for your TLD, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i> </p> </li> <li> <p>For .es domains, the value of <code>ContactType</code> must be <code>PERSON</code> for all three contacts.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    OrganizationName: z
      .intersection(
        ContactNameSchema,
        z
          .any()
          .meta({
            description:
              'Name of the organization for contact types other than <code>PERSON</code>.',
          }),
      )
      .exactOptional(),
    AddressLine1: z
      .intersection(
        AddressLineSchema,
        z.any().meta({ description: "First line of the contact's address." }),
      )
      .exactOptional(),
    AddressLine2: z
      .intersection(
        AddressLineSchema,
        z.any().meta({ description: "Second line of contact's address, if any." }),
      )
      .exactOptional(),
    City: z
      .intersection(CitySchema, z.any().meta({ description: "The city of the contact's address." }))
      .exactOptional(),
    State: z
      .intersection(
        StateSchema,
        z.any().meta({ description: "The state or province of the contact's city." }),
      )
      .exactOptional(),
    CountryCode: z
      .intersection(
        CountryCodeSchema,
        z.any().meta({ description: "Code for the country of the contact's address." }),
      )
      .exactOptional(),
    ZipCode: z
      .intersection(
        ZipCodeSchema,
        z.any().meta({ description: "The zip or postal code of the contact's address." }),
      )
      .exactOptional(),
    PhoneNumber: z
      .intersection(
        ContactNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>The phone number of the contact.</p> <p>Constraints: Phone number must be specified in the format "+[country dialing code].[number including any area code&gt;]". For example, a US phone number might appear as <code>"+1.1234567890"</code>.</p>',
          }),
      )
      .exactOptional(),
    Email: z
      .intersection(EmailSchema, z.any().meta({ description: 'Email address of the contact.' }))
      .exactOptional(),
    Fax: z
      .intersection(
        ContactNumberSchema,
        z
          .any()
          .meta({
            description:
              '<p>Fax number of the contact.</p> <p>Constraints: Phone number must be specified in the format "+[country dialing code].[number including any area code]". For example, a US phone number might appear as <code>"+1.1234567890"</code>.</p>',
          }),
      )
      .exactOptional(),
    ExtraParams: z
      .intersection(
        ExtraParamListSchema,
        z
          .any()
          .meta({
            description:
              'A list of name-value pairs for parameters required by certain top-level domains.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'ContactDetail includes the following elements.' })

export type ContactDetail = z.infer<typeof ContactDetailSchema>

export const RegistrarNameSchema = z.string()

export type RegistrarName = z.infer<typeof RegistrarNameSchema>

export const RegistrarWhoIsServerSchema = z.string()

export type RegistrarWhoIsServer = z.infer<typeof RegistrarWhoIsServerSchema>

export const RegistrarUrlSchema = z.string()

export type RegistrarUrl = z.infer<typeof RegistrarUrlSchema>

export const RegistryDomainIdSchema = z.string()

export type RegistryDomainId = z.infer<typeof RegistryDomainIdSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ResellerSchema = z.string()

export type Reseller = z.infer<typeof ResellerSchema>

export const DNSSecSchema = z.string()

export type DNSSec = z.infer<typeof DNSSecSchema>

export const DomainStatusSchema = z.string()

export type DomainStatus = z.infer<typeof DomainStatusSchema>

export const DomainStatusListSchema = z.array(DomainStatusSchema)

export type DomainStatusList = z.infer<typeof DomainStatusListSchema>

export const DnssecKeySchema = z
  .object({
    Algorithm: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of the public key’s cryptographic algorithm according to an <a href="https://www.iana.org/assignments/dns-sec-alg-numbers/dns-sec-alg-numbers.xml">IANA</a> assignment. </p> <p>If Route 53 is your DNS service, set this to 13.</p> <p>For more information about enabling DNSSEC signing, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-configuring-dnssec-enable-signing.html">Enabling DNSSEC signing and establishing a chain of trust</a>.</p>',
          }),
      )
      .exactOptional(),
    Flags: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              "<p>Defines the type of key. It can be either a KSK (key-signing-key, value 257) or ZSK (zone-signing-key, value 256). Using KSK is always encouraged. Only use ZSK if your DNS provider isn't Route 53 and you don’t have KSK available.</p> <p>If you have KSK and ZSK keys, always use KSK to create a delegations signer (DS) record. If you have ZSK keys only – use ZSK to create a DS record.</p>",
          }),
      )
      .exactOptional(),
    PublicKey: z
      .intersection(
        DnssecPublicKeySchema,
        z
          .any()
          .meta({
            description:
              'The base64-encoded public key part of the key pair that is passed to the registry .',
          }),
      )
      .exactOptional(),
    DigestType: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p> The number of the DS digest algorithm according to an IANA assignment.</p> <p>For more information, see <a href="https://www.iana.org/assignments/ds-rr-types/ds-rr-types.xhtml">IANA</a> for DNSSEC Delegation Signer (DS) Resource Record (RR) Type Digest Algorithms. </p>',
          }),
      )
      .exactOptional(),
    Digest: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p> The delegation signer digest.</p> <p>Digest is calculated from the public key provided using specified digest algorithm and this digest is the actual value returned from the registry nameservers as the value of DS records. </p>',
          }),
      )
      .exactOptional(),
    KeyTag: z
      .intersection(
        NullableIntegerSchema,
        z
          .any()
          .meta({
            description:
              ' A numeric identification of the DNSKEY record referred to by this DS record. ',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              ' An ID assigned to each DS record created by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about the DNSSEC key.</p> <p>You get this from your DNS provider and then give it to Route 53 (by using <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AssociateDelegationSignerToDomain.html">AssociateDelegationSignerToDomain</a>) to pass it to the registry to establish the chain of trust.</p>',
  })

export type DnssecKey = z.infer<typeof DnssecKeySchema>

export const DnssecKeyListSchema = z.array(DnssecKeySchema)

export type DnssecKeyList = z.infer<typeof DnssecKeyListSchema>

export const GetDomainDetailResponseSchema = z
  .object({
    DomainName: z
      .intersection(DomainNameSchema, z.any().meta({ description: 'The name of a domain.' }))
      .exactOptional(),
    Nameservers: z
      .intersection(
        NameserverListSchema,
        z.any().meta({ description: 'The name servers of the domain.' }),
      )
      .exactOptional(),
    AutoRenew: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Specifies whether the domain registration is set to renew automatically.',
          }),
      )
      .exactOptional(),
    AdminContact: z
      .intersection(
        ContactDetailSchema,
        z.any().meta({ description: 'Provides details about the domain administrative contact.' }),
      )
      .exactOptional(),
    RegistrantContact: z
      .intersection(
        ContactDetailSchema,
        z.any().meta({ description: 'Provides details about the domain registrant.' }),
      )
      .exactOptional(),
    TechContact: z
      .intersection(
        ContactDetailSchema,
        z.any().meta({ description: 'Provides details about the domain technical contact.' }),
      )
      .exactOptional(),
    AdminPrivacy: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether contact information is concealed from WHOIS queries. If the value is <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If the value is <code>false</code>, WHOIS queries return the information that you entered for the admin contact.',
          }),
      )
      .exactOptional(),
    RegistrantPrivacy: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether contact information is concealed from WHOIS queries. If the value is <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If the value is <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (domain owner).',
          }),
      )
      .exactOptional(),
    TechPrivacy: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Specifies whether contact information is concealed from WHOIS queries. If the value is <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If the value is <code>false</code>, WHOIS queries return the information that you entered for the technical contact.',
          }),
      )
      .exactOptional(),
    RegistrarName: z
      .intersection(
        RegistrarNameSchema,
        z
          .any()
          .meta({
            description:
              'Name of the registrar of the domain as identified in the registry. Domains with a .com, .net, or .org TLD are registered by Amazon Registrar. All other domains are registered by our registrar associate, Gandi. The value for domains that are registered by Gandi is <code>"GANDI SAS"</code>. ',
          }),
      )
      .exactOptional(),
    WhoIsServer: z
      .intersection(
        RegistrarWhoIsServerSchema,
        z
          .any()
          .meta({
            description:
              'The fully qualified name of the WHOIS server that can answer the WHOIS query for the domain.',
          }),
      )
      .exactOptional(),
    RegistrarUrl: z
      .intersection(
        RegistrarUrlSchema,
        z.any().meta({ description: 'Web address of the registrar.' }),
      )
      .exactOptional(),
    AbuseContactEmail: z
      .intersection(
        EmailSchema,
        z
          .any()
          .meta({
            description:
              'Email address to contact to report incorrect contact information for a domain, to report that the domain is being used to send spam, to report that someone is cybersquatting on a domain name, or report some other type of abuse.',
          }),
      )
      .exactOptional(),
    AbuseContactPhone: z
      .intersection(
        ContactNumberSchema,
        z.any().meta({ description: 'Phone number for reporting abuse.' }),
      )
      .exactOptional(),
    RegistryDomainId: z
      .intersection(
        RegistryDomainIdSchema,
        z.any().meta({ description: 'Reserved for future use.' }),
      )
      .exactOptional(),
    CreationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date when the domain was created as found in the response to a WHOIS query. The date and time is in Unix time format and Coordinated Universal time (UTC).',
          }),
      )
      .exactOptional(),
    UpdatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The last updated date of the domain as found in the response to a WHOIS query. The date and time is in Unix time format and Coordinated Universal time (UTC).',
          }),
      )
      .exactOptional(),
    ExpirationDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The date when the registration for the domain is set to expire. The date and time is in Unix time format and Coordinated Universal time (UTC).',
          }),
      )
      .exactOptional(),
    Reseller: z
      .intersection(
        ResellerSchema,
        z
          .any()
          .meta({
            description:
              'Reseller of the domain. Domains registered or transferred using Route 53 domains will have <code>"Amazon"</code> as the reseller. ',
          }),
      )
      .exactOptional(),
    DnsSec: z
      .intersection(DNSSecSchema, z.any().meta({ description: 'Deprecated.' }))
      .exactOptional(),
    StatusList: z
      .intersection(
        DomainStatusListSchema,
        z
          .any()
          .meta({
            description:
              '<p>An array of domain name status codes, also known as Extensible Provisioning Protocol (EPP) status codes.</p> <p>ICANN, the organization that maintains a central database of domain names, has developed a set of domain name status codes that tell you the status of a variety of operations on a domain name, for example, registering a domain name, transferring a domain name to another registrar, renewing the registration for a domain name, and so on. All registrars use this same set of status codes.</p> <p>For a current list of domain name status codes and an explanation of what each code means, go to the <a href="https://www.icann.org/">ICANN website</a> and search for <code>epp status codes</code>. (Search on the ICANN website; web searches sometimes return an old version of the document.)</p>',
          }),
      )
      .exactOptional(),
    DnssecKeys: z
      .intersection(
        DnssecKeyListSchema,
        z
          .any()
          .meta({
            description: 'A complex type that contains information about the DNSSEC configuration.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The GetDomainDetail response includes the following elements.' })

export type GetDomainDetailResponse = z.infer<typeof GetDomainDetailResponseSchema>

export const GetDomainDetailRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the domain that you want to get detailed information about.',
        }),
    ),
  })
  .meta({ description: 'The GetDomainDetail request includes the following element.' })

export type GetDomainDetailRequest = z.infer<typeof GetDomainDetailRequestSchema>

export const DomainSuggestionSchema = z
  .object({
    DomainName: z
      .intersection(DomainNameSchema, z.any().meta({ description: 'A suggested domain name.' }))
      .exactOptional(),
    Availability: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>Whether the domain name is available for registering.</p> <note> <p>You can register only the domains that are designated as <code>AVAILABLE</code>.</p> </note> <p>Valid values:</p> <dl> <dt>AVAILABLE</dt> <dd> <p>The domain name is available.</p> </dd> <dt>AVAILABLE_RESERVED</dt> <dd> <p>The domain name is reserved under specific conditions.</p> </dd> <dt>AVAILABLE_PREORDER</dt> <dd> <p>The domain name is available and can be preordered.</p> </dd> <dt>DONT_KNOW</dt> <dd> <p>The TLD registry didn't reply with a definitive answer about whether the domain name is available. Route 53 can return this response for a variety of reasons, for example, the registry is performing maintenance. Try again later.</p> </dd> <dt>PENDING</dt> <dd> <p>The TLD registry didn't return a response in the expected amount of time. When the response is delayed, it usually takes just a few extra seconds. You can resubmit the request immediately.</p> </dd> <dt>RESERVED</dt> <dd> <p>The domain name has been reserved for another person or organization.</p> </dd> <dt>UNAVAILABLE</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_PREMIUM</dt> <dd> <p>The domain name is not available.</p> </dd> <dt>UNAVAILABLE_RESTRICTED</dt> <dd> <p>The domain name is forbidden.</p> </dd> </dl>",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about one suggested domain name.' })

export type DomainSuggestion = z.infer<typeof DomainSuggestionSchema>

export const DomainSuggestionsListSchema = z.array(DomainSuggestionSchema)

export type DomainSuggestionsList = z.infer<typeof DomainSuggestionsListSchema>

export const GetDomainSuggestionsResponseSchema = z.object({
  SuggestionsList: z
    .intersection(
      DomainSuggestionsListSchema,
      z
        .any()
        .meta({
          description:
            'A list of possible domain names. If you specified <code>true</code> for <code>OnlyAvailable</code> in the request, the list contains only domains that are available for registration.',
        }),
    )
    .exactOptional(),
})

export type GetDomainSuggestionsResponse = z.infer<typeof GetDomainSuggestionsResponseSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const GetDomainSuggestionsRequestSchema = z.object({
  DomainName: z.intersection(
    DomainNameSchema,
    z
      .any()
      .meta({
        description:
          '<p>A domain name that you want to use as the basis for a list of possible domain names. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul> <p>Internationalized domain names are not supported for some top-level domains. To determine whether the TLD that you want to use supports internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a>. </p>',
      }),
  ),
  SuggestionCount: z.intersection(
    IntegerSchema,
    z
      .any()
      .meta({
        description:
          'The number of suggested domain names that you want Route 53 to return. Specify a value between 1 and 50.',
      }),
  ),
  OnlyAvailable: z.intersection(
    BooleanSchema,
    z
      .any()
      .meta({
        description:
          "If <code>OnlyAvailable</code> is <code>true</code>, Route 53 returns only domain names that are available. If <code>OnlyAvailable</code> is <code>false</code>, Route 53 returns domain names without checking whether they're available to be registered. To determine whether the domain is available, you can call <code>checkDomainAvailability</code> for each suggestion.",
      }),
  ),
})

export type GetDomainSuggestionsRequest = z.infer<typeof GetDomainSuggestionsRequestSchema>

export const OperationStatusSchema = z.enum([
  'SUBMITTED',
  'IN_PROGRESS',
  'ERROR',
  'SUCCESSFUL',
  'FAILED',
])

export type OperationStatus = z.infer<typeof OperationStatusSchema>

export const ErrorMessageSchema = z.string()

export type ErrorMessage = z.infer<typeof ErrorMessageSchema>

export const OperationTypeSchema = z.enum([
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

export type OperationType = z.infer<typeof OperationTypeSchema>

export const StatusFlagSchema = z.enum([
  'PENDING_ACCEPTANCE',
  'PENDING_CUSTOMER_ACTION',
  'PENDING_AUTHORIZATION',
  'PENDING_PAYMENT_VERIFICATION',
  'PENDING_SUPPORT_CASE',
])

export type StatusFlag = z.infer<typeof StatusFlagSchema>

export const GetOperationDetailResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z.any().meta({ description: 'The identifier for the operation.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        OperationStatusSchema,
        z
          .any()
          .meta({ description: 'The current status of the requested operation in the system.' }),
      )
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z
          .any()
          .meta({ description: 'Detailed information on the status including possible errors.' }),
      )
      .exactOptional(),
    DomainName: z
      .intersection(DomainNameSchema, z.any().meta({ description: 'The name of a domain.' }))
      .exactOptional(),
    Type: z
      .intersection(
        OperationTypeSchema,
        z.any().meta({ description: 'The type of operation that was requested.' }),
      )
      .exactOptional(),
    SubmittedDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when the request was submitted.' }),
      )
      .exactOptional(),
    LastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: ' The date when the operation was last updated. ' }),
      )
      .exactOptional(),
    StatusFlag: z
      .intersection(
        StatusFlagSchema,
        z
          .any()
          .meta({
            description:
              '<p> Lists any outstanding operations that require customer action. Valid values are:</p> <ul> <li> <p> <code>PENDING_ACCEPTANCE</code>: The operation is waiting for acceptance from the account that is receiving the domain.</p> </li> <li> <p> <code>PENDING_CUSTOMER_ACTION</code>: The operation is waiting for customer action, for example, returning an email.</p> </li> <li> <p> <code>PENDING_AUTHORIZATION</code>: The operation is waiting for the form of authorization. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ResendOperationAuthorization.html">ResendOperationAuthorization</a>.</p> </li> <li> <p> <code>PENDING_PAYMENT_VERIFICATION</code>: The operation is waiting for the payment method to validate.</p> </li> <li> <p> <code>PENDING_SUPPORT_CASE</code>: The operation includes a support case and is waiting for its resolution.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The GetOperationDetail response includes the following elements.' })

export type GetOperationDetailResponse = z.infer<typeof GetOperationDetailResponseSchema>

export const GetOperationDetailRequestSchema = z
  .object({
    OperationId: z.intersection(
      OperationIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the operation for which you want to get the status. Route 53 returned the identifier in the response to the original request.',
        }),
    ),
  })
  .meta({
    description:
      'The <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a> request includes the following element.',
  })

export type GetOperationDetailRequest = z.infer<typeof GetOperationDetailRequestSchema>

export const DomainSummarySchema = z
  .object({
    DomainName: z
      .intersection(
        DomainNameSchema,
        z
          .any()
          .meta({ description: 'The name of the domain that the summary information applies to.' }),
      )
      .exactOptional(),
    AutoRenew: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description: 'Indicates whether the domain is automatically renewed upon expiration.',
          }),
      )
      .exactOptional(),
    TransferLock: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether a domain is locked from unauthorized transfer to another party.',
          }),
      )
      .exactOptional(),
    Expiry: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'Expiration date of the domain in Unix time format and Coordinated Universal Time (UTC).',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Summary information about one domain.' })

export type DomainSummary = z.infer<typeof DomainSummarySchema>

export const DomainSummaryListSchema = z.array(DomainSummarySchema)

export type DomainSummaryList = z.infer<typeof DomainSummaryListSchema>

export const PageMarkerSchema = z.string().max(4096)

export type PageMarker = z.infer<typeof PageMarkerSchema>

export const ListDomainsResponseSchema = z
  .object({
    Domains: z
      .intersection(DomainSummaryListSchema, z.any().meta({ description: 'A list of domains.' }))
      .exactOptional(),
    NextPageMarker: z
      .intersection(
        PageMarkerSchema,
        z
          .any()
          .meta({
            description:
              'If there are more domains than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The ListDomains response includes the following elements.' })

export type ListDomainsResponse = z.infer<typeof ListDomainsResponseSchema>

export const ListDomainsAttributeNameSchema = z.enum(['DomainName', 'Expiry'])

export type ListDomainsAttributeName = z.infer<typeof ListDomainsAttributeNameSchema>

export const OperatorSchema = z.enum(['LE', 'GE', 'BEGINS_WITH'])

export type Operator = z.infer<typeof OperatorSchema>

export const ValueSchema = z.string().min(1).max(1024)

export type Value = z.infer<typeof ValueSchema>

export const ValuesSchema = z.array(ValueSchema).length(1)

export type Values = z.infer<typeof ValuesSchema>

export const FilterConditionSchema = z
  .object({
    Name: z.intersection(
      ListDomainsAttributeNameSchema,
      z
        .any()
        .meta({
          description: 'Name of the field which should be used for filtering the list of domains.',
        }),
    ),
    Operator: z.intersection(
      OperatorSchema,
      z
        .any()
        .meta({
          description:
            '<p>The operator values for filtering domain names. The values can be:</p> <ul> <li> <p> <code>LE</code>: Less than, or equal to</p> </li> <li> <p> <code>GE</code>: Greater than, or equal to</p> </li> <li> <p> <code>BEGINS_WITH</code>: Begins with</p> </li> </ul>',
        }),
    ),
    Values: z.intersection(
      ValuesSchema,
      z
        .any()
        .meta({
          description:
            ' An array of strings presenting values to compare. Only 1 item in the list is currently supported.',
        }),
    ),
  })
  .meta({
    description:
      'Information for the filtering of a list of domains returned by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains__ListDomains.html">ListDomains</a>.',
  })

export type FilterCondition = z.infer<typeof FilterConditionSchema>

export const FilterConditionsSchema = z.array(FilterConditionSchema)

export type FilterConditions = z.infer<typeof FilterConditionsSchema>

export const SortOrderSchema = z.enum(['ASC', 'DESC'])

export type SortOrder = z.infer<typeof SortOrderSchema>

export const SortConditionSchema = z
  .object({
    Name: z.intersection(
      ListDomainsAttributeNameSchema,
      z
        .any()
        .meta({
          description:
            'Field to be used for sorting the list of domains. It can be either the name or the expiration for a domain. Note that if <code>filterCondition</code> is used in the same <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains__ListDomains.html">ListDomains</a> call, the field used for sorting has to be the same as the field used for filtering.',
        }),
    ),
    SortOrder: z.intersection(
      SortOrderSchema,
      z
        .any()
        .meta({
          description:
            'The sort order for a list of domains. Either ascending (ASC) or descending (DES).',
        }),
    ),
  })
  .meta({ description: 'Information for sorting a list of domains.' })

export type SortCondition = z.infer<typeof SortConditionSchema>

export const PageMaxItemsSchema = z.int().max(100)

export type PageMaxItems = z.infer<typeof PageMaxItemsSchema>

export const ListDomainsRequestSchema = z
  .object({
    FilterConditions: z
      .intersection(
        FilterConditionsSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains information about the filters applied during the <code>ListDomains</code> request. The filter conditions can include domain name and domain expiration.',
          }),
      )
      .exactOptional(),
    SortCondition: z
      .intersection(
        SortConditionSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains information about the requested ordering of domains in the returned list.',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        PageMarkerSchema,
        z
          .any()
          .meta({
            description:
              '<p>For an initial request for a list of domains, omit this element. If the number of domains that are associated with the current Amazon Web Services account is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional domains. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element.</p> <p>Constraints: The marker must match the value specified in the previous request.</p>',
          }),
      )
      .exactOptional(),
    MaxItems: z
      .intersection(
        PageMaxItemsSchema,
        z
          .any()
          .meta({ description: '<p>Number of domains to be returned.</p> <p>Default: 20</p>' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The ListDomains request includes the following elements.' })

export type ListDomainsRequest = z.infer<typeof ListDomainsRequestSchema>

export const OperationSummarySchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z.any().meta({ description: 'Identifier returned to track the requested action.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        OperationStatusSchema,
        z
          .any()
          .meta({ description: 'The current status of the requested operation in the system.' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        OperationTypeSchema,
        z.any().meta({ description: 'Type of the action requested.' }),
      )
      .exactOptional(),
    SubmittedDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date when the request was submitted.' }),
      )
      .exactOptional(),
    DomainName: z
      .intersection(DomainNameSchema, z.any().meta({ description: ' Name of the domain. ' }))
      .exactOptional(),
    Message: z
      .intersection(
        ErrorMessageSchema,
        z.any().meta({ description: ' Message about the operation. ' }),
      )
      .exactOptional(),
    StatusFlag: z
      .intersection(
        StatusFlagSchema,
        z
          .any()
          .meta({
            description:
              '<p> Automatically checks whether there are no outstanding operations on domains that need customer attention. </p> <p> Valid values are:</p> <ul> <li> <p> <code>PENDING_ACCEPTANCE</code>: The operation is waiting for acceptance from the account that is receiving the domain.</p> </li> <li> <p> <code>PENDING_CUSTOMER_ACTION</code>: The operation is waiting for customer action, for example, returning an email.</p> </li> <li> <p> <code>PENDING_AUTHORIZATION</code>: The operation is waiting for the form of authorization. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ResendOperationAuthorization.html">ResendOperationAuthorization</a>.</p> </li> <li> <p> <code>PENDING_PAYMENT_VERIFICATION</code>: The operation is waiting for the payment method to validate.</p> </li> <li> <p> <code>PENDING_SUPPORT_CASE</code>: The operation includes a support case and is waiting for its resolution.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    LastUpdatedDate: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              ' The date when the last change was made in Unix time format and Coordinated Universal Time (UTC). ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'OperationSummary includes the following elements.' })

export type OperationSummary = z.infer<typeof OperationSummarySchema>

export const OperationSummaryListSchema = z.array(OperationSummarySchema)

export type OperationSummaryList = z.infer<typeof OperationSummaryListSchema>

export const ListOperationsResponseSchema = z
  .object({
    Operations: z
      .intersection(
        OperationSummaryListSchema,
        z.any().meta({ description: 'Lists summaries of the operations.' }),
      )
      .exactOptional(),
    NextPageMarker: z
      .intersection(
        PageMarkerSchema,
        z
          .any()
          .meta({
            description:
              'If there are more operations than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The ListOperations response includes the following elements.' })

export type ListOperationsResponse = z.infer<typeof ListOperationsResponseSchema>

export const OperationStatusListSchema = z.array(OperationStatusSchema).max(5)

export type OperationStatusList = z.infer<typeof OperationStatusListSchema>

export const OperationTypeListSchema = z.array(OperationTypeSchema).max(18)

export type OperationTypeList = z.infer<typeof OperationTypeListSchema>

export const ListOperationsSortAttributeNameSchema = z.literal('SubmittedDate')

export type ListOperationsSortAttributeName = z.infer<typeof ListOperationsSortAttributeNameSchema>

export const ListOperationsRequestSchema = z
  .object({
    SubmittedSince: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'An optional parameter that lets you get information about all the operations that you submitted after a specified date and time. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        PageMarkerSchema,
        z
          .any()
          .meta({
            description:
              'For an initial request for a list of operations, omit this element. If the number of operations that are not yet complete is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional operations. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element.',
          }),
      )
      .exactOptional(),
    MaxItems: z
      .intersection(
        PageMaxItemsSchema,
        z
          .any()
          .meta({ description: '<p>Number of domains to be returned.</p> <p>Default: 20</p>' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        OperationStatusListSchema,
        z.any().meta({ description: ' The status of the operations. ' }),
      )
      .exactOptional(),
    Type: z
      .intersection(
        OperationTypeListSchema,
        z.any().meta({ description: ' An arrays of the domains operation types. ' }),
      )
      .exactOptional(),
    SortBy: z
      .intersection(
        ListOperationsSortAttributeNameSchema,
        z.any().meta({ description: ' The sort type for returned values. ' }),
      )
      .exactOptional(),
    SortOrder: z
      .intersection(
        SortOrderSchema,
        z
          .any()
          .meta({
            description: ' The sort order ofr returned values, either ascending or descending. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The ListOperations request includes the following elements.' })

export type ListOperationsRequest = z.infer<typeof ListOperationsRequestSchema>

export const DomainPriceNameSchema = z.string().min(1).max(255)

export type DomainPriceName = z.infer<typeof DomainPriceNameSchema>

export const PriceSchema = z.number()

export type Price = z.infer<typeof PriceSchema>

export const CurrencySchema = z.string().length(3)

export type Currency = z.infer<typeof CurrencySchema>

export const PriceWithCurrencySchema = z
  .object({
    Price: z.intersection(
      PriceSchema,
      z.any().meta({ description: 'The price of a domain, in a specific currency.' }),
    ),
    Currency: z.intersection(
      CurrencySchema,
      z.any().meta({ description: 'The currency specifier.' }),
    ),
  })
  .meta({ description: 'Currency-specific price information.' })

export type PriceWithCurrency = z.infer<typeof PriceWithCurrencySchema>

export const DomainPriceSchema = z
  .object({
    Name: z
      .intersection(
        DomainPriceNameSchema,
        z.any().meta({ description: 'The name of the TLD for which the prices apply.' }),
      )
      .exactOptional(),
    RegistrationPrice: z
      .intersection(
        PriceWithCurrencySchema,
        z.any().meta({ description: 'The price for domain registration with Route 53.' }),
      )
      .exactOptional(),
    TransferPrice: z
      .intersection(
        PriceWithCurrencySchema,
        z
          .any()
          .meta({ description: 'The price for transferring the domain registration to Route 53.' }),
      )
      .exactOptional(),
    RenewalPrice: z
      .intersection(
        PriceWithCurrencySchema,
        z.any().meta({ description: 'The price for renewing domain registration with Route 53.' }),
      )
      .exactOptional(),
    ChangeOwnershipPrice: z
      .intersection(
        PriceWithCurrencySchema,
        z.any().meta({ description: 'The price for changing domain ownership.' }),
      )
      .exactOptional(),
    RestorationPrice: z
      .intersection(
        PriceWithCurrencySchema,
        z.any().meta({ description: 'The price for restoring the domain with Route 53.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information about the domain price associated with a TLD.' })

export type DomainPrice = z.infer<typeof DomainPriceSchema>

export const DomainPriceListSchema = z.array(DomainPriceSchema)

export type DomainPriceList = z.infer<typeof DomainPriceListSchema>

export const ListPricesResponseSchema = z.object({
  Prices: z
    .intersection(
      DomainPriceListSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that includes all the pricing information. If you specify a TLD, this array contains only the pricing for that TLD.',
        }),
    )
    .exactOptional(),
  NextPageMarker: z
    .intersection(
      PageMarkerSchema,
      z
        .any()
        .meta({
          description:
            "<p>If there are more prices than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>. </p> <p>Used only for all TLDs. If you specify a TLD, don't specify a <code>NextPageMarker</code>.</p>",
        }),
    )
    .exactOptional(),
})

export type ListPricesResponse = z.infer<typeof ListPricesResponseSchema>

export const TldNameSchema = z.string().min(2).max(255)

export type TldName = z.infer<typeof TldNameSchema>

export const ListPricesRequestSchema = z.object({
  Tld: z
    .intersection(
      TldNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The TLD for which you want to receive the pricing information. For example. <code>.net</code>.</p> <p>If a <code>Tld</code> value is not provided, a list of prices for all TLDs supported by Route 53 is returned.</p>',
        }),
    )
    .exactOptional(),
  Marker: z
    .intersection(
      PageMarkerSchema,
      z
        .any()
        .meta({
          description:
            "<p>For an initial request for a list of prices, omit this element. If the number of prices that are not yet complete is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional prices. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element. </p> <p>Used only for all TLDs. If you specify a TLD, don't specify a <code>Marker</code>.</p>",
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      PageMaxItemsSchema,
      z
        .any()
        .meta({
          description:
            "<p>Number of <code>Prices</code> to be returned.</p> <p>Used only for all TLDs. If you specify a TLD, don't specify a <code>MaxItems</code>.</p>",
        }),
    )
    .exactOptional(),
})

export type ListPricesRequest = z.infer<typeof ListPricesRequestSchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z
      .intersection(
        TagKeySchema,
        z
          .any()
          .meta({
            description:
              '<p>The key (name) of a tag.</p> <p>Valid values: A-Z, a-z, 0-9, space, ".:/=+\\-@"</p> <p>Constraints: Each key can be 1-128 characters long.</p>',
          }),
      )
      .exactOptional(),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>The value of a tag.</p> <p>Valid values: A-Z, a-z, 0-9, space, ".:/=+\\-@"</p> <p>Constraints: Each value can be 0-256 characters long.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Each tag includes the following elements.' })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(TagSchema)

export type TagList = z.infer<typeof TagListSchema>

export const ListTagsForDomainResponseSchema = z
  .object({
    TagList: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description: 'A list of the tags that are associated with the specified domain.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The ListTagsForDomain response includes the following elements.' })

export type ListTagsForDomainResponse = z.infer<typeof ListTagsForDomainResponseSchema>

export const ListTagsForDomainRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The domain for which you want to get a list of tags.' }),
    ),
  })
  .meta({ description: 'The ListTagsForDomainRequest includes the following elements.' })

export type ListTagsForDomainRequest = z.infer<typeof ListTagsForDomainRequestSchema>

export const LabelSchema = z.string().min(1).max(255)

export type Label = z.infer<typeof LabelSchema>

export const PushDomainRequestSchema = z.object({
  DomainName: z.intersection(
    DomainNameSchema,
    z.any().meta({ description: ' Name of the domain. ' }),
  ),
  Target: z.intersection(
    LabelSchema,
    z.any().meta({ description: ' New IPS tag for the domain. ' }),
  ),
})

export type PushDomainRequest = z.infer<typeof PushDomainRequestSchema>

export const RegisterDomainResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The RegisterDomain response includes the following element.' })

export type RegisterDomainResponse = z.infer<typeof RegisterDomainResponseSchema>

export const DurationInYearsSchema = z.int().min(1).max(10)

export type DurationInYears = z.infer<typeof DurationInYearsSchema>

export const RegisterDomainRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The domain name that you want to register. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul> <p>Internationalized domain names are not supported for some top-level domains. To determine whether the TLD that you want to use supports internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a>. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html#domain-name-format-idns">Formatting Internationalized Domain Names</a>. </p>',
        }),
    ),
    IdnLangCode: z
      .intersection(LangCodeSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
    DurationInYears: z.intersection(
      DurationInYearsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of years that you want to register the domain for. Domains are registered for a minimum of one year. The maximum period depends on the top-level domain. For the range of valid values for your domain, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Default: 1</p>',
        }),
    ),
    AutoRenew: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the domain will be automatically renewed (<code>true</code>) or not (<code>false</code>). Auto renewal only takes effect after the account is charged.</p> <p>Default: <code>true</code> </p>',
          }),
      )
      .exactOptional(),
    AdminContact: z.intersection(
      ContactDetailSchema,
      z
        .any()
        .meta({
          description:
            'Provides detailed contact information. For information about the values that you specify for each element, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ContactDetail.html">ContactDetail</a>.',
        }),
    ),
    RegistrantContact: z.intersection(
      ContactDetailSchema,
      z
        .any()
        .meta({
          description:
            'Provides detailed contact information. For information about the values that you specify for each element, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ContactDetail.html">ContactDetail</a>.',
        }),
    ),
    TechContact: z.intersection(
      ContactDetailSchema,
      z
        .any()
        .meta({
          description:
            'Provides detailed contact information. For information about the values that you specify for each element, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_ContactDetail.html">ContactDetail</a>.',
        }),
    ),
    PrivacyProtectAdminContact: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the admin contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
          }),
      )
      .exactOptional(),
    PrivacyProtectRegistrantContact: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (the domain owner).</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
          }),
      )
      .exactOptional(),
    PrivacyProtectTechContact: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the technical contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The RegisterDomain request includes the following elements.' })

export type RegisterDomainRequest = z.infer<typeof RegisterDomainRequestSchema>

export const RejectDomainTransferFromAnotherAwsAccountResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              "The identifier that <code>TransferDomainToAnotherAwsAccount</code> returned to track the progress of the request. Because the transfer request was rejected, the value is no longer valid, and you can't use <code>GetOperationDetail</code> to query the operation status.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The RejectDomainTransferFromAnotherAwsAccount response includes the following element.',
  })

export type RejectDomainTransferFromAnotherAwsAccountResponse = z.infer<
  typeof RejectDomainTransferFromAnotherAwsAccountResponseSchema
>

export const RejectDomainTransferFromAnotherAwsAccountRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the domain that was specified when another Amazon Web Services account submitted a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_TransferDomainToAnotherAwsAccount.html">TransferDomainToAnotherAwsAccount</a> request. ',
        }),
    ),
  })
  .meta({
    description:
      'The RejectDomainTransferFromAnotherAwsAccount request includes the following element.',
  })

export type RejectDomainTransferFromAnotherAwsAccountRequest = z.infer<
  typeof RejectDomainTransferFromAnotherAwsAccountRequestSchema
>

export const RenewDomainResponseSchema = z.object({
  OperationId: z
    .intersection(
      OperationIdSchema,
      z
        .any()
        .meta({
          description:
            'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
        }),
    )
    .exactOptional(),
})

export type RenewDomainResponse = z.infer<typeof RenewDomainResponseSchema>

export const CurrentExpiryYearSchema = z.int()

export type CurrentExpiryYear = z.infer<typeof CurrentExpiryYearSchema>

export const RenewDomainRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The name of the domain that you want to renew.' }),
    ),
    DurationInYears: z
      .intersection(
        DurationInYearsSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of years that you want to renew the domain for. The maximum number of years depends on the top-level domain. For the range of valid values for your domain, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Default: 1</p>',
          }),
      )
      .exactOptional(),
    CurrentExpiryYear: z.intersection(
      CurrentExpiryYearSchema,
      z
        .any()
        .meta({
          description:
            'The year when the registration for the domain is set to expire. This value must match the current expiration date for the domain.',
        }),
    ),
  })
  .meta({
    description:
      'A <code>RenewDomain</code> request includes the number of years that you want to renew for and the current expiration year.',
  })

export type RenewDomainRequest = z.infer<typeof RenewDomainRequestSchema>

export const ResendContactReachabilityEmailResponseSchema = z.object({
  domainName: z
    .intersection(
      DomainNameSchema,
      z
        .any()
        .meta({ description: 'The domain name for which you requested a confirmation email.' }),
    )
    .exactOptional(),
  emailAddress: z
    .intersection(
      EmailSchema,
      z
        .any()
        .meta({
          description:
            'The email address for the registrant contact at the time that we sent the verification email.',
        }),
    )
    .exactOptional(),
  isAlreadyVerified: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            " <code>True</code> if the email address for the registrant contact has already been verified, and <code>false</code> otherwise. If the email address has already been verified, we don't send another confirmation email.",
        }),
    )
    .exactOptional(),
})

export type ResendContactReachabilityEmailResponse = z.infer<
  typeof ResendContactReachabilityEmailResponseSchema
>

export const ResendContactReachabilityEmailRequestSchema = z.object({
  domainName: z
    .intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the domain for which you want Route 53 to resend a confirmation email to the registrant contact.',
        }),
    )
    .exactOptional(),
})

export type ResendContactReachabilityEmailRequest = z.infer<
  typeof ResendContactReachabilityEmailRequestSchema
>

export const ResendOperationAuthorizationRequestSchema = z.object({
  OperationId: z.intersection(OperationIdSchema, z.any().meta({ description: ' Operation ID. ' })),
})

export type ResendOperationAuthorizationRequest = z.infer<
  typeof ResendOperationAuthorizationRequestSchema
>

export const RetrieveDomainAuthCodeResponseSchema = z
  .object({
    AuthCode: z
      .intersection(
        DomainAuthCodeSchema,
        z.any().meta({ description: 'The authorization code for the domain.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The RetrieveDomainAuthCode response includes the following element.' })

export type RetrieveDomainAuthCodeResponse = z.infer<typeof RetrieveDomainAuthCodeResponseSchema>

export const RetrieveDomainAuthCodeRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the domain that you want to get an authorization code for.',
        }),
    ),
  })
  .meta({
    description:
      'A request for the authorization code for the specified domain. To transfer a domain to another registrar, you provide this value to the new registrar.',
  })

export type RetrieveDomainAuthCodeRequest = z.infer<typeof RetrieveDomainAuthCodeRequestSchema>

export const TransferDomainResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The TransferDomain response includes the following element.' })

export type TransferDomainResponse = z.infer<typeof TransferDomainResponseSchema>

export const TransferDomainRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the domain that you want to transfer to Route 53. The top-level domain (TLD), such as .com, must be a TLD that Route 53 supports. For a list of supported TLDs, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/registrar-tld-list.html">Domains that You Can Register with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>The domain name can contain only the following characters:</p> <ul> <li> <p>Letters a through z. Domain names are not case sensitive.</p> </li> <li> <p>Numbers 0 through 9.</p> </li> <li> <p>Hyphen (-). You can\'t specify a hyphen at the beginning or end of a label. </p> </li> <li> <p>Period (.) to separate the labels in the name, such as the <code>.</code> in <code>example.com</code>.</p> </li> </ul>',
        }),
    ),
    IdnLangCode: z
      .intersection(LangCodeSchema, z.any().meta({ description: 'Reserved for future use.' }))
      .exactOptional(),
    DurationInYears: z.intersection(
      DurationInYearsSchema,
      z
        .any()
        .meta({
          description:
            '<p>The number of years that you want to register the domain for. Domains are registered for a minimum of one year. The maximum period depends on the top-level domain.</p> <p>Default: 1</p>',
        }),
    ),
    Nameservers: z
      .intersection(
        NameserverListSchema,
        z.any().meta({ description: 'Contains details for the host and glue IP addresses.' }),
      )
      .exactOptional(),
    AuthCode: z
      .intersection(
        DomainAuthCodeSchema,
        z
          .any()
          .meta({
            description:
              'The authorization code for the domain. You get this value from the current registrar.',
          }),
      )
      .exactOptional(),
    AutoRenew: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the domain will be automatically renewed (true) or not (false). Auto renewal only takes effect after the account is charged.</p> <p>Default: true</p>',
          }),
      )
      .exactOptional(),
    AdminContact: z.intersection(
      ContactDetailSchema,
      z.any().meta({ description: 'Provides detailed contact information.' }),
    ),
    RegistrantContact: z.intersection(
      ContactDetailSchema,
      z.any().meta({ description: 'Provides detailed contact information.' }),
    ),
    TechContact: z.intersection(
      ContactDetailSchema,
      z.any().meta({ description: 'Provides detailed contact information.' }),
    ),
    PrivacyProtectAdminContact: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the admin contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
          }),
      )
      .exactOptional(),
    PrivacyProtectRegistrantContact: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (domain owner).</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
          }),
      )
      .exactOptional(),
    PrivacyProtectTechContact: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the technical contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note> <p>Default: <code>true</code> </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The TransferDomain request includes the following elements.' })

export type TransferDomainRequest = z.infer<typeof TransferDomainRequestSchema>

export const TransferDomainToAnotherAwsAccountResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          }),
      )
      .exactOptional(),
    Password: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'To finish transferring a domain to another Amazon Web Services account, the account that the domain is being transferred to must submit an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_AcceptDomainTransferFromAnotherAwsAccount.html">AcceptDomainTransferFromAnotherAwsAccount</a> request. The request must include the value of the <code>Password</code> element that was returned in the <code>TransferDomainToAnotherAwsAccount</code> response.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>TransferDomainToAnotherAwsAccount</code> response includes the following elements.',
  })

export type TransferDomainToAnotherAwsAccountResponse = z.infer<
  typeof TransferDomainToAnotherAwsAccountResponseSchema
>

export const AccountIdSchema = z
  .string()
  .regex(/^(\d{12})$/)
  .length(12)

export type AccountId = z.infer<typeof AccountIdSchema>

export const TransferDomainToAnotherAwsAccountRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description:
            'The name of the domain that you want to transfer from the current Amazon Web Services account to another account.',
        }),
    ),
    AccountId: z.intersection(
      AccountIdSchema,
      z
        .any()
        .meta({
          description:
            'The account ID of the Amazon Web Services account that you want to transfer the domain to, for example, <code>111122223333</code>.',
        }),
    ),
  })
  .meta({
    description: 'The TransferDomainToAnotherAwsAccount request includes the following elements.',
  })

export type TransferDomainToAnotherAwsAccountRequest = z.infer<
  typeof TransferDomainToAnotherAwsAccountRequestSchema
>

export const UpdateDomainContactResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The UpdateDomainContact response includes the following element.' })

export type UpdateDomainContactResponse = z.infer<typeof UpdateDomainContactResponseSchema>

export const ConsentSchema = z
  .object({
    MaxPrice: z.intersection(
      PriceSchema,
      z.any().meta({ description: ' Maximum amount the customer agreed to accept. ' }),
    ),
    Currency: z.intersection(
      CurrencySchema,
      z.any().meta({ description: ' Currency for the <code>MaxPrice</code>. ' }),
    ),
  })
  .meta({ description: " Customer's consent for the owner change request. " })

export type Consent = z.infer<typeof ConsentSchema>

export const UpdateDomainContactRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the domain that you want to update contact information for.',
        }),
    ),
    AdminContact: z
      .intersection(
        ContactDetailSchema,
        z.any().meta({ description: 'Provides detailed contact information.' }),
      )
      .exactOptional(),
    RegistrantContact: z
      .intersection(
        ContactDetailSchema,
        z.any().meta({ description: 'Provides detailed contact information.' }),
      )
      .exactOptional(),
    TechContact: z
      .intersection(
        ContactDetailSchema,
        z.any().meta({ description: 'Provides detailed contact information.' }),
      )
      .exactOptional(),
    Consent: z
      .intersection(
        ConsentSchema,
        z.any().meta({ description: " Customer's consent for the owner change request. " }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The UpdateDomainContact request includes the following elements.' })

export type UpdateDomainContactRequest = z.infer<typeof UpdateDomainContactRequestSchema>

export const UpdateDomainContactPrivacyResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier for tracking the progress of the request. To use this ID to query the operation status, use GetOperationDetail.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The UpdateDomainContactPrivacy response includes the following element.' })

export type UpdateDomainContactPrivacyResponse = z.infer<
  typeof UpdateDomainContactPrivacyResponseSchema
>

export const UpdateDomainContactPrivacyRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the domain that you want to update the privacy setting for.',
        }),
    ),
    AdminPrivacy: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the admin contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note>',
          }),
      )
      .exactOptional(),
    RegistrantPrivacy: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the registrant contact (domain owner).</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note>',
          }),
      )
      .exactOptional(),
    TechPrivacy: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Whether you want to conceal contact information from WHOIS queries. If you specify <code>true</code>, WHOIS ("who is") queries return contact information either for Amazon Registrar (for .com, .net, and .org domains) or for our registrar associate, Gandi (for all other TLDs). If you specify <code>false</code>, WHOIS queries return the information that you entered for the technical contact.</p> <note> <p>You must specify the same privacy setting for the administrative, registrant, and technical contacts.</p> </note>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The UpdateDomainContactPrivacy request includes the following elements.' })

export type UpdateDomainContactPrivacyRequest = z.infer<
  typeof UpdateDomainContactPrivacyRequestSchema
>

export const UpdateDomainNameserversResponseSchema = z
  .object({
    OperationId: z
      .intersection(
        OperationIdSchema,
        z
          .any()
          .meta({
            description:
              'Identifier for tracking the progress of the request. To query the operation status, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_domains_GetOperationDetail.html">GetOperationDetail</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The UpdateDomainNameservers response includes the following element.' })

export type UpdateDomainNameserversResponse = z.infer<typeof UpdateDomainNameserversResponseSchema>

export const FIAuthKeySchema = z.string().min(0).max(255)

export type FIAuthKey = z.infer<typeof FIAuthKeySchema>

export const UpdateDomainNameserversRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z
        .any()
        .meta({ description: 'The name of the domain that you want to change name servers for.' }),
    ),
    FIAuthKey: z
      .intersection(
        FIAuthKeySchema,
        z.any().meta({ description: 'The authorization key for .fi domains', deprecated: true }),
      )
      .exactOptional(),
    Nameservers: z.intersection(
      NameserverListSchema,
      z.any().meta({ description: 'A list of new name servers for the domain.' }),
    ),
  })
  .meta({
    description:
      '<p>Replaces the current set of name servers for the domain with the specified set of name servers. If you use Amazon Route 53 as your DNS service, specify the four name servers in the delegation set for the hosted zone for the domain.</p> <p>If successful, this operation returns an operation ID that you can use to track the progress and completion of the action. If the request is not completed successfully, the domain registrant will be notified by email. </p>',
  })

export type UpdateDomainNameserversRequest = z.infer<typeof UpdateDomainNameserversRequestSchema>

export const UpdateTagsForDomainResponseSchema = z.object({})

export type UpdateTagsForDomainResponse = z.infer<typeof UpdateTagsForDomainResponseSchema>

export const UpdateTagsForDomainRequestSchema = z
  .object({
    DomainName: z.intersection(
      DomainNameSchema,
      z.any().meta({ description: 'The domain for which you want to add or update tags.' }),
    ),
    TagsToUpdate: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              'A list of the tag keys and values that you want to add or update. If you specify a key that already exists, the corresponding value will be replaced.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The UpdateTagsForDomainRequest includes the following elements.' })

export type UpdateTagsForDomainRequest = z.infer<typeof UpdateTagsForDomainRequestSchema>

export const InvoiceIdSchema = z.string()

export type InvoiceId = z.infer<typeof InvoiceIdSchema>

export const BillingRecordSchema = z
  .object({
    DomainName: z
      .intersection(
        DomainNameSchema,
        z
          .any()
          .meta({
            description:
              'The name of the domain that the billing record applies to. If the domain name contains characters other than a-z, 0-9, and - (hyphen), such as an internationalized domain name, then this value is in Punycode. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html">DNS Domain Name Format</a> in the <i>Amazon Route 53 Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    Operation: z
      .intersection(
        OperationTypeSchema,
        z.any().meta({ description: 'The operation that you were charged for.' }),
      )
      .exactOptional(),
    InvoiceId: z
      .intersection(
        InvoiceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID of the invoice that is associated with the billing record.',
          }),
      )
      .exactOptional(),
    BillDate: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date that the operation was billed, in Unix format.' }),
      )
      .exactOptional(),
    Price: z
      .intersection(
        PriceSchema,
        z
          .any()
          .meta({
            description:
              '<p>The price that you were charged for the operation, in US dollars.</p> <p>Example value: 12.0</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Information for one billing record.' })

export type BillingRecord = z.infer<typeof BillingRecordSchema>

export const BillingRecordsSchema = z.array(BillingRecordSchema)

export type BillingRecords = z.infer<typeof BillingRecordsSchema>

export const ViewBillingResponseSchema = z
  .object({
    NextPageMarker: z
      .intersection(
        PageMarkerSchema,
        z
          .any()
          .meta({
            description:
              'If there are more billing records than you specified for <code>MaxItems</code> in the request, submit another request and include the value of <code>NextPageMarker</code> in the value of <code>Marker</code>.',
          }),
      )
      .exactOptional(),
    BillingRecords: z
      .intersection(
        BillingRecordsSchema,
        z.any().meta({ description: 'A summary of billing records.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The ViewBilling response includes the following elements.' })

export type ViewBillingResponse = z.infer<typeof ViewBillingResponseSchema>

export const ViewBillingRequestSchema = z
  .object({
    Start: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The beginning date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
          }),
      )
      .exactOptional(),
    End: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'The end date and time for the time period for which you want a list of billing records. Specify the date and time in Unix time format and Coordinated Universal time (UTC).',
          }),
      )
      .exactOptional(),
    Marker: z
      .intersection(
        PageMarkerSchema,
        z
          .any()
          .meta({
            description:
              '<p>For an initial request for a list of billing records, omit this element. If the number of billing records that are associated with the current Amazon Web Services account during the specified period is greater than the value that you specified for <code>MaxItems</code>, you can use <code>Marker</code> to return additional billing records. Get the value of <code>NextPageMarker</code> from the previous response, and submit another request that includes the value of <code>NextPageMarker</code> in the <code>Marker</code> element. </p> <p>Constraints: The marker must match the value of <code>NextPageMarker</code> that was returned in the previous response.</p>',
          }),
      )
      .exactOptional(),
    MaxItems: z
      .intersection(
        PageMaxItemsSchema,
        z
          .any()
          .meta({
            description: '<p>The number of billing records to be returned.</p> <p>Default: 20</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The ViewBilling request includes the following elements.' })

export type ViewBillingRequest = z.infer<typeof ViewBillingRequestSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postXAmzTargetRoute53DomainsV20140515AcceptDomainTransferFromAnotherAwsAccountHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'Route53Domains_v20140515.AcceptDomainTransferFromAnotherAwsAccount',
      ),
    }),
    json: AcceptDomainTransferFromAnotherAwsAccountRequestSchema,
    response: AcceptDomainTransferFromAnotherAwsAccountResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515AssociateDelegationSignerToDomainHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.AssociateDelegationSignerToDomain'),
    }),
    json: AssociateDelegationSignerToDomainRequestSchema,
    response: AssociateDelegationSignerToDomainResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515CancelDomainTransferToAnotherAwsAccountHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.CancelDomainTransferToAnotherAwsAccount'),
    }),
    json: CancelDomainTransferToAnotherAwsAccountRequestSchema,
    response: CancelDomainTransferToAnotherAwsAccountResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515CheckDomainAvailabilityHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.CheckDomainAvailability'),
  }),
  json: CheckDomainAvailabilityRequestSchema,
  response: CheckDomainAvailabilityResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515CheckDomainTransferabilityHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.CheckDomainTransferability'),
    }),
    json: CheckDomainTransferabilityRequestSchema,
    response: CheckDomainTransferabilityResponseSchema,
  },
)

export const postXAmzTargetRoute53DomainsV20140515DeleteDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.DeleteDomain'),
  }),
  json: DeleteDomainRequestSchema,
  response: DeleteDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515DeleteTagsForDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.DeleteTagsForDomain'),
  }),
  json: DeleteTagsForDomainRequestSchema,
  response: DeleteTagsForDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515DisableDomainAutoRenewHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.DisableDomainAutoRenew'),
  }),
  json: DisableDomainAutoRenewRequestSchema,
  response: DisableDomainAutoRenewResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515DisableDomainTransferLockHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.DisableDomainTransferLock'),
  }),
  json: DisableDomainTransferLockRequestSchema,
  response: DisableDomainTransferLockResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515DisassociateDelegationSignerFromDomainHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.DisassociateDelegationSignerFromDomain'),
    }),
    json: DisassociateDelegationSignerFromDomainRequestSchema,
    response: DisassociateDelegationSignerFromDomainResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515EnableDomainAutoRenewHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.EnableDomainAutoRenew'),
  }),
  json: EnableDomainAutoRenewRequestSchema,
  response: EnableDomainAutoRenewResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515EnableDomainTransferLockHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.EnableDomainTransferLock'),
  }),
  json: EnableDomainTransferLockRequestSchema,
  response: EnableDomainTransferLockResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515GetContactReachabilityStatusHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.GetContactReachabilityStatus'),
    }),
    json: GetContactReachabilityStatusRequestSchema,
    response: GetContactReachabilityStatusResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515GetDomainDetailHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.GetDomainDetail'),
  }),
  json: GetDomainDetailRequestSchema,
  response: GetDomainDetailResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515GetDomainSuggestionsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.GetDomainSuggestions'),
  }),
  json: GetDomainSuggestionsRequestSchema,
  response: GetDomainSuggestionsResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515GetOperationDetailHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.GetOperationDetail'),
  }),
  json: GetOperationDetailRequestSchema,
  response: GetOperationDetailResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515ListDomainsHandler = defineHandler({
  query: z.object({ MaxItems: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.ListDomains'),
  }),
  json: ListDomainsRequestSchema,
  response: ListDomainsResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515ListOperationsHandler = defineHandler({
  query: z.object({ MaxItems: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.ListOperations'),
  }),
  json: ListOperationsRequestSchema,
  response: ListOperationsResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515ListPricesHandler = defineHandler({
  query: z.object({ MaxItems: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.ListPrices'),
  }),
  json: ListPricesRequestSchema,
  response: ListPricesResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515ListTagsForDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.ListTagsForDomain'),
  }),
  json: ListTagsForDomainRequestSchema,
  response: ListTagsForDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515PushDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.PushDomain'),
  }),
  json: PushDomainRequestSchema,
})

export const postXAmzTargetRoute53DomainsV20140515RegisterDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.RegisterDomain'),
  }),
  json: RegisterDomainRequestSchema,
  response: RegisterDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515RejectDomainTransferFromAnotherAwsAccountHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'Route53Domains_v20140515.RejectDomainTransferFromAnotherAwsAccount',
      ),
    }),
    json: RejectDomainTransferFromAnotherAwsAccountRequestSchema,
    response: RejectDomainTransferFromAnotherAwsAccountResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515RenewDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.RenewDomain'),
  }),
  json: RenewDomainRequestSchema,
  response: RenewDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515ResendContactReachabilityEmailHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.ResendContactReachabilityEmail'),
    }),
    json: ResendContactReachabilityEmailRequestSchema,
    response: ResendContactReachabilityEmailResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515ResendOperationAuthorizationHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.ResendOperationAuthorization'),
    }),
    json: ResendOperationAuthorizationRequestSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515RetrieveDomainAuthCodeHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.RetrieveDomainAuthCode'),
  }),
  json: RetrieveDomainAuthCodeRequestSchema,
  response: RetrieveDomainAuthCodeResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515TransferDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.TransferDomain'),
  }),
  json: TransferDomainRequestSchema,
  response: TransferDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515TransferDomainToAnotherAwsAccountHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.TransferDomainToAnotherAwsAccount'),
    }),
    json: TransferDomainToAnotherAwsAccountRequestSchema,
    response: TransferDomainToAnotherAwsAccountResponseSchema,
  })

export const postXAmzTargetRoute53DomainsV20140515UpdateDomainContactHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.UpdateDomainContact'),
  }),
  json: UpdateDomainContactRequestSchema,
  response: UpdateDomainContactResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515UpdateDomainContactPrivacyHandler = defineHandler(
  {
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Domains_v20140515.UpdateDomainContactPrivacy'),
    }),
    json: UpdateDomainContactPrivacyRequestSchema,
    response: UpdateDomainContactPrivacyResponseSchema,
  },
)

export const postXAmzTargetRoute53DomainsV20140515UpdateDomainNameserversHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.UpdateDomainNameservers'),
  }),
  json: UpdateDomainNameserversRequestSchema,
  response: UpdateDomainNameserversResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515UpdateTagsForDomainHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.UpdateTagsForDomain'),
  }),
  json: UpdateTagsForDomainRequestSchema,
  response: UpdateTagsForDomainResponseSchema,
})

export const postXAmzTargetRoute53DomainsV20140515ViewBillingHandler = defineHandler({
  query: z.object({ MaxItems: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('Route53Domains_v20140515.ViewBilling'),
  }),
  json: ViewBillingRequestSchema,
  response: ViewBillingResponseSchema,
})
