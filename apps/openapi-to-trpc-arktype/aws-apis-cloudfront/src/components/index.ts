import { type } from 'arktype'

export const InvalidArgumentSchema = type('unknown')

export type InvalidArgumentSchema = typeof InvalidArgumentSchema.infer

export const NoSuchDistributionSchema = type('unknown')

export type NoSuchDistributionSchema = typeof NoSuchDistributionSchema.infer

export const TooManyDistributionCNAMEsSchema = type('unknown')

export type TooManyDistributionCNAMEsSchema = typeof TooManyDistributionCNAMEsSchema.infer

export const IllegalUpdateSchema = type('unknown')

export type IllegalUpdateSchema = typeof IllegalUpdateSchema.infer

export const AccessDeniedSchema = type('unknown')

export type AccessDeniedSchema = typeof AccessDeniedSchema.infer

export const StringSchema = type('string')

export type StringSchema = typeof StringSchema.infer

export const TimestampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimestampSchema = typeof TimestampSchema.infer

export const IntegerSchema = type('number.integer')

export type IntegerSchema = typeof IntegerSchema.infer

export const BooleanSchema = type('boolean')

export type BooleanSchema = typeof BooleanSchema.infer

export const KeyPairIdListSchema = type(type(StringSchema).and('unknown')).array()

export type KeyPairIdListSchema = typeof KeyPairIdListSchema.infer

export const KeyPairIdsSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of key pair identifiers in the list.'),
  ),
  'Items?': type(KeyPairIdListSchema).and(
    type('unknown').describe('A list of CloudFront key pair identifiers.'),
  ),
}).describe('A list of CloudFront key pair identifiers.')

export type KeyPairIdsSchema = typeof KeyPairIdsSchema.infer

export const SignerSchema = type({
  'AwsAccountNumber?': type(StringSchema).and(
    type('unknown').describe(
      'An Amazon Web Services account number that contains active CloudFront key pairs that CloudFront can use to verify the signatures of signed URLs and signed cookies. If the Amazon Web Services account that owns the key pairs is the same account that owns the CloudFront distribution, the value of this field is <code>self</code>.',
    ),
  ),
  'KeyPairIds?': type(KeyPairIdsSchema).and(
    type('unknown').describe('A list of CloudFront key pair identifiers.'),
  ),
}).describe(
  'A list of Amazon Web Services accounts and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
)

export type SignerSchema = typeof SignerSchema.infer

export const SignerListSchema = type(type(SignerSchema).and('unknown')).array()

export type SignerListSchema = typeof SignerListSchema.infer

export const ActiveTrustedSignersSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'This field is <code>true</code> if any of the Amazon Web Services accounts in the list are configured as trusted signers. If not, this field is <code>false</code>.',
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of Amazon Web Services accounts in the list.'),
  ),
  'Items?': type(SignerListSchema).and(
    type('unknown').describe(
      'A list of Amazon Web Services accounts and the identifiers of active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
    ),
  ),
}).describe(
  'A list of Amazon Web Services accounts and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
)

export type ActiveTrustedSignersSchema = typeof ActiveTrustedSignersSchema.infer

export const KGKeyPairIdsSchema = type({
  'KeyGroupId?': type(StringSchema).and(
    type('unknown').describe('The identifier of the key group that contains the public keys.'),
  ),
  'KeyPairIds?': KeyPairIdsSchema,
}).describe(
  'A list of identifiers for the public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
)

export type KGKeyPairIdsSchema = typeof KGKeyPairIdsSchema.infer

export const KGKeyPairIdsListSchema = type(type(KGKeyPairIdsSchema).and('unknown')).array()

export type KGKeyPairIdsListSchema = typeof KGKeyPairIdsListSchema.infer

export const ActiveTrustedKeyGroupsSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'This field is <code>true</code> if any of the key groups have public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies. If not, this field is <code>false</code>.',
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of key groups in the list.'),
  ),
  'Items?': type(KGKeyPairIdsListSchema).and(
    type('unknown').describe(
      'A list of key groups, including the identifiers of the public keys in each key group that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
    ),
  ),
}).describe(
  'A list of key groups, and the public keys in each key group, that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
)

export type ActiveTrustedKeyGroupsSchema = typeof ActiveTrustedKeyGroupsSchema.infer

export const AliasListSchema = type(type(StringSchema).and('unknown')).array()

export type AliasListSchema = typeof AliasListSchema.infer

export const AliasesSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of CNAME aliases, if any, that you want to associate with this distribution.',
    ),
  ),
  'Items?': type(AliasListSchema).and(
    type('unknown').describe(
      'A complex type that contains the CNAME aliases, if any, that you want to associate with this distribution.',
    ),
  ),
}).describe(
  'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
)

export type AliasesSchema = typeof AliasesSchema.infer

export const SensitiveStringTypeSchema = type('string')

export type SensitiveStringTypeSchema = typeof SensitiveStringTypeSchema.infer

export const OriginCustomHeaderSchema = type({
  HeaderName: type(StringSchema).and(
    type('unknown').describe(
      'The name of a header that you want CloudFront to send to your origin. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/forward-custom-headers.html">Adding Custom Headers to Origin Requests</a> in the <i> Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  HeaderValue: type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'The value for the header that you specified in the <code>HeaderName</code> field.',
    ),
  ),
}).describe(
  'A complex type that contains <code>HeaderName</code> and <code>HeaderValue</code> elements, if any, for this distribution.',
)

export type OriginCustomHeaderSchema = typeof OriginCustomHeaderSchema.infer

export const OriginCustomHeadersListSchema = type(
  type(OriginCustomHeaderSchema).and('unknown'),
).array()

export type OriginCustomHeadersListSchema = typeof OriginCustomHeadersListSchema.infer

export const CustomHeadersSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of custom headers, if any, for this distribution.'),
  ),
  'Items?': type(OriginCustomHeadersListSchema).and(
    type('unknown').describe(
      ' <b>Optional</b>: A list that contains one <code>OriginCustomHeader</code> element for each custom header that you want CloudFront to forward to the origin. If Quantity is <code>0</code>, omit <code>Items</code>.',
    ),
  ),
}).describe('A complex type that contains the list of Custom Headers for each origin.')

export type CustomHeadersSchema = typeof CustomHeadersSchema.infer

export const S3OriginConfigSchema = type({
  OriginAccessIdentity: type(StringSchema).and(
    type('unknown').describe(
      '<p>The CloudFront origin access identity to associate with the origin. Use an origin access identity to configure the origin so that viewers can <i>only</i> access objects in an Amazon S3 bucket through CloudFront. The format of the value is:</p> <p>origin-access-identity/cloudfront/<i>ID-of-origin-access-identity</i> </p> <p>where <code> <i>ID-of-origin-access-identity</i> </code> is the value that CloudFront returned in the <code>ID</code> element when you created the origin access identity.</p> <p>If you want viewers to be able to access objects using either the CloudFront URL or the Amazon S3 URL, specify an empty <code>OriginAccessIdentity</code> element.</p> <p>To delete the origin access identity from an existing distribution, update the distribution configuration and include an empty <code>OriginAccessIdentity</code> element.</p> <p>To replace the origin access identity, update the distribution configuration and specify the new origin access identity.</p> <p>For more information about the origin access identity, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  'A complex type that contains information about the Amazon S3 origin. If the origin is a custom origin or an S3 bucket that is configured as a website endpoint, use the <code>CustomOriginConfig</code> element instead.',
)

export type S3OriginConfigSchema = typeof S3OriginConfigSchema.infer

export const OriginProtocolPolicySchema = type("'http-only' | 'match-viewer' | 'https-only'")

export type OriginProtocolPolicySchema = typeof OriginProtocolPolicySchema.infer

export const SslProtocolSchema = type("'SSLv3' | 'TLSv1' | 'TLSv1.1' | 'TLSv1.2'")

export type SslProtocolSchema = typeof SslProtocolSchema.infer

export const SslProtocolsListSchema = type(type(SslProtocolSchema).and('unknown')).array()

export type SslProtocolsListSchema = typeof SslProtocolsListSchema.infer

export const OriginSslProtocolsSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of SSL/TLS protocols that you want to allow CloudFront to use when establishing an HTTPS connection with this origin.',
    ),
  ),
  Items: type(SslProtocolsListSchema).and(
    type('unknown').describe(
      'A list that contains allowed SSL/TLS protocols for this distribution.',
    ),
  ),
}).describe(
  'A complex type that contains information about the SSL/TLS protocols that CloudFront can use when establishing an HTTPS connection with your origin.',
)

export type OriginSslProtocolsSchema = typeof OriginSslProtocolsSchema.infer

export const CustomOriginConfigSchema = type({
  HTTPPort: type(IntegerSchema).and(
    type('unknown').describe(
      'The HTTP port that CloudFront uses to connect to the origin. Specify the HTTP port that the origin listens on.',
    ),
  ),
  HTTPSPort: type(IntegerSchema).and(
    type('unknown').describe(
      'The HTTPS port that CloudFront uses to connect to the origin. Specify the HTTPS port that the origin listens on.',
    ),
  ),
  OriginProtocolPolicy: type(OriginProtocolPolicySchema).and(
    type('unknown').describe(
      '<p>Specifies the protocol (HTTP or HTTPS) that CloudFront uses to connect to the origin. Valid values are:</p> <ul> <li> <p> <code>http-only</code> – CloudFront always uses HTTP to connect to the origin.</p> </li> <li> <p> <code>match-viewer</code> – CloudFront connects to the origin using the same protocol that the viewer used to connect to CloudFront.</p> </li> <li> <p> <code>https-only</code> – CloudFront always uses HTTPS to connect to the origin.</p> </li> </ul>',
    ),
  ),
  'OriginSslProtocols?': type(OriginSslProtocolsSchema).and(
    type('unknown').describe(
      '<p>Specifies the minimum SSL/TLS protocol that CloudFront uses when connecting to your origin over HTTPS. Valid values include <code>SSLv3</code>, <code>TLSv1</code>, <code>TLSv1.1</code>, and <code>TLSv1.2</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginSSLProtocols">Minimum Origin SSL Protocol</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'OriginReadTimeout?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>Specifies how long, in seconds, CloudFront waits for a response from the origin. This is also known as the <i>origin response timeout</i>. The minimum timeout is 1 second, the maximum is 60 seconds, and the default (if you don\'t specify otherwise) is 30 seconds.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginResponseTimeout">Origin Response Timeout</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'OriginKeepaliveTimeout?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>Specifies how long, in seconds, CloudFront persists its connection to the origin. The minimum timeout is 1 second, the maximum is 60 seconds, and the default (if you don\'t specify otherwise) is 5 seconds.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginKeepaliveTimeout">Origin Keep-alive Timeout</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  'A custom origin. A custom origin is any origin that is <i>not</i> an Amazon S3 bucket, with one exception. An Amazon S3 bucket that is <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/WebsiteHosting.html">configured with static website hosting</a> <i>is</i> a custom origin.',
)

export type CustomOriginConfigSchema = typeof CustomOriginConfigSchema.infer

export const OriginShieldRegionSchema = type('string')
  .and(/[a-z]{2}-[a-z]+-\d/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type OriginShieldRegionSchema = typeof OriginShieldRegionSchema.infer

export const OriginShieldSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      "<p>A flag that specifies whether Origin Shield is enabled.</p> <p>When it's enabled, CloudFront routes all requests through Origin Shield, which can help protect your origin. When it's disabled, CloudFront might send requests directly to your origin from multiple edge locations or regional edge caches.</p>",
    ),
  ),
  'OriginShieldRegion?': type(OriginShieldRegionSchema).and(
    type('unknown').describe(
      '<p>The Amazon Web Services Region for Origin Shield.</p> <p>Specify the Amazon Web Services Region that has the lowest latency to your origin. To specify a region, use the region code, not the region name. For example, specify the US East (Ohio) region as <code>us-east-2</code>.</p> <p>When you enable CloudFront Origin Shield, you must specify the Amazon Web Services Region for Origin Shield. For the list of Amazon Web Services Regions that you can specify, and for help choosing the best Region for your origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html#choose-origin-shield-region">Choosing the Amazon Web Services Region for Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>CloudFront Origin Shield.</p> <p>Using Origin Shield can help reduce the load on your origin. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html">Using Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
)

export type OriginShieldSchema = typeof OriginShieldSchema.infer

export const OriginSchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      '<p>A unique identifier for the origin. This value must be unique within the distribution.</p> <p>Use this value to specify the <code>TargetOriginId</code> in a <code>CacheBehavior</code> or <code>DefaultCacheBehavior</code>.</p>',
    ),
  ),
  DomainName: type(StringSchema).and(
    type('unknown').describe(
      '<p>The domain name for the origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesDomainName">Origin Domain Name</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'OriginPath?': type(StringSchema).and(
    type('unknown').describe(
      '<p>An optional path that CloudFront appends to the origin domain name when CloudFront requests content from the origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginPath">Origin Path</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'CustomHeaders?': type(CustomHeadersSchema).and(
    type('unknown').describe(
      '<p>A list of HTTP header names and values that CloudFront adds to the requests that it sends to the origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html">Adding Custom Headers to Origin Requests</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'S3OriginConfig?': type(S3OriginConfigSchema).and(
    type('unknown').describe(
      'Use this type to specify an origin that is an Amazon S3 bucket that is not configured with static website hosting. To specify any other type of origin, including an Amazon S3 bucket that is configured with static website hosting, use the <code>CustomOriginConfig</code> type instead.',
    ),
  ),
  'CustomOriginConfig?': type(CustomOriginConfigSchema).and(
    type('unknown').describe(
      'Use this type to specify an origin that is not an Amazon S3 bucket, with one exception. If the Amazon S3 bucket is configured with static website hosting, use this type. If the Amazon S3 bucket is not configured with static website hosting, use the <code>S3OriginConfig</code> type instead.',
    ),
  ),
  'ConnectionAttempts?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of times that CloudFront attempts to connect to the origin. The minimum number is 1, the maximum is 3, and the default (if you don\'t specify otherwise) is 3.</p> <p>For a custom origin (including an Amazon S3 bucket that\'s configured with static website hosting), this value also specifies the number of times that CloudFront attempts to get a response from the origin, in the case of an <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginResponseTimeout">Origin Response Timeout</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-attempts">Origin Connection Attempts</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'ConnectionTimeout?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The number of seconds that CloudFront waits when trying to establish a connection to the origin. The minimum timeout is 1 second, the maximum is 10 seconds, and the default (if you don\'t specify otherwise) is 10 seconds.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-timeout">Origin Connection Timeout</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'OriginShield?': type(OriginShieldSchema).and(
    type('unknown').describe(
      '<p>CloudFront Origin Shield. Using Origin Shield can help reduce the load on your origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html">Using Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'OriginAccessControlId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of an origin access control for this origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html">Restricting access to an Amazon S3 origin</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>An origin.</p> <p>An origin is the location where content is stored, and from which CloudFront gets content to serve to viewers. To specify an origin:</p> <ul> <li> <p>Use <code>S3OriginConfig</code> to specify an Amazon S3 bucket that is not configured with static website hosting.</p> </li> <li> <p>Use <code>CustomOriginConfig</code> to specify all other kinds of origins, including:</p> <ul> <li> <p>An Amazon S3 bucket that is configured with static website hosting</p> </li> <li> <p>An Elastic Load Balancing load balancer</p> </li> <li> <p>An AWS Elemental MediaPackage endpoint</p> </li> <li> <p>An AWS Elemental MediaStore container</p> </li> <li> <p>Any other HTTP server, running on an Amazon EC2 instance or any other kind of host</p> </li> </ul> </li> </ul> <p>For the current maximum number of origins that you can specify per distribution, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html#limits-web-distributions">General Quotas on Web Distributions</a> in the <i>Amazon CloudFront Developer Guide</i> (quotas were formerly referred to as limits).</p>',
)

export type OriginSchema = typeof OriginSchema.infer

export const OriginListSchema = type(type(type(OriginSchema).and('unknown')).array()).and(
  type('unknown[] >= 1'),
)

export type OriginListSchema = typeof OriginListSchema.infer

export const OriginsSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of origins for this distribution.'),
  ),
  Items: type(OriginListSchema).and(type('unknown').describe('A list of origins.')),
}).describe('Contains information about the origins for this distribution.')

export type OriginsSchema = typeof OriginsSchema.infer

export const StatusCodeListSchema = type(type(type(IntegerSchema).and('unknown')).array())
  .and(type('unknown[] >= 1'))
  .describe('List of status codes for origin failover.')

export type StatusCodeListSchema = typeof StatusCodeListSchema.infer

export const StatusCodesSchema = type({
  Quantity: type(IntegerSchema).and(type('unknown').describe('The number of status codes.')),
  Items: type(StatusCodeListSchema).and(
    type('unknown').describe('The items (status codes) for an origin group.'),
  ),
}).describe(
  'A complex data type for the status codes that you specify that, when returned by a primary origin, trigger CloudFront to failover to a second origin.',
)

export type StatusCodesSchema = typeof StatusCodesSchema.infer

export const OriginGroupFailoverCriteriaSchema = type({
  StatusCodes: type(StatusCodesSchema).and(
    type('unknown').describe(
      'The status codes that, when returned from the primary origin, will trigger CloudFront to failover to the second origin.',
    ),
  ),
}).describe(
  'A complex data type that includes information about the failover criteria for an origin group, including the status codes for which CloudFront will failover from the primary origin to the second origin.',
)

export type OriginGroupFailoverCriteriaSchema = typeof OriginGroupFailoverCriteriaSchema.infer

export const OriginGroupMemberSchema = type({
  OriginId: type(StringSchema).and(
    type('unknown').describe('The ID for an origin in an origin group.'),
  ),
}).describe('An origin in an origin group.')

export type OriginGroupMemberSchema = typeof OriginGroupMemberSchema.infer

export const OriginGroupMemberListSchema = type(
  type(type(OriginGroupMemberSchema).and('unknown')).array(),
)
  .and(type('unknown[] == 2'))
  .describe('List of origins in an origin group.')

export type OriginGroupMemberListSchema = typeof OriginGroupMemberListSchema.infer

export const OriginGroupMembersSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of origins in an origin group.'),
  ),
  Items: type(OriginGroupMemberListSchema).and(
    type('unknown').describe('Items (origins) in an origin group.'),
  ),
}).describe('A complex data type for the origins included in an origin group.')

export type OriginGroupMembersSchema = typeof OriginGroupMembersSchema.infer

export const OriginGroupSchema = type({
  Id: type(StringSchema).and(type('unknown').describe("The origin group's ID.")),
  FailoverCriteria: type(OriginGroupFailoverCriteriaSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the failover criteria for an origin group.',
    ),
  ),
  Members: type(OriginGroupMembersSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the origins in an origin group.',
    ),
  ),
}).describe(
  "An origin group includes two origins (a primary origin and a second origin to failover to) and a failover criteria that you specify. You create an origin group to support origin failover in CloudFront. When you create or update a distribution, you can specifiy the origin group instead of a single origin, and CloudFront will failover from the primary origin to the second origin under the failover conditions that you've chosen.",
)

export type OriginGroupSchema = typeof OriginGroupSchema.infer

export const OriginGroupListSchema = type(type(OriginGroupSchema).and('unknown'))
  .array()
  .describe('List of origin groups for a distribution.')

export type OriginGroupListSchema = typeof OriginGroupListSchema.infer

export const OriginGroupsSchema = type({
  Quantity: type(IntegerSchema).and(type('unknown').describe('The number of origin groups.')),
  'Items?': type(OriginGroupListSchema).and(
    type('unknown').describe('The items (origin groups) in a distribution.'),
  ),
}).describe('A complex data type for the origin groups specified for a distribution.')

export type OriginGroupsSchema = typeof OriginGroupsSchema.infer

export const AwsAccountNumberListSchema = type(type(StringSchema).and('unknown')).array()

export type AwsAccountNumberListSchema = typeof AwsAccountNumberListSchema.infer

export const TrustedSignersSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'This field is <code>true</code> if any of the Amazon Web Services accounts in the list are configured as trusted signers. If not, this field is <code>false</code>.',
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of Amazon Web Services accounts in the list.'),
  ),
  'Items?': type(AwsAccountNumberListSchema).and(
    type('unknown').describe('A list of Amazon Web Services account identifiers.'),
  ),
}).describe(
  'A list of Amazon Web Services accounts whose public keys CloudFront can use to verify the signatures of signed URLs and signed cookies.',
)

export type TrustedSignersSchema = typeof TrustedSignersSchema.infer

export const TrustedKeyGroupIdListSchema = type(type(StringSchema).and('unknown')).array()

export type TrustedKeyGroupIdListSchema = typeof TrustedKeyGroupIdListSchema.infer

export const TrustedKeyGroupsSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'This field is <code>true</code> if any of the key groups in the list have public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies. If not, this field is <code>false</code>.',
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of key groups in the list.'),
  ),
  'Items?': type(TrustedKeyGroupIdListSchema).and(
    type('unknown').describe('A list of key groups identifiers.'),
  ),
}).describe(
  'A list of key groups whose public keys CloudFront can use to verify the signatures of signed URLs and signed cookies.',
)

export type TrustedKeyGroupsSchema = typeof TrustedKeyGroupsSchema.infer

export const ViewerProtocolPolicySchema = type("'allow-all' | 'https-only' | 'redirect-to-https'")

export type ViewerProtocolPolicySchema = typeof ViewerProtocolPolicySchema.infer

export const MethodSchema = type("'GET' | 'HEAD' | 'POST' | 'PUT' | 'PATCH' | 'OPTIONS' | 'DELETE'")

export type MethodSchema = typeof MethodSchema.infer

export const MethodsListSchema = type(type(MethodSchema).and('unknown')).array()

export type MethodsListSchema = typeof MethodsListSchema.infer

export const CachedMethodsSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of HTTP methods for which you want CloudFront to cache responses. Valid values are <code>2</code> (for caching responses to <code>GET</code> and <code>HEAD</code> requests) and <code>3</code> (for caching responses to <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests).',
    ),
  ),
  Items: type(MethodsListSchema).and(
    type('unknown').describe(
      'A complex type that contains the HTTP methods that you want CloudFront to cache responses to.',
    ),
  ),
}).describe(
  '<p>A complex type that controls whether CloudFront caches the response to requests using the specified HTTP methods. There are two choices:</p> <ul> <li> <p>CloudFront caches responses to <code>GET</code> and <code>HEAD</code> requests.</p> </li> <li> <p>CloudFront caches responses to <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests.</p> </li> </ul> <p>If you pick the second choice for your Amazon S3 Origin, you may need to forward Access-Control-Request-Method, Access-Control-Request-Headers, and Origin headers for the responses to be cached correctly.</p>',
)

export type CachedMethodsSchema = typeof CachedMethodsSchema.infer

export const AllowedMethodsSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of HTTP methods that you want CloudFront to forward to your origin. Valid values are 2 (for <code>GET</code> and <code>HEAD</code> requests), 3 (for <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests) and 7 (for <code>GET, HEAD, OPTIONS, PUT, PATCH, POST</code>, and <code>DELETE</code> requests).',
    ),
  ),
  Items: type(MethodsListSchema).and(
    type('unknown').describe(
      'A complex type that contains the HTTP methods that you want CloudFront to process and forward to your origin.',
    ),
  ),
  'CachedMethods?': CachedMethodsSchema,
}).describe(
  "<p>A complex type that controls which HTTP methods CloudFront processes and forwards to your Amazon S3 bucket or your custom origin. There are three choices:</p> <ul> <li> <p>CloudFront forwards only <code>GET</code> and <code>HEAD</code> requests.</p> </li> <li> <p>CloudFront forwards only <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests.</p> </li> <li> <p>CloudFront forwards <code>GET, HEAD, OPTIONS, PUT, PATCH, POST</code>, and <code>DELETE</code> requests.</p> </li> </ul> <p>If you pick the third choice, you may need to restrict access to your Amazon S3 bucket or to your custom origin so users can't perform operations that you don't want them to. For example, you might not want users to have permissions to delete objects from your origin.</p>",
)

export type AllowedMethodsSchema = typeof AllowedMethodsSchema.infer

export const LambdaFunctionARNSchema = type('string')

export type LambdaFunctionARNSchema = typeof LambdaFunctionARNSchema.infer

export const EventTypeSchema = type(
  "'viewer-request' | 'viewer-response' | 'origin-request' | 'origin-response'",
)

export type EventTypeSchema = typeof EventTypeSchema.infer

export const LambdaFunctionAssociationSchema = type({
  LambdaFunctionARN: type(LambdaFunctionARNSchema).and(
    type('unknown').describe(
      "The ARN of the Lambda@Edge function. You must specify the ARN of a function version; you can't specify an alias or $LATEST.",
    ),
  ),
  EventType: type(EventTypeSchema).and(
    type('unknown').describe(
      "<p>Specifies the event type that triggers a Lambda@Edge function invocation. You can specify the following values:</p> <ul> <li> <p> <code>viewer-request</code>: The function executes when CloudFront receives a request from a viewer and before it checks to see whether the requested object is in the edge cache.</p> </li> <li> <p> <code>origin-request</code>: The function executes only when CloudFront sends a request to your origin. When the requested object is in the edge cache, the function doesn't execute.</p> </li> <li> <p> <code>origin-response</code>: The function executes after CloudFront receives a response from the origin and before it caches the object in the response. When the requested object is in the edge cache, the function doesn't execute.</p> </li> <li> <p> <code>viewer-response</code>: The function executes before CloudFront returns the requested object to the viewer. The function executes regardless of whether the object was already in the edge cache.</p> <p>If the origin returns an HTTP status code other than HTTP 200 (OK), the function doesn't execute.</p> </li> </ul>",
    ),
  ),
  'IncludeBody?': type(BooleanSchema).and(
    type('unknown').describe(
      'A flag that allows a Lambda@Edge function to have read access to the body content. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-include-body-access.html">Accessing the Request Body by Choosing the Include Body Option</a> in the Amazon CloudFront Developer Guide.',
    ),
  ),
}).describe('A complex type that contains a Lambda@Edge function association.')

export type LambdaFunctionAssociationSchema = typeof LambdaFunctionAssociationSchema.infer

export const LambdaFunctionAssociationListSchema = type(
  type(LambdaFunctionAssociationSchema).and('unknown'),
).array()

export type LambdaFunctionAssociationListSchema = typeof LambdaFunctionAssociationListSchema.infer

export const LambdaFunctionAssociationsSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of Lambda@Edge function associations for this cache behavior.',
    ),
  ),
  'Items?': type(LambdaFunctionAssociationListSchema).and(
    type('unknown').describe(
      ' <b>Optional</b>: A complex type that contains <code>LambdaFunctionAssociation</code> items for this cache behavior. If <code>Quantity</code> is <code>0</code>, you can omit <code>Items</code>.',
    ),
  ),
}).describe(
  "<p>A complex type that specifies a list of Lambda@Edge functions associations for a cache behavior.</p> <p>If you want to invoke one or more Lambda@Edge functions triggered by requests that match the <code>PathPattern</code> of the cache behavior, specify the applicable values for <code>Quantity</code> and <code>Items</code>. Note that there can be up to 4 <code>LambdaFunctionAssociation</code> items in this list (one for each possible value of <code>EventType</code>) and each <code>EventType</code> can be associated with only one function.</p> <p>If you don't want to invoke any Lambda@Edge functions for the requests that match <code>PathPattern</code>, specify <code>0</code> for <code>Quantity</code> and omit <code>Items</code>.</p>",
)

export type LambdaFunctionAssociationsSchema = typeof LambdaFunctionAssociationsSchema.infer

export const FunctionARNSchema = type('string')
  .and(/arn:aws:cloudfront::[0-9]{12}:function\/[a-zA-Z0-9-_]{1,64}$/)
  .narrow((data, ctx) => [...data].length <= 108 || ctx.mustBe('at most 108 characters'))

export type FunctionARNSchema = typeof FunctionARNSchema.infer

export const FunctionAssociationSchema = type({
  FunctionARN: type(FunctionARNSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of the function.'),
  ),
  EventType: type(EventTypeSchema).and(
    type('unknown').describe(
      'The event type of the function, either <code>viewer-request</code> or <code>viewer-response</code>. You cannot use origin-facing event types (<code>origin-request</code> and <code>origin-response</code>) with a CloudFront function.',
    ),
  ),
}).describe(
  'A CloudFront function that is associated with a cache behavior in a CloudFront distribution.',
)

export type FunctionAssociationSchema = typeof FunctionAssociationSchema.infer

export const FunctionAssociationListSchema = type(
  type(FunctionAssociationSchema).and('unknown'),
).array()

export type FunctionAssociationListSchema = typeof FunctionAssociationListSchema.infer

export const FunctionAssociationsSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of CloudFront functions in the list.'),
  ),
  'Items?': type(FunctionAssociationListSchema).and(
    type('unknown').describe(
      'The CloudFront functions that are associated with a cache behavior in a CloudFront distribution. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
    ),
  ),
}).describe(
  'A list of CloudFront functions that are associated with a cache behavior in a CloudFront distribution. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
)

export type FunctionAssociationsSchema = typeof FunctionAssociationsSchema.infer

export const ItemSelectionSchema = type("'none' | 'whitelist' | 'all'")

export type ItemSelectionSchema = typeof ItemSelectionSchema.infer

export const CookieNameListSchema = type(type(StringSchema).and('unknown')).array()

export type CookieNameListSchema = typeof CookieNameListSchema.infer

export const CookieNamesSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of cookie names in the <code>Items</code> list.'),
  ),
  'Items?': type(CookieNameListSchema).and(type('unknown').describe('A list of cookie names.')),
}).describe('Contains a list of cookie names.')

export type CookieNamesSchema = typeof CookieNamesSchema.infer

export const CookiePreferenceSchema = type({
  Forward: type(ItemSelectionSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>Specifies which cookies to forward to the origin for this cache behavior: all, none, or the list of cookies specified in the <code>WhitelistedNames</code> complex type.</p> <p>Amazon S3 doesn\'t process cookies. When the cache behavior is forwarding requests to an Amazon S3 origin, specify none for the <code>Forward</code> element.</p>',
    ),
  ),
  'WhitelistedNames?': type(CookieNamesSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>Required if you specify <code>whitelist</code> for the value of <code>Forward</code>. A complex type that specifies how many different cookies you want CloudFront to forward to the origin for this cache behavior and, if you want to forward selected cookies, the names of those cookies.</p> <p>If you specify <code>all</code> or <code>none</code> for the value of <code>Forward</code>, omit <code>WhitelistedNames</code>. If you change the value of <code>Forward</code> from <code>whitelist</code> to <code>all</code> or <code>none</code> and you don\'t delete the <code>WhitelistedNames</code> element and its child elements, CloudFront deletes them automatically.</p> <p>For the current limit on the number of cookie names that you can whitelist for each cache behavior, see <a href="https://docs.aws.amazon.com/general/latest/gr/xrefaws_service_limits.html#limits_cloudfront"> CloudFront Limits</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
}).describe(
  '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use <code>CookiesConfig</code> in a cache policy. See <code>CachePolicy</code>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use <code>CookiesConfig</code> in an origin request policy. See <code>OriginRequestPolicy</code>.</p> <p>A complex type that specifies whether you want CloudFront to forward cookies to the origin and, if so, which ones. For more information about forwarding cookies to the origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Cookies.html">Caching Content Based on Cookies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
)

export type CookiePreferenceSchema = typeof CookiePreferenceSchema.infer

export const HeaderListSchema = type(type(StringSchema).and('unknown')).array()

export type HeaderListSchema = typeof HeaderListSchema.infer

export const HeadersSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of header names in the <code>Items</code> list.'),
  ),
  'Items?': type(HeaderListSchema).and(type('unknown').describe('A list of HTTP header names.')),
}).describe('Contains a list of HTTP header names.')

export type HeadersSchema = typeof HeadersSchema.infer

export const QueryStringCacheKeysListSchema = type(type(StringSchema).and('unknown')).array()

export type QueryStringCacheKeysListSchema = typeof QueryStringCacheKeysListSchema.infer

export const QueryStringCacheKeysSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of <code>whitelisted</code> query string parameters for a cache behavior.',
    ),
  ),
  'Items?': type(QueryStringCacheKeysListSchema).and(
    type('unknown').describe(
      'A list that contains the query string parameters that you want CloudFront to use as a basis for caching for a cache behavior. If <code>Quantity</code> is 0, you can omit <code>Items</code>.',
    ),
  ),
}).describe(
  '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use <code>QueryStringsConfig</code> in a cache policy. See <code>CachePolicy</code>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use <code>QueryStringsConfig</code> in an origin request policy. See <code>OriginRequestPolicy</code>.</p> <p>A complex type that contains information about the query string parameters that you want CloudFront to use for caching for a cache behavior.</p>',
)

export type QueryStringCacheKeysSchema = typeof QueryStringCacheKeysSchema.infer

