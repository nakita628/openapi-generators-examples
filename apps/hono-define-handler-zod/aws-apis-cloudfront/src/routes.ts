import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const InvalidArgumentSchema = z.any()

export type InvalidArgument = z.infer<typeof InvalidArgumentSchema>

export const NoSuchDistributionSchema = z.any()

export type NoSuchDistribution = z.infer<typeof NoSuchDistributionSchema>

export const TooManyDistributionCNAMEsSchema = z.any()

export type TooManyDistributionCNAMEs = z.infer<typeof TooManyDistributionCNAMEsSchema>

export const IllegalUpdateSchema = z.any()

export type IllegalUpdate = z.infer<typeof IllegalUpdateSchema>

export const AccessDeniedSchema = z.any()

export type AccessDenied = z.infer<typeof AccessDeniedSchema>

export const StringSchema = z.string()

export type String = z.infer<typeof StringSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const IntegerSchema = z.int()

export type Integer = z.infer<typeof IntegerSchema>

export const BooleanSchema = z.boolean()

export type Boolean = z.infer<typeof BooleanSchema>

export const KeyPairIdListSchema = z.array(z.intersection(StringSchema, z.any()))

export type KeyPairIdList = z.infer<typeof KeyPairIdListSchema>

export const KeyPairIdsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of key pair identifiers in the list.' }),
    ),
    Items: z
      .intersection(
        KeyPairIdListSchema,
        z.any().meta({ description: 'A list of CloudFront key pair identifiers.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of CloudFront key pair identifiers.' })

export type KeyPairIds = z.infer<typeof KeyPairIdsSchema>

export const SignerSchema = z
  .object({
    AwsAccountNumber: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An Amazon Web Services account number that contains active CloudFront key pairs that CloudFront can use to verify the signatures of signed URLs and signed cookies. If the Amazon Web Services account that owns the key pairs is the same account that owns the CloudFront distribution, the value of this field is <code>self</code>.',
          }),
      )
      .exactOptional(),
    KeyPairIds: z
      .intersection(
        KeyPairIdsSchema,
        z.any().meta({ description: 'A list of CloudFront key pair identifiers.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of Amazon Web Services accounts and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  })

export type Signer = z.infer<typeof SignerSchema>

export const SignerListSchema = z.array(z.intersection(SignerSchema, z.any()))

export type SignerList = z.infer<typeof SignerListSchema>

export const ActiveTrustedSignersSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'This field is <code>true</code> if any of the Amazon Web Services accounts in the list are configured as trusted signers. If not, this field is <code>false</code>.',
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of Amazon Web Services accounts in the list.' }),
    ),
    Items: z
      .intersection(
        SignerListSchema,
        z
          .any()
          .meta({
            description:
              'A list of Amazon Web Services accounts and the identifiers of active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of Amazon Web Services accounts and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  })

export type ActiveTrustedSigners = z.infer<typeof ActiveTrustedSignersSchema>

export const KGKeyPairIdsSchema = z
  .object({
    KeyGroupId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({ description: 'The identifier of the key group that contains the public keys.' }),
      )
      .exactOptional(),
    KeyPairIds: KeyPairIdsSchema.exactOptional(),
  })
  .meta({
    description:
      'A list of identifiers for the public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  })

export type KGKeyPairIds = z.infer<typeof KGKeyPairIdsSchema>

export const KGKeyPairIdsListSchema = z.array(z.intersection(KGKeyPairIdsSchema, z.any()))

export type KGKeyPairIdsList = z.infer<typeof KGKeyPairIdsListSchema>

export const ActiveTrustedKeyGroupsSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'This field is <code>true</code> if any of the key groups have public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies. If not, this field is <code>false</code>.',
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of key groups in the list.' }),
    ),
    Items: z
      .intersection(
        KGKeyPairIdsListSchema,
        z
          .any()
          .meta({
            description:
              'A list of key groups, including the identifiers of the public keys in each key group that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of key groups, and the public keys in each key group, that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  })

export type ActiveTrustedKeyGroups = z.infer<typeof ActiveTrustedKeyGroupsSchema>

export const AliasListSchema = z.array(z.intersection(StringSchema, z.any()))

export type AliasList = z.infer<typeof AliasListSchema>

export const AliasesSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of CNAME aliases, if any, that you want to associate with this distribution.',
        }),
    ),
    Items: z
      .intersection(
        AliasListSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains the CNAME aliases, if any, that you want to associate with this distribution.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
  })

export type Aliases = z.infer<typeof AliasesSchema>

export const SensitiveStringTypeSchema = z.string()

export type SensitiveStringType = z.infer<typeof SensitiveStringTypeSchema>

export const OriginCustomHeaderSchema = z
  .object({
    HeaderName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of a header that you want CloudFront to send to your origin. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/forward-custom-headers.html">Adding Custom Headers to Origin Requests</a> in the <i> Amazon CloudFront Developer Guide</i>.',
        }),
    ),
    HeaderValue: z.intersection(
      SensitiveStringTypeSchema,
      z
        .any()
        .meta({
          description:
            'The value for the header that you specified in the <code>HeaderName</code> field.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains <code>HeaderName</code> and <code>HeaderValue</code> elements, if any, for this distribution.',
  })

export type OriginCustomHeader = z.infer<typeof OriginCustomHeaderSchema>

export const OriginCustomHeadersListSchema = z.array(
  z.intersection(OriginCustomHeaderSchema, z.any()),
)

export type OriginCustomHeadersList = z.infer<typeof OriginCustomHeadersListSchema>

export const CustomHeadersSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of custom headers, if any, for this distribution.' }),
    ),
    Items: z
      .intersection(
        OriginCustomHeadersListSchema,
        z
          .any()
          .meta({
            description:
              ' <b>Optional</b>: A list that contains one <code>OriginCustomHeader</code> element for each custom header that you want CloudFront to forward to the origin. If Quantity is <code>0</code>, omit <code>Items</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains the list of Custom Headers for each origin.' })

export type CustomHeaders = z.infer<typeof CustomHeadersSchema>

export const S3OriginConfigSchema = z
  .object({
    OriginAccessIdentity: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The CloudFront origin access identity to associate with the origin. Use an origin access identity to configure the origin so that viewers can <i>only</i> access objects in an Amazon S3 bucket through CloudFront. The format of the value is:</p> <p>origin-access-identity/cloudfront/<i>ID-of-origin-access-identity</i> </p> <p>where <code> <i>ID-of-origin-access-identity</i> </code> is the value that CloudFront returned in the <code>ID</code> element when you created the origin access identity.</p> <p>If you want viewers to be able to access objects using either the CloudFront URL or the Amazon S3 URL, specify an empty <code>OriginAccessIdentity</code> element.</p> <p>To delete the origin access identity from an existing distribution, update the distribution configuration and include an empty <code>OriginAccessIdentity</code> element.</p> <p>To replace the origin access identity, update the distribution configuration and specify the new origin access identity.</p> <p>For more information about the origin access identity, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the Amazon S3 origin. If the origin is a custom origin or an S3 bucket that is configured as a website endpoint, use the <code>CustomOriginConfig</code> element instead.',
  })

export type S3OriginConfig = z.infer<typeof S3OriginConfigSchema>

export const OriginProtocolPolicySchema = z.enum(['http-only', 'match-viewer', 'https-only'])

export type OriginProtocolPolicy = z.infer<typeof OriginProtocolPolicySchema>

export const SslProtocolSchema = z.enum(['SSLv3', 'TLSv1', 'TLSv1.1', 'TLSv1.2'])

export type SslProtocol = z.infer<typeof SslProtocolSchema>

export const SslProtocolsListSchema = z.array(z.intersection(SslProtocolSchema, z.any()))

export type SslProtocolsList = z.infer<typeof SslProtocolsListSchema>

export const OriginSslProtocolsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of SSL/TLS protocols that you want to allow CloudFront to use when establishing an HTTPS connection with this origin.',
        }),
    ),
    Items: z.intersection(
      SslProtocolsListSchema,
      z
        .any()
        .meta({
          description: 'A list that contains allowed SSL/TLS protocols for this distribution.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the SSL/TLS protocols that CloudFront can use when establishing an HTTPS connection with your origin.',
  })

export type OriginSslProtocols = z.infer<typeof OriginSslProtocolsSchema>

export const CustomOriginConfigSchema = z
  .object({
    HTTPPort: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The HTTP port that CloudFront uses to connect to the origin. Specify the HTTP port that the origin listens on.',
        }),
    ),
    HTTPSPort: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The HTTPS port that CloudFront uses to connect to the origin. Specify the HTTPS port that the origin listens on.',
        }),
    ),
    OriginProtocolPolicy: z.intersection(
      OriginProtocolPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies the protocol (HTTP or HTTPS) that CloudFront uses to connect to the origin. Valid values are:</p> <ul> <li> <p> <code>http-only</code> – CloudFront always uses HTTP to connect to the origin.</p> </li> <li> <p> <code>match-viewer</code> – CloudFront connects to the origin using the same protocol that the viewer used to connect to CloudFront.</p> </li> <li> <p> <code>https-only</code> – CloudFront always uses HTTPS to connect to the origin.</p> </li> </ul>',
        }),
    ),
    OriginSslProtocols: z
      .intersection(
        OriginSslProtocolsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies the minimum SSL/TLS protocol that CloudFront uses when connecting to your origin over HTTPS. Valid values include <code>SSLv3</code>, <code>TLSv1</code>, <code>TLSv1.1</code>, and <code>TLSv1.2</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginSSLProtocols">Minimum Origin SSL Protocol</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    OriginReadTimeout: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how long, in seconds, CloudFront waits for a response from the origin. This is also known as the <i>origin response timeout</i>. The minimum timeout is 1 second, the maximum is 60 seconds, and the default (if you don\'t specify otherwise) is 30 seconds.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginResponseTimeout">Origin Response Timeout</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    OriginKeepaliveTimeout: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>Specifies how long, in seconds, CloudFront persists its connection to the origin. The minimum timeout is 1 second, the maximum is 60 seconds, and the default (if you don\'t specify otherwise) is 5 seconds.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginKeepaliveTimeout">Origin Keep-alive Timeout</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A custom origin. A custom origin is any origin that is <i>not</i> an Amazon S3 bucket, with one exception. An Amazon S3 bucket that is <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/WebsiteHosting.html">configured with static website hosting</a> <i>is</i> a custom origin.',
  })

export type CustomOriginConfig = z.infer<typeof CustomOriginConfigSchema>

export const OriginShieldRegionSchema = z
  .string()
  .regex(/[a-z]{2}-[a-z]+-\d/)
  .min(1)
  .max(32)

export type OriginShieldRegion = z.infer<typeof OriginShieldRegionSchema>

export const OriginShieldSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>A flag that specifies whether Origin Shield is enabled.</p> <p>When it's enabled, CloudFront routes all requests through Origin Shield, which can help protect your origin. When it's disabled, CloudFront might send requests directly to your origin from multiple edge locations or regional edge caches.</p>",
        }),
    ),
    OriginShieldRegion: z
      .intersection(
        OriginShieldRegionSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Web Services Region for Origin Shield.</p> <p>Specify the Amazon Web Services Region that has the lowest latency to your origin. To specify a region, use the region code, not the region name. For example, specify the US East (Ohio) region as <code>us-east-2</code>.</p> <p>When you enable CloudFront Origin Shield, you must specify the Amazon Web Services Region for Origin Shield. For the list of Amazon Web Services Regions that you can specify, and for help choosing the best Region for your origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html#choose-origin-shield-region">Choosing the Amazon Web Services Region for Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>CloudFront Origin Shield.</p> <p>Using Origin Shield can help reduce the load on your origin. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html">Using Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  })

export type OriginShield = z.infer<typeof OriginShieldSchema>

export const OriginSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A unique identifier for the origin. This value must be unique within the distribution.</p> <p>Use this value to specify the <code>TargetOriginId</code> in a <code>CacheBehavior</code> or <code>DefaultCacheBehavior</code>.</p>',
        }),
    ),
    DomainName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The domain name for the origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesDomainName">Origin Domain Name</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
    ),
    OriginPath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An optional path that CloudFront appends to the origin domain name when CloudFront requests content from the origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginPath">Origin Path</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    CustomHeaders: z
      .intersection(
        CustomHeadersSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of HTTP header names and values that CloudFront adds to the requests that it sends to the origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html">Adding Custom Headers to Origin Requests</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    S3OriginConfig: z
      .intersection(
        S3OriginConfigSchema,
        z
          .any()
          .meta({
            description:
              'Use this type to specify an origin that is an Amazon S3 bucket that is not configured with static website hosting. To specify any other type of origin, including an Amazon S3 bucket that is configured with static website hosting, use the <code>CustomOriginConfig</code> type instead.',
          }),
      )
      .exactOptional(),
    CustomOriginConfig: z
      .intersection(
        CustomOriginConfigSchema,
        z
          .any()
          .meta({
            description:
              'Use this type to specify an origin that is not an Amazon S3 bucket, with one exception. If the Amazon S3 bucket is configured with static website hosting, use this type. If the Amazon S3 bucket is not configured with static website hosting, use the <code>S3OriginConfig</code> type instead.',
          }),
      )
      .exactOptional(),
    ConnectionAttempts: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of times that CloudFront attempts to connect to the origin. The minimum number is 1, the maximum is 3, and the default (if you don\'t specify otherwise) is 3.</p> <p>For a custom origin (including an Amazon S3 bucket that\'s configured with static website hosting), this value also specifies the number of times that CloudFront attempts to get a response from the origin, in the case of an <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginResponseTimeout">Origin Response Timeout</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-attempts">Origin Connection Attempts</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ConnectionTimeout: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of seconds that CloudFront waits when trying to establish a connection to the origin. The minimum timeout is 1 second, the maximum is 10 seconds, and the default (if you don\'t specify otherwise) is 10 seconds.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-timeout">Origin Connection Timeout</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    OriginShield: z
      .intersection(
        OriginShieldSchema,
        z
          .any()
          .meta({
            description:
              '<p>CloudFront Origin Shield. Using Origin Shield can help reduce the load on your origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html">Using Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    OriginAccessControlId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier of an origin access control for this origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html">Restricting access to an Amazon S3 origin</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>An origin.</p> <p>An origin is the location where content is stored, and from which CloudFront gets content to serve to viewers. To specify an origin:</p> <ul> <li> <p>Use <code>S3OriginConfig</code> to specify an Amazon S3 bucket that is not configured with static website hosting.</p> </li> <li> <p>Use <code>CustomOriginConfig</code> to specify all other kinds of origins, including:</p> <ul> <li> <p>An Amazon S3 bucket that is configured with static website hosting</p> </li> <li> <p>An Elastic Load Balancing load balancer</p> </li> <li> <p>An AWS Elemental MediaPackage endpoint</p> </li> <li> <p>An AWS Elemental MediaStore container</p> </li> <li> <p>Any other HTTP server, running on an Amazon EC2 instance or any other kind of host</p> </li> </ul> </li> </ul> <p>For the current maximum number of origins that you can specify per distribution, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html#limits-web-distributions">General Quotas on Web Distributions</a> in the <i>Amazon CloudFront Developer Guide</i> (quotas were formerly referred to as limits).</p>',
  })

export type Origin = z.infer<typeof OriginSchema>

export const OriginListSchema = z.array(z.intersection(OriginSchema, z.any())).min(1)

export type OriginList = z.infer<typeof OriginListSchema>

export const OriginsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of origins for this distribution.' }),
    ),
    Items: z.intersection(OriginListSchema, z.any().meta({ description: 'A list of origins.' })),
  })
  .meta({ description: 'Contains information about the origins for this distribution.' })

export type Origins = z.infer<typeof OriginsSchema>

export const StatusCodeListSchema = z
  .array(z.intersection(IntegerSchema, z.any()))
  .min(1)
  .meta({ description: 'List of status codes for origin failover.' })

export type StatusCodeList = z.infer<typeof StatusCodeListSchema>

export const StatusCodesSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of status codes.' }),
    ),
    Items: z.intersection(
      StatusCodeListSchema,
      z.any().meta({ description: 'The items (status codes) for an origin group.' }),
    ),
  })
  .meta({
    description:
      'A complex data type for the status codes that you specify that, when returned by a primary origin, trigger CloudFront to failover to a second origin.',
  })

export type StatusCodes = z.infer<typeof StatusCodesSchema>

export const OriginGroupFailoverCriteriaSchema = z
  .object({
    StatusCodes: z.intersection(
      StatusCodesSchema,
      z
        .any()
        .meta({
          description:
            'The status codes that, when returned from the primary origin, will trigger CloudFront to failover to the second origin.',
        }),
    ),
  })
  .meta({
    description:
      'A complex data type that includes information about the failover criteria for an origin group, including the status codes for which CloudFront will failover from the primary origin to the second origin.',
  })

export type OriginGroupFailoverCriteria = z.infer<typeof OriginGroupFailoverCriteriaSchema>

export const OriginGroupMemberSchema = z
  .object({
    OriginId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The ID for an origin in an origin group.' }),
    ),
  })
  .meta({ description: 'An origin in an origin group.' })

export type OriginGroupMember = z.infer<typeof OriginGroupMemberSchema>

export const OriginGroupMemberListSchema = z
  .array(z.intersection(OriginGroupMemberSchema, z.any()))
  .length(2)
  .meta({ description: 'List of origins in an origin group.' })

export type OriginGroupMemberList = z.infer<typeof OriginGroupMemberListSchema>

export const OriginGroupMembersSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of origins in an origin group.' }),
    ),
    Items: z.intersection(
      OriginGroupMemberListSchema,
      z.any().meta({ description: 'Items (origins) in an origin group.' }),
    ),
  })
  .meta({ description: 'A complex data type for the origins included in an origin group.' })

export type OriginGroupMembers = z.infer<typeof OriginGroupMembersSchema>

export const OriginGroupSchema = z
  .object({
    Id: z.intersection(StringSchema, z.any().meta({ description: "The origin group's ID." })),
    FailoverCriteria: z.intersection(
      OriginGroupFailoverCriteriaSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about the failover criteria for an origin group.',
        }),
    ),
    Members: z.intersection(
      OriginGroupMembersSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about the origins in an origin group.',
        }),
    ),
  })
  .meta({
    description:
      "An origin group includes two origins (a primary origin and a second origin to failover to) and a failover criteria that you specify. You create an origin group to support origin failover in CloudFront. When you create or update a distribution, you can specifiy the origin group instead of a single origin, and CloudFront will failover from the primary origin to the second origin under the failover conditions that you've chosen.",
  })

export type OriginGroup = z.infer<typeof OriginGroupSchema>

export const OriginGroupListSchema = z
  .array(z.intersection(OriginGroupSchema, z.any()))
  .meta({ description: 'List of origin groups for a distribution.' })

export type OriginGroupList = z.infer<typeof OriginGroupListSchema>

export const OriginGroupsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of origin groups.' }),
    ),
    Items: z
      .intersection(
        OriginGroupListSchema,
        z.any().meta({ description: 'The items (origin groups) in a distribution.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex data type for the origin groups specified for a distribution.' })

export type OriginGroups = z.infer<typeof OriginGroupsSchema>

export const AwsAccountNumberListSchema = z.array(z.intersection(StringSchema, z.any()))

export type AwsAccountNumberList = z.infer<typeof AwsAccountNumberListSchema>

export const TrustedSignersSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'This field is <code>true</code> if any of the Amazon Web Services accounts in the list are configured as trusted signers. If not, this field is <code>false</code>.',
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of Amazon Web Services accounts in the list.' }),
    ),
    Items: z
      .intersection(
        AwsAccountNumberListSchema,
        z.any().meta({ description: 'A list of Amazon Web Services account identifiers.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of Amazon Web Services accounts whose public keys CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  })

export type TrustedSigners = z.infer<typeof TrustedSignersSchema>

export const TrustedKeyGroupIdListSchema = z.array(z.intersection(StringSchema, z.any()))

export type TrustedKeyGroupIdList = z.infer<typeof TrustedKeyGroupIdListSchema>

export const TrustedKeyGroupsSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'This field is <code>true</code> if any of the key groups in the list have public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies. If not, this field is <code>false</code>.',
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of key groups in the list.' }),
    ),
    Items: z
      .intersection(
        TrustedKeyGroupIdListSchema,
        z.any().meta({ description: 'A list of key groups identifiers.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of key groups whose public keys CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  })

export type TrustedKeyGroups = z.infer<typeof TrustedKeyGroupsSchema>

export const ViewerProtocolPolicySchema = z.enum(['allow-all', 'https-only', 'redirect-to-https'])

export type ViewerProtocolPolicy = z.infer<typeof ViewerProtocolPolicySchema>

export const MethodSchema = z.enum(['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'OPTIONS', 'DELETE'])

export type Method = z.infer<typeof MethodSchema>

export const MethodsListSchema = z.array(z.intersection(MethodSchema, z.any()))

export type MethodsList = z.infer<typeof MethodsListSchema>

export const CachedMethodsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of HTTP methods for which you want CloudFront to cache responses. Valid values are <code>2</code> (for caching responses to <code>GET</code> and <code>HEAD</code> requests) and <code>3</code> (for caching responses to <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests).',
        }),
    ),
    Items: z.intersection(
      MethodsListSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains the HTTP methods that you want CloudFront to cache responses to.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A complex type that controls whether CloudFront caches the response to requests using the specified HTTP methods. There are two choices:</p> <ul> <li> <p>CloudFront caches responses to <code>GET</code> and <code>HEAD</code> requests.</p> </li> <li> <p>CloudFront caches responses to <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests.</p> </li> </ul> <p>If you pick the second choice for your Amazon S3 Origin, you may need to forward Access-Control-Request-Method, Access-Control-Request-Headers, and Origin headers for the responses to be cached correctly.</p>',
  })

export type CachedMethods = z.infer<typeof CachedMethodsSchema>

export const AllowedMethodsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of HTTP methods that you want CloudFront to forward to your origin. Valid values are 2 (for <code>GET</code> and <code>HEAD</code> requests), 3 (for <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests) and 7 (for <code>GET, HEAD, OPTIONS, PUT, PATCH, POST</code>, and <code>DELETE</code> requests).',
        }),
    ),
    Items: z.intersection(
      MethodsListSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains the HTTP methods that you want CloudFront to process and forward to your origin.',
        }),
    ),
    CachedMethods: CachedMethodsSchema.exactOptional(),
  })
  .meta({
    description:
      "<p>A complex type that controls which HTTP methods CloudFront processes and forwards to your Amazon S3 bucket or your custom origin. There are three choices:</p> <ul> <li> <p>CloudFront forwards only <code>GET</code> and <code>HEAD</code> requests.</p> </li> <li> <p>CloudFront forwards only <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests.</p> </li> <li> <p>CloudFront forwards <code>GET, HEAD, OPTIONS, PUT, PATCH, POST</code>, and <code>DELETE</code> requests.</p> </li> </ul> <p>If you pick the third choice, you may need to restrict access to your Amazon S3 bucket or to your custom origin so users can't perform operations that you don't want them to. For example, you might not want users to have permissions to delete objects from your origin.</p>",
  })

export type AllowedMethods = z.infer<typeof AllowedMethodsSchema>

export const LambdaFunctionARNSchema = z.string()

export type LambdaFunctionARN = z.infer<typeof LambdaFunctionARNSchema>

export const EventTypeSchema = z.enum([
  'viewer-request',
  'viewer-response',
  'origin-request',
  'origin-response',
])

export type EventType = z.infer<typeof EventTypeSchema>

export const LambdaFunctionAssociationSchema = z
  .object({
    LambdaFunctionARN: z.intersection(
      LambdaFunctionARNSchema,
      z
        .any()
        .meta({
          description:
            "The ARN of the Lambda@Edge function. You must specify the ARN of a function version; you can't specify an alias or $LATEST.",
        }),
    ),
    EventType: z.intersection(
      EventTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>Specifies the event type that triggers a Lambda@Edge function invocation. You can specify the following values:</p> <ul> <li> <p> <code>viewer-request</code>: The function executes when CloudFront receives a request from a viewer and before it checks to see whether the requested object is in the edge cache.</p> </li> <li> <p> <code>origin-request</code>: The function executes only when CloudFront sends a request to your origin. When the requested object is in the edge cache, the function doesn't execute.</p> </li> <li> <p> <code>origin-response</code>: The function executes after CloudFront receives a response from the origin and before it caches the object in the response. When the requested object is in the edge cache, the function doesn't execute.</p> </li> <li> <p> <code>viewer-response</code>: The function executes before CloudFront returns the requested object to the viewer. The function executes regardless of whether the object was already in the edge cache.</p> <p>If the origin returns an HTTP status code other than HTTP 200 (OK), the function doesn't execute.</p> </li> </ul>",
        }),
    ),
    IncludeBody: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A flag that allows a Lambda@Edge function to have read access to the body content. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-include-body-access.html">Accessing the Request Body by Choosing the Include Body Option</a> in the Amazon CloudFront Developer Guide.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains a Lambda@Edge function association.' })

export type LambdaFunctionAssociation = z.infer<typeof LambdaFunctionAssociationSchema>

export const LambdaFunctionAssociationListSchema = z.array(
  z.intersection(LambdaFunctionAssociationSchema, z.any()),
)

export type LambdaFunctionAssociationList = z.infer<typeof LambdaFunctionAssociationListSchema>

export const LambdaFunctionAssociationsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The number of Lambda@Edge function associations for this cache behavior.',
        }),
    ),
    Items: z
      .intersection(
        LambdaFunctionAssociationListSchema,
        z
          .any()
          .meta({
            description:
              ' <b>Optional</b>: A complex type that contains <code>LambdaFunctionAssociation</code> items for this cache behavior. If <code>Quantity</code> is <code>0</code>, you can omit <code>Items</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A complex type that specifies a list of Lambda@Edge functions associations for a cache behavior.</p> <p>If you want to invoke one or more Lambda@Edge functions triggered by requests that match the <code>PathPattern</code> of the cache behavior, specify the applicable values for <code>Quantity</code> and <code>Items</code>. Note that there can be up to 4 <code>LambdaFunctionAssociation</code> items in this list (one for each possible value of <code>EventType</code>) and each <code>EventType</code> can be associated with only one function.</p> <p>If you don't want to invoke any Lambda@Edge functions for the requests that match <code>PathPattern</code>, specify <code>0</code> for <code>Quantity</code> and omit <code>Items</code>.</p>",
  })

export type LambdaFunctionAssociations = z.infer<typeof LambdaFunctionAssociationsSchema>

export const FunctionARNSchema = z
  .string()
  .regex(/arn:aws:cloudfront::[0-9]{12}:function\/[a-zA-Z0-9-_]{1,64}$/)
  .max(108)

export type FunctionARN = z.infer<typeof FunctionARNSchema>

export const FunctionAssociationSchema = z
  .object({
    FunctionARN: z.intersection(
      FunctionARNSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the function.' }),
    ),
    EventType: z.intersection(
      EventTypeSchema,
      z
        .any()
        .meta({
          description:
            'The event type of the function, either <code>viewer-request</code> or <code>viewer-response</code>. You cannot use origin-facing event types (<code>origin-request</code> and <code>origin-response</code>) with a CloudFront function.',
        }),
    ),
  })
  .meta({
    description:
      'A CloudFront function that is associated with a cache behavior in a CloudFront distribution.',
  })

export type FunctionAssociation = z.infer<typeof FunctionAssociationSchema>

export const FunctionAssociationListSchema = z.array(
  z.intersection(FunctionAssociationSchema, z.any()),
)

export type FunctionAssociationList = z.infer<typeof FunctionAssociationListSchema>

export const FunctionAssociationsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of CloudFront functions in the list.' }),
    ),
    Items: z
      .intersection(
        FunctionAssociationListSchema,
        z
          .any()
          .meta({
            description:
              'The CloudFront functions that are associated with a cache behavior in a CloudFront distribution. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of CloudFront functions that are associated with a cache behavior in a CloudFront distribution. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
  })

export type FunctionAssociations = z.infer<typeof FunctionAssociationsSchema>

export const ItemSelectionSchema = z.enum(['none', 'whitelist', 'all'])

export type ItemSelection = z.infer<typeof ItemSelectionSchema>

export const CookieNameListSchema = z.array(z.intersection(StringSchema, z.any()))

export type CookieNameList = z.infer<typeof CookieNameListSchema>

export const CookieNamesSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of cookie names in the <code>Items</code> list.' }),
    ),
    Items: z
      .intersection(CookieNameListSchema, z.any().meta({ description: 'A list of cookie names.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains a list of cookie names.' })

export type CookieNames = z.infer<typeof CookieNamesSchema>

export const CookiePreferenceSchema = z
  .object({
    Forward: z.intersection(
      ItemSelectionSchema,
      z
        .any()
        .meta({
          description:
            '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>Specifies which cookies to forward to the origin for this cache behavior: all, none, or the list of cookies specified in the <code>WhitelistedNames</code> complex type.</p> <p>Amazon S3 doesn\'t process cookies. When the cache behavior is forwarding requests to an Amazon S3 origin, specify none for the <code>Forward</code> element.</p>',
        }),
    ),
    WhitelistedNames: z
      .intersection(
        CookieNamesSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>Required if you specify <code>whitelist</code> for the value of <code>Forward</code>. A complex type that specifies how many different cookies you want CloudFront to forward to the origin for this cache behavior and, if you want to forward selected cookies, the names of those cookies.</p> <p>If you specify <code>all</code> or <code>none</code> for the value of <code>Forward</code>, omit <code>WhitelistedNames</code>. If you change the value of <code>Forward</code> from <code>whitelist</code> to <code>all</code> or <code>none</code> and you don\'t delete the <code>WhitelistedNames</code> element and its child elements, CloudFront deletes them automatically.</p> <p>For the current limit on the number of cookie names that you can whitelist for each cache behavior, see <a href="https://docs.aws.amazon.com/general/latest/gr/xrefaws_service_limits.html#limits_cloudfront"> CloudFront Limits</a> in the <i>Amazon Web Services General Reference</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use <code>CookiesConfig</code> in a cache policy. See <code>CachePolicy</code>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use <code>CookiesConfig</code> in an origin request policy. See <code>OriginRequestPolicy</code>.</p> <p>A complex type that specifies whether you want CloudFront to forward cookies to the origin and, if so, which ones. For more information about forwarding cookies to the origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Cookies.html">Caching Content Based on Cookies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  })

export type CookiePreference = z.infer<typeof CookiePreferenceSchema>

export const HeaderListSchema = z.array(z.intersection(StringSchema, z.any()))

export type HeaderList = z.infer<typeof HeaderListSchema>

export const HeadersSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of header names in the <code>Items</code> list.' }),
    ),
    Items: z
      .intersection(HeaderListSchema, z.any().meta({ description: 'A list of HTTP header names.' }))
      .exactOptional(),
  })
  .meta({ description: 'Contains a list of HTTP header names.' })

export type Headers = z.infer<typeof HeadersSchema>

export const QueryStringCacheKeysListSchema = z.array(z.intersection(StringSchema, z.any()))

export type QueryStringCacheKeysList = z.infer<typeof QueryStringCacheKeysListSchema>

export const QueryStringCacheKeysSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of <code>whitelisted</code> query string parameters for a cache behavior.',
        }),
    ),
    Items: z
      .intersection(
        QueryStringCacheKeysListSchema,
        z
          .any()
          .meta({
            description:
              'A list that contains the query string parameters that you want CloudFront to use as a basis for caching for a cache behavior. If <code>Quantity</code> is 0, you can omit <code>Items</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use <code>QueryStringsConfig</code> in a cache policy. See <code>CachePolicy</code>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use <code>QueryStringsConfig</code> in an origin request policy. See <code>OriginRequestPolicy</code>.</p> <p>A complex type that contains information about the query string parameters that you want CloudFront to use for caching for a cache behavior.</p>',
  })

export type QueryStringCacheKeys = z.infer<typeof QueryStringCacheKeysSchema>

export const ForwardedValuesSchema = z
  .object({
    QueryString: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>Indicates whether you want CloudFront to forward query strings to the origin that is associated with this cache behavior and cache based on the query string parameters. CloudFront behavior depends on the value of <code>QueryString</code> and on the values that you specify for <code>QueryStringCacheKeys</code>, if any:</p> <p>If you specify true for <code>QueryString</code> and you don\'t specify any values for <code>QueryStringCacheKeys</code>, CloudFront forwards all query string parameters to the origin and caches based on all query string parameters. Depending on how many query string parameters and values you have, this can adversely affect performance because CloudFront must forward more requests to the origin.</p> <p>If you specify true for <code>QueryString</code> and you specify one or more values for <code>QueryStringCacheKeys</code>, CloudFront forwards all query string parameters to the origin, but it only caches based on the query string parameters that you specify.</p> <p>If you specify false for <code>QueryString</code>, CloudFront doesn\'t forward any query string parameters to the origin, and doesn\'t cache based on query string parameters.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/QueryStringParameters.html">Configuring CloudFront to Cache Based on Query String Parameters</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
    ),
    Cookies: z.intersection(
      CookiePreferenceSchema,
      z
        .any()
        .meta({
          description:
            '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies whether you want CloudFront to forward cookies to the origin and, if so, which ones. For more information about forwarding cookies to the origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Cookies.html">How CloudFront Forwards, Caches, and Logs Cookies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
    ),
    Headers: z
      .intersection(
        HeadersSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include headers in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send headers to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies the <code>Headers</code>, if any, that you want CloudFront to forward to the origin for this cache behavior (whitelisted headers). For the headers that you specify, CloudFront also caches separate versions of a specified object that is based on the header values in viewer requests.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/header-caching.html"> Caching Content Based on Request Headers</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    QueryStringCacheKeys: z
      .intersection(
        QueryStringCacheKeysSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that contains information about the query string parameters that you want CloudFront to use for caching for this cache behavior.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
  })

export type ForwardedValues = z.infer<typeof ForwardedValuesSchema>

export const LongSchema = z.int()

export type Long = z.infer<typeof LongSchema>

export const DefaultCacheBehaviorSchema = z
  .object({
    TargetOriginId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The value of <code>ID</code> for the origin that you want CloudFront to route requests to when they use the default cache behavior.',
        }),
    ),
    TrustedSigners: z
      .intersection(
        TrustedSignersSchema,
        z
          .any()
          .meta({
            description:
              '<important> <p>We recommend using <code>TrustedKeyGroups</code> instead of <code>TrustedSigners</code>.</p> </important> <p>A list of Amazon Web Services account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in a trusted signer\'s Amazon Web Services account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    TrustedKeyGroups: z
      .intersection(
        TrustedKeyGroupsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of key groups that CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ViewerProtocolPolicy: z.intersection(
      ViewerProtocolPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The protocol that viewers can use to access the files in the origin specified by <code>TargetOriginId</code> when a request matches the path pattern in <code>PathPattern</code>. You can specify the following options:</p> <ul> <li> <p> <code>allow-all</code>: Viewers can use HTTP or HTTPS.</p> </li> <li> <p> <code>redirect-to-https</code>: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.</p> </li> <li> <p> <code>https-only</code>: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).</p> </li> </ul> <p>For more information about requiring the HTTPS protocol, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html">Requiring HTTPS Between Viewers and CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <note> <p>The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects\' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing Cache Expiration</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </note>',
        }),
    ),
    AllowedMethods: AllowedMethodsSchema.exactOptional(),
    SmoothStreaming: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify <code>true</code>; if not, specify <code>false</code>. If you specify <code>true</code> for <code>SmoothStreaming</code>, you can still distribute other content using this cache behavior if the content matches the value of <code>PathPattern</code>.',
          }),
      )
      .exactOptional(),
    Compress: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify <code>true</code>; if not, specify <code>false</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html">Serving Compressed Files</a> in the <i>Amazon CloudFront Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    LambdaFunctionAssociations: z
      .intersection(
        LambdaFunctionAssociationsSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.',
          }),
      )
      .exactOptional(),
    FunctionAssociations: z
      .intersection(
        FunctionAssociationsSchema,
        z
          .any()
          .meta({
            description:
              'A list of CloudFront functions that are associated with this cache behavior. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
          }),
      )
      .exactOptional(),
    FieldLevelEncryptionId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value of <code>ID</code> for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for the default cache behavior.',
          }),
      )
      .exactOptional(),
    RealtimeLogConfigArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html">Real-time logs</a> in the <i>Amazon CloudFront Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    CachePolicyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier of the cache policy that is attached to the default cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>DefaultCacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p>',
          }),
      )
      .exactOptional(),
    OriginRequestPolicyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the origin request policy that is attached to the default cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ResponseHeadersPolicyId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier for a response headers policy.' }),
      )
      .exactOptional(),
    ForwardedValues: z
      .intersection(
        ForwardedValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/working-with-policies.html">Working with policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>DefaultCacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    MinTTL: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. We recommend that you use the <code>MinTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>You must specify <code>0</code> for <code>MinTTL</code> if you configure CloudFront to forward all headers to your origin (under <code>Headers</code>, if you specify <code>1</code> for <code>Quantity</code> and <code>*</code> for <code>Name</code>).</p>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    DefaultTTL: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. We recommend that you use the <code>DefaultTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    MaxTTL: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. We recommend that you use the <code>MaxTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if request URLs don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
  })

