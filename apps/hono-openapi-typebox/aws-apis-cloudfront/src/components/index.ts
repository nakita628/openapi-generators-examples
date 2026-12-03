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

export const InvalidArgumentSchema = Type.Any({ ref: 'InvalidArgument' })

export type InvalidArgument = Static<typeof InvalidArgumentSchema>

export const NoSuchDistributionSchema = Type.Any({ ref: 'NoSuchDistribution' })

export type NoSuchDistribution = Static<typeof NoSuchDistributionSchema>

export const TooManyDistributionCNAMEsSchema = Type.Any({ ref: 'TooManyDistributionCNAMEs' })

export type TooManyDistributionCNAMEs = Static<typeof TooManyDistributionCNAMEsSchema>

export const IllegalUpdateSchema = Type.Any({ ref: 'IllegalUpdate' })

export type IllegalUpdate = Static<typeof IllegalUpdateSchema>

export const AccessDeniedSchema = Type.Any({ ref: 'AccessDenied' })

export type AccessDenied = Static<typeof AccessDeniedSchema>

export const StringSchema = Type.String({ ref: 'string' })

export type String = Static<typeof StringSchema>

export const TimestampSchema = Type.String({ ref: 'timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const IntegerSchema = Type.Integer({ ref: 'integer' })

export type Integer = Static<typeof IntegerSchema>

export const BooleanSchema = Type.Boolean({ ref: 'boolean' })

export type Boolean = Static<typeof BooleanSchema>

export const KeyPairIdListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'KeyPairIdList',
})

export type KeyPairIdList = Static<typeof KeyPairIdListSchema>

export const KeyPairIdsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of key pair identifiers in the list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        KeyPairIdListSchema,
        Type.Any({ description: 'A list of CloudFront key pair identifiers.' }),
      ]),
    ),
  },
  { ref: 'KeyPairIds', description: 'A list of CloudFront key pair identifiers.' },
)

export type KeyPairIds = Static<typeof KeyPairIdsSchema>

export const SignerSchema = Type.Object(
  {
    AwsAccountNumber: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An Amazon Web Services account number that contains active CloudFront key pairs that CloudFront can use to verify the signatures of signed URLs and signed cookies. If the Amazon Web Services account that owns the key pairs is the same account that owns the CloudFront distribution, the value of this field is <code>self</code>.',
        }),
      ]),
    ),
    KeyPairIds: Type.Optional(
      Type.Intersect([
        KeyPairIdsSchema,
        Type.Any({ description: 'A list of CloudFront key pair identifiers.' }),
      ]),
    ),
  },
  {
    ref: 'Signer',
    description:
      'A list of Amazon Web Services accounts and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  },
)

export type Signer = Static<typeof SignerSchema>

export const SignerListSchema = Type.Array(Type.Intersect([SignerSchema, Type.Any()]), {
  ref: 'SignerList',
})

export type SignerList = Static<typeof SignerListSchema>

export const ActiveTrustedSignersSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'This field is <code>true</code> if any of the Amazon Web Services accounts in the list are configured as trusted signers. If not, this field is <code>false</code>.',
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of Amazon Web Services accounts in the list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        SignerListSchema,
        Type.Any({
          description:
            'A list of Amazon Web Services accounts and the identifiers of active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActiveTrustedSigners',
    description:
      'A list of Amazon Web Services accounts and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  },
)

export type ActiveTrustedSigners = Static<typeof ActiveTrustedSignersSchema>

export const KGKeyPairIdsSchema = Type.Object(
  {
    KeyGroupId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier of the key group that contains the public keys.' }),
      ]),
    ),
    KeyPairIds: Type.Optional(KeyPairIdsSchema),
  },
  {
    ref: 'KGKeyPairIds',
    description:
      'A list of identifiers for the public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  },
)

export type KGKeyPairIds = Static<typeof KGKeyPairIdsSchema>

export const KGKeyPairIdsListSchema = Type.Array(Type.Intersect([KGKeyPairIdsSchema, Type.Any()]), {
  ref: 'KGKeyPairIdsList',
})

export type KGKeyPairIdsList = Static<typeof KGKeyPairIdsListSchema>

export const ActiveTrustedKeyGroupsSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'This field is <code>true</code> if any of the key groups have public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies. If not, this field is <code>false</code>.',
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of key groups in the list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        KGKeyPairIdsListSchema,
        Type.Any({
          description:
            'A list of key groups, including the identifiers of the public keys in each key group that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
        }),
      ]),
    ),
  },
  {
    ref: 'ActiveTrustedKeyGroups',
    description:
      'A list of key groups, and the public keys in each key group, that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  },
)

export type ActiveTrustedKeyGroups = Static<typeof ActiveTrustedKeyGroupsSchema>

export const AliasListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'AliasList',
})

export type AliasList = Static<typeof AliasListSchema>

export const AliasesSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of CNAME aliases, if any, that you want to associate with this distribution.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        AliasListSchema,
        Type.Any({
          description:
            'A complex type that contains the CNAME aliases, if any, that you want to associate with this distribution.',
        }),
      ]),
    ),
  },
  {
    ref: 'Aliases',
    description:
      'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
  },
)

export type Aliases = Static<typeof AliasesSchema>

export const SensitiveStringTypeSchema = Type.String({ ref: 'sensitiveStringType' })

export type SensitiveStringType = Static<typeof SensitiveStringTypeSchema>

export const OriginCustomHeaderSchema = Type.Object(
  {
    HeaderName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The name of a header that you want CloudFront to send to your origin. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/forward-custom-headers.html">Adding Custom Headers to Origin Requests</a> in the <i> Amazon CloudFront Developer Guide</i>.',
      }),
    ]),
    HeaderValue: Type.Intersect([
      SensitiveStringTypeSchema,
      Type.Any({
        description:
          'The value for the header that you specified in the <code>HeaderName</code> field.',
      }),
    ]),
  },
  {
    ref: 'OriginCustomHeader',
    description:
      'A complex type that contains <code>HeaderName</code> and <code>HeaderValue</code> elements, if any, for this distribution.',
  },
)

export type OriginCustomHeader = Static<typeof OriginCustomHeaderSchema>

export const OriginCustomHeadersListSchema = Type.Array(
  Type.Intersect([OriginCustomHeaderSchema, Type.Any()]),
  { ref: 'OriginCustomHeadersList' },
)

export type OriginCustomHeadersList = Static<typeof OriginCustomHeadersListSchema>

export const CustomHeadersSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of custom headers, if any, for this distribution.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        OriginCustomHeadersListSchema,
        Type.Any({
          description:
            ' <b>Optional</b>: A list that contains one <code>OriginCustomHeader</code> element for each custom header that you want CloudFront to forward to the origin. If Quantity is <code>0</code>, omit <code>Items</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomHeaders',
    description: 'A complex type that contains the list of Custom Headers for each origin.',
  },
)

export type CustomHeaders = Static<typeof CustomHeadersSchema>

export const S3OriginConfigSchema = Type.Object(
  {
    OriginAccessIdentity: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The CloudFront origin access identity to associate with the origin. Use an origin access identity to configure the origin so that viewers can <i>only</i> access objects in an Amazon S3 bucket through CloudFront. The format of the value is:</p> <p>origin-access-identity/cloudfront/<i>ID-of-origin-access-identity</i> </p> <p>where <code> <i>ID-of-origin-access-identity</i> </code> is the value that CloudFront returned in the <code>ID</code> element when you created the origin access identity.</p> <p>If you want viewers to be able to access objects using either the CloudFront URL or the Amazon S3 URL, specify an empty <code>OriginAccessIdentity</code> element.</p> <p>To delete the origin access identity from an existing distribution, update the distribution configuration and include an empty <code>OriginAccessIdentity</code> element.</p> <p>To replace the origin access identity, update the distribution configuration and specify the new origin access identity.</p> <p>For more information about the origin access identity, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      }),
    ]),
  },
  {
    ref: 'S3OriginConfig',
    description:
      'A complex type that contains information about the Amazon S3 origin. If the origin is a custom origin or an S3 bucket that is configured as a website endpoint, use the <code>CustomOriginConfig</code> element instead.',
  },
)

export type S3OriginConfig = Static<typeof S3OriginConfigSchema>

export const OriginProtocolPolicySchema = Type.Union(
  [Type.Literal('http-only'), Type.Literal('match-viewer'), Type.Literal('https-only')],
  { ref: 'OriginProtocolPolicy' },
)

export type OriginProtocolPolicy = Static<typeof OriginProtocolPolicySchema>

export const SslProtocolSchema = Type.Union(
  [Type.Literal('SSLv3'), Type.Literal('TLSv1'), Type.Literal('TLSv1.1'), Type.Literal('TLSv1.2')],
  { ref: 'SslProtocol' },
)

export type SslProtocol = Static<typeof SslProtocolSchema>

export const SslProtocolsListSchema = Type.Array(Type.Intersect([SslProtocolSchema, Type.Any()]), {
  ref: 'SslProtocolsList',
})

export type SslProtocolsList = Static<typeof SslProtocolsListSchema>

export const OriginSslProtocolsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of SSL/TLS protocols that you want to allow CloudFront to use when establishing an HTTPS connection with this origin.',
      }),
    ]),
    Items: Type.Intersect([
      SslProtocolsListSchema,
      Type.Any({
        description: 'A list that contains allowed SSL/TLS protocols for this distribution.',
      }),
    ]),
  },
  {
    ref: 'OriginSslProtocols',
    description:
      'A complex type that contains information about the SSL/TLS protocols that CloudFront can use when establishing an HTTPS connection with your origin.',
  },
)

export type OriginSslProtocols = Static<typeof OriginSslProtocolsSchema>

export const CustomOriginConfigSchema = Type.Object(
  {
    HTTPPort: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The HTTP port that CloudFront uses to connect to the origin. Specify the HTTP port that the origin listens on.',
      }),
    ]),
    HTTPSPort: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The HTTPS port that CloudFront uses to connect to the origin. Specify the HTTPS port that the origin listens on.',
      }),
    ]),
    OriginProtocolPolicy: Type.Intersect([
      OriginProtocolPolicySchema,
      Type.Any({
        description:
          '<p>Specifies the protocol (HTTP or HTTPS) that CloudFront uses to connect to the origin. Valid values are:</p> <ul> <li> <p> <code>http-only</code> – CloudFront always uses HTTP to connect to the origin.</p> </li> <li> <p> <code>match-viewer</code> – CloudFront connects to the origin using the same protocol that the viewer used to connect to CloudFront.</p> </li> <li> <p> <code>https-only</code> – CloudFront always uses HTTPS to connect to the origin.</p> </li> </ul>',
      }),
    ]),
    OriginSslProtocols: Type.Optional(
      Type.Intersect([
        OriginSslProtocolsSchema,
        Type.Any({
          description:
            '<p>Specifies the minimum SSL/TLS protocol that CloudFront uses when connecting to your origin over HTTPS. Valid values include <code>SSLv3</code>, <code>TLSv1</code>, <code>TLSv1.1</code>, and <code>TLSv1.2</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginSSLProtocols">Minimum Origin SSL Protocol</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    OriginReadTimeout: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>Specifies how long, in seconds, CloudFront waits for a response from the origin. This is also known as the <i>origin response timeout</i>. The minimum timeout is 1 second, the maximum is 60 seconds, and the default (if you don\'t specify otherwise) is 30 seconds.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginResponseTimeout">Origin Response Timeout</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    OriginKeepaliveTimeout: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>Specifies how long, in seconds, CloudFront persists its connection to the origin. The minimum timeout is 1 second, the maximum is 60 seconds, and the default (if you don\'t specify otherwise) is 5 seconds.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginKeepaliveTimeout">Origin Keep-alive Timeout</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomOriginConfig',
    description:
      'A custom origin. A custom origin is any origin that is <i>not</i> an Amazon S3 bucket, with one exception. An Amazon S3 bucket that is <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/WebsiteHosting.html">configured with static website hosting</a> <i>is</i> a custom origin.',
  },
)

export type CustomOriginConfig = Static<typeof CustomOriginConfigSchema>

export const OriginShieldRegionSchema = Type.String({
  ref: 'OriginShieldRegion',
  pattern: '[a-z]{2}-[a-z]+-\\d',
  minLength: 1,
  maxLength: 32,
})

export type OriginShieldRegion = Static<typeof OriginShieldRegionSchema>

export const OriginShieldSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "<p>A flag that specifies whether Origin Shield is enabled.</p> <p>When it's enabled, CloudFront routes all requests through Origin Shield, which can help protect your origin. When it's disabled, CloudFront might send requests directly to your origin from multiple edge locations or regional edge caches.</p>",
      }),
    ]),
    OriginShieldRegion: Type.Optional(
      Type.Intersect([
        OriginShieldRegionSchema,
        Type.Any({
          description:
            '<p>The Amazon Web Services Region for Origin Shield.</p> <p>Specify the Amazon Web Services Region that has the lowest latency to your origin. To specify a region, use the region code, not the region name. For example, specify the US East (Ohio) region as <code>us-east-2</code>.</p> <p>When you enable CloudFront Origin Shield, you must specify the Amazon Web Services Region for Origin Shield. For the list of Amazon Web Services Regions that you can specify, and for help choosing the best Region for your origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html#choose-origin-shield-region">Choosing the Amazon Web Services Region for Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'OriginShield',
    description:
      '<p>CloudFront Origin Shield.</p> <p>Using Origin Shield can help reduce the load on your origin. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html">Using Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export type OriginShield = Static<typeof OriginShieldSchema>

export const OriginSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A unique identifier for the origin. This value must be unique within the distribution.</p> <p>Use this value to specify the <code>TargetOriginId</code> in a <code>CacheBehavior</code> or <code>DefaultCacheBehavior</code>.</p>',
      }),
    ]),
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The domain name for the origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesDomainName">Origin Domain Name</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      }),
    ]),
    OriginPath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>An optional path that CloudFront appends to the origin domain name when CloudFront requests content from the origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginPath">Origin Path</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    CustomHeaders: Type.Optional(
      Type.Intersect([
        CustomHeadersSchema,
        Type.Any({
          description:
            '<p>A list of HTTP header names and values that CloudFront adds to the requests that it sends to the origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html">Adding Custom Headers to Origin Requests</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    S3OriginConfig: Type.Optional(
      Type.Intersect([
        S3OriginConfigSchema,
        Type.Any({
          description:
            'Use this type to specify an origin that is an Amazon S3 bucket that is not configured with static website hosting. To specify any other type of origin, including an Amazon S3 bucket that is configured with static website hosting, use the <code>CustomOriginConfig</code> type instead.',
        }),
      ]),
    ),
    CustomOriginConfig: Type.Optional(
      Type.Intersect([
        CustomOriginConfigSchema,
        Type.Any({
          description:
            'Use this type to specify an origin that is not an Amazon S3 bucket, with one exception. If the Amazon S3 bucket is configured with static website hosting, use this type. If the Amazon S3 bucket is not configured with static website hosting, use the <code>S3OriginConfig</code> type instead.',
        }),
      ]),
    ),
    ConnectionAttempts: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of times that CloudFront attempts to connect to the origin. The minimum number is 1, the maximum is 3, and the default (if you don\'t specify otherwise) is 3.</p> <p>For a custom origin (including an Amazon S3 bucket that\'s configured with static website hosting), this value also specifies the number of times that CloudFront attempts to get a response from the origin, in the case of an <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginResponseTimeout">Origin Response Timeout</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-attempts">Origin Connection Attempts</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ConnectionTimeout: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>The number of seconds that CloudFront waits when trying to establish a connection to the origin. The minimum timeout is 1 second, the maximum is 10 seconds, and the default (if you don\'t specify otherwise) is 10 seconds.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-timeout">Origin Connection Timeout</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    OriginShield: Type.Optional(
      Type.Intersect([
        OriginShieldSchema,
        Type.Any({
          description:
            '<p>CloudFront Origin Shield. Using Origin Shield can help reduce the load on your origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html">Using Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    OriginAccessControlId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The unique identifier of an origin access control for this origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html">Restricting access to an Amazon S3 origin</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Origin',
    description:
      '<p>An origin.</p> <p>An origin is the location where content is stored, and from which CloudFront gets content to serve to viewers. To specify an origin:</p> <ul> <li> <p>Use <code>S3OriginConfig</code> to specify an Amazon S3 bucket that is not configured with static website hosting.</p> </li> <li> <p>Use <code>CustomOriginConfig</code> to specify all other kinds of origins, including:</p> <ul> <li> <p>An Amazon S3 bucket that is configured with static website hosting</p> </li> <li> <p>An Elastic Load Balancing load balancer</p> </li> <li> <p>An AWS Elemental MediaPackage endpoint</p> </li> <li> <p>An AWS Elemental MediaStore container</p> </li> <li> <p>Any other HTTP server, running on an Amazon EC2 instance or any other kind of host</p> </li> </ul> </li> </ul> <p>For the current maximum number of origins that you can specify per distribution, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html#limits-web-distributions">General Quotas on Web Distributions</a> in the <i>Amazon CloudFront Developer Guide</i> (quotas were formerly referred to as limits).</p>',
  },
)

export type Origin = Static<typeof OriginSchema>

export const OriginListSchema = Type.Array(Type.Intersect([OriginSchema, Type.Any()]), {
  ref: 'OriginList',
  minItems: 1,
})

export type OriginList = Static<typeof OriginListSchema>

export const OriginsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of origins for this distribution.' }),
    ]),
    Items: Type.Intersect([OriginListSchema, Type.Any({ description: 'A list of origins.' })]),
  },
  { ref: 'Origins', description: 'Contains information about the origins for this distribution.' },
)

export type Origins = Static<typeof OriginsSchema>

export const StatusCodeListSchema = Type.Array(Type.Intersect([IntegerSchema, Type.Any()]), {
  ref: 'StatusCodeList',
  minItems: 1,
  description: 'List of status codes for origin failover.',
})

export type StatusCodeList = Static<typeof StatusCodeListSchema>

export const StatusCodesSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of status codes.' }),
    ]),
    Items: Type.Intersect([
      StatusCodeListSchema,
      Type.Any({ description: 'The items (status codes) for an origin group.' }),
    ]),
  },
  {
    ref: 'StatusCodes',
    description:
      'A complex data type for the status codes that you specify that, when returned by a primary origin, trigger CloudFront to failover to a second origin.',
  },
)

export type StatusCodes = Static<typeof StatusCodesSchema>

export const OriginGroupFailoverCriteriaSchema = Type.Object(
  {
    StatusCodes: Type.Intersect([
      StatusCodesSchema,
      Type.Any({
        description:
          'The status codes that, when returned from the primary origin, will trigger CloudFront to failover to the second origin.',
      }),
    ]),
  },
  {
    ref: 'OriginGroupFailoverCriteria',
    description:
      'A complex data type that includes information about the failover criteria for an origin group, including the status codes for which CloudFront will failover from the primary origin to the second origin.',
  },
)

export type OriginGroupFailoverCriteria = Static<typeof OriginGroupFailoverCriteriaSchema>

export const OriginGroupMemberSchema = Type.Object(
  {
    OriginId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The ID for an origin in an origin group.' }),
    ]),
  },
  { ref: 'OriginGroupMember', description: 'An origin in an origin group.' },
)

export type OriginGroupMember = Static<typeof OriginGroupMemberSchema>

export const OriginGroupMemberListSchema = Type.Array(
  Type.Intersect([OriginGroupMemberSchema, Type.Any()]),
  {
    ref: 'OriginGroupMemberList',
    minItems: 2,
    maxItems: 2,
    description: 'List of origins in an origin group.',
  },
)

export type OriginGroupMemberList = Static<typeof OriginGroupMemberListSchema>

export const OriginGroupMembersSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of origins in an origin group.' }),
    ]),
    Items: Type.Intersect([
      OriginGroupMemberListSchema,
      Type.Any({ description: 'Items (origins) in an origin group.' }),
    ]),
  },
  {
    ref: 'OriginGroupMembers',
    description: 'A complex data type for the origins included in an origin group.',
  },
)

export type OriginGroupMembers = Static<typeof OriginGroupMembersSchema>

export const OriginGroupSchema = Type.Object(
  {
    Id: Type.Intersect([StringSchema, Type.Any({ description: "The origin group's ID." })]),
    FailoverCriteria: Type.Intersect([
      OriginGroupFailoverCriteriaSchema,
      Type.Any({
        description:
          'A complex type that contains information about the failover criteria for an origin group.',
      }),
    ]),
    Members: Type.Intersect([
      OriginGroupMembersSchema,
      Type.Any({
        description:
          'A complex type that contains information about the origins in an origin group.',
      }),
    ]),
  },
  {
    ref: 'OriginGroup',
    description:
      "An origin group includes two origins (a primary origin and a second origin to failover to) and a failover criteria that you specify. You create an origin group to support origin failover in CloudFront. When you create or update a distribution, you can specifiy the origin group instead of a single origin, and CloudFront will failover from the primary origin to the second origin under the failover conditions that you've chosen.",
  },
)

export type OriginGroup = Static<typeof OriginGroupSchema>

export const OriginGroupListSchema = Type.Array(Type.Intersect([OriginGroupSchema, Type.Any()]), {
  ref: 'OriginGroupList',
  description: 'List of origin groups for a distribution.',
})

export type OriginGroupList = Static<typeof OriginGroupListSchema>

export const OriginGroupsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of origin groups.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        OriginGroupListSchema,
        Type.Any({ description: 'The items (origin groups) in a distribution.' }),
      ]),
    ),
  },
  {
    ref: 'OriginGroups',
    description: 'A complex data type for the origin groups specified for a distribution.',
  },
)

export type OriginGroups = Static<typeof OriginGroupsSchema>

export const AwsAccountNumberListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'AwsAccountNumberList',
})

export type AwsAccountNumberList = Static<typeof AwsAccountNumberListSchema>

export const TrustedSignersSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'This field is <code>true</code> if any of the Amazon Web Services accounts in the list are configured as trusted signers. If not, this field is <code>false</code>.',
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of Amazon Web Services accounts in the list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        AwsAccountNumberListSchema,
        Type.Any({ description: 'A list of Amazon Web Services account identifiers.' }),
      ]),
    ),
  },
  {
    ref: 'TrustedSigners',
    description:
      'A list of Amazon Web Services accounts whose public keys CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  },
)

export type TrustedSigners = Static<typeof TrustedSignersSchema>

export const TrustedKeyGroupIdListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'TrustedKeyGroupIdList',
})

export type TrustedKeyGroupIdList = Static<typeof TrustedKeyGroupIdListSchema>

export const TrustedKeyGroupsSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'This field is <code>true</code> if any of the key groups in the list have public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies. If not, this field is <code>false</code>.',
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of key groups in the list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        TrustedKeyGroupIdListSchema,
        Type.Any({ description: 'A list of key groups identifiers.' }),
      ]),
    ),
  },
  {
    ref: 'TrustedKeyGroups',
    description:
      'A list of key groups whose public keys CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  },
)

export type TrustedKeyGroups = Static<typeof TrustedKeyGroupsSchema>

export const ViewerProtocolPolicySchema = Type.Union(
  [Type.Literal('allow-all'), Type.Literal('https-only'), Type.Literal('redirect-to-https')],
  { ref: 'ViewerProtocolPolicy' },
)

export type ViewerProtocolPolicy = Static<typeof ViewerProtocolPolicySchema>

export const MethodSchema = Type.Union(
  [
    Type.Literal('GET'),
    Type.Literal('HEAD'),
    Type.Literal('POST'),
    Type.Literal('PUT'),
    Type.Literal('PATCH'),
    Type.Literal('OPTIONS'),
    Type.Literal('DELETE'),
  ],
  { ref: 'Method' },
)

export type Method = Static<typeof MethodSchema>

export const MethodsListSchema = Type.Array(Type.Intersect([MethodSchema, Type.Any()]), {
  ref: 'MethodsList',
})

export type MethodsList = Static<typeof MethodsListSchema>

export const CachedMethodsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of HTTP methods for which you want CloudFront to cache responses. Valid values are <code>2</code> (for caching responses to <code>GET</code> and <code>HEAD</code> requests) and <code>3</code> (for caching responses to <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests).',
      }),
    ]),
    Items: Type.Intersect([
      MethodsListSchema,
      Type.Any({
        description:
          'A complex type that contains the HTTP methods that you want CloudFront to cache responses to.',
      }),
    ]),
  },
  {
    ref: 'CachedMethods',
    description:
      '<p>A complex type that controls whether CloudFront caches the response to requests using the specified HTTP methods. There are two choices:</p> <ul> <li> <p>CloudFront caches responses to <code>GET</code> and <code>HEAD</code> requests.</p> </li> <li> <p>CloudFront caches responses to <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests.</p> </li> </ul> <p>If you pick the second choice for your Amazon S3 Origin, you may need to forward Access-Control-Request-Method, Access-Control-Request-Headers, and Origin headers for the responses to be cached correctly.</p>',
  },
)

export type CachedMethods = Static<typeof CachedMethodsSchema>

export const AllowedMethodsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of HTTP methods that you want CloudFront to forward to your origin. Valid values are 2 (for <code>GET</code> and <code>HEAD</code> requests), 3 (for <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests) and 7 (for <code>GET, HEAD, OPTIONS, PUT, PATCH, POST</code>, and <code>DELETE</code> requests).',
      }),
    ]),
    Items: Type.Intersect([
      MethodsListSchema,
      Type.Any({
        description:
          'A complex type that contains the HTTP methods that you want CloudFront to process and forward to your origin.',
      }),
    ]),
    CachedMethods: Type.Optional(CachedMethodsSchema),
  },
  {
    ref: 'AllowedMethods',
    description:
      "<p>A complex type that controls which HTTP methods CloudFront processes and forwards to your Amazon S3 bucket or your custom origin. There are three choices:</p> <ul> <li> <p>CloudFront forwards only <code>GET</code> and <code>HEAD</code> requests.</p> </li> <li> <p>CloudFront forwards only <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests.</p> </li> <li> <p>CloudFront forwards <code>GET, HEAD, OPTIONS, PUT, PATCH, POST</code>, and <code>DELETE</code> requests.</p> </li> </ul> <p>If you pick the third choice, you may need to restrict access to your Amazon S3 bucket or to your custom origin so users can't perform operations that you don't want them to. For example, you might not want users to have permissions to delete objects from your origin.</p>",
  },
)

export type AllowedMethods = Static<typeof AllowedMethodsSchema>

export const LambdaFunctionARNSchema = Type.String({ ref: 'LambdaFunctionARN' })

export type LambdaFunctionARN = Static<typeof LambdaFunctionARNSchema>

export const EventTypeSchema = Type.Union(
  [
    Type.Literal('viewer-request'),
    Type.Literal('viewer-response'),
    Type.Literal('origin-request'),
    Type.Literal('origin-response'),
  ],
  { ref: 'EventType' },
)

export type EventType = Static<typeof EventTypeSchema>

export const LambdaFunctionAssociationSchema = Type.Object(
  {
    LambdaFunctionARN: Type.Intersect([
      LambdaFunctionARNSchema,
      Type.Any({
        description:
          "The ARN of the Lambda@Edge function. You must specify the ARN of a function version; you can't specify an alias or $LATEST.",
      }),
    ]),
    EventType: Type.Intersect([
      EventTypeSchema,
      Type.Any({
        description:
          "<p>Specifies the event type that triggers a Lambda@Edge function invocation. You can specify the following values:</p> <ul> <li> <p> <code>viewer-request</code>: The function executes when CloudFront receives a request from a viewer and before it checks to see whether the requested object is in the edge cache.</p> </li> <li> <p> <code>origin-request</code>: The function executes only when CloudFront sends a request to your origin. When the requested object is in the edge cache, the function doesn't execute.</p> </li> <li> <p> <code>origin-response</code>: The function executes after CloudFront receives a response from the origin and before it caches the object in the response. When the requested object is in the edge cache, the function doesn't execute.</p> </li> <li> <p> <code>viewer-response</code>: The function executes before CloudFront returns the requested object to the viewer. The function executes regardless of whether the object was already in the edge cache.</p> <p>If the origin returns an HTTP status code other than HTTP 200 (OK), the function doesn't execute.</p> </li> </ul>",
      }),
    ]),
    IncludeBody: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A flag that allows a Lambda@Edge function to have read access to the body content. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-include-body-access.html">Accessing the Request Body by Choosing the Include Body Option</a> in the Amazon CloudFront Developer Guide.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionAssociation',
    description: 'A complex type that contains a Lambda@Edge function association.',
  },
)

export type LambdaFunctionAssociation = Static<typeof LambdaFunctionAssociationSchema>

export const LambdaFunctionAssociationListSchema = Type.Array(
  Type.Intersect([LambdaFunctionAssociationSchema, Type.Any()]),
  { ref: 'LambdaFunctionAssociationList' },
)

export type LambdaFunctionAssociationList = Static<typeof LambdaFunctionAssociationListSchema>

export const LambdaFunctionAssociationsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'The number of Lambda@Edge function associations for this cache behavior.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        LambdaFunctionAssociationListSchema,
        Type.Any({
          description:
            ' <b>Optional</b>: A complex type that contains <code>LambdaFunctionAssociation</code> items for this cache behavior. If <code>Quantity</code> is <code>0</code>, you can omit <code>Items</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'LambdaFunctionAssociations',
    description:
      "<p>A complex type that specifies a list of Lambda@Edge functions associations for a cache behavior.</p> <p>If you want to invoke one or more Lambda@Edge functions triggered by requests that match the <code>PathPattern</code> of the cache behavior, specify the applicable values for <code>Quantity</code> and <code>Items</code>. Note that there can be up to 4 <code>LambdaFunctionAssociation</code> items in this list (one for each possible value of <code>EventType</code>) and each <code>EventType</code> can be associated with only one function.</p> <p>If you don't want to invoke any Lambda@Edge functions for the requests that match <code>PathPattern</code>, specify <code>0</code> for <code>Quantity</code> and omit <code>Items</code>.</p>",
  },
)

export type LambdaFunctionAssociations = Static<typeof LambdaFunctionAssociationsSchema>

export const FunctionARNSchema = Type.String({
  ref: 'FunctionARN',
  pattern: 'arn:aws:cloudfront::[0-9]{12}:function\\/[a-zA-Z0-9-_]{1,64}$',
  maxLength: 108,
})

export type FunctionARN = Static<typeof FunctionARNSchema>

export const FunctionAssociationSchema = Type.Object(
  {
    FunctionARN: Type.Intersect([
      FunctionARNSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the function.' }),
    ]),
    EventType: Type.Intersect([
      EventTypeSchema,
      Type.Any({
        description:
          'The event type of the function, either <code>viewer-request</code> or <code>viewer-response</code>. You cannot use origin-facing event types (<code>origin-request</code> and <code>origin-response</code>) with a CloudFront function.',
      }),
    ]),
  },
  {
    ref: 'FunctionAssociation',
    description:
      'A CloudFront function that is associated with a cache behavior in a CloudFront distribution.',
  },
)

export type FunctionAssociation = Static<typeof FunctionAssociationSchema>

export const FunctionAssociationListSchema = Type.Array(
  Type.Intersect([FunctionAssociationSchema, Type.Any()]),
  { ref: 'FunctionAssociationList' },
)

export type FunctionAssociationList = Static<typeof FunctionAssociationListSchema>

export const FunctionAssociationsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of CloudFront functions in the list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        FunctionAssociationListSchema,
        Type.Any({
          description:
            'The CloudFront functions that are associated with a cache behavior in a CloudFront distribution. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
        }),
      ]),
    ),
  },
  {
    ref: 'FunctionAssociations',
    description:
      'A list of CloudFront functions that are associated with a cache behavior in a CloudFront distribution. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
  },
)

export type FunctionAssociations = Static<typeof FunctionAssociationsSchema>

export const ItemSelectionSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('whitelist'), Type.Literal('all')],
  { ref: 'ItemSelection' },
)

export type ItemSelection = Static<typeof ItemSelectionSchema>

export const CookieNameListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'CookieNameList',
})

export type CookieNameList = Static<typeof CookieNameListSchema>

export const CookieNamesSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of cookie names in the <code>Items</code> list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([CookieNameListSchema, Type.Any({ description: 'A list of cookie names.' })]),
    ),
  },
  { ref: 'CookieNames', description: 'Contains a list of cookie names.' },
)

export type CookieNames = Static<typeof CookieNamesSchema>

export const CookiePreferenceSchema = Type.Object(
  {
    Forward: Type.Intersect([
      ItemSelectionSchema,
      Type.Any({
        description:
          '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>Specifies which cookies to forward to the origin for this cache behavior: all, none, or the list of cookies specified in the <code>WhitelistedNames</code> complex type.</p> <p>Amazon S3 doesn\'t process cookies. When the cache behavior is forwarding requests to an Amazon S3 origin, specify none for the <code>Forward</code> element.</p>',
      }),
    ]),
    WhitelistedNames: Type.Optional(
      Type.Intersect([
        CookieNamesSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>Required if you specify <code>whitelist</code> for the value of <code>Forward</code>. A complex type that specifies how many different cookies you want CloudFront to forward to the origin for this cache behavior and, if you want to forward selected cookies, the names of those cookies.</p> <p>If you specify <code>all</code> or <code>none</code> for the value of <code>Forward</code>, omit <code>WhitelistedNames</code>. If you change the value of <code>Forward</code> from <code>whitelist</code> to <code>all</code> or <code>none</code> and you don\'t delete the <code>WhitelistedNames</code> element and its child elements, CloudFront deletes them automatically.</p> <p>For the current limit on the number of cookie names that you can whitelist for each cache behavior, see <a href="https://docs.aws.amazon.com/general/latest/gr/xrefaws_service_limits.html#limits_cloudfront"> CloudFront Limits</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CookiePreference',
    description:
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use <code>CookiesConfig</code> in a cache policy. See <code>CachePolicy</code>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use <code>CookiesConfig</code> in an origin request policy. See <code>OriginRequestPolicy</code>.</p> <p>A complex type that specifies whether you want CloudFront to forward cookies to the origin and, if so, which ones. For more information about forwarding cookies to the origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Cookies.html">Caching Content Based on Cookies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export type CookiePreference = Static<typeof CookiePreferenceSchema>

export const HeaderListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'HeaderList',
})

export type HeaderList = Static<typeof HeaderListSchema>

export const HeadersSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of header names in the <code>Items</code> list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([HeaderListSchema, Type.Any({ description: 'A list of HTTP header names.' })]),
    ),
  },
  { ref: 'Headers', description: 'Contains a list of HTTP header names.' },
)

export type Headers = Static<typeof HeadersSchema>

export const QueryStringCacheKeysListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'QueryStringCacheKeysList' },
)

export type QueryStringCacheKeysList = Static<typeof QueryStringCacheKeysListSchema>

export const QueryStringCacheKeysSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of <code>whitelisted</code> query string parameters for a cache behavior.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        QueryStringCacheKeysListSchema,
        Type.Any({
          description:
            'A list that contains the query string parameters that you want CloudFront to use as a basis for caching for a cache behavior. If <code>Quantity</code> is 0, you can omit <code>Items</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'QueryStringCacheKeys',
    description:
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use <code>QueryStringsConfig</code> in a cache policy. See <code>CachePolicy</code>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use <code>QueryStringsConfig</code> in an origin request policy. See <code>OriginRequestPolicy</code>.</p> <p>A complex type that contains information about the query string parameters that you want CloudFront to use for caching for a cache behavior.</p>',
  },
)

export type QueryStringCacheKeys = Static<typeof QueryStringCacheKeysSchema>