export const ForwardedValuesSchema = type({
  QueryString: type(BooleanSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>Indicates whether you want CloudFront to forward query strings to the origin that is associated with this cache behavior and cache based on the query string parameters. CloudFront behavior depends on the value of <code>QueryString</code> and on the values that you specify for <code>QueryStringCacheKeys</code>, if any:</p> <p>If you specify true for <code>QueryString</code> and you don\'t specify any values for <code>QueryStringCacheKeys</code>, CloudFront forwards all query string parameters to the origin and caches based on all query string parameters. Depending on how many query string parameters and values you have, this can adversely affect performance because CloudFront must forward more requests to the origin.</p> <p>If you specify true for <code>QueryString</code> and you specify one or more values for <code>QueryStringCacheKeys</code>, CloudFront forwards all query string parameters to the origin, but it only caches based on the query string parameters that you specify.</p> <p>If you specify false for <code>QueryString</code>, CloudFront doesn\'t forward any query string parameters to the origin, and doesn\'t cache based on query string parameters.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/QueryStringParameters.html">Configuring CloudFront to Cache Based on Query String Parameters</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  Cookies: type(CookiePreferenceSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies whether you want CloudFront to forward cookies to the origin and, if so, which ones. For more information about forwarding cookies to the origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Cookies.html">How CloudFront Forwards, Caches, and Logs Cookies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'Headers?': type(HeadersSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include headers in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send headers to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies the <code>Headers</code>, if any, that you want CloudFront to forward to the origin for this cache behavior (whitelisted headers). For the headers that you specify, CloudFront also caches separate versions of a specified object that is based on the header values in viewer requests.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/header-caching.html"> Caching Content Based on Request Headers</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'QueryStringCacheKeys?': type(QueryStringCacheKeysSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that contains information about the query string parameters that you want CloudFront to use for caching for this cache behavior.</p>',
    ),
  ),
}).describe(
  '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
)

export type ForwardedValuesSchema = typeof ForwardedValuesSchema.infer

export const LongSchema = type('number.integer')

export type LongSchema = typeof LongSchema.infer

export const DefaultCacheBehaviorSchema = type({
  TargetOriginId: type(StringSchema).and(
    type('unknown').describe(
      'The value of <code>ID</code> for the origin that you want CloudFront to route requests to when they use the default cache behavior.',
    ),
  ),
  'TrustedSigners?': type(TrustedSignersSchema).and(
    type('unknown').describe(
      '<important> <p>We recommend using <code>TrustedKeyGroups</code> instead of <code>TrustedSigners</code>.</p> </important> <p>A list of Amazon Web Services account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in a trusted signer\'s Amazon Web Services account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'TrustedKeyGroups?': type(TrustedKeyGroupsSchema).and(
    type('unknown').describe(
      '<p>A list of key groups that CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  ViewerProtocolPolicy: type(ViewerProtocolPolicySchema).and(
    type('unknown').describe(
      '<p>The protocol that viewers can use to access the files in the origin specified by <code>TargetOriginId</code> when a request matches the path pattern in <code>PathPattern</code>. You can specify the following options:</p> <ul> <li> <p> <code>allow-all</code>: Viewers can use HTTP or HTTPS.</p> </li> <li> <p> <code>redirect-to-https</code>: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.</p> </li> <li> <p> <code>https-only</code>: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).</p> </li> </ul> <p>For more information about requiring the HTTPS protocol, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html">Requiring HTTPS Between Viewers and CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <note> <p>The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects\' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing Cache Expiration</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </note>',
    ),
  ),
  'AllowedMethods?': AllowedMethodsSchema,
  'SmoothStreaming?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify <code>true</code>; if not, specify <code>false</code>. If you specify <code>true</code> for <code>SmoothStreaming</code>, you can still distribute other content using this cache behavior if the content matches the value of <code>PathPattern</code>.',
    ),
  ),
  'Compress?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify <code>true</code>; if not, specify <code>false</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html">Serving Compressed Files</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  'LambdaFunctionAssociations?': type(LambdaFunctionAssociationsSchema).and(
    type('unknown').describe(
      'A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.',
    ),
  ),
  'FunctionAssociations?': type(FunctionAssociationsSchema).and(
    type('unknown').describe(
      'A list of CloudFront functions that are associated with this cache behavior. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
    ),
  ),
  'FieldLevelEncryptionId?': type(StringSchema).and(
    type('unknown').describe(
      'The value of <code>ID</code> for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for the default cache behavior.',
    ),
  ),
  'RealtimeLogConfigArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html">Real-time logs</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  'CachePolicyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the cache policy that is attached to the default cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>DefaultCacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p>',
    ),
  ),
  'OriginRequestPolicyId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier of the origin request policy that is attached to the default cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  'ResponseHeadersPolicyId?': type(StringSchema).and(
    type('unknown').describe('The identifier for a response headers policy.'),
  ),
  'ForwardedValues?': type(ForwardedValuesSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/working-with-policies.html">Working with policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>DefaultCacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
    ),
  ),
  'MinTTL?': type(LongSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use the <code>MinTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>You must specify <code>0</code> for <code>MinTTL</code> if you configure CloudFront to forward all headers to your origin (under <code>Headers</code>, if you specify <code>1</code> for <code>Quantity</code> and <code>*</code> for <code>Name</code>).</p>',
    ),
  ),
  'DefaultTTL?': type(LongSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use the <code>DefaultTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'MaxTTL?': type(LongSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use the <code>MaxTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if request URLs don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
)

export type DefaultCacheBehaviorSchema = typeof DefaultCacheBehaviorSchema.infer

export const CacheBehaviorSchema = type({
  PathPattern: type(StringSchema).and(
    type('unknown').describe(
      '<p>The pattern (for example, <code>images/*.jpg</code>) that specifies which requests to apply the behavior to. When CloudFront receives a viewer request, the requested path is compared with path patterns in the order in which cache behaviors are listed in the distribution.</p> <note> <p>You can optionally include a slash (<code>/</code>) at the beginning of the path pattern. For example, <code>/images/*.jpg</code>. CloudFront behavior is the same with or without the leading <code>/</code>.</p> </note> <p>The path pattern for the default cache behavior is <code>*</code> and cannot be changed. If the request for an object does not match the path pattern for any cache behaviors, CloudFront applies the behavior in the default cache behavior.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesPathPattern">Path Pattern</a> in the <i> Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  TargetOriginId: type(StringSchema).and(
    type('unknown').describe(
      'The value of <code>ID</code> for the origin that you want CloudFront to route requests to when they match this cache behavior.',
    ),
  ),
  'TrustedSigners?': type(TrustedSignersSchema).and(
    type('unknown').describe(
      '<important> <p>We recommend using <code>TrustedKeyGroups</code> instead of <code>TrustedSigners</code>.</p> </important> <p>A list of Amazon Web Services account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in the trusted signer\'s Amazon Web Services account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'TrustedKeyGroups?': type(TrustedKeyGroupsSchema).and(
    type('unknown').describe(
      '<p>A list of key groups that CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  ViewerProtocolPolicy: type(ViewerProtocolPolicySchema).and(
    type('unknown').describe(
      '<p>The protocol that viewers can use to access the files in the origin specified by <code>TargetOriginId</code> when a request matches the path pattern in <code>PathPattern</code>. You can specify the following options:</p> <ul> <li> <p> <code>allow-all</code>: Viewers can use HTTP or HTTPS.</p> </li> <li> <p> <code>redirect-to-https</code>: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.</p> </li> <li> <p> <code>https-only</code>: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).</p> </li> </ul> <p>For more information about requiring the HTTPS protocol, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html">Requiring HTTPS Between Viewers and CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <note> <p>The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects\' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing Cache Expiration</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </note>',
    ),
  ),
  'AllowedMethods?': AllowedMethodsSchema,
  'SmoothStreaming?': type(BooleanSchema).and(
    type('unknown').describe(
      'Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify <code>true</code>; if not, specify <code>false</code>. If you specify <code>true</code> for <code>SmoothStreaming</code>, you can still distribute other content using this cache behavior if the content matches the value of <code>PathPattern</code>.',
    ),
  ),
  'Compress?': type(BooleanSchema).and(
    type('unknown').describe(
      'Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify true; if not, specify false. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html">Serving Compressed Files</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  'LambdaFunctionAssociations?': type(LambdaFunctionAssociationsSchema).and(
    type('unknown').describe(
      'A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.',
    ),
  ),
  'FunctionAssociations?': type(FunctionAssociationsSchema).and(
    type('unknown').describe(
      'A list of CloudFront functions that are associated with this cache behavior. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
    ),
  ),
  'FieldLevelEncryptionId?': type(StringSchema).and(
    type('unknown').describe(
      'The value of <code>ID</code> for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for this cache behavior.',
    ),
  ),
  'RealtimeLogConfigArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html">Real-time logs</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  'CachePolicyId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The unique identifier of the cache policy that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>CacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p>',
    ),
  ),
  'OriginRequestPolicyId?': type(StringSchema).and(
    type('unknown').describe(
      'The unique identifier of the origin request policy that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  'ResponseHeadersPolicyId?': type(StringSchema).and(
    type('unknown').describe('The identifier for a response headers policy.'),
  ),
  'ForwardedValues?': type(ForwardedValuesSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/working-with-policies.html">Working with policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>CacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
    ),
  ),
  'MinTTL?': type(LongSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use the <code>MinTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html"> Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i> Amazon CloudFront Developer Guide</i>.</p> <p>You must specify <code>0</code> for <code>MinTTL</code> if you configure CloudFront to forward all headers to your origin (under <code>Headers</code>, if you specify <code>1</code> for <code>Quantity</code> and <code>*</code> for <code>Name</code>).</p>',
    ),
  ),
  'DefaultTTL?': type(LongSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use the <code>DefaultTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'MaxTTL?': type(LongSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. We recommend that you use the <code>MaxTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>A complex type that describes how CloudFront processes requests.</p> <p>You must create at least as many cache behaviors (including the default cache behavior) as you have origins if you want CloudFront to serve objects from all of the origins. Each cache behavior specifies the one origin from which you want CloudFront to get objects. If you have two origins and only the default cache behavior, the default cache behavior will cause CloudFront to get objects from one of the origins, but the other origin is never used.</p> <p>For the current quota (formerly known as limit) on the number of cache behaviors that you can add to a distribution, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html">Quotas</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you don\'t want to specify any cache behaviors, include only an empty <code>CacheBehaviors</code> element. Don\'t include an empty <code>CacheBehavior</code> element because this is invalid.</p> <p>To delete all cache behaviors in an existing distribution, update the distribution configuration and include only an empty <code>CacheBehaviors</code> element.</p> <p>To add, change, or remove one or more cache behaviors, update the distribution configuration and specify all of the cache behaviors that you want to include in the updated distribution.</p> <p>For more information about cache behaviors, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesCacheBehavior">Cache Behavior Settings</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
)

export type CacheBehaviorSchema = typeof CacheBehaviorSchema.infer

export const CacheBehaviorListSchema = type(type(CacheBehaviorSchema).and('unknown')).array()

export type CacheBehaviorListSchema = typeof CacheBehaviorListSchema.infer

export const CacheBehaviorsSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of cache behaviors for this distribution.'),
  ),
  'Items?': type(CacheBehaviorListSchema).and(
    type('unknown').describe(
      'Optional: A complex type that contains cache behaviors for this distribution. If <code>Quantity</code> is <code>0</code>, you can omit <code>Items</code>.',
    ),
  ),
}).describe('A complex type that contains zero or more <code>CacheBehavior</code> elements.')

export type CacheBehaviorsSchema = typeof CacheBehaviorsSchema.infer

export const CustomErrorResponseSchema = type({
  ErrorCode: type(IntegerSchema).and(
    type('unknown').describe(
      'The HTTP status code for which you want to specify a custom error page and/or a caching duration.',
    ),
  ),
  'ResponsePagePath?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The path to the custom error page that you want CloudFront to return to a viewer when your origin returns the HTTP status code specified by <code>ErrorCode</code>, for example, <code>/4xx-errors/403-forbidden.html</code>. If you want to store your objects and your custom error pages in different locations, your distribution must include a cache behavior for which the following is true:</p> <ul> <li> <p>The value of <code>PathPattern</code> matches the path to your custom error messages. For example, suppose you saved custom error pages for 4xx errors in an Amazon S3 bucket in a directory named <code>/4xx-errors</code>. Your distribution must include a cache behavior for which the path pattern routes requests for your custom error pages to that location, for example, <code>/4xx-errors/*</code>.</p> </li> <li> <p>The value of <code>TargetOriginId</code> specifies the value of the <code>ID</code> element for the origin that contains your custom error pages.</p> </li> </ul> <p>If you specify a value for <code>ResponsePagePath</code>, you must also specify a value for <code>ResponseCode</code>.</p> <p>We recommend that you store custom error pages in an Amazon S3 bucket. If you store custom error pages on an HTTP server and the server starts to return 5xx errors, CloudFront can't get the files that you want to return to viewers because the origin server is unavailable.</p>",
    ),
  ),
  'ResponseCode?': type(StringSchema).and(
    type('unknown').describe(
      "<p>The HTTP status code that you want CloudFront to return to the viewer along with the custom error page. There are a variety of reasons that you might want CloudFront to return a status code different from the status code that your origin returned to CloudFront, for example:</p> <ul> <li> <p>Some Internet devices (some firewalls and corporate proxies, for example) intercept HTTP 4xx and 5xx and prevent the response from being returned to the viewer. If you substitute <code>200</code>, the response typically won't be intercepted.</p> </li> <li> <p>If you don't care about distinguishing among different client errors or server errors, you can specify <code>400</code> or <code>500</code> as the <code>ResponseCode</code> for all 4xx or 5xx errors.</p> </li> <li> <p>You might want to return a <code>200</code> status code (OK) and static website so your customers don't know that your website is down.</p> </li> </ul> <p>If you specify a value for <code>ResponseCode</code>, you must also specify a value for <code>ResponsePagePath</code>.</p>",
    ),
  ),
  'ErrorCachingMinTTL?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The minimum amount of time, in seconds, that you want CloudFront to cache the HTTP status code specified in <code>ErrorCode</code>. When this time period has elapsed, CloudFront queries your origin to see whether the problem that caused the error has been resolved and the requested object is now available.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p>A complex type that controls:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
)

export type CustomErrorResponseSchema = typeof CustomErrorResponseSchema.infer

export const CustomErrorResponseListSchema = type(
  type(CustomErrorResponseSchema).and('unknown'),
).array()

export type CustomErrorResponseListSchema = typeof CustomErrorResponseListSchema.infer

export const CustomErrorResponsesSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of HTTP status codes for which you want to specify a custom error page and/or a caching duration. If <code>Quantity</code> is <code>0</code>, you can omit <code>Items</code>.',
    ),
  ),
  'Items?': type(CustomErrorResponseListSchema).and(
    type('unknown').describe(
      'A complex type that contains a <code>CustomErrorResponse</code> element for each HTTP status code for which you want to specify a custom error page and/or a caching duration. ',
    ),
  ),
}).describe(
  '<p>A complex type that controls:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
)

export type CustomErrorResponsesSchema = typeof CustomErrorResponsesSchema.infer

export const CommentTypeSchema = type('string')

export type CommentTypeSchema = typeof CommentTypeSchema.infer

export const LoggingConfigSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether you want CloudFront to save access logs to an Amazon S3 bucket. If you don't want to enable logging when you create a distribution or if you want to disable logging for an existing distribution, specify <code>false</code> for <code>Enabled</code>, and specify empty <code>Bucket</code> and <code>Prefix</code> elements. If you specify <code>false</code> for <code>Enabled</code> but you specify values for <code>Bucket</code>, <code>prefix</code>, and <code>IncludeCookies</code>, the values are automatically deleted.",
    ),
  ),
  IncludeCookies: type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether you want CloudFront to include cookies in access logs, specify <code>true</code> for <code>IncludeCookies</code>. If you choose to include cookies in logs, CloudFront logs all cookies regardless of how you configure the cache behaviors for this distribution. If you don't want to include cookies when you create a distribution or if you want to disable include cookies for an existing distribution, specify <code>false</code> for <code>IncludeCookies</code>.",
    ),
  ),
  Bucket: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket to store the access logs in, for example, <code>myawslogbucket.s3.amazonaws.com</code>.',
    ),
  ),
  Prefix: type(StringSchema).and(
    type('unknown').describe(
      "An optional string that you want CloudFront to prefix to the access log <code>filenames</code> for this distribution, for example, <code>myprefix/</code>. If you want to enable logging, but you don't want to specify a prefix, you still must include an empty <code>Prefix</code> element in the <code>Logging</code> element.",
    ),
  ),
}).describe('A complex type that controls whether access logs are written for the distribution.')

export type LoggingConfigSchema = typeof LoggingConfigSchema.infer

export const PriceClassSchema = type("'PriceClass_100' | 'PriceClass_200' | 'PriceClass_All'")

export type PriceClassSchema = typeof PriceClassSchema.infer

export const SSLSupportMethodSchema = type("'sni-only' | 'vip' | 'static-ip'")

export type SSLSupportMethodSchema = typeof SSLSupportMethodSchema.infer

export const MinimumProtocolVersionSchema = type(
  "'SSLv3' | 'TLSv1' | 'TLSv1_2016' | 'TLSv1.1_2016' | 'TLSv1.2_2018' | 'TLSv1.2_2019' | 'TLSv1.2_2021'",
)

export type MinimumProtocolVersionSchema = typeof MinimumProtocolVersionSchema.infer

export const CertificateSourceSchema = type("'cloudfront' | 'iam' | 'acm'")

export type CertificateSourceSchema = typeof CertificateSourceSchema.infer

export const ViewerCertificateSchema = type({
  'CloudFrontDefaultCertificate?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>If the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>, set this field to <code>true</code>.</p> <p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), set this field to <code>false</code> and specify values for the following fields:</p> <ul> <li> <p> <code>ACMCertificateArn</code> or <code>IAMCertificateId</code> (specify a value for one, not both)</p> </li> <li> <p> <code>MinimumProtocolVersion</code> </p> </li> <li> <p> <code>SSLSupportMethod</code> </p> </li> </ul>',
    ),
  ),
  'IAMCertificateId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs) and the SSL/TLS certificate is stored in <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Identity and Access Management (IAM)</a>, provide the ID of the IAM certificate.</p> <p>If you specify an IAM certificate ID, you must also specify values for <code>MinimumProtocolVersion</code> and <code>SSLSupportMethod</code>. </p>',
    ),
  ),
  'ACMCertificateArn?': type(StringSchema).and(
    type('unknown').describe(
      '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs) and the SSL/TLS certificate is stored in <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html">Certificate Manager (ACM)</a>, provide the Amazon Resource Name (ARN) of the ACM certificate. CloudFront only supports ACM certificates in the US East (N. Virginia) Region (<code>us-east-1</code>).</p> <p>If you specify an ACM certificate ARN, you must also specify values for <code>MinimumProtocolVersion</code> and <code>SSLSupportMethod</code>.</p>',
    ),
  ),
  'SSLSupportMethod?': type(SSLSupportMethodSchema).and(
    type('unknown').describe(
      '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), specify which viewers the distribution accepts HTTPS connections from.</p> <ul> <li> <p> <code>sni-only</code> – The distribution accepts HTTPS connections from only viewers that support <a href="https://en.wikipedia.org/wiki/Server_Name_Indication">server name indication (SNI)</a>. This is recommended. Most browsers and clients support SNI.</p> </li> <li> <p> <code>vip</code> – The distribution accepts HTTPS connections from all viewers including those that don\'t support SNI. This is not recommended, and results in additional monthly charges from CloudFront.</p> </li> <li> <p> <code>static-ip</code> - Do not specify this value unless your distribution has been enabled for this feature by the CloudFront team. If you have a use case that requires static IP addresses for a distribution, contact CloudFront through the <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Support Center</a>.</p> </li> </ul> <p>If the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>, don\'t set a value for this field.</p>',
    ),
  ),
  'MinimumProtocolVersion?': type(MinimumProtocolVersionSchema).and(
    type('unknown').describe(
      '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), specify the security policy that you want CloudFront to use for HTTPS connections with viewers. The security policy determines two settings:</p> <ul> <li> <p>The minimum SSL/TLS protocol that CloudFront can use to communicate with viewers.</p> </li> <li> <p>The ciphers that CloudFront can use to encrypt the content that it returns to viewers.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValues-security-policy">Security Policy</a> and <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html#secure-connections-supported-ciphers">Supported Protocols and Ciphers Between Viewers and CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <note> <p>On the CloudFront console, this setting is called <b>Security Policy</b>.</p> </note> <p>When you\'re using SNI only (you set <code>SSLSupportMethod</code> to <code>sni-only</code>), you must specify <code>TLSv1</code> or higher.</p> <p>If the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code> (you set <code>CloudFrontDefaultCertificate</code> to <code>true</code>), CloudFront automatically sets the security policy to <code>TLSv1</code> regardless of the value that you set here.</p>',
    ),
  ),
  'Certificate?': type(StringSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. Use one of the following fields instead:</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> <li> <p> <code>CloudFrontDefaultCertificate</code> </p> </li> </ul>',
    ),
  ),
  'CertificateSource?': type(CertificateSourceSchema).and(
    type('unknown').describe(
      '<p>This field is deprecated. Use one of the following fields instead:</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> <li> <p> <code>CloudFrontDefaultCertificate</code> </p> </li> </ul>',
    ),
  ),
}).describe(
  '<p>A complex type that determines the distribution\'s SSL/TLS configuration for communicating with viewers.</p> <p>If the distribution doesn\'t use <code>Aliases</code> (also known as alternate domain names or CNAMEs)—that is, if the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>—set <code>CloudFrontDefaultCertificate</code> to <code>true</code> and leave all other fields empty.</p> <p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), use the fields in this type to specify the following settings:</p> <ul> <li> <p>Which viewers the distribution accepts HTTPS connections from: only viewers that support <a href="https://en.wikipedia.org/wiki/Server_Name_Indication">server name indication (SNI)</a> (recommended), or all viewers including those that don\'t support SNI.</p> <ul> <li> <p>To accept HTTPS connections from only viewers that support SNI, set <code>SSLSupportMethod</code> to <code>sni-only</code>. This is recommended. Most browsers and clients support SNI. </p> </li> <li> <p>To accept HTTPS connections from all viewers, including those that don\'t support SNI, set <code>SSLSupportMethod</code> to <code>vip</code>. This is not recommended, and results in additional monthly charges from CloudFront.</p> </li> </ul> </li> <li> <p>The minimum SSL/TLS protocol version that the distribution can use to communicate with viewers. To specify a minimum version, choose a value for <code>MinimumProtocolVersion</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValues-security-policy">Security Policy</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </li> <li> <p>The location of the SSL/TLS certificate, <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html">Certificate Manager (ACM)</a> (recommended) or <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Identity and Access Management (IAM)</a>. You specify the location by setting a value in one of the following fields (not both):</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> </ul> </li> </ul> <p>All distributions support HTTPS connections from viewers. To require viewers to use HTTPS only, or to redirect them from HTTP to HTTPS, use <code>ViewerProtocolPolicy</code> in the <code>CacheBehavior</code> or <code>DefaultCacheBehavior</code>. To specify how CloudFront should use SSL/TLS to communicate with your custom origin, use <code>CustomOriginConfig</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https.html">Using HTTPS with CloudFront</a> and <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-alternate-domain-names.html"> Using Alternate Domain Names and HTTPS</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
)

export type ViewerCertificateSchema = typeof ViewerCertificateSchema.infer

export const GeoRestrictionTypeSchema = type("'blacklist' | 'whitelist' | 'none'")

export type GeoRestrictionTypeSchema = typeof GeoRestrictionTypeSchema.infer

export const LocationListSchema = type(type(StringSchema).and('unknown')).array()

export type LocationListSchema = typeof LocationListSchema.infer

export const GeoRestrictionSchema = type({
  RestrictionType: type(GeoRestrictionTypeSchema).and(
    type('unknown').describe(
      "<p>The method that you want to use to restrict distribution of your content by country:</p> <ul> <li> <p> <code>none</code>: No geo restriction is enabled, meaning access to content is not restricted by client geo location.</p> </li> <li> <p> <code>blacklist</code>: The <code>Location</code> elements specify the countries in which you don't want CloudFront to distribute your content.</p> </li> <li> <p> <code>whitelist</code>: The <code>Location</code> elements specify the countries in which you want CloudFront to distribute your content.</p> </li> </ul>",
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'When geo restriction is <code>enabled</code>, this is the number of countries in your <code>whitelist</code> or <code>blacklist</code>. Otherwise, when it is not enabled, <code>Quantity</code> is <code>0</code>, and you can omit <code>Items</code>.',
    ),
  ),
  'Items?': type(LocationListSchema).and(
    type('unknown').describe(
      '<p>A complex type that contains a <code>Location</code> element for each country in which you want CloudFront either to distribute your content (<code>whitelist</code>) or not distribute your content (<code>blacklist</code>).</p> <p>The <code>Location</code> element is a two-letter, uppercase country code for a country that you want to include in your <code>blacklist</code> or <code>whitelist</code>. Include one <code>Location</code> element for each country.</p> <p>CloudFront and <code>MaxMind</code> both use <code>ISO 3166</code> country codes. For the current list of countries and the corresponding codes, see <code>ISO 3166-1-alpha-2</code> code on the <i>International Organization for Standardization</i> website. You can also refer to the country list on the CloudFront console, which includes both country names and codes.</p>',
    ),
  ),
}).describe(
  'A complex type that controls the countries in which your content is distributed. CloudFront determines the location of your users using <code>MaxMind</code> GeoIP databases. ',
)

export type GeoRestrictionSchema = typeof GeoRestrictionSchema.infer

export const RestrictionsSchema = type({
  GeoRestriction: type(GeoRestrictionSchema).and(
    type('unknown').describe(
      'A complex type that controls the countries in which your content is distributed. CloudFront determines the location of your users using <code>MaxMind</code> GeoIP databases.',
    ),
  ),
}).describe(
  'A complex type that identifies ways in which you want to restrict distribution of your content.',
)

export type RestrictionsSchema = typeof RestrictionsSchema.infer

export const HttpVersionSchema = type("'http1.1' | 'http2' | 'http3' | 'http2and3'")

export type HttpVersionSchema = typeof HttpVersionSchema.infer

export const DistributionConfigSchema = type({
  CallerReference: type(StringSchema).and(
    type('unknown').describe(
      "<p>A unique value (for example, a date-time stamp) that ensures that the request can't be replayed.</p> <p>If the value of <code>CallerReference</code> is new (regardless of the content of the <code>DistributionConfig</code> object), CloudFront creates a new distribution.</p> <p>If <code>CallerReference</code> is a value that you already sent in a previous request to create a distribution, CloudFront returns a <code>DistributionAlreadyExists</code> error.</p>",
    ),
  ),
  'Aliases?': type(AliasesSchema).and(
    type('unknown').describe(
      'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
    ),
  ),
  'DefaultRootObject?': type(StringSchema).and(
    type('unknown').describe(
      '<p>The object that you want CloudFront to request from your origin (for example, <code>index.html</code>) when a viewer requests the root URL for your distribution (<code>https://www.example.com</code>) instead of an object in your distribution (<code>https://www.example.com/product-description.html</code>). Specifying a default root object avoids exposing the contents of your distribution.</p> <p>Specify only the object name, for example, <code>index.html</code>. Don\'t add a <code>/</code> before the object name.</p> <p>If you don\'t want to specify a default root object when you create a distribution, include an empty <code>DefaultRootObject</code> element.</p> <p>To delete the default root object from an existing distribution, update the distribution configuration and include an empty <code>DefaultRootObject</code> element.</p> <p>To replace the default root object, update the distribution configuration and specify the new object.</p> <p>For more information about the default root object, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html">Creating a Default Root Object</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  Origins: type(OriginsSchema).and(
    type('unknown').describe(
      'A complex type that contains information about origins for this distribution.',
    ),
  ),
  'OriginGroups?': type(OriginGroupsSchema).and(
    type('unknown').describe(
      'A complex type that contains information about origin groups for this distribution.',
    ),
  ),
  DefaultCacheBehavior: type(DefaultCacheBehaviorSchema).and(
    type('unknown').describe(
      "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if files don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
    ),
  ),
  'CacheBehaviors?': type(CacheBehaviorsSchema).and(
    type('unknown').describe(
      'A complex type that contains zero or more <code>CacheBehavior</code> elements.',
    ),
  ),
  'CustomErrorResponses?': type(CustomErrorResponsesSchema).and(
    type('unknown').describe(
      '<p>A complex type that controls the following:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  Comment: type(CommentTypeSchema).and(
    type('unknown').describe(
      'A comment to describe the distribution. The comment cannot be longer than 128 characters.',
    ),
  ),
  'Logging?': type(LoggingConfigSchema).and(
    type('unknown').describe(
      '<p>A complex type that controls whether access logs are written for the distribution.</p> <p>For more information about logging, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/AccessLogs.html">Access Logs</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'PriceClass?': type(PriceClassSchema).and(
    type('unknown').describe(
      '<p>The price class that corresponds with the maximum price that you want to pay for CloudFront service. If you specify <code>PriceClass_All</code>, CloudFront responds to requests for your objects from all CloudFront edge locations.</p> <p>If you specify a price class other than <code>PriceClass_All</code>, CloudFront serves your objects from the CloudFront edge location that has the lowest latency among the edge locations in your price class. Viewers who are in or near regions that are excluded from your specified price class may encounter slower performance.</p> <p>For more information about price classes, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PriceClass.html">Choosing the Price Class for a CloudFront Distribution</a> in the <i>Amazon CloudFront Developer Guide</i>. For information about CloudFront pricing, including how price classes (such as Price Class 100) map to CloudFront regions, see <a href="http://aws.amazon.com/cloudfront/pricing/">Amazon CloudFront Pricing</a>.</p>',
    ),
  ),
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'From this field, you can enable or disable the selected distribution.',
    ),
  ),
  'ViewerCertificate?': type(ViewerCertificateSchema).and(
    type('unknown').describe(
      "A complex type that determines the distribution's SSL/TLS configuration for communicating with viewers.",
    ),
  ),
  'Restrictions?': type(RestrictionsSchema).and(
    type('unknown').describe(
      'A complex type that identifies ways in which you want to restrict distribution of your content.',
    ),
  ),
  'WebACLId?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A unique identifier that specifies the WAF web ACL, if any, to associate with this distribution. To specify a web ACL created using the latest version of WAF, use the ACL ARN, for example <code>arn:aws:wafv2:us-east-1:123456789012:global/webacl/ExampleWebACL/473e64fd-f30b-4765-81a0-62ad96dd167a</code>. To specify a web ACL created using WAF Classic, use the ACL ID, for example <code>473e64fd-f30b-4765-81a0-62ad96dd167a</code>.</p> <p>WAF is a web application firewall that lets you monitor the HTTP and HTTPS requests that are forwarded to CloudFront, and lets you control access to your content. Based on conditions that you specify, such as the IP addresses that requests originate from or the values of query strings, CloudFront responds to requests either with the requested content or with an HTTP 403 status code (Forbidden). You can also configure CloudFront to return a custom error page when a request is blocked. For more information about WAF, see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html">WAF Developer Guide</a>.</p>',
    ),
  ),
  'HttpVersion?': type(HttpVersionSchema).and(
    type('unknown').describe(
      '<p>(Optional) Specify the maximum HTTP version(s) that you want viewers to use to communicate with CloudFront. The default value for new web distributions is <code>http2</code>. Viewers that don\'t support HTTP/2 automatically use an earlier HTTP version.</p> <p>For viewers and CloudFront to use HTTP/2, viewers must support TLSv1.2 or later, and must support Server Name Indication (SNI).</p> <p>For viewers and CloudFront to use HTTP/3, viewers must support TLSv1.3 and Server Name Indication (SNI). CloudFront supports HTTP/3 connection migration to allow the viewer to switch networks without losing connection. For more information about connection migration, see <a href="https://www.rfc-editor.org/rfc/rfc9000.html#name-connection-migration">Connection Migration</a> at RFC 9000. For more information about supported TLSv1.3 ciphers, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html">Supported protocols and ciphers between viewers and CloudFront</a>.</p>',
    ),
  ),
  'IsIPV6Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>If you want CloudFront to respond to IPv6 DNS requests with an IPv6 address for your distribution, specify <code>true</code>. If you specify <code>false</code>, CloudFront responds to IPv6 DNS requests with the DNS response code <code>NOERROR</code> and with no IP addresses. This allows viewers to submit a second request, for an IPv4 address for your distribution.</p> <p>In general, you should enable IPv6 if you have users on IPv6 networks who want to access your content. However, if you're using signed URLs or signed cookies to restrict access to your content, and if you're using a custom policy that includes the <code>IpAddress</code> parameter to restrict the IP addresses that can access your content, don't enable IPv6. If you want to restrict access to some content by IP address and not restrict access to other content (or restrict access but not by IP address), you can create two distributions. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-creating-signed-url-custom-policy.html\">Creating a Signed URL Using a Custom Policy</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you're using an Route 53 Amazon Web Services Integration alias resource record set to route traffic to your CloudFront distribution, you need to create a second alias resource record set when both of the following are true:</p> <ul> <li> <p>You enable IPv6 for the distribution</p> </li> <li> <p>You're using alternate domain names in the URLs for your objects</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html\">Routing Traffic to an Amazon CloudFront Web Distribution by Using Your Domain Name</a> in the <i>Route 53 Amazon Web Services Integration Developer Guide</i>.</p> <p>If you created a CNAME resource record set, either with Route 53 Amazon Web Services Integration or with another DNS service, you don't need to make any changes. A CNAME record will route traffic to your distribution regardless of the IP address format of the viewer request.</p>",
    ),
  ),
  'ContinuousDeploymentPolicyId?': type(StringSchema).and(
    type('unknown').describe(
      'The identifier of a continuous deployment policy. For more information, see <code>CreateContinuousDeploymentPolicy</code>.',
    ),
  ),
  'Staging?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that indicates whether this is a staging distribution. When this value is <code>true</code>, this is a staging distribution. When this value is <code>false</code>, this is not a staging distribution.',
    ),
  ),
}).describe('A distribution configuration.')