export type DefaultCacheBehavior = z.infer<typeof DefaultCacheBehaviorSchema>

export const CacheBehaviorSchema = z
  .object({
    PathPattern: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The pattern (for example, <code>images/*.jpg</code>) that specifies which requests to apply the behavior to. When CloudFront receives a viewer request, the requested path is compared with path patterns in the order in which cache behaviors are listed in the distribution.</p> <note> <p>You can optionally include a slash (<code>/</code>) at the beginning of the path pattern. For example, <code>/images/*.jpg</code>. CloudFront behavior is the same with or without the leading <code>/</code>.</p> </note> <p>The path pattern for the default cache behavior is <code>*</code> and cannot be changed. If the request for an object does not match the path pattern for any cache behaviors, CloudFront applies the behavior in the default cache behavior.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesPathPattern">Path Pattern</a> in the <i> Amazon CloudFront Developer Guide</i>.</p>',
        }),
    ),
    TargetOriginId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The value of <code>ID</code> for the origin that you want CloudFront to route requests to when they match this cache behavior.',
        }),
    ),
    TrustedSigners: z
      .intersection(
        TrustedSignersSchema,
        z
          .any()
          .meta({
            description:
              '<important> <p>We recommend using <code>TrustedKeyGroups</code> instead of <code>TrustedSigners</code>.</p> </important> <p>A list of Amazon Web Services account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in the trusted signer\'s Amazon Web Services account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    TrustedKeyGroups: z
      .intersection(
        TrustedKeyGroupsSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of key groups that CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    ViewerProtocolPolicy: z.intersection(
      ViewerProtocolPolicySchema,
      z
        .any()
        .meta({
          description:
            '<p>The protocol that viewers can use to access the files in the origin specified by <code>TargetOriginId</code> when a request matches the path pattern in <code>PathPattern</code>. You can specify the following options:</p> <ul> <li> <p> <code>allow-all</code>: Viewers can use HTTP or HTTPS.</p> </li> <li> <p> <code>redirect-to-https</code>: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.</p> </li> <li> <p> <code>https-only</code>: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).</p> </li> </ul> <p>For more information about requiring the HTTPS protocol, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html">Requiring HTTPS Between Viewers and CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <note> <p>The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects\' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing Cache Expiration</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </note>',
        }),
    ),
    AllowedMethods: AllowedMethodsSchema.exactOptional(),
    SmoothStreaming: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify <code>true</code>; if not, specify <code>false</code>. If you specify <code>true</code> for <code>SmoothStreaming</code>, you can still distribute other content using this cache behavior if the content matches the value of <code>PathPattern</code>.',
          }),
      )
      .exactOptional(),
    Compress: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify true; if not, specify false. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html">Serving Compressed Files</a> in the <i>Amazon CloudFront Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    LambdaFunctionAssociations: z
      .intersection(
        LambdaFunctionAssociationsSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.',
          }),
      )
      .exactOptional(),
    FunctionAssociations: z
      .intersection(
        FunctionAssociationsSchema,
        z
          .any()
          .meta({
            description:
              'A list of CloudFront functions that are associated with this cache behavior. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
          }),
      )
      .exactOptional(),
    FieldLevelEncryptionId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The value of <code>ID</code> for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for this cache behavior.',
          }),
      )
      .exactOptional(),
    RealtimeLogConfigArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html">Real-time logs</a> in the <i>Amazon CloudFront Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    CachePolicyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The unique identifier of the cache policy that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>CacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p>',
          }),
      )
      .exactOptional(),
    OriginRequestPolicyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The unique identifier of the origin request policy that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ResponseHeadersPolicyId: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The identifier for a response headers policy.' }),
      )
      .exactOptional(),
    ForwardedValues: z
      .intersection(
        ForwardedValuesSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/working-with-policies.html">Working with policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>CacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    MinTTL: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. We recommend that you use the <code>MinTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html"> Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i> Amazon CloudFront Developer Guide</i>.</p> <p>You must specify <code>0</code> for <code>MinTTL</code> if you configure CloudFront to forward all headers to your origin (under <code>Headers</code>, if you specify <code>1</code> for <code>Quantity</code> and <code>*</code> for <code>Name</code>).</p>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    DefaultTTL: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. We recommend that you use the <code>DefaultTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    MaxTTL: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. We recommend that you use the <code>MaxTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A complex type that describes how CloudFront processes requests.</p> <p>You must create at least as many cache behaviors (including the default cache behavior) as you have origins if you want CloudFront to serve objects from all of the origins. Each cache behavior specifies the one origin from which you want CloudFront to get objects. If you have two origins and only the default cache behavior, the default cache behavior will cause CloudFront to get objects from one of the origins, but the other origin is never used.</p> <p>For the current quota (formerly known as limit) on the number of cache behaviors that you can add to a distribution, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html">Quotas</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you don\'t want to specify any cache behaviors, include only an empty <code>CacheBehaviors</code> element. Don\'t include an empty <code>CacheBehavior</code> element because this is invalid.</p> <p>To delete all cache behaviors in an existing distribution, update the distribution configuration and include only an empty <code>CacheBehaviors</code> element.</p> <p>To add, change, or remove one or more cache behaviors, update the distribution configuration and specify all of the cache behaviors that you want to include in the updated distribution.</p> <p>For more information about cache behaviors, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesCacheBehavior">Cache Behavior Settings</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  })

export type CacheBehavior = z.infer<typeof CacheBehaviorSchema>

export const CacheBehaviorListSchema = z.array(z.intersection(CacheBehaviorSchema, z.any()))

export type CacheBehaviorList = z.infer<typeof CacheBehaviorListSchema>

export const CacheBehaviorsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of cache behaviors for this distribution.' }),
    ),
    Items: z
      .intersection(
        CacheBehaviorListSchema,
        z
          .any()
          .meta({
            description:
              'Optional: A complex type that contains cache behaviors for this distribution. If <code>Quantity</code> is <code>0</code>, you can omit <code>Items</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A complex type that contains zero or more <code>CacheBehavior</code> elements.',
  })

export type CacheBehaviors = z.infer<typeof CacheBehaviorsSchema>

export const CustomErrorResponseSchema = z
  .object({
    ErrorCode: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The HTTP status code for which you want to specify a custom error page and/or a caching duration.',
        }),
    ),
    ResponsePagePath: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The path to the custom error page that you want CloudFront to return to a viewer when your origin returns the HTTP status code specified by <code>ErrorCode</code>, for example, <code>/4xx-errors/403-forbidden.html</code>. If you want to store your objects and your custom error pages in different locations, your distribution must include a cache behavior for which the following is true:</p> <ul> <li> <p>The value of <code>PathPattern</code> matches the path to your custom error messages. For example, suppose you saved custom error pages for 4xx errors in an Amazon S3 bucket in a directory named <code>/4xx-errors</code>. Your distribution must include a cache behavior for which the path pattern routes requests for your custom error pages to that location, for example, <code>/4xx-errors/*</code>.</p> </li> <li> <p>The value of <code>TargetOriginId</code> specifies the value of the <code>ID</code> element for the origin that contains your custom error pages.</p> </li> </ul> <p>If you specify a value for <code>ResponsePagePath</code>, you must also specify a value for <code>ResponseCode</code>.</p> <p>We recommend that you store custom error pages in an Amazon S3 bucket. If you store custom error pages on an HTTP server and the server starts to return 5xx errors, CloudFront can't get the files that you want to return to viewers because the origin server is unavailable.</p>",
          }),
      )
      .exactOptional(),
    ResponseCode: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "<p>The HTTP status code that you want CloudFront to return to the viewer along with the custom error page. There are a variety of reasons that you might want CloudFront to return a status code different from the status code that your origin returned to CloudFront, for example:</p> <ul> <li> <p>Some Internet devices (some firewalls and corporate proxies, for example) intercept HTTP 4xx and 5xx and prevent the response from being returned to the viewer. If you substitute <code>200</code>, the response typically won't be intercepted.</p> </li> <li> <p>If you don't care about distinguishing among different client errors or server errors, you can specify <code>400</code> or <code>500</code> as the <code>ResponseCode</code> for all 4xx or 5xx errors.</p> </li> <li> <p>You might want to return a <code>200</code> status code (OK) and static website so your customers don't know that your website is down.</p> </li> </ul> <p>If you specify a value for <code>ResponseCode</code>, you must also specify a value for <code>ResponsePagePath</code>.</p>",
          }),
      )
      .exactOptional(),
    ErrorCachingMinTTL: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>The minimum amount of time, in seconds, that you want CloudFront to cache the HTTP status code specified in <code>ErrorCode</code>. When this time period has elapsed, CloudFront queries your origin to see whether the problem that caused the error has been resolved and the requested object is now available.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A complex type that controls:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  })

export type CustomErrorResponse = z.infer<typeof CustomErrorResponseSchema>

export const CustomErrorResponseListSchema = z.array(
  z.intersection(CustomErrorResponseSchema, z.any()),
)

export type CustomErrorResponseList = z.infer<typeof CustomErrorResponseListSchema>

export const CustomErrorResponsesSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of HTTP status codes for which you want to specify a custom error page and/or a caching duration. If <code>Quantity</code> is <code>0</code>, you can omit <code>Items</code>.',
        }),
    ),
    Items: z
      .intersection(
        CustomErrorResponseListSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains a <code>CustomErrorResponse</code> element for each HTTP status code for which you want to specify a custom error page and/or a caching duration. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A complex type that controls:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  })

export type CustomErrorResponses = z.infer<typeof CustomErrorResponsesSchema>

export const CommentTypeSchema = z.string()

export type CommentType = z.infer<typeof CommentTypeSchema>

export const LoggingConfigSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether you want CloudFront to save access logs to an Amazon S3 bucket. If you don't want to enable logging when you create a distribution or if you want to disable logging for an existing distribution, specify <code>false</code> for <code>Enabled</code>, and specify empty <code>Bucket</code> and <code>Prefix</code> elements. If you specify <code>false</code> for <code>Enabled</code> but you specify values for <code>Bucket</code>, <code>prefix</code>, and <code>IncludeCookies</code>, the values are automatically deleted.",
        }),
    ),
    IncludeCookies: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether you want CloudFront to include cookies in access logs, specify <code>true</code> for <code>IncludeCookies</code>. If you choose to include cookies in logs, CloudFront logs all cookies regardless of how you configure the cache behaviors for this distribution. If you don't want to include cookies when you create a distribution or if you want to disable include cookies for an existing distribution, specify <code>false</code> for <code>IncludeCookies</code>.",
        }),
    ),
    Bucket: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 bucket to store the access logs in, for example, <code>myawslogbucket.s3.amazonaws.com</code>.',
        }),
    ),
    Prefix: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "An optional string that you want CloudFront to prefix to the access log <code>filenames</code> for this distribution, for example, <code>myprefix/</code>. If you want to enable logging, but you don't want to specify a prefix, you still must include an empty <code>Prefix</code> element in the <code>Logging</code> element.",
        }),
    ),
  })
  .meta({
    description:
      'A complex type that controls whether access logs are written for the distribution.',
  })

export type LoggingConfig = z.infer<typeof LoggingConfigSchema>

export const PriceClassSchema = z.enum(['PriceClass_100', 'PriceClass_200', 'PriceClass_All'])

export type PriceClass = z.infer<typeof PriceClassSchema>

export const SSLSupportMethodSchema = z.enum(['sni-only', 'vip', 'static-ip'])

export type SSLSupportMethod = z.infer<typeof SSLSupportMethodSchema>

export const MinimumProtocolVersionSchema = z.enum([
  'SSLv3',
  'TLSv1',
  'TLSv1_2016',
  'TLSv1.1_2016',
  'TLSv1.2_2018',
  'TLSv1.2_2019',
  'TLSv1.2_2021',
])

export type MinimumProtocolVersion = z.infer<typeof MinimumProtocolVersionSchema>

export const CertificateSourceSchema = z.enum(['cloudfront', 'iam', 'acm'])

export type CertificateSource = z.infer<typeof CertificateSourceSchema>

export const ViewerCertificateSchema = z
  .object({
    CloudFrontDefaultCertificate: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>, set this field to <code>true</code>.</p> <p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), set this field to <code>false</code> and specify values for the following fields:</p> <ul> <li> <p> <code>ACMCertificateArn</code> or <code>IAMCertificateId</code> (specify a value for one, not both)</p> </li> <li> <p> <code>MinimumProtocolVersion</code> </p> </li> <li> <p> <code>SSLSupportMethod</code> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    IAMCertificateId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs) and the SSL/TLS certificate is stored in <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Identity and Access Management (IAM)</a>, provide the ID of the IAM certificate.</p> <p>If you specify an IAM certificate ID, you must also specify values for <code>MinimumProtocolVersion</code> and <code>SSLSupportMethod</code>. </p>',
          }),
      )
      .exactOptional(),
    ACMCertificateArn: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs) and the SSL/TLS certificate is stored in <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html">Certificate Manager (ACM)</a>, provide the Amazon Resource Name (ARN) of the ACM certificate. CloudFront only supports ACM certificates in the US East (N. Virginia) Region (<code>us-east-1</code>).</p> <p>If you specify an ACM certificate ARN, you must also specify values for <code>MinimumProtocolVersion</code> and <code>SSLSupportMethod</code>.</p>',
          }),
      )
      .exactOptional(),
    SSLSupportMethod: z
      .intersection(
        SSLSupportMethodSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), specify which viewers the distribution accepts HTTPS connections from.</p> <ul> <li> <p> <code>sni-only</code> – The distribution accepts HTTPS connections from only viewers that support <a href="https://en.wikipedia.org/wiki/Server_Name_Indication">server name indication (SNI)</a>. This is recommended. Most browsers and clients support SNI.</p> </li> <li> <p> <code>vip</code> – The distribution accepts HTTPS connections from all viewers including those that don\'t support SNI. This is not recommended, and results in additional monthly charges from CloudFront.</p> </li> <li> <p> <code>static-ip</code> - Do not specify this value unless your distribution has been enabled for this feature by the CloudFront team. If you have a use case that requires static IP addresses for a distribution, contact CloudFront through the <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Support Center</a>.</p> </li> </ul> <p>If the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>, don\'t set a value for this field.</p>',
          }),
      )
      .exactOptional(),
    MinimumProtocolVersion: z
      .intersection(
        MinimumProtocolVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), specify the security policy that you want CloudFront to use for HTTPS connections with viewers. The security policy determines two settings:</p> <ul> <li> <p>The minimum SSL/TLS protocol that CloudFront can use to communicate with viewers.</p> </li> <li> <p>The ciphers that CloudFront can use to encrypt the content that it returns to viewers.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValues-security-policy">Security Policy</a> and <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html#secure-connections-supported-ciphers">Supported Protocols and Ciphers Between Viewers and CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <note> <p>On the CloudFront console, this setting is called <b>Security Policy</b>.</p> </note> <p>When you\'re using SNI only (you set <code>SSLSupportMethod</code> to <code>sni-only</code>), you must specify <code>TLSv1</code> or higher.</p> <p>If the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code> (you set <code>CloudFrontDefaultCertificate</code> to <code>true</code>), CloudFront automatically sets the security policy to <code>TLSv1</code> regardless of the value that you set here.</p>',
          }),
      )
      .exactOptional(),
    Certificate: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. Use one of the following fields instead:</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> <li> <p> <code>CloudFrontDefaultCertificate</code> </p> </li> </ul>',
            deprecated: true,
          }),
      )
      .exactOptional(),
    CertificateSource: z
      .intersection(
        CertificateSourceSchema,
        z
          .any()
          .meta({
            description:
              '<p>This field is deprecated. Use one of the following fields instead:</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> <li> <p> <code>CloudFrontDefaultCertificate</code> </p> </li> </ul>',
            deprecated: true,
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A complex type that determines the distribution\'s SSL/TLS configuration for communicating with viewers.</p> <p>If the distribution doesn\'t use <code>Aliases</code> (also known as alternate domain names or CNAMEs)—that is, if the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>—set <code>CloudFrontDefaultCertificate</code> to <code>true</code> and leave all other fields empty.</p> <p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), use the fields in this type to specify the following settings:</p> <ul> <li> <p>Which viewers the distribution accepts HTTPS connections from: only viewers that support <a href="https://en.wikipedia.org/wiki/Server_Name_Indication">server name indication (SNI)</a> (recommended), or all viewers including those that don\'t support SNI.</p> <ul> <li> <p>To accept HTTPS connections from only viewers that support SNI, set <code>SSLSupportMethod</code> to <code>sni-only</code>. This is recommended. Most browsers and clients support SNI. </p> </li> <li> <p>To accept HTTPS connections from all viewers, including those that don\'t support SNI, set <code>SSLSupportMethod</code> to <code>vip</code>. This is not recommended, and results in additional monthly charges from CloudFront.</p> </li> </ul> </li> <li> <p>The minimum SSL/TLS protocol version that the distribution can use to communicate with viewers. To specify a minimum version, choose a value for <code>MinimumProtocolVersion</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValues-security-policy">Security Policy</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </li> <li> <p>The location of the SSL/TLS certificate, <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html">Certificate Manager (ACM)</a> (recommended) or <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Identity and Access Management (IAM)</a>. You specify the location by setting a value in one of the following fields (not both):</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> </ul> </li> </ul> <p>All distributions support HTTPS connections from viewers. To require viewers to use HTTPS only, or to redirect them from HTTP to HTTPS, use <code>ViewerProtocolPolicy</code> in the <code>CacheBehavior</code> or <code>DefaultCacheBehavior</code>. To specify how CloudFront should use SSL/TLS to communicate with your custom origin, use <code>CustomOriginConfig</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https.html">Using HTTPS with CloudFront</a> and <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-alternate-domain-names.html"> Using Alternate Domain Names and HTTPS</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  })

export type ViewerCertificate = z.infer<typeof ViewerCertificateSchema>

export const GeoRestrictionTypeSchema = z.enum(['blacklist', 'whitelist', 'none'])

export type GeoRestrictionType = z.infer<typeof GeoRestrictionTypeSchema>

export const LocationListSchema = z.array(z.intersection(StringSchema, z.any()))

export type LocationList = z.infer<typeof LocationListSchema>

export const GeoRestrictionSchema = z
  .object({
    RestrictionType: z.intersection(
      GeoRestrictionTypeSchema,
      z
        .any()
        .meta({
          description:
            "<p>The method that you want to use to restrict distribution of your content by country:</p> <ul> <li> <p> <code>none</code>: No geo restriction is enabled, meaning access to content is not restricted by client geo location.</p> </li> <li> <p> <code>blacklist</code>: The <code>Location</code> elements specify the countries in which you don't want CloudFront to distribute your content.</p> </li> <li> <p> <code>whitelist</code>: The <code>Location</code> elements specify the countries in which you want CloudFront to distribute your content.</p> </li> </ul>",
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'When geo restriction is <code>enabled</code>, this is the number of countries in your <code>whitelist</code> or <code>blacklist</code>. Otherwise, when it is not enabled, <code>Quantity</code> is <code>0</code>, and you can omit <code>Items</code>.',
        }),
    ),
    Items: z
      .intersection(
        LocationListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A complex type that contains a <code>Location</code> element for each country in which you want CloudFront either to distribute your content (<code>whitelist</code>) or not distribute your content (<code>blacklist</code>).</p> <p>The <code>Location</code> element is a two-letter, uppercase country code for a country that you want to include in your <code>blacklist</code> or <code>whitelist</code>. Include one <code>Location</code> element for each country.</p> <p>CloudFront and <code>MaxMind</code> both use <code>ISO 3166</code> country codes. For the current list of countries and the corresponding codes, see <code>ISO 3166-1-alpha-2</code> code on the <i>International Organization for Standardization</i> website. You can also refer to the country list on the CloudFront console, which includes both country names and codes.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that controls the countries in which your content is distributed. CloudFront determines the location of your users using <code>MaxMind</code> GeoIP databases. ',
  })

export type GeoRestriction = z.infer<typeof GeoRestrictionSchema>

export const RestrictionsSchema = z
  .object({
    GeoRestriction: z.intersection(
      GeoRestrictionSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that controls the countries in which your content is distributed. CloudFront determines the location of your users using <code>MaxMind</code> GeoIP databases.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that identifies ways in which you want to restrict distribution of your content.',
  })

export type Restrictions = z.infer<typeof RestrictionsSchema>

export const HttpVersionSchema = z.enum(['http1.1', 'http2', 'http3', 'http2and3'])

export type HttpVersion = z.infer<typeof HttpVersionSchema>

export const DistributionConfigSchema = z
  .object({
    CallerReference: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A unique value (for example, a date-time stamp) that ensures that the request can't be replayed.</p> <p>If the value of <code>CallerReference</code> is new (regardless of the content of the <code>DistributionConfig</code> object), CloudFront creates a new distribution.</p> <p>If <code>CallerReference</code> is a value that you already sent in a previous request to create a distribution, CloudFront returns a <code>DistributionAlreadyExists</code> error.</p>",
        }),
    ),
    Aliases: z
      .intersection(
        AliasesSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
          }),
      )
      .exactOptional(),
    DefaultRootObject: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The object that you want CloudFront to request from your origin (for example, <code>index.html</code>) when a viewer requests the root URL for your distribution (<code>https://www.example.com</code>) instead of an object in your distribution (<code>https://www.example.com/product-description.html</code>). Specifying a default root object avoids exposing the contents of your distribution.</p> <p>Specify only the object name, for example, <code>index.html</code>. Don\'t add a <code>/</code> before the object name.</p> <p>If you don\'t want to specify a default root object when you create a distribution, include an empty <code>DefaultRootObject</code> element.</p> <p>To delete the default root object from an existing distribution, update the distribution configuration and include an empty <code>DefaultRootObject</code> element.</p> <p>To replace the default root object, update the distribution configuration and specify the new object.</p> <p>For more information about the default root object, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html">Creating a Default Root Object</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Origins: z.intersection(
      OriginsSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about origins for this distribution.',
        }),
    ),
    OriginGroups: z
      .intersection(
        OriginGroupsSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains information about origin groups for this distribution.',
          }),
      )
      .exactOptional(),
    DefaultCacheBehavior: z.intersection(
      DefaultCacheBehaviorSchema,
      z
        .any()
        .meta({
          description:
            "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if files don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
        }),
    ),
    CacheBehaviors: z
      .intersection(
        CacheBehaviorsSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains zero or more <code>CacheBehavior</code> elements.',
          }),
      )
      .exactOptional(),
    CustomErrorResponses: z
      .intersection(
        CustomErrorResponsesSchema,
        z
          .any()
          .meta({
            description:
              '<p>A complex type that controls the following:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Comment: z.intersection(
      CommentTypeSchema,
      z
        .any()
        .meta({
          description:
            'A comment to describe the distribution. The comment cannot be longer than 128 characters.',
        }),
    ),
    Logging: z
      .intersection(
        LoggingConfigSchema,
        z
          .any()
          .meta({
            description:
              '<p>A complex type that controls whether access logs are written for the distribution.</p> <p>For more information about logging, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/AccessLogs.html">Access Logs</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    PriceClass: z
      .intersection(
        PriceClassSchema,
        z
          .any()
          .meta({
            description:
              '<p>The price class that corresponds with the maximum price that you want to pay for CloudFront service. If you specify <code>PriceClass_All</code>, CloudFront responds to requests for your objects from all CloudFront edge locations.</p> <p>If you specify a price class other than <code>PriceClass_All</code>, CloudFront serves your objects from the CloudFront edge location that has the lowest latency among the edge locations in your price class. Viewers who are in or near regions that are excluded from your specified price class may encounter slower performance.</p> <p>For more information about price classes, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PriceClass.html">Choosing the Price Class for a CloudFront Distribution</a> in the <i>Amazon CloudFront Developer Guide</i>. For information about CloudFront pricing, including how price classes (such as Price Class 100) map to CloudFront regions, see <a href="http://aws.amazon.com/cloudfront/pricing/">Amazon CloudFront Pricing</a>.</p>',
          }),
      )
      .exactOptional(),
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'From this field, you can enable or disable the selected distribution.',
        }),
    ),
    ViewerCertificate: z
      .intersection(
        ViewerCertificateSchema,
        z
          .any()
          .meta({
            description:
              "A complex type that determines the distribution's SSL/TLS configuration for communicating with viewers.",
          }),
      )
      .exactOptional(),
    Restrictions: z
      .intersection(
        RestrictionsSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that identifies ways in which you want to restrict distribution of your content.',
          }),
      )
      .exactOptional(),
    WebACLId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A unique identifier that specifies the WAF web ACL, if any, to associate with this distribution. To specify a web ACL created using the latest version of WAF, use the ACL ARN, for example <code>arn:aws:wafv2:us-east-1:123456789012:global/webacl/ExampleWebACL/473e64fd-f30b-4765-81a0-62ad96dd167a</code>. To specify a web ACL created using WAF Classic, use the ACL ID, for example <code>473e64fd-f30b-4765-81a0-62ad96dd167a</code>.</p> <p>WAF is a web application firewall that lets you monitor the HTTP and HTTPS requests that are forwarded to CloudFront, and lets you control access to your content. Based on conditions that you specify, such as the IP addresses that requests originate from or the values of query strings, CloudFront responds to requests either with the requested content or with an HTTP 403 status code (Forbidden). You can also configure CloudFront to return a custom error page when a request is blocked. For more information about WAF, see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html">WAF Developer Guide</a>.</p>',
          }),
      )
      .exactOptional(),
    HttpVersion: z
      .intersection(
        HttpVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Optional) Specify the maximum HTTP version(s) that you want viewers to use to communicate with CloudFront. The default value for new web distributions is <code>http2</code>. Viewers that don\'t support HTTP/2 automatically use an earlier HTTP version.</p> <p>For viewers and CloudFront to use HTTP/2, viewers must support TLSv1.2 or later, and must support Server Name Indication (SNI).</p> <p>For viewers and CloudFront to use HTTP/3, viewers must support TLSv1.3 and Server Name Indication (SNI). CloudFront supports HTTP/3 connection migration to allow the viewer to switch networks without losing connection. For more information about connection migration, see <a href="https://www.rfc-editor.org/rfc/rfc9000.html#name-connection-migration">Connection Migration</a> at RFC 9000. For more information about supported TLSv1.3 ciphers, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html">Supported protocols and ciphers between viewers and CloudFront</a>.</p>',
          }),
      )
      .exactOptional(),
    IsIPV6Enabled: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>If you want CloudFront to respond to IPv6 DNS requests with an IPv6 address for your distribution, specify <code>true</code>. If you specify <code>false</code>, CloudFront responds to IPv6 DNS requests with the DNS response code <code>NOERROR</code> and with no IP addresses. This allows viewers to submit a second request, for an IPv4 address for your distribution.</p> <p>In general, you should enable IPv6 if you have users on IPv6 networks who want to access your content. However, if you're using signed URLs or signed cookies to restrict access to your content, and if you're using a custom policy that includes the <code>IpAddress</code> parameter to restrict the IP addresses that can access your content, don't enable IPv6. If you want to restrict access to some content by IP address and not restrict access to other content (or restrict access but not by IP address), you can create two distributions. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-creating-signed-url-custom-policy.html\">Creating a Signed URL Using a Custom Policy</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you're using an Route 53 Amazon Web Services Integration alias resource record set to route traffic to your CloudFront distribution, you need to create a second alias resource record set when both of the following are true:</p> <ul> <li> <p>You enable IPv6 for the distribution</p> </li> <li> <p>You're using alternate domain names in the URLs for your objects</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html\">Routing Traffic to an Amazon CloudFront Web Distribution by Using Your Domain Name</a> in the <i>Route 53 Amazon Web Services Integration Developer Guide</i>.</p> <p>If you created a CNAME resource record set, either with Route 53 Amazon Web Services Integration or with another DNS service, you don't need to make any changes. A CNAME record will route traffic to your distribution regardless of the IP address format of the viewer request.</p>",
          }),
      )
      .exactOptional(),
    ContinuousDeploymentPolicyId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The identifier of a continuous deployment policy. For more information, see <code>CreateContinuousDeploymentPolicy</code>.',
          }),
      )
      .exactOptional(),
    Staging: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean that indicates whether this is a staging distribution. When this value is <code>true</code>, this is a staging distribution. When this value is <code>false</code>, this is not a staging distribution.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A distribution configuration.' })

export type DistributionConfig = z.infer<typeof DistributionConfigSchema>

export const ICPRecordalStatusSchema = z.enum(['APPROVED', 'SUSPENDED', 'PENDING'])

export type ICPRecordalStatus = z.infer<typeof ICPRecordalStatusSchema>

export const AliasICPRecordalSchema = z
  .object({
    CNAME: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A domain name associated with a distribution.' }),
      )
      .exactOptional(),
    ICPRecordalStatus: z
      .intersection(
        ICPRecordalStatusSchema,
        z
          .any()
          .meta({
            description:
              "<p>The Internet Content Provider (ICP) recordal status for a CNAME. The ICPRecordalStatus is set to APPROVED for all CNAMEs (aliases) in regions outside of China.</p> <p>The status values returned are the following:</p> <ul> <li> <p> <b>APPROVED</b> indicates that the associated CNAME has a valid ICP recordal number. Multiple CNAMEs can be associated with a distribution, and CNAMEs can correspond to different ICP recordals. To be marked as APPROVED, that is, valid to use with China region, a CNAME must have one ICP recordal number associated with it.</p> </li> <li> <p> <b>SUSPENDED</b> indicates that the associated CNAME does not have a valid ICP recordal number.</p> </li> <li> <p> <b>PENDING</b> indicates that CloudFront can't determine the ICP recordal status of the CNAME associated with the distribution because there was an error in trying to determine the status. You can try again to see if the error is resolved in which case CloudFront returns an APPROVED or SUSPENDED status.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions. The status is returned in the CloudFront response; you can\'t configure it yourself.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
  })

export type AliasICPRecordal = z.infer<typeof AliasICPRecordalSchema>

export const AliasICPRecordalsSchema = z.array(z.intersection(AliasICPRecordalSchema, z.any()))

export type AliasICPRecordals = z.infer<typeof AliasICPRecordalsSchema>

export const DistributionSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: "The distribution's identifier. For example: <code>E1U5RQF7T870K0</code>.",
        }),
    ),
    ARN: z.intersection(
      StringSchema,
      z.any().meta({ description: "The distribution's Amazon Resource Name (ARN)." }),
    ),
    Status: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The distribution's status. When the status is <code>Deployed</code>, the distribution's information is fully propagated to all CloudFront edge locations.",
        }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when the distribution was last modified.' }),
    ),
    InProgressInvalidationBatches: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of invalidation batches currently in progress.' }),
    ),
    DomainName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The distribution's CloudFront domain name. For example: <code>d111111abcdef8.cloudfront.net</code>.",
        }),
    ),
    ActiveTrustedSigners: z
      .intersection(
        ActiveTrustedSignersSchema,
        z
          .any()
          .meta({
            description:
              '<important> <p>We recommend using <code>TrustedKeyGroups</code> instead of <code>TrustedSigners</code>.</p> </important> <p>This field contains a list of Amazon Web Services account IDs and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs or signed cookies.</p>',
          }),
      )
      .exactOptional(),
    ActiveTrustedKeyGroups: z
      .intersection(
        ActiveTrustedKeyGroupsSchema,
        z
          .any()
          .meta({
            description:
              'This field contains a list of key groups and the public keys in each key group that CloudFront can use to verify the signatures of signed URLs or signed cookies.',
          }),
      )
      .exactOptional(),
    DistributionConfig: z.intersection(
      DistributionConfigSchema,
      z.any().meta({ description: "The distribution's configuration." }),
    ),
    AliasICPRecordals: z
      .intersection(
        AliasICPRecordalsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A distribution tells CloudFront where you want content to be delivered from, and the details about how to track and manage content delivery.',
  })

export type Distribution = z.infer<typeof DistributionSchema>

export const CopyDistributionResultSchema = z.object({
  Distribution: DistributionSchema.exactOptional(),
})

export type CopyDistributionResult = z.infer<typeof CopyDistributionResultSchema>

export const CNAMEAlreadyExistsSchema = z.any()

export type CNAMEAlreadyExists = z.infer<typeof CNAMEAlreadyExistsSchema>

export const DistributionAlreadyExistsSchema = z.any()

export type DistributionAlreadyExists = z.infer<typeof DistributionAlreadyExistsSchema>

export const InvalidOriginSchema = z.any()

export type InvalidOrigin = z.infer<typeof InvalidOriginSchema>

export const InvalidOriginAccessIdentitySchema = z.any()

export type InvalidOriginAccessIdentity = z.infer<typeof InvalidOriginAccessIdentitySchema>

export const InvalidOriginAccessControlSchema = z.any()

export type InvalidOriginAccessControl = z.infer<typeof InvalidOriginAccessControlSchema>

export const InvalidIfMatchVersionSchema = z.any()

export type InvalidIfMatchVersion = z.infer<typeof InvalidIfMatchVersionSchema>

export const PreconditionFailedSchema = z.any()

export type PreconditionFailed = z.infer<typeof PreconditionFailedSchema>

export const TooManyTrustedSignersSchema = z.any()

export type TooManyTrustedSigners = z.infer<typeof TooManyTrustedSignersSchema>

export const TrustedSignerDoesNotExistSchema = z.any()

export type TrustedSignerDoesNotExist = z.infer<typeof TrustedSignerDoesNotExistSchema>

export const InvalidViewerCertificateSchema = z.any()

export type InvalidViewerCertificate = z.infer<typeof InvalidViewerCertificateSchema>

export const InvalidMinimumProtocolVersionSchema = z.any()

export type InvalidMinimumProtocolVersion = z.infer<typeof InvalidMinimumProtocolVersionSchema>

export const MissingBodySchema = z.any()

export type MissingBody = z.infer<typeof MissingBodySchema>

export const TooManyDistributionsSchema = z.any()

export type TooManyDistributions = z.infer<typeof TooManyDistributionsSchema>

export const InvalidDefaultRootObjectSchema = z.any()

export type InvalidDefaultRootObject = z.infer<typeof InvalidDefaultRootObjectSchema>

export const InvalidRelativePathSchema = z.any()

export type InvalidRelativePath = z.infer<typeof InvalidRelativePathSchema>

export const InvalidErrorCodeSchema = z.any()

export type InvalidErrorCode = z.infer<typeof InvalidErrorCodeSchema>

export const InvalidResponseCodeSchema = z.any()

export type InvalidResponseCode = z.infer<typeof InvalidResponseCodeSchema>

export const InvalidRequiredProtocolSchema = z.any()

export type InvalidRequiredProtocol = z.infer<typeof InvalidRequiredProtocolSchema>

export const NoSuchOriginSchema = z.any()

export type NoSuchOrigin = z.infer<typeof NoSuchOriginSchema>

export const TooManyOriginsSchema = z.any()

export type TooManyOrigins = z.infer<typeof TooManyOriginsSchema>

export const TooManyOriginGroupsPerDistributionSchema = z.any()

export type TooManyOriginGroupsPerDistribution = z.infer<
  typeof TooManyOriginGroupsPerDistributionSchema
>

export const TooManyCacheBehaviorsSchema = z.any()

export type TooManyCacheBehaviors = z.infer<typeof TooManyCacheBehaviorsSchema>

export const TooManyCookieNamesInWhiteListSchema = z.any()

export type TooManyCookieNamesInWhiteList = z.infer<typeof TooManyCookieNamesInWhiteListSchema>

export const InvalidForwardCookiesSchema = z.any()

export type InvalidForwardCookies = z.infer<typeof InvalidForwardCookiesSchema>

export const TooManyHeadersInForwardedValuesSchema = z.any()

export type TooManyHeadersInForwardedValues = z.infer<typeof TooManyHeadersInForwardedValuesSchema>

export const InvalidHeadersForS3OriginSchema = z.any()

export type InvalidHeadersForS3Origin = z.infer<typeof InvalidHeadersForS3OriginSchema>

export const InconsistentQuantitiesSchema = z.any()

export type InconsistentQuantities = z.infer<typeof InconsistentQuantitiesSchema>

export const TooManyCertificatesSchema = z.any()

export type TooManyCertificates = z.infer<typeof TooManyCertificatesSchema>

export const InvalidLocationCodeSchema = z.any()

export type InvalidLocationCode = z.infer<typeof InvalidLocationCodeSchema>

export const InvalidGeoRestrictionParameterSchema = z.any()

export type InvalidGeoRestrictionParameter = z.infer<typeof InvalidGeoRestrictionParameterSchema>

export const InvalidProtocolSettingsSchema = z.any()

export type InvalidProtocolSettings = z.infer<typeof InvalidProtocolSettingsSchema>

export const InvalidTTLOrderSchema = z.any()

export type InvalidTTLOrder = z.infer<typeof InvalidTTLOrderSchema>

export const InvalidWebACLIdSchema = z.any()

export type InvalidWebACLId = z.infer<typeof InvalidWebACLIdSchema>

export const TooManyOriginCustomHeadersSchema = z.any()

export type TooManyOriginCustomHeaders = z.infer<typeof TooManyOriginCustomHeadersSchema>

export const TooManyQueryStringParametersSchema = z.any()

export type TooManyQueryStringParameters = z.infer<typeof TooManyQueryStringParametersSchema>

export const InvalidQueryStringParametersSchema = z.any()

export type InvalidQueryStringParameters = z.infer<typeof InvalidQueryStringParametersSchema>

export const TooManyDistributionsWithLambdaAssociationsSchema = z.any()

export type TooManyDistributionsWithLambdaAssociations = z.infer<
  typeof TooManyDistributionsWithLambdaAssociationsSchema
>

export const TooManyDistributionsWithSingleFunctionARNSchema = z.any()

export type TooManyDistributionsWithSingleFunctionARN = z.infer<
  typeof TooManyDistributionsWithSingleFunctionARNSchema
>

export const TooManyLambdaFunctionAssociationsSchema = z.any()

export type TooManyLambdaFunctionAssociations = z.infer<
  typeof TooManyLambdaFunctionAssociationsSchema
>

export const InvalidLambdaFunctionAssociationSchema = z.any()

export type InvalidLambdaFunctionAssociation = z.infer<
  typeof InvalidLambdaFunctionAssociationSchema
>

export const TooManyDistributionsWithFunctionAssociationsSchema = z.any()

export type TooManyDistributionsWithFunctionAssociations = z.infer<
  typeof TooManyDistributionsWithFunctionAssociationsSchema
>

export const TooManyFunctionAssociationsSchema = z.any()

export type TooManyFunctionAssociations = z.infer<typeof TooManyFunctionAssociationsSchema>

export const InvalidFunctionAssociationSchema = z.any()

export type InvalidFunctionAssociation = z.infer<typeof InvalidFunctionAssociationSchema>

export const InvalidOriginReadTimeoutSchema = z.any()

export type InvalidOriginReadTimeout = z.infer<typeof InvalidOriginReadTimeoutSchema>

export const InvalidOriginKeepaliveTimeoutSchema = z.any()

export type InvalidOriginKeepaliveTimeout = z.infer<typeof InvalidOriginKeepaliveTimeoutSchema>

export const NoSuchFieldLevelEncryptionConfigSchema = z.any()

export type NoSuchFieldLevelEncryptionConfig = z.infer<
  typeof NoSuchFieldLevelEncryptionConfigSchema
>

export const IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema = z.any()

export type IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior = z.infer<
  typeof IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema
>

export const TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema = z.any()

export type TooManyDistributionsAssociatedToFieldLevelEncryptionConfig = z.infer<
  typeof TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema
>

export const NoSuchCachePolicySchema = z.any()

export type NoSuchCachePolicy = z.infer<typeof NoSuchCachePolicySchema>

export const TooManyDistributionsAssociatedToCachePolicySchema = z.any()

export type TooManyDistributionsAssociatedToCachePolicy = z.infer<
  typeof TooManyDistributionsAssociatedToCachePolicySchema
>

export const TooManyDistributionsAssociatedToOriginAccessControlSchema = z.any()

export type TooManyDistributionsAssociatedToOriginAccessControl = z.infer<
  typeof TooManyDistributionsAssociatedToOriginAccessControlSchema
>

export const NoSuchResponseHeadersPolicySchema = z.any()

export type NoSuchResponseHeadersPolicy = z.infer<typeof NoSuchResponseHeadersPolicySchema>

export const TooManyDistributionsAssociatedToResponseHeadersPolicySchema = z.any()

export type TooManyDistributionsAssociatedToResponseHeadersPolicy = z.infer<
  typeof TooManyDistributionsAssociatedToResponseHeadersPolicySchema
>

export const NoSuchOriginRequestPolicySchema = z.any()

export type NoSuchOriginRequestPolicy = z.infer<typeof NoSuchOriginRequestPolicySchema>

export const TooManyDistributionsAssociatedToOriginRequestPolicySchema = z.any()

export type TooManyDistributionsAssociatedToOriginRequestPolicy = z.infer<
  typeof TooManyDistributionsAssociatedToOriginRequestPolicySchema
>

export const TooManyDistributionsAssociatedToKeyGroupSchema = z.any()

export type TooManyDistributionsAssociatedToKeyGroup = z.infer<
  typeof TooManyDistributionsAssociatedToKeyGroupSchema
>

export const TooManyKeyGroupsAssociatedToDistributionSchema = z.any()

export type TooManyKeyGroupsAssociatedToDistribution = z.infer<
  typeof TooManyKeyGroupsAssociatedToDistributionSchema
>

export const TrustedKeyGroupDoesNotExistSchema = z.any()

export type TrustedKeyGroupDoesNotExist = z.infer<typeof TrustedKeyGroupDoesNotExistSchema>

export const NoSuchRealtimeLogConfigSchema = z.any()

export type NoSuchRealtimeLogConfig = z.infer<typeof NoSuchRealtimeLogConfigSchema>

export const RealtimeLogConfigOwnerMismatchSchema = z.any()

export type RealtimeLogConfigOwnerMismatch = z.infer<typeof RealtimeLogConfigOwnerMismatchSchema>

export const CachePolicyHeaderBehaviorSchema = z.enum(['none', 'whitelist'])

export type CachePolicyHeaderBehavior = z.infer<typeof CachePolicyHeaderBehaviorSchema>

export const CachePolicyHeadersConfigSchema = z
  .object({
    HeaderBehavior: z.intersection(
      CachePolicyHeaderBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines whether any HTTP headers are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No HTTP headers are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any headers that are listed in an <code>OriginRequestPolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the HTTP headers that are listed in the <code>Headers</code> type are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> </ul>',
        }),
    ),
    Headers: HeadersSchema.exactOptional(),
  })
  .meta({
    description:
      'An object that determines whether any HTTP headers (and if so, which headers) are included in the cache key and in requests that CloudFront sends to the origin.',
  })

export type CachePolicyHeadersConfig = z.infer<typeof CachePolicyHeadersConfigSchema>

export const CachePolicyCookieBehaviorSchema = z.enum(['none', 'whitelist', 'allExcept', 'all'])

export type CachePolicyCookieBehavior = z.infer<typeof CachePolicyCookieBehaviorSchema>

export const CachePolicyCookiesConfigSchema = z
  .object({
    CookieBehavior: z.intersection(
      CachePolicyCookieBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines whether any cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No cookies in viewer requests are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any cookies that are listed in an <code>OriginRequestPolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the cookies in viewer requests that are listed in the <code>CookieNames</code> type are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those that are listed in the <code>CookieNames</code> type, which are not included.</p> </li> <li> <p> <code>all</code> – All cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> </ul>',
        }),
    ),
    Cookies: CookieNamesSchema.exactOptional(),
  })
  .meta({
    description:
      'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in the cache key and in requests that CloudFront sends to the origin.',
  })

export type CachePolicyCookiesConfig = z.infer<typeof CachePolicyCookiesConfigSchema>

export const CachePolicyQueryStringBehaviorSchema = z.enum([
  'none',
  'whitelist',
  'allExcept',
  'all',
])

export type CachePolicyQueryStringBehavior = z.infer<typeof CachePolicyQueryStringBehaviorSchema>

export const QueryStringNamesListSchema = z.array(z.intersection(StringSchema, z.any()))

export type QueryStringNamesList = z.infer<typeof QueryStringNamesListSchema>

export const QueryStringNamesSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'The number of query string names in the <code>Items</code> list.' }),
    ),
    Items: z
      .intersection(
        QueryStringNamesListSchema,
        z.any().meta({ description: 'A list of query string names.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a list of query string names.' })

export type QueryStringNames = z.infer<typeof QueryStringNamesSchema>

export const CachePolicyQueryStringsConfigSchema = z
  .object({
    QueryStringBehavior: z.intersection(
      CachePolicyQueryStringBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines whether any URL query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No query strings in viewer requests are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any query strings that are listed in an <code>OriginRequestPolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the query strings in viewer requests that are listed in the <code>QueryStringNames</code> type are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin, <i> <b>except</b> </i> those that are listed in the <code>QueryStringNames</code> type, which are not included.</p> </li> <li> <p> <code>all</code> – All query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> </ul>',
        }),
    ),
    QueryStrings: z
      .intersection(
        QueryStringNamesSchema,
        z
          .any()
          .meta({
            description:
              'Contains the specific query strings in viewer requests that either <i> <b>are</b> </i> or <i> <b>are not</b> </i> included in the cache key and in requests that CloudFront sends to the origin. The behavior depends on whether the <code>QueryStringBehavior</code> field in the <code>CachePolicyQueryStringsConfig</code> type is set to <code>whitelist</code> (the listed query strings <i> <b>are</b> </i> included) or <code>allExcept</code> (the listed query strings <i> <b>are not</b> </i> included, but all other query strings are).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in the cache key and in requests that CloudFront sends to the origin.',
  })

export type CachePolicyQueryStringsConfig = z.infer<typeof CachePolicyQueryStringsConfigSchema>

export const ParametersInCacheKeyAndForwardedToOriginSchema = z
  .object({
    EnableAcceptEncodingGzip: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>A flag that can affect whether the <code>Accept-Encoding</code> HTTP header is included in the cache key and included in requests that CloudFront sends to the origin.</p> <p>This field is related to the <code>EnableAcceptEncodingBrotli</code> field. If one or both of these fields is <code>true</code> <i>and</i> the viewer request includes the <code>Accept-Encoding</code> header, then CloudFront does the following:</p> <ul> <li> <p>Normalizes the value of the viewer's <code>Accept-Encoding</code> header</p> </li> <li> <p>Includes the normalized header in the cache key</p> </li> <li> <p>Includes the normalized header in the request to the origin, if a request is necessary</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects\">Compression support</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you set this value to <code>true</code>, and this cache behavior also has an origin request policy attached, do not include the <code>Accept-Encoding</code> header in the origin request policy. CloudFront always includes the <code>Accept-Encoding</code> header in origin requests when the value of this field is <code>true</code>, so including this header in an origin request policy has no effect.</p> <p>If both of these fields are <code>false</code>, then CloudFront treats the <code>Accept-Encoding</code> header the same as any other HTTP header in the viewer request. By default, it's not included in the cache key and it's not included in origin requests. In this case, you can manually add <code>Accept-Encoding</code> to the headers whitelist like any other HTTP header.</p>",
        }),
    ),
    EnableAcceptEncodingBrotli: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>A flag that can affect whether the <code>Accept-Encoding</code> HTTP header is included in the cache key and included in requests that CloudFront sends to the origin.</p> <p>This field is related to the <code>EnableAcceptEncodingGzip</code> field. If one or both of these fields is <code>true</code> <i>and</i> the viewer request includes the <code>Accept-Encoding</code> header, then CloudFront does the following:</p> <ul> <li> <p>Normalizes the value of the viewer's <code>Accept-Encoding</code> header</p> </li> <li> <p>Includes the normalized header in the cache key</p> </li> <li> <p>Includes the normalized header in the request to the origin, if a request is necessary</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects\">Compression support</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you set this value to <code>true</code>, and this cache behavior also has an origin request policy attached, do not include the <code>Accept-Encoding</code> header in the origin request policy. CloudFront always includes the <code>Accept-Encoding</code> header in origin requests when the value of this field is <code>true</code>, so including this header in an origin request policy has no effect.</p> <p>If both of these fields are <code>false</code>, then CloudFront treats the <code>Accept-Encoding</code> header the same as any other HTTP header in the viewer request. By default, it's not included in the cache key and it's not included in origin requests. In this case, you can manually add <code>Accept-Encoding</code> to the headers whitelist like any other HTTP header.</p>",
          }),
      )
      .exactOptional(),
    HeadersConfig: z.intersection(
      CachePolicyHeadersConfigSchema,
      z
        .any()
        .meta({
          description:
            'An object that determines whether any HTTP headers (and if so, which headers) are included in the cache key and in requests that CloudFront sends to the origin.',
        }),
    ),
    CookiesConfig: z.intersection(
      CachePolicyCookiesConfigSchema,
      z
        .any()
        .meta({
          description:
            'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in the cache key and in requests that CloudFront sends to the origin.',
        }),
    ),
    QueryStringsConfig: z.intersection(
      CachePolicyQueryStringsConfigSchema,
      z
        .any()
        .meta({
          description:
            'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in the cache key and in requests that CloudFront sends to the origin.',
        }),
    ),
  })
  .meta({
    description:
      "<p>This object determines the values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find an object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
  })

export type ParametersInCacheKeyAndForwardedToOrigin = z.infer<
  typeof ParametersInCacheKeyAndForwardedToOriginSchema
>

export const CachePolicyConfigSchema = z
  .object({
    Comment: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A comment to describe the cache policy. The comment cannot be longer than 128 characters.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A unique name to identify the cache policy.' }),
    ),
    DefaultTTL: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>The default amount of time, in seconds, that you want objects to stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. CloudFront uses this value as the object\'s time to live (TTL) only when the origin does <i>not</i> send <code>Cache-Control</code> or <code>Expires</code> headers with the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default value for this field is 86400 seconds (one day). If the value of <code>MinTTL</code> is more than 86400 seconds, then the default value for this field is the same as the value of <code>MinTTL</code>.</p>',
          }),
      )
      .exactOptional(),
    MaxTTL: z
      .intersection(
        LongSchema,
        z
          .any()
          .meta({
            description:
              '<p>The maximum amount of time, in seconds, that objects stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. CloudFront uses this value only when the origin sends <code>Cache-Control</code> or <code>Expires</code> headers with the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default value for this field is 31536000 seconds (one year). If the value of <code>MinTTL</code> or <code>DefaultTTL</code> is more than 31536000 seconds, then the default value for this field is the same as the value of <code>DefaultTTL</code>.</p>',
          }),
      )
      .exactOptional(),
    MinTTL: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The minimum amount of time, in seconds, that you want objects to stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        }),
    ),
    ParametersInCacheKeyAndForwardedToOrigin: z
      .intersection(
        ParametersInCacheKeyAndForwardedToOriginSchema,
        z
          .any()
          .meta({
            description:
              'The HTTP headers, cookies, and URL query strings to include in the cache key. The values included in the cache key are also included in requests that CloudFront sends to the origin.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "<p>A cache policy configuration.</p> <p>This configuration determines the following:</p> <ul> <li> <p>The values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> </li> <li> <p>The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.</p> </li> </ul> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find a valid object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
  })

export type CachePolicyConfig = z.infer<typeof CachePolicyConfigSchema>

export const CachePolicySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the cache policy.' }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when the cache policy was last modified.' }),
    ),
    CachePolicyConfig: z.intersection(
      CachePolicyConfigSchema,
      z.any().meta({ description: 'The cache policy configuration.' }),
    ),
  })
  .meta({
    description:
      "<p>A cache policy.</p> <p>When it's attached to a cache behavior, the cache policy determines the following:</p> <ul> <li> <p>The values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> </li> <li> <p>The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.</p> </li> </ul> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find a valid object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
  })

export type CachePolicy = z.infer<typeof CachePolicySchema>

export const CreateCachePolicyResultSchema = z.object({
  CachePolicy: z
    .intersection(CachePolicySchema, z.any().meta({ description: 'A cache policy.' }))
    .exactOptional(),
})

export type CreateCachePolicyResult = z.infer<typeof CreateCachePolicyResultSchema>

export const CachePolicyAlreadyExistsSchema = z.any()

export type CachePolicyAlreadyExists = z.infer<typeof CachePolicyAlreadyExistsSchema>

export const TooManyCachePoliciesSchema = z.any()

export type TooManyCachePolicies = z.infer<typeof TooManyCachePoliciesSchema>

export const TooManyHeadersInCachePolicySchema = z.any()

export type TooManyHeadersInCachePolicy = z.infer<typeof TooManyHeadersInCachePolicySchema>

export const TooManyCookiesInCachePolicySchema = z.any()

export type TooManyCookiesInCachePolicy = z.infer<typeof TooManyCookiesInCachePolicySchema>

export const TooManyQueryStringsInCachePolicySchema = z.any()

export type TooManyQueryStringsInCachePolicy = z.infer<
  typeof TooManyQueryStringsInCachePolicySchema
>

export const CloudFrontOriginAccessIdentityConfigSchema = z
  .object({
    CallerReference: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A unique value (for example, a date-time stamp) that ensures that the request can't be replayed.</p> <p>If the value of <code>CallerReference</code> is new (regardless of the content of the <code>CloudFrontOriginAccessIdentityConfig</code> object), a new origin access identity is created.</p> <p>If the <code>CallerReference</code> is a value already sent in a previous identity request, and the content of the <code>CloudFrontOriginAccessIdentityConfig</code> is identical to the original request (ignoring white space), the response includes the same information returned to the original request.</p> <p>If the <code>CallerReference</code> is a value you already sent in a previous request to create an identity, but the content of the <code>CloudFrontOriginAccessIdentityConfig</code> is different from the original request, CloudFront returns a <code>CloudFrontOriginAccessIdentityAlreadyExists</code> error. </p>",
        }),
    ),
    Comment: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'A comment to describe the origin access identity. The comment cannot be longer than 128 characters.',
        }),
    ),
  })
  .meta({
    description:
      'Origin access identity configuration. Send a <code>GET</code> request to the <code>/<i>CloudFront API version</i>/CloudFront/identity ID/config</code> resource.',
  })

export type CloudFrontOriginAccessIdentityConfig = z.infer<
  typeof CloudFrontOriginAccessIdentityConfigSchema
>

export const CloudFrontOriginAccessIdentitySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID for the origin access identity, for example, <code>E74FTE3AJFJ256A</code>. ',
        }),
    ),
    S3CanonicalUserId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 canonical user ID for the origin access identity, used when giving the origin access identity read permission to an object in Amazon S3.',
        }),
    ),
    CloudFrontOriginAccessIdentityConfig: z
      .intersection(
        CloudFrontOriginAccessIdentityConfigSchema,
        z.any().meta({ description: 'The current configuration information for the identity.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'CloudFront origin access identity.' })

export type CloudFrontOriginAccessIdentity = z.infer<typeof CloudFrontOriginAccessIdentitySchema>

export const CreateCloudFrontOriginAccessIdentityResultSchema = z
  .object({
    CloudFrontOriginAccessIdentity: z
      .intersection(
        CloudFrontOriginAccessIdentitySchema,
        z.any().meta({ description: "The origin access identity's information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type CreateCloudFrontOriginAccessIdentityResult = z.infer<
  typeof CreateCloudFrontOriginAccessIdentityResultSchema
>

export const CloudFrontOriginAccessIdentityAlreadyExistsSchema = z.any()

export type CloudFrontOriginAccessIdentityAlreadyExists = z.infer<
  typeof CloudFrontOriginAccessIdentityAlreadyExistsSchema
>

export const TooManyCloudFrontOriginAccessIdentitiesSchema = z.any()

export type TooManyCloudFrontOriginAccessIdentities = z.infer<
  typeof TooManyCloudFrontOriginAccessIdentitiesSchema
>

export const StagingDistributionDnsNameListSchema = z.array(z.intersection(StringSchema, z.any()))

export type StagingDistributionDnsNameList = z.infer<typeof StagingDistributionDnsNameListSchema>

export const StagingDistributionDnsNamesSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The number of CloudFront domain names in your staging distribution.',
        }),
    ),
    Items: z
      .intersection(
        StagingDistributionDnsNameListSchema,
        z.any().meta({ description: 'The CloudFront domain name of the staging distribution.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The CloudFront domain name of the staging distribution.' })

export type StagingDistributionDnsNames = z.infer<typeof StagingDistributionDnsNamesSchema>

export const FloatSchema = z.float32()

export type Float = z.infer<typeof FloatSchema>

export const SessionStickinessConfigSchema = z
  .object({
    IdleTTL: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>The amount of time after which you want sessions to cease if no requests are received. Allowed values are 300–3600 seconds (5–60 minutes).</p> <p>The value must be less than or equal to <code>MaximumTTL</code>.</p>',
        }),
    ),
    MaximumTTL: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            '<p>The maximum amount of time to consider requests from the viewer as being part of the same session. Allowed values are 300–3600 seconds (5–60 minutes).</p> <p>The value must be less than or equal to <code>IdleTTL</code>.</p>',
        }),
    ),
  })
  .meta({
    description:
      "Session stickiness provides the ability to define multiple requests from a single viewer as a single session. This prevents the potentially inconsistent experience of sending some of a given user's requests to your staging distribution, while others are sent to your primary distribution. Define the session duration using TTL values.",
  })

export type SessionStickinessConfig = z.infer<typeof SessionStickinessConfigSchema>

export const ContinuousDeploymentSingleWeightConfigSchema = z
  .object({
    Weight: z.intersection(
      FloatSchema,
      z
        .any()
        .meta({
          description:
            'The percentage of traffic to send to a staging distribution, expressed as a decimal number between 0 and .15.',
        }),
    ),
    SessionStickinessConfig: SessionStickinessConfigSchema.exactOptional(),
  })
  .meta({ description: 'Contains the percentage of traffic to send to a staging distribution.' })

export type ContinuousDeploymentSingleWeightConfig = z.infer<
  typeof ContinuousDeploymentSingleWeightConfigSchema
>

export const ContinuousDeploymentSingleHeaderConfigSchema = z
  .object({
    Header: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The request header name that you want CloudFront to send to your staging distribution. The header must contain the prefix <code>aws-cf-cd-</code>.',
        }),
    ),
    Value: z.intersection(StringSchema, z.any().meta({ description: 'The request header value.' })),
  })
  .meta({
    description:
      'This configuration determines which HTTP requests are sent to the staging distribution. If the HTTP request contains a header and value that matches what you specify here, the request is sent to the staging distribution. Otherwise the request is sent to the primary distribution.',
  })

export type ContinuousDeploymentSingleHeaderConfig = z.infer<
  typeof ContinuousDeploymentSingleHeaderConfigSchema
>

export const ContinuousDeploymentPolicyTypeSchema = z.enum(['SingleWeight', 'SingleHeader'])

export type ContinuousDeploymentPolicyType = z.infer<typeof ContinuousDeploymentPolicyTypeSchema>

export const TrafficConfigSchema = z
  .object({
    SingleWeightConfig: z
      .intersection(
        ContinuousDeploymentSingleWeightConfigSchema,
        z
          .any()
          .meta({
            description: 'Contains the percentage of traffic to send to the staging distribution.',
          }),
      )
      .exactOptional(),
    SingleHeaderConfig: z
      .intersection(
        ContinuousDeploymentSingleHeaderConfigSchema,
        z
          .any()
          .meta({
            description: 'Determines which HTTP requests are sent to the staging distribution.',
          }),
      )
      .exactOptional(),
    Type: z.intersection(
      ContinuousDeploymentPolicyTypeSchema,
      z.any().meta({ description: 'The type of traffic configuration.' }),
    ),
  })
  .meta({ description: 'The traffic configuration of your continuous deployment.' })

export type TrafficConfig = z.infer<typeof TrafficConfigSchema>

export const ContinuousDeploymentPolicyConfigSchema = z
  .object({
    StagingDistributionDnsNames: z.intersection(
      StagingDistributionDnsNamesSchema,
      z
        .any()
        .meta({
          description:
            'The CloudFront domain name of the staging distribution. For example: <code>d111111abcdef8.cloudfront.net</code>.',
        }),
    ),
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that indicates whether this continuous deployment policy is enabled (in effect). When this value is <code>true</code>, this policy is enabled and in effect. When this value is <code>false</code>, this policy is not enabled and has no effect.',
        }),
    ),
    TrafficConfig: z
      .intersection(
        TrafficConfigSchema,
        z
          .any()
          .meta({
            description:
              'Contains the parameters for routing production traffic from your primary to staging distributions.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains the configuration for a continuous deployment policy.' })

export type ContinuousDeploymentPolicyConfig = z.infer<
  typeof ContinuousDeploymentPolicyConfigSchema
>

export const ContinuousDeploymentPolicySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the continuous deployment policy.' }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time the continuous deployment policy was last modified.',
        }),
    ),
    ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfigSchema,
  })
  .meta({ description: 'A continuous deployment policy.' })

export type ContinuousDeploymentPolicy = z.infer<typeof ContinuousDeploymentPolicySchema>

export const CreateContinuousDeploymentPolicyResultSchema = z.object({
  ContinuousDeploymentPolicy: z
    .intersection(
      ContinuousDeploymentPolicySchema,
      z.any().meta({ description: 'A continuous deployment policy.' }),
    )
    .exactOptional(),
})

export type CreateContinuousDeploymentPolicyResult = z.infer<
  typeof CreateContinuousDeploymentPolicyResultSchema
>

export const ContinuousDeploymentPolicyAlreadyExistsSchema = z.any()

export type ContinuousDeploymentPolicyAlreadyExists = z.infer<
  typeof ContinuousDeploymentPolicyAlreadyExistsSchema
>

export const TooManyContinuousDeploymentPoliciesSchema = z.any()

export type TooManyContinuousDeploymentPolicies = z.infer<
  typeof TooManyContinuousDeploymentPoliciesSchema
>

export const StagingDistributionInUseSchema = z.any()

export type StagingDistributionInUse = z.infer<typeof StagingDistributionInUseSchema>

export const CreateDistributionResultSchema = z
  .object({
    Distribution: z
      .intersection(
        DistributionSchema,
        z.any().meta({ description: "The distribution's information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type CreateDistributionResult = z.infer<typeof CreateDistributionResultSchema>

export const IllegalOriginAccessConfigurationSchema = z.any()

export type IllegalOriginAccessConfiguration = z.infer<
  typeof IllegalOriginAccessConfigurationSchema
>

export const ContinuousDeploymentPolicyInUseSchema = z.any()

export type ContinuousDeploymentPolicyInUse = z.infer<typeof ContinuousDeploymentPolicyInUseSchema>

export const NoSuchContinuousDeploymentPolicySchema = z.any()

export type NoSuchContinuousDeploymentPolicy = z.infer<
  typeof NoSuchContinuousDeploymentPolicySchema
>

export const InvalidDomainNameForOriginAccessControlSchema = z.any()

export type InvalidDomainNameForOriginAccessControl = z.infer<
  typeof InvalidDomainNameForOriginAccessControlSchema
>

export const CreateDistributionWithTagsResultSchema = z
  .object({
    Distribution: z
      .intersection(
        DistributionSchema,
        z.any().meta({ description: "The distribution's information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type CreateDistributionWithTagsResult = z.infer<
  typeof CreateDistributionWithTagsResultSchema
>

export const TagKeySchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(1)
  .max(128)
  .meta({
    description:
      '<p>A string that contains <code>Tag</code> key.</p> <p>The string length should be between 1 and 128 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
  })

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z
  .string()
  .regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .min(0)
  .max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z
        .any()
        .meta({
          description:
            '<p>A string that contains <code>Tag</code> key.</p> <p>The string length should be between 1 and 128 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
        }),
    ),
    Value: z
      .intersection(
        TagValueSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that contains an optional <code>Tag</code> value.</p> <p>The string length should be between 0 and 256 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'A complex type that contains <code>Tag</code> key and <code>Tag</code> value.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagListSchema = z.array(z.intersection(TagSchema, z.any()))

export type TagList = z.infer<typeof TagListSchema>

export const TagsSchema = z
  .object({
    Items: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'A complex type that contains <code>Tag</code> elements.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains zero or more <code>Tag</code> elements.' })

export type Tags = z.infer<typeof TagsSchema>

export const InvalidTaggingSchema = z.any()

export type InvalidTagging = z.infer<typeof InvalidTaggingSchema>

export const QueryArgProfileSchema = z
  .object({
    QueryArg: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Query argument for field-level encryption query argument-profile mapping.',
        }),
    ),
    ProfileId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'ID of profile to use for field-level encryption query argument-profile mapping',
        }),
    ),
  })
  .meta({ description: 'Query argument-profile mapping for field-level encryption.' })

export type QueryArgProfile = z.infer<typeof QueryArgProfileSchema>

export const QueryArgProfileListSchema = z.array(z.intersection(QueryArgProfileSchema, z.any()))

export type QueryArgProfileList = z.infer<typeof QueryArgProfileListSchema>

export const QueryArgProfilesSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Number of profiles for query argument-profile mapping for field-level encryption.',
        }),
    ),
    Items: z
      .intersection(
        QueryArgProfileListSchema,
        z
          .any()
          .meta({
            description:
              'Number of items for query argument-profile mapping for field-level encryption.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Query argument-profile mapping for field-level encryption.' })

export type QueryArgProfiles = z.infer<typeof QueryArgProfilesSchema>

export const QueryArgProfileConfigSchema = z
  .object({
    ForwardWhenQueryArgProfileIsUnknown: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Flag to set if you want a request to be forwarded to the origin even if the profile specified by the field-level encryption query argument, fle-profile, is unknown.',
        }),
    ),
    QueryArgProfiles: z
      .intersection(
        QueryArgProfilesSchema,
        z
          .any()
          .meta({
            description:
              'Profiles specified for query argument-profile mapping for field-level encryption.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'Configuration for query argument-profile mapping for field-level encryption.',
  })

export type QueryArgProfileConfig = z.infer<typeof QueryArgProfileConfigSchema>

export const FormatSchema = z.literal('URLEncoded')

export type Format = z.infer<typeof FormatSchema>

export const ContentTypeProfileSchema = z
  .object({
    Format: z.intersection(
      FormatSchema,
      z
        .any()
        .meta({
          description: 'The format for a field-level encryption content type-profile mapping.',
        }),
    ),
    ProfileId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The profile ID for a field-level encryption content type-profile mapping.',
          }),
      )
      .exactOptional(),
    ContentType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The content type for a field-level encryption content type-profile mapping.',
        }),
    ),
  })
  .meta({ description: 'A field-level encryption content type profile.' })

export type ContentTypeProfile = z.infer<typeof ContentTypeProfileSchema>

export const ContentTypeProfileListSchema = z.array(
  z.intersection(ContentTypeProfileSchema, z.any()),
)

export type ContentTypeProfileList = z.infer<typeof ContentTypeProfileListSchema>

export const ContentTypeProfilesSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The number of field-level encryption content type-profile mappings.',
        }),
    ),
    Items: z
      .intersection(
        ContentTypeProfileListSchema,
        z
          .any()
          .meta({ description: 'Items in a field-level encryption content type-profile mapping.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Field-level encryption content type-profile.' })

export type ContentTypeProfiles = z.infer<typeof ContentTypeProfilesSchema>

export const ContentTypeProfileConfigSchema = z
  .object({
    ForwardWhenContentTypeIsUnknown: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'The setting in a field-level encryption content type-profile mapping that specifies what to do when an unknown content type is provided for the profile. If true, content is forwarded without being encrypted when the content type is unknown. If false (the default), an error is returned when the content type is unknown.',
        }),
    ),
    ContentTypeProfiles: z
      .intersection(
        ContentTypeProfilesSchema,
        z
          .any()
          .meta({
            description: 'The configuration for a field-level encryption content type-profile.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description: 'The configuration for a field-level encryption content type-profile mapping.',
  })

export type ContentTypeProfileConfig = z.infer<typeof ContentTypeProfileConfigSchema>

export const FieldLevelEncryptionConfigSchema = z
  .object({
    CallerReference: z.intersection(
      StringSchema,
      z.any().meta({ description: "A unique number that ensures the request can't be replayed." }),
    ),
    Comment: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional comment about the configuration. The comment cannot be longer than 128 characters.',
          }),
      )
      .exactOptional(),
    QueryArgProfileConfig: z
      .intersection(
        QueryArgProfileConfigSchema,
        z
          .any()
          .meta({
            description:
              "A complex data type that specifies when to forward content if a profile isn't found and the profile that can be provided as a query argument in a request.",
          }),
      )
      .exactOptional(),
    ContentTypeProfileConfig: z
      .intersection(
        ContentTypeProfileConfigSchema,
        z
          .any()
          .meta({
            description:
              "A complex data type that specifies when to forward content if a content type isn't recognized and profiles to use as by default in a request if a query argument doesn't specify a profile to use.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex data type that includes the profile configurations specified for field-level encryption.',
  })

export type FieldLevelEncryptionConfig = z.infer<typeof FieldLevelEncryptionConfigSchema>

export const FieldLevelEncryptionSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The configuration ID for a field-level encryption configuration which includes a set of profiles that specify certain selected data fields to be encrypted by specific public keys.',
        }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The last time the field-level encryption configuration was changed.',
        }),
    ),
    FieldLevelEncryptionConfig: z.intersection(
      FieldLevelEncryptionConfigSchema,
      z
        .any()
        .meta({
          description:
            'A complex data type that includes the profile configurations specified for field-level encryption.',
        }),
    ),
  })
  .meta({
    description:
      'A complex data type that includes the profile configurations and other options specified for field-level encryption.',
  })

export type FieldLevelEncryption = z.infer<typeof FieldLevelEncryptionSchema>

export const CreateFieldLevelEncryptionConfigResultSchema = z.object({
  FieldLevelEncryption: z
    .intersection(
      FieldLevelEncryptionSchema,
      z
        .any()
        .meta({
          description: 'Returned when you create a new field-level encryption configuration.',
        }),
    )
    .exactOptional(),
})

export type CreateFieldLevelEncryptionConfigResult = z.infer<
  typeof CreateFieldLevelEncryptionConfigResultSchema
>

export const NoSuchFieldLevelEncryptionProfileSchema = z.any()

export type NoSuchFieldLevelEncryptionProfile = z.infer<
  typeof NoSuchFieldLevelEncryptionProfileSchema
>

export const FieldLevelEncryptionConfigAlreadyExistsSchema = z.any()

export type FieldLevelEncryptionConfigAlreadyExists = z.infer<
  typeof FieldLevelEncryptionConfigAlreadyExistsSchema
>

export const TooManyFieldLevelEncryptionConfigsSchema = z.any()

export type TooManyFieldLevelEncryptionConfigs = z.infer<
  typeof TooManyFieldLevelEncryptionConfigsSchema
>

export const TooManyFieldLevelEncryptionQueryArgProfilesSchema = z.any()

export type TooManyFieldLevelEncryptionQueryArgProfiles = z.infer<
  typeof TooManyFieldLevelEncryptionQueryArgProfilesSchema
>

export const TooManyFieldLevelEncryptionContentTypeProfilesSchema = z.any()

export type TooManyFieldLevelEncryptionContentTypeProfiles = z.infer<
  typeof TooManyFieldLevelEncryptionContentTypeProfilesSchema
>

export const QueryArgProfileEmptySchema = z.any()

export type QueryArgProfileEmpty = z.infer<typeof QueryArgProfileEmptySchema>

export const FieldPatternListSchema = z.array(z.intersection(StringSchema, z.any()))

export type FieldPatternList = z.infer<typeof FieldPatternListSchema>

export const FieldPatternsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of field-level encryption field patterns.' }),
    ),
    Items: z
      .intersection(
        FieldPatternListSchema,
        z.any().meta({ description: 'An array of the field-level encryption field patterns.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex data type that includes the field patterns to match for field-level encryption.',
  })

export type FieldPatterns = z.infer<typeof FieldPatternsSchema>

export const EncryptionEntitySchema = z
  .object({
    PublicKeyId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The public key associated with a set of field-level encryption patterns, to be used when encrypting the fields that match the patterns.',
        }),
    ),
    ProviderId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The provider associated with the public key being used for encryption. This value must also be provided with the private key for applications to be able to decrypt data.',
        }),
    ),
    FieldPatterns: z.intersection(
      FieldPatternsSchema,
      z
        .any()
        .meta({
          description:
            "Field patterns in a field-level encryption content type profile specify the fields that you want to be encrypted. You can provide the full field name, or any beginning characters followed by a wildcard (*). You can't overlap field patterns. For example, you can't have both ABC* and AB*. Note that field patterns are case-sensitive.",
        }),
    ),
  })
  .meta({
    description:
      'Complex data type for field-level encryption profiles that includes the encryption key and field pattern specifications.',
  })

export type EncryptionEntity = z.infer<typeof EncryptionEntitySchema>

export const EncryptionEntityListSchema = z.array(z.intersection(EncryptionEntitySchema, z.any()))

export type EncryptionEntityList = z.infer<typeof EncryptionEntityListSchema>

export const EncryptionEntitiesSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'Number of field pattern items in a field-level encryption content type-profile mapping.',
        }),
    ),
    Items: z
      .intersection(
        EncryptionEntityListSchema,
        z
          .any()
          .meta({
            description:
              'An array of field patterns in a field-level encryption content type-profile mapping. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Complex data type for field-level encryption profiles that includes all of the encryption entities.',
  })

export type EncryptionEntities = z.infer<typeof EncryptionEntitiesSchema>

export const FieldLevelEncryptionProfileConfigSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Profile name for the field-level encryption profile.' }),
    ),
    CallerReference: z.intersection(
      StringSchema,
      z
        .any()
        .meta({ description: "A unique number that ensures that the request can't be replayed." }),
    ),
    Comment: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional comment for the field-level encryption profile. The comment cannot be longer than 128 characters.',
          }),
      )
      .exactOptional(),
    EncryptionEntities: z.intersection(
      EncryptionEntitiesSchema,
      z
        .any()
        .meta({
          description:
            'A complex data type of encryption entities for the field-level encryption profile that include the public key ID, provider, and field patterns for specifying which fields to encrypt with this key.',
        }),
    ),
  })
  .meta({ description: 'A complex data type of profiles for the field-level encryption.' })

export type FieldLevelEncryptionProfileConfig = z.infer<
  typeof FieldLevelEncryptionProfileConfigSchema
>

export const FieldLevelEncryptionProfileSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID for a field-level encryption profile configuration which includes a set of profiles that specify certain selected data fields to be encrypted by specific public keys.',
        }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The last time the field-level encryption profile was updated.' }),
    ),
    FieldLevelEncryptionProfileConfig: z.intersection(
      FieldLevelEncryptionProfileConfigSchema,
      z
        .any()
        .meta({
          description:
            'A complex data type that includes the profile name and the encryption entities for the field-level encryption profile.',
        }),
    ),
  })
  .meta({ description: 'A complex data type for field-level encryption profiles.' })

export type FieldLevelEncryptionProfile = z.infer<typeof FieldLevelEncryptionProfileSchema>

export const CreateFieldLevelEncryptionProfileResultSchema = z.object({
  FieldLevelEncryptionProfile: z
    .intersection(
      FieldLevelEncryptionProfileSchema,
      z
        .any()
        .meta({ description: 'Returned when you create a new field-level encryption profile.' }),
    )
    .exactOptional(),
})

export type CreateFieldLevelEncryptionProfileResult = z.infer<
  typeof CreateFieldLevelEncryptionProfileResultSchema
>

export const NoSuchPublicKeySchema = z.any()

export type NoSuchPublicKey = z.infer<typeof NoSuchPublicKeySchema>

export const FieldLevelEncryptionProfileAlreadyExistsSchema = z.any()

export type FieldLevelEncryptionProfileAlreadyExists = z.infer<
  typeof FieldLevelEncryptionProfileAlreadyExistsSchema
>

export const FieldLevelEncryptionProfileSizeExceededSchema = z.any()

export type FieldLevelEncryptionProfileSizeExceeded = z.infer<
  typeof FieldLevelEncryptionProfileSizeExceededSchema
>

export const TooManyFieldLevelEncryptionProfilesSchema = z.any()

export type TooManyFieldLevelEncryptionProfiles = z.infer<
  typeof TooManyFieldLevelEncryptionProfilesSchema
>

export const TooManyFieldLevelEncryptionEncryptionEntitiesSchema = z.any()

export type TooManyFieldLevelEncryptionEncryptionEntities = z.infer<
  typeof TooManyFieldLevelEncryptionEncryptionEntitiesSchema
>

export const TooManyFieldLevelEncryptionFieldPatternsSchema = z.any()

export type TooManyFieldLevelEncryptionFieldPatterns = z.infer<
  typeof TooManyFieldLevelEncryptionFieldPatternsSchema
>

export const FunctionNameSchema = z
  .string()
  .regex(/^[a-zA-Z0-9-_]{1,64}$/)
  .min(1)
  .max(64)

export type FunctionName = z.infer<typeof FunctionNameSchema>

export const FunctionRuntimeSchema = z.enum(['cloudfront-js-1.0', 'cloudfront-js-2.0'])

export type FunctionRuntime = z.infer<typeof FunctionRuntimeSchema>

export const FunctionConfigSchema = z
  .object({
    Comment: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A comment to describe the function.' }),
    ),
    Runtime: z.intersection(
      FunctionRuntimeSchema,
      z.any().meta({ description: "The function's runtime environment verion." }),
    ),
  })
  .meta({ description: 'Contains configuration information about a CloudFront function.' })

export type FunctionConfig = z.infer<typeof FunctionConfigSchema>

export const FunctionStageSchema = z.enum(['DEVELOPMENT', 'LIVE'])

export type FunctionStage = z.infer<typeof FunctionStageSchema>

export const FunctionMetadataSchema = z
  .object({
    FunctionARN: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the function. The ARN uniquely identifies the function.',
        }),
    ),
    Stage: z
      .intersection(
        FunctionStageSchema,
        z
          .any()
          .meta({
            description:
              "<p>The stage that the function is in, either <code>DEVELOPMENT</code> or <code>LIVE</code>.</p> <p>When a function is in the <code>DEVELOPMENT</code> stage, you can test the function with <code>TestFunction</code>, and update it with <code>UpdateFunction</code>.</p> <p>When a function is in the <code>LIVE</code> stage, you can attach the function to a distribution's cache behavior, using the function's ARN.</p>",
          }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time when the function was created.' }),
      )
      .exactOptional(),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({ description: 'The date and time when the function was most recently updated.' }),
    ),
  })
  .meta({ description: 'Contains metadata about a CloudFront function.' })

export type FunctionMetadata = z.infer<typeof FunctionMetadataSchema>

export const FunctionSummarySchema = z
  .object({
    Name: z.intersection(
      FunctionNameSchema,
      z.any().meta({ description: 'The name of the CloudFront function.' }),
    ),
    Status: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'The status of the CloudFront function.' }),
      )
      .exactOptional(),
    FunctionConfig: z.intersection(
      FunctionConfigSchema,
      z
        .any()
        .meta({ description: 'Contains configuration information about a CloudFront function.' }),
    ),
    FunctionMetadata: z.intersection(
      FunctionMetadataSchema,
      z.any().meta({ description: 'Contains metadata about a CloudFront function.' }),
    ),
  })
  .meta({
    description: 'Contains configuration information and metadata about a CloudFront function.',
  })

export type FunctionSummary = z.infer<typeof FunctionSummarySchema>

export const CreateFunctionResultSchema = z.object({
  FunctionSummary: z
    .intersection(
      FunctionSummarySchema,
      z
        .any()
        .meta({
          description:
            'Contains configuration information and metadata about a CloudFront function.',
        }),
    )
    .exactOptional(),
})

export type CreateFunctionResult = z.infer<typeof CreateFunctionResultSchema>

export const TooManyFunctionsSchema = z.any()

export type TooManyFunctions = z.infer<typeof TooManyFunctionsSchema>

export const FunctionAlreadyExistsSchema = z.any()

export type FunctionAlreadyExists = z.infer<typeof FunctionAlreadyExistsSchema>

export const FunctionSizeLimitExceededSchema = z.any()

export type FunctionSizeLimitExceeded = z.infer<typeof FunctionSizeLimitExceededSchema>

export const UnsupportedOperationSchema = z.any()

export type UnsupportedOperation = z.infer<typeof UnsupportedOperationSchema>

export const PathListSchema = z.array(z.intersection(StringSchema, z.any()))

export type PathList = z.infer<typeof PathListSchema>

export const PathsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of invalidation paths specified for the objects that you want to invalidate.',
        }),
    ),
    Items: z
      .intersection(
        PathListSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains a list of the paths that you want to invalidate.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about the objects that you want to invalidate. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html#invalidation-specifying-objects">Specifying the Objects to Invalidate</a> in the <i>Amazon CloudFront Developer Guide</i>.',
  })

export type Paths = z.infer<typeof PathsSchema>

export const InvalidationBatchSchema = z
  .object({
    Paths: z.intersection(
      PathsSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about the objects that you want to invalidate. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html#invalidation-specifying-objects">Specifying the Objects to Invalidate</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        }),
    ),
    CallerReference: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A value that you specify to uniquely identify an invalidation request. CloudFront uses the value to prevent you from accidentally resubmitting an identical request. Whenever you create a new invalidation request, you must specify a new value for <code>CallerReference</code> and change other values in the request as applicable. One way to ensure that the value of <code>CallerReference</code> is unique is to use a <code>timestamp</code>, for example, <code>20120301090000</code>.</p> <p>If you make a second invalidation request with the same value for <code>CallerReference</code>, and if the rest of the request is the same, CloudFront doesn't create a new invalidation request. Instead, CloudFront returns information about the invalidation request that you previously created with the same <code>CallerReference</code>.</p> <p>If <code>CallerReference</code> is a value you already sent in a previous invalidation batch request but the content of any <code>Path</code> is different from the original request, CloudFront returns an <code>InvalidationBatchAlreadyExists</code> error.</p>",
        }),
    ),
  })
  .meta({ description: 'An invalidation batch.' })

export type InvalidationBatch = z.infer<typeof InvalidationBatchSchema>

export const InvalidationSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the invalidation request. For example: <code>IDFDVBD632BHDS5</code>.',
        }),
    ),
    Status: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The status of the invalidation request. When the invalidation batch is finished, the status is <code>Completed</code>.',
        }),
    ),
    CreateTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time the invalidation request was first made.' }),
    ),
    InvalidationBatch: z.intersection(
      InvalidationBatchSchema,
      z.any().meta({ description: 'The current invalidation information for the batch request.' }),
    ),
  })
  .meta({ description: 'An invalidation.' })

export type Invalidation = z.infer<typeof InvalidationSchema>

export const CreateInvalidationResultSchema = z
  .object({
    Invalidation: z
      .intersection(
        InvalidationSchema,
        z.any().meta({ description: "The invalidation's information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type CreateInvalidationResult = z.infer<typeof CreateInvalidationResultSchema>

export const BatchTooLargeSchema = z.any()

export type BatchTooLarge = z.infer<typeof BatchTooLargeSchema>

export const TooManyInvalidationsInProgressSchema = z.any()

export type TooManyInvalidationsInProgress = z.infer<typeof TooManyInvalidationsInProgressSchema>

export const PublicKeyIdListSchema = z.array(z.intersection(StringSchema, z.any()))

export type PublicKeyIdList = z.infer<typeof PublicKeyIdListSchema>

export const KeyGroupConfigSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A name to identify the key group.' }),
    ),
    Items: z.intersection(
      PublicKeyIdListSchema,
      z
        .any()
        .meta({ description: 'A list of the identifiers of the public keys in the key group.' }),
    ),
    Comment: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A comment to describe the key group. The comment cannot be longer than 128 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A key group configuration.</p> <p>A key group contains a list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">CloudFront signed URLs and signed cookies</a>.</p>',
  })

export type KeyGroupConfig = z.infer<typeof KeyGroupConfigSchema>

export const KeyGroupSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier for the key group.' }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when the key group was last modified.' }),
    ),
    KeyGroupConfig: z.intersection(
      KeyGroupConfigSchema,
      z.any().meta({ description: 'The key group configuration.' }),
    ),
  })
  .meta({
    description:
      '<p>A key group.</p> <p>A key group contains a list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">CloudFront signed URLs and signed cookies</a>.</p>',
  })

export type KeyGroup = z.infer<typeof KeyGroupSchema>

export const CreateKeyGroupResultSchema = z.object({
  KeyGroup: z
    .intersection(
      KeyGroupSchema,
      z.any().meta({ description: 'The key group that was just created.' }),
    )
    .exactOptional(),
})

export type CreateKeyGroupResult = z.infer<typeof CreateKeyGroupResultSchema>

export const KeyGroupAlreadyExistsSchema = z.any()

export type KeyGroupAlreadyExists = z.infer<typeof KeyGroupAlreadyExistsSchema>

export const TooManyKeyGroupsSchema = z.any()

export type TooManyKeyGroups = z.infer<typeof TooManyKeyGroupsSchema>

export const TooManyPublicKeysInKeyGroupSchema = z.any()

export type TooManyPublicKeysInKeyGroup = z.infer<typeof TooManyPublicKeysInKeyGroupSchema>

export const RealtimeMetricsSubscriptionStatusSchema = z.enum(['Enabled', 'Disabled'])

export type RealtimeMetricsSubscriptionStatus = z.infer<
  typeof RealtimeMetricsSubscriptionStatusSchema
>

export const RealtimeMetricsSubscriptionConfigSchema = z
  .object({
    RealtimeMetricsSubscriptionStatus: z.intersection(
      RealtimeMetricsSubscriptionStatusSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
        }),
    ),
  })
  .meta({ description: 'A subscription configuration for additional CloudWatch metrics.' })

export type RealtimeMetricsSubscriptionConfig = z.infer<
  typeof RealtimeMetricsSubscriptionConfigSchema
>

export const MonitoringSubscriptionSchema = z
  .object({
    RealtimeMetricsSubscriptionConfig: z
      .intersection(
        RealtimeMetricsSubscriptionConfigSchema,
        z
          .any()
          .meta({ description: 'A subscription configuration for additional CloudWatch metrics.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
  })

export type MonitoringSubscription = z.infer<typeof MonitoringSubscriptionSchema>

export const CreateMonitoringSubscriptionResultSchema = z.object({
  MonitoringSubscription: z
    .intersection(
      MonitoringSubscriptionSchema,
      z
        .any()
        .meta({
          description:
            'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
        }),
    )
    .exactOptional(),
})

export type CreateMonitoringSubscriptionResult = z.infer<
  typeof CreateMonitoringSubscriptionResultSchema
>

export const MonitoringSubscriptionAlreadyExistsSchema = z.any()

export type MonitoringSubscriptionAlreadyExists = z.infer<
  typeof MonitoringSubscriptionAlreadyExistsSchema
>

export const OriginAccessControlSigningProtocolsSchema = z.literal('sigv4')

export type OriginAccessControlSigningProtocols = z.infer<
  typeof OriginAccessControlSigningProtocolsSchema
>

export const OriginAccessControlSigningBehaviorsSchema = z.enum(['never', 'always', 'no-override'])

export type OriginAccessControlSigningBehaviors = z.infer<
  typeof OriginAccessControlSigningBehaviorsSchema
>

export const OriginAccessControlOriginTypesSchema = z.enum(['s3', 'mediastore'])

export type OriginAccessControlOriginTypes = z.infer<typeof OriginAccessControlOriginTypesSchema>

export const OriginAccessControlConfigSchema = z
  .object({
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A name to identify the origin access control.' }),
    ),
    Description: z
      .intersection(
        StringSchema,
        z.any().meta({ description: 'A description of the origin access control.' }),
      )
      .exactOptional(),
    SigningProtocol: z.intersection(
      OriginAccessControlSigningProtocolsSchema,
      z
        .any()
        .meta({
          description:
            'The signing protocol of the origin access control, which determines how CloudFront signs (authenticates) requests. The only valid value is <code>sigv4</code>.',
        }),
    ),
    SigningBehavior: z.intersection(
      OriginAccessControlSigningBehaviorsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Specifies which requests CloudFront signs (adds authentication information to). Specify <code>always</code> for the most common use case. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-advanced-settings">origin access control advanced settings</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>This field can have one of the following values:</p> <ul> <li> <p> <code>always</code> – CloudFront signs all origin requests, overwriting the <code>Authorization</code> header from the viewer request if one exists.</p> </li> <li> <p> <code>never</code> – CloudFront doesn\'t sign any origin requests. This value turns off origin access control for all origins in all distributions that use this origin access control.</p> </li> <li> <p> <code>no-override</code> – If the viewer request doesn\'t contain the <code>Authorization</code> header, then CloudFront signs the origin request. If the viewer request contains the <code>Authorization</code> header, then CloudFront doesn\'t sign the origin request and instead passes along the <code>Authorization</code> header from the viewer request. <b>WARNING: To pass along the <code>Authorization</code> header from the viewer request, you <i>must</i> add the <code>Authorization</code> header to a <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html">cache policy</a> for all cache behaviors that use origins associated with this origin access control.</b> </p> </li> </ul>',
        }),
    ),
    OriginAccessControlOriginType: z.intersection(
      OriginAccessControlOriginTypesSchema,
      z.any().meta({ description: 'The type of origin that this origin access control is for.' }),
    ),
  })
  .meta({ description: 'A CloudFront origin access control configuration.' })

export type OriginAccessControlConfig = z.infer<typeof OriginAccessControlConfigSchema>

export const OriginAccessControlSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier of the origin access control.' }),
    ),
    OriginAccessControlConfig: z
      .intersection(
        OriginAccessControlConfigSchema,
        z.any().meta({ description: 'The origin access control.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A CloudFront origin access control, including its unique identifier.' })

export type OriginAccessControl = z.infer<typeof OriginAccessControlSchema>

export const CreateOriginAccessControlResultSchema = z.object({
  OriginAccessControl: z
    .intersection(
      OriginAccessControlSchema,
      z.any().meta({ description: 'Contains an origin access control.' }),
    )
    .exactOptional(),
})

export type CreateOriginAccessControlResult = z.infer<typeof CreateOriginAccessControlResultSchema>

export const OriginAccessControlAlreadyExistsSchema = z.any()

export type OriginAccessControlAlreadyExists = z.infer<
  typeof OriginAccessControlAlreadyExistsSchema
>

export const TooManyOriginAccessControlsSchema = z.any()

export type TooManyOriginAccessControls = z.infer<typeof TooManyOriginAccessControlsSchema>

export const OriginRequestPolicyHeaderBehaviorSchema = z.enum([
  'none',
  'whitelist',
  'allViewer',
  'allViewerAndWhitelistCloudFront',
  'allExcept',
])

export type OriginRequestPolicyHeaderBehavior = z.infer<
  typeof OriginRequestPolicyHeaderBehaviorSchema
>

export const OriginRequestPolicyHeadersConfigSchema = z
  .object({
    HeaderBehavior: z.intersection(
      OriginRequestPolicyHeaderBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines whether any HTTP headers are included in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No HTTP headers in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any headers that are listed in a <code>CachePolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the HTTP headers that are listed in the <code>Headers</code> type are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allViewer</code> – All HTTP headers in viewer requests are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allViewerAndWhitelistCloudFront</code> – All HTTP headers in viewer requests and the additional CloudFront headers that are listed in the <code>Headers</code> type are included in requests that CloudFront sends to the origin. The additional headers are added by CloudFront.</p> </li> <li> <p> <code>allExcept</code> – All HTTP headers in viewer requests are included in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those listed in the <code>Headers</code> type, which are not included.</p> </li> </ul>',
        }),
    ),
    Headers: HeadersSchema.exactOptional(),
  })
  .meta({
    description:
      'An object that determines whether any HTTP headers (and if so, which headers) are included in requests that CloudFront sends to the origin.',
  })

export type OriginRequestPolicyHeadersConfig = z.infer<
  typeof OriginRequestPolicyHeadersConfigSchema
>

export const OriginRequestPolicyCookieBehaviorSchema = z.enum([
  'none',
  'whitelist',
  'all',
  'allExcept',
])

export type OriginRequestPolicyCookieBehavior = z.infer<
  typeof OriginRequestPolicyCookieBehaviorSchema
>

export const OriginRequestPolicyCookiesConfigSchema = z
  .object({
    CookieBehavior: z.intersection(
      OriginRequestPolicyCookieBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines whether cookies in viewer requests are included in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No cookies in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any cookies that are listed in a <code>CachePolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the cookies in viewer requests that are listed in the <code>CookieNames</code> type are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>all</code> – All cookies in viewer requests are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All cookies in viewer requests are included in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those listed in the <code>CookieNames</code> type, which are not included.</p> </li> </ul>',
        }),
    ),
    Cookies: CookieNamesSchema.exactOptional(),
  })
  .meta({
    description:
      'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in requests that CloudFront sends to the origin.',
  })

export type OriginRequestPolicyCookiesConfig = z.infer<
  typeof OriginRequestPolicyCookiesConfigSchema
>

export const OriginRequestPolicyQueryStringBehaviorSchema = z.enum([
  'none',
  'whitelist',
  'all',
  'allExcept',
])

export type OriginRequestPolicyQueryStringBehavior = z.infer<
  typeof OriginRequestPolicyQueryStringBehaviorSchema
>

export const OriginRequestPolicyQueryStringsConfigSchema = z
  .object({
    QueryStringBehavior: z.intersection(
      OriginRequestPolicyQueryStringBehaviorSchema,
      z
        .any()
        .meta({
          description:
            '<p>Determines whether any URL query strings in viewer requests are included in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No query strings in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any query strings that are listed in a <code>CachePolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the query strings in viewer requests that are listed in the <code>QueryStringNames</code> type are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>all</code> – All query strings in viewer requests are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All query strings in viewer requests are included in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those listed in the <code>QueryStringNames</code> type, which are not included.</p> </li> </ul>',
        }),
    ),
    QueryStrings: z
      .intersection(
        QueryStringNamesSchema,
        z
          .any()
          .meta({
            description:
              'Contains the specific query strings in viewer requests that either <i> <b>are</b> </i> or <i> <b>are not</b> </i> included in requests that CloudFront sends to the origin. The behavior depends on whether the <code>QueryStringBehavior</code> field in the <code>OriginRequestPolicyQueryStringsConfig</code> type is set to <code>whitelist</code> (the listed query strings <i> <b>are</b> </i> included) or <code>allExcept</code> (the listed query strings <i> <b>are not</b> </i> included, but all other query strings are).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in requests that CloudFront sends to the origin.',
  })

export type OriginRequestPolicyQueryStringsConfig = z.infer<
  typeof OriginRequestPolicyQueryStringsConfigSchema
>

export const OriginRequestPolicyConfigSchema = z
  .object({
    Comment: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A comment to describe the origin request policy. The comment cannot be longer than 128 characters.',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A unique name to identify the origin request policy.' }),
    ),
    HeadersConfig: z.intersection(
      OriginRequestPolicyHeadersConfigSchema,
      z
        .any()
        .meta({
          description:
            'The HTTP headers to include in origin requests. These can include headers from viewer requests and additional headers added by CloudFront.',
        }),
    ),
    CookiesConfig: z.intersection(
      OriginRequestPolicyCookiesConfigSchema,
      z
        .any()
        .meta({ description: 'The cookies from viewer requests to include in origin requests.' }),
    ),
    QueryStringsConfig: z.intersection(
      OriginRequestPolicyQueryStringsConfigSchema,
      z
        .any()
        .meta({
          description: 'The URL query strings from viewer requests to include in origin requests.',
        }),
    ),
  })
  .meta({
    description:
      "<p>An origin request policy configuration.</p> <p>This configuration determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:</p> <ul> <li> <p>The request body and the URL path (without the domain name) from the viewer request.</p> </li> <li> <p>The headers that CloudFront automatically includes in every origin request, including <code>Host</code>, <code>User-Agent</code>, and <code>X-Amz-Cf-Id</code>.</p> </li> <li> <p>All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.</p> </li> </ul> <p>CloudFront sends a request when it can't find an object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use <code>CachePolicy</code>.</p>",
  })

export type OriginRequestPolicyConfig = z.infer<typeof OriginRequestPolicyConfigSchema>

export const OriginRequestPolicySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier for the origin request policy.' }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time when the origin request policy was last modified.',
        }),
    ),
    OriginRequestPolicyConfig: z.intersection(
      OriginRequestPolicyConfigSchema,
      z.any().meta({ description: 'The origin request policy configuration.' }),
    ),
  })
  .meta({
    description:
      "<p>An origin request policy.</p> <p>When it's attached to a cache behavior, the origin request policy determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:</p> <ul> <li> <p>The request body and the URL path (without the domain name) from the viewer request.</p> </li> <li> <p>The headers that CloudFront automatically includes in every origin request, including <code>Host</code>, <code>User-Agent</code>, and <code>X-Amz-Cf-Id</code>.</p> </li> <li> <p>All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.</p> </li> </ul> <p>CloudFront sends a request when it can't find an object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use <code>CachePolicy</code>.</p>",
  })

export type OriginRequestPolicy = z.infer<typeof OriginRequestPolicySchema>

export const CreateOriginRequestPolicyResultSchema = z.object({
  OriginRequestPolicy: z
    .intersection(
      OriginRequestPolicySchema,
      z.any().meta({ description: 'An origin request policy.' }),
    )
    .exactOptional(),
})

export type CreateOriginRequestPolicyResult = z.infer<typeof CreateOriginRequestPolicyResultSchema>

export const OriginRequestPolicyAlreadyExistsSchema = z.any()

export type OriginRequestPolicyAlreadyExists = z.infer<
  typeof OriginRequestPolicyAlreadyExistsSchema
>

export const TooManyOriginRequestPoliciesSchema = z.any()

export type TooManyOriginRequestPolicies = z.infer<typeof TooManyOriginRequestPoliciesSchema>

export const TooManyHeadersInOriginRequestPolicySchema = z.any()

export type TooManyHeadersInOriginRequestPolicy = z.infer<
  typeof TooManyHeadersInOriginRequestPolicySchema
>

export const TooManyCookiesInOriginRequestPolicySchema = z.any()

export type TooManyCookiesInOriginRequestPolicy = z.infer<
  typeof TooManyCookiesInOriginRequestPolicySchema
>

export const TooManyQueryStringsInOriginRequestPolicySchema = z.any()

export type TooManyQueryStringsInOriginRequestPolicy = z.infer<
  typeof TooManyQueryStringsInOriginRequestPolicySchema
>

export const PublicKeyConfigSchema = z
  .object({
    CallerReference: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "A string included in the request to help make sure that the request can't be replayed.",
        }),
    ),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A name to help identify the public key.' }),
    ),
    EncodedKey: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
        }),
    ),
    Comment: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A comment to describe the public key. The comment cannot be longer than 128 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Configuration information about a public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
  })

export type PublicKeyConfig = z.infer<typeof PublicKeyConfigSchema>

export const PublicKeySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the public key.' }),
    ),
    CreatedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when the public key was uploaded.' }),
    ),
    PublicKeyConfig: z.intersection(
      PublicKeyConfigSchema,
      z
        .any()
        .meta({
          description:
            'Configuration information about a public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
        }),
    ),
  })
  .meta({
    description:
      'A public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
  })

export type PublicKey = z.infer<typeof PublicKeySchema>

export const CreatePublicKeyResultSchema = z.object({
  PublicKey: z
    .intersection(PublicKeySchema, z.any().meta({ description: 'The public key.' }))
    .exactOptional(),
})

export type CreatePublicKeyResult = z.infer<typeof CreatePublicKeyResultSchema>

export const PublicKeyAlreadyExistsSchema = z.any()

export type PublicKeyAlreadyExists = z.infer<typeof PublicKeyAlreadyExistsSchema>

export const TooManyPublicKeysSchema = z.any()

export type TooManyPublicKeys = z.infer<typeof TooManyPublicKeysSchema>

export const KinesisStreamConfigSchema = z
  .object({
    RoleARN: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFront can use to send real-time log data to your Kinesis data stream.</p> <p>For more information the IAM role, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-iam-role">Real-time log configuration IAM role</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
    ),
    StreamARN: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the Kinesis data stream where you are sending real-time log data.',
        }),
    ),
  })
  .meta({
    description:
      'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
  })

export type KinesisStreamConfig = z.infer<typeof KinesisStreamConfigSchema>

export const EndPointSchema = z
  .object({
    StreamType: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The type of data stream where you are sending real-time log data. The only valid value is <code>Kinesis</code>.',
        }),
    ),
    KinesisStreamConfig: z
      .intersection(
        KinesisStreamConfigSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains information about the Amazon Kinesis data stream where you are sending real-time log data in a real-time log configuration.',
  })

export type EndPoint = z.infer<typeof EndPointSchema>

export const EndPointListSchema = z.array(EndPointSchema)

export type EndPointList = z.infer<typeof EndPointListSchema>

export const FieldListSchema = z.array(z.intersection(StringSchema, z.any()))

export type FieldList = z.infer<typeof FieldListSchema>

export const RealtimeLogConfigSchema = z
  .object({
    ARN: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of this real-time log configuration.',
        }),
    ),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique name of this real-time log configuration.' }),
    ),
    SamplingRate: z.intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. The sampling rate is an integer between 1 and 100, inclusive.',
        }),
    ),
    EndPoints: z.intersection(
      EndPointListSchema,
      z
        .any()
        .meta({
          description:
            'Contains information about the Amazon Kinesis data stream where you are sending real-time log data for this real-time log configuration.',
        }),
    ),
    Fields: z.intersection(
      FieldListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of fields that are included in each real-time log record. In an API response, the fields are provided in the same order in which they are sent to the Amazon Kinesis data stream.</p> <p>For more information about fields, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields">Real-time log configuration fields</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
    ),
  })
  .meta({ description: 'A real-time log configuration.' })

export type RealtimeLogConfig = z.infer<typeof RealtimeLogConfigSchema>

export const CreateRealtimeLogConfigResultSchema = z.object({
  RealtimeLogConfig: z
    .intersection(
      RealtimeLogConfigSchema,
      z.any().meta({ description: 'A real-time log configuration.' }),
    )
    .exactOptional(),
})

export type CreateRealtimeLogConfigResult = z.infer<typeof CreateRealtimeLogConfigResultSchema>

export const RealtimeLogConfigAlreadyExistsSchema = z.any()

export type RealtimeLogConfigAlreadyExists = z.infer<typeof RealtimeLogConfigAlreadyExistsSchema>

export const TooManyRealtimeLogConfigsSchema = z.any()

export type TooManyRealtimeLogConfigs = z.infer<typeof TooManyRealtimeLogConfigsSchema>

export const AccessControlAllowOriginsListSchema = z.array(z.intersection(StringSchema, z.any()))

export type AccessControlAllowOriginsList = z.infer<typeof AccessControlAllowOriginsListSchema>

export const ResponseHeadersPolicyAccessControlAllowOriginsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of origins in the list.' }),
    ),
    Items: z.intersection(
      AccessControlAllowOriginsListSchema,
      z
        .any()
        .meta({
          description:
            'The list of origins (domain names). You can specify <code>*</code> to allow all origins.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A list of origins (domain names) that CloudFront can use as the value for the <code>Access-Control-Allow-Origin</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Origin</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin">Access-Control-Allow-Origin</a> in the MDN Web Docs.</p>',
  })

export type ResponseHeadersPolicyAccessControlAllowOrigins = z.infer<
  typeof ResponseHeadersPolicyAccessControlAllowOriginsSchema
>

export const AccessControlAllowHeadersListSchema = z.array(z.intersection(StringSchema, z.any()))

export type AccessControlAllowHeadersList = z.infer<typeof AccessControlAllowHeadersListSchema>

export const ResponseHeadersPolicyAccessControlAllowHeadersSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of HTTP header names in the list.' }),
    ),
    Items: z.intersection(
      AccessControlAllowHeadersListSchema,
      z
        .any()
        .meta({
          description:
            'The list of HTTP header names. You can specify <code>*</code> to allow all headers.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A list of HTTP header names that CloudFront includes as values for the <code>Access-Control-Allow-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Headers">Access-Control-Allow-Headers</a> in the MDN Web Docs.</p>',
  })

export type ResponseHeadersPolicyAccessControlAllowHeaders = z.infer<
  typeof ResponseHeadersPolicyAccessControlAllowHeadersSchema
>

export const ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema = z.enum([
  'GET',
  'POST',
  'OPTIONS',
  'PUT',
  'DELETE',
  'PATCH',
  'HEAD',
  'ALL',
])

export type ResponseHeadersPolicyAccessControlAllowMethodsValues = z.infer<
  typeof ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema
>

export const AccessControlAllowMethodsListSchema = z.array(
  z.intersection(ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema, z.any()),
)

export type AccessControlAllowMethodsList = z.infer<typeof AccessControlAllowMethodsListSchema>

export const ResponseHeadersPolicyAccessControlAllowMethodsSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of HTTP methods in the list.' }),
    ),
    Items: z.intersection(
      AccessControlAllowMethodsListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The list of HTTP methods. Valid values are:</p> <ul> <li> <p> <code>GET</code> </p> </li> <li> <p> <code>DELETE</code> </p> </li> <li> <p> <code>HEAD</code> </p> </li> <li> <p> <code>OPTIONS</code> </p> </li> <li> <p> <code>PATCH</code> </p> </li> <li> <p> <code>POST</code> </p> </li> <li> <p> <code>PUT</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p> <code>ALL</code> is a special value that includes all of the listed HTTP methods.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>A list of HTTP methods that CloudFront includes as values for the <code>Access-Control-Allow-Methods</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Methods</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Methods">Access-Control-Allow-Methods</a> in the MDN Web Docs.</p>',
  })

export type ResponseHeadersPolicyAccessControlAllowMethods = z.infer<
  typeof ResponseHeadersPolicyAccessControlAllowMethodsSchema
>

export const AccessControlExposeHeadersListSchema = z.array(z.intersection(StringSchema, z.any()))

export type AccessControlExposeHeadersList = z.infer<typeof AccessControlExposeHeadersListSchema>

export const ResponseHeadersPolicyAccessControlExposeHeadersSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of HTTP headers in the list.' }),
    ),
    Items: z
      .intersection(
        AccessControlExposeHeadersListSchema,
        z
          .any()
          .meta({
            description:
              'The list of HTTP headers. You can specify <code>*</code> to expose all headers.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A list of HTTP headers that CloudFront includes as values for the <code>Access-Control-Expose-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Expose-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Expose-Headers">Access-Control-Expose-Headers</a> in the MDN Web Docs.</p>',
  })

export type ResponseHeadersPolicyAccessControlExposeHeaders = z.infer<
  typeof ResponseHeadersPolicyAccessControlExposeHeadersSchema
>

export const ResponseHeadersPolicyCorsConfigSchema = z
  .object({
    AccessControlAllowOrigins: z.intersection(
      ResponseHeadersPolicyAccessControlAllowOriginsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of origins (domain names) that CloudFront can use as the value for the <code>Access-Control-Allow-Origin</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Origin</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin">Access-Control-Allow-Origin</a> in the MDN Web Docs.</p>',
        }),
    ),
    AccessControlAllowHeaders: z.intersection(
      ResponseHeadersPolicyAccessControlAllowHeadersSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of HTTP header names that CloudFront includes as values for the <code>Access-Control-Allow-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Headers">Access-Control-Allow-Headers</a> in the MDN Web Docs.</p>',
        }),
    ),
    AccessControlAllowMethods: z.intersection(
      ResponseHeadersPolicyAccessControlAllowMethodsSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of HTTP methods that CloudFront includes as values for the <code>Access-Control-Allow-Methods</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Methods</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Methods">Access-Control-Allow-Methods</a> in the MDN Web Docs.</p>',
        }),
    ),
    AccessControlAllowCredentials: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>A Boolean that CloudFront uses as the value for the <code>Access-Control-Allow-Credentials</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Credentials</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Credentials">Access-Control-Allow-Credentials</a> in the MDN Web Docs.</p>',
        }),
    ),
    AccessControlExposeHeaders: z
      .intersection(
        ResponseHeadersPolicyAccessControlExposeHeadersSchema,
        z
          .any()
          .meta({
            description:
              '<p>A list of HTTP headers that CloudFront includes as values for the <code>Access-Control-Expose-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Expose-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Expose-Headers">Access-Control-Expose-Headers</a> in the MDN Web Docs.</p>',
          }),
      )
      .exactOptional(),
    AccessControlMaxAgeSec: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({
            description:
              '<p>A number that CloudFront uses as the value for the <code>Access-Control-Max-Age</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Max-Age</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Max-Age">Access-Control-Max-Age</a> in the MDN Web Docs.</p>',
          }),
      )
      .exactOptional(),
    OriginOverride: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that determines whether CloudFront overrides HTTP response headers received from the origin with the ones specified in this response headers policy.',
        }),
    ),
  })
  .meta({
    description:
      '<p>A configuration for a set of HTTP response headers that are used for cross-origin resource sharing (CORS). CloudFront adds these headers to HTTP responses that it sends for CORS requests that match a cache behavior associated with this response headers policy.</p> <p>For more information about CORS, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">Cross-Origin Resource Sharing (CORS)</a> in the MDN Web Docs.</p>',
  })

export type ResponseHeadersPolicyCorsConfig = z.infer<typeof ResponseHeadersPolicyCorsConfigSchema>

export const ResponseHeadersPolicyXSSProtectionSchema = z
  .object({
    Override: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that determines whether CloudFront overrides the <code>X-XSS-Protection</code> HTTP response header received from the origin with the one specified in this response headers policy.',
        }),
    ),
    Protection: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>A Boolean that determines the value of the <code>X-XSS-Protection</code> HTTP response header. When this setting is <code>true</code>, the value of the <code>X-XSS-Protection</code> header is <code>1</code>. When this setting is <code>false</code>, the value of the <code>X-XSS-Protection</code> header is <code>0</code>.</p> <p>For more information about these settings, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
        }),
    ),
    ModeBlock: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>A Boolean that determines whether CloudFront includes the <code>mode=block</code> directive in the <code>X-XSS-Protection</code> header.</p> <p>For more information about this directive, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
          }),
      )
      .exactOptional(),
    ReportUri: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A reporting URI, which CloudFront uses as the value of the <code>report</code> directive in the <code>X-XSS-Protection</code> header.</p> <p>You cannot specify a <code>ReportUri</code> when <code>ModeBlock</code> is <code>true</code>.</p> <p>For more information about using a reporting URL, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Determines whether CloudFront includes the <code>X-XSS-Protection</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-XSS-Protection</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
  })

export type ResponseHeadersPolicyXSSProtection = z.infer<
  typeof ResponseHeadersPolicyXSSProtectionSchema
>

export const FrameOptionsListSchema = z.enum(['DENY', 'SAMEORIGIN'])

export type FrameOptionsList = z.infer<typeof FrameOptionsListSchema>

export const ResponseHeadersPolicyFrameOptionsSchema = z
  .object({
    Override: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that determines whether CloudFront overrides the <code>X-Frame-Options</code> HTTP response header received from the origin with the one specified in this response headers policy.',
        }),
    ),
    FrameOption: z.intersection(
      FrameOptionsListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value of the <code>X-Frame-Options</code> HTTP response header. Valid values are <code>DENY</code> and <code>SAMEORIGIN</code>.</p> <p>For more information about these values, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Determines whether CloudFront includes the <code>X-Frame-Options</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-Frame-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
  })

export type ResponseHeadersPolicyFrameOptions = z.infer<
  typeof ResponseHeadersPolicyFrameOptionsSchema
>

export const ReferrerPolicyListSchema = z.enum([
  'no-referrer',
  'no-referrer-when-downgrade',
  'origin',
  'origin-when-cross-origin',
  'same-origin',
  'strict-origin',
  'strict-origin-when-cross-origin',
  'unsafe-url',
])

export type ReferrerPolicyList = z.infer<typeof ReferrerPolicyListSchema>

export const ResponseHeadersPolicyReferrerPolicySchema = z
  .object({
    Override: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that determines whether CloudFront overrides the <code>Referrer-Policy</code> HTTP response header received from the origin with the one specified in this response headers policy.',
        }),
    ),
    ReferrerPolicy: z.intersection(
      ReferrerPolicyListSchema,
      z
        .any()
        .meta({
          description:
            '<p>The value of the <code>Referrer-Policy</code> HTTP response header. Valid values are:</p> <ul> <li> <p> <code>no-referrer</code> </p> </li> <li> <p> <code>no-referrer-when-downgrade</code> </p> </li> <li> <p> <code>origin</code> </p> </li> <li> <p> <code>origin-when-cross-origin</code> </p> </li> <li> <p> <code>same-origin</code> </p> </li> <li> <p> <code>strict-origin</code> </p> </li> <li> <p> <code>strict-origin-when-cross-origin</code> </p> </li> <li> <p> <code>unsafe-url</code> </p> </li> </ul> <p>For more information about these values, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p>Determines whether CloudFront includes the <code>Referrer-Policy</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Referrer-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
  })

export type ResponseHeadersPolicyReferrerPolicy = z.infer<
  typeof ResponseHeadersPolicyReferrerPolicySchema
>

export const ResponseHeadersPolicyContentSecurityPolicySchema = z
  .object({
    Override: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that determines whether CloudFront overrides the <code>Content-Security-Policy</code> HTTP response header received from the origin with the one specified in this response headers policy.',
        }),
    ),
    ContentSecurityPolicy: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.',
        }),
    ),
  })
  .meta({
    description:
      '<p>The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.</p> <p>For more information about the <code>Content-Security-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy">Content-Security-Policy</a> in the MDN Web Docs.</p>',
  })

export type ResponseHeadersPolicyContentSecurityPolicy = z.infer<
  typeof ResponseHeadersPolicyContentSecurityPolicySchema
>

export const ResponseHeadersPolicyContentTypeOptionsSchema = z
  .object({
    Override: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that determines whether CloudFront overrides the <code>X-Content-Type-Options</code> HTTP response header received from the origin with the one specified in this response headers policy.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Determines whether CloudFront includes the <code>X-Content-Type-Options</code> HTTP response header with its value set to <code>nosniff</code>.</p> <p>For more information about the <code>X-Content-Type-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options">X-Content-Type-Options</a> in the MDN Web Docs.</p>',
  })

export type ResponseHeadersPolicyContentTypeOptions = z.infer<
  typeof ResponseHeadersPolicyContentTypeOptionsSchema
>

export const ResponseHeadersPolicyStrictTransportSecuritySchema = z
  .object({
    Override: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that determines whether CloudFront overrides the <code>Strict-Transport-Security</code> HTTP response header received from the origin with the one specified in this response headers policy.',
        }),
    ),
    IncludeSubdomains: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean that determines whether CloudFront includes the <code>includeSubDomains</code> directive in the <code>Strict-Transport-Security</code> HTTP response header.',
          }),
      )
      .exactOptional(),
    Preload: z
      .intersection(
        BooleanSchema,
        z
          .any()
          .meta({
            description:
              'A Boolean that determines whether CloudFront includes the <code>preload</code> directive in the <code>Strict-Transport-Security</code> HTTP response header.',
          }),
      )
      .exactOptional(),
    AccessControlMaxAgeSec: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'A number that CloudFront uses as the value for the <code>max-age</code> directive in the <code>Strict-Transport-Security</code> HTTP response header.',
        }),
    ),
  })
  .meta({
    description:
      '<p>Determines whether CloudFront includes the <code>Strict-Transport-Security</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Strict-Transport-Security</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security">Strict-Transport-Security</a> in the MDN Web Docs.</p>',
  })

export type ResponseHeadersPolicyStrictTransportSecurity = z.infer<
  typeof ResponseHeadersPolicyStrictTransportSecuritySchema
>

export const ResponseHeadersPolicySecurityHeadersConfigSchema = z
  .object({
    XSSProtection: z
      .intersection(
        ResponseHeadersPolicyXSSProtectionSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines whether CloudFront includes the <code>X-XSS-Protection</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-XSS-Protection</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
          }),
      )
      .exactOptional(),
    FrameOptions: z
      .intersection(
        ResponseHeadersPolicyFrameOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines whether CloudFront includes the <code>X-Frame-Options</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-Frame-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
          }),
      )
      .exactOptional(),
    ReferrerPolicy: z
      .intersection(
        ResponseHeadersPolicyReferrerPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines whether CloudFront includes the <code>Referrer-Policy</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Referrer-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
          }),
      )
      .exactOptional(),
    ContentSecurityPolicy: z
      .intersection(
        ResponseHeadersPolicyContentSecurityPolicySchema,
        z
          .any()
          .meta({
            description:
              '<p>The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.</p> <p>For more information about the <code>Content-Security-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy">Content-Security-Policy</a> in the MDN Web Docs.</p>',
          }),
      )
      .exactOptional(),
    ContentTypeOptions: z
      .intersection(
        ResponseHeadersPolicyContentTypeOptionsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines whether CloudFront includes the <code>X-Content-Type-Options</code> HTTP response header with its value set to <code>nosniff</code>.</p> <p>For more information about the <code>X-Content-Type-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options">X-Content-Type-Options</a> in the MDN Web Docs.</p>',
          }),
      )
      .exactOptional(),
    StrictTransportSecurity: z
      .intersection(
        ResponseHeadersPolicyStrictTransportSecuritySchema,
        z
          .any()
          .meta({
            description:
              '<p>Determines whether CloudFront includes the <code>Strict-Transport-Security</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Strict-Transport-Security</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security">Strict-Transport-Security</a> in the MDN Web Docs.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A configuration for a set of security-related HTTP response headers. CloudFront adds these headers to HTTP responses that it sends for requests that match a cache behavior associated with this response headers policy.',
  })

export type ResponseHeadersPolicySecurityHeadersConfig = z.infer<
  typeof ResponseHeadersPolicySecurityHeadersConfigSchema
>

export const SamplingRateSchema = z.number().min(0).max(100)

export type SamplingRate = z.infer<typeof SamplingRateSchema>

export const ResponseHeadersPolicyServerTimingHeadersConfigSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "A Boolean that determines whether CloudFront adds the <code>Server-Timing</code> header to HTTP responses that it sends in response to requests that match a cache behavior that's associated with this response headers policy.",
        }),
    ),
    SamplingRate: z
      .intersection(
        SamplingRateSchema,
        z
          .any()
          .meta({
            description:
              'A number 0–100 (inclusive) that specifies the percentage of responses that you want CloudFront to add the <code>Server-Timing</code> header to. When you set the sampling rate to 100, CloudFront adds the <code>Server-Timing</code> header to the HTTP response for every request that matches the cache behavior that this response headers policy is attached to. When you set it to 50, CloudFront adds the header to 50% of the responses for requests that match the cache behavior. You can set the sampling rate to any number 0–100 with up to four decimal places.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A configuration for enabling the <code>Server-Timing</code> header in HTTP responses sent from CloudFront. CloudFront adds this header to HTTP responses that it sends in response to requests that match a cache behavior that\'s associated with this response headers policy.</p> <p>You can use the <code>Server-Timing</code> header to view metrics that can help you gain insights about the behavior and performance of CloudFront. For example, you can see which cache layer served a cache hit, or the first byte latency from the origin when there was a cache miss. You can use the metrics in the <code>Server-Timing</code> header to troubleshoot issues or test the efficiency of your CloudFront configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-response-headers-policies.html#server-timing-header">Server-Timing header</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  })

export type ResponseHeadersPolicyServerTimingHeadersConfig = z.infer<
  typeof ResponseHeadersPolicyServerTimingHeadersConfigSchema
>

export const ResponseHeadersPolicyCustomHeaderSchema = z
  .object({
    Header: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The HTTP response header name.' }),
    ),
    Value: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The value for the HTTP response header.' }),
    ),
    Override: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A Boolean that determines whether CloudFront overrides a response header with the same name received from the origin with the header specified here.',
        }),
    ),
  })
  .meta({
    description:
      "An HTTP response header name and its value. CloudFront includes this header in HTTP responses that it sends for requests that match a cache behavior that's associated with this response headers policy.",
  })

export type ResponseHeadersPolicyCustomHeader = z.infer<
  typeof ResponseHeadersPolicyCustomHeaderSchema
>

export const ResponseHeadersPolicyCustomHeaderListSchema = z.array(
  z.intersection(ResponseHeadersPolicyCustomHeaderSchema, z.any()),
)

export type ResponseHeadersPolicyCustomHeaderList = z.infer<
  typeof ResponseHeadersPolicyCustomHeaderListSchema
>

export const ResponseHeadersPolicyCustomHeadersConfigSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of HTTP response headers in the list.' }),
    ),
    Items: z
      .intersection(
        ResponseHeadersPolicyCustomHeaderListSchema,
        z.any().meta({ description: 'The list of HTTP response headers and their values.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A list of HTTP response header names and their values. CloudFront includes these headers in HTTP responses that it sends for requests that match a cache behavior that's associated with this response headers policy.",
  })

export type ResponseHeadersPolicyCustomHeadersConfig = z.infer<
  typeof ResponseHeadersPolicyCustomHeadersConfigSchema
>

export const ResponseHeadersPolicyRemoveHeaderSchema = z
  .object({
    Header: z.intersection(StringSchema, z.any().meta({ description: 'The HTTP header name.' })),
  })
  .meta({
    description:
      'The name of an HTTP header that CloudFront removes from HTTP responses to requests that match the cache behavior that this response headers policy is attached to.',
  })

export type ResponseHeadersPolicyRemoveHeader = z.infer<
  typeof ResponseHeadersPolicyRemoveHeaderSchema
>

export const ResponseHeadersPolicyRemoveHeaderListSchema = z.array(
  z.intersection(ResponseHeadersPolicyRemoveHeaderSchema, z.any()),
)

export type ResponseHeadersPolicyRemoveHeaderList = z.infer<
  typeof ResponseHeadersPolicyRemoveHeaderListSchema
>

export const ResponseHeadersPolicyRemoveHeadersConfigSchema = z
  .object({
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of HTTP header names in the list.' }),
    ),
    Items: z
      .intersection(
        ResponseHeadersPolicyRemoveHeaderListSchema,
        z.any().meta({ description: 'The list of HTTP header names.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of HTTP header names that CloudFront removes from HTTP responses to requests that match the cache behavior that this response headers policy is attached to.',
  })

export type ResponseHeadersPolicyRemoveHeadersConfig = z.infer<
  typeof ResponseHeadersPolicyRemoveHeadersConfigSchema
>

export const ResponseHeadersPolicyConfigSchema = z
  .object({
    Comment: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              '<p>A comment to describe the response headers policy.</p> <p>The comment cannot be longer than 128 characters.</p>',
          }),
      )
      .exactOptional(),
    Name: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>A name to identify the response headers policy.</p> <p>The name must be unique for response headers policies in this Amazon Web Services account.</p>',
        }),
    ),
    CorsConfig: z
      .intersection(
        ResponseHeadersPolicyCorsConfigSchema,
        z
          .any()
          .meta({
            description:
              'A configuration for a set of HTTP response headers that are used for cross-origin resource sharing (CORS).',
          }),
      )
      .exactOptional(),
    SecurityHeadersConfig: z
      .intersection(
        ResponseHeadersPolicySecurityHeadersConfigSchema,
        z
          .any()
          .meta({
            description: 'A configuration for a set of security-related HTTP response headers.',
          }),
      )
      .exactOptional(),
    ServerTimingHeadersConfig: z
      .intersection(
        ResponseHeadersPolicyServerTimingHeadersConfigSchema,
        z
          .any()
          .meta({
            description:
              'A configuration for enabling the <code>Server-Timing</code> header in HTTP responses sent from CloudFront.',
          }),
      )
      .exactOptional(),
    CustomHeadersConfig: z
      .intersection(
        ResponseHeadersPolicyCustomHeadersConfigSchema,
        z.any().meta({ description: 'A configuration for a set of custom HTTP response headers.' }),
      )
      .exactOptional(),
    RemoveHeadersConfig: z
      .intersection(
        ResponseHeadersPolicyRemoveHeadersConfigSchema,
        z
          .any()
          .meta({
            description:
              'A configuration for a set of HTTP headers to remove from the HTTP response.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>A response headers policy configuration.</p> <p>A response headers policy configuration contains metadata about the response headers policy, and configurations for sets of HTTP response headers.</p>',
  })

export type ResponseHeadersPolicyConfig = z.infer<typeof ResponseHeadersPolicyConfigSchema>

export const ResponseHeadersPolicySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier for the response headers policy.' }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description: 'The date and time when the response headers policy was last modified.',
        }),
    ),
    ResponseHeadersPolicyConfig: z.intersection(
      ResponseHeadersPolicyConfigSchema,
      z.any().meta({ description: 'A response headers policy configuration.' }),
    ),
  })
  .meta({
    description:
      '<p>A response headers policy.</p> <p>A response headers policy contains information about a set of HTTP response headers.</p> <p>After you create a response headers policy, you can use its ID to attach it to one or more cache behaviors in a CloudFront distribution. When it\'s attached to a cache behavior, the response headers policy affects the HTTP headers that CloudFront includes in HTTP responses to requests that match the cache behavior. CloudFront adds or removes response headers according to the configuration of the response headers policy.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/modifying-response-headers.html">Adding or removing HTTP headers in CloudFront responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  })

export type ResponseHeadersPolicy = z.infer<typeof ResponseHeadersPolicySchema>

export const CreateResponseHeadersPolicyResultSchema = z.object({
  ResponseHeadersPolicy: z
    .intersection(
      ResponseHeadersPolicySchema,
      z.any().meta({ description: 'Contains a response headers policy.' }),
    )
    .exactOptional(),
})

export type CreateResponseHeadersPolicyResult = z.infer<
  typeof CreateResponseHeadersPolicyResultSchema
>

export const ResponseHeadersPolicyAlreadyExistsSchema = z.any()

export type ResponseHeadersPolicyAlreadyExists = z.infer<
  typeof ResponseHeadersPolicyAlreadyExistsSchema
>

export const TooManyResponseHeadersPoliciesSchema = z.any()

export type TooManyResponseHeadersPolicies = z.infer<typeof TooManyResponseHeadersPoliciesSchema>

export const TooManyCustomHeadersInResponseHeadersPolicySchema = z.any()

export type TooManyCustomHeadersInResponseHeadersPolicy = z.infer<
  typeof TooManyCustomHeadersInResponseHeadersPolicySchema
>

export const TooLongCSPInResponseHeadersPolicySchema = z.any()

export type TooLongCSPInResponseHeadersPolicy = z.infer<
  typeof TooLongCSPInResponseHeadersPolicySchema
>

export const TooManyRemoveHeadersInResponseHeadersPolicySchema = z.any()

export type TooManyRemoveHeadersInResponseHeadersPolicy = z.infer<
  typeof TooManyRemoveHeadersInResponseHeadersPolicySchema
>

export const S3OriginSchema = z
  .object({
    DomainName: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The DNS name of the Amazon S3 origin.' }),
    ),
    OriginAccessIdentity: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            '<p>The CloudFront origin access identity to associate with the distribution. Use an origin access identity to configure the distribution so that end users can only access objects in an Amazon S3 bucket through CloudFront.</p> <p>If you want end users to be able to access objects using either the CloudFront URL or the Amazon S3 URL, specify an empty <code>OriginAccessIdentity</code> element.</p> <p>To delete the origin access identity from an existing distribution, update the distribution configuration and include an empty <code>OriginAccessIdentity</code> element.</p> <p>To replace the origin access identity, update the distribution configuration and specify the new origin access identity.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html">Using an Origin Access Identity to Restrict Access to Your Amazon S3 Content</a> in the <i> Amazon CloudFront Developer Guide</i>.</p>',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
  })

export type S3Origin = z.infer<typeof S3OriginSchema>

export const StreamingLoggingConfigSchema = z
  .object({
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "Specifies whether you want CloudFront to save access logs to an Amazon S3 bucket. If you don't want to enable logging when you create a streaming distribution or if you want to disable logging for an existing streaming distribution, specify <code>false</code> for <code>Enabled</code>, and specify <code>empty Bucket</code> and <code>Prefix</code> elements. If you specify <code>false</code> for <code>Enabled</code> but you specify values for <code>Bucket</code> and <code>Prefix</code>, the values are automatically deleted.",
        }),
    ),
    Bucket: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 bucket to store the access logs in, for example, <code>myawslogbucket.s3.amazonaws.com</code>.',
        }),
    ),
    Prefix: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "An optional string that you want CloudFront to prefix to the access log filenames for this streaming distribution, for example, <code>myprefix/</code>. If you want to enable logging, but you don't want to specify a prefix, you still must include an empty <code>Prefix</code> element in the <code>Logging</code> element.",
        }),
    ),
  })
  .meta({
    description:
      'A complex type that controls whether access logs are written for this streaming distribution.',
  })

export type StreamingLoggingConfig = z.infer<typeof StreamingLoggingConfigSchema>

export const StreamingDistributionConfigSchema = z
  .object({
    CallerReference: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "<p>A unique value (for example, a date-time stamp) that ensures that the request can't be replayed.</p> <p>If the value of <code>CallerReference</code> is new (regardless of the content of the <code>StreamingDistributionConfig</code> object), CloudFront creates a new distribution.</p> <p>If <code>CallerReference</code> is a value that you already sent in a previous request to create a distribution, CloudFront returns a <code>DistributionAlreadyExists</code> error.</p>",
        }),
    ),
    S3Origin: z.intersection(
      S3OriginSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
        }),
    ),
    Aliases: z
      .intersection(
        AliasesSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains information about CNAMEs (alternate domain names), if any, for this streaming distribution.',
          }),
      )
      .exactOptional(),
    Comment: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'Any comments you want to include about the streaming distribution.',
        }),
    ),
    Logging: z
      .intersection(
        StreamingLoggingConfigSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that controls whether access logs are written for the streaming distribution.',
          }),
      )
      .exactOptional(),
    TrustedSigners: z.intersection(
      TrustedSignersSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that specifies any Amazon Web Services accounts that you want to permit to create signed URLs for private content. If you want the distribution to use signed URLs, include this element; if you want the distribution to use public URLs, remove this element. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        }),
    ),
    PriceClass: z
      .intersection(
        PriceClassSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains information about price class for this streaming distribution.',
          }),
      )
      .exactOptional(),
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether the streaming distribution is enabled to accept user requests for content.',
        }),
    ),
  })
  .meta({ description: "The RTMP distribution's configuration information." })

export type StreamingDistributionConfig = z.infer<typeof StreamingDistributionConfigSchema>

export const StreamingDistributionSchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the RTMP distribution. For example: <code>EGTXBD79EXAMPLE</code>.',
        }),
    ),
    ARN: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN (Amazon Resource Name) for the distribution. For example: <code>arn:aws:cloudfront::123456789012:distribution/EDFDVBD632BHDS5</code>, where <code>123456789012</code> is your Amazon Web Services account ID.',
        }),
    ),
    Status: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The current status of the RTMP distribution. When the status is <code>Deployed</code>, the distribution's information is propagated to all CloudFront edge locations.",
        }),
    ),
    LastModifiedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the distribution was last modified.' }),
      )
      .exactOptional(),
    DomainName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The domain name that corresponds to the streaming distribution, for example, <code>s5c39gqb8ow64r.cloudfront.net</code>.',
        }),
    ),
    ActiveTrustedSigners: z.intersection(
      ActiveTrustedSignersSchema,
      z
        .any()
        .meta({
          description:
            '<p>A complex type that lists the Amazon Web Services accounts, if any, that you included in the <code>TrustedSigners</code> complex type for this distribution. These are the accounts that you want to allow to create signed URLs for private content.</p> <p>The <code>Signer</code> complex type lists the Amazon Web Services account number of the trusted signer or <code>self</code> if the signer is the Amazon Web Services account that created the distribution. The <code>Signer</code> element also includes the IDs of any active CloudFront key pairs that are associated with the trusted signer\'s Amazon Web Services account. If no <code>KeyPairId</code> element appears for a <code>Signer</code>, that signer can\'t create signed URLs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
    ),
    StreamingDistributionConfig: z.intersection(
      StreamingDistributionConfigSchema,
      z
        .any()
        .meta({ description: 'The current configuration information for the RTMP distribution.' }),
    ),
  })
  .meta({
    description:
      'A streaming distribution tells CloudFront where you want RTMP content to be delivered from, and the details about how to track and manage content delivery.',
  })

export type StreamingDistribution = z.infer<typeof StreamingDistributionSchema>

export const CreateStreamingDistributionResultSchema = z
  .object({
    StreamingDistribution: z
      .intersection(
        StreamingDistributionSchema,
        z.any().meta({ description: "The streaming distribution's information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type CreateStreamingDistributionResult = z.infer<
  typeof CreateStreamingDistributionResultSchema
>

export const StreamingDistributionAlreadyExistsSchema = z.any()

export type StreamingDistributionAlreadyExists = z.infer<
  typeof StreamingDistributionAlreadyExistsSchema
>

export const TooManyStreamingDistributionCNAMEsSchema = z.any()

export type TooManyStreamingDistributionCNAMEs = z.infer<
  typeof TooManyStreamingDistributionCNAMEsSchema
>

export const TooManyStreamingDistributionsSchema = z.any()

export type TooManyStreamingDistributions = z.infer<typeof TooManyStreamingDistributionsSchema>

export const CreateStreamingDistributionWithTagsResultSchema = z
  .object({
    StreamingDistribution: z
      .intersection(
        StreamingDistributionSchema,
        z.any().meta({ description: "The streaming distribution's information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type CreateStreamingDistributionWithTagsResult = z.infer<
  typeof CreateStreamingDistributionWithTagsResultSchema
>

export const IllegalDeleteSchema = z.any()

export type IllegalDelete = z.infer<typeof IllegalDeleteSchema>

export const CachePolicyInUseSchema = z.any()

export type CachePolicyInUse = z.infer<typeof CachePolicyInUseSchema>

export const NoSuchCloudFrontOriginAccessIdentitySchema = z.any()

export type NoSuchCloudFrontOriginAccessIdentity = z.infer<
  typeof NoSuchCloudFrontOriginAccessIdentitySchema
>

export const CloudFrontOriginAccessIdentityInUseSchema = z.any()

export type CloudFrontOriginAccessIdentityInUse = z.infer<
  typeof CloudFrontOriginAccessIdentityInUseSchema
>

export const DistributionNotDisabledSchema = z.any()

export type DistributionNotDisabled = z.infer<typeof DistributionNotDisabledSchema>

export const FieldLevelEncryptionConfigInUseSchema = z.any()

export type FieldLevelEncryptionConfigInUse = z.infer<typeof FieldLevelEncryptionConfigInUseSchema>

export const FieldLevelEncryptionProfileInUseSchema = z.any()

export type FieldLevelEncryptionProfileInUse = z.infer<
  typeof FieldLevelEncryptionProfileInUseSchema
>

export const NoSuchFunctionExistsSchema = z.any()

export type NoSuchFunctionExists = z.infer<typeof NoSuchFunctionExistsSchema>

export const FunctionInUseSchema = z.any()

export type FunctionInUse = z.infer<typeof FunctionInUseSchema>

export const NoSuchResourceSchema = z.any()

export type NoSuchResource = z.infer<typeof NoSuchResourceSchema>

export const ResourceInUseSchema = z.any()

export type ResourceInUse = z.infer<typeof ResourceInUseSchema>

export const DeleteMonitoringSubscriptionResultSchema = z.object({})

export type DeleteMonitoringSubscriptionResult = z.infer<
  typeof DeleteMonitoringSubscriptionResultSchema
>

export const NoSuchMonitoringSubscriptionSchema = z.any()

export type NoSuchMonitoringSubscription = z.infer<typeof NoSuchMonitoringSubscriptionSchema>

export const NoSuchOriginAccessControlSchema = z.any()

export type NoSuchOriginAccessControl = z.infer<typeof NoSuchOriginAccessControlSchema>

export const OriginAccessControlInUseSchema = z.any()

export type OriginAccessControlInUse = z.infer<typeof OriginAccessControlInUseSchema>

export const OriginRequestPolicyInUseSchema = z.any()

export type OriginRequestPolicyInUse = z.infer<typeof OriginRequestPolicyInUseSchema>

export const PublicKeyInUseSchema = z.any()

export type PublicKeyInUse = z.infer<typeof PublicKeyInUseSchema>

export const RealtimeLogConfigInUseSchema = z.any()

export type RealtimeLogConfigInUse = z.infer<typeof RealtimeLogConfigInUseSchema>

export const ResponseHeadersPolicyInUseSchema = z.any()

export type ResponseHeadersPolicyInUse = z.infer<typeof ResponseHeadersPolicyInUseSchema>

export const StreamingDistributionNotDisabledSchema = z.any()

export type StreamingDistributionNotDisabled = z.infer<
  typeof StreamingDistributionNotDisabledSchema
>

export const NoSuchStreamingDistributionSchema = z.any()

export type NoSuchStreamingDistribution = z.infer<typeof NoSuchStreamingDistributionSchema>

export const DescribeFunctionResultSchema = z.object({
  FunctionSummary: z
    .intersection(
      FunctionSummarySchema,
      z
        .any()
        .meta({
          description:
            'Contains configuration information and metadata about a CloudFront function.',
        }),
    )
    .exactOptional(),
})

export type DescribeFunctionResult = z.infer<typeof DescribeFunctionResultSchema>

export const GetCachePolicyResultSchema = z.object({
  CachePolicy: z
    .intersection(CachePolicySchema, z.any().meta({ description: 'The cache policy.' }))
    .exactOptional(),
})

export type GetCachePolicyResult = z.infer<typeof GetCachePolicyResultSchema>

export const GetCachePolicyConfigResultSchema = z.object({
  CachePolicyConfig: z
    .intersection(
      CachePolicyConfigSchema,
      z.any().meta({ description: 'The cache policy configuration.' }),
    )
    .exactOptional(),
})

export type GetCachePolicyConfigResult = z.infer<typeof GetCachePolicyConfigResultSchema>

export const GetCloudFrontOriginAccessIdentityResultSchema = z
  .object({
    CloudFrontOriginAccessIdentity: z
      .intersection(
        CloudFrontOriginAccessIdentitySchema,
        z.any().meta({ description: "The origin access identity's information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type GetCloudFrontOriginAccessIdentityResult = z.infer<
  typeof GetCloudFrontOriginAccessIdentityResultSchema
>

export const GetCloudFrontOriginAccessIdentityConfigResultSchema = z
  .object({
    CloudFrontOriginAccessIdentityConfig: z
      .intersection(
        CloudFrontOriginAccessIdentityConfigSchema,
        z.any().meta({ description: "The origin access identity's configuration information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type GetCloudFrontOriginAccessIdentityConfigResult = z.infer<
  typeof GetCloudFrontOriginAccessIdentityConfigResultSchema
>

export const GetContinuousDeploymentPolicyResultSchema = z.object({
  ContinuousDeploymentPolicy: z
    .intersection(
      ContinuousDeploymentPolicySchema,
      z.any().meta({ description: 'A continuous deployment policy.' }),
    )
    .exactOptional(),
})

export type GetContinuousDeploymentPolicyResult = z.infer<
  typeof GetContinuousDeploymentPolicyResultSchema
>

export const GetContinuousDeploymentPolicyConfigResultSchema = z.object({
  ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfigSchema.exactOptional(),
})

export type GetContinuousDeploymentPolicyConfigResult = z.infer<
  typeof GetContinuousDeploymentPolicyConfigResultSchema
>

export const GetDistributionResultSchema = z
  .object({
    Distribution: z
      .intersection(
        DistributionSchema,
        z.any().meta({ description: "The distribution's information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type GetDistributionResult = z.infer<typeof GetDistributionResultSchema>

export const GetDistributionConfigResultSchema = z
  .object({
    DistributionConfig: z
      .intersection(
        DistributionConfigSchema,
        z.any().meta({ description: "The distribution's configuration information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type GetDistributionConfigResult = z.infer<typeof GetDistributionConfigResultSchema>

export const GetFieldLevelEncryptionResultSchema = z.object({
  FieldLevelEncryption: z
    .intersection(
      FieldLevelEncryptionSchema,
      z.any().meta({ description: 'Return the field-level encryption configuration information.' }),
    )
    .exactOptional(),
})

export type GetFieldLevelEncryptionResult = z.infer<typeof GetFieldLevelEncryptionResultSchema>

export const GetFieldLevelEncryptionConfigResultSchema = z.object({
  FieldLevelEncryptionConfig: z
    .intersection(
      FieldLevelEncryptionConfigSchema,
      z.any().meta({ description: 'Return the field-level encryption configuration information.' }),
    )
    .exactOptional(),
})

export type GetFieldLevelEncryptionConfigResult = z.infer<
  typeof GetFieldLevelEncryptionConfigResultSchema
>

export const GetFieldLevelEncryptionProfileResultSchema = z.object({
  FieldLevelEncryptionProfile: z
    .intersection(
      FieldLevelEncryptionProfileSchema,
      z.any().meta({ description: 'Return the field-level encryption profile information.' }),
    )
    .exactOptional(),
})

export type GetFieldLevelEncryptionProfileResult = z.infer<
  typeof GetFieldLevelEncryptionProfileResultSchema
>

export const GetFieldLevelEncryptionProfileConfigResultSchema = z.object({
  FieldLevelEncryptionProfileConfig: z
    .intersection(
      FieldLevelEncryptionProfileConfigSchema,
      z
        .any()
        .meta({
          description: 'Return the field-level encryption profile configuration information.',
        }),
    )
    .exactOptional(),
})

export type GetFieldLevelEncryptionProfileConfigResult = z.infer<
  typeof GetFieldLevelEncryptionProfileConfigResultSchema
>

export const FunctionBlobSchema = z.string().min(1).max(40960)

export type FunctionBlob = z.infer<typeof FunctionBlobSchema>

export const GetFunctionResultSchema = z.object({
  FunctionCode: z
    .intersection(
      FunctionBlobSchema,
      z.any().meta({ description: 'The function code of a CloudFront function.' }),
    )
    .exactOptional(),
})

export type GetFunctionResult = z.infer<typeof GetFunctionResultSchema>

export const GetInvalidationResultSchema = z
  .object({
    Invalidation: z
      .intersection(
        InvalidationSchema,
        z
          .any()
          .meta({
            description:
              'The invalidation\'s information. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/InvalidationDatatype.html">Invalidation Complex Type</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type GetInvalidationResult = z.infer<typeof GetInvalidationResultSchema>

export const NoSuchInvalidationSchema = z.any()

export type NoSuchInvalidation = z.infer<typeof NoSuchInvalidationSchema>

export const GetKeyGroupResultSchema = z.object({
  KeyGroup: z
    .intersection(KeyGroupSchema, z.any().meta({ description: 'The key group.' }))
    .exactOptional(),
})

export type GetKeyGroupResult = z.infer<typeof GetKeyGroupResultSchema>

export const GetKeyGroupConfigResultSchema = z.object({
  KeyGroupConfig: z
    .intersection(
      KeyGroupConfigSchema,
      z.any().meta({ description: 'The key group configuration.' }),
    )
    .exactOptional(),
})

export type GetKeyGroupConfigResult = z.infer<typeof GetKeyGroupConfigResultSchema>

export const GetMonitoringSubscriptionResultSchema = z.object({
  MonitoringSubscription: z
    .intersection(
      MonitoringSubscriptionSchema,
      z
        .any()
        .meta({
          description:
            'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
        }),
    )
    .exactOptional(),
})

export type GetMonitoringSubscriptionResult = z.infer<typeof GetMonitoringSubscriptionResultSchema>

export const GetOriginAccessControlResultSchema = z.object({
  OriginAccessControl: z
    .intersection(
      OriginAccessControlSchema,
      z
        .any()
        .meta({
          description: 'Contains an origin access control, including its unique identifier.',
        }),
    )
    .exactOptional(),
})

export type GetOriginAccessControlResult = z.infer<typeof GetOriginAccessControlResultSchema>

export const GetOriginAccessControlConfigResultSchema = z.object({
  OriginAccessControlConfig: z
    .intersection(
      OriginAccessControlConfigSchema,
      z.any().meta({ description: 'Contains an origin access control configuration.' }),
    )
    .exactOptional(),
})

export type GetOriginAccessControlConfigResult = z.infer<
  typeof GetOriginAccessControlConfigResultSchema
>

export const GetOriginRequestPolicyResultSchema = z.object({
  OriginRequestPolicy: z
    .intersection(
      OriginRequestPolicySchema,
      z.any().meta({ description: 'The origin request policy.' }),
    )
    .exactOptional(),
})

export type GetOriginRequestPolicyResult = z.infer<typeof GetOriginRequestPolicyResultSchema>

export const GetOriginRequestPolicyConfigResultSchema = z.object({
  OriginRequestPolicyConfig: z
    .intersection(
      OriginRequestPolicyConfigSchema,
      z.any().meta({ description: 'The origin request policy configuration.' }),
    )
    .exactOptional(),
})

export type GetOriginRequestPolicyConfigResult = z.infer<
  typeof GetOriginRequestPolicyConfigResultSchema
>

export const GetPublicKeyResultSchema = z.object({
  PublicKey: z
    .intersection(PublicKeySchema, z.any().meta({ description: 'The public key.' }))
    .exactOptional(),
})

export type GetPublicKeyResult = z.infer<typeof GetPublicKeyResultSchema>

export const GetPublicKeyConfigResultSchema = z.object({
  PublicKeyConfig: z
    .intersection(
      PublicKeyConfigSchema,
      z.any().meta({ description: 'A public key configuration.' }),
    )
    .exactOptional(),
})

export type GetPublicKeyConfigResult = z.infer<typeof GetPublicKeyConfigResultSchema>

export const GetRealtimeLogConfigResultSchema = z.object({
  RealtimeLogConfig: z
    .intersection(
      RealtimeLogConfigSchema,
      z.any().meta({ description: 'A real-time log configuration.' }),
    )
    .exactOptional(),
})

export type GetRealtimeLogConfigResult = z.infer<typeof GetRealtimeLogConfigResultSchema>

export const GetResponseHeadersPolicyResultSchema = z.object({
  ResponseHeadersPolicy: z
    .intersection(
      ResponseHeadersPolicySchema,
      z.any().meta({ description: 'Contains a response headers policy.' }),
    )
    .exactOptional(),
})

export type GetResponseHeadersPolicyResult = z.infer<typeof GetResponseHeadersPolicyResultSchema>

export const GetResponseHeadersPolicyConfigResultSchema = z.object({
  ResponseHeadersPolicyConfig: z
    .intersection(
      ResponseHeadersPolicyConfigSchema,
      z.any().meta({ description: 'Contains a response headers policy.' }),
    )
    .exactOptional(),
})

export type GetResponseHeadersPolicyConfigResult = z.infer<
  typeof GetResponseHeadersPolicyConfigResultSchema
>

export const GetStreamingDistributionResultSchema = z
  .object({
    StreamingDistribution: z
      .intersection(
        StreamingDistributionSchema,
        z.any().meta({ description: "The streaming distribution's information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type GetStreamingDistributionResult = z.infer<typeof GetStreamingDistributionResultSchema>

export const GetStreamingDistributionConfigResultSchema = z
  .object({
    StreamingDistributionConfig: z
      .intersection(
        StreamingDistributionConfigSchema,
        z.any().meta({ description: "The streaming distribution's configuration information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type GetStreamingDistributionConfigResult = z.infer<
  typeof GetStreamingDistributionConfigResultSchema
>

export const CachePolicyTypeSchema = z.enum(['managed', 'custom'])

export type CachePolicyType = z.infer<typeof CachePolicyTypeSchema>

export const CachePolicySummarySchema = z
  .object({
    Type: z.intersection(
      CachePolicyTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of cache policy, either <code>managed</code> (created by Amazon Web Services) or <code>custom</code> (created in this Amazon Web Services account).',
        }),
    ),
    CachePolicy: z.intersection(
      CachePolicySchema,
      z.any().meta({ description: 'The cache policy.' }),
    ),
  })
  .meta({ description: 'Contains a cache policy.' })

export type CachePolicySummary = z.infer<typeof CachePolicySummarySchema>

export const CachePolicySummaryListSchema = z.array(
  z.intersection(CachePolicySummarySchema, z.any()),
)

export type CachePolicySummaryList = z.infer<typeof CachePolicySummaryListSchema>

export const CachePolicyListSchema = z
  .object({
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing cache policies where you left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum number of cache policies requested.' }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The total number of cache policies returned in the response.' }),
    ),
    Items: z
      .intersection(
        CachePolicySummaryListSchema,
        z.any().meta({ description: 'Contains the cache policies in the list.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of cache policies.' })

export type CachePolicyList = z.infer<typeof CachePolicyListSchema>

export const ListCachePoliciesResultSchema = z.object({
  CachePolicyList: z
    .intersection(CachePolicyListSchema, z.any().meta({ description: 'A list of cache policies.' }))
    .exactOptional(),
})

export type ListCachePoliciesResult = z.infer<typeof ListCachePoliciesResultSchema>

export const CloudFrontOriginAccessIdentitySummarySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ID for the origin access identity. For example: <code>E74FTE3AJFJ256A</code>.',
        }),
    ),
    S3CanonicalUserId: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon S3 canonical user ID for the origin access identity, which you use when giving the origin access identity read permission to an object in Amazon S3.',
        }),
    ),
    Comment: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The comment for this origin access identity, as originally specified when created.',
        }),
    ),
  })
  .meta({ description: 'Summary of the information about a CloudFront origin access identity.' })

export type CloudFrontOriginAccessIdentitySummary = z.infer<
  typeof CloudFrontOriginAccessIdentitySummarySchema
>

export const CloudFrontOriginAccessIdentitySummaryListSchema = z.array(
  z.intersection(CloudFrontOriginAccessIdentitySummarySchema, z.any()),
)

export type CloudFrontOriginAccessIdentitySummaryList = z.infer<
  typeof CloudFrontOriginAccessIdentitySummaryListSchema
>

export const CloudFrontOriginAccessIdentityListSchema = z
  .object({
    Marker: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Use this when paginating results to indicate where to begin in your list of origin access identities. The results include identities in the list that occur after the marker. To get the next page of results, set the <code>Marker</code> to the value of the <code>NextMarker</code> from the current page's response (which is also the ID of the last identity on that page).",
        }),
    ),
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value you can use for the <code>Marker</code> request parameter to continue listing your origin access identities where they left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of origin access identities you want in the response body.',
        }),
    ),
    IsTruncated: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether more origin access identities remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more items in the list.',
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of CloudFront origin access identities that were created by the current Amazon Web Services account.',
        }),
    ),
    Items: z
      .intersection(
        CloudFrontOriginAccessIdentitySummaryListSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains one <code>CloudFrontOriginAccessIdentitySummary</code> element for each origin access identity that was created by the current Amazon Web Services account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Lists the origin access identities for CloudFront.Send a <code>GET</code> request to the <code>/<i>CloudFront API version</i>/origin-access-identity/cloudfront</code> resource. The response includes a <code>CloudFrontOriginAccessIdentityList</code> element with zero or more <code>CloudFrontOriginAccessIdentitySummary</code> child elements. By default, your entire list of origin access identities is returned in one single page. If the list is long, you can paginate it using the <code>MaxItems</code> and <code>Marker</code> parameters.',
  })

export type CloudFrontOriginAccessIdentityList = z.infer<
  typeof CloudFrontOriginAccessIdentityListSchema
>

export const ListCloudFrontOriginAccessIdentitiesResultSchema = z
  .object({
    CloudFrontOriginAccessIdentityList: z
      .intersection(
        CloudFrontOriginAccessIdentityListSchema,
        z.any().meta({ description: 'The <code>CloudFrontOriginAccessIdentityList</code> type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type ListCloudFrontOriginAccessIdentitiesResult = z.infer<
  typeof ListCloudFrontOriginAccessIdentitiesResultSchema
>

export const ConflictingAliasSchema = z
  .object({
    Alias: z
      .intersection(StringSchema, z.any().meta({ description: 'An alias (also called a CNAME).' }))
      .exactOptional(),
    DistributionId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The (partially hidden) ID of the CloudFront distribution associated with the alias.',
          }),
      )
      .exactOptional(),
    AccountId: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              "The (partially hidden) ID of the Amazon Web Services account that owns the distribution that's associated with the alias.",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "An alias (also called a CNAME) and the CloudFront distribution and Amazon Web Services account ID that it's associated with. The distribution and account IDs are partially hidden, which allows you to identify the distributions and accounts that you own, but helps to protect the information of ones that you don't own.",
  })

export type ConflictingAlias = z.infer<typeof ConflictingAliasSchema>

export const ConflictingAliasesSchema = z.array(z.intersection(ConflictingAliasSchema, z.any()))

export type ConflictingAliases = z.infer<typeof ConflictingAliasesSchema>

export const ConflictingAliasesListSchema = z
  .object({
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing conflicting aliases where you left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z
      .intersection(
        IntegerSchema,
        z.any().meta({ description: 'The maximum number of conflicting aliases requested.' }),
      )
      .exactOptional(),
    Quantity: z
      .intersection(
        IntegerSchema,
        z
          .any()
          .meta({ description: 'The number of conflicting aliases returned in the response.' }),
      )
      .exactOptional(),
    Items: z
      .intersection(
        ConflictingAliasesSchema,
        z.any().meta({ description: 'Contains the conflicting aliases in the list.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A list of aliases (also called CNAMEs) and the CloudFront distributions and Amazon Web Services accounts that they are associated with. In the list, the distribution and account IDs are partially hidden, which allows you to identify the distributions and accounts that you own, but helps to protect the information of ones that you don't own.",
  })

export type ConflictingAliasesList = z.infer<typeof ConflictingAliasesListSchema>

export const ListConflictingAliasesResultSchema = z.object({
  ConflictingAliasesList: z
    .intersection(
      ConflictingAliasesListSchema,
      z.any().meta({ description: 'A list of conflicting aliases.' }),
    )
    .exactOptional(),
})

export type ListConflictingAliasesResult = z.infer<typeof ListConflictingAliasesResultSchema>

export const ContinuousDeploymentPolicySummarySchema = z
  .object({
    ContinuousDeploymentPolicy: z.intersection(
      ContinuousDeploymentPolicySchema,
      z.any().meta({ description: 'The continuous deployment policy.' }),
    ),
  })
  .meta({ description: 'A summary of the information about your continuous deployment policies.' })

export type ContinuousDeploymentPolicySummary = z.infer<
  typeof ContinuousDeploymentPolicySummarySchema
>

export const ContinuousDeploymentPolicySummaryListSchema = z.array(
  z.intersection(ContinuousDeploymentPolicySummarySchema, z.any()),
)

export type ContinuousDeploymentPolicySummaryList = z.infer<
  typeof ContinuousDeploymentPolicySummaryListSchema
>

export const ContinuousDeploymentPolicyListSchema = z
  .object({
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Indicates the next page of continuous deployment policies. To get the next page of the list, use this value in the <code>Marker</code> field of your request.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of continuous deployment policies that were specified in your request.',
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The total number of continuous deployment policies in your Amazon Web Services account, regardless of the <code>MaxItems</code> value.',
        }),
    ),
    Items: z
      .intersection(
        ContinuousDeploymentPolicySummaryListSchema,
        z.any().meta({ description: 'A list of continuous deployment policy items.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains a list of continuous deployment policies.' })

export type ContinuousDeploymentPolicyList = z.infer<typeof ContinuousDeploymentPolicyListSchema>

export const ListContinuousDeploymentPoliciesResultSchema = z.object({
  ContinuousDeploymentPolicyList: z
    .intersection(
      ContinuousDeploymentPolicyListSchema,
      z.any().meta({ description: 'A list of continuous deployment policies.' }),
    )
    .exactOptional(),
})

export type ListContinuousDeploymentPoliciesResult = z.infer<
  typeof ListContinuousDeploymentPoliciesResultSchema
>

export const DistributionSummarySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the distribution. For example: <code>EDFDVBD632BHDS5</code>.',
        }),
    ),
    ARN: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN (Amazon Resource Name) for the distribution. For example: <code>arn:aws:cloudfront::123456789012:distribution/EDFDVBD632BHDS5</code>, where <code>123456789012</code> is your Amazon Web Services account ID.',
        }),
    ),
    Status: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "The current status of the distribution. When the status is <code>Deployed</code>, the distribution's information is propagated to all CloudFront edge locations.",
        }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time the distribution was last modified.' }),
    ),
    DomainName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The domain name that corresponds to the distribution, for example, <code>d111111abcdef8.cloudfront.net</code>.',
        }),
    ),
    Aliases: z.intersection(
      AliasesSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
        }),
    ),
    Origins: z.intersection(
      OriginsSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about origins for this distribution.',
        }),
    ),
    OriginGroups: z
      .intersection(
        OriginGroupsSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains information about origin groups for this distribution.',
          }),
      )
      .exactOptional(),
    DefaultCacheBehavior: z.intersection(
      DefaultCacheBehaviorSchema,
      z
        .any()
        .meta({
          description:
            "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if files don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
        }),
    ),
    CacheBehaviors: z.intersection(
      CacheBehaviorsSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains zero or more <code>CacheBehavior</code> elements.',
        }),
    ),
    CustomErrorResponses: z.intersection(
      CustomErrorResponsesSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains zero or more <code>CustomErrorResponses</code> elements.',
        }),
    ),
    Comment: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The comment originally specified when this distribution was created.',
        }),
    ),
    PriceClass: z.intersection(
      PriceClassSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about price class for this streaming distribution.',
        }),
    ),
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Whether the distribution is enabled to accept user requests for content.',
        }),
    ),
    ViewerCertificate: z.intersection(
      ViewerCertificateSchema,
      z
        .any()
        .meta({
          description:
            "A complex type that determines the distribution's SSL/TLS configuration for communicating with viewers.",
        }),
    ),
    Restrictions: z.intersection(
      RestrictionsSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that identifies ways in which you want to restrict distribution of your content.',
        }),
    ),
    WebACLId: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The Web ACL Id (if any) associated with the distribution.' }),
    ),
    HttpVersion: z.intersection(
      HttpVersionSchema,
      z
        .any()
        .meta({
          description:
            "Specify the maximum HTTP version that you want viewers to use to communicate with CloudFront. The default value for new web distributions is <code>http2</code>. Viewers that don't support <code>HTTP/2</code> will automatically use an earlier version.",
        }),
    ),
    IsIPV6Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether CloudFront responds to IPv6 DNS requests with an IPv6 address for your distribution.',
        }),
    ),
    AliasICPRecordals: z
      .intersection(
        AliasICPRecordalsSchema,
        z
          .any()
          .meta({
            description:
              '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
          }),
      )
      .exactOptional(),
    Staging: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description: 'Whether the primary distribution has a staging distribution enabled.',
        }),
    ),
  })
  .meta({ description: 'A summary of the information about a CloudFront distribution.' })

export type DistributionSummary = z.infer<typeof DistributionSummarySchema>

export const DistributionSummaryListSchema = z.array(
  z.intersection(DistributionSummarySchema, z.any()),
)

export type DistributionSummaryList = z.infer<typeof DistributionSummaryListSchema>

export const DistributionListSchema = z
  .object({
    Marker: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The value you provided for the <code>Marker</code> request parameter.',
        }),
    ),
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value you can use for the <code>Marker</code> request parameter to continue listing your distributions where they left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The value you provided for the <code>MaxItems</code> request parameter.',
        }),
    ),
    IsTruncated: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether more distributions remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more distributions in the list.',
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of distributions that were created by the current Amazon Web Services account.',
        }),
    ),
    Items: z
      .intersection(
        DistributionSummaryListSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains one <code>DistributionSummary</code> element for each distribution that was created by the current Amazon Web Services account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A distribution list.' })

export type DistributionList = z.infer<typeof DistributionListSchema>

export const ListDistributionsResultSchema = z
  .object({
    DistributionList: z
      .intersection(
        DistributionListSchema,
        z.any().meta({ description: 'The <code>DistributionList</code> type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type ListDistributionsResult = z.infer<typeof ListDistributionsResultSchema>

export const DistributionIdListSummarySchema = z.array(z.intersection(StringSchema, z.any()))

export type DistributionIdListSummary = z.infer<typeof DistributionIdListSummarySchema>

export const DistributionIdListSchema = z
  .object({
    Marker: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The value provided in the <code>Marker</code> request field.' }),
    ),
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'Contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing distribution IDs where you left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum number of distribution IDs requested.' }),
    ),
    IsTruncated: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether more distribution IDs remain to be listed. If your results were truncated, you can make a subsequent request using the <code>Marker</code> request field to retrieve more distribution IDs in the list.',
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'The total number of distribution IDs returned in the response.' }),
    ),
    Items: z
      .intersection(
        DistributionIdListSummarySchema,
        z.any().meta({ description: 'Contains the distribution IDs in the list.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of distribution IDs.' })

export type DistributionIdList = z.infer<typeof DistributionIdListSchema>

export const ListDistributionsByCachePolicyIdResultSchema = z.object({
  DistributionIdList: z
    .intersection(
      DistributionIdListSchema,
      z.any().meta({ description: 'A list of distribution IDs.' }),
    )
    .exactOptional(),
})

export type ListDistributionsByCachePolicyIdResult = z.infer<
  typeof ListDistributionsByCachePolicyIdResultSchema
>

export const ListDistributionsByKeyGroupResultSchema = z.object({
  DistributionIdList: DistributionIdListSchema.exactOptional(),
})

export type ListDistributionsByKeyGroupResult = z.infer<
  typeof ListDistributionsByKeyGroupResultSchema
>

export const ListDistributionsByOriginRequestPolicyIdResultSchema = z.object({
  DistributionIdList: z
    .intersection(
      DistributionIdListSchema,
      z.any().meta({ description: 'A list of distribution IDs.' }),
    )
    .exactOptional(),
})

export type ListDistributionsByOriginRequestPolicyIdResult = z.infer<
  typeof ListDistributionsByOriginRequestPolicyIdResultSchema
>

export const ListDistributionsByRealtimeLogConfigResultSchema = z.object({
  DistributionList: DistributionListSchema.exactOptional(),
})

export type ListDistributionsByRealtimeLogConfigResult = z.infer<
  typeof ListDistributionsByRealtimeLogConfigResultSchema
>

export const ListDistributionsByResponseHeadersPolicyIdResultSchema = z.object({
  DistributionIdList: DistributionIdListSchema.exactOptional(),
})

export type ListDistributionsByResponseHeadersPolicyIdResult = z.infer<
  typeof ListDistributionsByResponseHeadersPolicyIdResultSchema
>

export const ListDistributionsByWebACLIdResultSchema = z
  .object({
    DistributionList: z
      .intersection(
        DistributionListSchema,
        z.any().meta({ description: 'The <code>DistributionList</code> type.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The response to a request to list the distributions that are associated with a specified WAF web ACL.',
  })

export type ListDistributionsByWebACLIdResult = z.infer<
  typeof ListDistributionsByWebACLIdResultSchema
>

export const FieldLevelEncryptionSummarySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique ID of a field-level encryption item.' }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The last time that the summary of field-level encryption items was modified.',
        }),
    ),
    Comment: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional comment about the field-level encryption item. The comment cannot be longer than 128 characters.',
          }),
      )
      .exactOptional(),
    QueryArgProfileConfig: z
      .intersection(
        QueryArgProfileConfigSchema,
        z.any().meta({ description: 'A summary of a query argument-profile mapping.' }),
      )
      .exactOptional(),
    ContentTypeProfileConfig: z
      .intersection(
        ContentTypeProfileConfigSchema,
        z.any().meta({ description: 'A summary of a content type-profile mapping.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A summary of a field-level encryption item.' })

export type FieldLevelEncryptionSummary = z.infer<typeof FieldLevelEncryptionSummarySchema>

export const FieldLevelEncryptionSummaryListSchema = z.array(
  z.intersection(FieldLevelEncryptionSummarySchema, z.any()),
)

export type FieldLevelEncryptionSummaryList = z.infer<typeof FieldLevelEncryptionSummaryListSchema>

export const FieldLevelEncryptionListSchema = z
  .object({
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more elements to be listed, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your configurations where you left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'The maximum number of elements you want in the response body.' }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of field-level encryption items.' }),
    ),
    Items: z
      .intersection(
        FieldLevelEncryptionSummaryListSchema,
        z.any().meta({ description: 'An array of field-level encryption items.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List of field-level encrpytion configurations.' })

export type FieldLevelEncryptionList = z.infer<typeof FieldLevelEncryptionListSchema>

export const ListFieldLevelEncryptionConfigsResultSchema = z.object({
  FieldLevelEncryptionList: z
    .intersection(
      FieldLevelEncryptionListSchema,
      z
        .any()
        .meta({
          description:
            'Returns a list of all field-level encryption configurations that have been created in CloudFront for this account.',
        }),
    )
    .exactOptional(),
})

export type ListFieldLevelEncryptionConfigsResult = z.infer<
  typeof ListFieldLevelEncryptionConfigsResultSchema
>

export const FieldLevelEncryptionProfileSummarySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'ID for the field-level encryption profile summary.' }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z
        .any()
        .meta({
          description:
            'The time when the the field-level encryption profile summary was last updated.',
        }),
    ),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'Name for the field-level encryption profile summary.' }),
    ),
    EncryptionEntities: z.intersection(
      EncryptionEntitiesSchema,
      z
        .any()
        .meta({
          description:
            'A complex data type of encryption entities for the field-level encryption profile that include the public key ID, provider, and field patterns for specifying which fields to encrypt with this key.',
        }),
    ),
    Comment: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'An optional comment for the field-level encryption profile summary. The comment cannot be longer than 128 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The field-level encryption profile summary.' })

export type FieldLevelEncryptionProfileSummary = z.infer<
  typeof FieldLevelEncryptionProfileSummarySchema
>

export const FieldLevelEncryptionProfileSummaryListSchema = z.array(
  z.intersection(FieldLevelEncryptionProfileSummarySchema, z.any()),
)

export type FieldLevelEncryptionProfileSummaryList = z.infer<
  typeof FieldLevelEncryptionProfileSummaryListSchema
>

export const FieldLevelEncryptionProfileListSchema = z
  .object({
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more elements to be listed, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your profiles where you left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of field-level encryption profiles you want in the response body. ',
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of field-level encryption profiles.' }),
    ),
    Items: z
      .intersection(
        FieldLevelEncryptionProfileSummaryListSchema,
        z.any().meta({ description: 'The field-level encryption profile items.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'List of field-level encryption profiles.' })

export type FieldLevelEncryptionProfileList = z.infer<typeof FieldLevelEncryptionProfileListSchema>

export const ListFieldLevelEncryptionProfilesResultSchema = z.object({
  FieldLevelEncryptionProfileList: z
    .intersection(
      FieldLevelEncryptionProfileListSchema,
      z
        .any()
        .meta({
          description:
            'Returns a list of the field-level encryption profiles that have been created in CloudFront for this account.',
        }),
    )
    .exactOptional(),
})

export type ListFieldLevelEncryptionProfilesResult = z.infer<
  typeof ListFieldLevelEncryptionProfilesResultSchema
>

export const FunctionSummaryListSchema = z.array(z.intersection(FunctionSummarySchema, z.any()))

export type FunctionSummaryList = z.infer<typeof FunctionSummaryListSchema>

export const FunctionListSchema = z
  .object({
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing functions where you left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum number of functions requested.' }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of functions returned in the response.' }),
    ),
    Items: z
      .intersection(
        FunctionSummaryListSchema,
        z.any().meta({ description: 'Contains the functions in the list.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of CloudFront functions.' })

export type FunctionList = z.infer<typeof FunctionListSchema>

export const ListFunctionsResultSchema = z.object({
  FunctionList: z
    .intersection(
      FunctionListSchema,
      z.any().meta({ description: 'A list of CloudFront functions.' }),
    )
    .exactOptional(),
})

export type ListFunctionsResult = z.infer<typeof ListFunctionsResultSchema>

export const InvalidationSummarySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique ID for an invalidation request.' }),
    ),
    CreateTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The time that an invalidation request was created.' }),
    ),
    Status: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The status of an invalidation request.' }),
    ),
  })
  .meta({ description: 'A summary of an invalidation request.' })

export type InvalidationSummary = z.infer<typeof InvalidationSummarySchema>

export const InvalidationSummaryListSchema = z.array(
  z.intersection(InvalidationSummarySchema, z.any()),
)

export type InvalidationSummaryList = z.infer<typeof InvalidationSummaryListSchema>

export const InvalidationListSchema = z
  .object({
    Marker: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The value that you provided for the <code>Marker</code> request parameter.',
        }),
    ),
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your invalidation batches where they left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The value that you provided for the <code>MaxItems</code> request parameter.',
        }),
    ),
    IsTruncated: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether more invalidation batch requests remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more invalidation batches in the list.',
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of invalidation batches that were created by the current Amazon Web Services account. ',
        }),
    ),
    Items: z
      .intersection(
        InvalidationSummaryListSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains one <code>InvalidationSummary</code> element for each invalidation batch created by the current Amazon Web Services account.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The <code>InvalidationList</code> complex type describes the list of invalidation objects. For more information about invalidation, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html">Invalidating Objects (Web Distributions Only)</a> in the <i>Amazon CloudFront Developer Guide</i>.',
  })

export type InvalidationList = z.infer<typeof InvalidationListSchema>

export const ListInvalidationsResultSchema = z
  .object({
    InvalidationList: z
      .intersection(
        InvalidationListSchema,
        z.any().meta({ description: 'Information about invalidation batches.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type ListInvalidationsResult = z.infer<typeof ListInvalidationsResultSchema>

export const KeyGroupSummarySchema = z
  .object({
    KeyGroup: z.intersection(KeyGroupSchema, z.any().meta({ description: 'A key group.' })),
  })
  .meta({ description: 'Contains information about a key group.' })

export type KeyGroupSummary = z.infer<typeof KeyGroupSummarySchema>

export const KeyGroupSummaryListSchema = z.array(z.intersection(KeyGroupSummarySchema, z.any()))

export type KeyGroupSummaryList = z.infer<typeof KeyGroupSummaryListSchema>

export const KeyGroupListSchema = z
  .object({
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing key groups.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum number of key groups requested.' }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of key groups returned in the response.' }),
    ),
    Items: z
      .intersection(
        KeyGroupSummaryListSchema,
        z.any().meta({ description: 'A list of key groups.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of key groups.' })

export type KeyGroupList = z.infer<typeof KeyGroupListSchema>

export const ListKeyGroupsResultSchema = z.object({
  KeyGroupList: z
    .intersection(KeyGroupListSchema, z.any().meta({ description: 'A list of key groups.' }))
    .exactOptional(),
})

export type ListKeyGroupsResult = z.infer<typeof ListKeyGroupsResultSchema>

export const OriginAccessControlSummarySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The unique identifier of the origin access control.' }),
    ),
    Description: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A description of the origin access control.' }),
    ),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A unique name that identifies the origin access control.' }),
    ),
    SigningProtocol: z.intersection(
      OriginAccessControlSigningProtocolsSchema,
      z
        .any()
        .meta({
          description:
            'The signing protocol of the origin access control. The signing protocol determines how CloudFront signs (authenticates) requests. The only valid value is <code>sigv4</code>.',
        }),
    ),
    SigningBehavior: z.intersection(
      OriginAccessControlSigningBehaviorsSchema,
      z
        .any()
        .meta({
          description:
            "<p>A value that specifies which requests CloudFront signs (adds authentication information to). This field can have one of the following values:</p> <ul> <li> <p> <code>never</code> – CloudFront doesn't sign any origin requests.</p> </li> <li> <p> <code>always</code> – CloudFront signs all origin requests, overwriting the <code>Authorization</code> header from the viewer request if necessary.</p> </li> <li> <p> <code>no-override</code> – If the viewer request doesn't contain the <code>Authorization</code> header, CloudFront signs the origin request. If the viewer request contains the <code>Authorization</code> header, CloudFront doesn't sign the origin request, but instead passes along the <code>Authorization</code> header that it received in the viewer request.</p> </li> </ul>",
        }),
    ),
    OriginAccessControlOriginType: z.intersection(
      OriginAccessControlOriginTypesSchema,
      z.any().meta({ description: 'The type of origin that this origin access control is for.' }),
    ),
  })
  .meta({ description: 'A CloudFront origin access control.' })

export type OriginAccessControlSummary = z.infer<typeof OriginAccessControlSummarySchema>

export const OriginAccessControlSummaryListSchema = z.array(
  z.intersection(OriginAccessControlSummarySchema, z.any()),
)

export type OriginAccessControlSummaryList = z.infer<typeof OriginAccessControlSummaryListSchema>

export const OriginAccessControlListSchema = z
  .object({
    Marker: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The value of the <code>Marker</code> field that was provided in the request.',
        }),
    ),
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more items in the list than are in this response, this element is present. It contains the value to use in the <code>Marker</code> field of another request to continue listing origin access controls.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum number of origin access controls requested.' }),
    ),
    IsTruncated: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'If there are more items in the list than are in this response, this value is <code>true</code>.',
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'The number of origin access controls returned in the response.' }),
    ),
    Items: z
      .intersection(
        OriginAccessControlSummaryListSchema,
        z.any().meta({ description: 'Contains the origin access controls in the list.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of CloudFront origin access controls.' })

export type OriginAccessControlList = z.infer<typeof OriginAccessControlListSchema>

export const ListOriginAccessControlsResultSchema = z.object({
  OriginAccessControlList: z
    .intersection(
      OriginAccessControlListSchema,
      z.any().meta({ description: 'A list of origin access controls.' }),
    )
    .exactOptional(),
})

export type ListOriginAccessControlsResult = z.infer<typeof ListOriginAccessControlsResultSchema>

export const OriginRequestPolicyTypeSchema = z.enum(['managed', 'custom'])

export type OriginRequestPolicyType = z.infer<typeof OriginRequestPolicyTypeSchema>

export const OriginRequestPolicySummarySchema = z
  .object({
    Type: z.intersection(
      OriginRequestPolicyTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of origin request policy, either <code>managed</code> (created by Amazon Web Services) or <code>custom</code> (created in this Amazon Web Services account).',
        }),
    ),
    OriginRequestPolicy: z.intersection(
      OriginRequestPolicySchema,
      z.any().meta({ description: 'The origin request policy.' }),
    ),
  })
  .meta({ description: 'Contains an origin request policy.' })

export type OriginRequestPolicySummary = z.infer<typeof OriginRequestPolicySummarySchema>

export const OriginRequestPolicySummaryListSchema = z.array(
  z.intersection(OriginRequestPolicySummarySchema, z.any()),
)

export type OriginRequestPolicySummaryList = z.infer<typeof OriginRequestPolicySummaryListSchema>

export const OriginRequestPolicyListSchema = z
  .object({
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing origin request policies where you left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum number of origin request policies requested.' }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The total number of origin request policies returned in the response.',
        }),
    ),
    Items: z
      .intersection(
        OriginRequestPolicySummaryListSchema,
        z.any().meta({ description: 'Contains the origin request policies in the list.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of origin request policies.' })

export type OriginRequestPolicyList = z.infer<typeof OriginRequestPolicyListSchema>

export const ListOriginRequestPoliciesResultSchema = z.object({
  OriginRequestPolicyList: z
    .intersection(
      OriginRequestPolicyListSchema,
      z.any().meta({ description: 'A list of origin request policies.' }),
    )
    .exactOptional(),
})

export type ListOriginRequestPoliciesResult = z.infer<typeof ListOriginRequestPoliciesResultSchema>

export const PublicKeySummarySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z.any().meta({ description: 'The identifier of the public key.' }),
    ),
    Name: z.intersection(
      StringSchema,
      z.any().meta({ description: 'A name to help identify the public key.' }),
    ),
    CreatedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time when the public key was uploaded.' }),
    ),
    EncodedKey: z.intersection(StringSchema, z.any().meta({ description: 'The public key.' })),
    Comment: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'A comment to describe the public key. The comment cannot be longer than 128 characters.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Contains information about a public key.' })

export type PublicKeySummary = z.infer<typeof PublicKeySummarySchema>

export const PublicKeySummaryListSchema = z.array(z.intersection(PublicKeySummarySchema, z.any()))

export type PublicKeySummaryList = z.infer<typeof PublicKeySummaryListSchema>

export const PublicKeyListSchema = z
  .object({
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more elements to be listed, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your public keys where you left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum number of public keys you want in the response.' }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of public keys in the list.' }),
    ),
    Items: z
      .intersection(
        PublicKeySummaryListSchema,
        z.any().meta({ description: 'A list of public keys.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
  })

export type PublicKeyList = z.infer<typeof PublicKeyListSchema>

export const ListPublicKeysResultSchema = z.object({
  PublicKeyList: z
    .intersection(
      PublicKeyListSchema,
      z
        .any()
        .meta({
          description:
            'Returns a list of all public keys that have been added to CloudFront for this account.',
        }),
    )
    .exactOptional(),
})

export type ListPublicKeysResult = z.infer<typeof ListPublicKeysResultSchema>

export const RealtimeLogConfigListSchema = z.array(RealtimeLogConfigSchema)

export type RealtimeLogConfigList = z.infer<typeof RealtimeLogConfigListSchema>

export const RealtimeLogConfigsSchema = z
  .object({
    MaxItems: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({ description: 'The maximum number of real-time log configurations requested.' }),
    ),
    Items: z
      .intersection(
        RealtimeLogConfigListSchema,
        z.any().meta({ description: 'Contains the list of real-time log configurations.' }),
      )
      .exactOptional(),
    IsTruncated: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more real-time log configurations than are contained in this list.',
        }),
    ),
    Marker: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'This parameter indicates where this list of real-time log configurations begins. This list includes real-time log configurations that occur after the marker.',
        }),
    ),
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing real-time log configurations where you left off. ',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of real-time log configurations.' })

export type RealtimeLogConfigs = z.infer<typeof RealtimeLogConfigsSchema>

export const ListRealtimeLogConfigsResultSchema = z.object({
  RealtimeLogConfigs: z
    .intersection(
      RealtimeLogConfigsSchema,
      z.any().meta({ description: 'A list of real-time log configurations.' }),
    )
    .exactOptional(),
})

export type ListRealtimeLogConfigsResult = z.infer<typeof ListRealtimeLogConfigsResultSchema>

export const ResponseHeadersPolicyTypeSchema = z.enum(['managed', 'custom'])

export type ResponseHeadersPolicyType = z.infer<typeof ResponseHeadersPolicyTypeSchema>

export const ResponseHeadersPolicySummarySchema = z
  .object({
    Type: z.intersection(
      ResponseHeadersPolicyTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of response headers policy, either <code>managed</code> (created by Amazon Web Services) or <code>custom</code> (created in this Amazon Web Services account).',
        }),
    ),
    ResponseHeadersPolicy: z.intersection(
      ResponseHeadersPolicySchema,
      z.any().meta({ description: 'The response headers policy.' }),
    ),
  })
  .meta({ description: 'Contains a response headers policy.' })

export type ResponseHeadersPolicySummary = z.infer<typeof ResponseHeadersPolicySummarySchema>

export const ResponseHeadersPolicySummaryListSchema = z.array(
  z.intersection(ResponseHeadersPolicySummarySchema, z.any()),
)

export type ResponseHeadersPolicySummaryList = z.infer<
  typeof ResponseHeadersPolicySummaryListSchema
>

export const ResponseHeadersPolicyListSchema = z
  .object({
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing response headers policies where you left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The maximum number of response headers policies requested.' }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z.any().meta({ description: 'The number of response headers policies returned.' }),
    ),
    Items: z
      .intersection(
        ResponseHeadersPolicySummaryListSchema,
        z.any().meta({ description: 'The response headers policies in the list.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A list of response headers policies.' })

export type ResponseHeadersPolicyList = z.infer<typeof ResponseHeadersPolicyListSchema>

export const ListResponseHeadersPoliciesResultSchema = z.object({
  ResponseHeadersPolicyList: z
    .intersection(
      ResponseHeadersPolicyListSchema,
      z.any().meta({ description: 'A list of response headers policies.' }),
    )
    .exactOptional(),
})

export type ListResponseHeadersPoliciesResult = z.infer<
  typeof ListResponseHeadersPoliciesResultSchema
>

export const StreamingDistributionSummarySchema = z
  .object({
    Id: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The identifier for the distribution, for example, <code>EDFDVBD632BHDS5</code>.',
        }),
    ),
    ARN: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The ARN (Amazon Resource Name) for the streaming distribution. For example: <code>arn:aws:cloudfront::123456789012:streaming-distribution/EDFDVBD632BHDS5</code>, where <code>123456789012</code> is your Amazon Web Services account ID.',
        }),
    ),
    Status: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Indicates the current status of the distribution. When the status is <code>Deployed</code>, the distribution's information is fully propagated throughout the Amazon CloudFront system.",
        }),
    ),
    LastModifiedTime: z.intersection(
      TimestampSchema,
      z.any().meta({ description: 'The date and time the distribution was last modified.' }),
    ),
    DomainName: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The domain name corresponding to the distribution, for example, <code>d111111abcdef8.cloudfront.net</code>.',
        }),
    ),
    S3Origin: z.intersection(
      S3OriginSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
        }),
    ),
    Aliases: z.intersection(
      AliasesSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about CNAMEs (alternate domain names), if any, for this streaming distribution.',
        }),
    ),
    TrustedSigners: z.intersection(
      TrustedSignersSchema,
      z
        .any()
        .meta({
          description:
            '<p>A complex type that specifies the Amazon Web Services accounts, if any, that you want to allow to create signed URLs for private content. If you want to require signed URLs in requests for objects in the target origin that match the <code>PathPattern</code> for this cache behavior, specify <code>true</code> for <code>Enabled</code>, and specify the applicable values for <code>Quantity</code> and <code>Items</code>.If you don\'t want to require signed URLs in requests for objects that match <code>PathPattern</code>, specify <code>false</code> for <code>Enabled</code> and <code>0</code> for <code>Quantity</code>. Omit <code>Items</code>. To add, change, or remove one or more trusted signers, change <code>Enabled</code> to <code>true</code> (if it\'s currently <code>false</code>), change <code>Quantity</code> as applicable, and specify all of the trusted signers that you want to include in the updated distribution.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
    ),
    Comment: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The comment originally specified when this distribution was created.',
        }),
    ),
    PriceClass: z.intersection(
      PriceClassSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about price class for this streaming distribution.',
        }),
    ),
    Enabled: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'Whether the distribution is enabled to accept end user requests for content.',
        }),
    ),
  })
  .meta({ description: 'A summary of the information for a CloudFront streaming distribution.' })

export type StreamingDistributionSummary = z.infer<typeof StreamingDistributionSummarySchema>

export const StreamingDistributionSummaryListSchema = z.array(
  z.intersection(StreamingDistributionSummarySchema, z.any()),
)

export type StreamingDistributionSummaryList = z.infer<
  typeof StreamingDistributionSummaryListSchema
>

export const StreamingDistributionListSchema = z
  .object({
    Marker: z.intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The value you provided for the <code>Marker</code> request parameter.',
        }),
    ),
    NextMarker: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value you can use for the <code>Marker</code> request parameter to continue listing your RTMP distributions where they left off.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description: 'The value you provided for the <code>MaxItems</code> request parameter.',
        }),
    ),
    IsTruncated: z.intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether more streaming distributions remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more distributions in the list. ',
        }),
    ),
    Quantity: z.intersection(
      IntegerSchema,
      z
        .any()
        .meta({
          description:
            'The number of streaming distributions that were created by the current Amazon Web Services account. ',
        }),
    ),
    Items: z
      .intersection(
        StreamingDistributionSummaryListSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains one <code>StreamingDistributionSummary</code> element for each distribution that was created by the current Amazon Web Services account.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A streaming distribution list.' })

export type StreamingDistributionList = z.infer<typeof StreamingDistributionListSchema>

export const ListStreamingDistributionsResultSchema = z
  .object({
    StreamingDistributionList: z
      .intersection(
        StreamingDistributionListSchema,
        z.any().meta({ description: 'The <code>StreamingDistributionList</code> type.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type ListStreamingDistributionsResult = z.infer<
  typeof ListStreamingDistributionsResultSchema
>

export const ListTagsForResourceResultSchema = z
  .object({
    Tags: z.intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains zero or more <code>Tag</code> elements.',
        }),
    ),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type ListTagsForResourceResult = z.infer<typeof ListTagsForResourceResultSchema>

export const PublishFunctionResultSchema = z.object({
  FunctionSummary: z
    .intersection(
      FunctionSummarySchema,
      z
        .any()
        .meta({
          description:
            'Contains configuration information and metadata about a CloudFront function.',
        }),
    )
    .exactOptional(),
})

export type PublishFunctionResult = z.infer<typeof PublishFunctionResultSchema>

export const FunctionExecutionLogListSchema = z.array(StringSchema)

export type FunctionExecutionLogList = z.infer<typeof FunctionExecutionLogListSchema>

export const TestResultSchema = z
  .object({
    FunctionSummary: z
      .intersection(
        FunctionSummarySchema,
        z
          .any()
          .meta({
            description:
              'Contains configuration information and metadata about the CloudFront function that was tested.',
          }),
      )
      .exactOptional(),
    ComputeUtilization: z
      .intersection(
        StringSchema,
        z
          .any()
          .meta({
            description:
              'The amount of time that the function took to run as a percentage of the maximum allowed time. For example, a compute utilization of 35 means that the function completed in 35% of the maximum allowed time.',
          }),
      )
      .exactOptional(),
    FunctionExecutionLogs: z
      .intersection(
        FunctionExecutionLogListSchema,
        z
          .any()
          .meta({
            description:
              'Contains the log lines that the function wrote (if any) when running the test.',
          }),
      )
      .exactOptional(),
    FunctionErrorMessage: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description:
              'If the result of testing the function was an error, this field contains the error message.',
          }),
      )
      .exactOptional(),
    FunctionOutput: z
      .intersection(
        SensitiveStringTypeSchema,
        z
          .any()
          .meta({
            description:
              'The event object returned by the function. For more information about the structure of the event object, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/functions-event-structure.html">Event object structure</a> in the <i>Amazon CloudFront Developer Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Contains the result of testing a CloudFront function with <code>TestFunction</code>.',
  })

export type TestResult = z.infer<typeof TestResultSchema>

export const TestFunctionResultSchema = z.object({
  TestResult: z
    .intersection(
      TestResultSchema,
      z
        .any()
        .meta({
          description:
            'An object that represents the result of running the function with the provided event object.',
        }),
    )
    .exactOptional(),
})

export type TestFunctionResult = z.infer<typeof TestFunctionResultSchema>

export const TestFunctionFailedSchema = z.any()

export type TestFunctionFailed = z.infer<typeof TestFunctionFailedSchema>

export const TagKeyListSchema = z.array(z.intersection(TagKeySchema, z.any()))

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const UpdateCachePolicyResultSchema = z.object({
  CachePolicy: z
    .intersection(CachePolicySchema, z.any().meta({ description: 'A cache policy.' }))
    .exactOptional(),
})

export type UpdateCachePolicyResult = z.infer<typeof UpdateCachePolicyResultSchema>

export const UpdateCloudFrontOriginAccessIdentityResultSchema = z
  .object({
    CloudFrontOriginAccessIdentity: z
      .intersection(
        CloudFrontOriginAccessIdentitySchema,
        z.any().meta({ description: "The origin access identity's information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type UpdateCloudFrontOriginAccessIdentityResult = z.infer<
  typeof UpdateCloudFrontOriginAccessIdentityResultSchema
>

export const UpdateContinuousDeploymentPolicyResultSchema = z.object({
  ContinuousDeploymentPolicy: z
    .intersection(
      ContinuousDeploymentPolicySchema,
      z.any().meta({ description: 'A continuous deployment policy.' }),
    )
    .exactOptional(),
})

export type UpdateContinuousDeploymentPolicyResult = z.infer<
  typeof UpdateContinuousDeploymentPolicyResultSchema
>

export const UpdateDistributionResultSchema = z
  .object({
    Distribution: z
      .intersection(
        DistributionSchema,
        z.any().meta({ description: "The distribution's information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type UpdateDistributionResult = z.infer<typeof UpdateDistributionResultSchema>

export const UpdateDistributionWithStagingConfigResultSchema = z.object({
  Distribution: DistributionSchema.exactOptional(),
})

export type UpdateDistributionWithStagingConfigResult = z.infer<
  typeof UpdateDistributionWithStagingConfigResultSchema
>

export const UpdateFieldLevelEncryptionConfigResultSchema = z.object({
  FieldLevelEncryption: z
    .intersection(
      FieldLevelEncryptionSchema,
      z.any().meta({ description: 'Return the results of updating the configuration.' }),
    )
    .exactOptional(),
})

export type UpdateFieldLevelEncryptionConfigResult = z.infer<
  typeof UpdateFieldLevelEncryptionConfigResultSchema
>

export const UpdateFieldLevelEncryptionProfileResultSchema = z.object({
  FieldLevelEncryptionProfile: z
    .intersection(
      FieldLevelEncryptionProfileSchema,
      z.any().meta({ description: 'Return the results of updating the profile.' }),
    )
    .exactOptional(),
})

export type UpdateFieldLevelEncryptionProfileResult = z.infer<
  typeof UpdateFieldLevelEncryptionProfileResultSchema
>

export const UpdateFunctionResultSchema = z.object({
  FunctionSummary: z
    .intersection(
      FunctionSummarySchema,
      z
        .any()
        .meta({
          description:
            'Contains configuration information and metadata about a CloudFront function.',
        }),
    )
    .exactOptional(),
})

export type UpdateFunctionResult = z.infer<typeof UpdateFunctionResultSchema>

export const UpdateKeyGroupResultSchema = z.object({
  KeyGroup: z
    .intersection(
      KeyGroupSchema,
      z.any().meta({ description: 'The key group that was just updated.' }),
    )
    .exactOptional(),
})

export type UpdateKeyGroupResult = z.infer<typeof UpdateKeyGroupResultSchema>

export const UpdateOriginAccessControlResultSchema = z.object({
  OriginAccessControl: z
    .intersection(
      OriginAccessControlSchema,
      z.any().meta({ description: 'The origin access control after it has been updated.' }),
    )
    .exactOptional(),
})

export type UpdateOriginAccessControlResult = z.infer<typeof UpdateOriginAccessControlResultSchema>

export const UpdateOriginRequestPolicyResultSchema = z.object({
  OriginRequestPolicy: z
    .intersection(
      OriginRequestPolicySchema,
      z.any().meta({ description: 'An origin request policy.' }),
    )
    .exactOptional(),
})

export type UpdateOriginRequestPolicyResult = z.infer<typeof UpdateOriginRequestPolicyResultSchema>

export const UpdatePublicKeyResultSchema = z.object({
  PublicKey: z
    .intersection(PublicKeySchema, z.any().meta({ description: 'The public key.' }))
    .exactOptional(),
})

export type UpdatePublicKeyResult = z.infer<typeof UpdatePublicKeyResultSchema>

export const CannotChangeImmutablePublicKeyFieldsSchema = z.any()

export type CannotChangeImmutablePublicKeyFields = z.infer<
  typeof CannotChangeImmutablePublicKeyFieldsSchema
>

export const UpdateRealtimeLogConfigResultSchema = z.object({
  RealtimeLogConfig: z
    .intersection(
      RealtimeLogConfigSchema,
      z.any().meta({ description: 'A real-time log configuration.' }),
    )
    .exactOptional(),
})

export type UpdateRealtimeLogConfigResult = z.infer<typeof UpdateRealtimeLogConfigResultSchema>

export const UpdateResponseHeadersPolicyResultSchema = z.object({
  ResponseHeadersPolicy: z
    .intersection(
      ResponseHeadersPolicySchema,
      z.any().meta({ description: 'A response headers policy.' }),
    )
    .exactOptional(),
})

export type UpdateResponseHeadersPolicyResult = z.infer<
  typeof UpdateResponseHeadersPolicyResultSchema
>

export const UpdateStreamingDistributionResultSchema = z
  .object({
    StreamingDistribution: z
      .intersection(
        StreamingDistributionSchema,
        z.any().meta({ description: "The streaming distribution's information." }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The returned result of the corresponding request.' })

export type UpdateStreamingDistributionResult = z.infer<
  typeof UpdateStreamingDistributionResultSchema
>

export const AssociateAliasRequestSchema = z.object({})

export type AssociateAliasRequest = z.infer<typeof AssociateAliasRequestSchema>

export const CopyDistributionRequestSchema = z.object({
  CallerReference: z.intersection(
    StringSchema,
    z
      .any()
      .meta({
        description:
          'A value that uniquely identifies a request to create a resource. This helps to prevent CloudFront from creating a duplicate resource if you accidentally resubmit an identical request.',
      }),
  ),
  Enabled: z
    .intersection(
      BooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>A Boolean flag to specify the state of the staging distribution when it's created. When you set this value to <code>True</code>, the staging distribution is enabled. When you set this value to <code>False</code>, the staging distribution is disabled.</p> <p>If you omit this field, the default value is <code>True</code>.</p>",
        }),
    )
    .exactOptional(),
})

export type CopyDistributionRequest = z.infer<typeof CopyDistributionRequestSchema>

export const CreateCachePolicyRequestSchema = z.object({
  CachePolicyConfig: z.intersection(
    CachePolicyConfigSchema,
    z.any().meta({ description: 'A cache policy configuration.' }),
  ),
})

export type CreateCachePolicyRequest = z.infer<typeof CreateCachePolicyRequestSchema>

export const CreateCloudFrontOriginAccessIdentityRequestSchema = z
  .object({
    CloudFrontOriginAccessIdentityConfig: z.intersection(
      CloudFrontOriginAccessIdentityConfigSchema,
      z.any().meta({ description: 'The current configuration information for the identity.' }),
    ),
  })
  .meta({
    description:
      'The request to create a new origin access identity (OAI). An origin access identity is a special CloudFront user that you can associate with Amazon S3 origins, so that you can secure all or just some of your Amazon S3 content. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html"> Restricting Access to Amazon S3 Content by Using an Origin Access Identity</a> in the <i>Amazon CloudFront Developer Guide</i>.',
  })

export type CreateCloudFrontOriginAccessIdentityRequest = z.infer<
  typeof CreateCloudFrontOriginAccessIdentityRequestSchema
>

export const CreateContinuousDeploymentPolicyRequestSchema = z.object({
  ContinuousDeploymentPolicyConfig: z.intersection(
    ContinuousDeploymentPolicyConfigSchema,
    z.any().meta({ description: 'Contains the configuration for a continuous deployment policy.' }),
  ),
})

export type CreateContinuousDeploymentPolicyRequest = z.infer<
  typeof CreateContinuousDeploymentPolicyRequestSchema
>

export const CreateDistributionRequestSchema = z
  .object({
    DistributionConfig: z.intersection(
      DistributionConfigSchema,
      z.any().meta({ description: "The distribution's configuration information." }),
    ),
  })
  .meta({ description: 'The request to create a new distribution.' })

export type CreateDistributionRequest = z.infer<typeof CreateDistributionRequestSchema>

export const DistributionConfigWithTagsSchema = z
  .object({
    DistributionConfig: z.intersection(
      DistributionConfigSchema,
      z.any().meta({ description: 'A distribution configuration.' }),
    ),
    Tags: z.intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains zero or more <code>Tag</code> elements.',
        }),
    ),
  })
  .meta({
    description:
      'A distribution Configuration and a list of tags to be associated with the distribution.',
  })

export type DistributionConfigWithTags = z.infer<typeof DistributionConfigWithTagsSchema>

export const CreateDistributionWithTagsRequestSchema = z
  .object({
    DistributionConfigWithTags: z.intersection(
      DistributionConfigWithTagsSchema,
      z.any().meta({ description: "The distribution's configuration information." }),
    ),
  })
  .meta({ description: 'The request to create a new distribution with tags.' })

export type CreateDistributionWithTagsRequest = z.infer<
  typeof CreateDistributionWithTagsRequestSchema
>

export const CreateFieldLevelEncryptionConfigRequestSchema = z.object({
  FieldLevelEncryptionConfig: z.intersection(
    FieldLevelEncryptionConfigSchema,
    z
      .any()
      .meta({ description: 'The request to create a new field-level encryption configuration.' }),
  ),
})

export type CreateFieldLevelEncryptionConfigRequest = z.infer<
  typeof CreateFieldLevelEncryptionConfigRequestSchema
>

export const CreateFieldLevelEncryptionProfileRequestSchema = z.object({
  FieldLevelEncryptionProfileConfig: z.intersection(
    FieldLevelEncryptionProfileConfigSchema,
    z.any().meta({ description: 'The request to create a field-level encryption profile.' }),
  ),
})

export type CreateFieldLevelEncryptionProfileRequest = z.infer<
  typeof CreateFieldLevelEncryptionProfileRequestSchema
>

export const CreateFunctionRequestSchema = z.object({
  Name: z.intersection(
    FunctionNameSchema,
    z.any().meta({ description: 'A name to identify the function.' }),
  ),
  FunctionConfig: z.intersection(
    FunctionConfigSchema,
    z
      .any()
      .meta({
        description:
          "Configuration information about the function, including an optional comment and the function's runtime.",
      }),
  ),
  FunctionCode: z.intersection(
    FunctionBlobSchema,
    z
      .any()
      .meta({
        description:
          'The function code. For more information about writing a CloudFront function, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/writing-function-code.html">Writing function code for CloudFront Functions</a> in the <i>Amazon CloudFront Developer Guide</i>.',
      }),
  ),
})

export type CreateFunctionRequest = z.infer<typeof CreateFunctionRequestSchema>

export const CreateInvalidationRequestSchema = z
  .object({
    InvalidationBatch: z.intersection(
      InvalidationBatchSchema,
      z.any().meta({ description: 'The batch information for the invalidation.' }),
    ),
  })
  .meta({ description: 'The request to create an invalidation.' })

export type CreateInvalidationRequest = z.infer<typeof CreateInvalidationRequestSchema>

export const CreateKeyGroupRequestSchema = z.object({
  KeyGroupConfig: z.intersection(
    KeyGroupConfigSchema,
    z.any().meta({ description: 'A key group configuration.' }),
  ),
})

export type CreateKeyGroupRequest = z.infer<typeof CreateKeyGroupRequestSchema>

export const CreateMonitoringSubscriptionRequestSchema = z.object({
  MonitoringSubscription: z.intersection(
    MonitoringSubscriptionSchema,
    z
      .any()
      .meta({
        description:
          'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
      }),
  ),
})

export type CreateMonitoringSubscriptionRequest = z.infer<
  typeof CreateMonitoringSubscriptionRequestSchema
>

export const CreateOriginAccessControlRequestSchema = z.object({
  OriginAccessControlConfig: z.intersection(
    OriginAccessControlConfigSchema,
    z.any().meta({ description: 'Contains the origin access control.' }),
  ),
})

export type CreateOriginAccessControlRequest = z.infer<
  typeof CreateOriginAccessControlRequestSchema
>

export const CreateOriginRequestPolicyRequestSchema = z.object({
  OriginRequestPolicyConfig: z.intersection(
    OriginRequestPolicyConfigSchema,
    z.any().meta({ description: 'An origin request policy configuration.' }),
  ),
})

export type CreateOriginRequestPolicyRequest = z.infer<
  typeof CreateOriginRequestPolicyRequestSchema
>

export const CreatePublicKeyRequestSchema = z.object({
  PublicKeyConfig: z.intersection(
    PublicKeyConfigSchema,
    z.any().meta({ description: 'A CloudFront public key configuration.' }),
  ),
})

export type CreatePublicKeyRequest = z.infer<typeof CreatePublicKeyRequestSchema>

export const CreateRealtimeLogConfigRequestSchema = z.object({
  EndPoints: z.intersection(
    EndPointListSchema,
    z
      .any()
      .meta({
        description:
          'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
      }),
  ),
  Fields: z.intersection(
    FieldListSchema,
    z
      .any()
      .meta({
        description:
          '<p>A list of fields to include in each real-time log record.</p> <p>For more information about fields, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields">Real-time log configuration fields</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      }),
  ),
  Name: z.intersection(
    StringSchema,
    z.any().meta({ description: 'A unique name to identify this real-time log configuration.' }),
  ),
  SamplingRate: z.intersection(
    LongSchema,
    z
      .any()
      .meta({
        description:
          'The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. You must provide an integer between 1 and 100, inclusive.',
      }),
  ),
})

export type CreateRealtimeLogConfigRequest = z.infer<typeof CreateRealtimeLogConfigRequestSchema>

export const CreateResponseHeadersPolicyRequestSchema = z.object({
  ResponseHeadersPolicyConfig: z.intersection(
    ResponseHeadersPolicyConfigSchema,
    z
      .any()
      .meta({
        description:
          'Contains metadata about the response headers policy, and a set of configurations that specify the HTTP headers.',
      }),
  ),
})

export type CreateResponseHeadersPolicyRequest = z.infer<
  typeof CreateResponseHeadersPolicyRequestSchema
>

export const CreateStreamingDistributionRequestSchema = z
  .object({
    StreamingDistributionConfig: z.intersection(
      StreamingDistributionConfigSchema,
      z.any().meta({ description: "The streaming distribution's configuration information." }),
    ),
  })
  .meta({ description: 'The request to create a new streaming distribution.' })

export type CreateStreamingDistributionRequest = z.infer<
  typeof CreateStreamingDistributionRequestSchema
>

export const StreamingDistributionConfigWithTagsSchema = z
  .object({
    StreamingDistributionConfig: z.intersection(
      StreamingDistributionConfigSchema,
      z.any().meta({ description: 'A streaming distribution Configuration.' }),
    ),
    Tags: z.intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains zero or more <code>Tag</code> elements.',
        }),
    ),
  })
  .meta({
    description:
      'A streaming distribution Configuration and a list of tags to be associated with the streaming distribution.',
  })

export type StreamingDistributionConfigWithTags = z.infer<
  typeof StreamingDistributionConfigWithTagsSchema
>

export const CreateStreamingDistributionWithTagsRequestSchema = z
  .object({
    StreamingDistributionConfigWithTags: z.intersection(
      StreamingDistributionConfigWithTagsSchema,
      z.any().meta({ description: "The streaming distribution's configuration information." }),
    ),
  })
  .meta({ description: 'The request to create a new streaming distribution with tags.' })

export type CreateStreamingDistributionWithTagsRequest = z.infer<
  typeof CreateStreamingDistributionWithTagsRequestSchema
>

export const DeleteCachePolicyRequestSchema = z.object({})

export type DeleteCachePolicyRequest = z.infer<typeof DeleteCachePolicyRequestSchema>

export const DeleteCloudFrontOriginAccessIdentityRequestSchema = z
  .object({})
  .meta({ description: 'Deletes a origin access identity.' })

export type DeleteCloudFrontOriginAccessIdentityRequest = z.infer<
  typeof DeleteCloudFrontOriginAccessIdentityRequestSchema
>

export const DeleteContinuousDeploymentPolicyRequestSchema = z.object({})

export type DeleteContinuousDeploymentPolicyRequest = z.infer<
  typeof DeleteContinuousDeploymentPolicyRequestSchema
>

export const DeleteDistributionRequestSchema = z
  .object({})
  .meta({
    description:
      '<p>This action deletes a web distribution. To delete a web distribution using the CloudFront API, perform the following steps.</p> <p> <b>To delete a web distribution using the CloudFront API:</b> </p> <ol> <li> <p>Disable the web distribution</p> </li> <li> <p>Submit a <code>GET Distribution Config</code> request to get the current configuration and the <code>Etag</code> header for the distribution.</p> </li> <li> <p>Update the XML document that was returned in the response to your <code>GET Distribution Config</code> request to change the value of <code>Enabled</code> to <code>false</code>.</p> </li> <li> <p>Submit a <code>PUT Distribution Config</code> request to update the configuration for your distribution. In the request body, include the XML document that you updated in Step 3. Set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Distribution Config</code> request in Step 2.</p> </li> <li> <p>Review the response to the <code>PUT Distribution Config</code> request to confirm that the distribution was successfully disabled.</p> </li> <li> <p>Submit a <code>GET Distribution</code> request to confirm that your changes have propagated. When propagation is complete, the value of <code>Status</code> is <code>Deployed</code>.</p> </li> <li> <p>Submit a <code>DELETE Distribution</code> request. Set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Distribution Config</code> request in Step 6.</p> </li> <li> <p>Review the response to your <code>DELETE Distribution</code> request to confirm that the distribution was successfully deleted.</p> </li> </ol> <p>For information about deleting a distribution using the CloudFront console, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowToDeleteDistribution.html">Deleting a Distribution</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  })

export type DeleteDistributionRequest = z.infer<typeof DeleteDistributionRequestSchema>

export const DeleteFieldLevelEncryptionConfigRequestSchema = z.object({})

export type DeleteFieldLevelEncryptionConfigRequest = z.infer<
  typeof DeleteFieldLevelEncryptionConfigRequestSchema
>

export const DeleteFieldLevelEncryptionProfileRequestSchema = z.object({})

export type DeleteFieldLevelEncryptionProfileRequest = z.infer<
  typeof DeleteFieldLevelEncryptionProfileRequestSchema
>

export const DeleteFunctionRequestSchema = z.object({})

export type DeleteFunctionRequest = z.infer<typeof DeleteFunctionRequestSchema>

export const DeleteKeyGroupRequestSchema = z.object({})

export type DeleteKeyGroupRequest = z.infer<typeof DeleteKeyGroupRequestSchema>

export const DeleteMonitoringSubscriptionRequestSchema = z.object({})

export type DeleteMonitoringSubscriptionRequest = z.infer<
  typeof DeleteMonitoringSubscriptionRequestSchema
>

export const DeleteOriginAccessControlRequestSchema = z.object({})

export type DeleteOriginAccessControlRequest = z.infer<
  typeof DeleteOriginAccessControlRequestSchema
>

export const DeleteOriginRequestPolicyRequestSchema = z.object({})

export type DeleteOriginRequestPolicyRequest = z.infer<
  typeof DeleteOriginRequestPolicyRequestSchema
>

export const DeletePublicKeyRequestSchema = z.object({})

export type DeletePublicKeyRequest = z.infer<typeof DeletePublicKeyRequestSchema>

export const DeleteRealtimeLogConfigRequestSchema = z.object({
  Name: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the real-time log configuration to delete.' }),
    )
    .exactOptional(),
  ARN: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the real-time log configuration to delete.',
        }),
    )
    .exactOptional(),
})

export type DeleteRealtimeLogConfigRequest = z.infer<typeof DeleteRealtimeLogConfigRequestSchema>

export const DeleteResponseHeadersPolicyRequestSchema = z.object({})

export type DeleteResponseHeadersPolicyRequest = z.infer<
  typeof DeleteResponseHeadersPolicyRequestSchema
>

export const DeleteStreamingDistributionRequestSchema = z
  .object({})
  .meta({ description: 'The request to delete a streaming distribution.' })

export type DeleteStreamingDistributionRequest = z.infer<
  typeof DeleteStreamingDistributionRequestSchema
>

export const DescribeFunctionRequestSchema = z.object({})

export type DescribeFunctionRequest = z.infer<typeof DescribeFunctionRequestSchema>

export const FunctionEventObjectSchema = z.string().max(40960)

export type FunctionEventObject = z.infer<typeof FunctionEventObjectSchema>

export const GetCachePolicyConfigRequestSchema = z.object({})

export type GetCachePolicyConfigRequest = z.infer<typeof GetCachePolicyConfigRequestSchema>

export const GetCachePolicyRequestSchema = z.object({})

export type GetCachePolicyRequest = z.infer<typeof GetCachePolicyRequestSchema>

export const GetCloudFrontOriginAccessIdentityConfigRequestSchema = z
  .object({})
  .meta({
    description:
      'The origin access identity\'s configuration information. For more information, see <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CloudFrontOriginAccessIdentityConfig.html">CloudFrontOriginAccessIdentityConfig</a>.',
  })

export type GetCloudFrontOriginAccessIdentityConfigRequest = z.infer<
  typeof GetCloudFrontOriginAccessIdentityConfigRequestSchema
>

export const GetCloudFrontOriginAccessIdentityRequestSchema = z
  .object({})
  .meta({ description: "The request to get an origin access identity's information." })

export type GetCloudFrontOriginAccessIdentityRequest = z.infer<
  typeof GetCloudFrontOriginAccessIdentityRequestSchema
>

export const GetContinuousDeploymentPolicyConfigRequestSchema = z.object({})

export type GetContinuousDeploymentPolicyConfigRequest = z.infer<
  typeof GetContinuousDeploymentPolicyConfigRequestSchema
>

export const GetContinuousDeploymentPolicyRequestSchema = z.object({})

export type GetContinuousDeploymentPolicyRequest = z.infer<
  typeof GetContinuousDeploymentPolicyRequestSchema
>

export const GetDistributionConfigRequestSchema = z
  .object({})
  .meta({ description: 'The request to get a distribution configuration.' })

export type GetDistributionConfigRequest = z.infer<typeof GetDistributionConfigRequestSchema>

export const GetDistributionRequestSchema = z
  .object({})
  .meta({ description: "The request to get a distribution's information." })

export type GetDistributionRequest = z.infer<typeof GetDistributionRequestSchema>

export const GetFieldLevelEncryptionConfigRequestSchema = z.object({})

export type GetFieldLevelEncryptionConfigRequest = z.infer<
  typeof GetFieldLevelEncryptionConfigRequestSchema
>

export const GetFieldLevelEncryptionProfileConfigRequestSchema = z.object({})

export type GetFieldLevelEncryptionProfileConfigRequest = z.infer<
  typeof GetFieldLevelEncryptionProfileConfigRequestSchema
>

export const GetFieldLevelEncryptionProfileRequestSchema = z.object({})

export type GetFieldLevelEncryptionProfileRequest = z.infer<
  typeof GetFieldLevelEncryptionProfileRequestSchema
>

export const GetFieldLevelEncryptionRequestSchema = z.object({})

export type GetFieldLevelEncryptionRequest = z.infer<typeof GetFieldLevelEncryptionRequestSchema>

export const GetFunctionRequestSchema = z.object({})

export type GetFunctionRequest = z.infer<typeof GetFunctionRequestSchema>

export const GetInvalidationRequestSchema = z
  .object({})
  .meta({ description: "The request to get an invalidation's information." })

export type GetInvalidationRequest = z.infer<typeof GetInvalidationRequestSchema>

export const GetKeyGroupConfigRequestSchema = z.object({})

export type GetKeyGroupConfigRequest = z.infer<typeof GetKeyGroupConfigRequestSchema>

export const GetKeyGroupRequestSchema = z.object({})

export type GetKeyGroupRequest = z.infer<typeof GetKeyGroupRequestSchema>

export const GetMonitoringSubscriptionRequestSchema = z.object({})

export type GetMonitoringSubscriptionRequest = z.infer<
  typeof GetMonitoringSubscriptionRequestSchema
>

export const GetOriginAccessControlConfigRequestSchema = z.object({})

export type GetOriginAccessControlConfigRequest = z.infer<
  typeof GetOriginAccessControlConfigRequestSchema
>

export const GetOriginAccessControlRequestSchema = z.object({})

export type GetOriginAccessControlRequest = z.infer<typeof GetOriginAccessControlRequestSchema>

export const GetOriginRequestPolicyConfigRequestSchema = z.object({})

export type GetOriginRequestPolicyConfigRequest = z.infer<
  typeof GetOriginRequestPolicyConfigRequestSchema
>

export const GetOriginRequestPolicyRequestSchema = z.object({})

export type GetOriginRequestPolicyRequest = z.infer<typeof GetOriginRequestPolicyRequestSchema>

export const GetPublicKeyConfigRequestSchema = z.object({})

export type GetPublicKeyConfigRequest = z.infer<typeof GetPublicKeyConfigRequestSchema>

export const GetPublicKeyRequestSchema = z.object({})

export type GetPublicKeyRequest = z.infer<typeof GetPublicKeyRequestSchema>

export const GetRealtimeLogConfigRequestSchema = z.object({
  Name: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name of the real-time log configuration to get.' }),
    )
    .exactOptional(),
  ARN: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) of the real-time log configuration to get.',
        }),
    )
    .exactOptional(),
})

export type GetRealtimeLogConfigRequest = z.infer<typeof GetRealtimeLogConfigRequestSchema>

export const GetResponseHeadersPolicyConfigRequestSchema = z.object({})

export type GetResponseHeadersPolicyConfigRequest = z.infer<
  typeof GetResponseHeadersPolicyConfigRequestSchema
>

export const GetResponseHeadersPolicyRequestSchema = z.object({})

export type GetResponseHeadersPolicyRequest = z.infer<typeof GetResponseHeadersPolicyRequestSchema>

export const GetStreamingDistributionConfigRequestSchema = z
  .object({})
  .meta({ description: 'To request to get a streaming distribution configuration.' })

export type GetStreamingDistributionConfigRequest = z.infer<
  typeof GetStreamingDistributionConfigRequestSchema
>

export const GetStreamingDistributionRequestSchema = z
  .object({})
  .meta({ description: "The request to get a streaming distribution's information." })

export type GetStreamingDistributionRequest = z.infer<typeof GetStreamingDistributionRequestSchema>

export const ListCachePoliciesRequestSchema = z.object({})

export type ListCachePoliciesRequest = z.infer<typeof ListCachePoliciesRequestSchema>

export const ListCloudFrontOriginAccessIdentitiesRequestSchema = z
  .object({})
  .meta({ description: 'The request to list origin access identities.' })

export type ListCloudFrontOriginAccessIdentitiesRequest = z.infer<
  typeof ListCloudFrontOriginAccessIdentitiesRequestSchema
>

export const DistributionIdStringSchema = z.string().max(25)

export type DistributionIdString = z.infer<typeof DistributionIdStringSchema>

export const AliasStringSchema = z.string().max(253)

export type AliasString = z.infer<typeof AliasStringSchema>

export const ListConflictingAliasesMaxItemsIntegerSchema = z.int().max(100)

export type ListConflictingAliasesMaxItemsInteger = z.infer<
  typeof ListConflictingAliasesMaxItemsIntegerSchema
>

export const ListConflictingAliasesRequestSchema = z.object({})

export type ListConflictingAliasesRequest = z.infer<typeof ListConflictingAliasesRequestSchema>

export const ListContinuousDeploymentPoliciesRequestSchema = z.object({})

export type ListContinuousDeploymentPoliciesRequest = z.infer<
  typeof ListContinuousDeploymentPoliciesRequestSchema
>

export const ListDistributionsByCachePolicyIdRequestSchema = z.object({})

export type ListDistributionsByCachePolicyIdRequest = z.infer<
  typeof ListDistributionsByCachePolicyIdRequestSchema
>

export const ListDistributionsByKeyGroupRequestSchema = z.object({})

export type ListDistributionsByKeyGroupRequest = z.infer<
  typeof ListDistributionsByKeyGroupRequestSchema
>

export const ListDistributionsByOriginRequestPolicyIdRequestSchema = z.object({})

export type ListDistributionsByOriginRequestPolicyIdRequest = z.infer<
  typeof ListDistributionsByOriginRequestPolicyIdRequestSchema
>

export const ListDistributionsByRealtimeLogConfigRequestSchema = z.object({
  Marker: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            "Use this field when paginating results to indicate where to begin in your list of distributions. The response includes distributions in the list that occur after the marker. To get the next page of the list, set this field's value to the value of <code>NextMarker</code> from the current page's response.",
        }),
    )
    .exactOptional(),
  MaxItems: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The maximum number of distributions that you want in the response.',
        }),
    )
    .exactOptional(),
  RealtimeLogConfigName: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the real-time log configuration whose associated distributions you want to list.',
        }),
    )
    .exactOptional(),
  RealtimeLogConfigArn: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the real-time log configuration whose associated distributions you want to list.',
        }),
    )
    .exactOptional(),
})

export type ListDistributionsByRealtimeLogConfigRequest = z.infer<
  typeof ListDistributionsByRealtimeLogConfigRequestSchema
>

export const ListDistributionsByResponseHeadersPolicyIdRequestSchema = z.object({})

export type ListDistributionsByResponseHeadersPolicyIdRequest = z.infer<
  typeof ListDistributionsByResponseHeadersPolicyIdRequestSchema
>

export const ListDistributionsByWebACLIdRequestSchema = z
  .object({})
  .meta({
    description:
      'The request to list distributions that are associated with a specified WAF web ACL.',
  })

export type ListDistributionsByWebACLIdRequest = z.infer<
  typeof ListDistributionsByWebACLIdRequestSchema
>

export const ListDistributionsRequestSchema = z
  .object({})
  .meta({ description: 'The request to list your distributions.' })

export type ListDistributionsRequest = z.infer<typeof ListDistributionsRequestSchema>

export const ListFieldLevelEncryptionConfigsRequestSchema = z.object({})

export type ListFieldLevelEncryptionConfigsRequest = z.infer<
  typeof ListFieldLevelEncryptionConfigsRequestSchema
>

export const ListFieldLevelEncryptionProfilesRequestSchema = z.object({})

export type ListFieldLevelEncryptionProfilesRequest = z.infer<
  typeof ListFieldLevelEncryptionProfilesRequestSchema
>

export const ListFunctionsRequestSchema = z.object({})

export type ListFunctionsRequest = z.infer<typeof ListFunctionsRequestSchema>

export const ListInvalidationsRequestSchema = z
  .object({})
  .meta({ description: 'The request to list invalidations.' })

export type ListInvalidationsRequest = z.infer<typeof ListInvalidationsRequestSchema>

export const ListKeyGroupsRequestSchema = z.object({})

export type ListKeyGroupsRequest = z.infer<typeof ListKeyGroupsRequestSchema>

export const ListOriginAccessControlsRequestSchema = z.object({})

export type ListOriginAccessControlsRequest = z.infer<typeof ListOriginAccessControlsRequestSchema>

export const ListOriginRequestPoliciesRequestSchema = z.object({})

export type ListOriginRequestPoliciesRequest = z.infer<
  typeof ListOriginRequestPoliciesRequestSchema
>

export const ListPublicKeysRequestSchema = z.object({})

export type ListPublicKeysRequest = z.infer<typeof ListPublicKeysRequestSchema>

export const ListRealtimeLogConfigsRequestSchema = z.object({})

export type ListRealtimeLogConfigsRequest = z.infer<typeof ListRealtimeLogConfigsRequestSchema>

export const ListResponseHeadersPoliciesRequestSchema = z.object({})

export type ListResponseHeadersPoliciesRequest = z.infer<
  typeof ListResponseHeadersPoliciesRequestSchema
>

export const ListStreamingDistributionsRequestSchema = z
  .object({})
  .meta({ description: 'The request to list your streaming distributions.' })

export type ListStreamingDistributionsRequest = z.infer<
  typeof ListStreamingDistributionsRequestSchema
>

export const ResourceARNSchema = z.string().regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/)

export type ResourceARN = z.infer<typeof ResourceARNSchema>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({ description: 'The request to list tags for a CloudFront resource.' })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const PublishFunctionRequestSchema = z.object({})

export type PublishFunctionRequest = z.infer<typeof PublishFunctionRequestSchema>

export const TagKeysSchema = z
  .object({
    Items: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({ description: 'A complex type that contains <code>Tag</code> key elements.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains zero or more <code>Tag</code> elements.' })

export type TagKeys = z.infer<typeof TagKeysSchema>

export const TagResourceRequestSchema = z
  .object({
    Tags: z.intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains zero or more <code>Tag</code> elements.',
        }),
    ),
  })
  .meta({ description: 'The request to add tags to a CloudFront resource.' })

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const TestFunctionRequestSchema = z.object({
  Stage: z
    .intersection(
      FunctionStageSchema,
      z
        .any()
        .meta({
          description:
            'The stage of the function that you are testing, either <code>DEVELOPMENT</code> or <code>LIVE</code>.',
        }),
    )
    .exactOptional(),
  EventObject: z.intersection(
    FunctionEventObjectSchema,
    z
      .any()
      .meta({
        description:
          'The event object to test the function with. For more information about the structure of the event object, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/managing-functions.html#test-function">Testing functions</a> in the <i>Amazon CloudFront Developer Guide</i>.',
      }),
  ),
})

export type TestFunctionRequest = z.infer<typeof TestFunctionRequestSchema>

export const UntagResourceRequestSchema = z
  .object({
    TagKeys: z.intersection(
      TagKeysSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains zero or more <code>Tag</code> key elements.',
        }),
    ),
  })
  .meta({ description: 'The request to remove tags from a CloudFront resource.' })

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateCachePolicyRequestSchema = z.object({
  CachePolicyConfig: z.intersection(
    CachePolicyConfigSchema,
    z.any().meta({ description: 'A cache policy configuration.' }),
  ),
})

export type UpdateCachePolicyRequest = z.infer<typeof UpdateCachePolicyRequestSchema>

export const UpdateCloudFrontOriginAccessIdentityRequestSchema = z
  .object({
    CloudFrontOriginAccessIdentityConfig: z.intersection(
      CloudFrontOriginAccessIdentityConfigSchema,
      z.any().meta({ description: "The identity's configuration information." }),
    ),
  })
  .meta({ description: 'The request to update an origin access identity.' })

export type UpdateCloudFrontOriginAccessIdentityRequest = z.infer<
  typeof UpdateCloudFrontOriginAccessIdentityRequestSchema
>

export const UpdateContinuousDeploymentPolicyRequestSchema = z.object({
  ContinuousDeploymentPolicyConfig: z.intersection(
    ContinuousDeploymentPolicyConfigSchema,
    z.any().meta({ description: 'The continuous deployment policy configuration.' }),
  ),
})

export type UpdateContinuousDeploymentPolicyRequest = z.infer<
  typeof UpdateContinuousDeploymentPolicyRequestSchema
>

export const UpdateDistributionRequestSchema = z
  .object({
    DistributionConfig: z.intersection(
      DistributionConfigSchema,
      z.any().meta({ description: "The distribution's configuration information." }),
    ),
  })
  .meta({ description: 'The request to update a distribution.' })

export type UpdateDistributionRequest = z.infer<typeof UpdateDistributionRequestSchema>

export const UpdateDistributionWithStagingConfigRequestSchema = z.object({})

export type UpdateDistributionWithStagingConfigRequest = z.infer<
  typeof UpdateDistributionWithStagingConfigRequestSchema
>

export const UpdateFieldLevelEncryptionConfigRequestSchema = z.object({
  FieldLevelEncryptionConfig: z.intersection(
    FieldLevelEncryptionConfigSchema,
    z.any().meta({ description: 'Request to update a field-level encryption configuration.' }),
  ),
})

export type UpdateFieldLevelEncryptionConfigRequest = z.infer<
  typeof UpdateFieldLevelEncryptionConfigRequestSchema
>

export const UpdateFieldLevelEncryptionProfileRequestSchema = z.object({
  FieldLevelEncryptionProfileConfig: z.intersection(
    FieldLevelEncryptionProfileConfigSchema,
    z.any().meta({ description: 'Request to update a field-level encryption profile.' }),
  ),
})

export type UpdateFieldLevelEncryptionProfileRequest = z.infer<
  typeof UpdateFieldLevelEncryptionProfileRequestSchema
>

export const UpdateFunctionRequestSchema = z.object({
  FunctionConfig: z.intersection(
    FunctionConfigSchema,
    z.any().meta({ description: 'Configuration information about the function.' }),
  ),
  FunctionCode: z.intersection(
    FunctionBlobSchema,
    z
      .any()
      .meta({
        description:
          'The function code. For more information about writing a CloudFront function, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/writing-function-code.html">Writing function code for CloudFront Functions</a> in the <i>Amazon CloudFront Developer Guide</i>.',
      }),
  ),
})

export type UpdateFunctionRequest = z.infer<typeof UpdateFunctionRequestSchema>

export const UpdateKeyGroupRequestSchema = z.object({
  KeyGroupConfig: z.intersection(
    KeyGroupConfigSchema,
    z.any().meta({ description: 'The key group configuration.' }),
  ),
})

export type UpdateKeyGroupRequest = z.infer<typeof UpdateKeyGroupRequestSchema>

export const UpdateOriginAccessControlRequestSchema = z.object({
  OriginAccessControlConfig: z.intersection(
    OriginAccessControlConfigSchema,
    z.any().meta({ description: 'An origin access control.' }),
  ),
})

export type UpdateOriginAccessControlRequest = z.infer<
  typeof UpdateOriginAccessControlRequestSchema
>

export const UpdateOriginRequestPolicyRequestSchema = z.object({
  OriginRequestPolicyConfig: z.intersection(
    OriginRequestPolicyConfigSchema,
    z.any().meta({ description: 'An origin request policy configuration.' }),
  ),
})

export type UpdateOriginRequestPolicyRequest = z.infer<
  typeof UpdateOriginRequestPolicyRequestSchema
>

export const UpdatePublicKeyRequestSchema = z.object({
  PublicKeyConfig: z.intersection(
    PublicKeyConfigSchema,
    z.any().meta({ description: 'A public key configuration.' }),
  ),
})

export type UpdatePublicKeyRequest = z.infer<typeof UpdatePublicKeyRequestSchema>

export const UpdateRealtimeLogConfigRequestSchema = z.object({
  EndPoints: z
    .intersection(
      EndPointListSchema,
      z
        .any()
        .meta({
          description:
            'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
        }),
    )
    .exactOptional(),
  Fields: z
    .intersection(
      FieldListSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of fields to include in each real-time log record.</p> <p>For more information about fields, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields">Real-time log configuration fields</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  Name: z
    .intersection(
      StringSchema,
      z.any().meta({ description: 'The name for this real-time log configuration.' }),
    )
    .exactOptional(),
  ARN: z
    .intersection(
      StringSchema,
      z
        .any()
        .meta({
          description: 'The Amazon Resource Name (ARN) for this real-time log configuration.',
        }),
    )
    .exactOptional(),
  SamplingRate: z
    .intersection(
      LongSchema,
      z
        .any()
        .meta({
          description:
            'The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. You must provide an integer between 1 and 100, inclusive.',
        }),
    )
    .exactOptional(),
})

export type UpdateRealtimeLogConfigRequest = z.infer<typeof UpdateRealtimeLogConfigRequestSchema>

export const UpdateResponseHeadersPolicyRequestSchema = z.object({
  ResponseHeadersPolicyConfig: z.intersection(
    ResponseHeadersPolicyConfigSchema,
    z.any().meta({ description: 'A response headers policy configuration.' }),
  ),
})

export type UpdateResponseHeadersPolicyRequest = z.infer<
  typeof UpdateResponseHeadersPolicyRequestSchema
>

export const UpdateStreamingDistributionRequestSchema = z
  .object({
    StreamingDistributionConfig: z.intersection(
      StreamingDistributionConfigSchema,
      z.any().meta({ description: "The streaming distribution's configuration information." }),
    ),
  })
  .meta({ description: 'The request to update a streaming distribution.' })

export type UpdateStreamingDistributionRequest = z.infer<
  typeof UpdateStreamingDistributionRequestSchema
>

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

export const put20200531DistributionTargetDistributionIdAssociateAliasAliasHandler = defineHandler({
  param: z.object({ TargetDistributionId: z.string() }),
  query: z.object({ Alias: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531DistributionPrimaryDistributionIdCopyHandler = defineHandler({
  param: z.object({ PrimaryDistributionId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    staging: z.stringbool().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531CachePolicyHandler = defineHandler({
  query: z.object({
    Type: z.enum(['managed', 'custom']).exactOptional(),
    Marker: z.string().exactOptional(),
    MaxItems: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531CachePolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531OriginAccessIdentityCloudfrontHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531OriginAccessIdentityCloudfrontHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531ContinuousDeploymentPolicyHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531ContinuousDeploymentPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531DistributionHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531DistributionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531DistributionWithTagsHandler = defineHandler({
  query: z.object({ WithTags: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531FieldLevelEncryptionHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531FieldLevelEncryptionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531FieldLevelEncryptionProfileHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531FieldLevelEncryptionProfileHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531FunctionHandler = defineHandler({
  query: z.object({
    Marker: z.string().exactOptional(),
    MaxItems: z.string().exactOptional(),
    Stage: z.enum(['DEVELOPMENT', 'LIVE']).exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531FunctionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531DistributionDistributionIdInvalidationHandler = defineHandler({
  param: z.object({ DistributionId: z.string() }),
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531DistributionDistributionIdInvalidationHandler = defineHandler({
  param: z.object({ DistributionId: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531KeyGroupHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531KeyGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531DistributionsDistributionIdMonitoringSubscriptionIndexHandler =
  defineHandler({
    param: z.object({ DistributionId: z.string() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const post20200531DistributionsDistributionIdMonitoringSubscriptionIndexHandler =
  defineHandler({
    param: z.object({ DistributionId: z.string() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const delete20200531DistributionsDistributionIdMonitoringSubscriptionIndexHandler =
  defineHandler({
    param: z.object({ DistributionId: z.string() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const get20200531OriginAccessControlHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531OriginAccessControlHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531OriginRequestPolicyHandler = defineHandler({
  query: z.object({
    Type: z.enum(['managed', 'custom']).exactOptional(),
    Marker: z.string().exactOptional(),
    MaxItems: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531OriginRequestPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531PublicKeyHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531PublicKeyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531RealtimeLogConfigHandler = defineHandler({
  query: z.object({ MaxItems: z.string().exactOptional(), Marker: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531RealtimeLogConfigHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531ResponseHeadersPolicyHandler = defineHandler({
  query: z.object({
    Type: z.enum(['managed', 'custom']).exactOptional(),
    Marker: z.string().exactOptional(),
    MaxItems: z.string().exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531ResponseHeadersPolicyHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531StreamingDistributionHandler = defineHandler({
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531StreamingDistributionHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531StreamingDistributionWithTagsHandler = defineHandler({
  query: z.object({ WithTags: z.stringbool().pipe(z.literal(true)) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531CachePolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531CachePolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const delete20200531CachePolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531OriginAccessIdentityCloudfrontIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const delete20200531OriginAccessIdentityCloudfrontIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531ContinuousDeploymentPolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531ContinuousDeploymentPolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const delete20200531ContinuousDeploymentPolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531DistributionIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const delete20200531DistributionIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531FieldLevelEncryptionIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const delete20200531FieldLevelEncryptionIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531FieldLevelEncryptionProfileIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const delete20200531FieldLevelEncryptionProfileIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const put20200531FunctionNameIfMatchHandler = defineHandler({
  param: z.object({ Name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string(),
  }),
})

export const delete20200531FunctionNameIfMatchHandler = defineHandler({
  param: z.object({ Name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string(),
  }),
})

export const get20200531KeyGroupIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531KeyGroupIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const delete20200531KeyGroupIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531OriginAccessControlIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const delete20200531OriginAccessControlIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531OriginRequestPolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531OriginRequestPolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const delete20200531OriginRequestPolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531PublicKeyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const delete20200531PublicKeyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const post20200531DeleteRealtimeLogConfigIndexHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531ResponseHeadersPolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531ResponseHeadersPolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const delete20200531ResponseHeadersPolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531StreamingDistributionIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const delete20200531StreamingDistributionIdHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531FunctionNameDescribeHandler = defineHandler({
  param: z.object({ Name: z.string() }),
  query: z.object({ Stage: z.enum(['DEVELOPMENT', 'LIVE']).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531CachePolicyIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531OriginAccessIdentityCloudfrontIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531OriginAccessIdentityCloudfrontIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531ContinuousDeploymentPolicyIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531DistributionIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531DistributionIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531FieldLevelEncryptionIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531FieldLevelEncryptionIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531FieldLevelEncryptionProfileIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531FieldLevelEncryptionProfileIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531FunctionNameHandler = defineHandler({
  param: z.object({ Name: z.string() }),
  query: z.object({ Stage: z.enum(['DEVELOPMENT', 'LIVE']).exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531DistributionDistributionIdInvalidationIdHandler = defineHandler({
  param: z.object({ DistributionId: z.string(), Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531KeyGroupIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531OriginAccessControlIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531OriginAccessControlIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531OriginRequestPolicyIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531PublicKeyIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531PublicKeyIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const post20200531GetRealtimeLogConfigIndexHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531ResponseHeadersPolicyIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531StreamingDistributionIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531StreamingDistributionIdConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const get20200531ConflictingAliasDistributionIdAliasHandler = defineHandler({
  query: z.object({
    DistributionId: z.string().max(25),
    Alias: z.string().max(253),
    Marker: z.string().exactOptional(),
    MaxItems: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(100),
      )
      .exactOptional(),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531DistributionsByCachePolicyIdCachePolicyIdHandler = defineHandler({
  param: z.object({ CachePolicyId: z.string() }),
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531DistributionsByKeyGroupIdKeyGroupIdHandler = defineHandler({
  param: z.object({ KeyGroupId: z.string() }),
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531DistributionsByOriginRequestPolicyIdOriginRequestPolicyIdHandler =
  defineHandler({
    param: z.object({ OriginRequestPolicyId: z.string() }),
    query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const post20200531DistributionsByRealtimeLogConfigIndexHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531DistributionsByResponseHeadersPolicyIdResponseHeadersPolicyIdHandler =
  defineHandler({
    param: z.object({ ResponseHeadersPolicyId: z.string() }),
    query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  })

export const get20200531DistributionsByWebACLIdWebACLIdHandler = defineHandler({
  param: z.object({ WebACLId: z.string() }),
  query: z.object({ Marker: z.string().exactOptional(), MaxItems: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const get20200531TaggingResourceHandler = defineHandler({
  query: z.object({ Resource: z.string().regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/) }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531FunctionNamePublishIfMatchHandler = defineHandler({
  param: z.object({ Name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string(),
  }),
})

export const post20200531TaggingOperationTagResourceHandler = defineHandler({
  query: z.object({
    Resource: z.string().regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/),
    Operation: z.literal('Tag'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const post20200531FunctionNameTestIfMatchHandler = defineHandler({
  param: z.object({ Name: z.string() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string(),
  }),
})

export const post20200531TaggingOperationUntagResourceHandler = defineHandler({
  query: z.object({
    Resource: z.string().regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/),
    Operation: z.literal('Untag'),
  }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})

export const put20200531DistributionIdPromoteStagingConfigHandler = defineHandler({
  param: z.object({ Id: z.string() }),
  query: z.object({ StagingDistributionId: z.string().exactOptional() }),
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'if-match': z.string().exactOptional(),
  }),
})

export const put20200531RealtimeLogConfigIndexHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
})