export const ForwardedValuesSchema = Type.Object(
  {
    QueryString: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>Indicates whether you want CloudFront to forward query strings to the origin that is associated with this cache behavior and cache based on the query string parameters. CloudFront behavior depends on the value of <code>QueryString</code> and on the values that you specify for <code>QueryStringCacheKeys</code>, if any:</p> <p>If you specify true for <code>QueryString</code> and you don\'t specify any values for <code>QueryStringCacheKeys</code>, CloudFront forwards all query string parameters to the origin and caches based on all query string parameters. Depending on how many query string parameters and values you have, this can adversely affect performance because CloudFront must forward more requests to the origin.</p> <p>If you specify true for <code>QueryString</code> and you specify one or more values for <code>QueryStringCacheKeys</code>, CloudFront forwards all query string parameters to the origin, but it only caches based on the query string parameters that you specify.</p> <p>If you specify false for <code>QueryString</code>, CloudFront doesn\'t forward any query string parameters to the origin, and doesn\'t cache based on query string parameters.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/QueryStringParameters.html">Configuring CloudFront to Cache Based on Query String Parameters</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      }),
    ]),
    Cookies: Type.Intersect([
      CookiePreferenceSchema,
      Type.Any({
        description:
          '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies whether you want CloudFront to forward cookies to the origin and, if so, which ones. For more information about forwarding cookies to the origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Cookies.html">How CloudFront Forwards, Caches, and Logs Cookies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      }),
    ]),
    Headers: Type.Optional(
      Type.Intersect([
        HeadersSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include headers in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send headers to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies the <code>Headers</code>, if any, that you want CloudFront to forward to the origin for this cache behavior (whitelisted headers). For the headers that you specify, CloudFront also caches separate versions of a specified object that is based on the header values in viewer requests.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/header-caching.html"> Caching Content Based on Request Headers</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    QueryStringCacheKeys: Type.Optional(
      Type.Intersect([
        QueryStringCacheKeysSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that contains information about the query string parameters that you want CloudFront to use for caching for this cache behavior.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ForwardedValues',
    description:
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
  },
)

export type ForwardedValues = Static<typeof ForwardedValuesSchema>

export const LongSchema = Type.Integer({ ref: 'long' })

export type Long = Static<typeof LongSchema>

export const DefaultCacheBehaviorSchema = Type.Object(
  {
    TargetOriginId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The value of <code>ID</code> for the origin that you want CloudFront to route requests to when they use the default cache behavior.',
      }),
    ]),
    TrustedSigners: Type.Optional(
      Type.Intersect([
        TrustedSignersSchema,
        Type.Any({
          description:
            '<important> <p>We recommend using <code>TrustedKeyGroups</code> instead of <code>TrustedSigners</code>.</p> </important> <p>A list of Amazon Web Services account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in a trusted signer\'s Amazon Web Services account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    TrustedKeyGroups: Type.Optional(
      Type.Intersect([
        TrustedKeyGroupsSchema,
        Type.Any({
          description:
            '<p>A list of key groups that CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ViewerProtocolPolicy: Type.Intersect([
      ViewerProtocolPolicySchema,
      Type.Any({
        description:
          '<p>The protocol that viewers can use to access the files in the origin specified by <code>TargetOriginId</code> when a request matches the path pattern in <code>PathPattern</code>. You can specify the following options:</p> <ul> <li> <p> <code>allow-all</code>: Viewers can use HTTP or HTTPS.</p> </li> <li> <p> <code>redirect-to-https</code>: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.</p> </li> <li> <p> <code>https-only</code>: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).</p> </li> </ul> <p>For more information about requiring the HTTPS protocol, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html">Requiring HTTPS Between Viewers and CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <note> <p>The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects\' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing Cache Expiration</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </note>',
      }),
    ]),
    AllowedMethods: Type.Optional(AllowedMethodsSchema),
    SmoothStreaming: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify <code>true</code>; if not, specify <code>false</code>. If you specify <code>true</code> for <code>SmoothStreaming</code>, you can still distribute other content using this cache behavior if the content matches the value of <code>PathPattern</code>.',
        }),
      ]),
    ),
    Compress: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify <code>true</code>; if not, specify <code>false</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html">Serving Compressed Files</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        }),
      ]),
    ),
    LambdaFunctionAssociations: Type.Optional(
      Type.Intersect([
        LambdaFunctionAssociationsSchema,
        Type.Any({
          description:
            'A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.',
        }),
      ]),
    ),
    FunctionAssociations: Type.Optional(
      Type.Intersect([
        FunctionAssociationsSchema,
        Type.Any({
          description:
            'A list of CloudFront functions that are associated with this cache behavior. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
        }),
      ]),
    ),
    FieldLevelEncryptionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of <code>ID</code> for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for the default cache behavior.',
        }),
      ]),
    ),
    RealtimeLogConfigArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html">Real-time logs</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        }),
      ]),
    ),
    CachePolicyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The unique identifier of the cache policy that is attached to the default cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>DefaultCacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p>',
        }),
      ]),
    ),
    OriginRequestPolicyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier of the origin request policy that is attached to the default cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        }),
      ]),
    ),
    ResponseHeadersPolicyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for a response headers policy.' }),
      ]),
    ),
    ForwardedValues: Type.Optional(
      Type.Intersect([
        ForwardedValuesSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/working-with-policies.html">Working with policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>DefaultCacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
          deprecated: true,
        }),
      ]),
    ),
    MinTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. We recommend that you use the <code>MinTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>You must specify <code>0</code> for <code>MinTTL</code> if you configure CloudFront to forward all headers to your origin (under <code>Headers</code>, if you specify <code>1</code> for <code>Quantity</code> and <code>*</code> for <code>Name</code>).</p>',
          deprecated: true,
        }),
      ]),
    ),
    DefaultTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. We recommend that you use the <code>DefaultTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          deprecated: true,
        }),
      ]),
    ),
    MaxTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. We recommend that you use the <code>MaxTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          deprecated: true,
        }),
      ]),
    ),
  },
  {
    ref: 'DefaultCacheBehavior',
    description:
      "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if request URLs don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
  },
)

export type DefaultCacheBehavior = Static<typeof DefaultCacheBehaviorSchema>