export type DistributionConfigSchema = typeof DistributionConfigSchema.infer

export const ICPRecordalStatusSchema = type("'APPROVED' | 'SUSPENDED' | 'PENDING'")

export type ICPRecordalStatusSchema = typeof ICPRecordalStatusSchema.infer

export const AliasICPRecordalSchema = type({
  'CNAME?': type(StringSchema).and(
    type('unknown').describe('A domain name associated with a distribution.'),
  ),
  'ICPRecordalStatus?': type(ICPRecordalStatusSchema).and(
    type('unknown').describe(
      "<p>The Internet Content Provider (ICP) recordal status for a CNAME. The ICPRecordalStatus is set to APPROVED for all CNAMEs (aliases) in regions outside of China.</p> <p>The status values returned are the following:</p> <ul> <li> <p> <b>APPROVED</b> indicates that the associated CNAME has a valid ICP recordal number. Multiple CNAMEs can be associated with a distribution, and CNAMEs can correspond to different ICP recordals. To be marked as APPROVED, that is, valid to use with China region, a CNAME must have one ICP recordal number associated with it.</p> </li> <li> <p> <b>SUSPENDED</b> indicates that the associated CNAME does not have a valid ICP recordal number.</p> </li> <li> <p> <b>PENDING</b> indicates that CloudFront can't determine the ICP recordal status of the CNAME associated with the distribution because there was an error in trying to determine the status. You can try again to see if the error is resolved in which case CloudFront returns an APPROVED or SUSPENDED status.</p> </li> </ul>",
    ),
  ),
}).describe(
  '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions. The status is returned in the CloudFront response; you can\'t configure it yourself.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
)

export type AliasICPRecordalSchema = typeof AliasICPRecordalSchema.infer

export const AliasICPRecordalsSchema = type(type(AliasICPRecordalSchema).and('unknown')).array()

export type AliasICPRecordalsSchema = typeof AliasICPRecordalsSchema.infer

export const DistributionSchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      "The distribution's identifier. For example: <code>E1U5RQF7T870K0</code>.",
    ),
  ),
  ARN: type(StringSchema).and(
    type('unknown').describe("The distribution's Amazon Resource Name (ARN)."),
  ),
  Status: type(StringSchema).and(
    type('unknown').describe(
      "The distribution's status. When the status is <code>Deployed</code>, the distribution's information is fully propagated to all CloudFront edge locations.",
    ),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe('The date and time when the distribution was last modified.'),
  ),
  InProgressInvalidationBatches: type(IntegerSchema).and(
    type('unknown').describe('The number of invalidation batches currently in progress.'),
  ),
  DomainName: type(StringSchema).and(
    type('unknown').describe(
      "The distribution's CloudFront domain name. For example: <code>d111111abcdef8.cloudfront.net</code>.",
    ),
  ),
  'ActiveTrustedSigners?': type(ActiveTrustedSignersSchema).and(
    type('unknown').describe(
      '<important> <p>We recommend using <code>TrustedKeyGroups</code> instead of <code>TrustedSigners</code>.</p> </important> <p>This field contains a list of Amazon Web Services account IDs and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs or signed cookies.</p>',
    ),
  ),
  'ActiveTrustedKeyGroups?': type(ActiveTrustedKeyGroupsSchema).and(
    type('unknown').describe(
      'This field contains a list of key groups and the public keys in each key group that CloudFront can use to verify the signatures of signed URLs or signed cookies.',
    ),
  ),
  DistributionConfig: type(DistributionConfigSchema).and(
    type('unknown').describe("The distribution's configuration."),
  ),
  'AliasICPRecordals?': type(AliasICPRecordalsSchema).and(
    type('unknown').describe(
      '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
    ),
  ),
}).describe(
  'A distribution tells CloudFront where you want content to be delivered from, and the details about how to track and manage content delivery.',
)

export type DistributionSchema = typeof DistributionSchema.infer

export const CopyDistributionResultSchema = type({ 'Distribution?': DistributionSchema })

export type CopyDistributionResultSchema = typeof CopyDistributionResultSchema.infer

export const CNAMEAlreadyExistsSchema = type('unknown')

export type CNAMEAlreadyExistsSchema = typeof CNAMEAlreadyExistsSchema.infer

export const DistributionAlreadyExistsSchema = type('unknown')

export type DistributionAlreadyExistsSchema = typeof DistributionAlreadyExistsSchema.infer

export const InvalidOriginSchema = type('unknown')

export type InvalidOriginSchema = typeof InvalidOriginSchema.infer

export const InvalidOriginAccessIdentitySchema = type('unknown')

export type InvalidOriginAccessIdentitySchema = typeof InvalidOriginAccessIdentitySchema.infer

export const InvalidOriginAccessControlSchema = type('unknown')

export type InvalidOriginAccessControlSchema = typeof InvalidOriginAccessControlSchema.infer

export const InvalidIfMatchVersionSchema = type('unknown')

export type InvalidIfMatchVersionSchema = typeof InvalidIfMatchVersionSchema.infer

export const PreconditionFailedSchema = type('unknown')

export type PreconditionFailedSchema = typeof PreconditionFailedSchema.infer

export const TooManyTrustedSignersSchema = type('unknown')

export type TooManyTrustedSignersSchema = typeof TooManyTrustedSignersSchema.infer

export const TrustedSignerDoesNotExistSchema = type('unknown')

export type TrustedSignerDoesNotExistSchema = typeof TrustedSignerDoesNotExistSchema.infer

export const InvalidViewerCertificateSchema = type('unknown')

export type InvalidViewerCertificateSchema = typeof InvalidViewerCertificateSchema.infer

export const InvalidMinimumProtocolVersionSchema = type('unknown')

export type InvalidMinimumProtocolVersionSchema = typeof InvalidMinimumProtocolVersionSchema.infer

export const MissingBodySchema = type('unknown')

export type MissingBodySchema = typeof MissingBodySchema.infer

export const TooManyDistributionsSchema = type('unknown')

export type TooManyDistributionsSchema = typeof TooManyDistributionsSchema.infer

export const InvalidDefaultRootObjectSchema = type('unknown')

export type InvalidDefaultRootObjectSchema = typeof InvalidDefaultRootObjectSchema.infer

export const InvalidRelativePathSchema = type('unknown')

export type InvalidRelativePathSchema = typeof InvalidRelativePathSchema.infer

export const InvalidErrorCodeSchema = type('unknown')

export type InvalidErrorCodeSchema = typeof InvalidErrorCodeSchema.infer

export const InvalidResponseCodeSchema = type('unknown')

export type InvalidResponseCodeSchema = typeof InvalidResponseCodeSchema.infer

export const InvalidRequiredProtocolSchema = type('unknown')

export type InvalidRequiredProtocolSchema = typeof InvalidRequiredProtocolSchema.infer

export const NoSuchOriginSchema = type('unknown')

export type NoSuchOriginSchema = typeof NoSuchOriginSchema.infer

export const TooManyOriginsSchema = type('unknown')

export type TooManyOriginsSchema = typeof TooManyOriginsSchema.infer

export const TooManyOriginGroupsPerDistributionSchema = type('unknown')

export type TooManyOriginGroupsPerDistributionSchema =
  typeof TooManyOriginGroupsPerDistributionSchema.infer

export const TooManyCacheBehaviorsSchema = type('unknown')

export type TooManyCacheBehaviorsSchema = typeof TooManyCacheBehaviorsSchema.infer

export const TooManyCookieNamesInWhiteListSchema = type('unknown')

export type TooManyCookieNamesInWhiteListSchema = typeof TooManyCookieNamesInWhiteListSchema.infer

export const InvalidForwardCookiesSchema = type('unknown')

export type InvalidForwardCookiesSchema = typeof InvalidForwardCookiesSchema.infer

export const TooManyHeadersInForwardedValuesSchema = type('unknown')

export type TooManyHeadersInForwardedValuesSchema =
  typeof TooManyHeadersInForwardedValuesSchema.infer

export const InvalidHeadersForS3OriginSchema = type('unknown')

export type InvalidHeadersForS3OriginSchema = typeof InvalidHeadersForS3OriginSchema.infer

export const InconsistentQuantitiesSchema = type('unknown')

export type InconsistentQuantitiesSchema = typeof InconsistentQuantitiesSchema.infer

export const TooManyCertificatesSchema = type('unknown')

export type TooManyCertificatesSchema = typeof TooManyCertificatesSchema.infer

export const InvalidLocationCodeSchema = type('unknown')

export type InvalidLocationCodeSchema = typeof InvalidLocationCodeSchema.infer

export const InvalidGeoRestrictionParameterSchema = type('unknown')

export type InvalidGeoRestrictionParameterSchema = typeof InvalidGeoRestrictionParameterSchema.infer

export const InvalidProtocolSettingsSchema = type('unknown')

export type InvalidProtocolSettingsSchema = typeof InvalidProtocolSettingsSchema.infer

export const InvalidTTLOrderSchema = type('unknown')

export type InvalidTTLOrderSchema = typeof InvalidTTLOrderSchema.infer

export const InvalidWebACLIdSchema = type('unknown')

export type InvalidWebACLIdSchema = typeof InvalidWebACLIdSchema.infer

export const TooManyOriginCustomHeadersSchema = type('unknown')

export type TooManyOriginCustomHeadersSchema = typeof TooManyOriginCustomHeadersSchema.infer

export const TooManyQueryStringParametersSchema = type('unknown')

export type TooManyQueryStringParametersSchema = typeof TooManyQueryStringParametersSchema.infer

export const InvalidQueryStringParametersSchema = type('unknown')

export type InvalidQueryStringParametersSchema = typeof InvalidQueryStringParametersSchema.infer

export const TooManyDistributionsWithLambdaAssociationsSchema = type('unknown')

export type TooManyDistributionsWithLambdaAssociationsSchema =
  typeof TooManyDistributionsWithLambdaAssociationsSchema.infer

export const TooManyDistributionsWithSingleFunctionARNSchema = type('unknown')

export type TooManyDistributionsWithSingleFunctionARNSchema =
  typeof TooManyDistributionsWithSingleFunctionARNSchema.infer

export const TooManyLambdaFunctionAssociationsSchema = type('unknown')

export type TooManyLambdaFunctionAssociationsSchema =
  typeof TooManyLambdaFunctionAssociationsSchema.infer

export const InvalidLambdaFunctionAssociationSchema = type('unknown')

export type InvalidLambdaFunctionAssociationSchema =
  typeof InvalidLambdaFunctionAssociationSchema.infer

export const TooManyDistributionsWithFunctionAssociationsSchema = type('unknown')

export type TooManyDistributionsWithFunctionAssociationsSchema =
  typeof TooManyDistributionsWithFunctionAssociationsSchema.infer

export const TooManyFunctionAssociationsSchema = type('unknown')

export type TooManyFunctionAssociationsSchema = typeof TooManyFunctionAssociationsSchema.infer

export const InvalidFunctionAssociationSchema = type('unknown')

export type InvalidFunctionAssociationSchema = typeof InvalidFunctionAssociationSchema.infer

export const InvalidOriginReadTimeoutSchema = type('unknown')

export type InvalidOriginReadTimeoutSchema = typeof InvalidOriginReadTimeoutSchema.infer

export const InvalidOriginKeepaliveTimeoutSchema = type('unknown')

export type InvalidOriginKeepaliveTimeoutSchema = typeof InvalidOriginKeepaliveTimeoutSchema.infer

export const NoSuchFieldLevelEncryptionConfigSchema = type('unknown')

export type NoSuchFieldLevelEncryptionConfigSchema =
  typeof NoSuchFieldLevelEncryptionConfigSchema.infer

export const IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema = type('unknown')

export type IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema =
  typeof IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema.infer

export const TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema = type('unknown')

export type TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema =
  typeof TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema.infer

export const NoSuchCachePolicySchema = type('unknown')

export type NoSuchCachePolicySchema = typeof NoSuchCachePolicySchema.infer

export const TooManyDistributionsAssociatedToCachePolicySchema = type('unknown')

export type TooManyDistributionsAssociatedToCachePolicySchema =
  typeof TooManyDistributionsAssociatedToCachePolicySchema.infer

export const TooManyDistributionsAssociatedToOriginAccessControlSchema = type('unknown')

export type TooManyDistributionsAssociatedToOriginAccessControlSchema =
  typeof TooManyDistributionsAssociatedToOriginAccessControlSchema.infer

export const NoSuchResponseHeadersPolicySchema = type('unknown')

export type NoSuchResponseHeadersPolicySchema = typeof NoSuchResponseHeadersPolicySchema.infer

export const TooManyDistributionsAssociatedToResponseHeadersPolicySchema = type('unknown')

export type TooManyDistributionsAssociatedToResponseHeadersPolicySchema =
  typeof TooManyDistributionsAssociatedToResponseHeadersPolicySchema.infer

export const NoSuchOriginRequestPolicySchema = type('unknown')

export type NoSuchOriginRequestPolicySchema = typeof NoSuchOriginRequestPolicySchema.infer

export const TooManyDistributionsAssociatedToOriginRequestPolicySchema = type('unknown')

export type TooManyDistributionsAssociatedToOriginRequestPolicySchema =
  typeof TooManyDistributionsAssociatedToOriginRequestPolicySchema.infer

export const TooManyDistributionsAssociatedToKeyGroupSchema = type('unknown')

export type TooManyDistributionsAssociatedToKeyGroupSchema =
  typeof TooManyDistributionsAssociatedToKeyGroupSchema.infer

export const TooManyKeyGroupsAssociatedToDistributionSchema = type('unknown')

export type TooManyKeyGroupsAssociatedToDistributionSchema =
  typeof TooManyKeyGroupsAssociatedToDistributionSchema.infer

export const TrustedKeyGroupDoesNotExistSchema = type('unknown')

export type TrustedKeyGroupDoesNotExistSchema = typeof TrustedKeyGroupDoesNotExistSchema.infer

export const NoSuchRealtimeLogConfigSchema = type('unknown')

export type NoSuchRealtimeLogConfigSchema = typeof NoSuchRealtimeLogConfigSchema.infer

export const RealtimeLogConfigOwnerMismatchSchema = type('unknown')

export type RealtimeLogConfigOwnerMismatchSchema = typeof RealtimeLogConfigOwnerMismatchSchema.infer

export const CachePolicyHeaderBehaviorSchema = type("'none' | 'whitelist'")

export type CachePolicyHeaderBehaviorSchema = typeof CachePolicyHeaderBehaviorSchema.infer

export const CachePolicyHeadersConfigSchema = type({
  HeaderBehavior: type(CachePolicyHeaderBehaviorSchema).and(
    type('unknown').describe(
      '<p>Determines whether any HTTP headers are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No HTTP headers are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any headers that are listed in an <code>OriginRequestPolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the HTTP headers that are listed in the <code>Headers</code> type are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> </ul>',
    ),
  ),
  'Headers?': HeadersSchema,
}).describe(
  'An object that determines whether any HTTP headers (and if so, which headers) are included in the cache key and in requests that CloudFront sends to the origin.',
)

export type CachePolicyHeadersConfigSchema = typeof CachePolicyHeadersConfigSchema.infer

export const CachePolicyCookieBehaviorSchema = type("'none' | 'whitelist' | 'allExcept' | 'all'")

export type CachePolicyCookieBehaviorSchema = typeof CachePolicyCookieBehaviorSchema.infer

export const CachePolicyCookiesConfigSchema = type({
  CookieBehavior: type(CachePolicyCookieBehaviorSchema).and(
    type('unknown').describe(
      '<p>Determines whether any cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No cookies in viewer requests are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any cookies that are listed in an <code>OriginRequestPolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the cookies in viewer requests that are listed in the <code>CookieNames</code> type are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those that are listed in the <code>CookieNames</code> type, which are not included.</p> </li> <li> <p> <code>all</code> – All cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> </ul>',
    ),
  ),
  'Cookies?': CookieNamesSchema,
}).describe(
  'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in the cache key and in requests that CloudFront sends to the origin.',
)

export type CachePolicyCookiesConfigSchema = typeof CachePolicyCookiesConfigSchema.infer

export const CachePolicyQueryStringBehaviorSchema = type(
  "'none' | 'whitelist' | 'allExcept' | 'all'",
)

export type CachePolicyQueryStringBehaviorSchema = typeof CachePolicyQueryStringBehaviorSchema.infer

export const QueryStringNamesListSchema = type(type(StringSchema).and('unknown')).array()

export type QueryStringNamesListSchema = typeof QueryStringNamesListSchema.infer

export const QueryStringNamesSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of query string names in the <code>Items</code> list.'),
  ),
  'Items?': type(QueryStringNamesListSchema).and(
    type('unknown').describe('A list of query string names.'),
  ),
}).describe('Contains a list of query string names.')

export type QueryStringNamesSchema = typeof QueryStringNamesSchema.infer

export const CachePolicyQueryStringsConfigSchema = type({
  QueryStringBehavior: type(CachePolicyQueryStringBehaviorSchema).and(
    type('unknown').describe(
      '<p>Determines whether any URL query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No query strings in viewer requests are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any query strings that are listed in an <code>OriginRequestPolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the query strings in viewer requests that are listed in the <code>QueryStringNames</code> type are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin, <i> <b>except</b> </i> those that are listed in the <code>QueryStringNames</code> type, which are not included.</p> </li> <li> <p> <code>all</code> – All query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> </ul>',
    ),
  ),
  'QueryStrings?': type(QueryStringNamesSchema).and(
    type('unknown').describe(
      'Contains the specific query strings in viewer requests that either <i> <b>are</b> </i> or <i> <b>are not</b> </i> included in the cache key and in requests that CloudFront sends to the origin. The behavior depends on whether the <code>QueryStringBehavior</code> field in the <code>CachePolicyQueryStringsConfig</code> type is set to <code>whitelist</code> (the listed query strings <i> <b>are</b> </i> included) or <code>allExcept</code> (the listed query strings <i> <b>are not</b> </i> included, but all other query strings are).',
    ),
  ),
}).describe(
  'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in the cache key and in requests that CloudFront sends to the origin.',
)

export type CachePolicyQueryStringsConfigSchema = typeof CachePolicyQueryStringsConfigSchema.infer

export const ParametersInCacheKeyAndForwardedToOriginSchema = type({
  EnableAcceptEncodingGzip: type(BooleanSchema).and(
    type('unknown').describe(
      "<p>A flag that can affect whether the <code>Accept-Encoding</code> HTTP header is included in the cache key and included in requests that CloudFront sends to the origin.</p> <p>This field is related to the <code>EnableAcceptEncodingBrotli</code> field. If one or both of these fields is <code>true</code> <i>and</i> the viewer request includes the <code>Accept-Encoding</code> header, then CloudFront does the following:</p> <ul> <li> <p>Normalizes the value of the viewer's <code>Accept-Encoding</code> header</p> </li> <li> <p>Includes the normalized header in the cache key</p> </li> <li> <p>Includes the normalized header in the request to the origin, if a request is necessary</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects\">Compression support</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you set this value to <code>true</code>, and this cache behavior also has an origin request policy attached, do not include the <code>Accept-Encoding</code> header in the origin request policy. CloudFront always includes the <code>Accept-Encoding</code> header in origin requests when the value of this field is <code>true</code>, so including this header in an origin request policy has no effect.</p> <p>If both of these fields are <code>false</code>, then CloudFront treats the <code>Accept-Encoding</code> header the same as any other HTTP header in the viewer request. By default, it's not included in the cache key and it's not included in origin requests. In this case, you can manually add <code>Accept-Encoding</code> to the headers whitelist like any other HTTP header.</p>",
    ),
  ),
  'EnableAcceptEncodingBrotli?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>A flag that can affect whether the <code>Accept-Encoding</code> HTTP header is included in the cache key and included in requests that CloudFront sends to the origin.</p> <p>This field is related to the <code>EnableAcceptEncodingGzip</code> field. If one or both of these fields is <code>true</code> <i>and</i> the viewer request includes the <code>Accept-Encoding</code> header, then CloudFront does the following:</p> <ul> <li> <p>Normalizes the value of the viewer's <code>Accept-Encoding</code> header</p> </li> <li> <p>Includes the normalized header in the cache key</p> </li> <li> <p>Includes the normalized header in the request to the origin, if a request is necessary</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects\">Compression support</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you set this value to <code>true</code>, and this cache behavior also has an origin request policy attached, do not include the <code>Accept-Encoding</code> header in the origin request policy. CloudFront always includes the <code>Accept-Encoding</code> header in origin requests when the value of this field is <code>true</code>, so including this header in an origin request policy has no effect.</p> <p>If both of these fields are <code>false</code>, then CloudFront treats the <code>Accept-Encoding</code> header the same as any other HTTP header in the viewer request. By default, it's not included in the cache key and it's not included in origin requests. In this case, you can manually add <code>Accept-Encoding</code> to the headers whitelist like any other HTTP header.</p>",
    ),
  ),
  HeadersConfig: type(CachePolicyHeadersConfigSchema).and(
    type('unknown').describe(
      'An object that determines whether any HTTP headers (and if so, which headers) are included in the cache key and in requests that CloudFront sends to the origin.',
    ),
  ),
  CookiesConfig: type(CachePolicyCookiesConfigSchema).and(
    type('unknown').describe(
      'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in the cache key and in requests that CloudFront sends to the origin.',
    ),
  ),
  QueryStringsConfig: type(CachePolicyQueryStringsConfigSchema).and(
    type('unknown').describe(
      'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in the cache key and in requests that CloudFront sends to the origin.',
    ),
  ),
}).describe(
  "<p>This object determines the values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find an object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
)

export type ParametersInCacheKeyAndForwardedToOriginSchema =
  typeof ParametersInCacheKeyAndForwardedToOriginSchema.infer

export const CachePolicyConfigSchema = type({
  'Comment?': type(StringSchema).and(
    type('unknown').describe(
      'A comment to describe the cache policy. The comment cannot be longer than 128 characters.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('A unique name to identify the cache policy.'),
  ),
  'DefaultTTL?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The default amount of time, in seconds, that you want objects to stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. CloudFront uses this value as the object\'s time to live (TTL) only when the origin does <i>not</i> send <code>Cache-Control</code> or <code>Expires</code> headers with the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default value for this field is 86400 seconds (one day). If the value of <code>MinTTL</code> is more than 86400 seconds, then the default value for this field is the same as the value of <code>MinTTL</code>.</p>',
    ),
  ),
  'MaxTTL?': type(LongSchema).and(
    type('unknown').describe(
      '<p>The maximum amount of time, in seconds, that objects stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. CloudFront uses this value only when the origin sends <code>Cache-Control</code> or <code>Expires</code> headers with the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default value for this field is 31536000 seconds (one year). If the value of <code>MinTTL</code> or <code>DefaultTTL</code> is more than 31536000 seconds, then the default value for this field is the same as the value of <code>DefaultTTL</code>.</p>',
    ),
  ),
  MinTTL: type(LongSchema).and(
    type('unknown').describe(
      'The minimum amount of time, in seconds, that you want objects to stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  'ParametersInCacheKeyAndForwardedToOrigin?': type(
    ParametersInCacheKeyAndForwardedToOriginSchema,
  ).and(
    type('unknown').describe(
      'The HTTP headers, cookies, and URL query strings to include in the cache key. The values included in the cache key are also included in requests that CloudFront sends to the origin.',
    ),
  ),
}).describe(
  "<p>A cache policy configuration.</p> <p>This configuration determines the following:</p> <ul> <li> <p>The values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> </li> <li> <p>The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.</p> </li> </ul> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find a valid object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
)

export type CachePolicyConfigSchema = typeof CachePolicyConfigSchema.infer

export const CachePolicySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the cache policy.'),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe('The date and time when the cache policy was last modified.'),
  ),
  CachePolicyConfig: type(CachePolicyConfigSchema).and(
    type('unknown').describe('The cache policy configuration.'),
  ),
}).describe(
  "<p>A cache policy.</p> <p>When it's attached to a cache behavior, the cache policy determines the following:</p> <ul> <li> <p>The values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> </li> <li> <p>The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.</p> </li> </ul> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find a valid object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
)

export type CachePolicySchema = typeof CachePolicySchema.infer

export const CreateCachePolicyResultSchema = type({
  'CachePolicy?': type(CachePolicySchema).and(type('unknown').describe('A cache policy.')),
})

export type CreateCachePolicyResultSchema = typeof CreateCachePolicyResultSchema.infer

export const CachePolicyAlreadyExistsSchema = type('unknown')

export type CachePolicyAlreadyExistsSchema = typeof CachePolicyAlreadyExistsSchema.infer

export const TooManyCachePoliciesSchema = type('unknown')

export type TooManyCachePoliciesSchema = typeof TooManyCachePoliciesSchema.infer

export const TooManyHeadersInCachePolicySchema = type('unknown')

export type TooManyHeadersInCachePolicySchema = typeof TooManyHeadersInCachePolicySchema.infer

export const TooManyCookiesInCachePolicySchema = type('unknown')

export type TooManyCookiesInCachePolicySchema = typeof TooManyCookiesInCachePolicySchema.infer

export const TooManyQueryStringsInCachePolicySchema = type('unknown')

export type TooManyQueryStringsInCachePolicySchema =
  typeof TooManyQueryStringsInCachePolicySchema.infer

export const CloudFrontOriginAccessIdentityConfigSchema = type({
  CallerReference: type(StringSchema).and(
    type('unknown').describe(
      "<p>A unique value (for example, a date-time stamp) that ensures that the request can't be replayed.</p> <p>If the value of <code>CallerReference</code> is new (regardless of the content of the <code>CloudFrontOriginAccessIdentityConfig</code> object), a new origin access identity is created.</p> <p>If the <code>CallerReference</code> is a value already sent in a previous identity request, and the content of the <code>CloudFrontOriginAccessIdentityConfig</code> is identical to the original request (ignoring white space), the response includes the same information returned to the original request.</p> <p>If the <code>CallerReference</code> is a value you already sent in a previous request to create an identity, but the content of the <code>CloudFrontOriginAccessIdentityConfig</code> is different from the original request, CloudFront returns a <code>CloudFrontOriginAccessIdentityAlreadyExists</code> error. </p>",
    ),
  ),
  Comment: type(StringSchema).and(
    type('unknown').describe(
      'A comment to describe the origin access identity. The comment cannot be longer than 128 characters.',
    ),
  ),
}).describe(
  'Origin access identity configuration. Send a <code>GET</code> request to the <code>/<i>CloudFront API version</i>/CloudFront/identity ID/config</code> resource.',
)

export type CloudFrontOriginAccessIdentityConfigSchema =
  typeof CloudFrontOriginAccessIdentityConfigSchema.infer

export const CloudFrontOriginAccessIdentitySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The ID for the origin access identity, for example, <code>E74FTE3AJFJ256A</code>. ',
    ),
  ),
  S3CanonicalUserId: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon S3 canonical user ID for the origin access identity, used when giving the origin access identity read permission to an object in Amazon S3.',
    ),
  ),
  'CloudFrontOriginAccessIdentityConfig?': type(CloudFrontOriginAccessIdentityConfigSchema).and(
    type('unknown').describe('The current configuration information for the identity.'),
  ),
}).describe('CloudFront origin access identity.')

export type CloudFrontOriginAccessIdentitySchema = typeof CloudFrontOriginAccessIdentitySchema.infer

export const CreateCloudFrontOriginAccessIdentityResultSchema = type({
  'CloudFrontOriginAccessIdentity?': type(CloudFrontOriginAccessIdentitySchema).and(
    type('unknown').describe("The origin access identity's information."),
  ),
}).describe('The returned result of the corresponding request.')

export type CreateCloudFrontOriginAccessIdentityResultSchema =
  typeof CreateCloudFrontOriginAccessIdentityResultSchema.infer

export const CloudFrontOriginAccessIdentityAlreadyExistsSchema = type('unknown')

export type CloudFrontOriginAccessIdentityAlreadyExistsSchema =
  typeof CloudFrontOriginAccessIdentityAlreadyExistsSchema.infer

export const TooManyCloudFrontOriginAccessIdentitiesSchema = type('unknown')

export type TooManyCloudFrontOriginAccessIdentitiesSchema =
  typeof TooManyCloudFrontOriginAccessIdentitiesSchema.infer

export const StagingDistributionDnsNameListSchema = type(type(StringSchema).and('unknown')).array()

export type StagingDistributionDnsNameListSchema = typeof StagingDistributionDnsNameListSchema.infer

export const StagingDistributionDnsNamesSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of CloudFront domain names in your staging distribution.'),
  ),
  'Items?': type(StagingDistributionDnsNameListSchema).and(
    type('unknown').describe('The CloudFront domain name of the staging distribution.'),
  ),
}).describe('The CloudFront domain name of the staging distribution.')

export type StagingDistributionDnsNamesSchema = typeof StagingDistributionDnsNamesSchema.infer

export const FloatSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type FloatSchema = typeof FloatSchema.infer

export const SessionStickinessConfigSchema = type({
  IdleTTL: type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The amount of time after which you want sessions to cease if no requests are received. Allowed values are 300–3600 seconds (5–60 minutes).</p> <p>The value must be less than or equal to <code>MaximumTTL</code>.</p>',
    ),
  ),
  MaximumTTL: type(IntegerSchema).and(
    type('unknown').describe(
      '<p>The maximum amount of time to consider requests from the viewer as being part of the same session. Allowed values are 300–3600 seconds (5–60 minutes).</p> <p>The value must be less than or equal to <code>IdleTTL</code>.</p>',
    ),
  ),
}).describe(
  "Session stickiness provides the ability to define multiple requests from a single viewer as a single session. This prevents the potentially inconsistent experience of sending some of a given user's requests to your staging distribution, while others are sent to your primary distribution. Define the session duration using TTL values.",
)

export type SessionStickinessConfigSchema = typeof SessionStickinessConfigSchema.infer

export const ContinuousDeploymentSingleWeightConfigSchema = type({
  Weight: type(FloatSchema).and(
    type('unknown').describe(
      'The percentage of traffic to send to a staging distribution, expressed as a decimal number between 0 and .15.',
    ),
  ),
  'SessionStickinessConfig?': SessionStickinessConfigSchema,
}).describe('Contains the percentage of traffic to send to a staging distribution.')

export type ContinuousDeploymentSingleWeightConfigSchema =
  typeof ContinuousDeploymentSingleWeightConfigSchema.infer

export const ContinuousDeploymentSingleHeaderConfigSchema = type({
  Header: type(StringSchema).and(
    type('unknown').describe(
      'The request header name that you want CloudFront to send to your staging distribution. The header must contain the prefix <code>aws-cf-cd-</code>.',
    ),
  ),
  Value: type(StringSchema).and(type('unknown').describe('The request header value.')),
}).describe(
  'This configuration determines which HTTP requests are sent to the staging distribution. If the HTTP request contains a header and value that matches what you specify here, the request is sent to the staging distribution. Otherwise the request is sent to the primary distribution.',
)

export type ContinuousDeploymentSingleHeaderConfigSchema =
  typeof ContinuousDeploymentSingleHeaderConfigSchema.infer

export const ContinuousDeploymentPolicyTypeSchema = type("'SingleWeight' | 'SingleHeader'")

export type ContinuousDeploymentPolicyTypeSchema = typeof ContinuousDeploymentPolicyTypeSchema.infer

export const TrafficConfigSchema = type({
  'SingleWeightConfig?': type(ContinuousDeploymentSingleWeightConfigSchema).and(
    type('unknown').describe(
      'Contains the percentage of traffic to send to the staging distribution.',
    ),
  ),
  'SingleHeaderConfig?': type(ContinuousDeploymentSingleHeaderConfigSchema).and(
    type('unknown').describe(
      'Determines which HTTP requests are sent to the staging distribution.',
    ),
  ),
  Type: type(ContinuousDeploymentPolicyTypeSchema).and(
    type('unknown').describe('The type of traffic configuration.'),
  ),
}).describe('The traffic configuration of your continuous deployment.')

export type TrafficConfigSchema = typeof TrafficConfigSchema.infer

export const ContinuousDeploymentPolicyConfigSchema = type({
  StagingDistributionDnsNames: type(StagingDistributionDnsNamesSchema).and(
    type('unknown').describe(
      'The CloudFront domain name of the staging distribution. For example: <code>d111111abcdef8.cloudfront.net</code>.',
    ),
  ),
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that indicates whether this continuous deployment policy is enabled (in effect). When this value is <code>true</code>, this policy is enabled and in effect. When this value is <code>false</code>, this policy is not enabled and has no effect.',
    ),
  ),
  'TrafficConfig?': type(TrafficConfigSchema).and(
    type('unknown').describe(
      'Contains the parameters for routing production traffic from your primary to staging distributions.',
    ),
  ),
}).describe('Contains the configuration for a continuous deployment policy.')

export type ContinuousDeploymentPolicyConfigSchema =
  typeof ContinuousDeploymentPolicyConfigSchema.infer

export const ContinuousDeploymentPolicySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe('The identifier of the continuous deployment policy.'),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time the continuous deployment policy was last modified.',
    ),
  ),
  ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfigSchema,
}).describe('A continuous deployment policy.')

export type ContinuousDeploymentPolicySchema = typeof ContinuousDeploymentPolicySchema.infer

export const CreateContinuousDeploymentPolicyResultSchema = type({
  'ContinuousDeploymentPolicy?': type(ContinuousDeploymentPolicySchema).and(
    type('unknown').describe('A continuous deployment policy.'),
  ),
})

export type CreateContinuousDeploymentPolicyResultSchema =
  typeof CreateContinuousDeploymentPolicyResultSchema.infer

export const ContinuousDeploymentPolicyAlreadyExistsSchema = type('unknown')

export type ContinuousDeploymentPolicyAlreadyExistsSchema =
  typeof ContinuousDeploymentPolicyAlreadyExistsSchema.infer

export const TooManyContinuousDeploymentPoliciesSchema = type('unknown')

export type TooManyContinuousDeploymentPoliciesSchema =
  typeof TooManyContinuousDeploymentPoliciesSchema.infer

export const StagingDistributionInUseSchema = type('unknown')

export type StagingDistributionInUseSchema = typeof StagingDistributionInUseSchema.infer

export const CreateDistributionResultSchema = type({
  'Distribution?': type(DistributionSchema).and(
    type('unknown').describe("The distribution's information."),
  ),
}).describe('The returned result of the corresponding request.')

export type CreateDistributionResultSchema = typeof CreateDistributionResultSchema.infer

export const IllegalOriginAccessConfigurationSchema = type('unknown')

export type IllegalOriginAccessConfigurationSchema =
  typeof IllegalOriginAccessConfigurationSchema.infer

export const ContinuousDeploymentPolicyInUseSchema = type('unknown')

export type ContinuousDeploymentPolicyInUseSchema =
  typeof ContinuousDeploymentPolicyInUseSchema.infer

export const NoSuchContinuousDeploymentPolicySchema = type('unknown')

export type NoSuchContinuousDeploymentPolicySchema =
  typeof NoSuchContinuousDeploymentPolicySchema.infer

export const InvalidDomainNameForOriginAccessControlSchema = type('unknown')

export type InvalidDomainNameForOriginAccessControlSchema =
  typeof InvalidDomainNameForOriginAccessControlSchema.infer

export const CreateDistributionWithTagsResultSchema = type({
  'Distribution?': type(DistributionSchema).and(
    type('unknown').describe("The distribution's information."),
  ),
}).describe('The returned result of the corresponding request.')

export type CreateDistributionWithTagsResultSchema =
  typeof CreateDistributionWithTagsResultSchema.infer

export const TagKeySchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
  .describe(
    '<p>A string that contains <code>Tag</code> key.</p> <p>The string length should be between 1 and 128 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
  )

export type TagKeySchema = typeof TagKeySchema.infer

export const TagValueSchema = type('string')
  .and(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u)
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type TagValueSchema = typeof TagValueSchema.infer

export const TagSchema = type({
  Key: type(TagKeySchema).and(
    type('unknown').describe(
      '<p>A string that contains <code>Tag</code> key.</p> <p>The string length should be between 1 and 128 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      '<p>A string that contains an optional <code>Tag</code> value.</p> <p>The string length should be between 0 and 256 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
    ),
  ),
}).describe('A complex type that contains <code>Tag</code> key and <code>Tag</code> value.')

export type TagSchema = typeof TagSchema.infer

export const TagListSchema = type(type(TagSchema).and('unknown')).array()

export type TagListSchema = typeof TagListSchema.infer

export const TagsSchema = type({
  'Items?': type(TagListSchema).and(
    type('unknown').describe('A complex type that contains <code>Tag</code> elements.'),
  ),
}).describe('A complex type that contains zero or more <code>Tag</code> elements.')

export type TagsSchema = typeof TagsSchema.infer

export const InvalidTaggingSchema = type('unknown')

export type InvalidTaggingSchema = typeof InvalidTaggingSchema.infer

export const QueryArgProfileSchema = type({
  QueryArg: type(StringSchema).and(
    type('unknown').describe(
      'Query argument for field-level encryption query argument-profile mapping.',
    ),
  ),
  ProfileId: type(StringSchema).and(
    type('unknown').describe(
      'ID of profile to use for field-level encryption query argument-profile mapping',
    ),
  ),
}).describe('Query argument-profile mapping for field-level encryption.')

export type QueryArgProfileSchema = typeof QueryArgProfileSchema.infer

export const QueryArgProfileListSchema = type(type(QueryArgProfileSchema).and('unknown')).array()

export type QueryArgProfileListSchema = typeof QueryArgProfileListSchema.infer

export const QueryArgProfilesSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'Number of profiles for query argument-profile mapping for field-level encryption.',
    ),
  ),
  'Items?': type(QueryArgProfileListSchema).and(
    type('unknown').describe(
      'Number of items for query argument-profile mapping for field-level encryption.',
    ),
  ),
}).describe('Query argument-profile mapping for field-level encryption.')

export type QueryArgProfilesSchema = typeof QueryArgProfilesSchema.infer

export const QueryArgProfileConfigSchema = type({
  ForwardWhenQueryArgProfileIsUnknown: type(BooleanSchema).and(
    type('unknown').describe(
      'Flag to set if you want a request to be forwarded to the origin even if the profile specified by the field-level encryption query argument, fle-profile, is unknown.',
    ),
  ),
  'QueryArgProfiles?': type(QueryArgProfilesSchema).and(
    type('unknown').describe(
      'Profiles specified for query argument-profile mapping for field-level encryption.',
    ),
  ),
}).describe('Configuration for query argument-profile mapping for field-level encryption.')

export type QueryArgProfileConfigSchema = typeof QueryArgProfileConfigSchema.infer

export const FormatSchema = type("'URLEncoded'")

export type FormatSchema = typeof FormatSchema.infer

export const ContentTypeProfileSchema = type({
  Format: type(FormatSchema).and(
    type('unknown').describe(
      'The format for a field-level encryption content type-profile mapping.',
    ),
  ),
  'ProfileId?': type(StringSchema).and(
    type('unknown').describe(
      'The profile ID for a field-level encryption content type-profile mapping.',
    ),
  ),
  ContentType: type(StringSchema).and(
    type('unknown').describe(
      'The content type for a field-level encryption content type-profile mapping.',
    ),
  ),
}).describe('A field-level encryption content type profile.')

export type ContentTypeProfileSchema = typeof ContentTypeProfileSchema.infer

export const ContentTypeProfileListSchema = type(
  type(ContentTypeProfileSchema).and('unknown'),
).array()

export type ContentTypeProfileListSchema = typeof ContentTypeProfileListSchema.infer

export const ContentTypeProfilesSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of field-level encryption content type-profile mappings.'),
  ),
  'Items?': type(ContentTypeProfileListSchema).and(
    type('unknown').describe('Items in a field-level encryption content type-profile mapping.'),
  ),
}).describe('Field-level encryption content type-profile.')

export type ContentTypeProfilesSchema = typeof ContentTypeProfilesSchema.infer

export const ContentTypeProfileConfigSchema = type({
  ForwardWhenContentTypeIsUnknown: type(BooleanSchema).and(
    type('unknown').describe(
      'The setting in a field-level encryption content type-profile mapping that specifies what to do when an unknown content type is provided for the profile. If true, content is forwarded without being encrypted when the content type is unknown. If false (the default), an error is returned when the content type is unknown.',
    ),
  ),
  'ContentTypeProfiles?': type(ContentTypeProfilesSchema).and(
    type('unknown').describe(
      'The configuration for a field-level encryption content type-profile.',
    ),
  ),
}).describe('The configuration for a field-level encryption content type-profile mapping.')

export type ContentTypeProfileConfigSchema = typeof ContentTypeProfileConfigSchema.infer

export const FieldLevelEncryptionConfigSchema = type({
  CallerReference: type(StringSchema).and(
    type('unknown').describe("A unique number that ensures the request can't be replayed."),
  ),
  'Comment?': type(StringSchema).and(
    type('unknown').describe(
      'An optional comment about the configuration. The comment cannot be longer than 128 characters.',
    ),
  ),
  'QueryArgProfileConfig?': type(QueryArgProfileConfigSchema).and(
    type('unknown').describe(
      "A complex data type that specifies when to forward content if a profile isn't found and the profile that can be provided as a query argument in a request.",
    ),
  ),
  'ContentTypeProfileConfig?': type(ContentTypeProfileConfigSchema).and(
    type('unknown').describe(
      "A complex data type that specifies when to forward content if a content type isn't recognized and profiles to use as by default in a request if a query argument doesn't specify a profile to use.",
    ),
  ),
}).describe(
  'A complex data type that includes the profile configurations specified for field-level encryption.',
)

export type FieldLevelEncryptionConfigSchema = typeof FieldLevelEncryptionConfigSchema.infer

export const FieldLevelEncryptionSchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The configuration ID for a field-level encryption configuration which includes a set of profiles that specify certain selected data fields to be encrypted by specific public keys.',
    ),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe('The last time the field-level encryption configuration was changed.'),
  ),
  FieldLevelEncryptionConfig: type(FieldLevelEncryptionConfigSchema).and(
    type('unknown').describe(
      'A complex data type that includes the profile configurations specified for field-level encryption.',
    ),
  ),
}).describe(
  'A complex data type that includes the profile configurations and other options specified for field-level encryption.',
)

export type FieldLevelEncryptionSchema = typeof FieldLevelEncryptionSchema.infer

export const CreateFieldLevelEncryptionConfigResultSchema = type({
  'FieldLevelEncryption?': type(FieldLevelEncryptionSchema).and(
    type('unknown').describe(
      'Returned when you create a new field-level encryption configuration.',
    ),
  ),
})

export type CreateFieldLevelEncryptionConfigResultSchema =
  typeof CreateFieldLevelEncryptionConfigResultSchema.infer

export const NoSuchFieldLevelEncryptionProfileSchema = type('unknown')

export type NoSuchFieldLevelEncryptionProfileSchema =
  typeof NoSuchFieldLevelEncryptionProfileSchema.infer

export const FieldLevelEncryptionConfigAlreadyExistsSchema = type('unknown')

export type FieldLevelEncryptionConfigAlreadyExistsSchema =
  typeof FieldLevelEncryptionConfigAlreadyExistsSchema.infer

export const TooManyFieldLevelEncryptionConfigsSchema = type('unknown')

export type TooManyFieldLevelEncryptionConfigsSchema =
  typeof TooManyFieldLevelEncryptionConfigsSchema.infer

export const TooManyFieldLevelEncryptionQueryArgProfilesSchema = type('unknown')

export type TooManyFieldLevelEncryptionQueryArgProfilesSchema =
  typeof TooManyFieldLevelEncryptionQueryArgProfilesSchema.infer

export const TooManyFieldLevelEncryptionContentTypeProfilesSchema = type('unknown')

export type TooManyFieldLevelEncryptionContentTypeProfilesSchema =
  typeof TooManyFieldLevelEncryptionContentTypeProfilesSchema.infer

export const QueryArgProfileEmptySchema = type('unknown')

export type QueryArgProfileEmptySchema = typeof QueryArgProfileEmptySchema.infer

export const FieldPatternListSchema = type(type(StringSchema).and('unknown')).array()

export type FieldPatternListSchema = typeof FieldPatternListSchema.infer

export const FieldPatternsSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of field-level encryption field patterns.'),
  ),
  'Items?': type(FieldPatternListSchema).and(
    type('unknown').describe('An array of the field-level encryption field patterns.'),
  ),
}).describe(
  'A complex data type that includes the field patterns to match for field-level encryption.',
)

export type FieldPatternsSchema = typeof FieldPatternsSchema.infer

export const EncryptionEntitySchema = type({
  PublicKeyId: type(StringSchema).and(
    type('unknown').describe(
      'The public key associated with a set of field-level encryption patterns, to be used when encrypting the fields that match the patterns.',
    ),
  ),
  ProviderId: type(StringSchema).and(
    type('unknown').describe(
      'The provider associated with the public key being used for encryption. This value must also be provided with the private key for applications to be able to decrypt data.',
    ),
  ),
  FieldPatterns: type(FieldPatternsSchema).and(
    type('unknown').describe(
      "Field patterns in a field-level encryption content type profile specify the fields that you want to be encrypted. You can provide the full field name, or any beginning characters followed by a wildcard (*). You can't overlap field patterns. For example, you can't have both ABC* and AB*. Note that field patterns are case-sensitive.",
    ),
  ),
}).describe(
  'Complex data type for field-level encryption profiles that includes the encryption key and field pattern specifications.',
)

export type EncryptionEntitySchema = typeof EncryptionEntitySchema.infer

export const EncryptionEntityListSchema = type(type(EncryptionEntitySchema).and('unknown')).array()

export type EncryptionEntityListSchema = typeof EncryptionEntityListSchema.infer

export const EncryptionEntitiesSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'Number of field pattern items in a field-level encryption content type-profile mapping.',
    ),
  ),
  'Items?': type(EncryptionEntityListSchema).and(
    type('unknown').describe(
      'An array of field patterns in a field-level encryption content type-profile mapping. ',
    ),
  ),
}).describe(
  'Complex data type for field-level encryption profiles that includes all of the encryption entities.',
)

export type EncryptionEntitiesSchema = typeof EncryptionEntitiesSchema.infer

export const FieldLevelEncryptionProfileConfigSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe('Profile name for the field-level encryption profile.'),
  ),
  CallerReference: type(StringSchema).and(
    type('unknown').describe("A unique number that ensures that the request can't be replayed."),
  ),
  'Comment?': type(StringSchema).and(
    type('unknown').describe(
      'An optional comment for the field-level encryption profile. The comment cannot be longer than 128 characters.',
    ),
  ),
  EncryptionEntities: type(EncryptionEntitiesSchema).and(
    type('unknown').describe(
      'A complex data type of encryption entities for the field-level encryption profile that include the public key ID, provider, and field patterns for specifying which fields to encrypt with this key.',
    ),
  ),
}).describe('A complex data type of profiles for the field-level encryption.')

export type FieldLevelEncryptionProfileConfigSchema =
  typeof FieldLevelEncryptionProfileConfigSchema.infer

export const FieldLevelEncryptionProfileSchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The ID for a field-level encryption profile configuration which includes a set of profiles that specify certain selected data fields to be encrypted by specific public keys.',
    ),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe('The last time the field-level encryption profile was updated.'),
  ),
  FieldLevelEncryptionProfileConfig: type(FieldLevelEncryptionProfileConfigSchema).and(
    type('unknown').describe(
      'A complex data type that includes the profile name and the encryption entities for the field-level encryption profile.',
    ),
  ),
}).describe('A complex data type for field-level encryption profiles.')

export type FieldLevelEncryptionProfileSchema = typeof FieldLevelEncryptionProfileSchema.infer

export const CreateFieldLevelEncryptionProfileResultSchema = type({
  'FieldLevelEncryptionProfile?': type(FieldLevelEncryptionProfileSchema).and(
    type('unknown').describe('Returned when you create a new field-level encryption profile.'),
  ),
})

export type CreateFieldLevelEncryptionProfileResultSchema =
  typeof CreateFieldLevelEncryptionProfileResultSchema.infer

export const NoSuchPublicKeySchema = type('unknown')

export type NoSuchPublicKeySchema = typeof NoSuchPublicKeySchema.infer

export const FieldLevelEncryptionProfileAlreadyExistsSchema = type('unknown')

export type FieldLevelEncryptionProfileAlreadyExistsSchema =
  typeof FieldLevelEncryptionProfileAlreadyExistsSchema.infer

export const FieldLevelEncryptionProfileSizeExceededSchema = type('unknown')

export type FieldLevelEncryptionProfileSizeExceededSchema =
  typeof FieldLevelEncryptionProfileSizeExceededSchema.infer

export const TooManyFieldLevelEncryptionProfilesSchema = type('unknown')

export type TooManyFieldLevelEncryptionProfilesSchema =
  typeof TooManyFieldLevelEncryptionProfilesSchema.infer

export const TooManyFieldLevelEncryptionEncryptionEntitiesSchema = type('unknown')

export type TooManyFieldLevelEncryptionEncryptionEntitiesSchema =
  typeof TooManyFieldLevelEncryptionEncryptionEntitiesSchema.infer

export const TooManyFieldLevelEncryptionFieldPatternsSchema = type('unknown')

export type TooManyFieldLevelEncryptionFieldPatternsSchema =
  typeof TooManyFieldLevelEncryptionFieldPatternsSchema.infer

export const FunctionNameSchema = type('string')
  .and(/^[a-zA-Z0-9-_]{1,64}$/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type FunctionNameSchema = typeof FunctionNameSchema.infer

export const FunctionRuntimeSchema = type("'cloudfront-js-1.0' | 'cloudfront-js-2.0'")

export type FunctionRuntimeSchema = typeof FunctionRuntimeSchema.infer

export const FunctionConfigSchema = type({
  Comment: type(StringSchema).and(type('unknown').describe('A comment to describe the function.')),
  Runtime: type(FunctionRuntimeSchema).and(
    type('unknown').describe("The function's runtime environment verion."),
  ),
}).describe('Contains configuration information about a CloudFront function.')

export type FunctionConfigSchema = typeof FunctionConfigSchema.infer

export const FunctionStageSchema = type("'DEVELOPMENT' | 'LIVE'")

export type FunctionStageSchema = typeof FunctionStageSchema.infer

export const FunctionMetadataSchema = type({
  FunctionARN: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the function. The ARN uniquely identifies the function.',
    ),
  ),
  'Stage?': type(FunctionStageSchema).and(
    type('unknown').describe(
      "<p>The stage that the function is in, either <code>DEVELOPMENT</code> or <code>LIVE</code>.</p> <p>When a function is in the <code>DEVELOPMENT</code> stage, you can test the function with <code>TestFunction</code>, and update it with <code>UpdateFunction</code>.</p> <p>When a function is in the <code>LIVE</code> stage, you can attach the function to a distribution's cache behavior, using the function's ARN.</p>",
    ),
  ),
  'CreatedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time when the function was created.'),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe('The date and time when the function was most recently updated.'),
  ),
}).describe('Contains metadata about a CloudFront function.')

export type FunctionMetadataSchema = typeof FunctionMetadataSchema.infer

export const FunctionSummarySchema = type({
  Name: type(FunctionNameSchema).and(
    type('unknown').describe('The name of the CloudFront function.'),
  ),
  'Status?': type(StringSchema).and(
    type('unknown').describe('The status of the CloudFront function.'),
  ),
  FunctionConfig: type(FunctionConfigSchema).and(
    type('unknown').describe('Contains configuration information about a CloudFront function.'),
  ),
  FunctionMetadata: type(FunctionMetadataSchema).and(
    type('unknown').describe('Contains metadata about a CloudFront function.'),
  ),
}).describe('Contains configuration information and metadata about a CloudFront function.')

export type FunctionSummarySchema = typeof FunctionSummarySchema.infer

export const CreateFunctionResultSchema = type({
  'FunctionSummary?': type(FunctionSummarySchema).and(
    type('unknown').describe(
      'Contains configuration information and metadata about a CloudFront function.',
    ),
  ),
})

export type CreateFunctionResultSchema = typeof CreateFunctionResultSchema.infer

export const TooManyFunctionsSchema = type('unknown')

export type TooManyFunctionsSchema = typeof TooManyFunctionsSchema.infer

export const FunctionAlreadyExistsSchema = type('unknown')

export type FunctionAlreadyExistsSchema = typeof FunctionAlreadyExistsSchema.infer

export const FunctionSizeLimitExceededSchema = type('unknown')

export type FunctionSizeLimitExceededSchema = typeof FunctionSizeLimitExceededSchema.infer

export const UnsupportedOperationSchema = type('unknown')

export type UnsupportedOperationSchema = typeof UnsupportedOperationSchema.infer

export const PathListSchema = type(type(StringSchema).and('unknown')).array()

export type PathListSchema = typeof PathListSchema.infer

export const PathsSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of invalidation paths specified for the objects that you want to invalidate.',
    ),
  ),
  'Items?': type(PathListSchema).and(
    type('unknown').describe(
      'A complex type that contains a list of the paths that you want to invalidate.',
    ),
  ),
}).describe(
  'A complex type that contains information about the objects that you want to invalidate. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html#invalidation-specifying-objects">Specifying the Objects to Invalidate</a> in the <i>Amazon CloudFront Developer Guide</i>.',
)

export type PathsSchema = typeof PathsSchema.infer

export const InvalidationBatchSchema = type({
  Paths: type(PathsSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the objects that you want to invalidate. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html#invalidation-specifying-objects">Specifying the Objects to Invalidate</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  CallerReference: type(StringSchema).and(
    type('unknown').describe(
      "<p>A value that you specify to uniquely identify an invalidation request. CloudFront uses the value to prevent you from accidentally resubmitting an identical request. Whenever you create a new invalidation request, you must specify a new value for <code>CallerReference</code> and change other values in the request as applicable. One way to ensure that the value of <code>CallerReference</code> is unique is to use a <code>timestamp</code>, for example, <code>20120301090000</code>.</p> <p>If you make a second invalidation request with the same value for <code>CallerReference</code>, and if the rest of the request is the same, CloudFront doesn't create a new invalidation request. Instead, CloudFront returns information about the invalidation request that you previously created with the same <code>CallerReference</code>.</p> <p>If <code>CallerReference</code> is a value you already sent in a previous invalidation batch request but the content of any <code>Path</code> is different from the original request, CloudFront returns an <code>InvalidationBatchAlreadyExists</code> error.</p>",
    ),
  ),
}).describe('An invalidation batch.')

export type InvalidationBatchSchema = typeof InvalidationBatchSchema.infer

export const InvalidationSchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the invalidation request. For example: <code>IDFDVBD632BHDS5</code>.',
    ),
  ),
  Status: type(StringSchema).and(
    type('unknown').describe(
      'The status of the invalidation request. When the invalidation batch is finished, the status is <code>Completed</code>.',
    ),
  ),
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe('The date and time the invalidation request was first made.'),
  ),
  InvalidationBatch: type(InvalidationBatchSchema).and(
    type('unknown').describe('The current invalidation information for the batch request.'),
  ),
}).describe('An invalidation.')

export type InvalidationSchema = typeof InvalidationSchema.infer

export const CreateInvalidationResultSchema = type({
  'Invalidation?': type(InvalidationSchema).and(
    type('unknown').describe("The invalidation's information."),
  ),
}).describe('The returned result of the corresponding request.')

export type CreateInvalidationResultSchema = typeof CreateInvalidationResultSchema.infer

export const BatchTooLargeSchema = type('unknown')

export type BatchTooLargeSchema = typeof BatchTooLargeSchema.infer

export const TooManyInvalidationsInProgressSchema = type('unknown')

export type TooManyInvalidationsInProgressSchema = typeof TooManyInvalidationsInProgressSchema.infer

export const PublicKeyIdListSchema = type(type(StringSchema).and('unknown')).array()

export type PublicKeyIdListSchema = typeof PublicKeyIdListSchema.infer

export const KeyGroupConfigSchema = type({
  Name: type(StringSchema).and(type('unknown').describe('A name to identify the key group.')),
  Items: type(PublicKeyIdListSchema).and(
    type('unknown').describe('A list of the identifiers of the public keys in the key group.'),
  ),
  'Comment?': type(StringSchema).and(
    type('unknown').describe(
      'A comment to describe the key group. The comment cannot be longer than 128 characters.',
    ),
  ),
}).describe(
  '<p>A key group configuration.</p> <p>A key group contains a list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">CloudFront signed URLs and signed cookies</a>.</p>',
)

export type KeyGroupConfigSchema = typeof KeyGroupConfigSchema.infer

export const KeyGroupSchema = type({
  Id: type(StringSchema).and(type('unknown').describe('The identifier for the key group.')),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe('The date and time when the key group was last modified.'),
  ),
  KeyGroupConfig: type(KeyGroupConfigSchema).and(
    type('unknown').describe('The key group configuration.'),
  ),
}).describe(
  '<p>A key group.</p> <p>A key group contains a list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">CloudFront signed URLs and signed cookies</a>.</p>',
)

export type KeyGroupSchema = typeof KeyGroupSchema.infer

export const CreateKeyGroupResultSchema = type({
  'KeyGroup?': type(KeyGroupSchema).and(
    type('unknown').describe('The key group that was just created.'),
  ),
})

export type CreateKeyGroupResultSchema = typeof CreateKeyGroupResultSchema.infer

export const KeyGroupAlreadyExistsSchema = type('unknown')

export type KeyGroupAlreadyExistsSchema = typeof KeyGroupAlreadyExistsSchema.infer

export const TooManyKeyGroupsSchema = type('unknown')

export type TooManyKeyGroupsSchema = typeof TooManyKeyGroupsSchema.infer

export const TooManyPublicKeysInKeyGroupSchema = type('unknown')

export type TooManyPublicKeysInKeyGroupSchema = typeof TooManyPublicKeysInKeyGroupSchema.infer

export const RealtimeMetricsSubscriptionStatusSchema = type("'Enabled' | 'Disabled'")

export type RealtimeMetricsSubscriptionStatusSchema =
  typeof RealtimeMetricsSubscriptionStatusSchema.infer

export const RealtimeMetricsSubscriptionConfigSchema = type({
  RealtimeMetricsSubscriptionStatus: type(RealtimeMetricsSubscriptionStatusSchema).and(
    type('unknown').describe(
      'A flag that indicates whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
    ),
  ),
}).describe('A subscription configuration for additional CloudWatch metrics.')

export type RealtimeMetricsSubscriptionConfigSchema =
  typeof RealtimeMetricsSubscriptionConfigSchema.infer

export const MonitoringSubscriptionSchema = type({
  'RealtimeMetricsSubscriptionConfig?': type(RealtimeMetricsSubscriptionConfigSchema).and(
    type('unknown').describe('A subscription configuration for additional CloudWatch metrics.'),
  ),
}).describe(
  'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
)

export type MonitoringSubscriptionSchema = typeof MonitoringSubscriptionSchema.infer

export const CreateMonitoringSubscriptionResultSchema = type({
  'MonitoringSubscription?': type(MonitoringSubscriptionSchema).and(
    type('unknown').describe(
      'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
    ),
  ),
})

export type CreateMonitoringSubscriptionResultSchema =
  typeof CreateMonitoringSubscriptionResultSchema.infer

export const MonitoringSubscriptionAlreadyExistsSchema = type('unknown')

export type MonitoringSubscriptionAlreadyExistsSchema =
  typeof MonitoringSubscriptionAlreadyExistsSchema.infer

export const OriginAccessControlSigningProtocolsSchema = type("'sigv4'")

export type OriginAccessControlSigningProtocolsSchema =
  typeof OriginAccessControlSigningProtocolsSchema.infer

export const OriginAccessControlSigningBehaviorsSchema = type("'never' | 'always' | 'no-override'")

export type OriginAccessControlSigningBehaviorsSchema =
  typeof OriginAccessControlSigningBehaviorsSchema.infer

export const OriginAccessControlOriginTypesSchema = type("'s3' | 'mediastore'")

export type OriginAccessControlOriginTypesSchema = typeof OriginAccessControlOriginTypesSchema.infer

export const OriginAccessControlConfigSchema = type({
  Name: type(StringSchema).and(
    type('unknown').describe('A name to identify the origin access control.'),
  ),
  'Description?': type(StringSchema).and(
    type('unknown').describe('A description of the origin access control.'),
  ),
  SigningProtocol: type(OriginAccessControlSigningProtocolsSchema).and(
    type('unknown').describe(
      'The signing protocol of the origin access control, which determines how CloudFront signs (authenticates) requests. The only valid value is <code>sigv4</code>.',
    ),
  ),
  SigningBehavior: type(OriginAccessControlSigningBehaviorsSchema).and(
    type('unknown').describe(
      '<p>Specifies which requests CloudFront signs (adds authentication information to). Specify <code>always</code> for the most common use case. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-advanced-settings">origin access control advanced settings</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>This field can have one of the following values:</p> <ul> <li> <p> <code>always</code> – CloudFront signs all origin requests, overwriting the <code>Authorization</code> header from the viewer request if one exists.</p> </li> <li> <p> <code>never</code> – CloudFront doesn\'t sign any origin requests. This value turns off origin access control for all origins in all distributions that use this origin access control.</p> </li> <li> <p> <code>no-override</code> – If the viewer request doesn\'t contain the <code>Authorization</code> header, then CloudFront signs the origin request. If the viewer request contains the <code>Authorization</code> header, then CloudFront doesn\'t sign the origin request and instead passes along the <code>Authorization</code> header from the viewer request. <b>WARNING: To pass along the <code>Authorization</code> header from the viewer request, you <i>must</i> add the <code>Authorization</code> header to a <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html">cache policy</a> for all cache behaviors that use origins associated with this origin access control.</b> </p> </li> </ul>',
    ),
  ),
  OriginAccessControlOriginType: type(OriginAccessControlOriginTypesSchema).and(
    type('unknown').describe('The type of origin that this origin access control is for.'),
  ),
}).describe('A CloudFront origin access control configuration.')

export type OriginAccessControlConfigSchema = typeof OriginAccessControlConfigSchema.infer

export const OriginAccessControlSchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe('The unique identifier of the origin access control.'),
  ),
  'OriginAccessControlConfig?': type(OriginAccessControlConfigSchema).and(
    type('unknown').describe('The origin access control.'),
  ),
}).describe('A CloudFront origin access control, including its unique identifier.')

export type OriginAccessControlSchema = typeof OriginAccessControlSchema.infer

export const CreateOriginAccessControlResultSchema = type({
  'OriginAccessControl?': type(OriginAccessControlSchema).and(
    type('unknown').describe('Contains an origin access control.'),
  ),
})

export type CreateOriginAccessControlResultSchema =
  typeof CreateOriginAccessControlResultSchema.infer

export const OriginAccessControlAlreadyExistsSchema = type('unknown')

export type OriginAccessControlAlreadyExistsSchema =
  typeof OriginAccessControlAlreadyExistsSchema.infer

export const TooManyOriginAccessControlsSchema = type('unknown')

export type TooManyOriginAccessControlsSchema = typeof TooManyOriginAccessControlsSchema.infer

export const OriginRequestPolicyHeaderBehaviorSchema = type(
  "'none' | 'whitelist' | 'allViewer' | 'allViewerAndWhitelistCloudFront' | 'allExcept'",
)

export type OriginRequestPolicyHeaderBehaviorSchema =
  typeof OriginRequestPolicyHeaderBehaviorSchema.infer

export const OriginRequestPolicyHeadersConfigSchema = type({
  HeaderBehavior: type(OriginRequestPolicyHeaderBehaviorSchema).and(
    type('unknown').describe(
      '<p>Determines whether any HTTP headers are included in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No HTTP headers in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any headers that are listed in a <code>CachePolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the HTTP headers that are listed in the <code>Headers</code> type are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allViewer</code> – All HTTP headers in viewer requests are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allViewerAndWhitelistCloudFront</code> – All HTTP headers in viewer requests and the additional CloudFront headers that are listed in the <code>Headers</code> type are included in requests that CloudFront sends to the origin. The additional headers are added by CloudFront.</p> </li> <li> <p> <code>allExcept</code> – All HTTP headers in viewer requests are included in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those listed in the <code>Headers</code> type, which are not included.</p> </li> </ul>',
    ),
  ),
  'Headers?': HeadersSchema,
}).describe(
  'An object that determines whether any HTTP headers (and if so, which headers) are included in requests that CloudFront sends to the origin.',
)

export type OriginRequestPolicyHeadersConfigSchema =
  typeof OriginRequestPolicyHeadersConfigSchema.infer

export const OriginRequestPolicyCookieBehaviorSchema = type(
  "'none' | 'whitelist' | 'all' | 'allExcept'",
)

export type OriginRequestPolicyCookieBehaviorSchema =
  typeof OriginRequestPolicyCookieBehaviorSchema.infer

export const OriginRequestPolicyCookiesConfigSchema = type({
  CookieBehavior: type(OriginRequestPolicyCookieBehaviorSchema).and(
    type('unknown').describe(
      '<p>Determines whether cookies in viewer requests are included in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No cookies in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any cookies that are listed in a <code>CachePolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the cookies in viewer requests that are listed in the <code>CookieNames</code> type are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>all</code> – All cookies in viewer requests are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All cookies in viewer requests are included in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those listed in the <code>CookieNames</code> type, which are not included.</p> </li> </ul>',
    ),
  ),
  'Cookies?': CookieNamesSchema,
}).describe(
  'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in requests that CloudFront sends to the origin.',
)

export type OriginRequestPolicyCookiesConfigSchema =
  typeof OriginRequestPolicyCookiesConfigSchema.infer

export const OriginRequestPolicyQueryStringBehaviorSchema = type(
  "'none' | 'whitelist' | 'all' | 'allExcept'",
)

export type OriginRequestPolicyQueryStringBehaviorSchema =
  typeof OriginRequestPolicyQueryStringBehaviorSchema.infer