export const CacheBehaviorSchema = Type.Object(
  {
    PathPattern: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The pattern (for example, <code>images/*.jpg</code>) that specifies which requests to apply the behavior to. When CloudFront receives a viewer request, the requested path is compared with path patterns in the order in which cache behaviors are listed in the distribution.</p> <note> <p>You can optionally include a slash (<code>/</code>) at the beginning of the path pattern. For example, <code>/images/*.jpg</code>. CloudFront behavior is the same with or without the leading <code>/</code>.</p> </note> <p>The path pattern for the default cache behavior is <code>*</code> and cannot be changed. If the request for an object does not match the path pattern for any cache behaviors, CloudFront applies the behavior in the default cache behavior.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesPathPattern">Path Pattern</a> in the <i> Amazon CloudFront Developer Guide</i>.</p>',
      }),
    ]),
    TargetOriginId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The value of <code>ID</code> for the origin that you want CloudFront to route requests to when they match this cache behavior.',
      }),
    ]),
    TrustedSigners: Type.Optional(
      Type.Intersect([
        TrustedSignersSchema,
        Type.Any({
          description:
            '<important> <p>We recommend using <code>TrustedKeyGroups</code> instead of <code>TrustedSigners</code>.</p> </important> <p>A list of Amazon Web Services account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in the trusted signer\'s Amazon Web Services account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    TrustedKeyGroups: Type.Optional(
      Type.Intersect([
        TrustedKeyGroupsSchema,
        Type.Any({
          description:
            '<p>A list of key groups that CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    ViewerProtocolPolicy: Type.Intersect([
      ViewerProtocolPolicySchema,
      Type.Any({
        description:
          '<p>The protocol that viewers can use to access the files in the origin specified by <code>TargetOriginId</code> when a request matches the path pattern in <code>PathPattern</code>. You can specify the following options:</p> <ul> <li> <p> <code>allow-all</code>: Viewers can use HTTP or HTTPS.</p> </li> <li> <p> <code>redirect-to-https</code>: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.</p> </li> <li> <p> <code>https-only</code>: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).</p> </li> </ul> <p>For more information about requiring the HTTPS protocol, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html">Requiring HTTPS Between Viewers and CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <note> <p>The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects\' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing Cache Expiration</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </note>',
      }),
    ]),
    AllowedMethods: Type.Optional(AllowedMethodsSchema),
    SmoothStreaming: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify <code>true</code>; if not, specify <code>false</code>. If you specify <code>true</code> for <code>SmoothStreaming</code>, you can still distribute other content using this cache behavior if the content matches the value of <code>PathPattern</code>.',
        }),
      ]),
    ),
    Compress: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify true; if not, specify false. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html">Serving Compressed Files</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        }),
      ]),
    ),
    LambdaFunctionAssociations: Type.Optional(
      Type.Intersect([
        LambdaFunctionAssociationsSchema,
        Type.Any({
          description:
            'A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.',
        }),
      ]),
    ),
    FunctionAssociations: Type.Optional(
      Type.Intersect([
        FunctionAssociationsSchema,
        Type.Any({
          description:
            'A list of CloudFront functions that are associated with this cache behavior. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
        }),
      ]),
    ),
    FieldLevelEncryptionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The value of <code>ID</code> for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for this cache behavior.',
        }),
      ]),
    ),
    RealtimeLogConfigArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html">Real-time logs</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        }),
      ]),
    ),
    CachePolicyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The unique identifier of the cache policy that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>CacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p>',
        }),
      ]),
    ),
    OriginRequestPolicyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The unique identifier of the origin request policy that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        }),
      ]),
    ),
    ResponseHeadersPolicyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The identifier for a response headers policy.' }),
      ]),
    ),
    ForwardedValues: Type.Optional(
      Type.Intersect([
        ForwardedValuesSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/working-with-policies.html">Working with policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>CacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
          deprecated: true,
        }),
      ]),
    ),
    MinTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. We recommend that you use the <code>MinTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html"> Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i> Amazon CloudFront Developer Guide</i>.</p> <p>You must specify <code>0</code> for <code>MinTTL</code> if you configure CloudFront to forward all headers to your origin (under <code>Headers</code>, if you specify <code>1</code> for <code>Quantity</code> and <code>*</code> for <code>Name</code>).</p>',
          deprecated: true,
        }),
      ]),
    ),
    DefaultTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. We recommend that you use the <code>DefaultTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          deprecated: true,
        }),
      ]),
    ),
    MaxTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. We recommend that you use the <code>MaxTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          deprecated: true,
        }),
      ]),
    ),
  },
  {
    ref: 'CacheBehavior',
    description:
      '<p>A complex type that describes how CloudFront processes requests.</p> <p>You must create at least as many cache behaviors (including the default cache behavior) as you have origins if you want CloudFront to serve objects from all of the origins. Each cache behavior specifies the one origin from which you want CloudFront to get objects. If you have two origins and only the default cache behavior, the default cache behavior will cause CloudFront to get objects from one of the origins, but the other origin is never used.</p> <p>For the current quota (formerly known as limit) on the number of cache behaviors that you can add to a distribution, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html">Quotas</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you don\'t want to specify any cache behaviors, include only an empty <code>CacheBehaviors</code> element. Don\'t include an empty <code>CacheBehavior</code> element because this is invalid.</p> <p>To delete all cache behaviors in an existing distribution, update the distribution configuration and include only an empty <code>CacheBehaviors</code> element.</p> <p>To add, change, or remove one or more cache behaviors, update the distribution configuration and specify all of the cache behaviors that you want to include in the updated distribution.</p> <p>For more information about cache behaviors, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesCacheBehavior">Cache Behavior Settings</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export type CacheBehavior = Static<typeof CacheBehaviorSchema>

export const CacheBehaviorListSchema = Type.Array(
  Type.Intersect([CacheBehaviorSchema, Type.Any()]),
  { ref: 'CacheBehaviorList' },
)

export type CacheBehaviorList = Static<typeof CacheBehaviorListSchema>

export const CacheBehaviorsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of cache behaviors for this distribution.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        CacheBehaviorListSchema,
        Type.Any({
          description:
            'Optional: A complex type that contains cache behaviors for this distribution. If <code>Quantity</code> is <code>0</code>, you can omit <code>Items</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CacheBehaviors',
    description: 'A complex type that contains zero or more <code>CacheBehavior</code> elements.',
  },
)

export type CacheBehaviors = Static<typeof CacheBehaviorsSchema>

export const CustomErrorResponseSchema = Type.Object(
  {
    ErrorCode: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The HTTP status code for which you want to specify a custom error page and/or a caching duration.',
      }),
    ]),
    ResponsePagePath: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The path to the custom error page that you want CloudFront to return to a viewer when your origin returns the HTTP status code specified by <code>ErrorCode</code>, for example, <code>/4xx-errors/403-forbidden.html</code>. If you want to store your objects and your custom error pages in different locations, your distribution must include a cache behavior for which the following is true:</p> <ul> <li> <p>The value of <code>PathPattern</code> matches the path to your custom error messages. For example, suppose you saved custom error pages for 4xx errors in an Amazon S3 bucket in a directory named <code>/4xx-errors</code>. Your distribution must include a cache behavior for which the path pattern routes requests for your custom error pages to that location, for example, <code>/4xx-errors/*</code>.</p> </li> <li> <p>The value of <code>TargetOriginId</code> specifies the value of the <code>ID</code> element for the origin that contains your custom error pages.</p> </li> </ul> <p>If you specify a value for <code>ResponsePagePath</code>, you must also specify a value for <code>ResponseCode</code>.</p> <p>We recommend that you store custom error pages in an Amazon S3 bucket. If you store custom error pages on an HTTP server and the server starts to return 5xx errors, CloudFront can't get the files that you want to return to viewers because the origin server is unavailable.</p>",
        }),
      ]),
    ),
    ResponseCode: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "<p>The HTTP status code that you want CloudFront to return to the viewer along with the custom error page. There are a variety of reasons that you might want CloudFront to return a status code different from the status code that your origin returned to CloudFront, for example:</p> <ul> <li> <p>Some Internet devices (some firewalls and corporate proxies, for example) intercept HTTP 4xx and 5xx and prevent the response from being returned to the viewer. If you substitute <code>200</code>, the response typically won't be intercepted.</p> </li> <li> <p>If you don't care about distinguishing among different client errors or server errors, you can specify <code>400</code> or <code>500</code> as the <code>ResponseCode</code> for all 4xx or 5xx errors.</p> </li> <li> <p>You might want to return a <code>200</code> status code (OK) and static website so your customers don't know that your website is down.</p> </li> </ul> <p>If you specify a value for <code>ResponseCode</code>, you must also specify a value for <code>ResponsePagePath</code>.</p>",
        }),
      ]),
    ),
    ErrorCachingMinTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>The minimum amount of time, in seconds, that you want CloudFront to cache the HTTP status code specified in <code>ErrorCode</code>. When this time period has elapsed, CloudFront queries your origin to see whether the problem that caused the error has been resolved and the requested object is now available.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomErrorResponse',
    description:
      '<p>A complex type that controls:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export type CustomErrorResponse = Static<typeof CustomErrorResponseSchema>

export const CustomErrorResponseListSchema = Type.Array(
  Type.Intersect([CustomErrorResponseSchema, Type.Any()]),
  { ref: 'CustomErrorResponseList' },
)

export type CustomErrorResponseList = Static<typeof CustomErrorResponseListSchema>

export const CustomErrorResponsesSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of HTTP status codes for which you want to specify a custom error page and/or a caching duration. If <code>Quantity</code> is <code>0</code>, you can omit <code>Items</code>.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        CustomErrorResponseListSchema,
        Type.Any({
          description:
            'A complex type that contains a <code>CustomErrorResponse</code> element for each HTTP status code for which you want to specify a custom error page and/or a caching duration. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomErrorResponses',
    description:
      '<p>A complex type that controls:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export type CustomErrorResponses = Static<typeof CustomErrorResponsesSchema>

export const CommentTypeSchema = Type.String({ ref: 'CommentType' })

export type CommentType = Static<typeof CommentTypeSchema>

export const LoggingConfigSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "Specifies whether you want CloudFront to save access logs to an Amazon S3 bucket. If you don't want to enable logging when you create a distribution or if you want to disable logging for an existing distribution, specify <code>false</code> for <code>Enabled</code>, and specify empty <code>Bucket</code> and <code>Prefix</code> elements. If you specify <code>false</code> for <code>Enabled</code> but you specify values for <code>Bucket</code>, <code>prefix</code>, and <code>IncludeCookies</code>, the values are automatically deleted.",
      }),
    ]),
    IncludeCookies: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "Specifies whether you want CloudFront to include cookies in access logs, specify <code>true</code> for <code>IncludeCookies</code>. If you choose to include cookies in logs, CloudFront logs all cookies regardless of how you configure the cache behaviors for this distribution. If you don't want to include cookies when you create a distribution or if you want to disable include cookies for an existing distribution, specify <code>false</code> for <code>IncludeCookies</code>.",
      }),
    ]),
    Bucket: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon S3 bucket to store the access logs in, for example, <code>myawslogbucket.s3.amazonaws.com</code>.',
      }),
    ]),
    Prefix: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "An optional string that you want CloudFront to prefix to the access log <code>filenames</code> for this distribution, for example, <code>myprefix/</code>. If you want to enable logging, but you don't want to specify a prefix, you still must include an empty <code>Prefix</code> element in the <code>Logging</code> element.",
      }),
    ]),
  },
  {
    ref: 'LoggingConfig',
    description:
      'A complex type that controls whether access logs are written for the distribution.',
  },
)

export type LoggingConfig = Static<typeof LoggingConfigSchema>

export const PriceClassSchema = Type.Union(
  [Type.Literal('PriceClass_100'), Type.Literal('PriceClass_200'), Type.Literal('PriceClass_All')],
  { ref: 'PriceClass' },
)

export type PriceClass = Static<typeof PriceClassSchema>

export const SSLSupportMethodSchema = Type.Union(
  [Type.Literal('sni-only'), Type.Literal('vip'), Type.Literal('static-ip')],
  { ref: 'SSLSupportMethod' },
)

export type SSLSupportMethod = Static<typeof SSLSupportMethodSchema>

export const MinimumProtocolVersionSchema = Type.Union(
  [
    Type.Literal('SSLv3'),
    Type.Literal('TLSv1'),
    Type.Literal('TLSv1_2016'),
    Type.Literal('TLSv1.1_2016'),
    Type.Literal('TLSv1.2_2018'),
    Type.Literal('TLSv1.2_2019'),
    Type.Literal('TLSv1.2_2021'),
  ],
  { ref: 'MinimumProtocolVersion' },
)

export type MinimumProtocolVersion = Static<typeof MinimumProtocolVersionSchema>

export const CertificateSourceSchema = Type.Union(
  [Type.Literal('cloudfront'), Type.Literal('iam'), Type.Literal('acm')],
  { ref: 'CertificateSource' },
)

export type CertificateSource = Static<typeof CertificateSourceSchema>

export const ViewerCertificateSchema = Type.Object(
  {
    CloudFrontDefaultCertificate: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>If the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>, set this field to <code>true</code>.</p> <p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), set this field to <code>false</code> and specify values for the following fields:</p> <ul> <li> <p> <code>ACMCertificateArn</code> or <code>IAMCertificateId</code> (specify a value for one, not both)</p> </li> <li> <p> <code>MinimumProtocolVersion</code> </p> </li> <li> <p> <code>SSLSupportMethod</code> </p> </li> </ul>',
        }),
      ]),
    ),
    IAMCertificateId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs) and the SSL/TLS certificate is stored in <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Identity and Access Management (IAM)</a>, provide the ID of the IAM certificate.</p> <p>If you specify an IAM certificate ID, you must also specify values for <code>MinimumProtocolVersion</code> and <code>SSLSupportMethod</code>. </p>',
        }),
      ]),
    ),
    ACMCertificateArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs) and the SSL/TLS certificate is stored in <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html">Certificate Manager (ACM)</a>, provide the Amazon Resource Name (ARN) of the ACM certificate. CloudFront only supports ACM certificates in the US East (N. Virginia) Region (<code>us-east-1</code>).</p> <p>If you specify an ACM certificate ARN, you must also specify values for <code>MinimumProtocolVersion</code> and <code>SSLSupportMethod</code>.</p>',
        }),
      ]),
    ),
    SSLSupportMethod: Type.Optional(
      Type.Intersect([
        SSLSupportMethodSchema,
        Type.Any({
          description:
            '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), specify which viewers the distribution accepts HTTPS connections from.</p> <ul> <li> <p> <code>sni-only</code> – The distribution accepts HTTPS connections from only viewers that support <a href="https://en.wikipedia.org/wiki/Server_Name_Indication">server name indication (SNI)</a>. This is recommended. Most browsers and clients support SNI.</p> </li> <li> <p> <code>vip</code> – The distribution accepts HTTPS connections from all viewers including those that don\'t support SNI. This is not recommended, and results in additional monthly charges from CloudFront.</p> </li> <li> <p> <code>static-ip</code> - Do not specify this value unless your distribution has been enabled for this feature by the CloudFront team. If you have a use case that requires static IP addresses for a distribution, contact CloudFront through the <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Support Center</a>.</p> </li> </ul> <p>If the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>, don\'t set a value for this field.</p>',
        }),
      ]),
    ),
    MinimumProtocolVersion: Type.Optional(
      Type.Intersect([
        MinimumProtocolVersionSchema,
        Type.Any({
          description:
            '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), specify the security policy that you want CloudFront to use for HTTPS connections with viewers. The security policy determines two settings:</p> <ul> <li> <p>The minimum SSL/TLS protocol that CloudFront can use to communicate with viewers.</p> </li> <li> <p>The ciphers that CloudFront can use to encrypt the content that it returns to viewers.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValues-security-policy">Security Policy</a> and <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html#secure-connections-supported-ciphers">Supported Protocols and Ciphers Between Viewers and CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <note> <p>On the CloudFront console, this setting is called <b>Security Policy</b>.</p> </note> <p>When you\'re using SNI only (you set <code>SSLSupportMethod</code> to <code>sni-only</code>), you must specify <code>TLSv1</code> or higher.</p> <p>If the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code> (you set <code>CloudFrontDefaultCertificate</code> to <code>true</code>), CloudFront automatically sets the security policy to <code>TLSv1</code> regardless of the value that you set here.</p>',
        }),
      ]),
    ),
    Certificate: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. Use one of the following fields instead:</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> <li> <p> <code>CloudFrontDefaultCertificate</code> </p> </li> </ul>',
          deprecated: true,
        }),
      ]),
    ),
    CertificateSource: Type.Optional(
      Type.Intersect([
        CertificateSourceSchema,
        Type.Any({
          description:
            '<p>This field is deprecated. Use one of the following fields instead:</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> <li> <p> <code>CloudFrontDefaultCertificate</code> </p> </li> </ul>',
          deprecated: true,
        }),
      ]),
    ),
  },
  {
    ref: 'ViewerCertificate',
    description:
      '<p>A complex type that determines the distribution\'s SSL/TLS configuration for communicating with viewers.</p> <p>If the distribution doesn\'t use <code>Aliases</code> (also known as alternate domain names or CNAMEs)—that is, if the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>—set <code>CloudFrontDefaultCertificate</code> to <code>true</code> and leave all other fields empty.</p> <p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), use the fields in this type to specify the following settings:</p> <ul> <li> <p>Which viewers the distribution accepts HTTPS connections from: only viewers that support <a href="https://en.wikipedia.org/wiki/Server_Name_Indication">server name indication (SNI)</a> (recommended), or all viewers including those that don\'t support SNI.</p> <ul> <li> <p>To accept HTTPS connections from only viewers that support SNI, set <code>SSLSupportMethod</code> to <code>sni-only</code>. This is recommended. Most browsers and clients support SNI. </p> </li> <li> <p>To accept HTTPS connections from all viewers, including those that don\'t support SNI, set <code>SSLSupportMethod</code> to <code>vip</code>. This is not recommended, and results in additional monthly charges from CloudFront.</p> </li> </ul> </li> <li> <p>The minimum SSL/TLS protocol version that the distribution can use to communicate with viewers. To specify a minimum version, choose a value for <code>MinimumProtocolVersion</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValues-security-policy">Security Policy</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </li> <li> <p>The location of the SSL/TLS certificate, <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html">Certificate Manager (ACM)</a> (recommended) or <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Identity and Access Management (IAM)</a>. You specify the location by setting a value in one of the following fields (not both):</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> </ul> </li> </ul> <p>All distributions support HTTPS connections from viewers. To require viewers to use HTTPS only, or to redirect them from HTTP to HTTPS, use <code>ViewerProtocolPolicy</code> in the <code>CacheBehavior</code> or <code>DefaultCacheBehavior</code>. To specify how CloudFront should use SSL/TLS to communicate with your custom origin, use <code>CustomOriginConfig</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https.html">Using HTTPS with CloudFront</a> and <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-alternate-domain-names.html"> Using Alternate Domain Names and HTTPS</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export type ViewerCertificate = Static<typeof ViewerCertificateSchema>

export const GeoRestrictionTypeSchema = Type.Union(
  [Type.Literal('blacklist'), Type.Literal('whitelist'), Type.Literal('none')],
  { ref: 'GeoRestrictionType' },
)

export type GeoRestrictionType = Static<typeof GeoRestrictionTypeSchema>

export const LocationListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'LocationList',
})

export type LocationList = Static<typeof LocationListSchema>

export const GeoRestrictionSchema = Type.Object(
  {
    RestrictionType: Type.Intersect([
      GeoRestrictionTypeSchema,
      Type.Any({
        description:
          "<p>The method that you want to use to restrict distribution of your content by country:</p> <ul> <li> <p> <code>none</code>: No geo restriction is enabled, meaning access to content is not restricted by client geo location.</p> </li> <li> <p> <code>blacklist</code>: The <code>Location</code> elements specify the countries in which you don't want CloudFront to distribute your content.</p> </li> <li> <p> <code>whitelist</code>: The <code>Location</code> elements specify the countries in which you want CloudFront to distribute your content.</p> </li> </ul>",
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'When geo restriction is <code>enabled</code>, this is the number of countries in your <code>whitelist</code> or <code>blacklist</code>. Otherwise, when it is not enabled, <code>Quantity</code> is <code>0</code>, and you can omit <code>Items</code>.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        LocationListSchema,
        Type.Any({
          description:
            '<p>A complex type that contains a <code>Location</code> element for each country in which you want CloudFront either to distribute your content (<code>whitelist</code>) or not distribute your content (<code>blacklist</code>).</p> <p>The <code>Location</code> element is a two-letter, uppercase country code for a country that you want to include in your <code>blacklist</code> or <code>whitelist</code>. Include one <code>Location</code> element for each country.</p> <p>CloudFront and <code>MaxMind</code> both use <code>ISO 3166</code> country codes. For the current list of countries and the corresponding codes, see <code>ISO 3166-1-alpha-2</code> code on the <i>International Organization for Standardization</i> website. You can also refer to the country list on the CloudFront console, which includes both country names and codes.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'GeoRestriction',
    description:
      'A complex type that controls the countries in which your content is distributed. CloudFront determines the location of your users using <code>MaxMind</code> GeoIP databases. ',
  },
)

export type GeoRestriction = Static<typeof GeoRestrictionSchema>

export const RestrictionsSchema = Type.Object(
  {
    GeoRestriction: Type.Intersect([
      GeoRestrictionSchema,
      Type.Any({
        description:
          'A complex type that controls the countries in which your content is distributed. CloudFront determines the location of your users using <code>MaxMind</code> GeoIP databases.',
      }),
    ]),
  },
  {
    ref: 'Restrictions',
    description:
      'A complex type that identifies ways in which you want to restrict distribution of your content.',
  },
)

export type Restrictions = Static<typeof RestrictionsSchema>

export const HttpVersionSchema = Type.Union(
  [
    Type.Literal('http1.1'),
    Type.Literal('http2'),
    Type.Literal('http3'),
    Type.Literal('http2and3'),
  ],
  { ref: 'HttpVersion' },
)

export type HttpVersion = Static<typeof HttpVersionSchema>

export const DistributionConfigSchema = Type.Object(
  {
    CallerReference: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>A unique value (for example, a date-time stamp) that ensures that the request can't be replayed.</p> <p>If the value of <code>CallerReference</code> is new (regardless of the content of the <code>DistributionConfig</code> object), CloudFront creates a new distribution.</p> <p>If <code>CallerReference</code> is a value that you already sent in a previous request to create a distribution, CloudFront returns a <code>DistributionAlreadyExists</code> error.</p>",
      }),
    ]),
    Aliases: Type.Optional(
      Type.Intersect([
        AliasesSchema,
        Type.Any({
          description:
            'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
        }),
      ]),
    ),
    DefaultRootObject: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>The object that you want CloudFront to request from your origin (for example, <code>index.html</code>) when a viewer requests the root URL for your distribution (<code>https://www.example.com</code>) instead of an object in your distribution (<code>https://www.example.com/product-description.html</code>). Specifying a default root object avoids exposing the contents of your distribution.</p> <p>Specify only the object name, for example, <code>index.html</code>. Don\'t add a <code>/</code> before the object name.</p> <p>If you don\'t want to specify a default root object when you create a distribution, include an empty <code>DefaultRootObject</code> element.</p> <p>To delete the default root object from an existing distribution, update the distribution configuration and include an empty <code>DefaultRootObject</code> element.</p> <p>To replace the default root object, update the distribution configuration and specify the new object.</p> <p>For more information about the default root object, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html">Creating a Default Root Object</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Origins: Type.Intersect([
      OriginsSchema,
      Type.Any({
        description:
          'A complex type that contains information about origins for this distribution.',
      }),
    ]),
    OriginGroups: Type.Optional(
      Type.Intersect([
        OriginGroupsSchema,
        Type.Any({
          description:
            'A complex type that contains information about origin groups for this distribution.',
        }),
      ]),
    ),
    DefaultCacheBehavior: Type.Intersect([
      DefaultCacheBehaviorSchema,
      Type.Any({
        description:
          "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if files don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
      }),
    ]),
    CacheBehaviors: Type.Optional(
      Type.Intersect([
        CacheBehaviorsSchema,
        Type.Any({
          description:
            'A complex type that contains zero or more <code>CacheBehavior</code> elements.',
        }),
      ]),
    ),
    CustomErrorResponses: Type.Optional(
      Type.Intersect([
        CustomErrorResponsesSchema,
        Type.Any({
          description:
            '<p>A complex type that controls the following:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Comment: Type.Intersect([
      CommentTypeSchema,
      Type.Any({
        description:
          'A comment to describe the distribution. The comment cannot be longer than 128 characters.',
      }),
    ]),
    Logging: Type.Optional(
      Type.Intersect([
        LoggingConfigSchema,
        Type.Any({
          description:
            '<p>A complex type that controls whether access logs are written for the distribution.</p> <p>For more information about logging, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/AccessLogs.html">Access Logs</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    PriceClass: Type.Optional(
      Type.Intersect([
        PriceClassSchema,
        Type.Any({
          description:
            '<p>The price class that corresponds with the maximum price that you want to pay for CloudFront service. If you specify <code>PriceClass_All</code>, CloudFront responds to requests for your objects from all CloudFront edge locations.</p> <p>If you specify a price class other than <code>PriceClass_All</code>, CloudFront serves your objects from the CloudFront edge location that has the lowest latency among the edge locations in your price class. Viewers who are in or near regions that are excluded from your specified price class may encounter slower performance.</p> <p>For more information about price classes, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PriceClass.html">Choosing the Price Class for a CloudFront Distribution</a> in the <i>Amazon CloudFront Developer Guide</i>. For information about CloudFront pricing, including how price classes (such as Price Class 100) map to CloudFront regions, see <a href="http://aws.amazon.com/cloudfront/pricing/">Amazon CloudFront Pricing</a>.</p>',
        }),
      ]),
    ),
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'From this field, you can enable or disable the selected distribution.',
      }),
    ]),
    ViewerCertificate: Type.Optional(
      Type.Intersect([
        ViewerCertificateSchema,
        Type.Any({
          description:
            "A complex type that determines the distribution's SSL/TLS configuration for communicating with viewers.",
        }),
      ]),
    ),
    Restrictions: Type.Optional(
      Type.Intersect([
        RestrictionsSchema,
        Type.Any({
          description:
            'A complex type that identifies ways in which you want to restrict distribution of your content.',
        }),
      ]),
    ),
    WebACLId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A unique identifier that specifies the WAF web ACL, if any, to associate with this distribution. To specify a web ACL created using the latest version of WAF, use the ACL ARN, for example <code>arn:aws:wafv2:us-east-1:123456789012:global/webacl/ExampleWebACL/473e64fd-f30b-4765-81a0-62ad96dd167a</code>. To specify a web ACL created using WAF Classic, use the ACL ID, for example <code>473e64fd-f30b-4765-81a0-62ad96dd167a</code>.</p> <p>WAF is a web application firewall that lets you monitor the HTTP and HTTPS requests that are forwarded to CloudFront, and lets you control access to your content. Based on conditions that you specify, such as the IP addresses that requests originate from or the values of query strings, CloudFront responds to requests either with the requested content or with an HTTP 403 status code (Forbidden). You can also configure CloudFront to return a custom error page when a request is blocked. For more information about WAF, see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html">WAF Developer Guide</a>.</p>',
        }),
      ]),
    ),
    HttpVersion: Type.Optional(
      Type.Intersect([
        HttpVersionSchema,
        Type.Any({
          description:
            '<p>(Optional) Specify the maximum HTTP version(s) that you want viewers to use to communicate with CloudFront. The default value for new web distributions is <code>http2</code>. Viewers that don\'t support HTTP/2 automatically use an earlier HTTP version.</p> <p>For viewers and CloudFront to use HTTP/2, viewers must support TLSv1.2 or later, and must support Server Name Indication (SNI).</p> <p>For viewers and CloudFront to use HTTP/3, viewers must support TLSv1.3 and Server Name Indication (SNI). CloudFront supports HTTP/3 connection migration to allow the viewer to switch networks without losing connection. For more information about connection migration, see <a href="https://www.rfc-editor.org/rfc/rfc9000.html#name-connection-migration">Connection Migration</a> at RFC 9000. For more information about supported TLSv1.3 ciphers, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html">Supported protocols and ciphers between viewers and CloudFront</a>.</p>',
        }),
      ]),
    ),
    IsIPV6Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>If you want CloudFront to respond to IPv6 DNS requests with an IPv6 address for your distribution, specify <code>true</code>. If you specify <code>false</code>, CloudFront responds to IPv6 DNS requests with the DNS response code <code>NOERROR</code> and with no IP addresses. This allows viewers to submit a second request, for an IPv4 address for your distribution.</p> <p>In general, you should enable IPv6 if you have users on IPv6 networks who want to access your content. However, if you're using signed URLs or signed cookies to restrict access to your content, and if you're using a custom policy that includes the <code>IpAddress</code> parameter to restrict the IP addresses that can access your content, don't enable IPv6. If you want to restrict access to some content by IP address and not restrict access to other content (or restrict access but not by IP address), you can create two distributions. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-creating-signed-url-custom-policy.html\">Creating a Signed URL Using a Custom Policy</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you're using an Route 53 Amazon Web Services Integration alias resource record set to route traffic to your CloudFront distribution, you need to create a second alias resource record set when both of the following are true:</p> <ul> <li> <p>You enable IPv6 for the distribution</p> </li> <li> <p>You're using alternate domain names in the URLs for your objects</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html\">Routing Traffic to an Amazon CloudFront Web Distribution by Using Your Domain Name</a> in the <i>Route 53 Amazon Web Services Integration Developer Guide</i>.</p> <p>If you created a CNAME resource record set, either with Route 53 Amazon Web Services Integration or with another DNS service, you don't need to make any changes. A CNAME record will route traffic to your distribution regardless of the IP address format of the viewer request.</p>",
        }),
      ]),
    ),
    ContinuousDeploymentPolicyId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The identifier of a continuous deployment policy. For more information, see <code>CreateContinuousDeploymentPolicy</code>.',
        }),
      ]),
    ),
    Staging: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean that indicates whether this is a staging distribution. When this value is <code>true</code>, this is a staging distribution. When this value is <code>false</code>, this is not a staging distribution.',
        }),
      ]),
    ),
  },
  { ref: 'DistributionConfig', description: 'A distribution configuration.' },
)

export type DistributionConfig = Static<typeof DistributionConfigSchema>

export const ICPRecordalStatusSchema = Type.Union(
  [Type.Literal('APPROVED'), Type.Literal('SUSPENDED'), Type.Literal('PENDING')],
  { ref: 'ICPRecordalStatus' },
)

export type ICPRecordalStatus = Static<typeof ICPRecordalStatusSchema>

export const AliasICPRecordalSchema = Type.Object(
  {
    CNAME: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A domain name associated with a distribution.' }),
      ]),
    ),
    ICPRecordalStatus: Type.Optional(
      Type.Intersect([
        ICPRecordalStatusSchema,
        Type.Any({
          description:
            "<p>The Internet Content Provider (ICP) recordal status for a CNAME. The ICPRecordalStatus is set to APPROVED for all CNAMEs (aliases) in regions outside of China.</p> <p>The status values returned are the following:</p> <ul> <li> <p> <b>APPROVED</b> indicates that the associated CNAME has a valid ICP recordal number. Multiple CNAMEs can be associated with a distribution, and CNAMEs can correspond to different ICP recordals. To be marked as APPROVED, that is, valid to use with China region, a CNAME must have one ICP recordal number associated with it.</p> </li> <li> <p> <b>SUSPENDED</b> indicates that the associated CNAME does not have a valid ICP recordal number.</p> </li> <li> <p> <b>PENDING</b> indicates that CloudFront can't determine the ICP recordal status of the CNAME associated with the distribution because there was an error in trying to determine the status. You can try again to see if the error is resolved in which case CloudFront returns an APPROVED or SUSPENDED status.</p> </li> </ul>",
        }),
      ]),
    ),
  },
  {
    ref: 'AliasICPRecordal',
    description:
      '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions. The status is returned in the CloudFront response; you can\'t configure it yourself.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
  },
)

export type AliasICPRecordal = Static<typeof AliasICPRecordalSchema>

export const AliasICPRecordalsSchema = Type.Array(
  Type.Intersect([AliasICPRecordalSchema, Type.Any()]),
  { ref: 'AliasICPRecordals' },
)

export type AliasICPRecordals = Static<typeof AliasICPRecordalsSchema>

export const DistributionSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description: "The distribution's identifier. For example: <code>E1U5RQF7T870K0</code>.",
      }),
    ]),
    ARN: Type.Intersect([
      StringSchema,
      Type.Any({ description: "The distribution's Amazon Resource Name (ARN)." }),
    ]),
    Status: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The distribution's status. When the status is <code>Deployed</code>, the distribution's information is fully propagated to all CloudFront edge locations.",
      }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time when the distribution was last modified.' }),
    ]),
    InProgressInvalidationBatches: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of invalidation batches currently in progress.' }),
    ]),
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The distribution's CloudFront domain name. For example: <code>d111111abcdef8.cloudfront.net</code>.",
      }),
    ]),
    ActiveTrustedSigners: Type.Optional(
      Type.Intersect([
        ActiveTrustedSignersSchema,
        Type.Any({
          description:
            '<important> <p>We recommend using <code>TrustedKeyGroups</code> instead of <code>TrustedSigners</code>.</p> </important> <p>This field contains a list of Amazon Web Services account IDs and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs or signed cookies.</p>',
        }),
      ]),
    ),
    ActiveTrustedKeyGroups: Type.Optional(
      Type.Intersect([
        ActiveTrustedKeyGroupsSchema,
        Type.Any({
          description:
            'This field contains a list of key groups and the public keys in each key group that CloudFront can use to verify the signatures of signed URLs or signed cookies.',
        }),
      ]),
    ),
    DistributionConfig: Type.Intersect([
      DistributionConfigSchema,
      Type.Any({ description: "The distribution's configuration." }),
    ]),
    AliasICPRecordals: Type.Optional(
      Type.Intersect([
        AliasICPRecordalsSchema,
        Type.Any({
          description:
            '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Distribution',
    description:
      'A distribution tells CloudFront where you want content to be delivered from, and the details about how to track and manage content delivery.',
  },
)

export type Distribution = Static<typeof DistributionSchema>

export const CopyDistributionResultSchema = Type.Object(
  { Distribution: Type.Optional(DistributionSchema) },
  { ref: 'CopyDistributionResult' },
)

export type CopyDistributionResult = Static<typeof CopyDistributionResultSchema>

export const CNAMEAlreadyExistsSchema = Type.Any({ ref: 'CNAMEAlreadyExists' })

export type CNAMEAlreadyExists = Static<typeof CNAMEAlreadyExistsSchema>

export const DistributionAlreadyExistsSchema = Type.Any({ ref: 'DistributionAlreadyExists' })

export type DistributionAlreadyExists = Static<typeof DistributionAlreadyExistsSchema>

export const InvalidOriginSchema = Type.Any({ ref: 'InvalidOrigin' })

export type InvalidOrigin = Static<typeof InvalidOriginSchema>

export const InvalidOriginAccessIdentitySchema = Type.Any({ ref: 'InvalidOriginAccessIdentity' })

export type InvalidOriginAccessIdentity = Static<typeof InvalidOriginAccessIdentitySchema>

export const InvalidOriginAccessControlSchema = Type.Any({ ref: 'InvalidOriginAccessControl' })

export type InvalidOriginAccessControl = Static<typeof InvalidOriginAccessControlSchema>

export const InvalidIfMatchVersionSchema = Type.Any({ ref: 'InvalidIfMatchVersion' })

export type InvalidIfMatchVersion = Static<typeof InvalidIfMatchVersionSchema>

export const PreconditionFailedSchema = Type.Any({ ref: 'PreconditionFailed' })

export type PreconditionFailed = Static<typeof PreconditionFailedSchema>

export const TooManyTrustedSignersSchema = Type.Any({ ref: 'TooManyTrustedSigners' })

export type TooManyTrustedSigners = Static<typeof TooManyTrustedSignersSchema>

export const TrustedSignerDoesNotExistSchema = Type.Any({ ref: 'TrustedSignerDoesNotExist' })

export type TrustedSignerDoesNotExist = Static<typeof TrustedSignerDoesNotExistSchema>

export const InvalidViewerCertificateSchema = Type.Any({ ref: 'InvalidViewerCertificate' })

export type InvalidViewerCertificate = Static<typeof InvalidViewerCertificateSchema>

export const InvalidMinimumProtocolVersionSchema = Type.Any({
  ref: 'InvalidMinimumProtocolVersion',
})

export type InvalidMinimumProtocolVersion = Static<typeof InvalidMinimumProtocolVersionSchema>

export const MissingBodySchema = Type.Any({ ref: 'MissingBody' })

export type MissingBody = Static<typeof MissingBodySchema>

export const TooManyDistributionsSchema = Type.Any({ ref: 'TooManyDistributions' })

export type TooManyDistributions = Static<typeof TooManyDistributionsSchema>

export const InvalidDefaultRootObjectSchema = Type.Any({ ref: 'InvalidDefaultRootObject' })

export type InvalidDefaultRootObject = Static<typeof InvalidDefaultRootObjectSchema>

export const InvalidRelativePathSchema = Type.Any({ ref: 'InvalidRelativePath' })

export type InvalidRelativePath = Static<typeof InvalidRelativePathSchema>

export const InvalidErrorCodeSchema = Type.Any({ ref: 'InvalidErrorCode' })

export type InvalidErrorCode = Static<typeof InvalidErrorCodeSchema>

export const InvalidResponseCodeSchema = Type.Any({ ref: 'InvalidResponseCode' })

export type InvalidResponseCode = Static<typeof InvalidResponseCodeSchema>

export const InvalidRequiredProtocolSchema = Type.Any({ ref: 'InvalidRequiredProtocol' })

export type InvalidRequiredProtocol = Static<typeof InvalidRequiredProtocolSchema>

export const NoSuchOriginSchema = Type.Any({ ref: 'NoSuchOrigin' })

export type NoSuchOrigin = Static<typeof NoSuchOriginSchema>

export const TooManyOriginsSchema = Type.Any({ ref: 'TooManyOrigins' })

export type TooManyOrigins = Static<typeof TooManyOriginsSchema>

export const TooManyOriginGroupsPerDistributionSchema = Type.Any({
  ref: 'TooManyOriginGroupsPerDistribution',
})

export type TooManyOriginGroupsPerDistribution = Static<
  typeof TooManyOriginGroupsPerDistributionSchema
>

export const TooManyCacheBehaviorsSchema = Type.Any({ ref: 'TooManyCacheBehaviors' })

export type TooManyCacheBehaviors = Static<typeof TooManyCacheBehaviorsSchema>

export const TooManyCookieNamesInWhiteListSchema = Type.Any({
  ref: 'TooManyCookieNamesInWhiteList',
})

export type TooManyCookieNamesInWhiteList = Static<typeof TooManyCookieNamesInWhiteListSchema>

export const InvalidForwardCookiesSchema = Type.Any({ ref: 'InvalidForwardCookies' })

export type InvalidForwardCookies = Static<typeof InvalidForwardCookiesSchema>

export const TooManyHeadersInForwardedValuesSchema = Type.Any({
  ref: 'TooManyHeadersInForwardedValues',
})

export type TooManyHeadersInForwardedValues = Static<typeof TooManyHeadersInForwardedValuesSchema>

export const InvalidHeadersForS3OriginSchema = Type.Any({ ref: 'InvalidHeadersForS3Origin' })

export type InvalidHeadersForS3Origin = Static<typeof InvalidHeadersForS3OriginSchema>

export const InconsistentQuantitiesSchema = Type.Any({ ref: 'InconsistentQuantities' })

export type InconsistentQuantities = Static<typeof InconsistentQuantitiesSchema>

export const TooManyCertificatesSchema = Type.Any({ ref: 'TooManyCertificates' })

export type TooManyCertificates = Static<typeof TooManyCertificatesSchema>

export const InvalidLocationCodeSchema = Type.Any({ ref: 'InvalidLocationCode' })

export type InvalidLocationCode = Static<typeof InvalidLocationCodeSchema>

export const InvalidGeoRestrictionParameterSchema = Type.Any({
  ref: 'InvalidGeoRestrictionParameter',
})

export type InvalidGeoRestrictionParameter = Static<typeof InvalidGeoRestrictionParameterSchema>

export const InvalidProtocolSettingsSchema = Type.Any({ ref: 'InvalidProtocolSettings' })

export type InvalidProtocolSettings = Static<typeof InvalidProtocolSettingsSchema>

export const InvalidTTLOrderSchema = Type.Any({ ref: 'InvalidTTLOrder' })

export type InvalidTTLOrder = Static<typeof InvalidTTLOrderSchema>

export const InvalidWebACLIdSchema = Type.Any({ ref: 'InvalidWebACLId' })

export type InvalidWebACLId = Static<typeof InvalidWebACLIdSchema>

export const TooManyOriginCustomHeadersSchema = Type.Any({ ref: 'TooManyOriginCustomHeaders' })

export type TooManyOriginCustomHeaders = Static<typeof TooManyOriginCustomHeadersSchema>

export const TooManyQueryStringParametersSchema = Type.Any({ ref: 'TooManyQueryStringParameters' })

export type TooManyQueryStringParameters = Static<typeof TooManyQueryStringParametersSchema>

export const InvalidQueryStringParametersSchema = Type.Any({ ref: 'InvalidQueryStringParameters' })

export type InvalidQueryStringParameters = Static<typeof InvalidQueryStringParametersSchema>

export const TooManyDistributionsWithLambdaAssociationsSchema = Type.Any({
  ref: 'TooManyDistributionsWithLambdaAssociations',
})

export type TooManyDistributionsWithLambdaAssociations = Static<
  typeof TooManyDistributionsWithLambdaAssociationsSchema
>

export const TooManyDistributionsWithSingleFunctionARNSchema = Type.Any({
  ref: 'TooManyDistributionsWithSingleFunctionARN',
})

export type TooManyDistributionsWithSingleFunctionARN = Static<
  typeof TooManyDistributionsWithSingleFunctionARNSchema
>

export const TooManyLambdaFunctionAssociationsSchema = Type.Any({
  ref: 'TooManyLambdaFunctionAssociations',
})

export type TooManyLambdaFunctionAssociations = Static<
  typeof TooManyLambdaFunctionAssociationsSchema
>

export const InvalidLambdaFunctionAssociationSchema = Type.Any({
  ref: 'InvalidLambdaFunctionAssociation',
})

export type InvalidLambdaFunctionAssociation = Static<typeof InvalidLambdaFunctionAssociationSchema>

export const TooManyDistributionsWithFunctionAssociationsSchema = Type.Any({
  ref: 'TooManyDistributionsWithFunctionAssociations',
})

export type TooManyDistributionsWithFunctionAssociations = Static<
  typeof TooManyDistributionsWithFunctionAssociationsSchema
>

export const TooManyFunctionAssociationsSchema = Type.Any({ ref: 'TooManyFunctionAssociations' })

export type TooManyFunctionAssociations = Static<typeof TooManyFunctionAssociationsSchema>

export const InvalidFunctionAssociationSchema = Type.Any({ ref: 'InvalidFunctionAssociation' })

export type InvalidFunctionAssociation = Static<typeof InvalidFunctionAssociationSchema>

export const InvalidOriginReadTimeoutSchema = Type.Any({ ref: 'InvalidOriginReadTimeout' })

export type InvalidOriginReadTimeout = Static<typeof InvalidOriginReadTimeoutSchema>

export const InvalidOriginKeepaliveTimeoutSchema = Type.Any({
  ref: 'InvalidOriginKeepaliveTimeout',
})

export type InvalidOriginKeepaliveTimeout = Static<typeof InvalidOriginKeepaliveTimeoutSchema>

export const NoSuchFieldLevelEncryptionConfigSchema = Type.Any({
  ref: 'NoSuchFieldLevelEncryptionConfig',
})

export type NoSuchFieldLevelEncryptionConfig = Static<typeof NoSuchFieldLevelEncryptionConfigSchema>

export const IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema = Type.Any({
  ref: 'IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior',
})

export type IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior = Static<
  typeof IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema
>

export const TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema = Type.Any({
  ref: 'TooManyDistributionsAssociatedToFieldLevelEncryptionConfig',
})

export type TooManyDistributionsAssociatedToFieldLevelEncryptionConfig = Static<
  typeof TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema
>

export const NoSuchCachePolicySchema = Type.Any({ ref: 'NoSuchCachePolicy' })

export type NoSuchCachePolicy = Static<typeof NoSuchCachePolicySchema>

export const TooManyDistributionsAssociatedToCachePolicySchema = Type.Any({
  ref: 'TooManyDistributionsAssociatedToCachePolicy',
})

export type TooManyDistributionsAssociatedToCachePolicy = Static<
  typeof TooManyDistributionsAssociatedToCachePolicySchema
>

export const TooManyDistributionsAssociatedToOriginAccessControlSchema = Type.Any({
  ref: 'TooManyDistributionsAssociatedToOriginAccessControl',
})

export type TooManyDistributionsAssociatedToOriginAccessControl = Static<
  typeof TooManyDistributionsAssociatedToOriginAccessControlSchema
>

export const NoSuchResponseHeadersPolicySchema = Type.Any({ ref: 'NoSuchResponseHeadersPolicy' })

export type NoSuchResponseHeadersPolicy = Static<typeof NoSuchResponseHeadersPolicySchema>

export const TooManyDistributionsAssociatedToResponseHeadersPolicySchema = Type.Any({
  ref: 'TooManyDistributionsAssociatedToResponseHeadersPolicy',
})

export type TooManyDistributionsAssociatedToResponseHeadersPolicy = Static<
  typeof TooManyDistributionsAssociatedToResponseHeadersPolicySchema
>

export const NoSuchOriginRequestPolicySchema = Type.Any({ ref: 'NoSuchOriginRequestPolicy' })

export type NoSuchOriginRequestPolicy = Static<typeof NoSuchOriginRequestPolicySchema>

export const TooManyDistributionsAssociatedToOriginRequestPolicySchema = Type.Any({
  ref: 'TooManyDistributionsAssociatedToOriginRequestPolicy',
})

export type TooManyDistributionsAssociatedToOriginRequestPolicy = Static<
  typeof TooManyDistributionsAssociatedToOriginRequestPolicySchema
>

export const TooManyDistributionsAssociatedToKeyGroupSchema = Type.Any({
  ref: 'TooManyDistributionsAssociatedToKeyGroup',
})

export type TooManyDistributionsAssociatedToKeyGroup = Static<
  typeof TooManyDistributionsAssociatedToKeyGroupSchema
>

export const TooManyKeyGroupsAssociatedToDistributionSchema = Type.Any({
  ref: 'TooManyKeyGroupsAssociatedToDistribution',
})

export type TooManyKeyGroupsAssociatedToDistribution = Static<
  typeof TooManyKeyGroupsAssociatedToDistributionSchema
>

export const TrustedKeyGroupDoesNotExistSchema = Type.Any({ ref: 'TrustedKeyGroupDoesNotExist' })

export type TrustedKeyGroupDoesNotExist = Static<typeof TrustedKeyGroupDoesNotExistSchema>

export const NoSuchRealtimeLogConfigSchema = Type.Any({ ref: 'NoSuchRealtimeLogConfig' })

export type NoSuchRealtimeLogConfig = Static<typeof NoSuchRealtimeLogConfigSchema>

export const RealtimeLogConfigOwnerMismatchSchema = Type.Any({
  ref: 'RealtimeLogConfigOwnerMismatch',
})

export type RealtimeLogConfigOwnerMismatch = Static<typeof RealtimeLogConfigOwnerMismatchSchema>

export const CachePolicyHeaderBehaviorSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('whitelist')],
  { ref: 'CachePolicyHeaderBehavior' },
)

export type CachePolicyHeaderBehavior = Static<typeof CachePolicyHeaderBehaviorSchema>

export const CachePolicyHeadersConfigSchema = Type.Object(
  {
    HeaderBehavior: Type.Intersect([
      CachePolicyHeaderBehaviorSchema,
      Type.Any({
        description:
          '<p>Determines whether any HTTP headers are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No HTTP headers are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any headers that are listed in an <code>OriginRequestPolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the HTTP headers that are listed in the <code>Headers</code> type are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> </ul>',
      }),
    ]),
    Headers: Type.Optional(HeadersSchema),
  },
  {
    ref: 'CachePolicyHeadersConfig',
    description:
      'An object that determines whether any HTTP headers (and if so, which headers) are included in the cache key and in requests that CloudFront sends to the origin.',
  },
)

export type CachePolicyHeadersConfig = Static<typeof CachePolicyHeadersConfigSchema>

export const CachePolicyCookieBehaviorSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('whitelist'), Type.Literal('allExcept'), Type.Literal('all')],
  { ref: 'CachePolicyCookieBehavior' },
)

export type CachePolicyCookieBehavior = Static<typeof CachePolicyCookieBehaviorSchema>

export const CachePolicyCookiesConfigSchema = Type.Object(
  {
    CookieBehavior: Type.Intersect([
      CachePolicyCookieBehaviorSchema,
      Type.Any({
        description:
          '<p>Determines whether any cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No cookies in viewer requests are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any cookies that are listed in an <code>OriginRequestPolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the cookies in viewer requests that are listed in the <code>CookieNames</code> type are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those that are listed in the <code>CookieNames</code> type, which are not included.</p> </li> <li> <p> <code>all</code> – All cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> </ul>',
      }),
    ]),
    Cookies: Type.Optional(CookieNamesSchema),
  },
  {
    ref: 'CachePolicyCookiesConfig',
    description:
      'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in the cache key and in requests that CloudFront sends to the origin.',
  },
)

export type CachePolicyCookiesConfig = Static<typeof CachePolicyCookiesConfigSchema>

export const CachePolicyQueryStringBehaviorSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('whitelist'), Type.Literal('allExcept'), Type.Literal('all')],
  { ref: 'CachePolicyQueryStringBehavior' },
)

export type CachePolicyQueryStringBehavior = Static<typeof CachePolicyQueryStringBehaviorSchema>

export const QueryStringNamesListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'QueryStringNamesList',
})

export type QueryStringNamesList = Static<typeof QueryStringNamesListSchema>

export const QueryStringNamesSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of query string names in the <code>Items</code> list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        QueryStringNamesListSchema,
        Type.Any({ description: 'A list of query string names.' }),
      ]),
    ),
  },
  { ref: 'QueryStringNames', description: 'Contains a list of query string names.' },
)

export type QueryStringNames = Static<typeof QueryStringNamesSchema>

export const CachePolicyQueryStringsConfigSchema = Type.Object(
  {
    QueryStringBehavior: Type.Intersect([
      CachePolicyQueryStringBehaviorSchema,
      Type.Any({
        description:
          '<p>Determines whether any URL query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No query strings in viewer requests are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any query strings that are listed in an <code>OriginRequestPolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the query strings in viewer requests that are listed in the <code>QueryStringNames</code> type are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin, <i> <b>except</b> </i> those that are listed in the <code>QueryStringNames</code> type, which are not included.</p> </li> <li> <p> <code>all</code> – All query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> </ul>',
      }),
    ]),
    QueryStrings: Type.Optional(
      Type.Intersect([
        QueryStringNamesSchema,
        Type.Any({
          description:
            'Contains the specific query strings in viewer requests that either <i> <b>are</b> </i> or <i> <b>are not</b> </i> included in the cache key and in requests that CloudFront sends to the origin. The behavior depends on whether the <code>QueryStringBehavior</code> field in the <code>CachePolicyQueryStringsConfig</code> type is set to <code>whitelist</code> (the listed query strings <i> <b>are</b> </i> included) or <code>allExcept</code> (the listed query strings <i> <b>are not</b> </i> included, but all other query strings are).',
        }),
      ]),
    ),
  },
  {
    ref: 'CachePolicyQueryStringsConfig',
    description:
      'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in the cache key and in requests that CloudFront sends to the origin.',
  },
)

export type CachePolicyQueryStringsConfig = Static<typeof CachePolicyQueryStringsConfigSchema>

export const ParametersInCacheKeyAndForwardedToOriginSchema = Type.Object(
  {
    EnableAcceptEncodingGzip: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "<p>A flag that can affect whether the <code>Accept-Encoding</code> HTTP header is included in the cache key and included in requests that CloudFront sends to the origin.</p> <p>This field is related to the <code>EnableAcceptEncodingBrotli</code> field. If one or both of these fields is <code>true</code> <i>and</i> the viewer request includes the <code>Accept-Encoding</code> header, then CloudFront does the following:</p> <ul> <li> <p>Normalizes the value of the viewer's <code>Accept-Encoding</code> header</p> </li> <li> <p>Includes the normalized header in the cache key</p> </li> <li> <p>Includes the normalized header in the request to the origin, if a request is necessary</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects\">Compression support</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you set this value to <code>true</code>, and this cache behavior also has an origin request policy attached, do not include the <code>Accept-Encoding</code> header in the origin request policy. CloudFront always includes the <code>Accept-Encoding</code> header in origin requests when the value of this field is <code>true</code>, so including this header in an origin request policy has no effect.</p> <p>If both of these fields are <code>false</code>, then CloudFront treats the <code>Accept-Encoding</code> header the same as any other HTTP header in the viewer request. By default, it's not included in the cache key and it's not included in origin requests. In this case, you can manually add <code>Accept-Encoding</code> to the headers whitelist like any other HTTP header.</p>",
      }),
    ]),
    EnableAcceptEncodingBrotli: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>A flag that can affect whether the <code>Accept-Encoding</code> HTTP header is included in the cache key and included in requests that CloudFront sends to the origin.</p> <p>This field is related to the <code>EnableAcceptEncodingGzip</code> field. If one or both of these fields is <code>true</code> <i>and</i> the viewer request includes the <code>Accept-Encoding</code> header, then CloudFront does the following:</p> <ul> <li> <p>Normalizes the value of the viewer's <code>Accept-Encoding</code> header</p> </li> <li> <p>Includes the normalized header in the cache key</p> </li> <li> <p>Includes the normalized header in the request to the origin, if a request is necessary</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects\">Compression support</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you set this value to <code>true</code>, and this cache behavior also has an origin request policy attached, do not include the <code>Accept-Encoding</code> header in the origin request policy. CloudFront always includes the <code>Accept-Encoding</code> header in origin requests when the value of this field is <code>true</code>, so including this header in an origin request policy has no effect.</p> <p>If both of these fields are <code>false</code>, then CloudFront treats the <code>Accept-Encoding</code> header the same as any other HTTP header in the viewer request. By default, it's not included in the cache key and it's not included in origin requests. In this case, you can manually add <code>Accept-Encoding</code> to the headers whitelist like any other HTTP header.</p>",
        }),
      ]),
    ),
    HeadersConfig: Type.Intersect([
      CachePolicyHeadersConfigSchema,
      Type.Any({
        description:
          'An object that determines whether any HTTP headers (and if so, which headers) are included in the cache key and in requests that CloudFront sends to the origin.',
      }),
    ]),
    CookiesConfig: Type.Intersect([
      CachePolicyCookiesConfigSchema,
      Type.Any({
        description:
          'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in the cache key and in requests that CloudFront sends to the origin.',
      }),
    ]),
    QueryStringsConfig: Type.Intersect([
      CachePolicyQueryStringsConfigSchema,
      Type.Any({
        description:
          'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in the cache key and in requests that CloudFront sends to the origin.',
      }),
    ]),
  },
  {
    ref: 'ParametersInCacheKeyAndForwardedToOrigin',
    description:
      "<p>This object determines the values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find an object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
  },
)

export type ParametersInCacheKeyAndForwardedToOrigin = Static<
  typeof ParametersInCacheKeyAndForwardedToOriginSchema
>

export const CachePolicyConfigSchema = Type.Object(
  {
    Comment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A comment to describe the cache policy. The comment cannot be longer than 128 characters.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A unique name to identify the cache policy.' }),
    ]),
    DefaultTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>The default amount of time, in seconds, that you want objects to stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. CloudFront uses this value as the object\'s time to live (TTL) only when the origin does <i>not</i> send <code>Cache-Control</code> or <code>Expires</code> headers with the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default value for this field is 86400 seconds (one day). If the value of <code>MinTTL</code> is more than 86400 seconds, then the default value for this field is the same as the value of <code>MinTTL</code>.</p>',
        }),
      ]),
    ),
    MaxTTL: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            '<p>The maximum amount of time, in seconds, that objects stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. CloudFront uses this value only when the origin sends <code>Cache-Control</code> or <code>Expires</code> headers with the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default value for this field is 31536000 seconds (one year). If the value of <code>MinTTL</code> or <code>DefaultTTL</code> is more than 31536000 seconds, then the default value for this field is the same as the value of <code>DefaultTTL</code>.</p>',
        }),
      ]),
    ),
    MinTTL: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The minimum amount of time, in seconds, that you want objects to stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.',
      }),
    ]),
    ParametersInCacheKeyAndForwardedToOrigin: Type.Optional(
      Type.Intersect([
        ParametersInCacheKeyAndForwardedToOriginSchema,
        Type.Any({
          description:
            'The HTTP headers, cookies, and URL query strings to include in the cache key. The values included in the cache key are also included in requests that CloudFront sends to the origin.',
        }),
      ]),
    ),
  },
  {
    ref: 'CachePolicyConfig',
    description:
      "<p>A cache policy configuration.</p> <p>This configuration determines the following:</p> <ul> <li> <p>The values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> </li> <li> <p>The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.</p> </li> </ul> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find a valid object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
  },
)

export type CachePolicyConfig = Static<typeof CachePolicyConfigSchema>

export const CachePolicySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the cache policy.' }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time when the cache policy was last modified.' }),
    ]),
    CachePolicyConfig: Type.Intersect([
      CachePolicyConfigSchema,
      Type.Any({ description: 'The cache policy configuration.' }),
    ]),
  },
  {
    ref: 'CachePolicy',
    description:
      "<p>A cache policy.</p> <p>When it's attached to a cache behavior, the cache policy determines the following:</p> <ul> <li> <p>The values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> </li> <li> <p>The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.</p> </li> </ul> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find a valid object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
  },
)

export type CachePolicy = Static<typeof CachePolicySchema>

export const CreateCachePolicyResultSchema = Type.Object(
  {
    CachePolicy: Type.Optional(
      Type.Intersect([CachePolicySchema, Type.Any({ description: 'A cache policy.' })]),
    ),
  },
  { ref: 'CreateCachePolicyResult' },
)

export type CreateCachePolicyResult = Static<typeof CreateCachePolicyResultSchema>

export const CachePolicyAlreadyExistsSchema = Type.Any({ ref: 'CachePolicyAlreadyExists' })

export type CachePolicyAlreadyExists = Static<typeof CachePolicyAlreadyExistsSchema>

export const TooManyCachePoliciesSchema = Type.Any({ ref: 'TooManyCachePolicies' })

export type TooManyCachePolicies = Static<typeof TooManyCachePoliciesSchema>

export const TooManyHeadersInCachePolicySchema = Type.Any({ ref: 'TooManyHeadersInCachePolicy' })

export type TooManyHeadersInCachePolicy = Static<typeof TooManyHeadersInCachePolicySchema>

export const TooManyCookiesInCachePolicySchema = Type.Any({ ref: 'TooManyCookiesInCachePolicy' })

export type TooManyCookiesInCachePolicy = Static<typeof TooManyCookiesInCachePolicySchema>

export const TooManyQueryStringsInCachePolicySchema = Type.Any({
  ref: 'TooManyQueryStringsInCachePolicy',
})

export type TooManyQueryStringsInCachePolicy = Static<typeof TooManyQueryStringsInCachePolicySchema>

export const CloudFrontOriginAccessIdentityConfigSchema = Type.Object(
  {
    CallerReference: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>A unique value (for example, a date-time stamp) that ensures that the request can't be replayed.</p> <p>If the value of <code>CallerReference</code> is new (regardless of the content of the <code>CloudFrontOriginAccessIdentityConfig</code> object), a new origin access identity is created.</p> <p>If the <code>CallerReference</code> is a value already sent in a previous identity request, and the content of the <code>CloudFrontOriginAccessIdentityConfig</code> is identical to the original request (ignoring white space), the response includes the same information returned to the original request.</p> <p>If the <code>CallerReference</code> is a value you already sent in a previous request to create an identity, but the content of the <code>CloudFrontOriginAccessIdentityConfig</code> is different from the original request, CloudFront returns a <code>CloudFrontOriginAccessIdentityAlreadyExists</code> error. </p>",
      }),
    ]),
    Comment: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A comment to describe the origin access identity. The comment cannot be longer than 128 characters.',
      }),
    ]),
  },
  {
    ref: 'CloudFrontOriginAccessIdentityConfig',
    description:
      'Origin access identity configuration. Send a <code>GET</code> request to the <code>/<i>CloudFront API version</i>/CloudFront/identity ID/config</code> resource.',
  },
)

export type CloudFrontOriginAccessIdentityConfig = Static<
  typeof CloudFrontOriginAccessIdentityConfigSchema
>

export const CloudFrontOriginAccessIdentitySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID for the origin access identity, for example, <code>E74FTE3AJFJ256A</code>. ',
      }),
    ]),
    S3CanonicalUserId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon S3 canonical user ID for the origin access identity, used when giving the origin access identity read permission to an object in Amazon S3.',
      }),
    ]),
    CloudFrontOriginAccessIdentityConfig: Type.Optional(
      Type.Intersect([
        CloudFrontOriginAccessIdentityConfigSchema,
        Type.Any({ description: 'The current configuration information for the identity.' }),
      ]),
    ),
  },
  { ref: 'CloudFrontOriginAccessIdentity', description: 'CloudFront origin access identity.' },
)

export type CloudFrontOriginAccessIdentity = Static<typeof CloudFrontOriginAccessIdentitySchema>

export const CreateCloudFrontOriginAccessIdentityResultSchema = Type.Object(
  {
    CloudFrontOriginAccessIdentity: Type.Optional(
      Type.Intersect([
        CloudFrontOriginAccessIdentitySchema,
        Type.Any({ description: "The origin access identity's information." }),
      ]),
    ),
  },
  {
    ref: 'CreateCloudFrontOriginAccessIdentityResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type CreateCloudFrontOriginAccessIdentityResult = Static<
  typeof CreateCloudFrontOriginAccessIdentityResultSchema
>

export const CloudFrontOriginAccessIdentityAlreadyExistsSchema = Type.Any({
  ref: 'CloudFrontOriginAccessIdentityAlreadyExists',
})

export type CloudFrontOriginAccessIdentityAlreadyExists = Static<
  typeof CloudFrontOriginAccessIdentityAlreadyExistsSchema
>

export const TooManyCloudFrontOriginAccessIdentitiesSchema = Type.Any({
  ref: 'TooManyCloudFrontOriginAccessIdentities',
})

export type TooManyCloudFrontOriginAccessIdentities = Static<
  typeof TooManyCloudFrontOriginAccessIdentitiesSchema
>

export const StagingDistributionDnsNameListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'StagingDistributionDnsNameList' },
)

export type StagingDistributionDnsNameList = Static<typeof StagingDistributionDnsNameListSchema>

export const StagingDistributionDnsNamesSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'The number of CloudFront domain names in your staging distribution.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        StagingDistributionDnsNameListSchema,
        Type.Any({ description: 'The CloudFront domain name of the staging distribution.' }),
      ]),
    ),
  },
  {
    ref: 'StagingDistributionDnsNames',
    description: 'The CloudFront domain name of the staging distribution.',
  },
)

export type StagingDistributionDnsNames = Static<typeof StagingDistributionDnsNamesSchema>

export const FloatSchema = Type.Number({ ref: 'float' })

export type Float = Static<typeof FloatSchema>

export const SessionStickinessConfigSchema = Type.Object(
  {
    IdleTTL: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The amount of time after which you want sessions to cease if no requests are received. Allowed values are 300–3600 seconds (5–60 minutes).</p> <p>The value must be less than or equal to <code>MaximumTTL</code>.</p>',
      }),
    ]),
    MaximumTTL: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          '<p>The maximum amount of time to consider requests from the viewer as being part of the same session. Allowed values are 300–3600 seconds (5–60 minutes).</p> <p>The value must be less than or equal to <code>IdleTTL</code>.</p>',
      }),
    ]),
  },
  {
    ref: 'SessionStickinessConfig',
    description:
      "Session stickiness provides the ability to define multiple requests from a single viewer as a single session. This prevents the potentially inconsistent experience of sending some of a given user's requests to your staging distribution, while others are sent to your primary distribution. Define the session duration using TTL values.",
  },
)

export type SessionStickinessConfig = Static<typeof SessionStickinessConfigSchema>

export const ContinuousDeploymentSingleWeightConfigSchema = Type.Object(
  {
    Weight: Type.Intersect([
      FloatSchema,
      Type.Any({
        description:
          'The percentage of traffic to send to a staging distribution, expressed as a decimal number between 0 and .15.',
      }),
    ]),
    SessionStickinessConfig: Type.Optional(SessionStickinessConfigSchema),
  },
  {
    ref: 'ContinuousDeploymentSingleWeightConfig',
    description: 'Contains the percentage of traffic to send to a staging distribution.',
  },
)

export type ContinuousDeploymentSingleWeightConfig = Static<
  typeof ContinuousDeploymentSingleWeightConfigSchema
>

export const ContinuousDeploymentSingleHeaderConfigSchema = Type.Object(
  {
    Header: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The request header name that you want CloudFront to send to your staging distribution. The header must contain the prefix <code>aws-cf-cd-</code>.',
      }),
    ]),
    Value: Type.Intersect([StringSchema, Type.Any({ description: 'The request header value.' })]),
  },
  {
    ref: 'ContinuousDeploymentSingleHeaderConfig',
    description:
      'This configuration determines which HTTP requests are sent to the staging distribution. If the HTTP request contains a header and value that matches what you specify here, the request is sent to the staging distribution. Otherwise the request is sent to the primary distribution.',
  },
)

export type ContinuousDeploymentSingleHeaderConfig = Static<
  typeof ContinuousDeploymentSingleHeaderConfigSchema
>

export const ContinuousDeploymentPolicyTypeSchema = Type.Union(
  [Type.Literal('SingleWeight'), Type.Literal('SingleHeader')],
  { ref: 'ContinuousDeploymentPolicyType' },
)

export type ContinuousDeploymentPolicyType = Static<typeof ContinuousDeploymentPolicyTypeSchema>

export const TrafficConfigSchema = Type.Object(
  {
    SingleWeightConfig: Type.Optional(
      Type.Intersect([
        ContinuousDeploymentSingleWeightConfigSchema,
        Type.Any({
          description: 'Contains the percentage of traffic to send to the staging distribution.',
        }),
      ]),
    ),
    SingleHeaderConfig: Type.Optional(
      Type.Intersect([
        ContinuousDeploymentSingleHeaderConfigSchema,
        Type.Any({
          description: 'Determines which HTTP requests are sent to the staging distribution.',
        }),
      ]),
    ),
    Type: Type.Intersect([
      ContinuousDeploymentPolicyTypeSchema,
      Type.Any({ description: 'The type of traffic configuration.' }),
    ]),
  },
  { ref: 'TrafficConfig', description: 'The traffic configuration of your continuous deployment.' },
)

export type TrafficConfig = Static<typeof TrafficConfigSchema>

export const ContinuousDeploymentPolicyConfigSchema = Type.Object(
  {
    StagingDistributionDnsNames: Type.Intersect([
      StagingDistributionDnsNamesSchema,
      Type.Any({
        description:
          'The CloudFront domain name of the staging distribution. For example: <code>d111111abcdef8.cloudfront.net</code>.',
      }),
    ]),
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean that indicates whether this continuous deployment policy is enabled (in effect). When this value is <code>true</code>, this policy is enabled and in effect. When this value is <code>false</code>, this policy is not enabled and has no effect.',
      }),
    ]),
    TrafficConfig: Type.Optional(
      Type.Intersect([
        TrafficConfigSchema,
        Type.Any({
          description:
            'Contains the parameters for routing production traffic from your primary to staging distributions.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContinuousDeploymentPolicyConfig',
    description: 'Contains the configuration for a continuous deployment policy.',
  },
)

export type ContinuousDeploymentPolicyConfig = Static<typeof ContinuousDeploymentPolicyConfigSchema>

export const ContinuousDeploymentPolicySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the continuous deployment policy.' }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date and time the continuous deployment policy was last modified.',
      }),
    ]),
    ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfigSchema,
  },
  { ref: 'ContinuousDeploymentPolicy', description: 'A continuous deployment policy.' },
)

export type ContinuousDeploymentPolicy = Static<typeof ContinuousDeploymentPolicySchema>

export const CreateContinuousDeploymentPolicyResultSchema = Type.Object(
  {
    ContinuousDeploymentPolicy: Type.Optional(
      Type.Intersect([
        ContinuousDeploymentPolicySchema,
        Type.Any({ description: 'A continuous deployment policy.' }),
      ]),
    ),
  },
  { ref: 'CreateContinuousDeploymentPolicyResult' },
)

export type CreateContinuousDeploymentPolicyResult = Static<
  typeof CreateContinuousDeploymentPolicyResultSchema
>

export const ContinuousDeploymentPolicyAlreadyExistsSchema = Type.Any({
  ref: 'ContinuousDeploymentPolicyAlreadyExists',
})

export type ContinuousDeploymentPolicyAlreadyExists = Static<
  typeof ContinuousDeploymentPolicyAlreadyExistsSchema
>

export const TooManyContinuousDeploymentPoliciesSchema = Type.Any({
  ref: 'TooManyContinuousDeploymentPolicies',
})

export type TooManyContinuousDeploymentPolicies = Static<
  typeof TooManyContinuousDeploymentPoliciesSchema
>

export const StagingDistributionInUseSchema = Type.Any({ ref: 'StagingDistributionInUse' })

export type StagingDistributionInUse = Static<typeof StagingDistributionInUseSchema>

export const CreateDistributionResultSchema = Type.Object(
  {
    Distribution: Type.Optional(
      Type.Intersect([
        DistributionSchema,
        Type.Any({ description: "The distribution's information." }),
      ]),
    ),
  },
  {
    ref: 'CreateDistributionResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type CreateDistributionResult = Static<typeof CreateDistributionResultSchema>

export const IllegalOriginAccessConfigurationSchema = Type.Any({
  ref: 'IllegalOriginAccessConfiguration',
})

export type IllegalOriginAccessConfiguration = Static<typeof IllegalOriginAccessConfigurationSchema>

export const ContinuousDeploymentPolicyInUseSchema = Type.Any({
  ref: 'ContinuousDeploymentPolicyInUse',
})

export type ContinuousDeploymentPolicyInUse = Static<typeof ContinuousDeploymentPolicyInUseSchema>

export const NoSuchContinuousDeploymentPolicySchema = Type.Any({
  ref: 'NoSuchContinuousDeploymentPolicy',
})

export type NoSuchContinuousDeploymentPolicy = Static<typeof NoSuchContinuousDeploymentPolicySchema>

export const InvalidDomainNameForOriginAccessControlSchema = Type.Any({
  ref: 'InvalidDomainNameForOriginAccessControl',
})

export type InvalidDomainNameForOriginAccessControl = Static<
  typeof InvalidDomainNameForOriginAccessControlSchema
>

export const CreateDistributionWithTagsResultSchema = Type.Object(
  {
    Distribution: Type.Optional(
      Type.Intersect([
        DistributionSchema,
        Type.Any({ description: "The distribution's information." }),
      ]),
    ),
  },
  {
    ref: 'CreateDistributionWithTagsResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type CreateDistributionWithTagsResult = Static<typeof CreateDistributionWithTagsResultSchema>

export const TagKeySchema = Type.String({
  ref: 'TagKey',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
  description:
    '<p>A string that contains <code>Tag</code> key.</p> <p>The string length should be between 1 and 128 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
})

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({
  ref: 'TagValue',
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({
        description:
          '<p>A string that contains <code>Tag</code> key.</p> <p>The string length should be between 1 and 128 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
      }),
    ]),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            '<p>A string that contains an optional <code>Tag</code> value.</p> <p>The string length should be between 0 and 256 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description: 'A complex type that contains <code>Tag</code> key and <code>Tag</code> value.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagListSchema = Type.Array(Type.Intersect([TagSchema, Type.Any()]), { ref: 'TagList' })

export type TagList = Static<typeof TagListSchema>

export const TagsSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'A complex type that contains <code>Tag</code> elements.' }),
      ]),
    ),
  },
  {
    ref: 'Tags',
    description: 'A complex type that contains zero or more <code>Tag</code> elements.',
  },
)

export type Tags = Static<typeof TagsSchema>

export const InvalidTaggingSchema = Type.Any({ ref: 'InvalidTagging' })

export type InvalidTagging = Static<typeof InvalidTaggingSchema>

export const QueryArgProfileSchema = Type.Object(
  {
    QueryArg: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'Query argument for field-level encryption query argument-profile mapping.',
      }),
    ]),
    ProfileId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'ID of profile to use for field-level encryption query argument-profile mapping',
      }),
    ]),
  },
  {
    ref: 'QueryArgProfile',
    description: 'Query argument-profile mapping for field-level encryption.',
  },
)

export type QueryArgProfile = Static<typeof QueryArgProfileSchema>

export const QueryArgProfileListSchema = Type.Array(
  Type.Intersect([QueryArgProfileSchema, Type.Any()]),
  { ref: 'QueryArgProfileList' },
)

export type QueryArgProfileList = Static<typeof QueryArgProfileListSchema>

export const QueryArgProfilesSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'Number of profiles for query argument-profile mapping for field-level encryption.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        QueryArgProfileListSchema,
        Type.Any({
          description:
            'Number of items for query argument-profile mapping for field-level encryption.',
        }),
      ]),
    ),
  },
  {
    ref: 'QueryArgProfiles',
    description: 'Query argument-profile mapping for field-level encryption.',
  },
)

export type QueryArgProfiles = Static<typeof QueryArgProfilesSchema>

export const QueryArgProfileConfigSchema = Type.Object(
  {
    ForwardWhenQueryArgProfileIsUnknown: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Flag to set if you want a request to be forwarded to the origin even if the profile specified by the field-level encryption query argument, fle-profile, is unknown.',
      }),
    ]),
    QueryArgProfiles: Type.Optional(
      Type.Intersect([
        QueryArgProfilesSchema,
        Type.Any({
          description:
            'Profiles specified for query argument-profile mapping for field-level encryption.',
        }),
      ]),
    ),
  },
  {
    ref: 'QueryArgProfileConfig',
    description: 'Configuration for query argument-profile mapping for field-level encryption.',
  },
)

export type QueryArgProfileConfig = Static<typeof QueryArgProfileConfigSchema>

export const FormatSchema = Type.Literal('URLEncoded', { ref: 'Format' })

export type Format = Static<typeof FormatSchema>

export const ContentTypeProfileSchema = Type.Object(
  {
    Format: Type.Intersect([
      FormatSchema,
      Type.Any({
        description: 'The format for a field-level encryption content type-profile mapping.',
      }),
    ]),
    ProfileId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The profile ID for a field-level encryption content type-profile mapping.',
        }),
      ]),
    ),
    ContentType: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The content type for a field-level encryption content type-profile mapping.',
      }),
    ]),
  },
  { ref: 'ContentTypeProfile', description: 'A field-level encryption content type profile.' },
)

export type ContentTypeProfile = Static<typeof ContentTypeProfileSchema>

export const ContentTypeProfileListSchema = Type.Array(
  Type.Intersect([ContentTypeProfileSchema, Type.Any()]),
  { ref: 'ContentTypeProfileList' },
)

export type ContentTypeProfileList = Static<typeof ContentTypeProfileListSchema>

export const ContentTypeProfilesSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'The number of field-level encryption content type-profile mappings.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        ContentTypeProfileListSchema,
        Type.Any({
          description: 'Items in a field-level encryption content type-profile mapping.',
        }),
      ]),
    ),
  },
  { ref: 'ContentTypeProfiles', description: 'Field-level encryption content type-profile.' },
)

export type ContentTypeProfiles = Static<typeof ContentTypeProfilesSchema>

export const ContentTypeProfileConfigSchema = Type.Object(
  {
    ForwardWhenContentTypeIsUnknown: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'The setting in a field-level encryption content type-profile mapping that specifies what to do when an unknown content type is provided for the profile. If true, content is forwarded without being encrypted when the content type is unknown. If false (the default), an error is returned when the content type is unknown.',
      }),
    ]),
    ContentTypeProfiles: Type.Optional(
      Type.Intersect([
        ContentTypeProfilesSchema,
        Type.Any({
          description: 'The configuration for a field-level encryption content type-profile.',
        }),
      ]),
    ),
  },
  {
    ref: 'ContentTypeProfileConfig',
    description: 'The configuration for a field-level encryption content type-profile mapping.',
  },
)

export type ContentTypeProfileConfig = Static<typeof ContentTypeProfileConfigSchema>

export const FieldLevelEncryptionConfigSchema = Type.Object(
  {
    CallerReference: Type.Intersect([
      StringSchema,
      Type.Any({ description: "A unique number that ensures the request can't be replayed." }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional comment about the configuration. The comment cannot be longer than 128 characters.',
        }),
      ]),
    ),
    QueryArgProfileConfig: Type.Optional(
      Type.Intersect([
        QueryArgProfileConfigSchema,
        Type.Any({
          description:
            "A complex data type that specifies when to forward content if a profile isn't found and the profile that can be provided as a query argument in a request.",
        }),
      ]),
    ),
    ContentTypeProfileConfig: Type.Optional(
      Type.Intersect([
        ContentTypeProfileConfigSchema,
        Type.Any({
          description:
            "A complex data type that specifies when to forward content if a content type isn't recognized and profiles to use as by default in a request if a query argument doesn't specify a profile to use.",
        }),
      ]),
    ),
  },
  {
    ref: 'FieldLevelEncryptionConfig',
    description:
      'A complex data type that includes the profile configurations specified for field-level encryption.',
  },
)

export type FieldLevelEncryptionConfig = Static<typeof FieldLevelEncryptionConfigSchema>

export const FieldLevelEncryptionSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The configuration ID for a field-level encryption configuration which includes a set of profiles that specify certain selected data fields to be encrypted by specific public keys.',
      }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The last time the field-level encryption configuration was changed.',
      }),
    ]),
    FieldLevelEncryptionConfig: Type.Intersect([
      FieldLevelEncryptionConfigSchema,
      Type.Any({
        description:
          'A complex data type that includes the profile configurations specified for field-level encryption.',
      }),
    ]),
  },
  {
    ref: 'FieldLevelEncryption',
    description:
      'A complex data type that includes the profile configurations and other options specified for field-level encryption.',
  },
)

export type FieldLevelEncryption = Static<typeof FieldLevelEncryptionSchema>

export const CreateFieldLevelEncryptionConfigResultSchema = Type.Object(
  {
    FieldLevelEncryption: Type.Optional(
      Type.Intersect([
        FieldLevelEncryptionSchema,
        Type.Any({
          description: 'Returned when you create a new field-level encryption configuration.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFieldLevelEncryptionConfigResult' },
)

export type CreateFieldLevelEncryptionConfigResult = Static<
  typeof CreateFieldLevelEncryptionConfigResultSchema
>

export const NoSuchFieldLevelEncryptionProfileSchema = Type.Any({
  ref: 'NoSuchFieldLevelEncryptionProfile',
})

export type NoSuchFieldLevelEncryptionProfile = Static<
  typeof NoSuchFieldLevelEncryptionProfileSchema
>

export const FieldLevelEncryptionConfigAlreadyExistsSchema = Type.Any({
  ref: 'FieldLevelEncryptionConfigAlreadyExists',
})

export type FieldLevelEncryptionConfigAlreadyExists = Static<
  typeof FieldLevelEncryptionConfigAlreadyExistsSchema
>

export const TooManyFieldLevelEncryptionConfigsSchema = Type.Any({
  ref: 'TooManyFieldLevelEncryptionConfigs',
})

export type TooManyFieldLevelEncryptionConfigs = Static<
  typeof TooManyFieldLevelEncryptionConfigsSchema
>

export const TooManyFieldLevelEncryptionQueryArgProfilesSchema = Type.Any({
  ref: 'TooManyFieldLevelEncryptionQueryArgProfiles',
})

export type TooManyFieldLevelEncryptionQueryArgProfiles = Static<
  typeof TooManyFieldLevelEncryptionQueryArgProfilesSchema
>

export const TooManyFieldLevelEncryptionContentTypeProfilesSchema = Type.Any({
  ref: 'TooManyFieldLevelEncryptionContentTypeProfiles',
})

export type TooManyFieldLevelEncryptionContentTypeProfiles = Static<
  typeof TooManyFieldLevelEncryptionContentTypeProfilesSchema
>

export const QueryArgProfileEmptySchema = Type.Any({ ref: 'QueryArgProfileEmpty' })

export type QueryArgProfileEmpty = Static<typeof QueryArgProfileEmptySchema>

export const FieldPatternListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'FieldPatternList',
})

export type FieldPatternList = Static<typeof FieldPatternListSchema>

export const FieldPatternsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of field-level encryption field patterns.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        FieldPatternListSchema,
        Type.Any({ description: 'An array of the field-level encryption field patterns.' }),
      ]),
    ),
  },
  {
    ref: 'FieldPatterns',
    description:
      'A complex data type that includes the field patterns to match for field-level encryption.',
  },
)

export type FieldPatterns = Static<typeof FieldPatternsSchema>

export const EncryptionEntitySchema = Type.Object(
  {
    PublicKeyId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The public key associated with a set of field-level encryption patterns, to be used when encrypting the fields that match the patterns.',
      }),
    ]),
    ProviderId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The provider associated with the public key being used for encryption. This value must also be provided with the private key for applications to be able to decrypt data.',
      }),
    ]),
    FieldPatterns: Type.Intersect([
      FieldPatternsSchema,
      Type.Any({
        description:
          "Field patterns in a field-level encryption content type profile specify the fields that you want to be encrypted. You can provide the full field name, or any beginning characters followed by a wildcard (*). You can't overlap field patterns. For example, you can't have both ABC* and AB*. Note that field patterns are case-sensitive.",
      }),
    ]),
  },
  {
    ref: 'EncryptionEntity',
    description:
      'Complex data type for field-level encryption profiles that includes the encryption key and field pattern specifications.',
  },
)

export type EncryptionEntity = Static<typeof EncryptionEntitySchema>

export const EncryptionEntityListSchema = Type.Array(
  Type.Intersect([EncryptionEntitySchema, Type.Any()]),
  { ref: 'EncryptionEntityList' },
)

export type EncryptionEntityList = Static<typeof EncryptionEntityListSchema>

export const EncryptionEntitiesSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'Number of field pattern items in a field-level encryption content type-profile mapping.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        EncryptionEntityListSchema,
        Type.Any({
          description:
            'An array of field patterns in a field-level encryption content type-profile mapping. ',
        }),
      ]),
    ),
  },
  {
    ref: 'EncryptionEntities',
    description:
      'Complex data type for field-level encryption profiles that includes all of the encryption entities.',
  },
)

export type EncryptionEntities = Static<typeof EncryptionEntitiesSchema>

export const FieldLevelEncryptionProfileConfigSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Profile name for the field-level encryption profile.' }),
    ]),
    CallerReference: Type.Intersect([
      StringSchema,
      Type.Any({ description: "A unique number that ensures that the request can't be replayed." }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional comment for the field-level encryption profile. The comment cannot be longer than 128 characters.',
        }),
      ]),
    ),
    EncryptionEntities: Type.Intersect([
      EncryptionEntitiesSchema,
      Type.Any({
        description:
          'A complex data type of encryption entities for the field-level encryption profile that include the public key ID, provider, and field patterns for specifying which fields to encrypt with this key.',
      }),
    ]),
  },
  {
    ref: 'FieldLevelEncryptionProfileConfig',
    description: 'A complex data type of profiles for the field-level encryption.',
  },
)

export type FieldLevelEncryptionProfileConfig = Static<
  typeof FieldLevelEncryptionProfileConfigSchema
>

export const FieldLevelEncryptionProfileSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID for a field-level encryption profile configuration which includes a set of profiles that specify certain selected data fields to be encrypted by specific public keys.',
      }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The last time the field-level encryption profile was updated.' }),
    ]),
    FieldLevelEncryptionProfileConfig: Type.Intersect([
      FieldLevelEncryptionProfileConfigSchema,
      Type.Any({
        description:
          'A complex data type that includes the profile name and the encryption entities for the field-level encryption profile.',
      }),
    ]),
  },
  {
    ref: 'FieldLevelEncryptionProfile',
    description: 'A complex data type for field-level encryption profiles.',
  },
)

export type FieldLevelEncryptionProfile = Static<typeof FieldLevelEncryptionProfileSchema>

export const CreateFieldLevelEncryptionProfileResultSchema = Type.Object(
  {
    FieldLevelEncryptionProfile: Type.Optional(
      Type.Intersect([
        FieldLevelEncryptionProfileSchema,
        Type.Any({ description: 'Returned when you create a new field-level encryption profile.' }),
      ]),
    ),
  },
  { ref: 'CreateFieldLevelEncryptionProfileResult' },
)

export type CreateFieldLevelEncryptionProfileResult = Static<
  typeof CreateFieldLevelEncryptionProfileResultSchema
>

export const NoSuchPublicKeySchema = Type.Any({ ref: 'NoSuchPublicKey' })

export type NoSuchPublicKey = Static<typeof NoSuchPublicKeySchema>

export const FieldLevelEncryptionProfileAlreadyExistsSchema = Type.Any({
  ref: 'FieldLevelEncryptionProfileAlreadyExists',
})

export type FieldLevelEncryptionProfileAlreadyExists = Static<
  typeof FieldLevelEncryptionProfileAlreadyExistsSchema
>

export const FieldLevelEncryptionProfileSizeExceededSchema = Type.Any({
  ref: 'FieldLevelEncryptionProfileSizeExceeded',
})

export type FieldLevelEncryptionProfileSizeExceeded = Static<
  typeof FieldLevelEncryptionProfileSizeExceededSchema
>

export const TooManyFieldLevelEncryptionProfilesSchema = Type.Any({
  ref: 'TooManyFieldLevelEncryptionProfiles',
})

export type TooManyFieldLevelEncryptionProfiles = Static<
  typeof TooManyFieldLevelEncryptionProfilesSchema
>

export const TooManyFieldLevelEncryptionEncryptionEntitiesSchema = Type.Any({
  ref: 'TooManyFieldLevelEncryptionEncryptionEntities',
})

export type TooManyFieldLevelEncryptionEncryptionEntities = Static<
  typeof TooManyFieldLevelEncryptionEncryptionEntitiesSchema
>

export const TooManyFieldLevelEncryptionFieldPatternsSchema = Type.Any({
  ref: 'TooManyFieldLevelEncryptionFieldPatterns',
})

export type TooManyFieldLevelEncryptionFieldPatterns = Static<
  typeof TooManyFieldLevelEncryptionFieldPatternsSchema
>

export const FunctionNameSchema = Type.String({
  ref: 'FunctionName',
  pattern: '^[a-zA-Z0-9-_]{1,64}$',
  minLength: 1,
  maxLength: 64,
})

export type FunctionName = Static<typeof FunctionNameSchema>

export const FunctionRuntimeSchema = Type.Union(
  [Type.Literal('cloudfront-js-1.0'), Type.Literal('cloudfront-js-2.0')],
  { ref: 'FunctionRuntime' },
)

export type FunctionRuntime = Static<typeof FunctionRuntimeSchema>

export const FunctionConfigSchema = Type.Object(
  {
    Comment: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A comment to describe the function.' }),
    ]),
    Runtime: Type.Intersect([
      FunctionRuntimeSchema,
      Type.Any({ description: "The function's runtime environment verion." }),
    ]),
  },
  {
    ref: 'FunctionConfig',
    description: 'Contains configuration information about a CloudFront function.',
  },
)

export type FunctionConfig = Static<typeof FunctionConfigSchema>

export const FunctionStageSchema = Type.Union([Type.Literal('DEVELOPMENT'), Type.Literal('LIVE')], {
  ref: 'FunctionStage',
})

export type FunctionStage = Static<typeof FunctionStageSchema>

export const FunctionMetadataSchema = Type.Object(
  {
    FunctionARN: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the function. The ARN uniquely identifies the function.',
      }),
    ]),
    Stage: Type.Optional(
      Type.Intersect([
        FunctionStageSchema,
        Type.Any({
          description:
            "<p>The stage that the function is in, either <code>DEVELOPMENT</code> or <code>LIVE</code>.</p> <p>When a function is in the <code>DEVELOPMENT</code> stage, you can test the function with <code>TestFunction</code>, and update it with <code>UpdateFunction</code>.</p> <p>When a function is in the <code>LIVE</code> stage, you can attach the function to a distribution's cache behavior, using the function's ARN.</p>",
        }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time when the function was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time when the function was most recently updated.' }),
    ]),
  },
  { ref: 'FunctionMetadata', description: 'Contains metadata about a CloudFront function.' },
)

export type FunctionMetadata = Static<typeof FunctionMetadataSchema>

export const FunctionSummarySchema = Type.Object(
  {
    Name: Type.Intersect([
      FunctionNameSchema,
      Type.Any({ description: 'The name of the CloudFront function.' }),
    ]),
    Status: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The status of the CloudFront function.' }),
      ]),
    ),
    FunctionConfig: Type.Intersect([
      FunctionConfigSchema,
      Type.Any({ description: 'Contains configuration information about a CloudFront function.' }),
    ]),
    FunctionMetadata: Type.Intersect([
      FunctionMetadataSchema,
      Type.Any({ description: 'Contains metadata about a CloudFront function.' }),
    ]),
  },
  {
    ref: 'FunctionSummary',
    description: 'Contains configuration information and metadata about a CloudFront function.',
  },
)

export type FunctionSummary = Static<typeof FunctionSummarySchema>

export const CreateFunctionResultSchema = Type.Object(
  {
    FunctionSummary: Type.Optional(
      Type.Intersect([
        FunctionSummarySchema,
        Type.Any({
          description:
            'Contains configuration information and metadata about a CloudFront function.',
        }),
      ]),
    ),
  },
  { ref: 'CreateFunctionResult' },
)

export type CreateFunctionResult = Static<typeof CreateFunctionResultSchema>

export const TooManyFunctionsSchema = Type.Any({ ref: 'TooManyFunctions' })

export type TooManyFunctions = Static<typeof TooManyFunctionsSchema>

export const FunctionAlreadyExistsSchema = Type.Any({ ref: 'FunctionAlreadyExists' })

export type FunctionAlreadyExists = Static<typeof FunctionAlreadyExistsSchema>

export const FunctionSizeLimitExceededSchema = Type.Any({ ref: 'FunctionSizeLimitExceeded' })

export type FunctionSizeLimitExceeded = Static<typeof FunctionSizeLimitExceededSchema>

export const UnsupportedOperationSchema = Type.Any({ ref: 'UnsupportedOperation' })

export type UnsupportedOperation = Static<typeof UnsupportedOperationSchema>

export const PathListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'PathList',
})

export type PathList = Static<typeof PathListSchema>

export const PathsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of invalidation paths specified for the objects that you want to invalidate.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        PathListSchema,
        Type.Any({
          description:
            'A complex type that contains a list of the paths that you want to invalidate.',
        }),
      ]),
    ),
  },
  {
    ref: 'Paths',
    description:
      'A complex type that contains information about the objects that you want to invalidate. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html#invalidation-specifying-objects">Specifying the Objects to Invalidate</a> in the <i>Amazon CloudFront Developer Guide</i>.',
  },
)

export type Paths = Static<typeof PathsSchema>

export const InvalidationBatchSchema = Type.Object(
  {
    Paths: Type.Intersect([
      PathsSchema,
      Type.Any({
        description:
          'A complex type that contains information about the objects that you want to invalidate. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html#invalidation-specifying-objects">Specifying the Objects to Invalidate</a> in the <i>Amazon CloudFront Developer Guide</i>.',
      }),
    ]),
    CallerReference: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>A value that you specify to uniquely identify an invalidation request. CloudFront uses the value to prevent you from accidentally resubmitting an identical request. Whenever you create a new invalidation request, you must specify a new value for <code>CallerReference</code> and change other values in the request as applicable. One way to ensure that the value of <code>CallerReference</code> is unique is to use a <code>timestamp</code>, for example, <code>20120301090000</code>.</p> <p>If you make a second invalidation request with the same value for <code>CallerReference</code>, and if the rest of the request is the same, CloudFront doesn't create a new invalidation request. Instead, CloudFront returns information about the invalidation request that you previously created with the same <code>CallerReference</code>.</p> <p>If <code>CallerReference</code> is a value you already sent in a previous invalidation batch request but the content of any <code>Path</code> is different from the original request, CloudFront returns an <code>InvalidationBatchAlreadyExists</code> error.</p>",
      }),
    ]),
  },
  { ref: 'InvalidationBatch', description: 'An invalidation batch.' },
)

export type InvalidationBatch = Static<typeof InvalidationBatchSchema>

export const InvalidationSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier for the invalidation request. For example: <code>IDFDVBD632BHDS5</code>.',
      }),
    ]),
    Status: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The status of the invalidation request. When the invalidation batch is finished, the status is <code>Completed</code>.',
      }),
    ]),
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time the invalidation request was first made.' }),
    ]),
    InvalidationBatch: Type.Intersect([
      InvalidationBatchSchema,
      Type.Any({ description: 'The current invalidation information for the batch request.' }),
    ]),
  },
  { ref: 'Invalidation', description: 'An invalidation.' },
)

export type Invalidation = Static<typeof InvalidationSchema>

export const CreateInvalidationResultSchema = Type.Object(
  {
    Invalidation: Type.Optional(
      Type.Intersect([
        InvalidationSchema,
        Type.Any({ description: "The invalidation's information." }),
      ]),
    ),
  },
  {
    ref: 'CreateInvalidationResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type CreateInvalidationResult = Static<typeof CreateInvalidationResultSchema>

export const BatchTooLargeSchema = Type.Any({ ref: 'BatchTooLarge' })

export type BatchTooLarge = Static<typeof BatchTooLargeSchema>

export const TooManyInvalidationsInProgressSchema = Type.Any({
  ref: 'TooManyInvalidationsInProgress',
})

export type TooManyInvalidationsInProgress = Static<typeof TooManyInvalidationsInProgressSchema>

export const PublicKeyIdListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'PublicKeyIdList',
})

export type PublicKeyIdList = Static<typeof PublicKeyIdListSchema>

export const KeyGroupConfigSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A name to identify the key group.' }),
    ]),
    Items: Type.Intersect([
      PublicKeyIdListSchema,
      Type.Any({ description: 'A list of the identifiers of the public keys in the key group.' }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A comment to describe the key group. The comment cannot be longer than 128 characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'KeyGroupConfig',
    description:
      '<p>A key group configuration.</p> <p>A key group contains a list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">CloudFront signed URLs and signed cookies</a>.</p>',
  },
)

export type KeyGroupConfig = Static<typeof KeyGroupConfigSchema>

export const KeyGroupSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier for the key group.' }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time when the key group was last modified.' }),
    ]),
    KeyGroupConfig: Type.Intersect([
      KeyGroupConfigSchema,
      Type.Any({ description: 'The key group configuration.' }),
    ]),
  },
  {
    ref: 'KeyGroup',
    description:
      '<p>A key group.</p> <p>A key group contains a list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">CloudFront signed URLs and signed cookies</a>.</p>',
  },
)

export type KeyGroup = Static<typeof KeyGroupSchema>

export const CreateKeyGroupResultSchema = Type.Object(
  {
    KeyGroup: Type.Optional(
      Type.Intersect([
        KeyGroupSchema,
        Type.Any({ description: 'The key group that was just created.' }),
      ]),
    ),
  },
  { ref: 'CreateKeyGroupResult' },
)

export type CreateKeyGroupResult = Static<typeof CreateKeyGroupResultSchema>

export const KeyGroupAlreadyExistsSchema = Type.Any({ ref: 'KeyGroupAlreadyExists' })

export type KeyGroupAlreadyExists = Static<typeof KeyGroupAlreadyExistsSchema>

export const TooManyKeyGroupsSchema = Type.Any({ ref: 'TooManyKeyGroups' })

export type TooManyKeyGroups = Static<typeof TooManyKeyGroupsSchema>

export const TooManyPublicKeysInKeyGroupSchema = Type.Any({ ref: 'TooManyPublicKeysInKeyGroup' })

export type TooManyPublicKeysInKeyGroup = Static<typeof TooManyPublicKeysInKeyGroupSchema>

export const RealtimeMetricsSubscriptionStatusSchema = Type.Union(
  [Type.Literal('Enabled'), Type.Literal('Disabled')],
  { ref: 'RealtimeMetricsSubscriptionStatus' },
)

export type RealtimeMetricsSubscriptionStatus = Static<
  typeof RealtimeMetricsSubscriptionStatusSchema
>

export const RealtimeMetricsSubscriptionConfigSchema = Type.Object(
  {
    RealtimeMetricsSubscriptionStatus: Type.Intersect([
      RealtimeMetricsSubscriptionStatusSchema,
      Type.Any({
        description:
          'A flag that indicates whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
      }),
    ]),
  },
  {
    ref: 'RealtimeMetricsSubscriptionConfig',
    description: 'A subscription configuration for additional CloudWatch metrics.',
  },
)

export type RealtimeMetricsSubscriptionConfig = Static<
  typeof RealtimeMetricsSubscriptionConfigSchema
>

export const MonitoringSubscriptionSchema = Type.Object(
  {
    RealtimeMetricsSubscriptionConfig: Type.Optional(
      Type.Intersect([
        RealtimeMetricsSubscriptionConfigSchema,
        Type.Any({
          description: 'A subscription configuration for additional CloudWatch metrics.',
        }),
      ]),
    ),
  },
  {
    ref: 'MonitoringSubscription',
    description:
      'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
  },
)

export type MonitoringSubscription = Static<typeof MonitoringSubscriptionSchema>

export const CreateMonitoringSubscriptionResultSchema = Type.Object(
  {
    MonitoringSubscription: Type.Optional(
      Type.Intersect([
        MonitoringSubscriptionSchema,
        Type.Any({
          description:
            'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
        }),
      ]),
    ),
  },
  { ref: 'CreateMonitoringSubscriptionResult' },
)

export type CreateMonitoringSubscriptionResult = Static<
  typeof CreateMonitoringSubscriptionResultSchema
>

export const MonitoringSubscriptionAlreadyExistsSchema = Type.Any({
  ref: 'MonitoringSubscriptionAlreadyExists',
})

export type MonitoringSubscriptionAlreadyExists = Static<
  typeof MonitoringSubscriptionAlreadyExistsSchema
>

export const OriginAccessControlSigningProtocolsSchema = Type.Literal('sigv4', {
  ref: 'OriginAccessControlSigningProtocols',
})

export type OriginAccessControlSigningProtocols = Static<
  typeof OriginAccessControlSigningProtocolsSchema
>

export const OriginAccessControlSigningBehaviorsSchema = Type.Union(
  [Type.Literal('never'), Type.Literal('always'), Type.Literal('no-override')],
  { ref: 'OriginAccessControlSigningBehaviors' },
)

export type OriginAccessControlSigningBehaviors = Static<
  typeof OriginAccessControlSigningBehaviorsSchema
>

export const OriginAccessControlOriginTypesSchema = Type.Union(
  [Type.Literal('s3'), Type.Literal('mediastore')],
  { ref: 'OriginAccessControlOriginTypes' },
)

export type OriginAccessControlOriginTypes = Static<typeof OriginAccessControlOriginTypesSchema>

export const OriginAccessControlConfigSchema = Type.Object(
  {
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A name to identify the origin access control.' }),
    ]),
    Description: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'A description of the origin access control.' }),
      ]),
    ),
    SigningProtocol: Type.Intersect([
      OriginAccessControlSigningProtocolsSchema,
      Type.Any({
        description:
          'The signing protocol of the origin access control, which determines how CloudFront signs (authenticates) requests. The only valid value is <code>sigv4</code>.',
      }),
    ]),
    SigningBehavior: Type.Intersect([
      OriginAccessControlSigningBehaviorsSchema,
      Type.Any({
        description:
          '<p>Specifies which requests CloudFront signs (adds authentication information to). Specify <code>always</code> for the most common use case. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-advanced-settings">origin access control advanced settings</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>This field can have one of the following values:</p> <ul> <li> <p> <code>always</code> – CloudFront signs all origin requests, overwriting the <code>Authorization</code> header from the viewer request if one exists.</p> </li> <li> <p> <code>never</code> – CloudFront doesn\'t sign any origin requests. This value turns off origin access control for all origins in all distributions that use this origin access control.</p> </li> <li> <p> <code>no-override</code> – If the viewer request doesn\'t contain the <code>Authorization</code> header, then CloudFront signs the origin request. If the viewer request contains the <code>Authorization</code> header, then CloudFront doesn\'t sign the origin request and instead passes along the <code>Authorization</code> header from the viewer request. <b>WARNING: To pass along the <code>Authorization</code> header from the viewer request, you <i>must</i> add the <code>Authorization</code> header to a <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html">cache policy</a> for all cache behaviors that use origins associated with this origin access control.</b> </p> </li> </ul>',
      }),
    ]),
    OriginAccessControlOriginType: Type.Intersect([
      OriginAccessControlOriginTypesSchema,
      Type.Any({ description: 'The type of origin that this origin access control is for.' }),
    ]),
  },
  {
    ref: 'OriginAccessControlConfig',
    description: 'A CloudFront origin access control configuration.',
  },
)

export type OriginAccessControlConfig = Static<typeof OriginAccessControlConfigSchema>

export const OriginAccessControlSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier of the origin access control.' }),
    ]),
    OriginAccessControlConfig: Type.Optional(
      Type.Intersect([
        OriginAccessControlConfigSchema,
        Type.Any({ description: 'The origin access control.' }),
      ]),
    ),
  },
  {
    ref: 'OriginAccessControl',
    description: 'A CloudFront origin access control, including its unique identifier.',
  },
)

export type OriginAccessControl = Static<typeof OriginAccessControlSchema>

export const CreateOriginAccessControlResultSchema = Type.Object(
  {
    OriginAccessControl: Type.Optional(
      Type.Intersect([
        OriginAccessControlSchema,
        Type.Any({ description: 'Contains an origin access control.' }),
      ]),
    ),
  },
  { ref: 'CreateOriginAccessControlResult' },
)

export type CreateOriginAccessControlResult = Static<typeof CreateOriginAccessControlResultSchema>

export const OriginAccessControlAlreadyExistsSchema = Type.Any({
  ref: 'OriginAccessControlAlreadyExists',
})

export type OriginAccessControlAlreadyExists = Static<typeof OriginAccessControlAlreadyExistsSchema>

export const TooManyOriginAccessControlsSchema = Type.Any({ ref: 'TooManyOriginAccessControls' })

export type TooManyOriginAccessControls = Static<typeof TooManyOriginAccessControlsSchema>

export const OriginRequestPolicyHeaderBehaviorSchema = Type.Union(
  [
    Type.Literal('none'),
    Type.Literal('whitelist'),
    Type.Literal('allViewer'),
    Type.Literal('allViewerAndWhitelistCloudFront'),
    Type.Literal('allExcept'),
  ],
  { ref: 'OriginRequestPolicyHeaderBehavior' },
)

export type OriginRequestPolicyHeaderBehavior = Static<
  typeof OriginRequestPolicyHeaderBehaviorSchema
>

export const OriginRequestPolicyHeadersConfigSchema = Type.Object(
  {
    HeaderBehavior: Type.Intersect([
      OriginRequestPolicyHeaderBehaviorSchema,
      Type.Any({
        description:
          '<p>Determines whether any HTTP headers are included in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No HTTP headers in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any headers that are listed in a <code>CachePolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the HTTP headers that are listed in the <code>Headers</code> type are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allViewer</code> – All HTTP headers in viewer requests are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allViewerAndWhitelistCloudFront</code> – All HTTP headers in viewer requests and the additional CloudFront headers that are listed in the <code>Headers</code> type are included in requests that CloudFront sends to the origin. The additional headers are added by CloudFront.</p> </li> <li> <p> <code>allExcept</code> – All HTTP headers in viewer requests are included in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those listed in the <code>Headers</code> type, which are not included.</p> </li> </ul>',
      }),
    ]),
    Headers: Type.Optional(HeadersSchema),
  },
  {
    ref: 'OriginRequestPolicyHeadersConfig',
    description:
      'An object that determines whether any HTTP headers (and if so, which headers) are included in requests that CloudFront sends to the origin.',
  },
)

export type OriginRequestPolicyHeadersConfig = Static<typeof OriginRequestPolicyHeadersConfigSchema>

export const OriginRequestPolicyCookieBehaviorSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('whitelist'), Type.Literal('all'), Type.Literal('allExcept')],
  { ref: 'OriginRequestPolicyCookieBehavior' },
)

export type OriginRequestPolicyCookieBehavior = Static<
  typeof OriginRequestPolicyCookieBehaviorSchema
>

export const OriginRequestPolicyCookiesConfigSchema = Type.Object(
  {
    CookieBehavior: Type.Intersect([
      OriginRequestPolicyCookieBehaviorSchema,
      Type.Any({
        description:
          '<p>Determines whether cookies in viewer requests are included in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No cookies in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any cookies that are listed in a <code>CachePolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the cookies in viewer requests that are listed in the <code>CookieNames</code> type are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>all</code> – All cookies in viewer requests are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All cookies in viewer requests are included in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those listed in the <code>CookieNames</code> type, which are not included.</p> </li> </ul>',
      }),
    ]),
    Cookies: Type.Optional(CookieNamesSchema),
  },
  {
    ref: 'OriginRequestPolicyCookiesConfig',
    description:
      'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in requests that CloudFront sends to the origin.',
  },
)

export type OriginRequestPolicyCookiesConfig = Static<typeof OriginRequestPolicyCookiesConfigSchema>

export const OriginRequestPolicyQueryStringBehaviorSchema = Type.Union(
  [Type.Literal('none'), Type.Literal('whitelist'), Type.Literal('all'), Type.Literal('allExcept')],
  { ref: 'OriginRequestPolicyQueryStringBehavior' },
)

export type OriginRequestPolicyQueryStringBehavior = Static<
  typeof OriginRequestPolicyQueryStringBehaviorSchema
>

export const OriginRequestPolicyQueryStringsConfigSchema = Type.Object(
  {
    QueryStringBehavior: Type.Intersect([
      OriginRequestPolicyQueryStringBehaviorSchema,
      Type.Any({
        description:
          '<p>Determines whether any URL query strings in viewer requests are included in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No query strings in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any query strings that are listed in a <code>CachePolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the query strings in viewer requests that are listed in the <code>QueryStringNames</code> type are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>all</code> – All query strings in viewer requests are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All query strings in viewer requests are included in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those listed in the <code>QueryStringNames</code> type, which are not included.</p> </li> </ul>',
      }),
    ]),
    QueryStrings: Type.Optional(
      Type.Intersect([
        QueryStringNamesSchema,
        Type.Any({
          description:
            'Contains the specific query strings in viewer requests that either <i> <b>are</b> </i> or <i> <b>are not</b> </i> included in requests that CloudFront sends to the origin. The behavior depends on whether the <code>QueryStringBehavior</code> field in the <code>OriginRequestPolicyQueryStringsConfig</code> type is set to <code>whitelist</code> (the listed query strings <i> <b>are</b> </i> included) or <code>allExcept</code> (the listed query strings <i> <b>are not</b> </i> included, but all other query strings are).',
        }),
      ]),
    ),
  },
  {
    ref: 'OriginRequestPolicyQueryStringsConfig',
    description:
      'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in requests that CloudFront sends to the origin.',
  },
)

export type OriginRequestPolicyQueryStringsConfig = Static<
  typeof OriginRequestPolicyQueryStringsConfigSchema
>

export const OriginRequestPolicyConfigSchema = Type.Object(
  {
    Comment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A comment to describe the origin request policy. The comment cannot be longer than 128 characters.',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A unique name to identify the origin request policy.' }),
    ]),
    HeadersConfig: Type.Intersect([
      OriginRequestPolicyHeadersConfigSchema,
      Type.Any({
        description:
          'The HTTP headers to include in origin requests. These can include headers from viewer requests and additional headers added by CloudFront.',
      }),
    ]),
    CookiesConfig: Type.Intersect([
      OriginRequestPolicyCookiesConfigSchema,
      Type.Any({ description: 'The cookies from viewer requests to include in origin requests.' }),
    ]),
    QueryStringsConfig: Type.Intersect([
      OriginRequestPolicyQueryStringsConfigSchema,
      Type.Any({
        description: 'The URL query strings from viewer requests to include in origin requests.',
      }),
    ]),
  },
  {
    ref: 'OriginRequestPolicyConfig',
    description:
      "<p>An origin request policy configuration.</p> <p>This configuration determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:</p> <ul> <li> <p>The request body and the URL path (without the domain name) from the viewer request.</p> </li> <li> <p>The headers that CloudFront automatically includes in every origin request, including <code>Host</code>, <code>User-Agent</code>, and <code>X-Amz-Cf-Id</code>.</p> </li> <li> <p>All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.</p> </li> </ul> <p>CloudFront sends a request when it can't find an object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use <code>CachePolicy</code>.</p>",
  },
)

export type OriginRequestPolicyConfig = Static<typeof OriginRequestPolicyConfigSchema>

export const OriginRequestPolicySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier for the origin request policy.' }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date and time when the origin request policy was last modified.',
      }),
    ]),
    OriginRequestPolicyConfig: Type.Intersect([
      OriginRequestPolicyConfigSchema,
      Type.Any({ description: 'The origin request policy configuration.' }),
    ]),
  },
  {
    ref: 'OriginRequestPolicy',
    description:
      "<p>An origin request policy.</p> <p>When it's attached to a cache behavior, the origin request policy determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:</p> <ul> <li> <p>The request body and the URL path (without the domain name) from the viewer request.</p> </li> <li> <p>The headers that CloudFront automatically includes in every origin request, including <code>Host</code>, <code>User-Agent</code>, and <code>X-Amz-Cf-Id</code>.</p> </li> <li> <p>All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.</p> </li> </ul> <p>CloudFront sends a request when it can't find an object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use <code>CachePolicy</code>.</p>",
  },
)

export type OriginRequestPolicy = Static<typeof OriginRequestPolicySchema>

export const CreateOriginRequestPolicyResultSchema = Type.Object(
  {
    OriginRequestPolicy: Type.Optional(
      Type.Intersect([
        OriginRequestPolicySchema,
        Type.Any({ description: 'An origin request policy.' }),
      ]),
    ),
  },
  { ref: 'CreateOriginRequestPolicyResult' },
)

export type CreateOriginRequestPolicyResult = Static<typeof CreateOriginRequestPolicyResultSchema>

export const OriginRequestPolicyAlreadyExistsSchema = Type.Any({
  ref: 'OriginRequestPolicyAlreadyExists',
})

export type OriginRequestPolicyAlreadyExists = Static<typeof OriginRequestPolicyAlreadyExistsSchema>

export const TooManyOriginRequestPoliciesSchema = Type.Any({ ref: 'TooManyOriginRequestPolicies' })

export type TooManyOriginRequestPolicies = Static<typeof TooManyOriginRequestPoliciesSchema>

export const TooManyHeadersInOriginRequestPolicySchema = Type.Any({
  ref: 'TooManyHeadersInOriginRequestPolicy',
})

export type TooManyHeadersInOriginRequestPolicy = Static<
  typeof TooManyHeadersInOriginRequestPolicySchema
>

export const TooManyCookiesInOriginRequestPolicySchema = Type.Any({
  ref: 'TooManyCookiesInOriginRequestPolicy',
})

export type TooManyCookiesInOriginRequestPolicy = Static<
  typeof TooManyCookiesInOriginRequestPolicySchema
>

export const TooManyQueryStringsInOriginRequestPolicySchema = Type.Any({
  ref: 'TooManyQueryStringsInOriginRequestPolicy',
})

export type TooManyQueryStringsInOriginRequestPolicy = Static<
  typeof TooManyQueryStringsInOriginRequestPolicySchema
>

export const PublicKeyConfigSchema = Type.Object(
  {
    CallerReference: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "A string included in the request to help make sure that the request can't be replayed.",
      }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A name to help identify the public key.' }),
    ]),
    EncodedKey: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
      }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A comment to describe the public key. The comment cannot be longer than 128 characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'PublicKeyConfig',
    description:
      'Configuration information about a public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
  },
)

export type PublicKeyConfig = Static<typeof PublicKeyConfigSchema>

export const PublicKeySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the public key.' }),
    ]),
    CreatedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time when the public key was uploaded.' }),
    ]),
    PublicKeyConfig: Type.Intersect([
      PublicKeyConfigSchema,
      Type.Any({
        description:
          'Configuration information about a public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
      }),
    ]),
  },
  {
    ref: 'PublicKey',
    description:
      'A public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
  },
)

export type PublicKey = Static<typeof PublicKeySchema>

export const CreatePublicKeyResultSchema = Type.Object(
  {
    PublicKey: Type.Optional(
      Type.Intersect([PublicKeySchema, Type.Any({ description: 'The public key.' })]),
    ),
  },
  { ref: 'CreatePublicKeyResult' },
)

export type CreatePublicKeyResult = Static<typeof CreatePublicKeyResultSchema>

export const PublicKeyAlreadyExistsSchema = Type.Any({ ref: 'PublicKeyAlreadyExists' })

export type PublicKeyAlreadyExists = Static<typeof PublicKeyAlreadyExistsSchema>

export const TooManyPublicKeysSchema = Type.Any({ ref: 'TooManyPublicKeys' })

export type TooManyPublicKeys = Static<typeof TooManyPublicKeysSchema>

export const KinesisStreamConfigSchema = Type.Object(
  {
    RoleARN: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFront can use to send real-time log data to your Kinesis data stream.</p> <p>For more information the IAM role, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-iam-role">Real-time log configuration IAM role</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      }),
    ]),
    StreamARN: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Kinesis data stream where you are sending real-time log data.',
      }),
    ]),
  },
  {
    ref: 'KinesisStreamConfig',
    description:
      'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
  },
)

export type KinesisStreamConfig = Static<typeof KinesisStreamConfigSchema>

export const EndPointSchema = Type.Object(
  {
    StreamType: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The type of data stream where you are sending real-time log data. The only valid value is <code>Kinesis</code>.',
      }),
    ]),
    KinesisStreamConfig: Type.Optional(
      Type.Intersect([
        KinesisStreamConfigSchema,
        Type.Any({
          description:
            'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
        }),
      ]),
    ),
  },
  {
    ref: 'EndPoint',
    description:
      'Contains information about the Amazon Kinesis data stream where you are sending real-time log data in a real-time log configuration.',
  },
)

export type EndPoint = Static<typeof EndPointSchema>

export const EndPointListSchema = Type.Array(EndPointSchema, { ref: 'EndPointList' })

export type EndPointList = Static<typeof EndPointListSchema>

export const FieldListSchema = Type.Array(Type.Intersect([StringSchema, Type.Any()]), {
  ref: 'FieldList',
})

export type FieldList = Static<typeof FieldListSchema>

export const RealtimeLogConfigSchema = Type.Object(
  {
    ARN: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of this real-time log configuration.',
      }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique name of this real-time log configuration.' }),
    ]),
    SamplingRate: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. The sampling rate is an integer between 1 and 100, inclusive.',
      }),
    ]),
    EndPoints: Type.Intersect([
      EndPointListSchema,
      Type.Any({
        description:
          'Contains information about the Amazon Kinesis data stream where you are sending real-time log data for this real-time log configuration.',
      }),
    ]),
    Fields: Type.Intersect([
      FieldListSchema,
      Type.Any({
        description:
          '<p>A list of fields that are included in each real-time log record. In an API response, the fields are provided in the same order in which they are sent to the Amazon Kinesis data stream.</p> <p>For more information about fields, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields">Real-time log configuration fields</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      }),
    ]),
  },
  { ref: 'RealtimeLogConfig', description: 'A real-time log configuration.' },
)

export type RealtimeLogConfig = Static<typeof RealtimeLogConfigSchema>

export const CreateRealtimeLogConfigResultSchema = Type.Object(
  {
    RealtimeLogConfig: Type.Optional(
      Type.Intersect([
        RealtimeLogConfigSchema,
        Type.Any({ description: 'A real-time log configuration.' }),
      ]),
    ),
  },
  { ref: 'CreateRealtimeLogConfigResult' },
)

export type CreateRealtimeLogConfigResult = Static<typeof CreateRealtimeLogConfigResultSchema>

export const RealtimeLogConfigAlreadyExistsSchema = Type.Any({
  ref: 'RealtimeLogConfigAlreadyExists',
})

export type RealtimeLogConfigAlreadyExists = Static<typeof RealtimeLogConfigAlreadyExistsSchema>

export const TooManyRealtimeLogConfigsSchema = Type.Any({ ref: 'TooManyRealtimeLogConfigs' })

export type TooManyRealtimeLogConfigs = Static<typeof TooManyRealtimeLogConfigsSchema>

export const AccessControlAllowOriginsListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'AccessControlAllowOriginsList' },
)

export type AccessControlAllowOriginsList = Static<typeof AccessControlAllowOriginsListSchema>

export const ResponseHeadersPolicyAccessControlAllowOriginsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of origins in the list.' }),
    ]),
    Items: Type.Intersect([
      AccessControlAllowOriginsListSchema,
      Type.Any({
        description:
          'The list of origins (domain names). You can specify <code>*</code> to allow all origins.',
      }),
    ]),
  },
  {
    ref: 'ResponseHeadersPolicyAccessControlAllowOrigins',
    description:
      '<p>A list of origins (domain names) that CloudFront can use as the value for the <code>Access-Control-Allow-Origin</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Origin</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin">Access-Control-Allow-Origin</a> in the MDN Web Docs.</p>',
  },
)

export type ResponseHeadersPolicyAccessControlAllowOrigins = Static<
  typeof ResponseHeadersPolicyAccessControlAllowOriginsSchema
>

export const AccessControlAllowHeadersListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'AccessControlAllowHeadersList' },
)

export type AccessControlAllowHeadersList = Static<typeof AccessControlAllowHeadersListSchema>

export const ResponseHeadersPolicyAccessControlAllowHeadersSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of HTTP header names in the list.' }),
    ]),
    Items: Type.Intersect([
      AccessControlAllowHeadersListSchema,
      Type.Any({
        description:
          'The list of HTTP header names. You can specify <code>*</code> to allow all headers.',
      }),
    ]),
  },
  {
    ref: 'ResponseHeadersPolicyAccessControlAllowHeaders',
    description:
      '<p>A list of HTTP header names that CloudFront includes as values for the <code>Access-Control-Allow-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Headers">Access-Control-Allow-Headers</a> in the MDN Web Docs.</p>',
  },
)

export type ResponseHeadersPolicyAccessControlAllowHeaders = Static<
  typeof ResponseHeadersPolicyAccessControlAllowHeadersSchema
>

export const ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema = Type.Union(
  [
    Type.Literal('GET'),
    Type.Literal('POST'),
    Type.Literal('OPTIONS'),
    Type.Literal('PUT'),
    Type.Literal('DELETE'),
    Type.Literal('PATCH'),
    Type.Literal('HEAD'),
    Type.Literal('ALL'),
  ],
  { ref: 'ResponseHeadersPolicyAccessControlAllowMethodsValues' },
)

export type ResponseHeadersPolicyAccessControlAllowMethodsValues = Static<
  typeof ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema
>

export const AccessControlAllowMethodsListSchema = Type.Array(
  Type.Intersect([ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema, Type.Any()]),
  { ref: 'AccessControlAllowMethodsList' },
)

export type AccessControlAllowMethodsList = Static<typeof AccessControlAllowMethodsListSchema>

export const ResponseHeadersPolicyAccessControlAllowMethodsSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of HTTP methods in the list.' }),
    ]),
    Items: Type.Intersect([
      AccessControlAllowMethodsListSchema,
      Type.Any({
        description:
          '<p>The list of HTTP methods. Valid values are:</p> <ul> <li> <p> <code>GET</code> </p> </li> <li> <p> <code>DELETE</code> </p> </li> <li> <p> <code>HEAD</code> </p> </li> <li> <p> <code>OPTIONS</code> </p> </li> <li> <p> <code>PATCH</code> </p> </li> <li> <p> <code>POST</code> </p> </li> <li> <p> <code>PUT</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p> <code>ALL</code> is a special value that includes all of the listed HTTP methods.</p>',
      }),
    ]),
  },
  {
    ref: 'ResponseHeadersPolicyAccessControlAllowMethods',
    description:
      '<p>A list of HTTP methods that CloudFront includes as values for the <code>Access-Control-Allow-Methods</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Methods</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Methods">Access-Control-Allow-Methods</a> in the MDN Web Docs.</p>',
  },
)

export type ResponseHeadersPolicyAccessControlAllowMethods = Static<
  typeof ResponseHeadersPolicyAccessControlAllowMethodsSchema
>

export const AccessControlExposeHeadersListSchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'AccessControlExposeHeadersList' },
)

export type AccessControlExposeHeadersList = Static<typeof AccessControlExposeHeadersListSchema>

export const ResponseHeadersPolicyAccessControlExposeHeadersSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of HTTP headers in the list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        AccessControlExposeHeadersListSchema,
        Type.Any({
          description:
            'The list of HTTP headers. You can specify <code>*</code> to expose all headers.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResponseHeadersPolicyAccessControlExposeHeaders',
    description:
      '<p>A list of HTTP headers that CloudFront includes as values for the <code>Access-Control-Expose-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Expose-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Expose-Headers">Access-Control-Expose-Headers</a> in the MDN Web Docs.</p>',
  },
)

export type ResponseHeadersPolicyAccessControlExposeHeaders = Static<
  typeof ResponseHeadersPolicyAccessControlExposeHeadersSchema
>

export const ResponseHeadersPolicyCorsConfigSchema = Type.Object(
  {
    AccessControlAllowOrigins: Type.Intersect([
      ResponseHeadersPolicyAccessControlAllowOriginsSchema,
      Type.Any({
        description:
          '<p>A list of origins (domain names) that CloudFront can use as the value for the <code>Access-Control-Allow-Origin</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Origin</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin">Access-Control-Allow-Origin</a> in the MDN Web Docs.</p>',
      }),
    ]),
    AccessControlAllowHeaders: Type.Intersect([
      ResponseHeadersPolicyAccessControlAllowHeadersSchema,
      Type.Any({
        description:
          '<p>A list of HTTP header names that CloudFront includes as values for the <code>Access-Control-Allow-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Headers">Access-Control-Allow-Headers</a> in the MDN Web Docs.</p>',
      }),
    ]),
    AccessControlAllowMethods: Type.Intersect([
      ResponseHeadersPolicyAccessControlAllowMethodsSchema,
      Type.Any({
        description:
          '<p>A list of HTTP methods that CloudFront includes as values for the <code>Access-Control-Allow-Methods</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Methods</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Methods">Access-Control-Allow-Methods</a> in the MDN Web Docs.</p>',
      }),
    ]),
    AccessControlAllowCredentials: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '<p>A Boolean that CloudFront uses as the value for the <code>Access-Control-Allow-Credentials</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Credentials</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Credentials">Access-Control-Allow-Credentials</a> in the MDN Web Docs.</p>',
      }),
    ]),
    AccessControlExposeHeaders: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyAccessControlExposeHeadersSchema,
        Type.Any({
          description:
            '<p>A list of HTTP headers that CloudFront includes as values for the <code>Access-Control-Expose-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Expose-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Expose-Headers">Access-Control-Expose-Headers</a> in the MDN Web Docs.</p>',
        }),
      ]),
    ),
    AccessControlMaxAgeSec: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({
          description:
            '<p>A number that CloudFront uses as the value for the <code>Access-Control-Max-Age</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Max-Age</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Max-Age">Access-Control-Max-Age</a> in the MDN Web Docs.</p>',
        }),
      ]),
    ),
    OriginOverride: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean that determines whether CloudFront overrides HTTP response headers received from the origin with the ones specified in this response headers policy.',
      }),
    ]),
  },
  {
    ref: 'ResponseHeadersPolicyCorsConfig',
    description:
      '<p>A configuration for a set of HTTP response headers that are used for cross-origin resource sharing (CORS). CloudFront adds these headers to HTTP responses that it sends for CORS requests that match a cache behavior associated with this response headers policy.</p> <p>For more information about CORS, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">Cross-Origin Resource Sharing (CORS)</a> in the MDN Web Docs.</p>',
  },
)

export type ResponseHeadersPolicyCorsConfig = Static<typeof ResponseHeadersPolicyCorsConfigSchema>

export const ResponseHeadersPolicyXSSProtectionSchema = Type.Object(
  {
    Override: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean that determines whether CloudFront overrides the <code>X-XSS-Protection</code> HTTP response header received from the origin with the one specified in this response headers policy.',
      }),
    ]),
    Protection: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          '<p>A Boolean that determines the value of the <code>X-XSS-Protection</code> HTTP response header. When this setting is <code>true</code>, the value of the <code>X-XSS-Protection</code> header is <code>1</code>. When this setting is <code>false</code>, the value of the <code>X-XSS-Protection</code> header is <code>0</code>.</p> <p>For more information about these settings, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
      }),
    ]),
    ModeBlock: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            '<p>A Boolean that determines whether CloudFront includes the <code>mode=block</code> directive in the <code>X-XSS-Protection</code> header.</p> <p>For more information about this directive, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
        }),
      ]),
    ),
    ReportUri: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A reporting URI, which CloudFront uses as the value of the <code>report</code> directive in the <code>X-XSS-Protection</code> header.</p> <p>You cannot specify a <code>ReportUri</code> when <code>ModeBlock</code> is <code>true</code>.</p> <p>For more information about using a reporting URL, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ResponseHeadersPolicyXSSProtection',
    description:
      '<p>Determines whether CloudFront includes the <code>X-XSS-Protection</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-XSS-Protection</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
  },
)

export type ResponseHeadersPolicyXSSProtection = Static<
  typeof ResponseHeadersPolicyXSSProtectionSchema
>

export const FrameOptionsListSchema = Type.Union(
  [Type.Literal('DENY'), Type.Literal('SAMEORIGIN')],
  { ref: 'FrameOptionsList' },
)

export type FrameOptionsList = Static<typeof FrameOptionsListSchema>

export const ResponseHeadersPolicyFrameOptionsSchema = Type.Object(
  {
    Override: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean that determines whether CloudFront overrides the <code>X-Frame-Options</code> HTTP response header received from the origin with the one specified in this response headers policy.',
      }),
    ]),
    FrameOption: Type.Intersect([
      FrameOptionsListSchema,
      Type.Any({
        description:
          '<p>The value of the <code>X-Frame-Options</code> HTTP response header. Valid values are <code>DENY</code> and <code>SAMEORIGIN</code>.</p> <p>For more information about these values, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
      }),
    ]),
  },
  {
    ref: 'ResponseHeadersPolicyFrameOptions',
    description:
      '<p>Determines whether CloudFront includes the <code>X-Frame-Options</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-Frame-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
  },
)

export type ResponseHeadersPolicyFrameOptions = Static<
  typeof ResponseHeadersPolicyFrameOptionsSchema
>

export const ReferrerPolicyListSchema = Type.Union(
  [
    Type.Literal('no-referrer'),
    Type.Literal('no-referrer-when-downgrade'),
    Type.Literal('origin'),
    Type.Literal('origin-when-cross-origin'),
    Type.Literal('same-origin'),
    Type.Literal('strict-origin'),
    Type.Literal('strict-origin-when-cross-origin'),
    Type.Literal('unsafe-url'),
  ],
  { ref: 'ReferrerPolicyList' },
)

export type ReferrerPolicyList = Static<typeof ReferrerPolicyListSchema>

export const ResponseHeadersPolicyReferrerPolicySchema = Type.Object(
  {
    Override: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean that determines whether CloudFront overrides the <code>Referrer-Policy</code> HTTP response header received from the origin with the one specified in this response headers policy.',
      }),
    ]),
    ReferrerPolicy: Type.Intersect([
      ReferrerPolicyListSchema,
      Type.Any({
        description:
          '<p>The value of the <code>Referrer-Policy</code> HTTP response header. Valid values are:</p> <ul> <li> <p> <code>no-referrer</code> </p> </li> <li> <p> <code>no-referrer-when-downgrade</code> </p> </li> <li> <p> <code>origin</code> </p> </li> <li> <p> <code>origin-when-cross-origin</code> </p> </li> <li> <p> <code>same-origin</code> </p> </li> <li> <p> <code>strict-origin</code> </p> </li> <li> <p> <code>strict-origin-when-cross-origin</code> </p> </li> <li> <p> <code>unsafe-url</code> </p> </li> </ul> <p>For more information about these values, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
      }),
    ]),
  },
  {
    ref: 'ResponseHeadersPolicyReferrerPolicy',
    description:
      '<p>Determines whether CloudFront includes the <code>Referrer-Policy</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Referrer-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
  },
)

export type ResponseHeadersPolicyReferrerPolicy = Static<
  typeof ResponseHeadersPolicyReferrerPolicySchema
>

export const ResponseHeadersPolicyContentSecurityPolicySchema = Type.Object(
  {
    Override: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean that determines whether CloudFront overrides the <code>Content-Security-Policy</code> HTTP response header received from the origin with the one specified in this response headers policy.',
      }),
    ]),
    ContentSecurityPolicy: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.',
      }),
    ]),
  },
  {
    ref: 'ResponseHeadersPolicyContentSecurityPolicy',
    description:
      '<p>The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.</p> <p>For more information about the <code>Content-Security-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy">Content-Security-Policy</a> in the MDN Web Docs.</p>',
  },
)

export type ResponseHeadersPolicyContentSecurityPolicy = Static<
  typeof ResponseHeadersPolicyContentSecurityPolicySchema
>

export const ResponseHeadersPolicyContentTypeOptionsSchema = Type.Object(
  {
    Override: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean that determines whether CloudFront overrides the <code>X-Content-Type-Options</code> HTTP response header received from the origin with the one specified in this response headers policy.',
      }),
    ]),
  },
  {
    ref: 'ResponseHeadersPolicyContentTypeOptions',
    description:
      '<p>Determines whether CloudFront includes the <code>X-Content-Type-Options</code> HTTP response header with its value set to <code>nosniff</code>.</p> <p>For more information about the <code>X-Content-Type-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options">X-Content-Type-Options</a> in the MDN Web Docs.</p>',
  },
)

export type ResponseHeadersPolicyContentTypeOptions = Static<
  typeof ResponseHeadersPolicyContentTypeOptionsSchema
>

export const ResponseHeadersPolicyStrictTransportSecuritySchema = Type.Object(
  {
    Override: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean that determines whether CloudFront overrides the <code>Strict-Transport-Security</code> HTTP response header received from the origin with the one specified in this response headers policy.',
      }),
    ]),
    IncludeSubdomains: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean that determines whether CloudFront includes the <code>includeSubDomains</code> directive in the <code>Strict-Transport-Security</code> HTTP response header.',
        }),
      ]),
    ),
    Preload: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            'A Boolean that determines whether CloudFront includes the <code>preload</code> directive in the <code>Strict-Transport-Security</code> HTTP response header.',
        }),
      ]),
    ),
    AccessControlMaxAgeSec: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'A number that CloudFront uses as the value for the <code>max-age</code> directive in the <code>Strict-Transport-Security</code> HTTP response header.',
      }),
    ]),
  },
  {
    ref: 'ResponseHeadersPolicyStrictTransportSecurity',
    description:
      '<p>Determines whether CloudFront includes the <code>Strict-Transport-Security</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Strict-Transport-Security</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security">Strict-Transport-Security</a> in the MDN Web Docs.</p>',
  },
)

export type ResponseHeadersPolicyStrictTransportSecurity = Static<
  typeof ResponseHeadersPolicyStrictTransportSecuritySchema
>

export const ResponseHeadersPolicySecurityHeadersConfigSchema = Type.Object(
  {
    XSSProtection: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyXSSProtectionSchema,
        Type.Any({
          description:
            '<p>Determines whether CloudFront includes the <code>X-XSS-Protection</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-XSS-Protection</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
        }),
      ]),
    ),
    FrameOptions: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyFrameOptionsSchema,
        Type.Any({
          description:
            '<p>Determines whether CloudFront includes the <code>X-Frame-Options</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-Frame-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
        }),
      ]),
    ),
    ReferrerPolicy: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyReferrerPolicySchema,
        Type.Any({
          description:
            '<p>Determines whether CloudFront includes the <code>Referrer-Policy</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Referrer-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
        }),
      ]),
    ),
    ContentSecurityPolicy: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyContentSecurityPolicySchema,
        Type.Any({
          description:
            '<p>The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.</p> <p>For more information about the <code>Content-Security-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy">Content-Security-Policy</a> in the MDN Web Docs.</p>',
        }),
      ]),
    ),
    ContentTypeOptions: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyContentTypeOptionsSchema,
        Type.Any({
          description:
            '<p>Determines whether CloudFront includes the <code>X-Content-Type-Options</code> HTTP response header with its value set to <code>nosniff</code>.</p> <p>For more information about the <code>X-Content-Type-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options">X-Content-Type-Options</a> in the MDN Web Docs.</p>',
        }),
      ]),
    ),
    StrictTransportSecurity: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyStrictTransportSecuritySchema,
        Type.Any({
          description:
            '<p>Determines whether CloudFront includes the <code>Strict-Transport-Security</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Strict-Transport-Security</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security">Strict-Transport-Security</a> in the MDN Web Docs.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'ResponseHeadersPolicySecurityHeadersConfig',
    description:
      'A configuration for a set of security-related HTTP response headers. CloudFront adds these headers to HTTP responses that it sends for requests that match a cache behavior associated with this response headers policy.',
  },
)

export type ResponseHeadersPolicySecurityHeadersConfig = Static<
  typeof ResponseHeadersPolicySecurityHeadersConfigSchema
>

export const SamplingRateSchema = Type.Number({ ref: 'SamplingRate', minimum: 0, maximum: 100 })

export type SamplingRate = Static<typeof SamplingRateSchema>

export const ResponseHeadersPolicyServerTimingHeadersConfigSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "A Boolean that determines whether CloudFront adds the <code>Server-Timing</code> header to HTTP responses that it sends in response to requests that match a cache behavior that's associated with this response headers policy.",
      }),
    ]),
    SamplingRate: Type.Optional(
      Type.Intersect([
        SamplingRateSchema,
        Type.Any({
          description:
            'A number 0–100 (inclusive) that specifies the percentage of responses that you want CloudFront to add the <code>Server-Timing</code> header to. When you set the sampling rate to 100, CloudFront adds the <code>Server-Timing</code> header to the HTTP response for every request that matches the cache behavior that this response headers policy is attached to. When you set it to 50, CloudFront adds the header to 50% of the responses for requests that match the cache behavior. You can set the sampling rate to any number 0–100 with up to four decimal places.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResponseHeadersPolicyServerTimingHeadersConfig',
    description:
      '<p>A configuration for enabling the <code>Server-Timing</code> header in HTTP responses sent from CloudFront. CloudFront adds this header to HTTP responses that it sends in response to requests that match a cache behavior that\'s associated with this response headers policy.</p> <p>You can use the <code>Server-Timing</code> header to view metrics that can help you gain insights about the behavior and performance of CloudFront. For example, you can see which cache layer served a cache hit, or the first byte latency from the origin when there was a cache miss. You can use the metrics in the <code>Server-Timing</code> header to troubleshoot issues or test the efficiency of your CloudFront configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-response-headers-policies.html#server-timing-header">Server-Timing header</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export type ResponseHeadersPolicyServerTimingHeadersConfig = Static<
  typeof ResponseHeadersPolicyServerTimingHeadersConfigSchema
>

export const ResponseHeadersPolicyCustomHeaderSchema = Type.Object(
  {
    Header: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The HTTP response header name.' }),
    ]),
    Value: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The value for the HTTP response header.' }),
    ]),
    Override: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A Boolean that determines whether CloudFront overrides a response header with the same name received from the origin with the header specified here.',
      }),
    ]),
  },
  {
    ref: 'ResponseHeadersPolicyCustomHeader',
    description:
      "An HTTP response header name and its value. CloudFront includes this header in HTTP responses that it sends for requests that match a cache behavior that's associated with this response headers policy.",
  },
)

export type ResponseHeadersPolicyCustomHeader = Static<
  typeof ResponseHeadersPolicyCustomHeaderSchema
>

export const ResponseHeadersPolicyCustomHeaderListSchema = Type.Array(
  Type.Intersect([ResponseHeadersPolicyCustomHeaderSchema, Type.Any()]),
  { ref: 'ResponseHeadersPolicyCustomHeaderList' },
)

export type ResponseHeadersPolicyCustomHeaderList = Static<
  typeof ResponseHeadersPolicyCustomHeaderListSchema
>

export const ResponseHeadersPolicyCustomHeadersConfigSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of HTTP response headers in the list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyCustomHeaderListSchema,
        Type.Any({ description: 'The list of HTTP response headers and their values.' }),
      ]),
    ),
  },
  {
    ref: 'ResponseHeadersPolicyCustomHeadersConfig',
    description:
      "A list of HTTP response header names and their values. CloudFront includes these headers in HTTP responses that it sends for requests that match a cache behavior that's associated with this response headers policy.",
  },
)

export type ResponseHeadersPolicyCustomHeadersConfig = Static<
  typeof ResponseHeadersPolicyCustomHeadersConfigSchema
>

export const ResponseHeadersPolicyRemoveHeaderSchema = Type.Object(
  { Header: Type.Intersect([StringSchema, Type.Any({ description: 'The HTTP header name.' })]) },
  {
    ref: 'ResponseHeadersPolicyRemoveHeader',
    description:
      'The name of an HTTP header that CloudFront removes from HTTP responses to requests that match the cache behavior that this response headers policy is attached to.',
  },
)

export type ResponseHeadersPolicyRemoveHeader = Static<
  typeof ResponseHeadersPolicyRemoveHeaderSchema
>

export const ResponseHeadersPolicyRemoveHeaderListSchema = Type.Array(
  Type.Intersect([ResponseHeadersPolicyRemoveHeaderSchema, Type.Any()]),
  { ref: 'ResponseHeadersPolicyRemoveHeaderList' },
)

export type ResponseHeadersPolicyRemoveHeaderList = Static<
  typeof ResponseHeadersPolicyRemoveHeaderListSchema
>

export const ResponseHeadersPolicyRemoveHeadersConfigSchema = Type.Object(
  {
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of HTTP header names in the list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyRemoveHeaderListSchema,
        Type.Any({ description: 'The list of HTTP header names.' }),
      ]),
    ),
  },
  {
    ref: 'ResponseHeadersPolicyRemoveHeadersConfig',
    description:
      'A list of HTTP header names that CloudFront removes from HTTP responses to requests that match the cache behavior that this response headers policy is attached to.',
  },
)

export type ResponseHeadersPolicyRemoveHeadersConfig = Static<
  typeof ResponseHeadersPolicyRemoveHeadersConfigSchema
>

export const ResponseHeadersPolicyConfigSchema = Type.Object(
  {
    Comment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            '<p>A comment to describe the response headers policy.</p> <p>The comment cannot be longer than 128 characters.</p>',
        }),
      ]),
    ),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>A name to identify the response headers policy.</p> <p>The name must be unique for response headers policies in this Amazon Web Services account.</p>',
      }),
    ]),
    CorsConfig: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyCorsConfigSchema,
        Type.Any({
          description:
            'A configuration for a set of HTTP response headers that are used for cross-origin resource sharing (CORS).',
        }),
      ]),
    ),
    SecurityHeadersConfig: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicySecurityHeadersConfigSchema,
        Type.Any({
          description: 'A configuration for a set of security-related HTTP response headers.',
        }),
      ]),
    ),
    ServerTimingHeadersConfig: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyServerTimingHeadersConfigSchema,
        Type.Any({
          description:
            'A configuration for enabling the <code>Server-Timing</code> header in HTTP responses sent from CloudFront.',
        }),
      ]),
    ),
    CustomHeadersConfig: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyCustomHeadersConfigSchema,
        Type.Any({ description: 'A configuration for a set of custom HTTP response headers.' }),
      ]),
    ),
    RemoveHeadersConfig: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyRemoveHeadersConfigSchema,
        Type.Any({
          description:
            'A configuration for a set of HTTP headers to remove from the HTTP response.',
        }),
      ]),
    ),
  },
  {
    ref: 'ResponseHeadersPolicyConfig',
    description:
      '<p>A response headers policy configuration.</p> <p>A response headers policy configuration contains metadata about the response headers policy, and configurations for sets of HTTP response headers.</p>',
  },
)

export type ResponseHeadersPolicyConfig = Static<typeof ResponseHeadersPolicyConfigSchema>

export const ResponseHeadersPolicySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier for the response headers policy.' }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The date and time when the response headers policy was last modified.',
      }),
    ]),
    ResponseHeadersPolicyConfig: Type.Intersect([
      ResponseHeadersPolicyConfigSchema,
      Type.Any({ description: 'A response headers policy configuration.' }),
    ]),
  },
  {
    ref: 'ResponseHeadersPolicy',
    description:
      '<p>A response headers policy.</p> <p>A response headers policy contains information about a set of HTTP response headers.</p> <p>After you create a response headers policy, you can use its ID to attach it to one or more cache behaviors in a CloudFront distribution. When it\'s attached to a cache behavior, the response headers policy affects the HTTP headers that CloudFront includes in HTTP responses to requests that match the cache behavior. CloudFront adds or removes response headers according to the configuration of the response headers policy.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/modifying-response-headers.html">Adding or removing HTTP headers in CloudFront responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export type ResponseHeadersPolicy = Static<typeof ResponseHeadersPolicySchema>

export const CreateResponseHeadersPolicyResultSchema = Type.Object(
  {
    ResponseHeadersPolicy: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicySchema,
        Type.Any({ description: 'Contains a response headers policy.' }),
      ]),
    ),
  },
  { ref: 'CreateResponseHeadersPolicyResult' },
)

export type CreateResponseHeadersPolicyResult = Static<
  typeof CreateResponseHeadersPolicyResultSchema
>

export const ResponseHeadersPolicyAlreadyExistsSchema = Type.Any({
  ref: 'ResponseHeadersPolicyAlreadyExists',
})

export type ResponseHeadersPolicyAlreadyExists = Static<
  typeof ResponseHeadersPolicyAlreadyExistsSchema
>

export const TooManyResponseHeadersPoliciesSchema = Type.Any({
  ref: 'TooManyResponseHeadersPolicies',
})

export type TooManyResponseHeadersPolicies = Static<typeof TooManyResponseHeadersPoliciesSchema>

export const TooManyCustomHeadersInResponseHeadersPolicySchema = Type.Any({
  ref: 'TooManyCustomHeadersInResponseHeadersPolicy',
})

export type TooManyCustomHeadersInResponseHeadersPolicy = Static<
  typeof TooManyCustomHeadersInResponseHeadersPolicySchema
>

export const TooLongCSPInResponseHeadersPolicySchema = Type.Any({
  ref: 'TooLongCSPInResponseHeadersPolicy',
})

export type TooLongCSPInResponseHeadersPolicy = Static<
  typeof TooLongCSPInResponseHeadersPolicySchema
>

export const TooManyRemoveHeadersInResponseHeadersPolicySchema = Type.Any({
  ref: 'TooManyRemoveHeadersInResponseHeadersPolicy',
})

export type TooManyRemoveHeadersInResponseHeadersPolicy = Static<
  typeof TooManyRemoveHeadersInResponseHeadersPolicySchema
>

export const S3OriginSchema = Type.Object(
  {
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The DNS name of the Amazon S3 origin.' }),
    ]),
    OriginAccessIdentity: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          '<p>The CloudFront origin access identity to associate with the distribution. Use an origin access identity to configure the distribution so that end users can only access objects in an Amazon S3 bucket through CloudFront.</p> <p>If you want end users to be able to access objects using either the CloudFront URL or the Amazon S3 URL, specify an empty <code>OriginAccessIdentity</code> element.</p> <p>To delete the origin access identity from an existing distribution, update the distribution configuration and include an empty <code>OriginAccessIdentity</code> element.</p> <p>To replace the origin access identity, update the distribution configuration and specify the new origin access identity.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html">Using an Origin Access Identity to Restrict Access to Your Amazon S3 Content</a> in the <i> Amazon CloudFront Developer Guide</i>.</p>',
      }),
    ]),
  },
  {
    ref: 'S3Origin',
    description:
      'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
  },
)

export type S3Origin = Static<typeof S3OriginSchema>

export const StreamingLoggingConfigSchema = Type.Object(
  {
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          "Specifies whether you want CloudFront to save access logs to an Amazon S3 bucket. If you don't want to enable logging when you create a streaming distribution or if you want to disable logging for an existing streaming distribution, specify <code>false</code> for <code>Enabled</code>, and specify <code>empty Bucket</code> and <code>Prefix</code> elements. If you specify <code>false</code> for <code>Enabled</code> but you specify values for <code>Bucket</code> and <code>Prefix</code>, the values are automatically deleted.",
      }),
    ]),
    Bucket: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon S3 bucket to store the access logs in, for example, <code>myawslogbucket.s3.amazonaws.com</code>.',
      }),
    ]),
    Prefix: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "An optional string that you want CloudFront to prefix to the access log filenames for this streaming distribution, for example, <code>myprefix/</code>. If you want to enable logging, but you don't want to specify a prefix, you still must include an empty <code>Prefix</code> element in the <code>Logging</code> element.",
      }),
    ]),
  },
  {
    ref: 'StreamingLoggingConfig',
    description:
      'A complex type that controls whether access logs are written for this streaming distribution.',
  },
)

export type StreamingLoggingConfig = Static<typeof StreamingLoggingConfigSchema>

export const StreamingDistributionConfigSchema = Type.Object(
  {
    CallerReference: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "<p>A unique value (for example, a date-time stamp) that ensures that the request can't be replayed.</p> <p>If the value of <code>CallerReference</code> is new (regardless of the content of the <code>StreamingDistributionConfig</code> object), CloudFront creates a new distribution.</p> <p>If <code>CallerReference</code> is a value that you already sent in a previous request to create a distribution, CloudFront returns a <code>DistributionAlreadyExists</code> error.</p>",
      }),
    ]),
    S3Origin: Type.Intersect([
      S3OriginSchema,
      Type.Any({
        description:
          'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
      }),
    ]),
    Aliases: Type.Optional(
      Type.Intersect([
        AliasesSchema,
        Type.Any({
          description:
            'A complex type that contains information about CNAMEs (alternate domain names), if any, for this streaming distribution.',
        }),
      ]),
    ),
    Comment: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'Any comments you want to include about the streaming distribution.',
      }),
    ]),
    Logging: Type.Optional(
      Type.Intersect([
        StreamingLoggingConfigSchema,
        Type.Any({
          description:
            'A complex type that controls whether access logs are written for the streaming distribution.',
        }),
      ]),
    ),
    TrustedSigners: Type.Intersect([
      TrustedSignersSchema,
      Type.Any({
        description:
          'A complex type that specifies any Amazon Web Services accounts that you want to permit to create signed URLs for private content. If you want the distribution to use signed URLs, include this element; if you want the distribution to use public URLs, remove this element. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.',
      }),
    ]),
    PriceClass: Type.Optional(
      Type.Intersect([
        PriceClassSchema,
        Type.Any({
          description:
            'A complex type that contains information about price class for this streaming distribution.',
        }),
      ]),
    ),
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Whether the streaming distribution is enabled to accept user requests for content.',
      }),
    ]),
  },
  {
    ref: 'StreamingDistributionConfig',
    description: "The RTMP distribution's configuration information.",
  },
)

export type StreamingDistributionConfig = Static<typeof StreamingDistributionConfigSchema>

export const StreamingDistributionSchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier for the RTMP distribution. For example: <code>EGTXBD79EXAMPLE</code>.',
      }),
    ]),
    ARN: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ARN (Amazon Resource Name) for the distribution. For example: <code>arn:aws:cloudfront::123456789012:distribution/EDFDVBD632BHDS5</code>, where <code>123456789012</code> is your Amazon Web Services account ID.',
      }),
    ]),
    Status: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The current status of the RTMP distribution. When the status is <code>Deployed</code>, the distribution's information is propagated to all CloudFront edge locations.",
      }),
    ]),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the distribution was last modified.' }),
      ]),
    ),
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The domain name that corresponds to the streaming distribution, for example, <code>s5c39gqb8ow64r.cloudfront.net</code>.',
      }),
    ]),
    ActiveTrustedSigners: Type.Intersect([
      ActiveTrustedSignersSchema,
      Type.Any({
        description:
          '<p>A complex type that lists the Amazon Web Services accounts, if any, that you included in the <code>TrustedSigners</code> complex type for this distribution. These are the accounts that you want to allow to create signed URLs for private content.</p> <p>The <code>Signer</code> complex type lists the Amazon Web Services account number of the trusted signer or <code>self</code> if the signer is the Amazon Web Services account that created the distribution. The <code>Signer</code> element also includes the IDs of any active CloudFront key pairs that are associated with the trusted signer\'s Amazon Web Services account. If no <code>KeyPairId</code> element appears for a <code>Signer</code>, that signer can\'t create signed URLs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      }),
    ]),
    StreamingDistributionConfig: Type.Intersect([
      StreamingDistributionConfigSchema,
      Type.Any({ description: 'The current configuration information for the RTMP distribution.' }),
    ]),
  },
  {
    ref: 'StreamingDistribution',
    description:
      'A streaming distribution tells CloudFront where you want RTMP content to be delivered from, and the details about how to track and manage content delivery.',
  },
)

export type StreamingDistribution = Static<typeof StreamingDistributionSchema>

export const CreateStreamingDistributionResultSchema = Type.Object(
  {
    StreamingDistribution: Type.Optional(
      Type.Intersect([
        StreamingDistributionSchema,
        Type.Any({ description: "The streaming distribution's information." }),
      ]),
    ),
  },
  {
    ref: 'CreateStreamingDistributionResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type CreateStreamingDistributionResult = Static<
  typeof CreateStreamingDistributionResultSchema
>

export const StreamingDistributionAlreadyExistsSchema = Type.Any({
  ref: 'StreamingDistributionAlreadyExists',
})

export type StreamingDistributionAlreadyExists = Static<
  typeof StreamingDistributionAlreadyExistsSchema
>

export const TooManyStreamingDistributionCNAMEsSchema = Type.Any({
  ref: 'TooManyStreamingDistributionCNAMEs',
})

export type TooManyStreamingDistributionCNAMEs = Static<
  typeof TooManyStreamingDistributionCNAMEsSchema
>

export const TooManyStreamingDistributionsSchema = Type.Any({
  ref: 'TooManyStreamingDistributions',
})

export type TooManyStreamingDistributions = Static<typeof TooManyStreamingDistributionsSchema>

export const CreateStreamingDistributionWithTagsResultSchema = Type.Object(
  {
    StreamingDistribution: Type.Optional(
      Type.Intersect([
        StreamingDistributionSchema,
        Type.Any({ description: "The streaming distribution's information." }),
      ]),
    ),
  },
  {
    ref: 'CreateStreamingDistributionWithTagsResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type CreateStreamingDistributionWithTagsResult = Static<
  typeof CreateStreamingDistributionWithTagsResultSchema
>

export const IllegalDeleteSchema = Type.Any({ ref: 'IllegalDelete' })

export type IllegalDelete = Static<typeof IllegalDeleteSchema>

export const CachePolicyInUseSchema = Type.Any({ ref: 'CachePolicyInUse' })

export type CachePolicyInUse = Static<typeof CachePolicyInUseSchema>

export const NoSuchCloudFrontOriginAccessIdentitySchema = Type.Any({
  ref: 'NoSuchCloudFrontOriginAccessIdentity',
})

export type NoSuchCloudFrontOriginAccessIdentity = Static<
  typeof NoSuchCloudFrontOriginAccessIdentitySchema
>

export const CloudFrontOriginAccessIdentityInUseSchema = Type.Any({
  ref: 'CloudFrontOriginAccessIdentityInUse',
})

export type CloudFrontOriginAccessIdentityInUse = Static<
  typeof CloudFrontOriginAccessIdentityInUseSchema
>

export const DistributionNotDisabledSchema = Type.Any({ ref: 'DistributionNotDisabled' })

export type DistributionNotDisabled = Static<typeof DistributionNotDisabledSchema>

export const FieldLevelEncryptionConfigInUseSchema = Type.Any({
  ref: 'FieldLevelEncryptionConfigInUse',
})

export type FieldLevelEncryptionConfigInUse = Static<typeof FieldLevelEncryptionConfigInUseSchema>

export const FieldLevelEncryptionProfileInUseSchema = Type.Any({
  ref: 'FieldLevelEncryptionProfileInUse',
})

export type FieldLevelEncryptionProfileInUse = Static<typeof FieldLevelEncryptionProfileInUseSchema>

export const NoSuchFunctionExistsSchema = Type.Any({ ref: 'NoSuchFunctionExists' })

export type NoSuchFunctionExists = Static<typeof NoSuchFunctionExistsSchema>

export const FunctionInUseSchema = Type.Any({ ref: 'FunctionInUse' })

export type FunctionInUse = Static<typeof FunctionInUseSchema>

export const NoSuchResourceSchema = Type.Any({ ref: 'NoSuchResource' })

export type NoSuchResource = Static<typeof NoSuchResourceSchema>

export const ResourceInUseSchema = Type.Any({ ref: 'ResourceInUse' })

export type ResourceInUse = Static<typeof ResourceInUseSchema>

export const DeleteMonitoringSubscriptionResultSchema = Type.Object(
  {},
  { ref: 'DeleteMonitoringSubscriptionResult' },
)

export type DeleteMonitoringSubscriptionResult = Static<
  typeof DeleteMonitoringSubscriptionResultSchema
>

export const NoSuchMonitoringSubscriptionSchema = Type.Any({ ref: 'NoSuchMonitoringSubscription' })

export type NoSuchMonitoringSubscription = Static<typeof NoSuchMonitoringSubscriptionSchema>

export const NoSuchOriginAccessControlSchema = Type.Any({ ref: 'NoSuchOriginAccessControl' })

export type NoSuchOriginAccessControl = Static<typeof NoSuchOriginAccessControlSchema>

export const OriginAccessControlInUseSchema = Type.Any({ ref: 'OriginAccessControlInUse' })

export type OriginAccessControlInUse = Static<typeof OriginAccessControlInUseSchema>

export const OriginRequestPolicyInUseSchema = Type.Any({ ref: 'OriginRequestPolicyInUse' })

export type OriginRequestPolicyInUse = Static<typeof OriginRequestPolicyInUseSchema>

export const PublicKeyInUseSchema = Type.Any({ ref: 'PublicKeyInUse' })

export type PublicKeyInUse = Static<typeof PublicKeyInUseSchema>

export const RealtimeLogConfigInUseSchema = Type.Any({ ref: 'RealtimeLogConfigInUse' })

export type RealtimeLogConfigInUse = Static<typeof RealtimeLogConfigInUseSchema>

export const ResponseHeadersPolicyInUseSchema = Type.Any({ ref: 'ResponseHeadersPolicyInUse' })

export type ResponseHeadersPolicyInUse = Static<typeof ResponseHeadersPolicyInUseSchema>

export const StreamingDistributionNotDisabledSchema = Type.Any({
  ref: 'StreamingDistributionNotDisabled',
})

export type StreamingDistributionNotDisabled = Static<typeof StreamingDistributionNotDisabledSchema>

export const NoSuchStreamingDistributionSchema = Type.Any({ ref: 'NoSuchStreamingDistribution' })

export type NoSuchStreamingDistribution = Static<typeof NoSuchStreamingDistributionSchema>

export const DescribeFunctionResultSchema = Type.Object(
  {
    FunctionSummary: Type.Optional(
      Type.Intersect([
        FunctionSummarySchema,
        Type.Any({
          description:
            'Contains configuration information and metadata about a CloudFront function.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeFunctionResult' },
)

export type DescribeFunctionResult = Static<typeof DescribeFunctionResultSchema>

export const GetCachePolicyResultSchema = Type.Object(
  {
    CachePolicy: Type.Optional(
      Type.Intersect([CachePolicySchema, Type.Any({ description: 'The cache policy.' })]),
    ),
  },
  { ref: 'GetCachePolicyResult' },
)

export type GetCachePolicyResult = Static<typeof GetCachePolicyResultSchema>

export const GetCachePolicyConfigResultSchema = Type.Object(
  {
    CachePolicyConfig: Type.Optional(
      Type.Intersect([
        CachePolicyConfigSchema,
        Type.Any({ description: 'The cache policy configuration.' }),
      ]),
    ),
  },
  { ref: 'GetCachePolicyConfigResult' },
)

export type GetCachePolicyConfigResult = Static<typeof GetCachePolicyConfigResultSchema>

export const GetCloudFrontOriginAccessIdentityResultSchema = Type.Object(
  {
    CloudFrontOriginAccessIdentity: Type.Optional(
      Type.Intersect([
        CloudFrontOriginAccessIdentitySchema,
        Type.Any({ description: "The origin access identity's information." }),
      ]),
    ),
  },
  {
    ref: 'GetCloudFrontOriginAccessIdentityResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type GetCloudFrontOriginAccessIdentityResult = Static<
  typeof GetCloudFrontOriginAccessIdentityResultSchema
>

export const GetCloudFrontOriginAccessIdentityConfigResultSchema = Type.Object(
  {
    CloudFrontOriginAccessIdentityConfig: Type.Optional(
      Type.Intersect([
        CloudFrontOriginAccessIdentityConfigSchema,
        Type.Any({ description: "The origin access identity's configuration information." }),
      ]),
    ),
  },
  {
    ref: 'GetCloudFrontOriginAccessIdentityConfigResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type GetCloudFrontOriginAccessIdentityConfigResult = Static<
  typeof GetCloudFrontOriginAccessIdentityConfigResultSchema
>

export const GetContinuousDeploymentPolicyResultSchema = Type.Object(
  {
    ContinuousDeploymentPolicy: Type.Optional(
      Type.Intersect([
        ContinuousDeploymentPolicySchema,
        Type.Any({ description: 'A continuous deployment policy.' }),
      ]),
    ),
  },
  { ref: 'GetContinuousDeploymentPolicyResult' },
)

export type GetContinuousDeploymentPolicyResult = Static<
  typeof GetContinuousDeploymentPolicyResultSchema
>

export const GetContinuousDeploymentPolicyConfigResultSchema = Type.Object(
  { ContinuousDeploymentPolicyConfig: Type.Optional(ContinuousDeploymentPolicyConfigSchema) },
  { ref: 'GetContinuousDeploymentPolicyConfigResult' },
)

export type GetContinuousDeploymentPolicyConfigResult = Static<
  typeof GetContinuousDeploymentPolicyConfigResultSchema
>

export const GetDistributionResultSchema = Type.Object(
  {
    Distribution: Type.Optional(
      Type.Intersect([
        DistributionSchema,
        Type.Any({ description: "The distribution's information." }),
      ]),
    ),
  },
  {
    ref: 'GetDistributionResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type GetDistributionResult = Static<typeof GetDistributionResultSchema>

export const GetDistributionConfigResultSchema = Type.Object(
  {
    DistributionConfig: Type.Optional(
      Type.Intersect([
        DistributionConfigSchema,
        Type.Any({ description: "The distribution's configuration information." }),
      ]),
    ),
  },
  {
    ref: 'GetDistributionConfigResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type GetDistributionConfigResult = Static<typeof GetDistributionConfigResultSchema>

export const GetFieldLevelEncryptionResultSchema = Type.Object(
  {
    FieldLevelEncryption: Type.Optional(
      Type.Intersect([
        FieldLevelEncryptionSchema,
        Type.Any({ description: 'Return the field-level encryption configuration information.' }),
      ]),
    ),
  },
  { ref: 'GetFieldLevelEncryptionResult' },
)

export type GetFieldLevelEncryptionResult = Static<typeof GetFieldLevelEncryptionResultSchema>

export const GetFieldLevelEncryptionConfigResultSchema = Type.Object(
  {
    FieldLevelEncryptionConfig: Type.Optional(
      Type.Intersect([
        FieldLevelEncryptionConfigSchema,
        Type.Any({ description: 'Return the field-level encryption configuration information.' }),
      ]),
    ),
  },
  { ref: 'GetFieldLevelEncryptionConfigResult' },
)

export type GetFieldLevelEncryptionConfigResult = Static<
  typeof GetFieldLevelEncryptionConfigResultSchema
>

export const GetFieldLevelEncryptionProfileResultSchema = Type.Object(
  {
    FieldLevelEncryptionProfile: Type.Optional(
      Type.Intersect([
        FieldLevelEncryptionProfileSchema,
        Type.Any({ description: 'Return the field-level encryption profile information.' }),
      ]),
    ),
  },
  { ref: 'GetFieldLevelEncryptionProfileResult' },
)

export type GetFieldLevelEncryptionProfileResult = Static<
  typeof GetFieldLevelEncryptionProfileResultSchema
>

export const GetFieldLevelEncryptionProfileConfigResultSchema = Type.Object(
  {
    FieldLevelEncryptionProfileConfig: Type.Optional(
      Type.Intersect([
        FieldLevelEncryptionProfileConfigSchema,
        Type.Any({
          description: 'Return the field-level encryption profile configuration information.',
        }),
      ]),
    ),
  },
  { ref: 'GetFieldLevelEncryptionProfileConfigResult' },
)

export type GetFieldLevelEncryptionProfileConfigResult = Static<
  typeof GetFieldLevelEncryptionProfileConfigResultSchema
>

export const FunctionBlobSchema = Type.String({
  ref: 'FunctionBlob',
  minLength: 1,
  maxLength: 40960,
})

export type FunctionBlob = Static<typeof FunctionBlobSchema>

export const GetFunctionResultSchema = Type.Object(
  {
    FunctionCode: Type.Optional(
      Type.Intersect([
        FunctionBlobSchema,
        Type.Any({ description: 'The function code of a CloudFront function.' }),
      ]),
    ),
  },
  { ref: 'GetFunctionResult' },
)

export type GetFunctionResult = Static<typeof GetFunctionResultSchema>

export const GetInvalidationResultSchema = Type.Object(
  {
    Invalidation: Type.Optional(
      Type.Intersect([
        InvalidationSchema,
        Type.Any({
          description:
            'The invalidation\'s information. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/InvalidationDatatype.html">Invalidation Complex Type</a>.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetInvalidationResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type GetInvalidationResult = Static<typeof GetInvalidationResultSchema>

export const NoSuchInvalidationSchema = Type.Any({ ref: 'NoSuchInvalidation' })

export type NoSuchInvalidation = Static<typeof NoSuchInvalidationSchema>

export const GetKeyGroupResultSchema = Type.Object(
  {
    KeyGroup: Type.Optional(
      Type.Intersect([KeyGroupSchema, Type.Any({ description: 'The key group.' })]),
    ),
  },
  { ref: 'GetKeyGroupResult' },
)

export type GetKeyGroupResult = Static<typeof GetKeyGroupResultSchema>

export const GetKeyGroupConfigResultSchema = Type.Object(
  {
    KeyGroupConfig: Type.Optional(
      Type.Intersect([
        KeyGroupConfigSchema,
        Type.Any({ description: 'The key group configuration.' }),
      ]),
    ),
  },
  { ref: 'GetKeyGroupConfigResult' },
)

export type GetKeyGroupConfigResult = Static<typeof GetKeyGroupConfigResultSchema>

export const GetMonitoringSubscriptionResultSchema = Type.Object(
  {
    MonitoringSubscription: Type.Optional(
      Type.Intersect([
        MonitoringSubscriptionSchema,
        Type.Any({
          description:
            'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
        }),
      ]),
    ),
  },
  { ref: 'GetMonitoringSubscriptionResult' },
)

export type GetMonitoringSubscriptionResult = Static<typeof GetMonitoringSubscriptionResultSchema>

export const GetOriginAccessControlResultSchema = Type.Object(
  {
    OriginAccessControl: Type.Optional(
      Type.Intersect([
        OriginAccessControlSchema,
        Type.Any({
          description: 'Contains an origin access control, including its unique identifier.',
        }),
      ]),
    ),
  },
  { ref: 'GetOriginAccessControlResult' },
)

export type GetOriginAccessControlResult = Static<typeof GetOriginAccessControlResultSchema>

export const GetOriginAccessControlConfigResultSchema = Type.Object(
  {
    OriginAccessControlConfig: Type.Optional(
      Type.Intersect([
        OriginAccessControlConfigSchema,
        Type.Any({ description: 'Contains an origin access control configuration.' }),
      ]),
    ),
  },
  { ref: 'GetOriginAccessControlConfigResult' },
)

export type GetOriginAccessControlConfigResult = Static<
  typeof GetOriginAccessControlConfigResultSchema
>

export const GetOriginRequestPolicyResultSchema = Type.Object(
  {
    OriginRequestPolicy: Type.Optional(
      Type.Intersect([
        OriginRequestPolicySchema,
        Type.Any({ description: 'The origin request policy.' }),
      ]),
    ),
  },
  { ref: 'GetOriginRequestPolicyResult' },
)

export type GetOriginRequestPolicyResult = Static<typeof GetOriginRequestPolicyResultSchema>

export const GetOriginRequestPolicyConfigResultSchema = Type.Object(
  {
    OriginRequestPolicyConfig: Type.Optional(
      Type.Intersect([
        OriginRequestPolicyConfigSchema,
        Type.Any({ description: 'The origin request policy configuration.' }),
      ]),
    ),
  },
  { ref: 'GetOriginRequestPolicyConfigResult' },
)

export type GetOriginRequestPolicyConfigResult = Static<
  typeof GetOriginRequestPolicyConfigResultSchema
>

export const GetPublicKeyResultSchema = Type.Object(
  {
    PublicKey: Type.Optional(
      Type.Intersect([PublicKeySchema, Type.Any({ description: 'The public key.' })]),
    ),
  },
  { ref: 'GetPublicKeyResult' },
)

export type GetPublicKeyResult = Static<typeof GetPublicKeyResultSchema>

export const GetPublicKeyConfigResultSchema = Type.Object(
  {
    PublicKeyConfig: Type.Optional(
      Type.Intersect([
        PublicKeyConfigSchema,
        Type.Any({ description: 'A public key configuration.' }),
      ]),
    ),
  },
  { ref: 'GetPublicKeyConfigResult' },
)

export type GetPublicKeyConfigResult = Static<typeof GetPublicKeyConfigResultSchema>

export const GetRealtimeLogConfigResultSchema = Type.Object(
  {
    RealtimeLogConfig: Type.Optional(
      Type.Intersect([
        RealtimeLogConfigSchema,
        Type.Any({ description: 'A real-time log configuration.' }),
      ]),
    ),
  },
  { ref: 'GetRealtimeLogConfigResult' },
)

export type GetRealtimeLogConfigResult = Static<typeof GetRealtimeLogConfigResultSchema>

export const GetResponseHeadersPolicyResultSchema = Type.Object(
  {
    ResponseHeadersPolicy: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicySchema,
        Type.Any({ description: 'Contains a response headers policy.' }),
      ]),
    ),
  },
  { ref: 'GetResponseHeadersPolicyResult' },
)

export type GetResponseHeadersPolicyResult = Static<typeof GetResponseHeadersPolicyResultSchema>

export const GetResponseHeadersPolicyConfigResultSchema = Type.Object(
  {
    ResponseHeadersPolicyConfig: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyConfigSchema,
        Type.Any({ description: 'Contains a response headers policy.' }),
      ]),
    ),
  },
  { ref: 'GetResponseHeadersPolicyConfigResult' },
)

export type GetResponseHeadersPolicyConfigResult = Static<
  typeof GetResponseHeadersPolicyConfigResultSchema
>

export const GetStreamingDistributionResultSchema = Type.Object(
  {
    StreamingDistribution: Type.Optional(
      Type.Intersect([
        StreamingDistributionSchema,
        Type.Any({ description: "The streaming distribution's information." }),
      ]),
    ),
  },
  {
    ref: 'GetStreamingDistributionResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type GetStreamingDistributionResult = Static<typeof GetStreamingDistributionResultSchema>

export const GetStreamingDistributionConfigResultSchema = Type.Object(
  {
    StreamingDistributionConfig: Type.Optional(
      Type.Intersect([
        StreamingDistributionConfigSchema,
        Type.Any({ description: "The streaming distribution's configuration information." }),
      ]),
    ),
  },
  {
    ref: 'GetStreamingDistributionConfigResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type GetStreamingDistributionConfigResult = Static<
  typeof GetStreamingDistributionConfigResultSchema
>

export const CachePolicyTypeSchema = Type.Union([Type.Literal('managed'), Type.Literal('custom')], {
  ref: 'CachePolicyType',
})

export type CachePolicyType = Static<typeof CachePolicyTypeSchema>

export const CachePolicySummarySchema = Type.Object(
  {
    Type: Type.Intersect([
      CachePolicyTypeSchema,
      Type.Any({
        description:
          'The type of cache policy, either <code>managed</code> (created by Amazon Web Services) or <code>custom</code> (created in this Amazon Web Services account).',
      }),
    ]),
    CachePolicy: Type.Intersect([
      CachePolicySchema,
      Type.Any({ description: 'The cache policy.' }),
    ]),
  },
  { ref: 'CachePolicySummary', description: 'Contains a cache policy.' },
)

export type CachePolicySummary = Static<typeof CachePolicySummarySchema>

export const CachePolicySummaryListSchema = Type.Array(
  Type.Intersect([CachePolicySummarySchema, Type.Any()]),
  { ref: 'CachePolicySummaryList' },
)

export type CachePolicySummaryList = Static<typeof CachePolicySummaryListSchema>

export const CachePolicyListSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing cache policies where you left off.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of cache policies requested.' }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The total number of cache policies returned in the response.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        CachePolicySummaryListSchema,
        Type.Any({ description: 'Contains the cache policies in the list.' }),
      ]),
    ),
  },
  { ref: 'CachePolicyList', description: 'A list of cache policies.' },
)

export type CachePolicyList = Static<typeof CachePolicyListSchema>

export const ListCachePoliciesResultSchema = Type.Object(
  {
    CachePolicyList: Type.Optional(
      Type.Intersect([
        CachePolicyListSchema,
        Type.Any({ description: 'A list of cache policies.' }),
      ]),
    ),
  },
  { ref: 'ListCachePoliciesResult' },
)

export type ListCachePoliciesResult = Static<typeof ListCachePoliciesResultSchema>

export const CloudFrontOriginAccessIdentitySummarySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ID for the origin access identity. For example: <code>E74FTE3AJFJ256A</code>.',
      }),
    ]),
    S3CanonicalUserId: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The Amazon S3 canonical user ID for the origin access identity, which you use when giving the origin access identity read permission to an object in Amazon S3.',
      }),
    ]),
    Comment: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The comment for this origin access identity, as originally specified when created.',
      }),
    ]),
  },
  {
    ref: 'CloudFrontOriginAccessIdentitySummary',
    description: 'Summary of the information about a CloudFront origin access identity.',
  },
)

export type CloudFrontOriginAccessIdentitySummary = Static<
  typeof CloudFrontOriginAccessIdentitySummarySchema
>

export const CloudFrontOriginAccessIdentitySummaryListSchema = Type.Array(
  Type.Intersect([CloudFrontOriginAccessIdentitySummarySchema, Type.Any()]),
  { ref: 'CloudFrontOriginAccessIdentitySummaryList' },
)

export type CloudFrontOriginAccessIdentitySummaryList = Static<
  typeof CloudFrontOriginAccessIdentitySummaryListSchema
>

export const CloudFrontOriginAccessIdentityListSchema = Type.Object(
  {
    Marker: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "Use this when paginating results to indicate where to begin in your list of origin access identities. The results include identities in the list that occur after the marker. To get the next page of results, set the <code>Marker</code> to the value of the <code>NextMarker</code> from the current page's response (which is also the ID of the last identity on that page).",
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value you can use for the <code>Marker</code> request parameter to continue listing your origin access identities where they left off.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The maximum number of origin access identities you want in the response body.',
      }),
    ]),
    IsTruncated: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A flag that indicates whether more origin access identities remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more items in the list.',
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of CloudFront origin access identities that were created by the current Amazon Web Services account.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        CloudFrontOriginAccessIdentitySummaryListSchema,
        Type.Any({
          description:
            'A complex type that contains one <code>CloudFrontOriginAccessIdentitySummary</code> element for each origin access identity that was created by the current Amazon Web Services account.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudFrontOriginAccessIdentityList',
    description:
      'Lists the origin access identities for CloudFront.Send a <code>GET</code> request to the <code>/<i>CloudFront API version</i>/origin-access-identity/cloudfront</code> resource. The response includes a <code>CloudFrontOriginAccessIdentityList</code> element with zero or more <code>CloudFrontOriginAccessIdentitySummary</code> child elements. By default, your entire list of origin access identities is returned in one single page. If the list is long, you can paginate it using the <code>MaxItems</code> and <code>Marker</code> parameters.',
  },
)

export type CloudFrontOriginAccessIdentityList = Static<
  typeof CloudFrontOriginAccessIdentityListSchema
>

export const ListCloudFrontOriginAccessIdentitiesResultSchema = Type.Object(
  {
    CloudFrontOriginAccessIdentityList: Type.Optional(
      Type.Intersect([
        CloudFrontOriginAccessIdentityListSchema,
        Type.Any({ description: 'The <code>CloudFrontOriginAccessIdentityList</code> type.' }),
      ]),
    ),
  },
  {
    ref: 'ListCloudFrontOriginAccessIdentitiesResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type ListCloudFrontOriginAccessIdentitiesResult = Static<
  typeof ListCloudFrontOriginAccessIdentitiesResultSchema
>

export const ConflictingAliasSchema = Type.Object(
  {
    Alias: Type.Optional(
      Type.Intersect([StringSchema, Type.Any({ description: 'An alias (also called a CNAME).' })]),
    ),
    DistributionId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The (partially hidden) ID of the CloudFront distribution associated with the alias.',
        }),
      ]),
    ),
    AccountId: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "The (partially hidden) ID of the Amazon Web Services account that owns the distribution that's associated with the alias.",
        }),
      ]),
    ),
  },
  {
    ref: 'ConflictingAlias',
    description:
      "An alias (also called a CNAME) and the CloudFront distribution and Amazon Web Services account ID that it's associated with. The distribution and account IDs are partially hidden, which allows you to identify the distributions and accounts that you own, but helps to protect the information of ones that you don't own.",
  },
)

export type ConflictingAlias = Static<typeof ConflictingAliasSchema>

export const ConflictingAliasesSchema = Type.Array(
  Type.Intersect([ConflictingAliasSchema, Type.Any()]),
  { ref: 'ConflictingAliases' },
)

export type ConflictingAliases = Static<typeof ConflictingAliasesSchema>

export const ConflictingAliasesListSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing conflicting aliases where you left off.',
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The maximum number of conflicting aliases requested.' }),
      ]),
    ),
    Quantity: Type.Optional(
      Type.Intersect([
        IntegerSchema,
        Type.Any({ description: 'The number of conflicting aliases returned in the response.' }),
      ]),
    ),
    Items: Type.Optional(
      Type.Intersect([
        ConflictingAliasesSchema,
        Type.Any({ description: 'Contains the conflicting aliases in the list.' }),
      ]),
    ),
  },
  {
    ref: 'ConflictingAliasesList',
    description:
      "A list of aliases (also called CNAMEs) and the CloudFront distributions and Amazon Web Services accounts that they are associated with. In the list, the distribution and account IDs are partially hidden, which allows you to identify the distributions and accounts that you own, but helps to protect the information of ones that you don't own.",
  },
)

export type ConflictingAliasesList = Static<typeof ConflictingAliasesListSchema>

export const ListConflictingAliasesResultSchema = Type.Object(
  {
    ConflictingAliasesList: Type.Optional(
      Type.Intersect([
        ConflictingAliasesListSchema,
        Type.Any({ description: 'A list of conflicting aliases.' }),
      ]),
    ),
  },
  { ref: 'ListConflictingAliasesResult' },
)

export type ListConflictingAliasesResult = Static<typeof ListConflictingAliasesResultSchema>

export const ContinuousDeploymentPolicySummarySchema = Type.Object(
  {
    ContinuousDeploymentPolicy: Type.Intersect([
      ContinuousDeploymentPolicySchema,
      Type.Any({ description: 'The continuous deployment policy.' }),
    ]),
  },
  {
    ref: 'ContinuousDeploymentPolicySummary',
    description: 'A summary of the information about your continuous deployment policies.',
  },
)

export type ContinuousDeploymentPolicySummary = Static<
  typeof ContinuousDeploymentPolicySummarySchema
>

export const ContinuousDeploymentPolicySummaryListSchema = Type.Array(
  Type.Intersect([ContinuousDeploymentPolicySummarySchema, Type.Any()]),
  { ref: 'ContinuousDeploymentPolicySummaryList' },
)

export type ContinuousDeploymentPolicySummaryList = Static<
  typeof ContinuousDeploymentPolicySummaryListSchema
>

export const ContinuousDeploymentPolicyListSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Indicates the next page of continuous deployment policies. To get the next page of the list, use this value in the <code>Marker</code> field of your request.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The maximum number of continuous deployment policies that were specified in your request.',
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The total number of continuous deployment policies in your Amazon Web Services account, regardless of the <code>MaxItems</code> value.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        ContinuousDeploymentPolicySummaryListSchema,
        Type.Any({ description: 'A list of continuous deployment policy items.' }),
      ]),
    ),
  },
  {
    ref: 'ContinuousDeploymentPolicyList',
    description: 'Contains a list of continuous deployment policies.',
  },
)

export type ContinuousDeploymentPolicyList = Static<typeof ContinuousDeploymentPolicyListSchema>

export const ListContinuousDeploymentPoliciesResultSchema = Type.Object(
  {
    ContinuousDeploymentPolicyList: Type.Optional(
      Type.Intersect([
        ContinuousDeploymentPolicyListSchema,
        Type.Any({ description: 'A list of continuous deployment policies.' }),
      ]),
    ),
  },
  { ref: 'ListContinuousDeploymentPoliciesResult' },
)

export type ListContinuousDeploymentPoliciesResult = Static<
  typeof ListContinuousDeploymentPoliciesResultSchema
>

export const DistributionSummarySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier for the distribution. For example: <code>EDFDVBD632BHDS5</code>.',
      }),
    ]),
    ARN: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ARN (Amazon Resource Name) for the distribution. For example: <code>arn:aws:cloudfront::123456789012:distribution/EDFDVBD632BHDS5</code>, where <code>123456789012</code> is your Amazon Web Services account ID.',
      }),
    ]),
    Status: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "The current status of the distribution. When the status is <code>Deployed</code>, the distribution's information is propagated to all CloudFront edge locations.",
      }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time the distribution was last modified.' }),
    ]),
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The domain name that corresponds to the distribution, for example, <code>d111111abcdef8.cloudfront.net</code>.',
      }),
    ]),
    Aliases: Type.Intersect([
      AliasesSchema,
      Type.Any({
        description:
          'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
      }),
    ]),
    Origins: Type.Intersect([
      OriginsSchema,
      Type.Any({
        description:
          'A complex type that contains information about origins for this distribution.',
      }),
    ]),
    OriginGroups: Type.Optional(
      Type.Intersect([
        OriginGroupsSchema,
        Type.Any({
          description:
            'A complex type that contains information about origin groups for this distribution.',
        }),
      ]),
    ),
    DefaultCacheBehavior: Type.Intersect([
      DefaultCacheBehaviorSchema,
      Type.Any({
        description:
          "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if files don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
      }),
    ]),
    CacheBehaviors: Type.Intersect([
      CacheBehaviorsSchema,
      Type.Any({
        description:
          'A complex type that contains zero or more <code>CacheBehavior</code> elements.',
      }),
    ]),
    CustomErrorResponses: Type.Intersect([
      CustomErrorResponsesSchema,
      Type.Any({
        description:
          'A complex type that contains zero or more <code>CustomErrorResponses</code> elements.',
      }),
    ]),
    Comment: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The comment originally specified when this distribution was created.',
      }),
    ]),
    PriceClass: Type.Intersect([
      PriceClassSchema,
      Type.Any({
        description:
          'A complex type that contains information about price class for this streaming distribution.',
      }),
    ]),
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'Whether the distribution is enabled to accept user requests for content.',
      }),
    ]),
    ViewerCertificate: Type.Intersect([
      ViewerCertificateSchema,
      Type.Any({
        description:
          "A complex type that determines the distribution's SSL/TLS configuration for communicating with viewers.",
      }),
    ]),
    Restrictions: Type.Intersect([
      RestrictionsSchema,
      Type.Any({
        description:
          'A complex type that identifies ways in which you want to restrict distribution of your content.',
      }),
    ]),
    WebACLId: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The Web ACL Id (if any) associated with the distribution.' }),
    ]),
    HttpVersion: Type.Intersect([
      HttpVersionSchema,
      Type.Any({
        description:
          "Specify the maximum HTTP version that you want viewers to use to communicate with CloudFront. The default value for new web distributions is <code>http2</code>. Viewers that don't support <code>HTTP/2</code> will automatically use an earlier version.",
      }),
    ]),
    IsIPV6Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'Whether CloudFront responds to IPv6 DNS requests with an IPv6 address for your distribution.',
      }),
    ]),
    AliasICPRecordals: Type.Optional(
      Type.Intersect([
        AliasICPRecordalsSchema,
        Type.Any({
          description:
            '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
        }),
      ]),
    ),
    Staging: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'Whether the primary distribution has a staging distribution enabled.',
      }),
    ]),
  },
  {
    ref: 'DistributionSummary',
    description: 'A summary of the information about a CloudFront distribution.',
  },
)

export type DistributionSummary = Static<typeof DistributionSummarySchema>

export const DistributionSummaryListSchema = Type.Array(
  Type.Intersect([DistributionSummarySchema, Type.Any()]),
  { ref: 'DistributionSummaryList' },
)

export type DistributionSummaryList = Static<typeof DistributionSummaryListSchema>

export const DistributionListSchema = Type.Object(
  {
    Marker: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The value you provided for the <code>Marker</code> request parameter.',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value you can use for the <code>Marker</code> request parameter to continue listing your distributions where they left off.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'The value you provided for the <code>MaxItems</code> request parameter.',
      }),
    ]),
    IsTruncated: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A flag that indicates whether more distributions remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more distributions in the list.',
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of distributions that were created by the current Amazon Web Services account.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        DistributionSummaryListSchema,
        Type.Any({
          description:
            'A complex type that contains one <code>DistributionSummary</code> element for each distribution that was created by the current Amazon Web Services account.',
        }),
      ]),
    ),
  },
  { ref: 'DistributionList', description: 'A distribution list.' },
)

export type DistributionList = Static<typeof DistributionListSchema>

export const ListDistributionsResultSchema = Type.Object(
  {
    DistributionList: Type.Optional(
      Type.Intersect([
        DistributionListSchema,
        Type.Any({ description: 'The <code>DistributionList</code> type.' }),
      ]),
    ),
  },
  {
    ref: 'ListDistributionsResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type ListDistributionsResult = Static<typeof ListDistributionsResultSchema>

export const DistributionIdListSummarySchema = Type.Array(
  Type.Intersect([StringSchema, Type.Any()]),
  { ref: 'DistributionIdListSummary' },
)

export type DistributionIdListSummary = Static<typeof DistributionIdListSummarySchema>

export const DistributionIdListSchema = Type.Object(
  {
    Marker: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The value provided in the <code>Marker</code> request field.' }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'Contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing distribution IDs where you left off.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of distribution IDs requested.' }),
    ]),
    IsTruncated: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A flag that indicates whether more distribution IDs remain to be listed. If your results were truncated, you can make a subsequent request using the <code>Marker</code> request field to retrieve more distribution IDs in the list.',
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The total number of distribution IDs returned in the response.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        DistributionIdListSummarySchema,
        Type.Any({ description: 'Contains the distribution IDs in the list.' }),
      ]),
    ),
  },
  { ref: 'DistributionIdList', description: 'A list of distribution IDs.' },
)

export type DistributionIdList = Static<typeof DistributionIdListSchema>

export const ListDistributionsByCachePolicyIdResultSchema = Type.Object(
  {
    DistributionIdList: Type.Optional(
      Type.Intersect([
        DistributionIdListSchema,
        Type.Any({ description: 'A list of distribution IDs.' }),
      ]),
    ),
  },
  { ref: 'ListDistributionsByCachePolicyIdResult' },
)

export type ListDistributionsByCachePolicyIdResult = Static<
  typeof ListDistributionsByCachePolicyIdResultSchema
>

export const ListDistributionsByKeyGroupResultSchema = Type.Object(
  { DistributionIdList: Type.Optional(DistributionIdListSchema) },
  { ref: 'ListDistributionsByKeyGroupResult' },
)

export type ListDistributionsByKeyGroupResult = Static<
  typeof ListDistributionsByKeyGroupResultSchema
>

export const ListDistributionsByOriginRequestPolicyIdResultSchema = Type.Object(
  {
    DistributionIdList: Type.Optional(
      Type.Intersect([
        DistributionIdListSchema,
        Type.Any({ description: 'A list of distribution IDs.' }),
      ]),
    ),
  },
  { ref: 'ListDistributionsByOriginRequestPolicyIdResult' },
)

export type ListDistributionsByOriginRequestPolicyIdResult = Static<
  typeof ListDistributionsByOriginRequestPolicyIdResultSchema
>

export const ListDistributionsByRealtimeLogConfigResultSchema = Type.Object(
  { DistributionList: Type.Optional(DistributionListSchema) },
  { ref: 'ListDistributionsByRealtimeLogConfigResult' },
)

export type ListDistributionsByRealtimeLogConfigResult = Static<
  typeof ListDistributionsByRealtimeLogConfigResultSchema
>

export const ListDistributionsByResponseHeadersPolicyIdResultSchema = Type.Object(
  { DistributionIdList: Type.Optional(DistributionIdListSchema) },
  { ref: 'ListDistributionsByResponseHeadersPolicyIdResult' },
)

export type ListDistributionsByResponseHeadersPolicyIdResult = Static<
  typeof ListDistributionsByResponseHeadersPolicyIdResultSchema
>

export const ListDistributionsByWebACLIdResultSchema = Type.Object(
  {
    DistributionList: Type.Optional(
      Type.Intersect([
        DistributionListSchema,
        Type.Any({ description: 'The <code>DistributionList</code> type.' }),
      ]),
    ),
  },
  {
    ref: 'ListDistributionsByWebACLIdResult',
    description:
      'The response to a request to list the distributions that are associated with a specified WAF web ACL.',
  },
)

export type ListDistributionsByWebACLIdResult = Static<
  typeof ListDistributionsByWebACLIdResultSchema
>

export const FieldLevelEncryptionSummarySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique ID of a field-level encryption item.' }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description: 'The last time that the summary of field-level encryption items was modified.',
      }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional comment about the field-level encryption item. The comment cannot be longer than 128 characters.',
        }),
      ]),
    ),
    QueryArgProfileConfig: Type.Optional(
      Type.Intersect([
        QueryArgProfileConfigSchema,
        Type.Any({ description: 'A summary of a query argument-profile mapping.' }),
      ]),
    ),
    ContentTypeProfileConfig: Type.Optional(
      Type.Intersect([
        ContentTypeProfileConfigSchema,
        Type.Any({ description: 'A summary of a content type-profile mapping.' }),
      ]),
    ),
  },
  {
    ref: 'FieldLevelEncryptionSummary',
    description: 'A summary of a field-level encryption item.',
  },
)

export type FieldLevelEncryptionSummary = Static<typeof FieldLevelEncryptionSummarySchema>

export const FieldLevelEncryptionSummaryListSchema = Type.Array(
  Type.Intersect([FieldLevelEncryptionSummarySchema, Type.Any()]),
  { ref: 'FieldLevelEncryptionSummaryList' },
)

export type FieldLevelEncryptionSummaryList = Static<typeof FieldLevelEncryptionSummaryListSchema>

export const FieldLevelEncryptionListSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more elements to be listed, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your configurations where you left off.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of elements you want in the response body.' }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of field-level encryption items.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        FieldLevelEncryptionSummaryListSchema,
        Type.Any({ description: 'An array of field-level encryption items.' }),
      ]),
    ),
  },
  {
    ref: 'FieldLevelEncryptionList',
    description: 'List of field-level encrpytion configurations.',
  },
)

export type FieldLevelEncryptionList = Static<typeof FieldLevelEncryptionListSchema>

export const ListFieldLevelEncryptionConfigsResultSchema = Type.Object(
  {
    FieldLevelEncryptionList: Type.Optional(
      Type.Intersect([
        FieldLevelEncryptionListSchema,
        Type.Any({
          description:
            'Returns a list of all field-level encryption configurations that have been created in CloudFront for this account.',
        }),
      ]),
    ),
  },
  { ref: 'ListFieldLevelEncryptionConfigsResult' },
)

export type ListFieldLevelEncryptionConfigsResult = Static<
  typeof ListFieldLevelEncryptionConfigsResultSchema
>

export const FieldLevelEncryptionProfileSummarySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'ID for the field-level encryption profile summary.' }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({
        description:
          'The time when the the field-level encryption profile summary was last updated.',
      }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'Name for the field-level encryption profile summary.' }),
    ]),
    EncryptionEntities: Type.Intersect([
      EncryptionEntitiesSchema,
      Type.Any({
        description:
          'A complex data type of encryption entities for the field-level encryption profile that include the public key ID, provider, and field patterns for specifying which fields to encrypt with this key.',
      }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'An optional comment for the field-level encryption profile summary. The comment cannot be longer than 128 characters.',
        }),
      ]),
    ),
  },
  {
    ref: 'FieldLevelEncryptionProfileSummary',
    description: 'The field-level encryption profile summary.',
  },
)

export type FieldLevelEncryptionProfileSummary = Static<
  typeof FieldLevelEncryptionProfileSummarySchema
>

export const FieldLevelEncryptionProfileSummaryListSchema = Type.Array(
  Type.Intersect([FieldLevelEncryptionProfileSummarySchema, Type.Any()]),
  { ref: 'FieldLevelEncryptionProfileSummaryList' },
)

export type FieldLevelEncryptionProfileSummaryList = Static<
  typeof FieldLevelEncryptionProfileSummaryListSchema
>

export const FieldLevelEncryptionProfileListSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more elements to be listed, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your profiles where you left off.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The maximum number of field-level encryption profiles you want in the response body. ',
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of field-level encryption profiles.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        FieldLevelEncryptionProfileSummaryListSchema,
        Type.Any({ description: 'The field-level encryption profile items.' }),
      ]),
    ),
  },
  {
    ref: 'FieldLevelEncryptionProfileList',
    description: 'List of field-level encryption profiles.',
  },
)

export type FieldLevelEncryptionProfileList = Static<typeof FieldLevelEncryptionProfileListSchema>

export const ListFieldLevelEncryptionProfilesResultSchema = Type.Object(
  {
    FieldLevelEncryptionProfileList: Type.Optional(
      Type.Intersect([
        FieldLevelEncryptionProfileListSchema,
        Type.Any({
          description:
            'Returns a list of the field-level encryption profiles that have been created in CloudFront for this account.',
        }),
      ]),
    ),
  },
  { ref: 'ListFieldLevelEncryptionProfilesResult' },
)

export type ListFieldLevelEncryptionProfilesResult = Static<
  typeof ListFieldLevelEncryptionProfilesResultSchema
>

export const FunctionSummaryListSchema = Type.Array(
  Type.Intersect([FunctionSummarySchema, Type.Any()]),
  { ref: 'FunctionSummaryList' },
)

export type FunctionSummaryList = Static<typeof FunctionSummaryListSchema>

export const FunctionListSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing functions where you left off.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of functions requested.' }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of functions returned in the response.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        FunctionSummaryListSchema,
        Type.Any({ description: 'Contains the functions in the list.' }),
      ]),
    ),
  },
  { ref: 'FunctionList', description: 'A list of CloudFront functions.' },
)

export type FunctionList = Static<typeof FunctionListSchema>

export const ListFunctionsResultSchema = Type.Object(
  {
    FunctionList: Type.Optional(
      Type.Intersect([
        FunctionListSchema,
        Type.Any({ description: 'A list of CloudFront functions.' }),
      ]),
    ),
  },
  { ref: 'ListFunctionsResult' },
)

export type ListFunctionsResult = Static<typeof ListFunctionsResultSchema>

export const InvalidationSummarySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique ID for an invalidation request.' }),
    ]),
    CreateTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The time that an invalidation request was created.' }),
    ]),
    Status: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The status of an invalidation request.' }),
    ]),
  },
  { ref: 'InvalidationSummary', description: 'A summary of an invalidation request.' },
)

export type InvalidationSummary = Static<typeof InvalidationSummarySchema>

export const InvalidationSummaryListSchema = Type.Array(
  Type.Intersect([InvalidationSummarySchema, Type.Any()]),
  { ref: 'InvalidationSummaryList' },
)

export type InvalidationSummaryList = Static<typeof InvalidationSummaryListSchema>

export const InvalidationListSchema = Type.Object(
  {
    Marker: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The value that you provided for the <code>Marker</code> request parameter.',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your invalidation batches where they left off.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'The value that you provided for the <code>MaxItems</code> request parameter.',
      }),
    ]),
    IsTruncated: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A flag that indicates whether more invalidation batch requests remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more invalidation batches in the list.',
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of invalidation batches that were created by the current Amazon Web Services account. ',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        InvalidationSummaryListSchema,
        Type.Any({
          description:
            'A complex type that contains one <code>InvalidationSummary</code> element for each invalidation batch created by the current Amazon Web Services account.',
        }),
      ]),
    ),
  },
  {
    ref: 'InvalidationList',
    description:
      'The <code>InvalidationList</code> complex type describes the list of invalidation objects. For more information about invalidation, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html">Invalidating Objects (Web Distributions Only)</a> in the <i>Amazon CloudFront Developer Guide</i>.',
  },
)

export type InvalidationList = Static<typeof InvalidationListSchema>

export const ListInvalidationsResultSchema = Type.Object(
  {
    InvalidationList: Type.Optional(
      Type.Intersect([
        InvalidationListSchema,
        Type.Any({ description: 'Information about invalidation batches.' }),
      ]),
    ),
  },
  {
    ref: 'ListInvalidationsResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type ListInvalidationsResult = Static<typeof ListInvalidationsResultSchema>

export const KeyGroupSummarySchema = Type.Object(
  { KeyGroup: Type.Intersect([KeyGroupSchema, Type.Any({ description: 'A key group.' })]) },
  { ref: 'KeyGroupSummary', description: 'Contains information about a key group.' },
)

export type KeyGroupSummary = Static<typeof KeyGroupSummarySchema>

export const KeyGroupSummaryListSchema = Type.Array(
  Type.Intersect([KeyGroupSummarySchema, Type.Any()]),
  { ref: 'KeyGroupSummaryList' },
)

export type KeyGroupSummaryList = Static<typeof KeyGroupSummaryListSchema>

export const KeyGroupListSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing key groups.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of key groups requested.' }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of key groups returned in the response.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        KeyGroupSummaryListSchema,
        Type.Any({ description: 'A list of key groups.' }),
      ]),
    ),
  },
  { ref: 'KeyGroupList', description: 'A list of key groups.' },
)

export type KeyGroupList = Static<typeof KeyGroupListSchema>

export const ListKeyGroupsResultSchema = Type.Object(
  {
    KeyGroupList: Type.Optional(
      Type.Intersect([KeyGroupListSchema, Type.Any({ description: 'A list of key groups.' })]),
    ),
  },
  { ref: 'ListKeyGroupsResult' },
)

export type ListKeyGroupsResult = Static<typeof ListKeyGroupsResultSchema>

export const OriginAccessControlSummarySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The unique identifier of the origin access control.' }),
    ]),
    Description: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A description of the origin access control.' }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A unique name that identifies the origin access control.' }),
    ]),
    SigningProtocol: Type.Intersect([
      OriginAccessControlSigningProtocolsSchema,
      Type.Any({
        description:
          'The signing protocol of the origin access control. The signing protocol determines how CloudFront signs (authenticates) requests. The only valid value is <code>sigv4</code>.',
      }),
    ]),
    SigningBehavior: Type.Intersect([
      OriginAccessControlSigningBehaviorsSchema,
      Type.Any({
        description:
          "<p>A value that specifies which requests CloudFront signs (adds authentication information to). This field can have one of the following values:</p> <ul> <li> <p> <code>never</code> – CloudFront doesn't sign any origin requests.</p> </li> <li> <p> <code>always</code> – CloudFront signs all origin requests, overwriting the <code>Authorization</code> header from the viewer request if necessary.</p> </li> <li> <p> <code>no-override</code> – If the viewer request doesn't contain the <code>Authorization</code> header, CloudFront signs the origin request. If the viewer request contains the <code>Authorization</code> header, CloudFront doesn't sign the origin request, but instead passes along the <code>Authorization</code> header that it received in the viewer request.</p> </li> </ul>",
      }),
    ]),
    OriginAccessControlOriginType: Type.Intersect([
      OriginAccessControlOriginTypesSchema,
      Type.Any({ description: 'The type of origin that this origin access control is for.' }),
    ]),
  },
  { ref: 'OriginAccessControlSummary', description: 'A CloudFront origin access control.' },
)

export type OriginAccessControlSummary = Static<typeof OriginAccessControlSummarySchema>

export const OriginAccessControlSummaryListSchema = Type.Array(
  Type.Intersect([OriginAccessControlSummarySchema, Type.Any()]),
  { ref: 'OriginAccessControlSummaryList' },
)

export type OriginAccessControlSummaryList = Static<typeof OriginAccessControlSummaryListSchema>

export const OriginAccessControlListSchema = Type.Object(
  {
    Marker: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The value of the <code>Marker</code> field that was provided in the request.',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more items in the list than are in this response, this element is present. It contains the value to use in the <code>Marker</code> field of another request to continue listing origin access controls.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of origin access controls requested.' }),
    ]),
    IsTruncated: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'If there are more items in the list than are in this response, this value is <code>true</code>.',
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of origin access controls returned in the response.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        OriginAccessControlSummaryListSchema,
        Type.Any({ description: 'Contains the origin access controls in the list.' }),
      ]),
    ),
  },
  { ref: 'OriginAccessControlList', description: 'A list of CloudFront origin access controls.' },
)

export type OriginAccessControlList = Static<typeof OriginAccessControlListSchema>

export const ListOriginAccessControlsResultSchema = Type.Object(
  {
    OriginAccessControlList: Type.Optional(
      Type.Intersect([
        OriginAccessControlListSchema,
        Type.Any({ description: 'A list of origin access controls.' }),
      ]),
    ),
  },
  { ref: 'ListOriginAccessControlsResult' },
)

export type ListOriginAccessControlsResult = Static<typeof ListOriginAccessControlsResultSchema>

export const OriginRequestPolicyTypeSchema = Type.Union(
  [Type.Literal('managed'), Type.Literal('custom')],
  { ref: 'OriginRequestPolicyType' },
)

export type OriginRequestPolicyType = Static<typeof OriginRequestPolicyTypeSchema>

export const OriginRequestPolicySummarySchema = Type.Object(
  {
    Type: Type.Intersect([
      OriginRequestPolicyTypeSchema,
      Type.Any({
        description:
          'The type of origin request policy, either <code>managed</code> (created by Amazon Web Services) or <code>custom</code> (created in this Amazon Web Services account).',
      }),
    ]),
    OriginRequestPolicy: Type.Intersect([
      OriginRequestPolicySchema,
      Type.Any({ description: 'The origin request policy.' }),
    ]),
  },
  { ref: 'OriginRequestPolicySummary', description: 'Contains an origin request policy.' },
)

export type OriginRequestPolicySummary = Static<typeof OriginRequestPolicySummarySchema>

export const OriginRequestPolicySummaryListSchema = Type.Array(
  Type.Intersect([OriginRequestPolicySummarySchema, Type.Any()]),
  { ref: 'OriginRequestPolicySummaryList' },
)

export type OriginRequestPolicySummaryList = Static<typeof OriginRequestPolicySummaryListSchema>

export const OriginRequestPolicyListSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing origin request policies where you left off.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of origin request policies requested.' }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'The total number of origin request policies returned in the response.',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        OriginRequestPolicySummaryListSchema,
        Type.Any({ description: 'Contains the origin request policies in the list.' }),
      ]),
    ),
  },
  { ref: 'OriginRequestPolicyList', description: 'A list of origin request policies.' },
)

export type OriginRequestPolicyList = Static<typeof OriginRequestPolicyListSchema>

export const ListOriginRequestPoliciesResultSchema = Type.Object(
  {
    OriginRequestPolicyList: Type.Optional(
      Type.Intersect([
        OriginRequestPolicyListSchema,
        Type.Any({ description: 'A list of origin request policies.' }),
      ]),
    ),
  },
  { ref: 'ListOriginRequestPoliciesResult' },
)

export type ListOriginRequestPoliciesResult = Static<typeof ListOriginRequestPoliciesResultSchema>

export const PublicKeySummarySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'The identifier of the public key.' }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A name to help identify the public key.' }),
    ]),
    CreatedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time when the public key was uploaded.' }),
    ]),
    EncodedKey: Type.Intersect([StringSchema, Type.Any({ description: 'The public key.' })]),
    Comment: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'A comment to describe the public key. The comment cannot be longer than 128 characters.',
        }),
      ]),
    ),
  },
  { ref: 'PublicKeySummary', description: 'Contains information about a public key.' },
)

export type PublicKeySummary = Static<typeof PublicKeySummarySchema>

export const PublicKeySummaryListSchema = Type.Array(
  Type.Intersect([PublicKeySummarySchema, Type.Any()]),
  { ref: 'PublicKeySummaryList' },
)

export type PublicKeySummaryList = Static<typeof PublicKeySummaryListSchema>

export const PublicKeyListSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more elements to be listed, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your public keys where you left off.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of public keys you want in the response.' }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of public keys in the list.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        PublicKeySummaryListSchema,
        Type.Any({ description: 'A list of public keys.' }),
      ]),
    ),
  },
  {
    ref: 'PublicKeyList',
    description:
      'A list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
  },
)

export type PublicKeyList = Static<typeof PublicKeyListSchema>

export const ListPublicKeysResultSchema = Type.Object(
  {
    PublicKeyList: Type.Optional(
      Type.Intersect([
        PublicKeyListSchema,
        Type.Any({
          description:
            'Returns a list of all public keys that have been added to CloudFront for this account.',
        }),
      ]),
    ),
  },
  { ref: 'ListPublicKeysResult' },
)

export type ListPublicKeysResult = Static<typeof ListPublicKeysResultSchema>

export const RealtimeLogConfigListSchema = Type.Array(RealtimeLogConfigSchema, {
  ref: 'RealtimeLogConfigList',
})

export type RealtimeLogConfigList = Static<typeof RealtimeLogConfigListSchema>

export const RealtimeLogConfigsSchema = Type.Object(
  {
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of real-time log configurations requested.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        RealtimeLogConfigListSchema,
        Type.Any({ description: 'Contains the list of real-time log configurations.' }),
      ]),
    ),
    IsTruncated: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A flag that indicates whether there are more real-time log configurations than are contained in this list.',
      }),
    ]),
    Marker: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'This parameter indicates where this list of real-time log configurations begins. This list includes real-time log configurations that occur after the marker.',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing real-time log configurations where you left off. ',
        }),
      ]),
    ),
  },
  { ref: 'RealtimeLogConfigs', description: 'A list of real-time log configurations.' },
)

export type RealtimeLogConfigs = Static<typeof RealtimeLogConfigsSchema>

export const ListRealtimeLogConfigsResultSchema = Type.Object(
  {
    RealtimeLogConfigs: Type.Optional(
      Type.Intersect([
        RealtimeLogConfigsSchema,
        Type.Any({ description: 'A list of real-time log configurations.' }),
      ]),
    ),
  },
  { ref: 'ListRealtimeLogConfigsResult' },
)

export type ListRealtimeLogConfigsResult = Static<typeof ListRealtimeLogConfigsResultSchema>

export const ResponseHeadersPolicyTypeSchema = Type.Union(
  [Type.Literal('managed'), Type.Literal('custom')],
  { ref: 'ResponseHeadersPolicyType' },
)

export type ResponseHeadersPolicyType = Static<typeof ResponseHeadersPolicyTypeSchema>

export const ResponseHeadersPolicySummarySchema = Type.Object(
  {
    Type: Type.Intersect([
      ResponseHeadersPolicyTypeSchema,
      Type.Any({
        description:
          'The type of response headers policy, either <code>managed</code> (created by Amazon Web Services) or <code>custom</code> (created in this Amazon Web Services account).',
      }),
    ]),
    ResponseHeadersPolicy: Type.Intersect([
      ResponseHeadersPolicySchema,
      Type.Any({ description: 'The response headers policy.' }),
    ]),
  },
  { ref: 'ResponseHeadersPolicySummary', description: 'Contains a response headers policy.' },
)

export type ResponseHeadersPolicySummary = Static<typeof ResponseHeadersPolicySummarySchema>

export const ResponseHeadersPolicySummaryListSchema = Type.Array(
  Type.Intersect([ResponseHeadersPolicySummarySchema, Type.Any()]),
  { ref: 'ResponseHeadersPolicySummaryList' },
)

export type ResponseHeadersPolicySummaryList = Static<typeof ResponseHeadersPolicySummaryListSchema>

export const ResponseHeadersPolicyListSchema = Type.Object(
  {
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing response headers policies where you left off.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The maximum number of response headers policies requested.' }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({ description: 'The number of response headers policies returned.' }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicySummaryListSchema,
        Type.Any({ description: 'The response headers policies in the list.' }),
      ]),
    ),
  },
  { ref: 'ResponseHeadersPolicyList', description: 'A list of response headers policies.' },
)

export type ResponseHeadersPolicyList = Static<typeof ResponseHeadersPolicyListSchema>

export const ListResponseHeadersPoliciesResultSchema = Type.Object(
  {
    ResponseHeadersPolicyList: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicyListSchema,
        Type.Any({ description: 'A list of response headers policies.' }),
      ]),
    ),
  },
  { ref: 'ListResponseHeadersPoliciesResult' },
)

export type ListResponseHeadersPoliciesResult = Static<
  typeof ListResponseHeadersPoliciesResultSchema
>

export const StreamingDistributionSummarySchema = Type.Object(
  {
    Id: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The identifier for the distribution, for example, <code>EDFDVBD632BHDS5</code>.',
      }),
    ]),
    ARN: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The ARN (Amazon Resource Name) for the streaming distribution. For example: <code>arn:aws:cloudfront::123456789012:streaming-distribution/EDFDVBD632BHDS5</code>, where <code>123456789012</code> is your Amazon Web Services account ID.',
      }),
    ]),
    Status: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          "Indicates the current status of the distribution. When the status is <code>Deployed</code>, the distribution's information is fully propagated throughout the Amazon CloudFront system.",
      }),
    ]),
    LastModifiedTime: Type.Intersect([
      TimestampSchema,
      Type.Any({ description: 'The date and time the distribution was last modified.' }),
    ]),
    DomainName: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'The domain name corresponding to the distribution, for example, <code>d111111abcdef8.cloudfront.net</code>.',
      }),
    ]),
    S3Origin: Type.Intersect([
      S3OriginSchema,
      Type.Any({
        description:
          'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
      }),
    ]),
    Aliases: Type.Intersect([
      AliasesSchema,
      Type.Any({
        description:
          'A complex type that contains information about CNAMEs (alternate domain names), if any, for this streaming distribution.',
      }),
    ]),
    TrustedSigners: Type.Intersect([
      TrustedSignersSchema,
      Type.Any({
        description:
          '<p>A complex type that specifies the Amazon Web Services accounts, if any, that you want to allow to create signed URLs for private content. If you want to require signed URLs in requests for objects in the target origin that match the <code>PathPattern</code> for this cache behavior, specify <code>true</code> for <code>Enabled</code>, and specify the applicable values for <code>Quantity</code> and <code>Items</code>.If you don\'t want to require signed URLs in requests for objects that match <code>PathPattern</code>, specify <code>false</code> for <code>Enabled</code> and <code>0</code> for <code>Quantity</code>. Omit <code>Items</code>. To add, change, or remove one or more trusted signers, change <code>Enabled</code> to <code>true</code> (if it\'s currently <code>false</code>), change <code>Quantity</code> as applicable, and specify all of the trusted signers that you want to include in the updated distribution.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      }),
    ]),
    Comment: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The comment originally specified when this distribution was created.',
      }),
    ]),
    PriceClass: Type.Intersect([
      PriceClassSchema,
      Type.Any({
        description:
          'A complex type that contains information about price class for this streaming distribution.',
      }),
    ]),
    Enabled: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description: 'Whether the distribution is enabled to accept end user requests for content.',
      }),
    ]),
  },
  {
    ref: 'StreamingDistributionSummary',
    description: 'A summary of the information for a CloudFront streaming distribution.',
  },
)

export type StreamingDistributionSummary = Static<typeof StreamingDistributionSummarySchema>

export const StreamingDistributionSummaryListSchema = Type.Array(
  Type.Intersect([StreamingDistributionSummarySchema, Type.Any()]),
  { ref: 'StreamingDistributionSummaryList' },
)

export type StreamingDistributionSummaryList = Static<typeof StreamingDistributionSummaryListSchema>

export const StreamingDistributionListSchema = Type.Object(
  {
    Marker: Type.Intersect([
      StringSchema,
      Type.Any({
        description: 'The value you provided for the <code>Marker</code> request parameter.',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value you can use for the <code>Marker</code> request parameter to continue listing your RTMP distributions where they left off.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description: 'The value you provided for the <code>MaxItems</code> request parameter.',
      }),
    ]),
    IsTruncated: Type.Intersect([
      BooleanSchema,
      Type.Any({
        description:
          'A flag that indicates whether more streaming distributions remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more distributions in the list. ',
      }),
    ]),
    Quantity: Type.Intersect([
      IntegerSchema,
      Type.Any({
        description:
          'The number of streaming distributions that were created by the current Amazon Web Services account. ',
      }),
    ]),
    Items: Type.Optional(
      Type.Intersect([
        StreamingDistributionSummaryListSchema,
        Type.Any({
          description:
            'A complex type that contains one <code>StreamingDistributionSummary</code> element for each distribution that was created by the current Amazon Web Services account.',
        }),
      ]),
    ),
  },
  { ref: 'StreamingDistributionList', description: 'A streaming distribution list.' },
)

export type StreamingDistributionList = Static<typeof StreamingDistributionListSchema>

export const ListStreamingDistributionsResultSchema = Type.Object(
  {
    StreamingDistributionList: Type.Optional(
      Type.Intersect([
        StreamingDistributionListSchema,
        Type.Any({ description: 'The <code>StreamingDistributionList</code> type.' }),
      ]),
    ),
  },
  {
    ref: 'ListStreamingDistributionsResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type ListStreamingDistributionsResult = Static<typeof ListStreamingDistributionsResultSchema>

export const ListTagsForResourceResultSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description: 'A complex type that contains zero or more <code>Tag</code> elements.',
      }),
    ]),
  },
  {
    ref: 'ListTagsForResourceResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type ListTagsForResourceResult = Static<typeof ListTagsForResourceResultSchema>

export const PublishFunctionResultSchema = Type.Object(
  {
    FunctionSummary: Type.Optional(
      Type.Intersect([
        FunctionSummarySchema,
        Type.Any({
          description:
            'Contains configuration information and metadata about a CloudFront function.',
        }),
      ]),
    ),
  },
  { ref: 'PublishFunctionResult' },
)

export type PublishFunctionResult = Static<typeof PublishFunctionResultSchema>

export const FunctionExecutionLogListSchema = Type.Array(StringSchema, {
  ref: 'FunctionExecutionLogList',
})

export type FunctionExecutionLogList = Static<typeof FunctionExecutionLogListSchema>

export const TestResultSchema = Type.Object(
  {
    FunctionSummary: Type.Optional(
      Type.Intersect([
        FunctionSummarySchema,
        Type.Any({
          description:
            'Contains configuration information and metadata about the CloudFront function that was tested.',
        }),
      ]),
    ),
    ComputeUtilization: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The amount of time that the function took to run as a percentage of the maximum allowed time. For example, a compute utilization of 35 means that the function completed in 35% of the maximum allowed time.',
        }),
      ]),
    ),
    FunctionExecutionLogs: Type.Optional(
      Type.Intersect([
        FunctionExecutionLogListSchema,
        Type.Any({
          description:
            'Contains the log lines that the function wrote (if any) when running the test.',
        }),
      ]),
    ),
    FunctionErrorMessage: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description:
            'If the result of testing the function was an error, this field contains the error message.',
        }),
      ]),
    ),
    FunctionOutput: Type.Optional(
      Type.Intersect([
        SensitiveStringTypeSchema,
        Type.Any({
          description:
            'The event object returned by the function. For more information about the structure of the event object, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/functions-event-structure.html">Event object structure</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'TestResult',
    description:
      'Contains the result of testing a CloudFront function with <code>TestFunction</code>.',
  },
)

export type TestResult = Static<typeof TestResultSchema>

export const TestFunctionResultSchema = Type.Object(
  {
    TestResult: Type.Optional(
      Type.Intersect([
        TestResultSchema,
        Type.Any({
          description:
            'An object that represents the result of running the function with the provided event object.',
        }),
      ]),
    ),
  },
  { ref: 'TestFunctionResult' },
)

export type TestFunctionResult = Static<typeof TestFunctionResultSchema>

export const TestFunctionFailedSchema = Type.Any({ ref: 'TestFunctionFailed' })

export type TestFunctionFailed = Static<typeof TestFunctionFailedSchema>

export const TagKeyListSchema = Type.Array(Type.Intersect([TagKeySchema, Type.Any()]), {
  ref: 'TagKeyList',
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const UpdateCachePolicyResultSchema = Type.Object(
  {
    CachePolicy: Type.Optional(
      Type.Intersect([CachePolicySchema, Type.Any({ description: 'A cache policy.' })]),
    ),
  },
  { ref: 'UpdateCachePolicyResult' },
)

export type UpdateCachePolicyResult = Static<typeof UpdateCachePolicyResultSchema>

export const UpdateCloudFrontOriginAccessIdentityResultSchema = Type.Object(
  {
    CloudFrontOriginAccessIdentity: Type.Optional(
      Type.Intersect([
        CloudFrontOriginAccessIdentitySchema,
        Type.Any({ description: "The origin access identity's information." }),
      ]),
    ),
  },
  {
    ref: 'UpdateCloudFrontOriginAccessIdentityResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type UpdateCloudFrontOriginAccessIdentityResult = Static<
  typeof UpdateCloudFrontOriginAccessIdentityResultSchema
>

export const UpdateContinuousDeploymentPolicyResultSchema = Type.Object(
  {
    ContinuousDeploymentPolicy: Type.Optional(
      Type.Intersect([
        ContinuousDeploymentPolicySchema,
        Type.Any({ description: 'A continuous deployment policy.' }),
      ]),
    ),
  },
  { ref: 'UpdateContinuousDeploymentPolicyResult' },
)

export type UpdateContinuousDeploymentPolicyResult = Static<
  typeof UpdateContinuousDeploymentPolicyResultSchema
>

export const UpdateDistributionResultSchema = Type.Object(
  {
    Distribution: Type.Optional(
      Type.Intersect([
        DistributionSchema,
        Type.Any({ description: "The distribution's information." }),
      ]),
    ),
  },
  {
    ref: 'UpdateDistributionResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type UpdateDistributionResult = Static<typeof UpdateDistributionResultSchema>

export const UpdateDistributionWithStagingConfigResultSchema = Type.Object(
  { Distribution: Type.Optional(DistributionSchema) },
  { ref: 'UpdateDistributionWithStagingConfigResult' },
)

export type UpdateDistributionWithStagingConfigResult = Static<
  typeof UpdateDistributionWithStagingConfigResultSchema
>

export const UpdateFieldLevelEncryptionConfigResultSchema = Type.Object(
  {
    FieldLevelEncryption: Type.Optional(
      Type.Intersect([
        FieldLevelEncryptionSchema,
        Type.Any({ description: 'Return the results of updating the configuration.' }),
      ]),
    ),
  },
  { ref: 'UpdateFieldLevelEncryptionConfigResult' },
)

export type UpdateFieldLevelEncryptionConfigResult = Static<
  typeof UpdateFieldLevelEncryptionConfigResultSchema
>

export const UpdateFieldLevelEncryptionProfileResultSchema = Type.Object(
  {
    FieldLevelEncryptionProfile: Type.Optional(
      Type.Intersect([
        FieldLevelEncryptionProfileSchema,
        Type.Any({ description: 'Return the results of updating the profile.' }),
      ]),
    ),
  },
  { ref: 'UpdateFieldLevelEncryptionProfileResult' },
)

export type UpdateFieldLevelEncryptionProfileResult = Static<
  typeof UpdateFieldLevelEncryptionProfileResultSchema
>

export const UpdateFunctionResultSchema = Type.Object(
  {
    FunctionSummary: Type.Optional(
      Type.Intersect([
        FunctionSummarySchema,
        Type.Any({
          description:
            'Contains configuration information and metadata about a CloudFront function.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateFunctionResult' },
)

export type UpdateFunctionResult = Static<typeof UpdateFunctionResultSchema>

export const UpdateKeyGroupResultSchema = Type.Object(
  {
    KeyGroup: Type.Optional(
      Type.Intersect([
        KeyGroupSchema,
        Type.Any({ description: 'The key group that was just updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateKeyGroupResult' },
)

export type UpdateKeyGroupResult = Static<typeof UpdateKeyGroupResultSchema>

export const UpdateOriginAccessControlResultSchema = Type.Object(
  {
    OriginAccessControl: Type.Optional(
      Type.Intersect([
        OriginAccessControlSchema,
        Type.Any({ description: 'The origin access control after it has been updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateOriginAccessControlResult' },
)

export type UpdateOriginAccessControlResult = Static<typeof UpdateOriginAccessControlResultSchema>

export const UpdateOriginRequestPolicyResultSchema = Type.Object(
  {
    OriginRequestPolicy: Type.Optional(
      Type.Intersect([
        OriginRequestPolicySchema,
        Type.Any({ description: 'An origin request policy.' }),
      ]),
    ),
  },
  { ref: 'UpdateOriginRequestPolicyResult' },
)

export type UpdateOriginRequestPolicyResult = Static<typeof UpdateOriginRequestPolicyResultSchema>

export const UpdatePublicKeyResultSchema = Type.Object(
  {
    PublicKey: Type.Optional(
      Type.Intersect([PublicKeySchema, Type.Any({ description: 'The public key.' })]),
    ),
  },
  { ref: 'UpdatePublicKeyResult' },
)

export type UpdatePublicKeyResult = Static<typeof UpdatePublicKeyResultSchema>

export const CannotChangeImmutablePublicKeyFieldsSchema = Type.Any({
  ref: 'CannotChangeImmutablePublicKeyFields',
})

export type CannotChangeImmutablePublicKeyFields = Static<
  typeof CannotChangeImmutablePublicKeyFieldsSchema
>

export const UpdateRealtimeLogConfigResultSchema = Type.Object(
  {
    RealtimeLogConfig: Type.Optional(
      Type.Intersect([
        RealtimeLogConfigSchema,
        Type.Any({ description: 'A real-time log configuration.' }),
      ]),
    ),
  },
  { ref: 'UpdateRealtimeLogConfigResult' },
)

export type UpdateRealtimeLogConfigResult = Static<typeof UpdateRealtimeLogConfigResultSchema>

export const UpdateResponseHeadersPolicyResultSchema = Type.Object(
  {
    ResponseHeadersPolicy: Type.Optional(
      Type.Intersect([
        ResponseHeadersPolicySchema,
        Type.Any({ description: 'A response headers policy.' }),
      ]),
    ),
  },
  { ref: 'UpdateResponseHeadersPolicyResult' },
)

export type UpdateResponseHeadersPolicyResult = Static<
  typeof UpdateResponseHeadersPolicyResultSchema
>

export const UpdateStreamingDistributionResultSchema = Type.Object(
  {
    StreamingDistribution: Type.Optional(
      Type.Intersect([
        StreamingDistributionSchema,
        Type.Any({ description: "The streaming distribution's information." }),
      ]),
    ),
  },
  {
    ref: 'UpdateStreamingDistributionResult',
    description: 'The returned result of the corresponding request.',
  },
)

export type UpdateStreamingDistributionResult = Static<
  typeof UpdateStreamingDistributionResultSchema
>

export const AssociateAliasRequestSchema = Type.Object({}, { ref: 'AssociateAliasRequest' })

export type AssociateAliasRequest = Static<typeof AssociateAliasRequestSchema>

export const CopyDistributionRequestSchema = Type.Object(
  {
    CallerReference: Type.Intersect([
      StringSchema,
      Type.Any({
        description:
          'A value that uniquely identifies a request to create a resource. This helps to prevent CloudFront from creating a duplicate resource if you accidentally resubmit an identical request.',
      }),
    ]),
    Enabled: Type.Optional(
      Type.Intersect([
        BooleanSchema,
        Type.Any({
          description:
            "<p>A Boolean flag to specify the state of the staging distribution when it's created. When you set this value to <code>True</code>, the staging distribution is enabled. When you set this value to <code>False</code>, the staging distribution is disabled.</p> <p>If you omit this field, the default value is <code>True</code>.</p>",
        }),
      ]),
    ),
  },
  { ref: 'CopyDistributionRequest' },
)

export type CopyDistributionRequest = Static<typeof CopyDistributionRequestSchema>

export const CreateCachePolicyRequestSchema = Type.Object(
  {
    CachePolicyConfig: Type.Intersect([
      CachePolicyConfigSchema,
      Type.Any({ description: 'A cache policy configuration.' }),
    ]),
  },
  { ref: 'CreateCachePolicyRequest' },
)

export type CreateCachePolicyRequest = Static<typeof CreateCachePolicyRequestSchema>

export const CreateCloudFrontOriginAccessIdentityRequestSchema = Type.Object(
  {
    CloudFrontOriginAccessIdentityConfig: Type.Intersect([
      CloudFrontOriginAccessIdentityConfigSchema,
      Type.Any({ description: 'The current configuration information for the identity.' }),
    ]),
  },
  {
    ref: 'CreateCloudFrontOriginAccessIdentityRequest',
    description:
      'The request to create a new origin access identity (OAI). An origin access identity is a special CloudFront user that you can associate with Amazon S3 origins, so that you can secure all or just some of your Amazon S3 content. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html"> Restricting Access to Amazon S3 Content by Using an Origin Access Identity</a> in the <i>Amazon CloudFront Developer Guide</i>.',
  },
)

export type CreateCloudFrontOriginAccessIdentityRequest = Static<
  typeof CreateCloudFrontOriginAccessIdentityRequestSchema
>

export const CreateContinuousDeploymentPolicyRequestSchema = Type.Object(
  {
    ContinuousDeploymentPolicyConfig: Type.Intersect([
      ContinuousDeploymentPolicyConfigSchema,
      Type.Any({ description: 'Contains the configuration for a continuous deployment policy.' }),
    ]),
  },
  { ref: 'CreateContinuousDeploymentPolicyRequest' },
)

export type CreateContinuousDeploymentPolicyRequest = Static<
  typeof CreateContinuousDeploymentPolicyRequestSchema
>

export const CreateDistributionRequestSchema = Type.Object(
  {
    DistributionConfig: Type.Intersect([
      DistributionConfigSchema,
      Type.Any({ description: "The distribution's configuration information." }),
    ]),
  },
  { ref: 'CreateDistributionRequest', description: 'The request to create a new distribution.' },
)

export type CreateDistributionRequest = Static<typeof CreateDistributionRequestSchema>

export const DistributionConfigWithTagsSchema = Type.Object(
  {
    DistributionConfig: Type.Intersect([
      DistributionConfigSchema,
      Type.Any({ description: 'A distribution configuration.' }),
    ]),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description: 'A complex type that contains zero or more <code>Tag</code> elements.',
      }),
    ]),
  },
  {
    ref: 'DistributionConfigWithTags',
    description:
      'A distribution Configuration and a list of tags to be associated with the distribution.',
  },
)

export type DistributionConfigWithTags = Static<typeof DistributionConfigWithTagsSchema>

export const CreateDistributionWithTagsRequestSchema = Type.Object(
  {
    DistributionConfigWithTags: Type.Intersect([
      DistributionConfigWithTagsSchema,
      Type.Any({ description: "The distribution's configuration information." }),
    ]),
  },
  {
    ref: 'CreateDistributionWithTagsRequest',
    description: 'The request to create a new distribution with tags.',
  },
)

export type CreateDistributionWithTagsRequest = Static<
  typeof CreateDistributionWithTagsRequestSchema
>

export const CreateFieldLevelEncryptionConfigRequestSchema = Type.Object(
  {
    FieldLevelEncryptionConfig: Type.Intersect([
      FieldLevelEncryptionConfigSchema,
      Type.Any({
        description: 'The request to create a new field-level encryption configuration.',
      }),
    ]),
  },
  { ref: 'CreateFieldLevelEncryptionConfigRequest' },
)

export type CreateFieldLevelEncryptionConfigRequest = Static<
  typeof CreateFieldLevelEncryptionConfigRequestSchema
>

export const CreateFieldLevelEncryptionProfileRequestSchema = Type.Object(
  {
    FieldLevelEncryptionProfileConfig: Type.Intersect([
      FieldLevelEncryptionProfileConfigSchema,
      Type.Any({ description: 'The request to create a field-level encryption profile.' }),
    ]),
  },
  { ref: 'CreateFieldLevelEncryptionProfileRequest' },
)

export type CreateFieldLevelEncryptionProfileRequest = Static<
  typeof CreateFieldLevelEncryptionProfileRequestSchema
>

export const CreateFunctionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      FunctionNameSchema,
      Type.Any({ description: 'A name to identify the function.' }),
    ]),
    FunctionConfig: Type.Intersect([
      FunctionConfigSchema,
      Type.Any({
        description:
          "Configuration information about the function, including an optional comment and the function's runtime.",
      }),
    ]),
    FunctionCode: Type.Intersect([
      FunctionBlobSchema,
      Type.Any({
        description:
          'The function code. For more information about writing a CloudFront function, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/writing-function-code.html">Writing function code for CloudFront Functions</a> in the <i>Amazon CloudFront Developer Guide</i>.',
      }),
    ]),
  },
  { ref: 'CreateFunctionRequest' },
)

export type CreateFunctionRequest = Static<typeof CreateFunctionRequestSchema>

export const CreateInvalidationRequestSchema = Type.Object(
  {
    InvalidationBatch: Type.Intersect([
      InvalidationBatchSchema,
      Type.Any({ description: 'The batch information for the invalidation.' }),
    ]),
  },
  { ref: 'CreateInvalidationRequest', description: 'The request to create an invalidation.' },
)

export type CreateInvalidationRequest = Static<typeof CreateInvalidationRequestSchema>

export const CreateKeyGroupRequestSchema = Type.Object(
  {
    KeyGroupConfig: Type.Intersect([
      KeyGroupConfigSchema,
      Type.Any({ description: 'A key group configuration.' }),
    ]),
  },
  { ref: 'CreateKeyGroupRequest' },
)

export type CreateKeyGroupRequest = Static<typeof CreateKeyGroupRequestSchema>

export const CreateMonitoringSubscriptionRequestSchema = Type.Object(
  {
    MonitoringSubscription: Type.Intersect([
      MonitoringSubscriptionSchema,
      Type.Any({
        description:
          'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
      }),
    ]),
  },
  { ref: 'CreateMonitoringSubscriptionRequest' },
)

export type CreateMonitoringSubscriptionRequest = Static<
  typeof CreateMonitoringSubscriptionRequestSchema
>

export const CreateOriginAccessControlRequestSchema = Type.Object(
  {
    OriginAccessControlConfig: Type.Intersect([
      OriginAccessControlConfigSchema,
      Type.Any({ description: 'Contains the origin access control.' }),
    ]),
  },
  { ref: 'CreateOriginAccessControlRequest' },
)

export type CreateOriginAccessControlRequest = Static<typeof CreateOriginAccessControlRequestSchema>

export const CreateOriginRequestPolicyRequestSchema = Type.Object(
  {
    OriginRequestPolicyConfig: Type.Intersect([
      OriginRequestPolicyConfigSchema,
      Type.Any({ description: 'An origin request policy configuration.' }),
    ]),
  },
  { ref: 'CreateOriginRequestPolicyRequest' },
)

export type CreateOriginRequestPolicyRequest = Static<typeof CreateOriginRequestPolicyRequestSchema>

export const CreatePublicKeyRequestSchema = Type.Object(
  {
    PublicKeyConfig: Type.Intersect([
      PublicKeyConfigSchema,
      Type.Any({ description: 'A CloudFront public key configuration.' }),
    ]),
  },
  { ref: 'CreatePublicKeyRequest' },
)

export type CreatePublicKeyRequest = Static<typeof CreatePublicKeyRequestSchema>

export const CreateRealtimeLogConfigRequestSchema = Type.Object(
  {
    EndPoints: Type.Intersect([
      EndPointListSchema,
      Type.Any({
        description:
          'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
      }),
    ]),
    Fields: Type.Intersect([
      FieldListSchema,
      Type.Any({
        description:
          '<p>A list of fields to include in each real-time log record.</p> <p>For more information about fields, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields">Real-time log configuration fields</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
      }),
    ]),
    Name: Type.Intersect([
      StringSchema,
      Type.Any({ description: 'A unique name to identify this real-time log configuration.' }),
    ]),
    SamplingRate: Type.Intersect([
      LongSchema,
      Type.Any({
        description:
          'The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. You must provide an integer between 1 and 100, inclusive.',
      }),
    ]),
  },
  { ref: 'CreateRealtimeLogConfigRequest' },
)

export type CreateRealtimeLogConfigRequest = Static<typeof CreateRealtimeLogConfigRequestSchema>

export const CreateResponseHeadersPolicyRequestSchema = Type.Object(
  {
    ResponseHeadersPolicyConfig: Type.Intersect([
      ResponseHeadersPolicyConfigSchema,
      Type.Any({
        description:
          'Contains metadata about the response headers policy, and a set of configurations that specify the HTTP headers.',
      }),
    ]),
  },
  { ref: 'CreateResponseHeadersPolicyRequest' },
)

export type CreateResponseHeadersPolicyRequest = Static<
  typeof CreateResponseHeadersPolicyRequestSchema
>

export const CreateStreamingDistributionRequestSchema = Type.Object(
  {
    StreamingDistributionConfig: Type.Intersect([
      StreamingDistributionConfigSchema,
      Type.Any({ description: "The streaming distribution's configuration information." }),
    ]),
  },
  {
    ref: 'CreateStreamingDistributionRequest',
    description: 'The request to create a new streaming distribution.',
  },
)

export type CreateStreamingDistributionRequest = Static<
  typeof CreateStreamingDistributionRequestSchema
>

export const StreamingDistributionConfigWithTagsSchema = Type.Object(
  {
    StreamingDistributionConfig: Type.Intersect([
      StreamingDistributionConfigSchema,
      Type.Any({ description: 'A streaming distribution Configuration.' }),
    ]),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description: 'A complex type that contains zero or more <code>Tag</code> elements.',
      }),
    ]),
  },
  {
    ref: 'StreamingDistributionConfigWithTags',
    description:
      'A streaming distribution Configuration and a list of tags to be associated with the streaming distribution.',
  },
)

export type StreamingDistributionConfigWithTags = Static<
  typeof StreamingDistributionConfigWithTagsSchema
>

export const CreateStreamingDistributionWithTagsRequestSchema = Type.Object(
  {
    StreamingDistributionConfigWithTags: Type.Intersect([
      StreamingDistributionConfigWithTagsSchema,
      Type.Any({ description: "The streaming distribution's configuration information." }),
    ]),
  },
  {
    ref: 'CreateStreamingDistributionWithTagsRequest',
    description: 'The request to create a new streaming distribution with tags.',
  },
)

export type CreateStreamingDistributionWithTagsRequest = Static<
  typeof CreateStreamingDistributionWithTagsRequestSchema
>

export const DeleteCachePolicyRequestSchema = Type.Object({}, { ref: 'DeleteCachePolicyRequest' })

export type DeleteCachePolicyRequest = Static<typeof DeleteCachePolicyRequestSchema>

export const DeleteCloudFrontOriginAccessIdentityRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteCloudFrontOriginAccessIdentityRequest',
    description: 'Deletes a origin access identity.',
  },
)

export type DeleteCloudFrontOriginAccessIdentityRequest = Static<
  typeof DeleteCloudFrontOriginAccessIdentityRequestSchema
>

export const DeleteContinuousDeploymentPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteContinuousDeploymentPolicyRequest' },
)

export type DeleteContinuousDeploymentPolicyRequest = Static<
  typeof DeleteContinuousDeploymentPolicyRequestSchema
>

export const DeleteDistributionRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteDistributionRequest',
    description:
      '<p>This action deletes a web distribution. To delete a web distribution using the CloudFront API, perform the following steps.</p> <p> <b>To delete a web distribution using the CloudFront API:</b> </p> <ol> <li> <p>Disable the web distribution</p> </li> <li> <p>Submit a <code>GET Distribution Config</code> request to get the current configuration and the <code>Etag</code> header for the distribution.</p> </li> <li> <p>Update the XML document that was returned in the response to your <code>GET Distribution Config</code> request to change the value of <code>Enabled</code> to <code>false</code>.</p> </li> <li> <p>Submit a <code>PUT Distribution Config</code> request to update the configuration for your distribution. In the request body, include the XML document that you updated in Step 3. Set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Distribution Config</code> request in Step 2.</p> </li> <li> <p>Review the response to the <code>PUT Distribution Config</code> request to confirm that the distribution was successfully disabled.</p> </li> <li> <p>Submit a <code>GET Distribution</code> request to confirm that your changes have propagated. When propagation is complete, the value of <code>Status</code> is <code>Deployed</code>.</p> </li> <li> <p>Submit a <code>DELETE Distribution</code> request. Set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Distribution Config</code> request in Step 6.</p> </li> <li> <p>Review the response to your <code>DELETE Distribution</code> request to confirm that the distribution was successfully deleted.</p> </li> </ol> <p>For information about deleting a distribution using the CloudFront console, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowToDeleteDistribution.html">Deleting a Distribution</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export type DeleteDistributionRequest = Static<typeof DeleteDistributionRequestSchema>

export const DeleteFieldLevelEncryptionConfigRequestSchema = Type.Object(
  {},
  { ref: 'DeleteFieldLevelEncryptionConfigRequest' },
)

export type DeleteFieldLevelEncryptionConfigRequest = Static<
  typeof DeleteFieldLevelEncryptionConfigRequestSchema
>

export const DeleteFieldLevelEncryptionProfileRequestSchema = Type.Object(
  {},
  { ref: 'DeleteFieldLevelEncryptionProfileRequest' },
)

export type DeleteFieldLevelEncryptionProfileRequest = Static<
  typeof DeleteFieldLevelEncryptionProfileRequestSchema
>

export const DeleteFunctionRequestSchema = Type.Object({}, { ref: 'DeleteFunctionRequest' })

export type DeleteFunctionRequest = Static<typeof DeleteFunctionRequestSchema>

export const DeleteKeyGroupRequestSchema = Type.Object({}, { ref: 'DeleteKeyGroupRequest' })

export type DeleteKeyGroupRequest = Static<typeof DeleteKeyGroupRequestSchema>

export const DeleteMonitoringSubscriptionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteMonitoringSubscriptionRequest' },
)

export type DeleteMonitoringSubscriptionRequest = Static<
  typeof DeleteMonitoringSubscriptionRequestSchema
>

export const DeleteOriginAccessControlRequestSchema = Type.Object(
  {},
  { ref: 'DeleteOriginAccessControlRequest' },
)

export type DeleteOriginAccessControlRequest = Static<typeof DeleteOriginAccessControlRequestSchema>

export const DeleteOriginRequestPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteOriginRequestPolicyRequest' },
)

export type DeleteOriginRequestPolicyRequest = Static<typeof DeleteOriginRequestPolicyRequestSchema>

export const DeletePublicKeyRequestSchema = Type.Object({}, { ref: 'DeletePublicKeyRequest' })

export type DeletePublicKeyRequest = Static<typeof DeletePublicKeyRequestSchema>

export const DeleteRealtimeLogConfigRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the real-time log configuration to delete.' }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the real-time log configuration to delete.',
        }),
      ]),
    ),
  },
  { ref: 'DeleteRealtimeLogConfigRequest' },
)

export type DeleteRealtimeLogConfigRequest = Static<typeof DeleteRealtimeLogConfigRequestSchema>

export const DeleteResponseHeadersPolicyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteResponseHeadersPolicyRequest' },
)

export type DeleteResponseHeadersPolicyRequest = Static<
  typeof DeleteResponseHeadersPolicyRequestSchema
>

export const DeleteStreamingDistributionRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteStreamingDistributionRequest',
    description: 'The request to delete a streaming distribution.',
  },
)

export type DeleteStreamingDistributionRequest = Static<
  typeof DeleteStreamingDistributionRequestSchema
>

export const DescribeFunctionRequestSchema = Type.Object({}, { ref: 'DescribeFunctionRequest' })

export type DescribeFunctionRequest = Static<typeof DescribeFunctionRequestSchema>

export const FunctionEventObjectSchema = Type.String({
  ref: 'FunctionEventObject',
  maxLength: 40960,
})

export type FunctionEventObject = Static<typeof FunctionEventObjectSchema>

export const GetCachePolicyConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetCachePolicyConfigRequest' },
)

export type GetCachePolicyConfigRequest = Static<typeof GetCachePolicyConfigRequestSchema>

export const GetCachePolicyRequestSchema = Type.Object({}, { ref: 'GetCachePolicyRequest' })

export type GetCachePolicyRequest = Static<typeof GetCachePolicyRequestSchema>

export const GetCloudFrontOriginAccessIdentityConfigRequestSchema = Type.Object(
  {},
  {
    ref: 'GetCloudFrontOriginAccessIdentityConfigRequest',
    description:
      'The origin access identity\'s configuration information. For more information, see <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CloudFrontOriginAccessIdentityConfig.html">CloudFrontOriginAccessIdentityConfig</a>.',
  },
)

export type GetCloudFrontOriginAccessIdentityConfigRequest = Static<
  typeof GetCloudFrontOriginAccessIdentityConfigRequestSchema
>

export const GetCloudFrontOriginAccessIdentityRequestSchema = Type.Object(
  {},
  {
    ref: 'GetCloudFrontOriginAccessIdentityRequest',
    description: "The request to get an origin access identity's information.",
  },
)

export type GetCloudFrontOriginAccessIdentityRequest = Static<
  typeof GetCloudFrontOriginAccessIdentityRequestSchema
>

export const GetContinuousDeploymentPolicyConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetContinuousDeploymentPolicyConfigRequest' },
)

export type GetContinuousDeploymentPolicyConfigRequest = Static<
  typeof GetContinuousDeploymentPolicyConfigRequestSchema
>

export const GetContinuousDeploymentPolicyRequestSchema = Type.Object(
  {},
  { ref: 'GetContinuousDeploymentPolicyRequest' },
)

export type GetContinuousDeploymentPolicyRequest = Static<
  typeof GetContinuousDeploymentPolicyRequestSchema
>

export const GetDistributionConfigRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDistributionConfigRequest',
    description: 'The request to get a distribution configuration.',
  },
)

export type GetDistributionConfigRequest = Static<typeof GetDistributionConfigRequestSchema>

export const GetDistributionRequestSchema = Type.Object(
  {},
  {
    ref: 'GetDistributionRequest',
    description: "The request to get a distribution's information.",
  },
)

export type GetDistributionRequest = Static<typeof GetDistributionRequestSchema>

export const GetFieldLevelEncryptionConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetFieldLevelEncryptionConfigRequest' },
)

export type GetFieldLevelEncryptionConfigRequest = Static<
  typeof GetFieldLevelEncryptionConfigRequestSchema
>

export const GetFieldLevelEncryptionProfileConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetFieldLevelEncryptionProfileConfigRequest' },
)

export type GetFieldLevelEncryptionProfileConfigRequest = Static<
  typeof GetFieldLevelEncryptionProfileConfigRequestSchema
>

export const GetFieldLevelEncryptionProfileRequestSchema = Type.Object(
  {},
  { ref: 'GetFieldLevelEncryptionProfileRequest' },
)

export type GetFieldLevelEncryptionProfileRequest = Static<
  typeof GetFieldLevelEncryptionProfileRequestSchema
>

export const GetFieldLevelEncryptionRequestSchema = Type.Object(
  {},
  { ref: 'GetFieldLevelEncryptionRequest' },
)

export type GetFieldLevelEncryptionRequest = Static<typeof GetFieldLevelEncryptionRequestSchema>

export const GetFunctionRequestSchema = Type.Object({}, { ref: 'GetFunctionRequest' })

export type GetFunctionRequest = Static<typeof GetFunctionRequestSchema>

export const GetInvalidationRequestSchema = Type.Object(
  {},
  {
    ref: 'GetInvalidationRequest',
    description: "The request to get an invalidation's information.",
  },
)

export type GetInvalidationRequest = Static<typeof GetInvalidationRequestSchema>

export const GetKeyGroupConfigRequestSchema = Type.Object({}, { ref: 'GetKeyGroupConfigRequest' })

export type GetKeyGroupConfigRequest = Static<typeof GetKeyGroupConfigRequestSchema>

export const GetKeyGroupRequestSchema = Type.Object({}, { ref: 'GetKeyGroupRequest' })

export type GetKeyGroupRequest = Static<typeof GetKeyGroupRequestSchema>

export const GetMonitoringSubscriptionRequestSchema = Type.Object(
  {},
  { ref: 'GetMonitoringSubscriptionRequest' },
)

export type GetMonitoringSubscriptionRequest = Static<typeof GetMonitoringSubscriptionRequestSchema>

export const GetOriginAccessControlConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetOriginAccessControlConfigRequest' },
)

export type GetOriginAccessControlConfigRequest = Static<
  typeof GetOriginAccessControlConfigRequestSchema
>

export const GetOriginAccessControlRequestSchema = Type.Object(
  {},
  { ref: 'GetOriginAccessControlRequest' },
)

export type GetOriginAccessControlRequest = Static<typeof GetOriginAccessControlRequestSchema>

export const GetOriginRequestPolicyConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetOriginRequestPolicyConfigRequest' },
)

export type GetOriginRequestPolicyConfigRequest = Static<
  typeof GetOriginRequestPolicyConfigRequestSchema
>

export const GetOriginRequestPolicyRequestSchema = Type.Object(
  {},
  { ref: 'GetOriginRequestPolicyRequest' },
)

export type GetOriginRequestPolicyRequest = Static<typeof GetOriginRequestPolicyRequestSchema>

export const GetPublicKeyConfigRequestSchema = Type.Object({}, { ref: 'GetPublicKeyConfigRequest' })

export type GetPublicKeyConfigRequest = Static<typeof GetPublicKeyConfigRequestSchema>

export const GetPublicKeyRequestSchema = Type.Object({}, { ref: 'GetPublicKeyRequest' })

export type GetPublicKeyRequest = Static<typeof GetPublicKeyRequestSchema>

export const GetRealtimeLogConfigRequestSchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name of the real-time log configuration to get.' }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the real-time log configuration to get.',
        }),
      ]),
    ),
  },
  { ref: 'GetRealtimeLogConfigRequest' },
)

export type GetRealtimeLogConfigRequest = Static<typeof GetRealtimeLogConfigRequestSchema>

export const GetResponseHeadersPolicyConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetResponseHeadersPolicyConfigRequest' },
)

export type GetResponseHeadersPolicyConfigRequest = Static<
  typeof GetResponseHeadersPolicyConfigRequestSchema
>

export const GetResponseHeadersPolicyRequestSchema = Type.Object(
  {},
  { ref: 'GetResponseHeadersPolicyRequest' },
)

export type GetResponseHeadersPolicyRequest = Static<typeof GetResponseHeadersPolicyRequestSchema>

export const GetStreamingDistributionConfigRequestSchema = Type.Object(
  {},
  {
    ref: 'GetStreamingDistributionConfigRequest',
    description: 'To request to get a streaming distribution configuration.',
  },
)

export type GetStreamingDistributionConfigRequest = Static<
  typeof GetStreamingDistributionConfigRequestSchema
>

export const GetStreamingDistributionRequestSchema = Type.Object(
  {},
  {
    ref: 'GetStreamingDistributionRequest',
    description: "The request to get a streaming distribution's information.",
  },
)

export type GetStreamingDistributionRequest = Static<typeof GetStreamingDistributionRequestSchema>

export const ListCachePoliciesRequestSchema = Type.Object({}, { ref: 'ListCachePoliciesRequest' })

export type ListCachePoliciesRequest = Static<typeof ListCachePoliciesRequestSchema>

export const ListCloudFrontOriginAccessIdentitiesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListCloudFrontOriginAccessIdentitiesRequest',
    description: 'The request to list origin access identities.',
  },
)

export type ListCloudFrontOriginAccessIdentitiesRequest = Static<
  typeof ListCloudFrontOriginAccessIdentitiesRequestSchema
>

export const DistributionIdStringSchema = Type.String({
  ref: 'distributionIdString',
  maxLength: 25,
})

export type DistributionIdString = Static<typeof DistributionIdStringSchema>

export const AliasStringSchema = Type.String({ ref: 'aliasString', maxLength: 253 })

export type AliasString = Static<typeof AliasStringSchema>

export const ListConflictingAliasesMaxItemsIntegerSchema = Type.Integer({
  ref: 'listConflictingAliasesMaxItemsInteger',
  maximum: 100,
})

export type ListConflictingAliasesMaxItemsInteger = Static<
  typeof ListConflictingAliasesMaxItemsIntegerSchema
>

export const ListConflictingAliasesRequestSchema = Type.Object(
  {},
  { ref: 'ListConflictingAliasesRequest' },
)

export type ListConflictingAliasesRequest = Static<typeof ListConflictingAliasesRequestSchema>

export const ListContinuousDeploymentPoliciesRequestSchema = Type.Object(
  {},
  { ref: 'ListContinuousDeploymentPoliciesRequest' },
)

export type ListContinuousDeploymentPoliciesRequest = Static<
  typeof ListContinuousDeploymentPoliciesRequestSchema
>

export const ListDistributionsByCachePolicyIdRequestSchema = Type.Object(
  {},
  { ref: 'ListDistributionsByCachePolicyIdRequest' },
)

export type ListDistributionsByCachePolicyIdRequest = Static<
  typeof ListDistributionsByCachePolicyIdRequestSchema
>

export const ListDistributionsByKeyGroupRequestSchema = Type.Object(
  {},
  { ref: 'ListDistributionsByKeyGroupRequest' },
)

export type ListDistributionsByKeyGroupRequest = Static<
  typeof ListDistributionsByKeyGroupRequestSchema
>

export const ListDistributionsByOriginRequestPolicyIdRequestSchema = Type.Object(
  {},
  { ref: 'ListDistributionsByOriginRequestPolicyIdRequest' },
)

export type ListDistributionsByOriginRequestPolicyIdRequest = Static<
  typeof ListDistributionsByOriginRequestPolicyIdRequestSchema
>

export const ListDistributionsByRealtimeLogConfigRequestSchema = Type.Object(
  {
    Marker: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            "Use this field when paginating results to indicate where to begin in your list of distributions. The response includes distributions in the list that occur after the marker. To get the next page of the list, set this field's value to the value of <code>NextMarker</code> from the current page's response.",
        }),
      ]),
    ),
    MaxItems: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The maximum number of distributions that you want in the response.',
        }),
      ]),
    ),
    RealtimeLogConfigName: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The name of the real-time log configuration whose associated distributions you want to list.',
        }),
      ]),
    ),
    RealtimeLogConfigArn: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the real-time log configuration whose associated distributions you want to list.',
        }),
      ]),
    ),
  },
  { ref: 'ListDistributionsByRealtimeLogConfigRequest' },
)

export type ListDistributionsByRealtimeLogConfigRequest = Static<
  typeof ListDistributionsByRealtimeLogConfigRequestSchema
>

export const ListDistributionsByResponseHeadersPolicyIdRequestSchema = Type.Object(
  {},
  { ref: 'ListDistributionsByResponseHeadersPolicyIdRequest' },
)

export type ListDistributionsByResponseHeadersPolicyIdRequest = Static<
  typeof ListDistributionsByResponseHeadersPolicyIdRequestSchema
>

export const ListDistributionsByWebACLIdRequestSchema = Type.Object(
  {},
  {
    ref: 'ListDistributionsByWebACLIdRequest',
    description:
      'The request to list distributions that are associated with a specified WAF web ACL.',
  },
)

export type ListDistributionsByWebACLIdRequest = Static<
  typeof ListDistributionsByWebACLIdRequestSchema
>

export const ListDistributionsRequestSchema = Type.Object(
  {},
  { ref: 'ListDistributionsRequest', description: 'The request to list your distributions.' },
)

export type ListDistributionsRequest = Static<typeof ListDistributionsRequestSchema>

export const ListFieldLevelEncryptionConfigsRequestSchema = Type.Object(
  {},
  { ref: 'ListFieldLevelEncryptionConfigsRequest' },
)

export type ListFieldLevelEncryptionConfigsRequest = Static<
  typeof ListFieldLevelEncryptionConfigsRequestSchema
>

export const ListFieldLevelEncryptionProfilesRequestSchema = Type.Object(
  {},
  { ref: 'ListFieldLevelEncryptionProfilesRequest' },
)

export type ListFieldLevelEncryptionProfilesRequest = Static<
  typeof ListFieldLevelEncryptionProfilesRequestSchema
>

export const ListFunctionsRequestSchema = Type.Object({}, { ref: 'ListFunctionsRequest' })

export type ListFunctionsRequest = Static<typeof ListFunctionsRequestSchema>

export const ListInvalidationsRequestSchema = Type.Object(
  {},
  { ref: 'ListInvalidationsRequest', description: 'The request to list invalidations.' },
)

export type ListInvalidationsRequest = Static<typeof ListInvalidationsRequestSchema>

export const ListKeyGroupsRequestSchema = Type.Object({}, { ref: 'ListKeyGroupsRequest' })

export type ListKeyGroupsRequest = Static<typeof ListKeyGroupsRequestSchema>

export const ListOriginAccessControlsRequestSchema = Type.Object(
  {},
  { ref: 'ListOriginAccessControlsRequest' },
)

export type ListOriginAccessControlsRequest = Static<typeof ListOriginAccessControlsRequestSchema>

export const ListOriginRequestPoliciesRequestSchema = Type.Object(
  {},
  { ref: 'ListOriginRequestPoliciesRequest' },
)

export type ListOriginRequestPoliciesRequest = Static<typeof ListOriginRequestPoliciesRequestSchema>

export const ListPublicKeysRequestSchema = Type.Object({}, { ref: 'ListPublicKeysRequest' })

export type ListPublicKeysRequest = Static<typeof ListPublicKeysRequestSchema>

export const ListRealtimeLogConfigsRequestSchema = Type.Object(
  {},
  { ref: 'ListRealtimeLogConfigsRequest' },
)

export type ListRealtimeLogConfigsRequest = Static<typeof ListRealtimeLogConfigsRequestSchema>

export const ListResponseHeadersPoliciesRequestSchema = Type.Object(
  {},
  { ref: 'ListResponseHeadersPoliciesRequest' },
)

export type ListResponseHeadersPoliciesRequest = Static<
  typeof ListResponseHeadersPoliciesRequestSchema
>

export const ListStreamingDistributionsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListStreamingDistributionsRequest',
    description: 'The request to list your streaming distributions.',
  },
)

export type ListStreamingDistributionsRequest = Static<
  typeof ListStreamingDistributionsRequestSchema
>

export const ResourceARNSchema = Type.String({
  ref: 'ResourceARN',
  pattern: 'arn:aws(-cn)?:cloudfront::[0-9]+:.*',
})

export type ResourceARN = Static<typeof ResourceARNSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  {
    ref: 'ListTagsForResourceRequest',
    description: 'The request to list tags for a CloudFront resource.',
  },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const PublishFunctionRequestSchema = Type.Object({}, { ref: 'PublishFunctionRequest' })

export type PublishFunctionRequest = Static<typeof PublishFunctionRequestSchema>

export const TagKeysSchema = Type.Object(
  {
    Items: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({ description: 'A complex type that contains <code>Tag</code> key elements.' }),
      ]),
    ),
  },
  {
    ref: 'TagKeys',
    description: 'A complex type that contains zero or more <code>Tag</code> elements.',
  },
)

export type TagKeys = Static<typeof TagKeysSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description: 'A complex type that contains zero or more <code>Tag</code> elements.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest', description: 'The request to add tags to a CloudFront resource.' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const TestFunctionRequestSchema = Type.Object(
  {
    Stage: Type.Optional(
      Type.Intersect([
        FunctionStageSchema,
        Type.Any({
          description:
            'The stage of the function that you are testing, either <code>DEVELOPMENT</code> or <code>LIVE</code>.',
        }),
      ]),
    ),
    EventObject: Type.Intersect([
      FunctionEventObjectSchema,
      Type.Any({
        description:
          'The event object to test the function with. For more information about the structure of the event object, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/managing-functions.html#test-function">Testing functions</a> in the <i>Amazon CloudFront Developer Guide</i>.',
      }),
    ]),
  },
  { ref: 'TestFunctionRequest' },
)

export type TestFunctionRequest = Static<typeof TestFunctionRequestSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    TagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({
        description: 'A complex type that contains zero or more <code>Tag</code> key elements.',
      }),
    ]),
  },
  {
    ref: 'UntagResourceRequest',
    description: 'The request to remove tags from a CloudFront resource.',
  },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateCachePolicyRequestSchema = Type.Object(
  {
    CachePolicyConfig: Type.Intersect([
      CachePolicyConfigSchema,
      Type.Any({ description: 'A cache policy configuration.' }),
    ]),
  },
  { ref: 'UpdateCachePolicyRequest' },
)

export type UpdateCachePolicyRequest = Static<typeof UpdateCachePolicyRequestSchema>

export const UpdateCloudFrontOriginAccessIdentityRequestSchema = Type.Object(
  {
    CloudFrontOriginAccessIdentityConfig: Type.Intersect([
      CloudFrontOriginAccessIdentityConfigSchema,
      Type.Any({ description: "The identity's configuration information." }),
    ]),
  },
  {
    ref: 'UpdateCloudFrontOriginAccessIdentityRequest',
    description: 'The request to update an origin access identity.',
  },
)

export type UpdateCloudFrontOriginAccessIdentityRequest = Static<
  typeof UpdateCloudFrontOriginAccessIdentityRequestSchema
>

export const UpdateContinuousDeploymentPolicyRequestSchema = Type.Object(
  {
    ContinuousDeploymentPolicyConfig: Type.Intersect([
      ContinuousDeploymentPolicyConfigSchema,
      Type.Any({ description: 'The continuous deployment policy configuration.' }),
    ]),
  },
  { ref: 'UpdateContinuousDeploymentPolicyRequest' },
)

export type UpdateContinuousDeploymentPolicyRequest = Static<
  typeof UpdateContinuousDeploymentPolicyRequestSchema
>

export const UpdateDistributionRequestSchema = Type.Object(
  {
    DistributionConfig: Type.Intersect([
      DistributionConfigSchema,
      Type.Any({ description: "The distribution's configuration information." }),
    ]),
  },
  { ref: 'UpdateDistributionRequest', description: 'The request to update a distribution.' },
)

export type UpdateDistributionRequest = Static<typeof UpdateDistributionRequestSchema>

export const UpdateDistributionWithStagingConfigRequestSchema = Type.Object(
  {},
  { ref: 'UpdateDistributionWithStagingConfigRequest' },
)

export type UpdateDistributionWithStagingConfigRequest = Static<
  typeof UpdateDistributionWithStagingConfigRequestSchema
>

export const UpdateFieldLevelEncryptionConfigRequestSchema = Type.Object(
  {
    FieldLevelEncryptionConfig: Type.Intersect([
      FieldLevelEncryptionConfigSchema,
      Type.Any({ description: 'Request to update a field-level encryption configuration.' }),
    ]),
  },
  { ref: 'UpdateFieldLevelEncryptionConfigRequest' },
)

export type UpdateFieldLevelEncryptionConfigRequest = Static<
  typeof UpdateFieldLevelEncryptionConfigRequestSchema
>

export const UpdateFieldLevelEncryptionProfileRequestSchema = Type.Object(
  {
    FieldLevelEncryptionProfileConfig: Type.Intersect([
      FieldLevelEncryptionProfileConfigSchema,
      Type.Any({ description: 'Request to update a field-level encryption profile.' }),
    ]),
  },
  { ref: 'UpdateFieldLevelEncryptionProfileRequest' },
)

export type UpdateFieldLevelEncryptionProfileRequest = Static<
  typeof UpdateFieldLevelEncryptionProfileRequestSchema
>

export const UpdateFunctionRequestSchema = Type.Object(
  {
    FunctionConfig: Type.Intersect([
      FunctionConfigSchema,
      Type.Any({ description: 'Configuration information about the function.' }),
    ]),
    FunctionCode: Type.Intersect([
      FunctionBlobSchema,
      Type.Any({
        description:
          'The function code. For more information about writing a CloudFront function, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/writing-function-code.html">Writing function code for CloudFront Functions</a> in the <i>Amazon CloudFront Developer Guide</i>.',
      }),
    ]),
  },
  { ref: 'UpdateFunctionRequest' },
)

export type UpdateFunctionRequest = Static<typeof UpdateFunctionRequestSchema>

export const UpdateKeyGroupRequestSchema = Type.Object(
  {
    KeyGroupConfig: Type.Intersect([
      KeyGroupConfigSchema,
      Type.Any({ description: 'The key group configuration.' }),
    ]),
  },
  { ref: 'UpdateKeyGroupRequest' },
)

export type UpdateKeyGroupRequest = Static<typeof UpdateKeyGroupRequestSchema>

export const UpdateOriginAccessControlRequestSchema = Type.Object(
  {
    OriginAccessControlConfig: Type.Intersect([
      OriginAccessControlConfigSchema,
      Type.Any({ description: 'An origin access control.' }),
    ]),
  },
  { ref: 'UpdateOriginAccessControlRequest' },
)

export type UpdateOriginAccessControlRequest = Static<typeof UpdateOriginAccessControlRequestSchema>

export const UpdateOriginRequestPolicyRequestSchema = Type.Object(
  {
    OriginRequestPolicyConfig: Type.Intersect([
      OriginRequestPolicyConfigSchema,
      Type.Any({ description: 'An origin request policy configuration.' }),
    ]),
  },
  { ref: 'UpdateOriginRequestPolicyRequest' },
)

export type UpdateOriginRequestPolicyRequest = Static<typeof UpdateOriginRequestPolicyRequestSchema>

export const UpdatePublicKeyRequestSchema = Type.Object(
  {
    PublicKeyConfig: Type.Intersect([
      PublicKeyConfigSchema,
      Type.Any({ description: 'A public key configuration.' }),
    ]),
  },
  { ref: 'UpdatePublicKeyRequest' },
)

export type UpdatePublicKeyRequest = Static<typeof UpdatePublicKeyRequestSchema>

export const UpdateRealtimeLogConfigRequestSchema = Type.Object(
  {
    EndPoints: Type.Optional(
      Type.Intersect([
        EndPointListSchema,
        Type.Any({
          description:
            'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
        }),
      ]),
    ),
    Fields: Type.Optional(
      Type.Intersect([
        FieldListSchema,
        Type.Any({
          description:
            '<p>A list of fields to include in each real-time log record.</p> <p>For more information about fields, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields">Real-time log configuration fields</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({ description: 'The name for this real-time log configuration.' }),
      ]),
    ),
    ARN: Type.Optional(
      Type.Intersect([
        StringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) for this real-time log configuration.',
        }),
      ]),
    ),
    SamplingRate: Type.Optional(
      Type.Intersect([
        LongSchema,
        Type.Any({
          description:
            'The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. You must provide an integer between 1 and 100, inclusive.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateRealtimeLogConfigRequest' },
)

export type UpdateRealtimeLogConfigRequest = Static<typeof UpdateRealtimeLogConfigRequestSchema>

export const UpdateResponseHeadersPolicyRequestSchema = Type.Object(
  {
    ResponseHeadersPolicyConfig: Type.Intersect([
      ResponseHeadersPolicyConfigSchema,
      Type.Any({ description: 'A response headers policy configuration.' }),
    ]),
  },
  { ref: 'UpdateResponseHeadersPolicyRequest' },
)

export type UpdateResponseHeadersPolicyRequest = Static<
  typeof UpdateResponseHeadersPolicyRequestSchema
>

export const UpdateStreamingDistributionRequestSchema = Type.Object(
  {
    StreamingDistributionConfig: Type.Intersect([
      StreamingDistributionConfigSchema,
      Type.Any({ description: "The streaming distribution's configuration information." }),
    ]),
  },
  {
    ref: 'UpdateStreamingDistributionRequest',
    description: 'The request to update a streaming distribution.',
  },
)

export type UpdateStreamingDistributionRequest = Static<
  typeof UpdateStreamingDistributionRequestSchema
>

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