export const OriginRequestPolicyQueryStringsConfigSchema = type({
  QueryStringBehavior: type(OriginRequestPolicyQueryStringBehaviorSchema).and(
    type('unknown').describe(
      '<p>Determines whether any URL query strings in viewer requests are included in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No query strings in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any query strings that are listed in a <code>CachePolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the query strings in viewer requests that are listed in the <code>QueryStringNames</code> type are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>all</code> – All query strings in viewer requests are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All query strings in viewer requests are included in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those listed in the <code>QueryStringNames</code> type, which are not included.</p> </li> </ul>',
    ),
  ),
  'QueryStrings?': type(QueryStringNamesSchema).and(
    type('unknown').describe(
      'Contains the specific query strings in viewer requests that either <i> <b>are</b> </i> or <i> <b>are not</b> </i> included in requests that CloudFront sends to the origin. The behavior depends on whether the <code>QueryStringBehavior</code> field in the <code>OriginRequestPolicyQueryStringsConfig</code> type is set to <code>whitelist</code> (the listed query strings <i> <b>are</b> </i> included) or <code>allExcept</code> (the listed query strings <i> <b>are not</b> </i> included, but all other query strings are).',
    ),
  ),
}).describe(
  'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in requests that CloudFront sends to the origin.',
)

export type OriginRequestPolicyQueryStringsConfigSchema =
  typeof OriginRequestPolicyQueryStringsConfigSchema.infer

export const OriginRequestPolicyConfigSchema = type({
  'Comment?': type(StringSchema).and(
    type('unknown').describe(
      'A comment to describe the origin request policy. The comment cannot be longer than 128 characters.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('A unique name to identify the origin request policy.'),
  ),
  HeadersConfig: type(OriginRequestPolicyHeadersConfigSchema).and(
    type('unknown').describe(
      'The HTTP headers to include in origin requests. These can include headers from viewer requests and additional headers added by CloudFront.',
    ),
  ),
  CookiesConfig: type(OriginRequestPolicyCookiesConfigSchema).and(
    type('unknown').describe('The cookies from viewer requests to include in origin requests.'),
  ),
  QueryStringsConfig: type(OriginRequestPolicyQueryStringsConfigSchema).and(
    type('unknown').describe(
      'The URL query strings from viewer requests to include in origin requests.',
    ),
  ),
}).describe(
  "<p>An origin request policy configuration.</p> <p>This configuration determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:</p> <ul> <li> <p>The request body and the URL path (without the domain name) from the viewer request.</p> </li> <li> <p>The headers that CloudFront automatically includes in every origin request, including <code>Host</code>, <code>User-Agent</code>, and <code>X-Amz-Cf-Id</code>.</p> </li> <li> <p>All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.</p> </li> </ul> <p>CloudFront sends a request when it can't find an object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use <code>CachePolicy</code>.</p>",
)

export type OriginRequestPolicyConfigSchema = typeof OriginRequestPolicyConfigSchema.infer

export const OriginRequestPolicySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe('The unique identifier for the origin request policy.'),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe('The date and time when the origin request policy was last modified.'),
  ),
  OriginRequestPolicyConfig: type(OriginRequestPolicyConfigSchema).and(
    type('unknown').describe('The origin request policy configuration.'),
  ),
}).describe(
  "<p>An origin request policy.</p> <p>When it's attached to a cache behavior, the origin request policy determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:</p> <ul> <li> <p>The request body and the URL path (without the domain name) from the viewer request.</p> </li> <li> <p>The headers that CloudFront automatically includes in every origin request, including <code>Host</code>, <code>User-Agent</code>, and <code>X-Amz-Cf-Id</code>.</p> </li> <li> <p>All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.</p> </li> </ul> <p>CloudFront sends a request when it can't find an object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use <code>CachePolicy</code>.</p>",
)

export type OriginRequestPolicySchema = typeof OriginRequestPolicySchema.infer

export const CreateOriginRequestPolicyResultSchema = type({
  'OriginRequestPolicy?': type(OriginRequestPolicySchema).and(
    type('unknown').describe('An origin request policy.'),
  ),
})

export type CreateOriginRequestPolicyResultSchema =
  typeof CreateOriginRequestPolicyResultSchema.infer

export const OriginRequestPolicyAlreadyExistsSchema = type('unknown')

export type OriginRequestPolicyAlreadyExistsSchema =
  typeof OriginRequestPolicyAlreadyExistsSchema.infer

export const TooManyOriginRequestPoliciesSchema = type('unknown')

export type TooManyOriginRequestPoliciesSchema = typeof TooManyOriginRequestPoliciesSchema.infer

export const TooManyHeadersInOriginRequestPolicySchema = type('unknown')

export type TooManyHeadersInOriginRequestPolicySchema =
  typeof TooManyHeadersInOriginRequestPolicySchema.infer

export const TooManyCookiesInOriginRequestPolicySchema = type('unknown')

export type TooManyCookiesInOriginRequestPolicySchema =
  typeof TooManyCookiesInOriginRequestPolicySchema.infer

export const TooManyQueryStringsInOriginRequestPolicySchema = type('unknown')

export type TooManyQueryStringsInOriginRequestPolicySchema =
  typeof TooManyQueryStringsInOriginRequestPolicySchema.infer

export const PublicKeyConfigSchema = type({
  CallerReference: type(StringSchema).and(
    type('unknown').describe(
      "A string included in the request to help make sure that the request can't be replayed.",
    ),
  ),
  Name: type(StringSchema).and(type('unknown').describe('A name to help identify the public key.')),
  EncodedKey: type(StringSchema).and(
    type('unknown').describe(
      'The public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
    ),
  ),
  'Comment?': type(StringSchema).and(
    type('unknown').describe(
      'A comment to describe the public key. The comment cannot be longer than 128 characters.',
    ),
  ),
}).describe(
  'Configuration information about a public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
)

export type PublicKeyConfigSchema = typeof PublicKeyConfigSchema.infer

export const PublicKeySchema = type({
  Id: type(StringSchema).and(type('unknown').describe('The identifier of the public key.')),
  CreatedTime: type(TimestampSchema).and(
    type('unknown').describe('The date and time when the public key was uploaded.'),
  ),
  PublicKeyConfig: type(PublicKeyConfigSchema).and(
    type('unknown').describe(
      'Configuration information about a public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
    ),
  ),
}).describe(
  'A public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
)

export type PublicKeySchema = typeof PublicKeySchema.infer

export const CreatePublicKeyResultSchema = type({
  'PublicKey?': type(PublicKeySchema).and(type('unknown').describe('The public key.')),
})

export type CreatePublicKeyResultSchema = typeof CreatePublicKeyResultSchema.infer

export const PublicKeyAlreadyExistsSchema = type('unknown')

export type PublicKeyAlreadyExistsSchema = typeof PublicKeyAlreadyExistsSchema.infer

export const TooManyPublicKeysSchema = type('unknown')

export type TooManyPublicKeysSchema = typeof TooManyPublicKeysSchema.infer

export const KinesisStreamConfigSchema = type({
  RoleARN: type(StringSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFront can use to send real-time log data to your Kinesis data stream.</p> <p>For more information the IAM role, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-iam-role">Real-time log configuration IAM role</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  StreamARN: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Kinesis data stream where you are sending real-time log data.',
    ),
  ),
}).describe(
  'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
)

export type KinesisStreamConfigSchema = typeof KinesisStreamConfigSchema.infer

export const EndPointSchema = type({
  StreamType: type(StringSchema).and(
    type('unknown').describe(
      'The type of data stream where you are sending real-time log data. The only valid value is <code>Kinesis</code>.',
    ),
  ),
  'KinesisStreamConfig?': type(KinesisStreamConfigSchema).and(
    type('unknown').describe(
      'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
    ),
  ),
}).describe(
  'Contains information about the Amazon Kinesis data stream where you are sending real-time log data in a real-time log configuration.',
)

export type EndPointSchema = typeof EndPointSchema.infer

export const EndPointListSchema = type(EndPointSchema).array()

export type EndPointListSchema = typeof EndPointListSchema.infer

export const FieldListSchema = type(type(StringSchema).and('unknown')).array()

export type FieldListSchema = typeof FieldListSchema.infer

export const RealtimeLogConfigSchema = type({
  ARN: type(StringSchema).and(
    type('unknown').describe('The Amazon Resource Name (ARN) of this real-time log configuration.'),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('The unique name of this real-time log configuration.'),
  ),
  SamplingRate: type(LongSchema).and(
    type('unknown').describe(
      'The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. The sampling rate is an integer between 1 and 100, inclusive.',
    ),
  ),
  EndPoints: type(EndPointListSchema).and(
    type('unknown').describe(
      'Contains information about the Amazon Kinesis data stream where you are sending real-time log data for this real-time log configuration.',
    ),
  ),
  Fields: type(FieldListSchema).and(
    type('unknown').describe(
      '<p>A list of fields that are included in each real-time log record. In an API response, the fields are provided in the same order in which they are sent to the Amazon Kinesis data stream.</p> <p>For more information about fields, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields">Real-time log configuration fields</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
}).describe('A real-time log configuration.')

export type RealtimeLogConfigSchema = typeof RealtimeLogConfigSchema.infer

export const CreateRealtimeLogConfigResultSchema = type({
  'RealtimeLogConfig?': type(RealtimeLogConfigSchema).and(
    type('unknown').describe('A real-time log configuration.'),
  ),
})

export type CreateRealtimeLogConfigResultSchema = typeof CreateRealtimeLogConfigResultSchema.infer

export const RealtimeLogConfigAlreadyExistsSchema = type('unknown')

export type RealtimeLogConfigAlreadyExistsSchema = typeof RealtimeLogConfigAlreadyExistsSchema.infer

export const TooManyRealtimeLogConfigsSchema = type('unknown')

export type TooManyRealtimeLogConfigsSchema = typeof TooManyRealtimeLogConfigsSchema.infer

export const AccessControlAllowOriginsListSchema = type(type(StringSchema).and('unknown')).array()

export type AccessControlAllowOriginsListSchema = typeof AccessControlAllowOriginsListSchema.infer

export const ResponseHeadersPolicyAccessControlAllowOriginsSchema = type({
  Quantity: type(IntegerSchema).and(type('unknown').describe('The number of origins in the list.')),
  Items: type(AccessControlAllowOriginsListSchema).and(
    type('unknown').describe(
      'The list of origins (domain names). You can specify <code>*</code> to allow all origins.',
    ),
  ),
}).describe(
  '<p>A list of origins (domain names) that CloudFront can use as the value for the <code>Access-Control-Allow-Origin</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Origin</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin">Access-Control-Allow-Origin</a> in the MDN Web Docs.</p>',
)

export type ResponseHeadersPolicyAccessControlAllowOriginsSchema =
  typeof ResponseHeadersPolicyAccessControlAllowOriginsSchema.infer

export const AccessControlAllowHeadersListSchema = type(type(StringSchema).and('unknown')).array()

export type AccessControlAllowHeadersListSchema = typeof AccessControlAllowHeadersListSchema.infer

export const ResponseHeadersPolicyAccessControlAllowHeadersSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of HTTP header names in the list.'),
  ),
  Items: type(AccessControlAllowHeadersListSchema).and(
    type('unknown').describe(
      'The list of HTTP header names. You can specify <code>*</code> to allow all headers.',
    ),
  ),
}).describe(
  '<p>A list of HTTP header names that CloudFront includes as values for the <code>Access-Control-Allow-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Headers">Access-Control-Allow-Headers</a> in the MDN Web Docs.</p>',
)

export type ResponseHeadersPolicyAccessControlAllowHeadersSchema =
  typeof ResponseHeadersPolicyAccessControlAllowHeadersSchema.infer

export const ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema = type(
  "'GET' | 'POST' | 'OPTIONS' | 'PUT' | 'DELETE' | 'PATCH' | 'HEAD' | 'ALL'",
)

export type ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema =
  typeof ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema.infer

export const AccessControlAllowMethodsListSchema = type(
  type(ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema).and('unknown'),
).array()

export type AccessControlAllowMethodsListSchema = typeof AccessControlAllowMethodsListSchema.infer

export const ResponseHeadersPolicyAccessControlAllowMethodsSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of HTTP methods in the list.'),
  ),
  Items: type(AccessControlAllowMethodsListSchema).and(
    type('unknown').describe(
      '<p>The list of HTTP methods. Valid values are:</p> <ul> <li> <p> <code>GET</code> </p> </li> <li> <p> <code>DELETE</code> </p> </li> <li> <p> <code>HEAD</code> </p> </li> <li> <p> <code>OPTIONS</code> </p> </li> <li> <p> <code>PATCH</code> </p> </li> <li> <p> <code>POST</code> </p> </li> <li> <p> <code>PUT</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p> <code>ALL</code> is a special value that includes all of the listed HTTP methods.</p>',
    ),
  ),
}).describe(
  '<p>A list of HTTP methods that CloudFront includes as values for the <code>Access-Control-Allow-Methods</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Methods</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Methods">Access-Control-Allow-Methods</a> in the MDN Web Docs.</p>',
)

export type ResponseHeadersPolicyAccessControlAllowMethodsSchema =
  typeof ResponseHeadersPolicyAccessControlAllowMethodsSchema.infer

export const AccessControlExposeHeadersListSchema = type(type(StringSchema).and('unknown')).array()

export type AccessControlExposeHeadersListSchema = typeof AccessControlExposeHeadersListSchema.infer

export const ResponseHeadersPolicyAccessControlExposeHeadersSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of HTTP headers in the list.'),
  ),
  'Items?': type(AccessControlExposeHeadersListSchema).and(
    type('unknown').describe(
      'The list of HTTP headers. You can specify <code>*</code> to expose all headers.',
    ),
  ),
}).describe(
  '<p>A list of HTTP headers that CloudFront includes as values for the <code>Access-Control-Expose-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Expose-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Expose-Headers">Access-Control-Expose-Headers</a> in the MDN Web Docs.</p>',
)

export type ResponseHeadersPolicyAccessControlExposeHeadersSchema =
  typeof ResponseHeadersPolicyAccessControlExposeHeadersSchema.infer

export const ResponseHeadersPolicyCorsConfigSchema = type({
  AccessControlAllowOrigins: type(ResponseHeadersPolicyAccessControlAllowOriginsSchema).and(
    type('unknown').describe(
      '<p>A list of origins (domain names) that CloudFront can use as the value for the <code>Access-Control-Allow-Origin</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Origin</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin">Access-Control-Allow-Origin</a> in the MDN Web Docs.</p>',
    ),
  ),
  AccessControlAllowHeaders: type(ResponseHeadersPolicyAccessControlAllowHeadersSchema).and(
    type('unknown').describe(
      '<p>A list of HTTP header names that CloudFront includes as values for the <code>Access-Control-Allow-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Headers">Access-Control-Allow-Headers</a> in the MDN Web Docs.</p>',
    ),
  ),
  AccessControlAllowMethods: type(ResponseHeadersPolicyAccessControlAllowMethodsSchema).and(
    type('unknown').describe(
      '<p>A list of HTTP methods that CloudFront includes as values for the <code>Access-Control-Allow-Methods</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Methods</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Methods">Access-Control-Allow-Methods</a> in the MDN Web Docs.</p>',
    ),
  ),
  AccessControlAllowCredentials: type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean that CloudFront uses as the value for the <code>Access-Control-Allow-Credentials</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Credentials</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Credentials">Access-Control-Allow-Credentials</a> in the MDN Web Docs.</p>',
    ),
  ),
  'AccessControlExposeHeaders?': type(ResponseHeadersPolicyAccessControlExposeHeadersSchema).and(
    type('unknown').describe(
      '<p>A list of HTTP headers that CloudFront includes as values for the <code>Access-Control-Expose-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Expose-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Expose-Headers">Access-Control-Expose-Headers</a> in the MDN Web Docs.</p>',
    ),
  ),
  'AccessControlMaxAgeSec?': type(IntegerSchema).and(
    type('unknown').describe(
      '<p>A number that CloudFront uses as the value for the <code>Access-Control-Max-Age</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Max-Age</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Max-Age">Access-Control-Max-Age</a> in the MDN Web Docs.</p>',
    ),
  ),
  OriginOverride: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that determines whether CloudFront overrides HTTP response headers received from the origin with the ones specified in this response headers policy.',
    ),
  ),
}).describe(
  '<p>A configuration for a set of HTTP response headers that are used for cross-origin resource sharing (CORS). CloudFront adds these headers to HTTP responses that it sends for CORS requests that match a cache behavior associated with this response headers policy.</p> <p>For more information about CORS, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">Cross-Origin Resource Sharing (CORS)</a> in the MDN Web Docs.</p>',
)

export type ResponseHeadersPolicyCorsConfigSchema =
  typeof ResponseHeadersPolicyCorsConfigSchema.infer

export const ResponseHeadersPolicyXSSProtectionSchema = type({
  Override: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that determines whether CloudFront overrides the <code>X-XSS-Protection</code> HTTP response header received from the origin with the one specified in this response headers policy.',
    ),
  ),
  Protection: type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean that determines the value of the <code>X-XSS-Protection</code> HTTP response header. When this setting is <code>true</code>, the value of the <code>X-XSS-Protection</code> header is <code>1</code>. When this setting is <code>false</code>, the value of the <code>X-XSS-Protection</code> header is <code>0</code>.</p> <p>For more information about these settings, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
    ),
  ),
  'ModeBlock?': type(BooleanSchema).and(
    type('unknown').describe(
      '<p>A Boolean that determines whether CloudFront includes the <code>mode=block</code> directive in the <code>X-XSS-Protection</code> header.</p> <p>For more information about this directive, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
    ),
  ),
  'ReportUri?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A reporting URI, which CloudFront uses as the value of the <code>report</code> directive in the <code>X-XSS-Protection</code> header.</p> <p>You cannot specify a <code>ReportUri</code> when <code>ModeBlock</code> is <code>true</code>.</p> <p>For more information about using a reporting URL, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
    ),
  ),
}).describe(
  '<p>Determines whether CloudFront includes the <code>X-XSS-Protection</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-XSS-Protection</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
)

export type ResponseHeadersPolicyXSSProtectionSchema =
  typeof ResponseHeadersPolicyXSSProtectionSchema.infer

export const FrameOptionsListSchema = type("'DENY' | 'SAMEORIGIN'")

export type FrameOptionsListSchema = typeof FrameOptionsListSchema.infer

export const ResponseHeadersPolicyFrameOptionsSchema = type({
  Override: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that determines whether CloudFront overrides the <code>X-Frame-Options</code> HTTP response header received from the origin with the one specified in this response headers policy.',
    ),
  ),
  FrameOption: type(FrameOptionsListSchema).and(
    type('unknown').describe(
      '<p>The value of the <code>X-Frame-Options</code> HTTP response header. Valid values are <code>DENY</code> and <code>SAMEORIGIN</code>.</p> <p>For more information about these values, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
    ),
  ),
}).describe(
  '<p>Determines whether CloudFront includes the <code>X-Frame-Options</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-Frame-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
)

export type ResponseHeadersPolicyFrameOptionsSchema =
  typeof ResponseHeadersPolicyFrameOptionsSchema.infer

export const ReferrerPolicyListSchema = type(
  "'no-referrer' | 'no-referrer-when-downgrade' | 'origin' | 'origin-when-cross-origin' | 'same-origin' | 'strict-origin' | 'strict-origin-when-cross-origin' | 'unsafe-url'",
)

export type ReferrerPolicyListSchema = typeof ReferrerPolicyListSchema.infer

export const ResponseHeadersPolicyReferrerPolicySchema = type({
  Override: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that determines whether CloudFront overrides the <code>Referrer-Policy</code> HTTP response header received from the origin with the one specified in this response headers policy.',
    ),
  ),
  ReferrerPolicy: type(ReferrerPolicyListSchema).and(
    type('unknown').describe(
      '<p>The value of the <code>Referrer-Policy</code> HTTP response header. Valid values are:</p> <ul> <li> <p> <code>no-referrer</code> </p> </li> <li> <p> <code>no-referrer-when-downgrade</code> </p> </li> <li> <p> <code>origin</code> </p> </li> <li> <p> <code>origin-when-cross-origin</code> </p> </li> <li> <p> <code>same-origin</code> </p> </li> <li> <p> <code>strict-origin</code> </p> </li> <li> <p> <code>strict-origin-when-cross-origin</code> </p> </li> <li> <p> <code>unsafe-url</code> </p> </li> </ul> <p>For more information about these values, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
    ),
  ),
}).describe(
  '<p>Determines whether CloudFront includes the <code>Referrer-Policy</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Referrer-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
)

export type ResponseHeadersPolicyReferrerPolicySchema =
  typeof ResponseHeadersPolicyReferrerPolicySchema.infer

export const ResponseHeadersPolicyContentSecurityPolicySchema = type({
  Override: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that determines whether CloudFront overrides the <code>Content-Security-Policy</code> HTTP response header received from the origin with the one specified in this response headers policy.',
    ),
  ),
  ContentSecurityPolicy: type(StringSchema).and(
    type('unknown').describe(
      'The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.',
    ),
  ),
}).describe(
  '<p>The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.</p> <p>For more information about the <code>Content-Security-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy">Content-Security-Policy</a> in the MDN Web Docs.</p>',
)

export type ResponseHeadersPolicyContentSecurityPolicySchema =
  typeof ResponseHeadersPolicyContentSecurityPolicySchema.infer

export const ResponseHeadersPolicyContentTypeOptionsSchema = type({
  Override: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that determines whether CloudFront overrides the <code>X-Content-Type-Options</code> HTTP response header received from the origin with the one specified in this response headers policy.',
    ),
  ),
}).describe(
  '<p>Determines whether CloudFront includes the <code>X-Content-Type-Options</code> HTTP response header with its value set to <code>nosniff</code>.</p> <p>For more information about the <code>X-Content-Type-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options">X-Content-Type-Options</a> in the MDN Web Docs.</p>',
)

export type ResponseHeadersPolicyContentTypeOptionsSchema =
  typeof ResponseHeadersPolicyContentTypeOptionsSchema.infer

export const ResponseHeadersPolicyStrictTransportSecuritySchema = type({
  Override: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that determines whether CloudFront overrides the <code>Strict-Transport-Security</code> HTTP response header received from the origin with the one specified in this response headers policy.',
    ),
  ),
  'IncludeSubdomains?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that determines whether CloudFront includes the <code>includeSubDomains</code> directive in the <code>Strict-Transport-Security</code> HTTP response header.',
    ),
  ),
  'Preload?': type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that determines whether CloudFront includes the <code>preload</code> directive in the <code>Strict-Transport-Security</code> HTTP response header.',
    ),
  ),
  AccessControlMaxAgeSec: type(IntegerSchema).and(
    type('unknown').describe(
      'A number that CloudFront uses as the value for the <code>max-age</code> directive in the <code>Strict-Transport-Security</code> HTTP response header.',
    ),
  ),
}).describe(
  '<p>Determines whether CloudFront includes the <code>Strict-Transport-Security</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Strict-Transport-Security</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security">Strict-Transport-Security</a> in the MDN Web Docs.</p>',
)

export type ResponseHeadersPolicyStrictTransportSecuritySchema =
  typeof ResponseHeadersPolicyStrictTransportSecuritySchema.infer

export const ResponseHeadersPolicySecurityHeadersConfigSchema = type({
  'XSSProtection?': type(ResponseHeadersPolicyXSSProtectionSchema).and(
    type('unknown').describe(
      '<p>Determines whether CloudFront includes the <code>X-XSS-Protection</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-XSS-Protection</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
    ),
  ),
  'FrameOptions?': type(ResponseHeadersPolicyFrameOptionsSchema).and(
    type('unknown').describe(
      '<p>Determines whether CloudFront includes the <code>X-Frame-Options</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-Frame-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
    ),
  ),
  'ReferrerPolicy?': type(ResponseHeadersPolicyReferrerPolicySchema).and(
    type('unknown').describe(
      '<p>Determines whether CloudFront includes the <code>Referrer-Policy</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Referrer-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
    ),
  ),
  'ContentSecurityPolicy?': type(ResponseHeadersPolicyContentSecurityPolicySchema).and(
    type('unknown').describe(
      '<p>The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.</p> <p>For more information about the <code>Content-Security-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy">Content-Security-Policy</a> in the MDN Web Docs.</p>',
    ),
  ),
  'ContentTypeOptions?': type(ResponseHeadersPolicyContentTypeOptionsSchema).and(
    type('unknown').describe(
      '<p>Determines whether CloudFront includes the <code>X-Content-Type-Options</code> HTTP response header with its value set to <code>nosniff</code>.</p> <p>For more information about the <code>X-Content-Type-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options">X-Content-Type-Options</a> in the MDN Web Docs.</p>',
    ),
  ),
  'StrictTransportSecurity?': type(ResponseHeadersPolicyStrictTransportSecuritySchema).and(
    type('unknown').describe(
      '<p>Determines whether CloudFront includes the <code>Strict-Transport-Security</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Strict-Transport-Security</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security">Strict-Transport-Security</a> in the MDN Web Docs.</p>',
    ),
  ),
}).describe(
  'A configuration for a set of security-related HTTP response headers. CloudFront adds these headers to HTTP responses that it sends for requests that match a cache behavior associated with this response headers policy.',
)

export type ResponseHeadersPolicySecurityHeadersConfigSchema =
  typeof ResponseHeadersPolicySecurityHeadersConfigSchema.infer

export const SamplingRateSchema = type('number >= 0 & number <= 100')

export type SamplingRateSchema = typeof SamplingRateSchema.infer

export const ResponseHeadersPolicyServerTimingHeadersConfigSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      "A Boolean that determines whether CloudFront adds the <code>Server-Timing</code> header to HTTP responses that it sends in response to requests that match a cache behavior that's associated with this response headers policy.",
    ),
  ),
  'SamplingRate?': type(SamplingRateSchema).and(
    type('unknown').describe(
      'A number 0–100 (inclusive) that specifies the percentage of responses that you want CloudFront to add the <code>Server-Timing</code> header to. When you set the sampling rate to 100, CloudFront adds the <code>Server-Timing</code> header to the HTTP response for every request that matches the cache behavior that this response headers policy is attached to. When you set it to 50, CloudFront adds the header to 50% of the responses for requests that match the cache behavior. You can set the sampling rate to any number 0–100 with up to four decimal places.',
    ),
  ),
}).describe(
  '<p>A configuration for enabling the <code>Server-Timing</code> header in HTTP responses sent from CloudFront. CloudFront adds this header to HTTP responses that it sends in response to requests that match a cache behavior that\'s associated with this response headers policy.</p> <p>You can use the <code>Server-Timing</code> header to view metrics that can help you gain insights about the behavior and performance of CloudFront. For example, you can see which cache layer served a cache hit, or the first byte latency from the origin when there was a cache miss. You can use the metrics in the <code>Server-Timing</code> header to troubleshoot issues or test the efficiency of your CloudFront configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-response-headers-policies.html#server-timing-header">Server-Timing header</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
)

export type ResponseHeadersPolicyServerTimingHeadersConfigSchema =
  typeof ResponseHeadersPolicyServerTimingHeadersConfigSchema.infer

export const ResponseHeadersPolicyCustomHeaderSchema = type({
  Header: type(StringSchema).and(type('unknown').describe('The HTTP response header name.')),
  Value: type(StringSchema).and(
    type('unknown').describe('The value for the HTTP response header.'),
  ),
  Override: type(BooleanSchema).and(
    type('unknown').describe(
      'A Boolean that determines whether CloudFront overrides a response header with the same name received from the origin with the header specified here.',
    ),
  ),
}).describe(
  "An HTTP response header name and its value. CloudFront includes this header in HTTP responses that it sends for requests that match a cache behavior that's associated with this response headers policy.",
)

export type ResponseHeadersPolicyCustomHeaderSchema =
  typeof ResponseHeadersPolicyCustomHeaderSchema.infer

export const ResponseHeadersPolicyCustomHeaderListSchema = type(
  type(ResponseHeadersPolicyCustomHeaderSchema).and('unknown'),
).array()

export type ResponseHeadersPolicyCustomHeaderListSchema =
  typeof ResponseHeadersPolicyCustomHeaderListSchema.infer

export const ResponseHeadersPolicyCustomHeadersConfigSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of HTTP response headers in the list.'),
  ),
  'Items?': type(ResponseHeadersPolicyCustomHeaderListSchema).and(
    type('unknown').describe('The list of HTTP response headers and their values.'),
  ),
}).describe(
  "A list of HTTP response header names and their values. CloudFront includes these headers in HTTP responses that it sends for requests that match a cache behavior that's associated with this response headers policy.",
)

export type ResponseHeadersPolicyCustomHeadersConfigSchema =
  typeof ResponseHeadersPolicyCustomHeadersConfigSchema.infer

export const ResponseHeadersPolicyRemoveHeaderSchema = type({
  Header: type(StringSchema).and(type('unknown').describe('The HTTP header name.')),
}).describe(
  'The name of an HTTP header that CloudFront removes from HTTP responses to requests that match the cache behavior that this response headers policy is attached to.',
)

export type ResponseHeadersPolicyRemoveHeaderSchema =
  typeof ResponseHeadersPolicyRemoveHeaderSchema.infer

export const ResponseHeadersPolicyRemoveHeaderListSchema = type(
  type(ResponseHeadersPolicyRemoveHeaderSchema).and('unknown'),
).array()

export type ResponseHeadersPolicyRemoveHeaderListSchema =
  typeof ResponseHeadersPolicyRemoveHeaderListSchema.infer

export const ResponseHeadersPolicyRemoveHeadersConfigSchema = type({
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of HTTP header names in the list.'),
  ),
  'Items?': type(ResponseHeadersPolicyRemoveHeaderListSchema).and(
    type('unknown').describe('The list of HTTP header names.'),
  ),
}).describe(
  'A list of HTTP header names that CloudFront removes from HTTP responses to requests that match the cache behavior that this response headers policy is attached to.',
)

export type ResponseHeadersPolicyRemoveHeadersConfigSchema =
  typeof ResponseHeadersPolicyRemoveHeadersConfigSchema.infer

export const ResponseHeadersPolicyConfigSchema = type({
  'Comment?': type(StringSchema).and(
    type('unknown').describe(
      '<p>A comment to describe the response headers policy.</p> <p>The comment cannot be longer than 128 characters.</p>',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe(
      '<p>A name to identify the response headers policy.</p> <p>The name must be unique for response headers policies in this Amazon Web Services account.</p>',
    ),
  ),
  'CorsConfig?': type(ResponseHeadersPolicyCorsConfigSchema).and(
    type('unknown').describe(
      'A configuration for a set of HTTP response headers that are used for cross-origin resource sharing (CORS).',
    ),
  ),
  'SecurityHeadersConfig?': type(ResponseHeadersPolicySecurityHeadersConfigSchema).and(
    type('unknown').describe(
      'A configuration for a set of security-related HTTP response headers.',
    ),
  ),
  'ServerTimingHeadersConfig?': type(ResponseHeadersPolicyServerTimingHeadersConfigSchema).and(
    type('unknown').describe(
      'A configuration for enabling the <code>Server-Timing</code> header in HTTP responses sent from CloudFront.',
    ),
  ),
  'CustomHeadersConfig?': type(ResponseHeadersPolicyCustomHeadersConfigSchema).and(
    type('unknown').describe('A configuration for a set of custom HTTP response headers.'),
  ),
  'RemoveHeadersConfig?': type(ResponseHeadersPolicyRemoveHeadersConfigSchema).and(
    type('unknown').describe(
      'A configuration for a set of HTTP headers to remove from the HTTP response.',
    ),
  ),
}).describe(
  '<p>A response headers policy configuration.</p> <p>A response headers policy configuration contains metadata about the response headers policy, and configurations for sets of HTTP response headers.</p>',
)

export type ResponseHeadersPolicyConfigSchema = typeof ResponseHeadersPolicyConfigSchema.infer

export const ResponseHeadersPolicySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe('The identifier for the response headers policy.'),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The date and time when the response headers policy was last modified.',
    ),
  ),
  ResponseHeadersPolicyConfig: type(ResponseHeadersPolicyConfigSchema).and(
    type('unknown').describe('A response headers policy configuration.'),
  ),
}).describe(
  '<p>A response headers policy.</p> <p>A response headers policy contains information about a set of HTTP response headers.</p> <p>After you create a response headers policy, you can use its ID to attach it to one or more cache behaviors in a CloudFront distribution. When it\'s attached to a cache behavior, the response headers policy affects the HTTP headers that CloudFront includes in HTTP responses to requests that match the cache behavior. CloudFront adds or removes response headers according to the configuration of the response headers policy.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/modifying-response-headers.html">Adding or removing HTTP headers in CloudFront responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
)

export type ResponseHeadersPolicySchema = typeof ResponseHeadersPolicySchema.infer

export const CreateResponseHeadersPolicyResultSchema = type({
  'ResponseHeadersPolicy?': type(ResponseHeadersPolicySchema).and(
    type('unknown').describe('Contains a response headers policy.'),
  ),
})

export type CreateResponseHeadersPolicyResultSchema =
  typeof CreateResponseHeadersPolicyResultSchema.infer

export const ResponseHeadersPolicyAlreadyExistsSchema = type('unknown')

export type ResponseHeadersPolicyAlreadyExistsSchema =
  typeof ResponseHeadersPolicyAlreadyExistsSchema.infer

export const TooManyResponseHeadersPoliciesSchema = type('unknown')

export type TooManyResponseHeadersPoliciesSchema = typeof TooManyResponseHeadersPoliciesSchema.infer

export const TooManyCustomHeadersInResponseHeadersPolicySchema = type('unknown')

export type TooManyCustomHeadersInResponseHeadersPolicySchema =
  typeof TooManyCustomHeadersInResponseHeadersPolicySchema.infer

export const TooLongCSPInResponseHeadersPolicySchema = type('unknown')

export type TooLongCSPInResponseHeadersPolicySchema =
  typeof TooLongCSPInResponseHeadersPolicySchema.infer

export const TooManyRemoveHeadersInResponseHeadersPolicySchema = type('unknown')

export type TooManyRemoveHeadersInResponseHeadersPolicySchema =
  typeof TooManyRemoveHeadersInResponseHeadersPolicySchema.infer

export const S3OriginSchema = type({
  DomainName: type(StringSchema).and(
    type('unknown').describe('The DNS name of the Amazon S3 origin.'),
  ),
  OriginAccessIdentity: type(StringSchema).and(
    type('unknown').describe(
      '<p>The CloudFront origin access identity to associate with the distribution. Use an origin access identity to configure the distribution so that end users can only access objects in an Amazon S3 bucket through CloudFront.</p> <p>If you want end users to be able to access objects using either the CloudFront URL or the Amazon S3 URL, specify an empty <code>OriginAccessIdentity</code> element.</p> <p>To delete the origin access identity from an existing distribution, update the distribution configuration and include an empty <code>OriginAccessIdentity</code> element.</p> <p>To replace the origin access identity, update the distribution configuration and specify the new origin access identity.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html">Using an Origin Access Identity to Restrict Access to Your Amazon S3 Content</a> in the <i> Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
)

export type S3OriginSchema = typeof S3OriginSchema.infer

export const StreamingLoggingConfigSchema = type({
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      "Specifies whether you want CloudFront to save access logs to an Amazon S3 bucket. If you don't want to enable logging when you create a streaming distribution or if you want to disable logging for an existing streaming distribution, specify <code>false</code> for <code>Enabled</code>, and specify <code>empty Bucket</code> and <code>Prefix</code> elements. If you specify <code>false</code> for <code>Enabled</code> but you specify values for <code>Bucket</code> and <code>Prefix</code>, the values are automatically deleted.",
    ),
  ),
  Bucket: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon S3 bucket to store the access logs in, for example, <code>myawslogbucket.s3.amazonaws.com</code>.',
    ),
  ),
  Prefix: type(StringSchema).and(
    type('unknown').describe(
      "An optional string that you want CloudFront to prefix to the access log filenames for this streaming distribution, for example, <code>myprefix/</code>. If you want to enable logging, but you don't want to specify a prefix, you still must include an empty <code>Prefix</code> element in the <code>Logging</code> element.",
    ),
  ),
}).describe(
  'A complex type that controls whether access logs are written for this streaming distribution.',
)

export type StreamingLoggingConfigSchema = typeof StreamingLoggingConfigSchema.infer

export const StreamingDistributionConfigSchema = type({
  CallerReference: type(StringSchema).and(
    type('unknown').describe(
      "<p>A unique value (for example, a date-time stamp) that ensures that the request can't be replayed.</p> <p>If the value of <code>CallerReference</code> is new (regardless of the content of the <code>StreamingDistributionConfig</code> object), CloudFront creates a new distribution.</p> <p>If <code>CallerReference</code> is a value that you already sent in a previous request to create a distribution, CloudFront returns a <code>DistributionAlreadyExists</code> error.</p>",
    ),
  ),
  S3Origin: type(S3OriginSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
    ),
  ),
  'Aliases?': type(AliasesSchema).and(
    type('unknown').describe(
      'A complex type that contains information about CNAMEs (alternate domain names), if any, for this streaming distribution.',
    ),
  ),
  Comment: type(StringSchema).and(
    type('unknown').describe('Any comments you want to include about the streaming distribution.'),
  ),
  'Logging?': type(StreamingLoggingConfigSchema).and(
    type('unknown').describe(
      'A complex type that controls whether access logs are written for the streaming distribution.',
    ),
  ),
  TrustedSigners: type(TrustedSignersSchema).and(
    type('unknown').describe(
      'A complex type that specifies any Amazon Web Services accounts that you want to permit to create signed URLs for private content. If you want the distribution to use signed URLs, include this element; if you want the distribution to use public URLs, remove this element. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  'PriceClass?': type(PriceClassSchema).and(
    type('unknown').describe(
      'A complex type that contains information about price class for this streaming distribution.',
    ),
  ),
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the streaming distribution is enabled to accept user requests for content.',
    ),
  ),
}).describe("The RTMP distribution's configuration information.")

export type StreamingDistributionConfigSchema = typeof StreamingDistributionConfigSchema.infer

export const StreamingDistributionSchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the RTMP distribution. For example: <code>EGTXBD79EXAMPLE</code>.',
    ),
  ),
  ARN: type(StringSchema).and(
    type('unknown').describe(
      'The ARN (Amazon Resource Name) for the distribution. For example: <code>arn:aws:cloudfront::123456789012:distribution/EDFDVBD632BHDS5</code>, where <code>123456789012</code> is your Amazon Web Services account ID.',
    ),
  ),
  Status: type(StringSchema).and(
    type('unknown').describe(
      "The current status of the RTMP distribution. When the status is <code>Deployed</code>, the distribution's information is propagated to all CloudFront edge locations.",
    ),
  ),
  'LastModifiedTime?': type(TimestampSchema).and(
    type('unknown').describe('The date and time that the distribution was last modified.'),
  ),
  DomainName: type(StringSchema).and(
    type('unknown').describe(
      'The domain name that corresponds to the streaming distribution, for example, <code>s5c39gqb8ow64r.cloudfront.net</code>.',
    ),
  ),
  ActiveTrustedSigners: type(ActiveTrustedSignersSchema).and(
    type('unknown').describe(
      '<p>A complex type that lists the Amazon Web Services accounts, if any, that you included in the <code>TrustedSigners</code> complex type for this distribution. These are the accounts that you want to allow to create signed URLs for private content.</p> <p>The <code>Signer</code> complex type lists the Amazon Web Services account number of the trusted signer or <code>self</code> if the signer is the Amazon Web Services account that created the distribution. The <code>Signer</code> element also includes the IDs of any active CloudFront key pairs that are associated with the trusted signer\'s Amazon Web Services account. If no <code>KeyPairId</code> element appears for a <code>Signer</code>, that signer can\'t create signed URLs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  StreamingDistributionConfig: type(StreamingDistributionConfigSchema).and(
    type('unknown').describe('The current configuration information for the RTMP distribution.'),
  ),
}).describe(
  'A streaming distribution tells CloudFront where you want RTMP content to be delivered from, and the details about how to track and manage content delivery.',
)

export type StreamingDistributionSchema = typeof StreamingDistributionSchema.infer

export const CreateStreamingDistributionResultSchema = type({
  'StreamingDistribution?': type(StreamingDistributionSchema).and(
    type('unknown').describe("The streaming distribution's information."),
  ),
}).describe('The returned result of the corresponding request.')

export type CreateStreamingDistributionResultSchema =
  typeof CreateStreamingDistributionResultSchema.infer

export const StreamingDistributionAlreadyExistsSchema = type('unknown')

export type StreamingDistributionAlreadyExistsSchema =
  typeof StreamingDistributionAlreadyExistsSchema.infer

export const TooManyStreamingDistributionCNAMEsSchema = type('unknown')

export type TooManyStreamingDistributionCNAMEsSchema =
  typeof TooManyStreamingDistributionCNAMEsSchema.infer

export const TooManyStreamingDistributionsSchema = type('unknown')

export type TooManyStreamingDistributionsSchema = typeof TooManyStreamingDistributionsSchema.infer

export const CreateStreamingDistributionWithTagsResultSchema = type({
  'StreamingDistribution?': type(StreamingDistributionSchema).and(
    type('unknown').describe("The streaming distribution's information."),
  ),
}).describe('The returned result of the corresponding request.')

export type CreateStreamingDistributionWithTagsResultSchema =
  typeof CreateStreamingDistributionWithTagsResultSchema.infer

export const IllegalDeleteSchema = type('unknown')

export type IllegalDeleteSchema = typeof IllegalDeleteSchema.infer

export const CachePolicyInUseSchema = type('unknown')

export type CachePolicyInUseSchema = typeof CachePolicyInUseSchema.infer

export const NoSuchCloudFrontOriginAccessIdentitySchema = type('unknown')

export type NoSuchCloudFrontOriginAccessIdentitySchema =
  typeof NoSuchCloudFrontOriginAccessIdentitySchema.infer

export const CloudFrontOriginAccessIdentityInUseSchema = type('unknown')

export type CloudFrontOriginAccessIdentityInUseSchema =
  typeof CloudFrontOriginAccessIdentityInUseSchema.infer

export const DistributionNotDisabledSchema = type('unknown')

export type DistributionNotDisabledSchema = typeof DistributionNotDisabledSchema.infer

export const FieldLevelEncryptionConfigInUseSchema = type('unknown')

export type FieldLevelEncryptionConfigInUseSchema =
  typeof FieldLevelEncryptionConfigInUseSchema.infer

export const FieldLevelEncryptionProfileInUseSchema = type('unknown')

export type FieldLevelEncryptionProfileInUseSchema =
  typeof FieldLevelEncryptionProfileInUseSchema.infer

export const NoSuchFunctionExistsSchema = type('unknown')

export type NoSuchFunctionExistsSchema = typeof NoSuchFunctionExistsSchema.infer

export const FunctionInUseSchema = type('unknown')

export type FunctionInUseSchema = typeof FunctionInUseSchema.infer

export const NoSuchResourceSchema = type('unknown')

export type NoSuchResourceSchema = typeof NoSuchResourceSchema.infer

export const ResourceInUseSchema = type('unknown')

export type ResourceInUseSchema = typeof ResourceInUseSchema.infer

export const DeleteMonitoringSubscriptionResultSchema = type({})

export type DeleteMonitoringSubscriptionResultSchema =
  typeof DeleteMonitoringSubscriptionResultSchema.infer

export const NoSuchMonitoringSubscriptionSchema = type('unknown')

export type NoSuchMonitoringSubscriptionSchema = typeof NoSuchMonitoringSubscriptionSchema.infer

export const NoSuchOriginAccessControlSchema = type('unknown')

export type NoSuchOriginAccessControlSchema = typeof NoSuchOriginAccessControlSchema.infer

export const OriginAccessControlInUseSchema = type('unknown')

export type OriginAccessControlInUseSchema = typeof OriginAccessControlInUseSchema.infer

export const OriginRequestPolicyInUseSchema = type('unknown')

export type OriginRequestPolicyInUseSchema = typeof OriginRequestPolicyInUseSchema.infer

export const PublicKeyInUseSchema = type('unknown')

export type PublicKeyInUseSchema = typeof PublicKeyInUseSchema.infer

export const RealtimeLogConfigInUseSchema = type('unknown')

export type RealtimeLogConfigInUseSchema = typeof RealtimeLogConfigInUseSchema.infer

export const ResponseHeadersPolicyInUseSchema = type('unknown')

export type ResponseHeadersPolicyInUseSchema = typeof ResponseHeadersPolicyInUseSchema.infer

export const StreamingDistributionNotDisabledSchema = type('unknown')

export type StreamingDistributionNotDisabledSchema =
  typeof StreamingDistributionNotDisabledSchema.infer

export const NoSuchStreamingDistributionSchema = type('unknown')

export type NoSuchStreamingDistributionSchema = typeof NoSuchStreamingDistributionSchema.infer

export const DescribeFunctionResultSchema = type({
  'FunctionSummary?': type(FunctionSummarySchema).and(
    type('unknown').describe(
      'Contains configuration information and metadata about a CloudFront function.',
    ),
  ),
})

export type DescribeFunctionResultSchema = typeof DescribeFunctionResultSchema.infer

export const GetCachePolicyResultSchema = type({
  'CachePolicy?': type(CachePolicySchema).and(type('unknown').describe('The cache policy.')),
})

export type GetCachePolicyResultSchema = typeof GetCachePolicyResultSchema.infer

export const GetCachePolicyConfigResultSchema = type({
  'CachePolicyConfig?': type(CachePolicyConfigSchema).and(
    type('unknown').describe('The cache policy configuration.'),
  ),
})

export type GetCachePolicyConfigResultSchema = typeof GetCachePolicyConfigResultSchema.infer

export const GetCloudFrontOriginAccessIdentityResultSchema = type({
  'CloudFrontOriginAccessIdentity?': type(CloudFrontOriginAccessIdentitySchema).and(
    type('unknown').describe("The origin access identity's information."),
  ),
}).describe('The returned result of the corresponding request.')

export type GetCloudFrontOriginAccessIdentityResultSchema =
  typeof GetCloudFrontOriginAccessIdentityResultSchema.infer

export const GetCloudFrontOriginAccessIdentityConfigResultSchema = type({
  'CloudFrontOriginAccessIdentityConfig?': type(CloudFrontOriginAccessIdentityConfigSchema).and(
    type('unknown').describe("The origin access identity's configuration information."),
  ),
}).describe('The returned result of the corresponding request.')

export type GetCloudFrontOriginAccessIdentityConfigResultSchema =
  typeof GetCloudFrontOriginAccessIdentityConfigResultSchema.infer

export const GetContinuousDeploymentPolicyResultSchema = type({
  'ContinuousDeploymentPolicy?': type(ContinuousDeploymentPolicySchema).and(
    type('unknown').describe('A continuous deployment policy.'),
  ),
})

export type GetContinuousDeploymentPolicyResultSchema =
  typeof GetContinuousDeploymentPolicyResultSchema.infer

export const GetContinuousDeploymentPolicyConfigResultSchema = type({
  'ContinuousDeploymentPolicyConfig?': ContinuousDeploymentPolicyConfigSchema,
})

export type GetContinuousDeploymentPolicyConfigResultSchema =
  typeof GetContinuousDeploymentPolicyConfigResultSchema.infer

export const GetDistributionResultSchema = type({
  'Distribution?': type(DistributionSchema).and(
    type('unknown').describe("The distribution's information."),
  ),
}).describe('The returned result of the corresponding request.')

export type GetDistributionResultSchema = typeof GetDistributionResultSchema.infer

export const GetDistributionConfigResultSchema = type({
  'DistributionConfig?': type(DistributionConfigSchema).and(
    type('unknown').describe("The distribution's configuration information."),
  ),
}).describe('The returned result of the corresponding request.')

export type GetDistributionConfigResultSchema = typeof GetDistributionConfigResultSchema.infer

export const GetFieldLevelEncryptionResultSchema = type({
  'FieldLevelEncryption?': type(FieldLevelEncryptionSchema).and(
    type('unknown').describe('Return the field-level encryption configuration information.'),
  ),
})

export type GetFieldLevelEncryptionResultSchema = typeof GetFieldLevelEncryptionResultSchema.infer

export const GetFieldLevelEncryptionConfigResultSchema = type({
  'FieldLevelEncryptionConfig?': type(FieldLevelEncryptionConfigSchema).and(
    type('unknown').describe('Return the field-level encryption configuration information.'),
  ),
})

export type GetFieldLevelEncryptionConfigResultSchema =
  typeof GetFieldLevelEncryptionConfigResultSchema.infer

export const GetFieldLevelEncryptionProfileResultSchema = type({
  'FieldLevelEncryptionProfile?': type(FieldLevelEncryptionProfileSchema).and(
    type('unknown').describe('Return the field-level encryption profile information.'),
  ),
})

export type GetFieldLevelEncryptionProfileResultSchema =
  typeof GetFieldLevelEncryptionProfileResultSchema.infer

export const GetFieldLevelEncryptionProfileConfigResultSchema = type({
  'FieldLevelEncryptionProfileConfig?': type(FieldLevelEncryptionProfileConfigSchema).and(
    type('unknown').describe(
      'Return the field-level encryption profile configuration information.',
    ),
  ),
})

export type GetFieldLevelEncryptionProfileConfigResultSchema =
  typeof GetFieldLevelEncryptionProfileConfigResultSchema.infer

export const FunctionBlobSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40960 || ctx.mustBe('at most 40960 characters'))

export type FunctionBlobSchema = typeof FunctionBlobSchema.infer

export const GetFunctionResultSchema = type({
  'FunctionCode?': type(FunctionBlobSchema).and(
    type('unknown').describe('The function code of a CloudFront function.'),
  ),
})

export type GetFunctionResultSchema = typeof GetFunctionResultSchema.infer

export const GetInvalidationResultSchema = type({
  'Invalidation?': type(InvalidationSchema).and(
    type('unknown').describe(
      'The invalidation\'s information. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/InvalidationDatatype.html">Invalidation Complex Type</a>.',
    ),
  ),
}).describe('The returned result of the corresponding request.')

export type GetInvalidationResultSchema = typeof GetInvalidationResultSchema.infer

export const NoSuchInvalidationSchema = type('unknown')

export type NoSuchInvalidationSchema = typeof NoSuchInvalidationSchema.infer

export const GetKeyGroupResultSchema = type({
  'KeyGroup?': type(KeyGroupSchema).and(type('unknown').describe('The key group.')),
})

export type GetKeyGroupResultSchema = typeof GetKeyGroupResultSchema.infer

export const GetKeyGroupConfigResultSchema = type({
  'KeyGroupConfig?': type(KeyGroupConfigSchema).and(
    type('unknown').describe('The key group configuration.'),
  ),
})

export type GetKeyGroupConfigResultSchema = typeof GetKeyGroupConfigResultSchema.infer

export const GetMonitoringSubscriptionResultSchema = type({
  'MonitoringSubscription?': type(MonitoringSubscriptionSchema).and(
    type('unknown').describe(
      'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
    ),
  ),
})

export type GetMonitoringSubscriptionResultSchema =
  typeof GetMonitoringSubscriptionResultSchema.infer

export const GetOriginAccessControlResultSchema = type({
  'OriginAccessControl?': type(OriginAccessControlSchema).and(
    type('unknown').describe('Contains an origin access control, including its unique identifier.'),
  ),
})

export type GetOriginAccessControlResultSchema = typeof GetOriginAccessControlResultSchema.infer

export const GetOriginAccessControlConfigResultSchema = type({
  'OriginAccessControlConfig?': type(OriginAccessControlConfigSchema).and(
    type('unknown').describe('Contains an origin access control configuration.'),
  ),
})

export type GetOriginAccessControlConfigResultSchema =
  typeof GetOriginAccessControlConfigResultSchema.infer

export const GetOriginRequestPolicyResultSchema = type({
  'OriginRequestPolicy?': type(OriginRequestPolicySchema).and(
    type('unknown').describe('The origin request policy.'),
  ),
})

export type GetOriginRequestPolicyResultSchema = typeof GetOriginRequestPolicyResultSchema.infer

export const GetOriginRequestPolicyConfigResultSchema = type({
  'OriginRequestPolicyConfig?': type(OriginRequestPolicyConfigSchema).and(
    type('unknown').describe('The origin request policy configuration.'),
  ),
})

export type GetOriginRequestPolicyConfigResultSchema =
  typeof GetOriginRequestPolicyConfigResultSchema.infer

export const GetPublicKeyResultSchema = type({
  'PublicKey?': type(PublicKeySchema).and(type('unknown').describe('The public key.')),
})

export type GetPublicKeyResultSchema = typeof GetPublicKeyResultSchema.infer

export const GetPublicKeyConfigResultSchema = type({
  'PublicKeyConfig?': type(PublicKeyConfigSchema).and(
    type('unknown').describe('A public key configuration.'),
  ),
})

export type GetPublicKeyConfigResultSchema = typeof GetPublicKeyConfigResultSchema.infer

export const GetRealtimeLogConfigResultSchema = type({
  'RealtimeLogConfig?': type(RealtimeLogConfigSchema).and(
    type('unknown').describe('A real-time log configuration.'),
  ),
})

export type GetRealtimeLogConfigResultSchema = typeof GetRealtimeLogConfigResultSchema.infer

export const GetResponseHeadersPolicyResultSchema = type({
  'ResponseHeadersPolicy?': type(ResponseHeadersPolicySchema).and(
    type('unknown').describe('Contains a response headers policy.'),
  ),
})

export type GetResponseHeadersPolicyResultSchema = typeof GetResponseHeadersPolicyResultSchema.infer

export const GetResponseHeadersPolicyConfigResultSchema = type({
  'ResponseHeadersPolicyConfig?': type(ResponseHeadersPolicyConfigSchema).and(
    type('unknown').describe('Contains a response headers policy.'),
  ),
})

export type GetResponseHeadersPolicyConfigResultSchema =
  typeof GetResponseHeadersPolicyConfigResultSchema.infer

export const GetStreamingDistributionResultSchema = type({
  'StreamingDistribution?': type(StreamingDistributionSchema).and(
    type('unknown').describe("The streaming distribution's information."),
  ),
}).describe('The returned result of the corresponding request.')

export type GetStreamingDistributionResultSchema = typeof GetStreamingDistributionResultSchema.infer

export const GetStreamingDistributionConfigResultSchema = type({
  'StreamingDistributionConfig?': type(StreamingDistributionConfigSchema).and(
    type('unknown').describe("The streaming distribution's configuration information."),
  ),
}).describe('The returned result of the corresponding request.')

export type GetStreamingDistributionConfigResultSchema =
  typeof GetStreamingDistributionConfigResultSchema.infer

export const CachePolicyTypeSchema = type("'managed' | 'custom'")

export type CachePolicyTypeSchema = typeof CachePolicyTypeSchema.infer

export const CachePolicySummarySchema = type({
  Type: type(CachePolicyTypeSchema).and(
    type('unknown').describe(
      'The type of cache policy, either <code>managed</code> (created by Amazon Web Services) or <code>custom</code> (created in this Amazon Web Services account).',
    ),
  ),
  CachePolicy: type(CachePolicySchema).and(type('unknown').describe('The cache policy.')),
}).describe('Contains a cache policy.')

export type CachePolicySummarySchema = typeof CachePolicySummarySchema.infer

export const CachePolicySummaryListSchema = type(
  type(CachePolicySummarySchema).and('unknown'),
).array()

export type CachePolicySummaryListSchema = typeof CachePolicySummaryListSchema.infer

export const CachePolicyListSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing cache policies where you left off.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of cache policies requested.'),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The total number of cache policies returned in the response.'),
  ),
  'Items?': type(CachePolicySummaryListSchema).and(
    type('unknown').describe('Contains the cache policies in the list.'),
  ),
}).describe('A list of cache policies.')

export type CachePolicyListSchema = typeof CachePolicyListSchema.infer

export const ListCachePoliciesResultSchema = type({
  'CachePolicyList?': type(CachePolicyListSchema).and(
    type('unknown').describe('A list of cache policies.'),
  ),
})

export type ListCachePoliciesResultSchema = typeof ListCachePoliciesResultSchema.infer

export const CloudFrontOriginAccessIdentitySummarySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The ID for the origin access identity. For example: <code>E74FTE3AJFJ256A</code>.',
    ),
  ),
  S3CanonicalUserId: type(StringSchema).and(
    type('unknown').describe(
      'The Amazon S3 canonical user ID for the origin access identity, which you use when giving the origin access identity read permission to an object in Amazon S3.',
    ),
  ),
  Comment: type(StringSchema).and(
    type('unknown').describe(
      'The comment for this origin access identity, as originally specified when created.',
    ),
  ),
}).describe('Summary of the information about a CloudFront origin access identity.')

export type CloudFrontOriginAccessIdentitySummarySchema =
  typeof CloudFrontOriginAccessIdentitySummarySchema.infer

export const CloudFrontOriginAccessIdentitySummaryListSchema = type(
  type(CloudFrontOriginAccessIdentitySummarySchema).and('unknown'),
).array()

export type CloudFrontOriginAccessIdentitySummaryListSchema =
  typeof CloudFrontOriginAccessIdentitySummaryListSchema.infer

export const CloudFrontOriginAccessIdentityListSchema = type({
  Marker: type(StringSchema).and(
    type('unknown').describe(
      "Use this when paginating results to indicate where to begin in your list of origin access identities. The results include identities in the list that occur after the marker. To get the next page of results, set the <code>Marker</code> to the value of the <code>NextMarker</code> from the current page's response (which is also the ID of the last identity on that page).",
    ),
  ),
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value you can use for the <code>Marker</code> request parameter to continue listing your origin access identities where they left off.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of origin access identities you want in the response body.',
    ),
  ),
  IsTruncated: type(BooleanSchema).and(
    type('unknown').describe(
      'A flag that indicates whether more origin access identities remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more items in the list.',
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of CloudFront origin access identities that were created by the current Amazon Web Services account.',
    ),
  ),
  'Items?': type(CloudFrontOriginAccessIdentitySummaryListSchema).and(
    type('unknown').describe(
      'A complex type that contains one <code>CloudFrontOriginAccessIdentitySummary</code> element for each origin access identity that was created by the current Amazon Web Services account.',
    ),
  ),
}).describe(
  'Lists the origin access identities for CloudFront.Send a <code>GET</code> request to the <code>/<i>CloudFront API version</i>/origin-access-identity/cloudfront</code> resource. The response includes a <code>CloudFrontOriginAccessIdentityList</code> element with zero or more <code>CloudFrontOriginAccessIdentitySummary</code> child elements. By default, your entire list of origin access identities is returned in one single page. If the list is long, you can paginate it using the <code>MaxItems</code> and <code>Marker</code> parameters.',
)

export type CloudFrontOriginAccessIdentityListSchema =
  typeof CloudFrontOriginAccessIdentityListSchema.infer

export const ListCloudFrontOriginAccessIdentitiesResultSchema = type({
  'CloudFrontOriginAccessIdentityList?': type(CloudFrontOriginAccessIdentityListSchema).and(
    type('unknown').describe('The <code>CloudFrontOriginAccessIdentityList</code> type.'),
  ),
}).describe('The returned result of the corresponding request.')

export type ListCloudFrontOriginAccessIdentitiesResultSchema =
  typeof ListCloudFrontOriginAccessIdentitiesResultSchema.infer

export const ConflictingAliasSchema = type({
  'Alias?': type(StringSchema).and(type('unknown').describe('An alias (also called a CNAME).')),
  'DistributionId?': type(StringSchema).and(
    type('unknown').describe(
      'The (partially hidden) ID of the CloudFront distribution associated with the alias.',
    ),
  ),
  'AccountId?': type(StringSchema).and(
    type('unknown').describe(
      "The (partially hidden) ID of the Amazon Web Services account that owns the distribution that's associated with the alias.",
    ),
  ),
}).describe(
  "An alias (also called a CNAME) and the CloudFront distribution and Amazon Web Services account ID that it's associated with. The distribution and account IDs are partially hidden, which allows you to identify the distributions and accounts that you own, but helps to protect the information of ones that you don't own.",
)

export type ConflictingAliasSchema = typeof ConflictingAliasSchema.infer

export const ConflictingAliasesSchema = type(type(ConflictingAliasSchema).and('unknown')).array()

export type ConflictingAliasesSchema = typeof ConflictingAliasesSchema.infer

export const ConflictingAliasesListSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing conflicting aliases where you left off.',
    ),
  ),
  'MaxItems?': type(IntegerSchema).and(
    type('unknown').describe('The maximum number of conflicting aliases requested.'),
  ),
  'Quantity?': type(IntegerSchema).and(
    type('unknown').describe('The number of conflicting aliases returned in the response.'),
  ),
  'Items?': type(ConflictingAliasesSchema).and(
    type('unknown').describe('Contains the conflicting aliases in the list.'),
  ),
}).describe(
  "A list of aliases (also called CNAMEs) and the CloudFront distributions and Amazon Web Services accounts that they are associated with. In the list, the distribution and account IDs are partially hidden, which allows you to identify the distributions and accounts that you own, but helps to protect the information of ones that you don't own.",
)

export type ConflictingAliasesListSchema = typeof ConflictingAliasesListSchema.infer

export const ListConflictingAliasesResultSchema = type({
  'ConflictingAliasesList?': type(ConflictingAliasesListSchema).and(
    type('unknown').describe('A list of conflicting aliases.'),
  ),
})

export type ListConflictingAliasesResultSchema = typeof ListConflictingAliasesResultSchema.infer

export const ContinuousDeploymentPolicySummarySchema = type({
  ContinuousDeploymentPolicy: type(ContinuousDeploymentPolicySchema).and(
    type('unknown').describe('The continuous deployment policy.'),
  ),
}).describe('A summary of the information about your continuous deployment policies.')

export type ContinuousDeploymentPolicySummarySchema =
  typeof ContinuousDeploymentPolicySummarySchema.infer

export const ContinuousDeploymentPolicySummaryListSchema = type(
  type(ContinuousDeploymentPolicySummarySchema).and('unknown'),
).array()

export type ContinuousDeploymentPolicySummaryListSchema =
  typeof ContinuousDeploymentPolicySummaryListSchema.infer

export const ContinuousDeploymentPolicyListSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'Indicates the next page of continuous deployment policies. To get the next page of the list, use this value in the <code>Marker</code> field of your request.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of continuous deployment policies that were specified in your request.',
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of continuous deployment policies in your Amazon Web Services account, regardless of the <code>MaxItems</code> value.',
    ),
  ),
  'Items?': type(ContinuousDeploymentPolicySummaryListSchema).and(
    type('unknown').describe('A list of continuous deployment policy items.'),
  ),
}).describe('Contains a list of continuous deployment policies.')

export type ContinuousDeploymentPolicyListSchema = typeof ContinuousDeploymentPolicyListSchema.infer

export const ListContinuousDeploymentPoliciesResultSchema = type({
  'ContinuousDeploymentPolicyList?': type(ContinuousDeploymentPolicyListSchema).and(
    type('unknown').describe('A list of continuous deployment policies.'),
  ),
})

export type ListContinuousDeploymentPoliciesResultSchema =
  typeof ListContinuousDeploymentPoliciesResultSchema.infer

export const DistributionSummarySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the distribution. For example: <code>EDFDVBD632BHDS5</code>.',
    ),
  ),
  ARN: type(StringSchema).and(
    type('unknown').describe(
      'The ARN (Amazon Resource Name) for the distribution. For example: <code>arn:aws:cloudfront::123456789012:distribution/EDFDVBD632BHDS5</code>, where <code>123456789012</code> is your Amazon Web Services account ID.',
    ),
  ),
  Status: type(StringSchema).and(
    type('unknown').describe(
      "The current status of the distribution. When the status is <code>Deployed</code>, the distribution's information is propagated to all CloudFront edge locations.",
    ),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe('The date and time the distribution was last modified.'),
  ),
  DomainName: type(StringSchema).and(
    type('unknown').describe(
      'The domain name that corresponds to the distribution, for example, <code>d111111abcdef8.cloudfront.net</code>.',
    ),
  ),
  Aliases: type(AliasesSchema).and(
    type('unknown').describe(
      'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
    ),
  ),
  Origins: type(OriginsSchema).and(
    type('unknown').describe(
      'A complex type that contains information about origins for this distribution.',
    ),
  ),
  'OriginGroups?': type(OriginGroupsSchema).and(
    type('unknown').describe(
      'A complex type that contains information about origin groups for this distribution.',
    ),
  ),
  DefaultCacheBehavior: type(DefaultCacheBehaviorSchema).and(
    type('unknown').describe(
      "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if files don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
    ),
  ),
  CacheBehaviors: type(CacheBehaviorsSchema).and(
    type('unknown').describe(
      'A complex type that contains zero or more <code>CacheBehavior</code> elements.',
    ),
  ),
  CustomErrorResponses: type(CustomErrorResponsesSchema).and(
    type('unknown').describe(
      'A complex type that contains zero or more <code>CustomErrorResponses</code> elements.',
    ),
  ),
  Comment: type(StringSchema).and(
    type('unknown').describe(
      'The comment originally specified when this distribution was created.',
    ),
  ),
  PriceClass: type(PriceClassSchema).and(
    type('unknown').describe(
      'A complex type that contains information about price class for this streaming distribution.',
    ),
  ),
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the distribution is enabled to accept user requests for content.',
    ),
  ),
  ViewerCertificate: type(ViewerCertificateSchema).and(
    type('unknown').describe(
      "A complex type that determines the distribution's SSL/TLS configuration for communicating with viewers.",
    ),
  ),
  Restrictions: type(RestrictionsSchema).and(
    type('unknown').describe(
      'A complex type that identifies ways in which you want to restrict distribution of your content.',
    ),
  ),
  WebACLId: type(StringSchema).and(
    type('unknown').describe('The Web ACL Id (if any) associated with the distribution.'),
  ),
  HttpVersion: type(HttpVersionSchema).and(
    type('unknown').describe(
      "Specify the maximum HTTP version that you want viewers to use to communicate with CloudFront. The default value for new web distributions is <code>http2</code>. Viewers that don't support <code>HTTP/2</code> will automatically use an earlier version.",
    ),
  ),
  IsIPV6Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'Whether CloudFront responds to IPv6 DNS requests with an IPv6 address for your distribution.',
    ),
  ),
  'AliasICPRecordals?': type(AliasICPRecordalsSchema).and(
    type('unknown').describe(
      '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
    ),
  ),
  Staging: type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the primary distribution has a staging distribution enabled.',
    ),
  ),
}).describe('A summary of the information about a CloudFront distribution.')

export type DistributionSummarySchema = typeof DistributionSummarySchema.infer

export const DistributionSummaryListSchema = type(
  type(DistributionSummarySchema).and('unknown'),
).array()

export type DistributionSummaryListSchema = typeof DistributionSummaryListSchema.infer

export const DistributionListSchema = type({
  Marker: type(StringSchema).and(
    type('unknown').describe(
      'The value you provided for the <code>Marker</code> request parameter.',
    ),
  ),
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value you can use for the <code>Marker</code> request parameter to continue listing your distributions where they left off.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe(
      'The value you provided for the <code>MaxItems</code> request parameter.',
    ),
  ),
  IsTruncated: type(BooleanSchema).and(
    type('unknown').describe(
      'A flag that indicates whether more distributions remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more distributions in the list.',
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of distributions that were created by the current Amazon Web Services account.',
    ),
  ),
  'Items?': type(DistributionSummaryListSchema).and(
    type('unknown').describe(
      'A complex type that contains one <code>DistributionSummary</code> element for each distribution that was created by the current Amazon Web Services account.',
    ),
  ),
}).describe('A distribution list.')

export type DistributionListSchema = typeof DistributionListSchema.infer

export const ListDistributionsResultSchema = type({
  'DistributionList?': type(DistributionListSchema).and(
    type('unknown').describe('The <code>DistributionList</code> type.'),
  ),
}).describe('The returned result of the corresponding request.')

export type ListDistributionsResultSchema = typeof ListDistributionsResultSchema.infer

export const DistributionIdListSummarySchema = type(type(StringSchema).and('unknown')).array()

export type DistributionIdListSummarySchema = typeof DistributionIdListSummarySchema.infer

export const DistributionIdListSchema = type({
  Marker: type(StringSchema).and(
    type('unknown').describe('The value provided in the <code>Marker</code> request field.'),
  ),
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'Contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing distribution IDs where you left off.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of distribution IDs requested.'),
  ),
  IsTruncated: type(BooleanSchema).and(
    type('unknown').describe(
      'A flag that indicates whether more distribution IDs remain to be listed. If your results were truncated, you can make a subsequent request using the <code>Marker</code> request field to retrieve more distribution IDs in the list.',
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The total number of distribution IDs returned in the response.'),
  ),
  'Items?': type(DistributionIdListSummarySchema).and(
    type('unknown').describe('Contains the distribution IDs in the list.'),
  ),
}).describe('A list of distribution IDs.')

export type DistributionIdListSchema = typeof DistributionIdListSchema.infer

export const ListDistributionsByCachePolicyIdResultSchema = type({
  'DistributionIdList?': type(DistributionIdListSchema).and(
    type('unknown').describe('A list of distribution IDs.'),
  ),
})

export type ListDistributionsByCachePolicyIdResultSchema =
  typeof ListDistributionsByCachePolicyIdResultSchema.infer

export const ListDistributionsByKeyGroupResultSchema = type({
  'DistributionIdList?': DistributionIdListSchema,
})

export type ListDistributionsByKeyGroupResultSchema =
  typeof ListDistributionsByKeyGroupResultSchema.infer

export const ListDistributionsByOriginRequestPolicyIdResultSchema = type({
  'DistributionIdList?': type(DistributionIdListSchema).and(
    type('unknown').describe('A list of distribution IDs.'),
  ),
})

export type ListDistributionsByOriginRequestPolicyIdResultSchema =
  typeof ListDistributionsByOriginRequestPolicyIdResultSchema.infer

export const ListDistributionsByRealtimeLogConfigResultSchema = type({
  'DistributionList?': DistributionListSchema,
})

export type ListDistributionsByRealtimeLogConfigResultSchema =
  typeof ListDistributionsByRealtimeLogConfigResultSchema.infer

export const ListDistributionsByResponseHeadersPolicyIdResultSchema = type({
  'DistributionIdList?': DistributionIdListSchema,
})

export type ListDistributionsByResponseHeadersPolicyIdResultSchema =
  typeof ListDistributionsByResponseHeadersPolicyIdResultSchema.infer

export const ListDistributionsByWebACLIdResultSchema = type({
  'DistributionList?': type(DistributionListSchema).and(
    type('unknown').describe('The <code>DistributionList</code> type.'),
  ),
}).describe(
  'The response to a request to list the distributions that are associated with a specified WAF web ACL.',
)

export type ListDistributionsByWebACLIdResultSchema =
  typeof ListDistributionsByWebACLIdResultSchema.infer

export const FieldLevelEncryptionSummarySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe('The unique ID of a field-level encryption item.'),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The last time that the summary of field-level encryption items was modified.',
    ),
  ),
  'Comment?': type(StringSchema).and(
    type('unknown').describe(
      'An optional comment about the field-level encryption item. The comment cannot be longer than 128 characters.',
    ),
  ),
  'QueryArgProfileConfig?': type(QueryArgProfileConfigSchema).and(
    type('unknown').describe('A summary of a query argument-profile mapping.'),
  ),
  'ContentTypeProfileConfig?': type(ContentTypeProfileConfigSchema).and(
    type('unknown').describe('A summary of a content type-profile mapping.'),
  ),
}).describe('A summary of a field-level encryption item.')

export type FieldLevelEncryptionSummarySchema = typeof FieldLevelEncryptionSummarySchema.infer

export const FieldLevelEncryptionSummaryListSchema = type(
  type(FieldLevelEncryptionSummarySchema).and('unknown'),
).array()

export type FieldLevelEncryptionSummaryListSchema =
  typeof FieldLevelEncryptionSummaryListSchema.infer

export const FieldLevelEncryptionListSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more elements to be listed, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your configurations where you left off.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of elements you want in the response body.'),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of field-level encryption items.'),
  ),
  'Items?': type(FieldLevelEncryptionSummaryListSchema).and(
    type('unknown').describe('An array of field-level encryption items.'),
  ),
}).describe('List of field-level encrpytion configurations.')

export type FieldLevelEncryptionListSchema = typeof FieldLevelEncryptionListSchema.infer

export const ListFieldLevelEncryptionConfigsResultSchema = type({
  'FieldLevelEncryptionList?': type(FieldLevelEncryptionListSchema).and(
    type('unknown').describe(
      'Returns a list of all field-level encryption configurations that have been created in CloudFront for this account.',
    ),
  ),
})

export type ListFieldLevelEncryptionConfigsResultSchema =
  typeof ListFieldLevelEncryptionConfigsResultSchema.infer

export const FieldLevelEncryptionProfileSummarySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe('ID for the field-level encryption profile summary.'),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe(
      'The time when the the field-level encryption profile summary was last updated.',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('Name for the field-level encryption profile summary.'),
  ),
  EncryptionEntities: type(EncryptionEntitiesSchema).and(
    type('unknown').describe(
      'A complex data type of encryption entities for the field-level encryption profile that include the public key ID, provider, and field patterns for specifying which fields to encrypt with this key.',
    ),
  ),
  'Comment?': type(StringSchema).and(
    type('unknown').describe(
      'An optional comment for the field-level encryption profile summary. The comment cannot be longer than 128 characters.',
    ),
  ),
}).describe('The field-level encryption profile summary.')

export type FieldLevelEncryptionProfileSummarySchema =
  typeof FieldLevelEncryptionProfileSummarySchema.infer

export const FieldLevelEncryptionProfileSummaryListSchema = type(
  type(FieldLevelEncryptionProfileSummarySchema).and('unknown'),
).array()

export type FieldLevelEncryptionProfileSummaryListSchema =
  typeof FieldLevelEncryptionProfileSummaryListSchema.infer

export const FieldLevelEncryptionProfileListSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more elements to be listed, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your profiles where you left off.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe(
      'The maximum number of field-level encryption profiles you want in the response body. ',
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of field-level encryption profiles.'),
  ),
  'Items?': type(FieldLevelEncryptionProfileSummaryListSchema).and(
    type('unknown').describe('The field-level encryption profile items.'),
  ),
}).describe('List of field-level encryption profiles.')

export type FieldLevelEncryptionProfileListSchema =
  typeof FieldLevelEncryptionProfileListSchema.infer

export const ListFieldLevelEncryptionProfilesResultSchema = type({
  'FieldLevelEncryptionProfileList?': type(FieldLevelEncryptionProfileListSchema).and(
    type('unknown').describe(
      'Returns a list of the field-level encryption profiles that have been created in CloudFront for this account.',
    ),
  ),
})

export type ListFieldLevelEncryptionProfilesResultSchema =
  typeof ListFieldLevelEncryptionProfilesResultSchema.infer

export const FunctionSummaryListSchema = type(type(FunctionSummarySchema).and('unknown')).array()

export type FunctionSummaryListSchema = typeof FunctionSummaryListSchema.infer

export const FunctionListSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing functions where you left off.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of functions requested.'),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of functions returned in the response.'),
  ),
  'Items?': type(FunctionSummaryListSchema).and(
    type('unknown').describe('Contains the functions in the list.'),
  ),
}).describe('A list of CloudFront functions.')

export type FunctionListSchema = typeof FunctionListSchema.infer

export const ListFunctionsResultSchema = type({
  'FunctionList?': type(FunctionListSchema).and(
    type('unknown').describe('A list of CloudFront functions.'),
  ),
})

export type ListFunctionsResultSchema = typeof ListFunctionsResultSchema.infer

export const InvalidationSummarySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe('The unique ID for an invalidation request.'),
  ),
  CreateTime: type(TimestampSchema).and(
    type('unknown').describe('The time that an invalidation request was created.'),
  ),
  Status: type(StringSchema).and(
    type('unknown').describe('The status of an invalidation request.'),
  ),
}).describe('A summary of an invalidation request.')

export type InvalidationSummarySchema = typeof InvalidationSummarySchema.infer

export const InvalidationSummaryListSchema = type(
  type(InvalidationSummarySchema).and('unknown'),
).array()

export type InvalidationSummaryListSchema = typeof InvalidationSummaryListSchema.infer

export const InvalidationListSchema = type({
  Marker: type(StringSchema).and(
    type('unknown').describe(
      'The value that you provided for the <code>Marker</code> request parameter.',
    ),
  ),
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your invalidation batches where they left off.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe(
      'The value that you provided for the <code>MaxItems</code> request parameter.',
    ),
  ),
  IsTruncated: type(BooleanSchema).and(
    type('unknown').describe(
      'A flag that indicates whether more invalidation batch requests remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more invalidation batches in the list.',
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of invalidation batches that were created by the current Amazon Web Services account. ',
    ),
  ),
  'Items?': type(InvalidationSummaryListSchema).and(
    type('unknown').describe(
      'A complex type that contains one <code>InvalidationSummary</code> element for each invalidation batch created by the current Amazon Web Services account.',
    ),
  ),
}).describe(
  'The <code>InvalidationList</code> complex type describes the list of invalidation objects. For more information about invalidation, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html">Invalidating Objects (Web Distributions Only)</a> in the <i>Amazon CloudFront Developer Guide</i>.',
)

export type InvalidationListSchema = typeof InvalidationListSchema.infer

export const ListInvalidationsResultSchema = type({
  'InvalidationList?': type(InvalidationListSchema).and(
    type('unknown').describe('Information about invalidation batches.'),
  ),
}).describe('The returned result of the corresponding request.')

export type ListInvalidationsResultSchema = typeof ListInvalidationsResultSchema.infer

export const KeyGroupSummarySchema = type({
  KeyGroup: type(KeyGroupSchema).and(type('unknown').describe('A key group.')),
}).describe('Contains information about a key group.')

export type KeyGroupSummarySchema = typeof KeyGroupSummarySchema.infer

export const KeyGroupSummaryListSchema = type(type(KeyGroupSummarySchema).and('unknown')).array()

export type KeyGroupSummaryListSchema = typeof KeyGroupSummaryListSchema.infer

export const KeyGroupListSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing key groups.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of key groups requested.'),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of key groups returned in the response.'),
  ),
  'Items?': type(KeyGroupSummaryListSchema).and(type('unknown').describe('A list of key groups.')),
}).describe('A list of key groups.')

export type KeyGroupListSchema = typeof KeyGroupListSchema.infer

export const ListKeyGroupsResultSchema = type({
  'KeyGroupList?': type(KeyGroupListSchema).and(type('unknown').describe('A list of key groups.')),
})

export type ListKeyGroupsResultSchema = typeof ListKeyGroupsResultSchema.infer

export const OriginAccessControlSummarySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe('The unique identifier of the origin access control.'),
  ),
  Description: type(StringSchema).and(
    type('unknown').describe('A description of the origin access control.'),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('A unique name that identifies the origin access control.'),
  ),
  SigningProtocol: type(OriginAccessControlSigningProtocolsSchema).and(
    type('unknown').describe(
      'The signing protocol of the origin access control. The signing protocol determines how CloudFront signs (authenticates) requests. The only valid value is <code>sigv4</code>.',
    ),
  ),
  SigningBehavior: type(OriginAccessControlSigningBehaviorsSchema).and(
    type('unknown').describe(
      "<p>A value that specifies which requests CloudFront signs (adds authentication information to). This field can have one of the following values:</p> <ul> <li> <p> <code>never</code> – CloudFront doesn't sign any origin requests.</p> </li> <li> <p> <code>always</code> – CloudFront signs all origin requests, overwriting the <code>Authorization</code> header from the viewer request if necessary.</p> </li> <li> <p> <code>no-override</code> – If the viewer request doesn't contain the <code>Authorization</code> header, CloudFront signs the origin request. If the viewer request contains the <code>Authorization</code> header, CloudFront doesn't sign the origin request, but instead passes along the <code>Authorization</code> header that it received in the viewer request.</p> </li> </ul>",
    ),
  ),
  OriginAccessControlOriginType: type(OriginAccessControlOriginTypesSchema).and(
    type('unknown').describe('The type of origin that this origin access control is for.'),
  ),
}).describe('A CloudFront origin access control.')

export type OriginAccessControlSummarySchema = typeof OriginAccessControlSummarySchema.infer

export const OriginAccessControlSummaryListSchema = type(
  type(OriginAccessControlSummarySchema).and('unknown'),
).array()

export type OriginAccessControlSummaryListSchema = typeof OriginAccessControlSummaryListSchema.infer

export const OriginAccessControlListSchema = type({
  Marker: type(StringSchema).and(
    type('unknown').describe(
      'The value of the <code>Marker</code> field that was provided in the request.',
    ),
  ),
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more items in the list than are in this response, this element is present. It contains the value to use in the <code>Marker</code> field of another request to continue listing origin access controls.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of origin access controls requested.'),
  ),
  IsTruncated: type(BooleanSchema).and(
    type('unknown').describe(
      'If there are more items in the list than are in this response, this value is <code>true</code>.',
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of origin access controls returned in the response.'),
  ),
  'Items?': type(OriginAccessControlSummaryListSchema).and(
    type('unknown').describe('Contains the origin access controls in the list.'),
  ),
}).describe('A list of CloudFront origin access controls.')

export type OriginAccessControlListSchema = typeof OriginAccessControlListSchema.infer

export const ListOriginAccessControlsResultSchema = type({
  'OriginAccessControlList?': type(OriginAccessControlListSchema).and(
    type('unknown').describe('A list of origin access controls.'),
  ),
})

export type ListOriginAccessControlsResultSchema = typeof ListOriginAccessControlsResultSchema.infer

export const OriginRequestPolicyTypeSchema = type("'managed' | 'custom'")

export type OriginRequestPolicyTypeSchema = typeof OriginRequestPolicyTypeSchema.infer

export const OriginRequestPolicySummarySchema = type({
  Type: type(OriginRequestPolicyTypeSchema).and(
    type('unknown').describe(
      'The type of origin request policy, either <code>managed</code> (created by Amazon Web Services) or <code>custom</code> (created in this Amazon Web Services account).',
    ),
  ),
  OriginRequestPolicy: type(OriginRequestPolicySchema).and(
    type('unknown').describe('The origin request policy.'),
  ),
}).describe('Contains an origin request policy.')

export type OriginRequestPolicySummarySchema = typeof OriginRequestPolicySummarySchema.infer

export const OriginRequestPolicySummaryListSchema = type(
  type(OriginRequestPolicySummarySchema).and('unknown'),
).array()

export type OriginRequestPolicySummaryListSchema = typeof OriginRequestPolicySummaryListSchema.infer

export const OriginRequestPolicyListSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing origin request policies where you left off.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of origin request policies requested.'),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The total number of origin request policies returned in the response.',
    ),
  ),
  'Items?': type(OriginRequestPolicySummaryListSchema).and(
    type('unknown').describe('Contains the origin request policies in the list.'),
  ),
}).describe('A list of origin request policies.')

export type OriginRequestPolicyListSchema = typeof OriginRequestPolicyListSchema.infer

export const ListOriginRequestPoliciesResultSchema = type({
  'OriginRequestPolicyList?': type(OriginRequestPolicyListSchema).and(
    type('unknown').describe('A list of origin request policies.'),
  ),
})

export type ListOriginRequestPoliciesResultSchema =
  typeof ListOriginRequestPoliciesResultSchema.infer

export const PublicKeySummarySchema = type({
  Id: type(StringSchema).and(type('unknown').describe('The identifier of the public key.')),
  Name: type(StringSchema).and(type('unknown').describe('A name to help identify the public key.')),
  CreatedTime: type(TimestampSchema).and(
    type('unknown').describe('The date and time when the public key was uploaded.'),
  ),
  EncodedKey: type(StringSchema).and(type('unknown').describe('The public key.')),
  'Comment?': type(StringSchema).and(
    type('unknown').describe(
      'A comment to describe the public key. The comment cannot be longer than 128 characters.',
    ),
  ),
}).describe('Contains information about a public key.')

export type PublicKeySummarySchema = typeof PublicKeySummarySchema.infer

export const PublicKeySummaryListSchema = type(type(PublicKeySummarySchema).and('unknown')).array()

export type PublicKeySummaryListSchema = typeof PublicKeySummaryListSchema.infer

export const PublicKeyListSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more elements to be listed, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your public keys where you left off.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of public keys you want in the response.'),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of public keys in the list.'),
  ),
  'Items?': type(PublicKeySummaryListSchema).and(
    type('unknown').describe('A list of public keys.'),
  ),
}).describe(
  'A list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
)

export type PublicKeyListSchema = typeof PublicKeyListSchema.infer

export const ListPublicKeysResultSchema = type({
  'PublicKeyList?': type(PublicKeyListSchema).and(
    type('unknown').describe(
      'Returns a list of all public keys that have been added to CloudFront for this account.',
    ),
  ),
})

export type ListPublicKeysResultSchema = typeof ListPublicKeysResultSchema.infer

export const RealtimeLogConfigListSchema = type(RealtimeLogConfigSchema).array()

export type RealtimeLogConfigListSchema = typeof RealtimeLogConfigListSchema.infer

export const RealtimeLogConfigsSchema = type({
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of real-time log configurations requested.'),
  ),
  'Items?': type(RealtimeLogConfigListSchema).and(
    type('unknown').describe('Contains the list of real-time log configurations.'),
  ),
  IsTruncated: type(BooleanSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more real-time log configurations than are contained in this list.',
    ),
  ),
  Marker: type(StringSchema).and(
    type('unknown').describe(
      'This parameter indicates where this list of real-time log configurations begins. This list includes real-time log configurations that occur after the marker.',
    ),
  ),
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing real-time log configurations where you left off. ',
    ),
  ),
}).describe('A list of real-time log configurations.')

export type RealtimeLogConfigsSchema = typeof RealtimeLogConfigsSchema.infer

export const ListRealtimeLogConfigsResultSchema = type({
  'RealtimeLogConfigs?': type(RealtimeLogConfigsSchema).and(
    type('unknown').describe('A list of real-time log configurations.'),
  ),
})

export type ListRealtimeLogConfigsResultSchema = typeof ListRealtimeLogConfigsResultSchema.infer

export const ResponseHeadersPolicyTypeSchema = type("'managed' | 'custom'")

export type ResponseHeadersPolicyTypeSchema = typeof ResponseHeadersPolicyTypeSchema.infer

export const ResponseHeadersPolicySummarySchema = type({
  Type: type(ResponseHeadersPolicyTypeSchema).and(
    type('unknown').describe(
      'The type of response headers policy, either <code>managed</code> (created by Amazon Web Services) or <code>custom</code> (created in this Amazon Web Services account).',
    ),
  ),
  ResponseHeadersPolicy: type(ResponseHeadersPolicySchema).and(
    type('unknown').describe('The response headers policy.'),
  ),
}).describe('Contains a response headers policy.')

export type ResponseHeadersPolicySummarySchema = typeof ResponseHeadersPolicySummarySchema.infer

export const ResponseHeadersPolicySummaryListSchema = type(
  type(ResponseHeadersPolicySummarySchema).and('unknown'),
).array()

export type ResponseHeadersPolicySummaryListSchema =
  typeof ResponseHeadersPolicySummaryListSchema.infer

export const ResponseHeadersPolicyListSchema = type({
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing response headers policies where you left off.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe('The maximum number of response headers policies requested.'),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe('The number of response headers policies returned.'),
  ),
  'Items?': type(ResponseHeadersPolicySummaryListSchema).and(
    type('unknown').describe('The response headers policies in the list.'),
  ),
}).describe('A list of response headers policies.')

export type ResponseHeadersPolicyListSchema = typeof ResponseHeadersPolicyListSchema.infer

export const ListResponseHeadersPoliciesResultSchema = type({
  'ResponseHeadersPolicyList?': type(ResponseHeadersPolicyListSchema).and(
    type('unknown').describe('A list of response headers policies.'),
  ),
})

export type ListResponseHeadersPoliciesResultSchema =
  typeof ListResponseHeadersPoliciesResultSchema.infer

export const StreamingDistributionSummarySchema = type({
  Id: type(StringSchema).and(
    type('unknown').describe(
      'The identifier for the distribution, for example, <code>EDFDVBD632BHDS5</code>.',
    ),
  ),
  ARN: type(StringSchema).and(
    type('unknown').describe(
      'The ARN (Amazon Resource Name) for the streaming distribution. For example: <code>arn:aws:cloudfront::123456789012:streaming-distribution/EDFDVBD632BHDS5</code>, where <code>123456789012</code> is your Amazon Web Services account ID.',
    ),
  ),
  Status: type(StringSchema).and(
    type('unknown').describe(
      "Indicates the current status of the distribution. When the status is <code>Deployed</code>, the distribution's information is fully propagated throughout the Amazon CloudFront system.",
    ),
  ),
  LastModifiedTime: type(TimestampSchema).and(
    type('unknown').describe('The date and time the distribution was last modified.'),
  ),
  DomainName: type(StringSchema).and(
    type('unknown').describe(
      'The domain name corresponding to the distribution, for example, <code>d111111abcdef8.cloudfront.net</code>.',
    ),
  ),
  S3Origin: type(S3OriginSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
    ),
  ),
  Aliases: type(AliasesSchema).and(
    type('unknown').describe(
      'A complex type that contains information about CNAMEs (alternate domain names), if any, for this streaming distribution.',
    ),
  ),
  TrustedSigners: type(TrustedSignersSchema).and(
    type('unknown').describe(
      '<p>A complex type that specifies the Amazon Web Services accounts, if any, that you want to allow to create signed URLs for private content. If you want to require signed URLs in requests for objects in the target origin that match the <code>PathPattern</code> for this cache behavior, specify <code>true</code> for <code>Enabled</code>, and specify the applicable values for <code>Quantity</code> and <code>Items</code>.If you don\'t want to require signed URLs in requests for objects that match <code>PathPattern</code>, specify <code>false</code> for <code>Enabled</code> and <code>0</code> for <code>Quantity</code>. Omit <code>Items</code>. To add, change, or remove one or more trusted signers, change <code>Enabled</code> to <code>true</code> (if it\'s currently <code>false</code>), change <code>Quantity</code> as applicable, and specify all of the trusted signers that you want to include in the updated distribution.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  Comment: type(StringSchema).and(
    type('unknown').describe(
      'The comment originally specified when this distribution was created.',
    ),
  ),
  PriceClass: type(PriceClassSchema).and(
    type('unknown').describe(
      'A complex type that contains information about price class for this streaming distribution.',
    ),
  ),
  Enabled: type(BooleanSchema).and(
    type('unknown').describe(
      'Whether the distribution is enabled to accept end user requests for content.',
    ),
  ),
}).describe('A summary of the information for a CloudFront streaming distribution.')

export type StreamingDistributionSummarySchema = typeof StreamingDistributionSummarySchema.infer

export const StreamingDistributionSummaryListSchema = type(
  type(StreamingDistributionSummarySchema).and('unknown'),
).array()

export type StreamingDistributionSummaryListSchema =
  typeof StreamingDistributionSummaryListSchema.infer

export const StreamingDistributionListSchema = type({
  Marker: type(StringSchema).and(
    type('unknown').describe(
      'The value you provided for the <code>Marker</code> request parameter.',
    ),
  ),
  'NextMarker?': type(StringSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value you can use for the <code>Marker</code> request parameter to continue listing your RTMP distributions where they left off.',
    ),
  ),
  MaxItems: type(IntegerSchema).and(
    type('unknown').describe(
      'The value you provided for the <code>MaxItems</code> request parameter.',
    ),
  ),
  IsTruncated: type(BooleanSchema).and(
    type('unknown').describe(
      'A flag that indicates whether more streaming distributions remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more distributions in the list. ',
    ),
  ),
  Quantity: type(IntegerSchema).and(
    type('unknown').describe(
      'The number of streaming distributions that were created by the current Amazon Web Services account. ',
    ),
  ),
  'Items?': type(StreamingDistributionSummaryListSchema).and(
    type('unknown').describe(
      'A complex type that contains one <code>StreamingDistributionSummary</code> element for each distribution that was created by the current Amazon Web Services account.',
    ),
  ),
}).describe('A streaming distribution list.')

export type StreamingDistributionListSchema = typeof StreamingDistributionListSchema.infer

export const ListStreamingDistributionsResultSchema = type({
  'StreamingDistributionList?': type(StreamingDistributionListSchema).and(
    type('unknown').describe('The <code>StreamingDistributionList</code> type.'),
  ),
}).describe('The returned result of the corresponding request.')

export type ListStreamingDistributionsResultSchema =
  typeof ListStreamingDistributionsResultSchema.infer

export const ListTagsForResourceResultSchema = type({
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'A complex type that contains zero or more <code>Tag</code> elements.',
    ),
  ),
}).describe('The returned result of the corresponding request.')

export type ListTagsForResourceResultSchema = typeof ListTagsForResourceResultSchema.infer

export const PublishFunctionResultSchema = type({
  'FunctionSummary?': type(FunctionSummarySchema).and(
    type('unknown').describe(
      'Contains configuration information and metadata about a CloudFront function.',
    ),
  ),
})

export type PublishFunctionResultSchema = typeof PublishFunctionResultSchema.infer

export const FunctionExecutionLogListSchema = type(StringSchema).array()

export type FunctionExecutionLogListSchema = typeof FunctionExecutionLogListSchema.infer

export const TestResultSchema = type({
  'FunctionSummary?': type(FunctionSummarySchema).and(
    type('unknown').describe(
      'Contains configuration information and metadata about the CloudFront function that was tested.',
    ),
  ),
  'ComputeUtilization?': type(StringSchema).and(
    type('unknown').describe(
      'The amount of time that the function took to run as a percentage of the maximum allowed time. For example, a compute utilization of 35 means that the function completed in 35% of the maximum allowed time.',
    ),
  ),
  'FunctionExecutionLogs?': type(FunctionExecutionLogListSchema).and(
    type('unknown').describe(
      'Contains the log lines that the function wrote (if any) when running the test.',
    ),
  ),
  'FunctionErrorMessage?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'If the result of testing the function was an error, this field contains the error message.',
    ),
  ),
  'FunctionOutput?': type(SensitiveStringTypeSchema).and(
    type('unknown').describe(
      'The event object returned by the function. For more information about the structure of the event object, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/functions-event-structure.html">Event object structure</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
}).describe('Contains the result of testing a CloudFront function with <code>TestFunction</code>.')

export type TestResultSchema = typeof TestResultSchema.infer

export const TestFunctionResultSchema = type({
  'TestResult?': type(TestResultSchema).and(
    type('unknown').describe(
      'An object that represents the result of running the function with the provided event object.',
    ),
  ),
})

export type TestFunctionResultSchema = typeof TestFunctionResultSchema.infer

export const TestFunctionFailedSchema = type('unknown')

export type TestFunctionFailedSchema = typeof TestFunctionFailedSchema.infer

export const TagKeyListSchema = type(type(TagKeySchema).and('unknown')).array()

export type TagKeyListSchema = typeof TagKeyListSchema.infer

export const UpdateCachePolicyResultSchema = type({
  'CachePolicy?': type(CachePolicySchema).and(type('unknown').describe('A cache policy.')),
})

export type UpdateCachePolicyResultSchema = typeof UpdateCachePolicyResultSchema.infer

export const UpdateCloudFrontOriginAccessIdentityResultSchema = type({
  'CloudFrontOriginAccessIdentity?': type(CloudFrontOriginAccessIdentitySchema).and(
    type('unknown').describe("The origin access identity's information."),
  ),
}).describe('The returned result of the corresponding request.')

export type UpdateCloudFrontOriginAccessIdentityResultSchema =
  typeof UpdateCloudFrontOriginAccessIdentityResultSchema.infer

export const UpdateContinuousDeploymentPolicyResultSchema = type({
  'ContinuousDeploymentPolicy?': type(ContinuousDeploymentPolicySchema).and(
    type('unknown').describe('A continuous deployment policy.'),
  ),
})

export type UpdateContinuousDeploymentPolicyResultSchema =
  typeof UpdateContinuousDeploymentPolicyResultSchema.infer

export const UpdateDistributionResultSchema = type({
  'Distribution?': type(DistributionSchema).and(
    type('unknown').describe("The distribution's information."),
  ),
}).describe('The returned result of the corresponding request.')

export type UpdateDistributionResultSchema = typeof UpdateDistributionResultSchema.infer

export const UpdateDistributionWithStagingConfigResultSchema = type({
  'Distribution?': DistributionSchema,
})

export type UpdateDistributionWithStagingConfigResultSchema =
  typeof UpdateDistributionWithStagingConfigResultSchema.infer

export const UpdateFieldLevelEncryptionConfigResultSchema = type({
  'FieldLevelEncryption?': type(FieldLevelEncryptionSchema).and(
    type('unknown').describe('Return the results of updating the configuration.'),
  ),
})

export type UpdateFieldLevelEncryptionConfigResultSchema =
  typeof UpdateFieldLevelEncryptionConfigResultSchema.infer

export const UpdateFieldLevelEncryptionProfileResultSchema = type({
  'FieldLevelEncryptionProfile?': type(FieldLevelEncryptionProfileSchema).and(
    type('unknown').describe('Return the results of updating the profile.'),
  ),
})

export type UpdateFieldLevelEncryptionProfileResultSchema =
  typeof UpdateFieldLevelEncryptionProfileResultSchema.infer

export const UpdateFunctionResultSchema = type({
  'FunctionSummary?': type(FunctionSummarySchema).and(
    type('unknown').describe(
      'Contains configuration information and metadata about a CloudFront function.',
    ),
  ),
})

export type UpdateFunctionResultSchema = typeof UpdateFunctionResultSchema.infer

export const UpdateKeyGroupResultSchema = type({
  'KeyGroup?': type(KeyGroupSchema).and(
    type('unknown').describe('The key group that was just updated.'),
  ),
})

export type UpdateKeyGroupResultSchema = typeof UpdateKeyGroupResultSchema.infer

export const UpdateOriginAccessControlResultSchema = type({
  'OriginAccessControl?': type(OriginAccessControlSchema).and(
    type('unknown').describe('The origin access control after it has been updated.'),
  ),
})

export type UpdateOriginAccessControlResultSchema =
  typeof UpdateOriginAccessControlResultSchema.infer

export const UpdateOriginRequestPolicyResultSchema = type({
  'OriginRequestPolicy?': type(OriginRequestPolicySchema).and(
    type('unknown').describe('An origin request policy.'),
  ),
})

export type UpdateOriginRequestPolicyResultSchema =
  typeof UpdateOriginRequestPolicyResultSchema.infer

export const UpdatePublicKeyResultSchema = type({
  'PublicKey?': type(PublicKeySchema).and(type('unknown').describe('The public key.')),
})

export type UpdatePublicKeyResultSchema = typeof UpdatePublicKeyResultSchema.infer

export const CannotChangeImmutablePublicKeyFieldsSchema = type('unknown')

export type CannotChangeImmutablePublicKeyFieldsSchema =
  typeof CannotChangeImmutablePublicKeyFieldsSchema.infer

export const UpdateRealtimeLogConfigResultSchema = type({
  'RealtimeLogConfig?': type(RealtimeLogConfigSchema).and(
    type('unknown').describe('A real-time log configuration.'),
  ),
})

export type UpdateRealtimeLogConfigResultSchema = typeof UpdateRealtimeLogConfigResultSchema.infer

export const UpdateResponseHeadersPolicyResultSchema = type({
  'ResponseHeadersPolicy?': type(ResponseHeadersPolicySchema).and(
    type('unknown').describe('A response headers policy.'),
  ),
})

export type UpdateResponseHeadersPolicyResultSchema =
  typeof UpdateResponseHeadersPolicyResultSchema.infer

export const UpdateStreamingDistributionResultSchema = type({
  'StreamingDistribution?': type(StreamingDistributionSchema).and(
    type('unknown').describe("The streaming distribution's information."),
  ),
}).describe('The returned result of the corresponding request.')

export type UpdateStreamingDistributionResultSchema =
  typeof UpdateStreamingDistributionResultSchema.infer

export const AssociateAliasRequestSchema = type({})

export type AssociateAliasRequestSchema = typeof AssociateAliasRequestSchema.infer

export const CopyDistributionRequestSchema = type({
  CallerReference: type(StringSchema).and(
    type('unknown').describe(
      'A value that uniquely identifies a request to create a resource. This helps to prevent CloudFront from creating a duplicate resource if you accidentally resubmit an identical request.',
    ),
  ),
  'Enabled?': type(BooleanSchema).and(
    type('unknown').describe(
      "<p>A Boolean flag to specify the state of the staging distribution when it's created. When you set this value to <code>True</code>, the staging distribution is enabled. When you set this value to <code>False</code>, the staging distribution is disabled.</p> <p>If you omit this field, the default value is <code>True</code>.</p>",
    ),
  ),
})

export type CopyDistributionRequestSchema = typeof CopyDistributionRequestSchema.infer

export const CreateCachePolicyRequestSchema = type({
  CachePolicyConfig: type(CachePolicyConfigSchema).and(
    type('unknown').describe('A cache policy configuration.'),
  ),
})

export type CreateCachePolicyRequestSchema = typeof CreateCachePolicyRequestSchema.infer

export const CreateCloudFrontOriginAccessIdentityRequestSchema = type({
  CloudFrontOriginAccessIdentityConfig: type(CloudFrontOriginAccessIdentityConfigSchema).and(
    type('unknown').describe('The current configuration information for the identity.'),
  ),
}).describe(
  'The request to create a new origin access identity (OAI). An origin access identity is a special CloudFront user that you can associate with Amazon S3 origins, so that you can secure all or just some of your Amazon S3 content. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html"> Restricting Access to Amazon S3 Content by Using an Origin Access Identity</a> in the <i>Amazon CloudFront Developer Guide</i>.',
)

export type CreateCloudFrontOriginAccessIdentityRequestSchema =
  typeof CreateCloudFrontOriginAccessIdentityRequestSchema.infer

export const CreateContinuousDeploymentPolicyRequestSchema = type({
  ContinuousDeploymentPolicyConfig: type(ContinuousDeploymentPolicyConfigSchema).and(
    type('unknown').describe('Contains the configuration for a continuous deployment policy.'),
  ),
})

export type CreateContinuousDeploymentPolicyRequestSchema =
  typeof CreateContinuousDeploymentPolicyRequestSchema.infer

export const CreateDistributionRequestSchema = type({
  DistributionConfig: type(DistributionConfigSchema).and(
    type('unknown').describe("The distribution's configuration information."),
  ),
}).describe('The request to create a new distribution.')

export type CreateDistributionRequestSchema = typeof CreateDistributionRequestSchema.infer

export const DistributionConfigWithTagsSchema = type({
  DistributionConfig: type(DistributionConfigSchema).and(
    type('unknown').describe('A distribution configuration.'),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'A complex type that contains zero or more <code>Tag</code> elements.',
    ),
  ),
}).describe(
  'A distribution Configuration and a list of tags to be associated with the distribution.',
)

export type DistributionConfigWithTagsSchema = typeof DistributionConfigWithTagsSchema.infer

export const CreateDistributionWithTagsRequestSchema = type({
  DistributionConfigWithTags: type(DistributionConfigWithTagsSchema).and(
    type('unknown').describe("The distribution's configuration information."),
  ),
}).describe('The request to create a new distribution with tags.')

export type CreateDistributionWithTagsRequestSchema =
  typeof CreateDistributionWithTagsRequestSchema.infer

export const CreateFieldLevelEncryptionConfigRequestSchema = type({
  FieldLevelEncryptionConfig: type(FieldLevelEncryptionConfigSchema).and(
    type('unknown').describe('The request to create a new field-level encryption configuration.'),
  ),
})

export type CreateFieldLevelEncryptionConfigRequestSchema =
  typeof CreateFieldLevelEncryptionConfigRequestSchema.infer

export const CreateFieldLevelEncryptionProfileRequestSchema = type({
  FieldLevelEncryptionProfileConfig: type(FieldLevelEncryptionProfileConfigSchema).and(
    type('unknown').describe('The request to create a field-level encryption profile.'),
  ),
})

export type CreateFieldLevelEncryptionProfileRequestSchema =
  typeof CreateFieldLevelEncryptionProfileRequestSchema.infer

export const CreateFunctionRequestSchema = type({
  Name: type(FunctionNameSchema).and(type('unknown').describe('A name to identify the function.')),
  FunctionConfig: type(FunctionConfigSchema).and(
    type('unknown').describe(
      "Configuration information about the function, including an optional comment and the function's runtime.",
    ),
  ),
  FunctionCode: type(FunctionBlobSchema).and(
    type('unknown').describe(
      'The function code. For more information about writing a CloudFront function, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/writing-function-code.html">Writing function code for CloudFront Functions</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
})

export type CreateFunctionRequestSchema = typeof CreateFunctionRequestSchema.infer

export const CreateInvalidationRequestSchema = type({
  InvalidationBatch: type(InvalidationBatchSchema).and(
    type('unknown').describe('The batch information for the invalidation.'),
  ),
}).describe('The request to create an invalidation.')

export type CreateInvalidationRequestSchema = typeof CreateInvalidationRequestSchema.infer

export const CreateKeyGroupRequestSchema = type({
  KeyGroupConfig: type(KeyGroupConfigSchema).and(
    type('unknown').describe('A key group configuration.'),
  ),
})

export type CreateKeyGroupRequestSchema = typeof CreateKeyGroupRequestSchema.infer

export const CreateMonitoringSubscriptionRequestSchema = type({
  MonitoringSubscription: type(MonitoringSubscriptionSchema).and(
    type('unknown').describe(
      'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
    ),
  ),
})

export type CreateMonitoringSubscriptionRequestSchema =
  typeof CreateMonitoringSubscriptionRequestSchema.infer

export const CreateOriginAccessControlRequestSchema = type({
  OriginAccessControlConfig: type(OriginAccessControlConfigSchema).and(
    type('unknown').describe('Contains the origin access control.'),
  ),
})

export type CreateOriginAccessControlRequestSchema =
  typeof CreateOriginAccessControlRequestSchema.infer

export const CreateOriginRequestPolicyRequestSchema = type({
  OriginRequestPolicyConfig: type(OriginRequestPolicyConfigSchema).and(
    type('unknown').describe('An origin request policy configuration.'),
  ),
})

export type CreateOriginRequestPolicyRequestSchema =
  typeof CreateOriginRequestPolicyRequestSchema.infer

export const CreatePublicKeyRequestSchema = type({
  PublicKeyConfig: type(PublicKeyConfigSchema).and(
    type('unknown').describe('A CloudFront public key configuration.'),
  ),
})

export type CreatePublicKeyRequestSchema = typeof CreatePublicKeyRequestSchema.infer

export const CreateRealtimeLogConfigRequestSchema = type({
  EndPoints: type(EndPointListSchema).and(
    type('unknown').describe(
      'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
    ),
  ),
  Fields: type(FieldListSchema).and(
    type('unknown').describe(
      '<p>A list of fields to include in each real-time log record.</p> <p>For more information about fields, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields">Real-time log configuration fields</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  Name: type(StringSchema).and(
    type('unknown').describe('A unique name to identify this real-time log configuration.'),
  ),
  SamplingRate: type(LongSchema).and(
    type('unknown').describe(
      'The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. You must provide an integer between 1 and 100, inclusive.',
    ),
  ),
})

export type CreateRealtimeLogConfigRequestSchema = typeof CreateRealtimeLogConfigRequestSchema.infer

export const CreateResponseHeadersPolicyRequestSchema = type({
  ResponseHeadersPolicyConfig: type(ResponseHeadersPolicyConfigSchema).and(
    type('unknown').describe(
      'Contains metadata about the response headers policy, and a set of configurations that specify the HTTP headers.',
    ),
  ),
})

export type CreateResponseHeadersPolicyRequestSchema =
  typeof CreateResponseHeadersPolicyRequestSchema.infer

export const CreateStreamingDistributionRequestSchema = type({
  StreamingDistributionConfig: type(StreamingDistributionConfigSchema).and(
    type('unknown').describe("The streaming distribution's configuration information."),
  ),
}).describe('The request to create a new streaming distribution.')

export type CreateStreamingDistributionRequestSchema =
  typeof CreateStreamingDistributionRequestSchema.infer

export const StreamingDistributionConfigWithTagsSchema = type({
  StreamingDistributionConfig: type(StreamingDistributionConfigSchema).and(
    type('unknown').describe('A streaming distribution Configuration.'),
  ),
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'A complex type that contains zero or more <code>Tag</code> elements.',
    ),
  ),
}).describe(
  'A streaming distribution Configuration and a list of tags to be associated with the streaming distribution.',
)

export type StreamingDistributionConfigWithTagsSchema =
  typeof StreamingDistributionConfigWithTagsSchema.infer

export const CreateStreamingDistributionWithTagsRequestSchema = type({
  StreamingDistributionConfigWithTags: type(StreamingDistributionConfigWithTagsSchema).and(
    type('unknown').describe("The streaming distribution's configuration information."),
  ),
}).describe('The request to create a new streaming distribution with tags.')

export type CreateStreamingDistributionWithTagsRequestSchema =
  typeof CreateStreamingDistributionWithTagsRequestSchema.infer

export const DeleteCachePolicyRequestSchema = type({})

export type DeleteCachePolicyRequestSchema = typeof DeleteCachePolicyRequestSchema.infer

export const DeleteCloudFrontOriginAccessIdentityRequestSchema = type({}).describe(
  'Deletes a origin access identity.',
)

export type DeleteCloudFrontOriginAccessIdentityRequestSchema =
  typeof DeleteCloudFrontOriginAccessIdentityRequestSchema.infer

export const DeleteContinuousDeploymentPolicyRequestSchema = type({})

export type DeleteContinuousDeploymentPolicyRequestSchema =
  typeof DeleteContinuousDeploymentPolicyRequestSchema.infer

export const DeleteDistributionRequestSchema = type({}).describe(
  '<p>This action deletes a web distribution. To delete a web distribution using the CloudFront API, perform the following steps.</p> <p> <b>To delete a web distribution using the CloudFront API:</b> </p> <ol> <li> <p>Disable the web distribution</p> </li> <li> <p>Submit a <code>GET Distribution Config</code> request to get the current configuration and the <code>Etag</code> header for the distribution.</p> </li> <li> <p>Update the XML document that was returned in the response to your <code>GET Distribution Config</code> request to change the value of <code>Enabled</code> to <code>false</code>.</p> </li> <li> <p>Submit a <code>PUT Distribution Config</code> request to update the configuration for your distribution. In the request body, include the XML document that you updated in Step 3. Set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Distribution Config</code> request in Step 2.</p> </li> <li> <p>Review the response to the <code>PUT Distribution Config</code> request to confirm that the distribution was successfully disabled.</p> </li> <li> <p>Submit a <code>GET Distribution</code> request to confirm that your changes have propagated. When propagation is complete, the value of <code>Status</code> is <code>Deployed</code>.</p> </li> <li> <p>Submit a <code>DELETE Distribution</code> request. Set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Distribution Config</code> request in Step 6.</p> </li> <li> <p>Review the response to your <code>DELETE Distribution</code> request to confirm that the distribution was successfully deleted.</p> </li> </ol> <p>For information about deleting a distribution using the CloudFront console, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowToDeleteDistribution.html">Deleting a Distribution</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
)

export type DeleteDistributionRequestSchema = typeof DeleteDistributionRequestSchema.infer

export const DeleteFieldLevelEncryptionConfigRequestSchema = type({})

export type DeleteFieldLevelEncryptionConfigRequestSchema =
  typeof DeleteFieldLevelEncryptionConfigRequestSchema.infer

export const DeleteFieldLevelEncryptionProfileRequestSchema = type({})

export type DeleteFieldLevelEncryptionProfileRequestSchema =
  typeof DeleteFieldLevelEncryptionProfileRequestSchema.infer

export const DeleteFunctionRequestSchema = type({})

export type DeleteFunctionRequestSchema = typeof DeleteFunctionRequestSchema.infer

export const DeleteKeyGroupRequestSchema = type({})

export type DeleteKeyGroupRequestSchema = typeof DeleteKeyGroupRequestSchema.infer

export const DeleteMonitoringSubscriptionRequestSchema = type({})

export type DeleteMonitoringSubscriptionRequestSchema =
  typeof DeleteMonitoringSubscriptionRequestSchema.infer

export const DeleteOriginAccessControlRequestSchema = type({})

export type DeleteOriginAccessControlRequestSchema =
  typeof DeleteOriginAccessControlRequestSchema.infer

export const DeleteOriginRequestPolicyRequestSchema = type({})

export type DeleteOriginRequestPolicyRequestSchema =
  typeof DeleteOriginRequestPolicyRequestSchema.infer

export const DeletePublicKeyRequestSchema = type({})

export type DeletePublicKeyRequestSchema = typeof DeletePublicKeyRequestSchema.infer

export const DeleteRealtimeLogConfigRequestSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the real-time log configuration to delete.'),
  ),
  'ARN?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the real-time log configuration to delete.',
    ),
  ),
})

export type DeleteRealtimeLogConfigRequestSchema = typeof DeleteRealtimeLogConfigRequestSchema.infer

export const DeleteResponseHeadersPolicyRequestSchema = type({})

export type DeleteResponseHeadersPolicyRequestSchema =
  typeof DeleteResponseHeadersPolicyRequestSchema.infer

export const DeleteStreamingDistributionRequestSchema = type({}).describe(
  'The request to delete a streaming distribution.',
)

export type DeleteStreamingDistributionRequestSchema =
  typeof DeleteStreamingDistributionRequestSchema.infer

export const DescribeFunctionRequestSchema = type({})

export type DescribeFunctionRequestSchema = typeof DescribeFunctionRequestSchema.infer

export const FunctionEventObjectSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 40960 || ctx.mustBe('at most 40960 characters'),
)

export type FunctionEventObjectSchema = typeof FunctionEventObjectSchema.infer

export const GetCachePolicyConfigRequestSchema = type({})

export type GetCachePolicyConfigRequestSchema = typeof GetCachePolicyConfigRequestSchema.infer

export const GetCachePolicyRequestSchema = type({})

export type GetCachePolicyRequestSchema = typeof GetCachePolicyRequestSchema.infer

export const GetCloudFrontOriginAccessIdentityConfigRequestSchema = type({}).describe(
  'The origin access identity\'s configuration information. For more information, see <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CloudFrontOriginAccessIdentityConfig.html">CloudFrontOriginAccessIdentityConfig</a>.',
)

export type GetCloudFrontOriginAccessIdentityConfigRequestSchema =
  typeof GetCloudFrontOriginAccessIdentityConfigRequestSchema.infer

export const GetCloudFrontOriginAccessIdentityRequestSchema = type({}).describe(
  "The request to get an origin access identity's information.",
)

export type GetCloudFrontOriginAccessIdentityRequestSchema =
  typeof GetCloudFrontOriginAccessIdentityRequestSchema.infer

export const GetContinuousDeploymentPolicyConfigRequestSchema = type({})

export type GetContinuousDeploymentPolicyConfigRequestSchema =
  typeof GetContinuousDeploymentPolicyConfigRequestSchema.infer

export const GetContinuousDeploymentPolicyRequestSchema = type({})

export type GetContinuousDeploymentPolicyRequestSchema =
  typeof GetContinuousDeploymentPolicyRequestSchema.infer

export const GetDistributionConfigRequestSchema = type({}).describe(
  'The request to get a distribution configuration.',
)

export type GetDistributionConfigRequestSchema = typeof GetDistributionConfigRequestSchema.infer

export const GetDistributionRequestSchema = type({}).describe(
  "The request to get a distribution's information.",
)

export type GetDistributionRequestSchema = typeof GetDistributionRequestSchema.infer

export const GetFieldLevelEncryptionConfigRequestSchema = type({})

export type GetFieldLevelEncryptionConfigRequestSchema =
  typeof GetFieldLevelEncryptionConfigRequestSchema.infer

export const GetFieldLevelEncryptionProfileConfigRequestSchema = type({})

export type GetFieldLevelEncryptionProfileConfigRequestSchema =
  typeof GetFieldLevelEncryptionProfileConfigRequestSchema.infer

export const GetFieldLevelEncryptionProfileRequestSchema = type({})

export type GetFieldLevelEncryptionProfileRequestSchema =
  typeof GetFieldLevelEncryptionProfileRequestSchema.infer

export const GetFieldLevelEncryptionRequestSchema = type({})

export type GetFieldLevelEncryptionRequestSchema = typeof GetFieldLevelEncryptionRequestSchema.infer

export const GetFunctionRequestSchema = type({})

export type GetFunctionRequestSchema = typeof GetFunctionRequestSchema.infer

export const GetInvalidationRequestSchema = type({}).describe(
  "The request to get an invalidation's information.",
)

export type GetInvalidationRequestSchema = typeof GetInvalidationRequestSchema.infer

export const GetKeyGroupConfigRequestSchema = type({})

export type GetKeyGroupConfigRequestSchema = typeof GetKeyGroupConfigRequestSchema.infer

export const GetKeyGroupRequestSchema = type({})

export type GetKeyGroupRequestSchema = typeof GetKeyGroupRequestSchema.infer

export const GetMonitoringSubscriptionRequestSchema = type({})

export type GetMonitoringSubscriptionRequestSchema =
  typeof GetMonitoringSubscriptionRequestSchema.infer

export const GetOriginAccessControlConfigRequestSchema = type({})

export type GetOriginAccessControlConfigRequestSchema =
  typeof GetOriginAccessControlConfigRequestSchema.infer

export const GetOriginAccessControlRequestSchema = type({})

export type GetOriginAccessControlRequestSchema = typeof GetOriginAccessControlRequestSchema.infer

export const GetOriginRequestPolicyConfigRequestSchema = type({})

export type GetOriginRequestPolicyConfigRequestSchema =
  typeof GetOriginRequestPolicyConfigRequestSchema.infer

export const GetOriginRequestPolicyRequestSchema = type({})

export type GetOriginRequestPolicyRequestSchema = typeof GetOriginRequestPolicyRequestSchema.infer

export const GetPublicKeyConfigRequestSchema = type({})

export type GetPublicKeyConfigRequestSchema = typeof GetPublicKeyConfigRequestSchema.infer

export const GetPublicKeyRequestSchema = type({})

export type GetPublicKeyRequestSchema = typeof GetPublicKeyRequestSchema.infer

export const GetRealtimeLogConfigRequestSchema = type({
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name of the real-time log configuration to get.'),
  ),
  'ARN?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the real-time log configuration to get.',
    ),
  ),
})

export type GetRealtimeLogConfigRequestSchema = typeof GetRealtimeLogConfigRequestSchema.infer

export const GetResponseHeadersPolicyConfigRequestSchema = type({})

export type GetResponseHeadersPolicyConfigRequestSchema =
  typeof GetResponseHeadersPolicyConfigRequestSchema.infer

export const GetResponseHeadersPolicyRequestSchema = type({})

export type GetResponseHeadersPolicyRequestSchema =
  typeof GetResponseHeadersPolicyRequestSchema.infer

export const GetStreamingDistributionConfigRequestSchema = type({}).describe(
  'To request to get a streaming distribution configuration.',
)

export type GetStreamingDistributionConfigRequestSchema =
  typeof GetStreamingDistributionConfigRequestSchema.infer

export const GetStreamingDistributionRequestSchema = type({}).describe(
  "The request to get a streaming distribution's information.",
)

export type GetStreamingDistributionRequestSchema =
  typeof GetStreamingDistributionRequestSchema.infer

export const ListCachePoliciesRequestSchema = type({})

export type ListCachePoliciesRequestSchema = typeof ListCachePoliciesRequestSchema.infer

export const ListCloudFrontOriginAccessIdentitiesRequestSchema = type({}).describe(
  'The request to list origin access identities.',
)

export type ListCloudFrontOriginAccessIdentitiesRequestSchema =
  typeof ListCloudFrontOriginAccessIdentitiesRequestSchema.infer

export const DistributionIdStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'),
)

export type DistributionIdStringSchema = typeof DistributionIdStringSchema.infer

export const AliasStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'),
)

export type AliasStringSchema = typeof AliasStringSchema.infer

export const ListConflictingAliasesMaxItemsIntegerSchema = type('number.integer <= 100')

export type ListConflictingAliasesMaxItemsIntegerSchema =
  typeof ListConflictingAliasesMaxItemsIntegerSchema.infer

export const ListConflictingAliasesRequestSchema = type({})

export type ListConflictingAliasesRequestSchema = typeof ListConflictingAliasesRequestSchema.infer

export const ListContinuousDeploymentPoliciesRequestSchema = type({})

export type ListContinuousDeploymentPoliciesRequestSchema =
  typeof ListContinuousDeploymentPoliciesRequestSchema.infer

export const ListDistributionsByCachePolicyIdRequestSchema = type({})

export type ListDistributionsByCachePolicyIdRequestSchema =
  typeof ListDistributionsByCachePolicyIdRequestSchema.infer

export const ListDistributionsByKeyGroupRequestSchema = type({})

export type ListDistributionsByKeyGroupRequestSchema =
  typeof ListDistributionsByKeyGroupRequestSchema.infer

export const ListDistributionsByOriginRequestPolicyIdRequestSchema = type({})

export type ListDistributionsByOriginRequestPolicyIdRequestSchema =
  typeof ListDistributionsByOriginRequestPolicyIdRequestSchema.infer

export const ListDistributionsByRealtimeLogConfigRequestSchema = type({
  'Marker?': type(StringSchema).and(
    type('unknown').describe(
      "Use this field when paginating results to indicate where to begin in your list of distributions. The response includes distributions in the list that occur after the marker. To get the next page of the list, set this field's value to the value of <code>NextMarker</code> from the current page's response.",
    ),
  ),
  'MaxItems?': type(StringSchema).and(
    type('unknown').describe('The maximum number of distributions that you want in the response.'),
  ),
  'RealtimeLogConfigName?': type(StringSchema).and(
    type('unknown').describe(
      'The name of the real-time log configuration whose associated distributions you want to list.',
    ),
  ),
  'RealtimeLogConfigArn?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the real-time log configuration whose associated distributions you want to list.',
    ),
  ),
})

export type ListDistributionsByRealtimeLogConfigRequestSchema =
  typeof ListDistributionsByRealtimeLogConfigRequestSchema.infer

export const ListDistributionsByResponseHeadersPolicyIdRequestSchema = type({})

export type ListDistributionsByResponseHeadersPolicyIdRequestSchema =
  typeof ListDistributionsByResponseHeadersPolicyIdRequestSchema.infer

export const ListDistributionsByWebACLIdRequestSchema = type({}).describe(
  'The request to list distributions that are associated with a specified WAF web ACL.',
)

export type ListDistributionsByWebACLIdRequestSchema =
  typeof ListDistributionsByWebACLIdRequestSchema.infer

export const ListDistributionsRequestSchema = type({}).describe(
  'The request to list your distributions.',
)

export type ListDistributionsRequestSchema = typeof ListDistributionsRequestSchema.infer

export const ListFieldLevelEncryptionConfigsRequestSchema = type({})

export type ListFieldLevelEncryptionConfigsRequestSchema =
  typeof ListFieldLevelEncryptionConfigsRequestSchema.infer

export const ListFieldLevelEncryptionProfilesRequestSchema = type({})

export type ListFieldLevelEncryptionProfilesRequestSchema =
  typeof ListFieldLevelEncryptionProfilesRequestSchema.infer

export const ListFunctionsRequestSchema = type({})

export type ListFunctionsRequestSchema = typeof ListFunctionsRequestSchema.infer

export const ListInvalidationsRequestSchema = type({}).describe(
  'The request to list invalidations.',
)

export type ListInvalidationsRequestSchema = typeof ListInvalidationsRequestSchema.infer

export const ListKeyGroupsRequestSchema = type({})

export type ListKeyGroupsRequestSchema = typeof ListKeyGroupsRequestSchema.infer

export const ListOriginAccessControlsRequestSchema = type({})

export type ListOriginAccessControlsRequestSchema =
  typeof ListOriginAccessControlsRequestSchema.infer

export const ListOriginRequestPoliciesRequestSchema = type({})

export type ListOriginRequestPoliciesRequestSchema =
  typeof ListOriginRequestPoliciesRequestSchema.infer

export const ListPublicKeysRequestSchema = type({})

export type ListPublicKeysRequestSchema = typeof ListPublicKeysRequestSchema.infer

export const ListRealtimeLogConfigsRequestSchema = type({})

export type ListRealtimeLogConfigsRequestSchema = typeof ListRealtimeLogConfigsRequestSchema.infer

export const ListResponseHeadersPoliciesRequestSchema = type({})

export type ListResponseHeadersPoliciesRequestSchema =
  typeof ListResponseHeadersPoliciesRequestSchema.infer

export const ListStreamingDistributionsRequestSchema = type({}).describe(
  'The request to list your streaming distributions.',
)

export type ListStreamingDistributionsRequestSchema =
  typeof ListStreamingDistributionsRequestSchema.infer

export const ResourceARNSchema = type('string').and(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/)

export type ResourceARNSchema = typeof ResourceARNSchema.infer

export const ListTagsForResourceRequestSchema = type({}).describe(
  'The request to list tags for a CloudFront resource.',
)

export type ListTagsForResourceRequestSchema = typeof ListTagsForResourceRequestSchema.infer

export const PublishFunctionRequestSchema = type({})

export type PublishFunctionRequestSchema = typeof PublishFunctionRequestSchema.infer

export const TagKeysSchema = type({
  'Items?': type(TagKeyListSchema).and(
    type('unknown').describe('A complex type that contains <code>Tag</code> key elements.'),
  ),
}).describe('A complex type that contains zero or more <code>Tag</code> elements.')

export type TagKeysSchema = typeof TagKeysSchema.infer

export const TagResourceRequestSchema = type({
  Tags: type(TagsSchema).and(
    type('unknown').describe(
      'A complex type that contains zero or more <code>Tag</code> elements.',
    ),
  ),
}).describe('The request to add tags to a CloudFront resource.')

export type TagResourceRequestSchema = typeof TagResourceRequestSchema.infer

export const TestFunctionRequestSchema = type({
  'Stage?': type(FunctionStageSchema).and(
    type('unknown').describe(
      'The stage of the function that you are testing, either <code>DEVELOPMENT</code> or <code>LIVE</code>.',
    ),
  ),
  EventObject: type(FunctionEventObjectSchema).and(
    type('unknown').describe(
      'The event object to test the function with. For more information about the structure of the event object, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/managing-functions.html#test-function">Testing functions</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
})

export type TestFunctionRequestSchema = typeof TestFunctionRequestSchema.infer

export const UntagResourceRequestSchema = type({
  TagKeys: type(TagKeysSchema).and(
    type('unknown').describe(
      'A complex type that contains zero or more <code>Tag</code> key elements.',
    ),
  ),
}).describe('The request to remove tags from a CloudFront resource.')

export type UntagResourceRequestSchema = typeof UntagResourceRequestSchema.infer

export const UpdateCachePolicyRequestSchema = type({
  CachePolicyConfig: type(CachePolicyConfigSchema).and(
    type('unknown').describe('A cache policy configuration.'),
  ),
})

export type UpdateCachePolicyRequestSchema = typeof UpdateCachePolicyRequestSchema.infer

export const UpdateCloudFrontOriginAccessIdentityRequestSchema = type({
  CloudFrontOriginAccessIdentityConfig: type(CloudFrontOriginAccessIdentityConfigSchema).and(
    type('unknown').describe("The identity's configuration information."),
  ),
}).describe('The request to update an origin access identity.')

export type UpdateCloudFrontOriginAccessIdentityRequestSchema =
  typeof UpdateCloudFrontOriginAccessIdentityRequestSchema.infer

export const UpdateContinuousDeploymentPolicyRequestSchema = type({
  ContinuousDeploymentPolicyConfig: type(ContinuousDeploymentPolicyConfigSchema).and(
    type('unknown').describe('The continuous deployment policy configuration.'),
  ),
})

export type UpdateContinuousDeploymentPolicyRequestSchema =
  typeof UpdateContinuousDeploymentPolicyRequestSchema.infer

export const UpdateDistributionRequestSchema = type({
  DistributionConfig: type(DistributionConfigSchema).and(
    type('unknown').describe("The distribution's configuration information."),
  ),
}).describe('The request to update a distribution.')

export type UpdateDistributionRequestSchema = typeof UpdateDistributionRequestSchema.infer

export const UpdateDistributionWithStagingConfigRequestSchema = type({})

export type UpdateDistributionWithStagingConfigRequestSchema =
  typeof UpdateDistributionWithStagingConfigRequestSchema.infer

export const UpdateFieldLevelEncryptionConfigRequestSchema = type({
  FieldLevelEncryptionConfig: type(FieldLevelEncryptionConfigSchema).and(
    type('unknown').describe('Request to update a field-level encryption configuration.'),
  ),
})

export type UpdateFieldLevelEncryptionConfigRequestSchema =
  typeof UpdateFieldLevelEncryptionConfigRequestSchema.infer

export const UpdateFieldLevelEncryptionProfileRequestSchema = type({
  FieldLevelEncryptionProfileConfig: type(FieldLevelEncryptionProfileConfigSchema).and(
    type('unknown').describe('Request to update a field-level encryption profile.'),
  ),
})

export type UpdateFieldLevelEncryptionProfileRequestSchema =
  typeof UpdateFieldLevelEncryptionProfileRequestSchema.infer

export const UpdateFunctionRequestSchema = type({
  FunctionConfig: type(FunctionConfigSchema).and(
    type('unknown').describe('Configuration information about the function.'),
  ),
  FunctionCode: type(FunctionBlobSchema).and(
    type('unknown').describe(
      'The function code. For more information about writing a CloudFront function, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/writing-function-code.html">Writing function code for CloudFront Functions</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
})

export type UpdateFunctionRequestSchema = typeof UpdateFunctionRequestSchema.infer

export const UpdateKeyGroupRequestSchema = type({
  KeyGroupConfig: type(KeyGroupConfigSchema).and(
    type('unknown').describe('The key group configuration.'),
  ),
})

export type UpdateKeyGroupRequestSchema = typeof UpdateKeyGroupRequestSchema.infer

export const UpdateOriginAccessControlRequestSchema = type({
  OriginAccessControlConfig: type(OriginAccessControlConfigSchema).and(
    type('unknown').describe('An origin access control.'),
  ),
})

export type UpdateOriginAccessControlRequestSchema =
  typeof UpdateOriginAccessControlRequestSchema.infer

export const UpdateOriginRequestPolicyRequestSchema = type({
  OriginRequestPolicyConfig: type(OriginRequestPolicyConfigSchema).and(
    type('unknown').describe('An origin request policy configuration.'),
  ),
})

export type UpdateOriginRequestPolicyRequestSchema =
  typeof UpdateOriginRequestPolicyRequestSchema.infer

export const UpdatePublicKeyRequestSchema = type({
  PublicKeyConfig: type(PublicKeyConfigSchema).and(
    type('unknown').describe('A public key configuration.'),
  ),
})

export type UpdatePublicKeyRequestSchema = typeof UpdatePublicKeyRequestSchema.infer

export const UpdateRealtimeLogConfigRequestSchema = type({
  'EndPoints?': type(EndPointListSchema).and(
    type('unknown').describe(
      'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
    ),
  ),
  'Fields?': type(FieldListSchema).and(
    type('unknown').describe(
      '<p>A list of fields to include in each real-time log record.</p> <p>For more information about fields, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields">Real-time log configuration fields</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  'Name?': type(StringSchema).and(
    type('unknown').describe('The name for this real-time log configuration.'),
  ),
  'ARN?': type(StringSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) for this real-time log configuration.',
    ),
  ),
  'SamplingRate?': type(LongSchema).and(
    type('unknown').describe(
      'The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. You must provide an integer between 1 and 100, inclusive.',
    ),
  ),
})

export type UpdateRealtimeLogConfigRequestSchema = typeof UpdateRealtimeLogConfigRequestSchema.infer

export const UpdateResponseHeadersPolicyRequestSchema = type({
  ResponseHeadersPolicyConfig: type(ResponseHeadersPolicyConfigSchema).and(
    type('unknown').describe('A response headers policy configuration.'),
  ),
})

export type UpdateResponseHeadersPolicyRequestSchema =
  typeof UpdateResponseHeadersPolicyRequestSchema.infer

export const UpdateStreamingDistributionRequestSchema = type({
  StreamingDistributionConfig: type(StreamingDistributionConfigSchema).and(
    type('unknown').describe("The streaming distribution's configuration information."),
  ),
}).describe('The request to update a streaming distribution.')

export type UpdateStreamingDistributionRequestSchema =
  typeof UpdateStreamingDistributionRequestSchema.infer
