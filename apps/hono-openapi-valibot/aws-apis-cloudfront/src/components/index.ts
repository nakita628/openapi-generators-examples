import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const InvalidArgumentSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidArgument' }))

export type InvalidArgument = v.InferOutput<typeof InvalidArgumentSchema>

export const NoSuchDistributionSchema = v.pipe(v.any(), v.metadata({ ref: 'NoSuchDistribution' }))

export type NoSuchDistribution = v.InferOutput<typeof NoSuchDistributionSchema>

export const TooManyDistributionCNAMEsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyDistributionCNAMEs' }),
)

export type TooManyDistributionCNAMEs = v.InferOutput<typeof TooManyDistributionCNAMEsSchema>

export const IllegalUpdateSchema = v.pipe(v.any(), v.metadata({ ref: 'IllegalUpdate' }))

export type IllegalUpdate = v.InferOutput<typeof IllegalUpdateSchema>

export const AccessDeniedSchema = v.pipe(v.any(), v.metadata({ ref: 'AccessDenied' }))

export type AccessDenied = v.InferOutput<typeof AccessDeniedSchema>

export const StringSchema = v.pipe(v.string(), v.metadata({ ref: 'string' }))

export type String = v.InferOutput<typeof StringSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const IntegerSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'integer' }))

export type Integer = v.InferOutput<typeof IntegerSchema>

export const BooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'boolean' }))

export type Boolean = v.InferOutput<typeof BooleanSchema>

export const KeyPairIdListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'KeyPairIdList' }),
)

export type KeyPairIdList = v.InferOutput<typeof KeyPairIdListSchema>

export const KeyPairIdsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of key pair identifiers in the list.')),
      ]),
      Items: v.optional(
        v.intersect([
          KeyPairIdListSchema,
          v.pipe(v.any(), v.description('A list of CloudFront key pair identifiers.')),
        ]),
      ),
    }),
    v.description('A list of CloudFront key pair identifiers.'),
  ),
  v.metadata({ ref: 'KeyPairIds' }),
)

export type KeyPairIds = v.InferOutput<typeof KeyPairIdsSchema>

export const SignerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AwsAccountNumber: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An Amazon Web Services account number that contains active CloudFront key pairs that CloudFront can use to verify the signatures of signed URLs and signed cookies. If the Amazon Web Services account that owns the key pairs is the same account that owns the CloudFront distribution, the value of this field is <code>self</code>.',
            ),
          ),
        ]),
        KeyPairIds: v.intersect([
          KeyPairIdsSchema,
          v.pipe(v.any(), v.description('A list of CloudFront key pair identifiers.')),
        ]),
      }),
    ),
    v.description(
      'A list of Amazon Web Services accounts and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
    ),
  ),
  v.metadata({ ref: 'Signer' }),
)

export type Signer = v.InferOutput<typeof SignerSchema>

export const SignerListSchema = v.pipe(
  v.array(v.intersect([SignerSchema, v.any()])),
  v.metadata({ ref: 'SignerList' }),
)

export type SignerList = v.InferOutput<typeof SignerListSchema>

export const ActiveTrustedSignersSchema = v.pipe(
  v.pipe(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'This field is <code>true</code> if any of the Amazon Web Services accounts in the list are configured as trusted signers. If not, this field is <code>false</code>.',
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of Amazon Web Services accounts in the list.')),
      ]),
      Items: v.optional(
        v.intersect([
          SignerListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of Amazon Web Services accounts and the identifiers of active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A list of Amazon Web Services accounts and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
    ),
  ),
  v.metadata({ ref: 'ActiveTrustedSigners' }),
)

export type ActiveTrustedSigners = v.InferOutput<typeof ActiveTrustedSignersSchema>

export const KGKeyPairIdsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        KeyGroupId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description('The identifier of the key group that contains the public keys.'),
          ),
        ]),
        KeyPairIds: KeyPairIdsSchema,
      }),
    ),
    v.description(
      'A list of identifiers for the public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
    ),
  ),
  v.metadata({ ref: 'KGKeyPairIds' }),
)

export type KGKeyPairIds = v.InferOutput<typeof KGKeyPairIdsSchema>

export const KGKeyPairIdsListSchema = v.pipe(
  v.array(v.intersect([KGKeyPairIdsSchema, v.any()])),
  v.metadata({ ref: 'KGKeyPairIdsList' }),
)

export type KGKeyPairIdsList = v.InferOutput<typeof KGKeyPairIdsListSchema>

export const ActiveTrustedKeyGroupsSchema = v.pipe(
  v.pipe(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'This field is <code>true</code> if any of the key groups have public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies. If not, this field is <code>false</code>.',
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of key groups in the list.')),
      ]),
      Items: v.optional(
        v.intersect([
          KGKeyPairIdsListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of key groups, including the identifiers of the public keys in each key group that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A list of key groups, and the public keys in each key group, that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
    ),
  ),
  v.metadata({ ref: 'ActiveTrustedKeyGroups' }),
)

export type ActiveTrustedKeyGroups = v.InferOutput<typeof ActiveTrustedKeyGroupsSchema>

export const AliasListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'AliasList' }),
)

export type AliasList = v.InferOutput<typeof AliasListSchema>

export const AliasesSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of CNAME aliases, if any, that you want to associate with this distribution.',
          ),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          AliasListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains the CNAME aliases, if any, that you want to associate with this distribution.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
    ),
  ),
  v.metadata({ ref: 'Aliases' }),
)

export type Aliases = v.InferOutput<typeof AliasesSchema>

export const SensitiveStringTypeSchema = v.pipe(
  v.string(),
  v.metadata({ ref: 'sensitiveStringType' }),
)

export type SensitiveStringType = v.InferOutput<typeof SensitiveStringTypeSchema>

export const OriginCustomHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      HeaderName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of a header that you want CloudFront to send to your origin. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/forward-custom-headers.html">Adding Custom Headers to Origin Requests</a> in the <i> Amazon CloudFront Developer Guide</i>.',
          ),
        ),
      ]),
      HeaderValue: v.intersect([
        SensitiveStringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value for the header that you specified in the <code>HeaderName</code> field.',
          ),
        ),
      ]),
    }),
    v.description(
      'A complex type that contains <code>HeaderName</code> and <code>HeaderValue</code> elements, if any, for this distribution.',
    ),
  ),
  v.metadata({ ref: 'OriginCustomHeader' }),
)

export type OriginCustomHeader = v.InferOutput<typeof OriginCustomHeaderSchema>

export const OriginCustomHeadersListSchema = v.pipe(
  v.array(v.intersect([OriginCustomHeaderSchema, v.any()])),
  v.metadata({ ref: 'OriginCustomHeadersList' }),
)

export type OriginCustomHeadersList = v.InferOutput<typeof OriginCustomHeadersListSchema>

export const CustomHeadersSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of custom headers, if any, for this distribution.'),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          OriginCustomHeadersListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>Optional</b>: A list that contains one <code>OriginCustomHeader</code> element for each custom header that you want CloudFront to forward to the origin. If Quantity is <code>0</code>, omit <code>Items</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A complex type that contains the list of Custom Headers for each origin.'),
  ),
  v.metadata({ ref: 'CustomHeaders' }),
)

export type CustomHeaders = v.InferOutput<typeof CustomHeadersSchema>

export const S3OriginConfigSchema = v.pipe(
  v.pipe(
    v.object({
      OriginAccessIdentity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The CloudFront origin access identity to associate with the origin. Use an origin access identity to configure the origin so that viewers can <i>only</i> access objects in an Amazon S3 bucket through CloudFront. The format of the value is:</p> <p>origin-access-identity/cloudfront/<i>ID-of-origin-access-identity</i> </p> <p>where <code> <i>ID-of-origin-access-identity</i> </code> is the value that CloudFront returned in the <code>ID</code> element when you created the origin access identity.</p> <p>If you want viewers to be able to access objects using either the CloudFront URL or the Amazon S3 URL, specify an empty <code>OriginAccessIdentity</code> element.</p> <p>To delete the origin access identity from an existing distribution, update the distribution configuration and include an empty <code>OriginAccessIdentity</code> element.</p> <p>To replace the origin access identity, update the distribution configuration and specify the new origin access identity.</p> <p>For more information about the origin access identity, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      'A complex type that contains information about the Amazon S3 origin. If the origin is a custom origin or an S3 bucket that is configured as a website endpoint, use the <code>CustomOriginConfig</code> element instead.',
    ),
  ),
  v.metadata({ ref: 'S3OriginConfig' }),
)

export type S3OriginConfig = v.InferOutput<typeof S3OriginConfigSchema>

export const OriginProtocolPolicySchema = v.pipe(
  v.picklist(['http-only', 'match-viewer', 'https-only']),
  v.metadata({ ref: 'OriginProtocolPolicy' }),
)

export type OriginProtocolPolicy = v.InferOutput<typeof OriginProtocolPolicySchema>

export const SslProtocolSchema = v.pipe(
  v.picklist(['SSLv3', 'TLSv1', 'TLSv1.1', 'TLSv1.2']),
  v.metadata({ ref: 'SslProtocol' }),
)

export type SslProtocol = v.InferOutput<typeof SslProtocolSchema>

export const SslProtocolsListSchema = v.pipe(
  v.array(v.intersect([SslProtocolSchema, v.any()])),
  v.metadata({ ref: 'SslProtocolsList' }),
)

export type SslProtocolsList = v.InferOutput<typeof SslProtocolsListSchema>

export const OriginSslProtocolsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of SSL/TLS protocols that you want to allow CloudFront to use when establishing an HTTPS connection with this origin.',
          ),
        ),
      ]),
      Items: v.intersect([
        SslProtocolsListSchema,
        v.pipe(
          v.any(),
          v.description('A list that contains allowed SSL/TLS protocols for this distribution.'),
        ),
      ]),
    }),
    v.description(
      'A complex type that contains information about the SSL/TLS protocols that CloudFront can use when establishing an HTTPS connection with your origin.',
    ),
  ),
  v.metadata({ ref: 'OriginSslProtocols' }),
)

export type OriginSslProtocols = v.InferOutput<typeof OriginSslProtocolsSchema>

export const CustomOriginConfigSchema = v.pipe(
  v.pipe(
    v.object({
      HTTPPort: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP port that CloudFront uses to connect to the origin. Specify the HTTP port that the origin listens on.',
          ),
        ),
      ]),
      HTTPSPort: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTPS port that CloudFront uses to connect to the origin. Specify the HTTPS port that the origin listens on.',
          ),
        ),
      ]),
      OriginProtocolPolicy: v.intersect([
        OriginProtocolPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies the protocol (HTTP or HTTPS) that CloudFront uses to connect to the origin. Valid values are:</p> <ul> <li> <p> <code>http-only</code> – CloudFront always uses HTTP to connect to the origin.</p> </li> <li> <p> <code>match-viewer</code> – CloudFront connects to the origin using the same protocol that the viewer used to connect to CloudFront.</p> </li> <li> <p> <code>https-only</code> – CloudFront always uses HTTPS to connect to the origin.</p> </li> </ul>',
          ),
        ),
      ]),
      OriginSslProtocols: v.optional(
        v.intersect([
          OriginSslProtocolsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies the minimum SSL/TLS protocol that CloudFront uses when connecting to your origin over HTTPS. Valid values include <code>SSLv3</code>, <code>TLSv1</code>, <code>TLSv1.1</code>, and <code>TLSv1.2</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginSSLProtocols">Minimum Origin SSL Protocol</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      OriginReadTimeout: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies how long, in seconds, CloudFront waits for a response from the origin. This is also known as the <i>origin response timeout</i>. The minimum timeout is 1 second, the maximum is 60 seconds, and the default (if you don\'t specify otherwise) is 30 seconds.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginResponseTimeout">Origin Response Timeout</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      OriginKeepaliveTimeout: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Specifies how long, in seconds, CloudFront persists its connection to the origin. The minimum timeout is 1 second, the maximum is 60 seconds, and the default (if you don\'t specify otherwise) is 5 seconds.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginKeepaliveTimeout">Origin Keep-alive Timeout</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A custom origin. A custom origin is any origin that is <i>not</i> an Amazon S3 bucket, with one exception. An Amazon S3 bucket that is <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/WebsiteHosting.html">configured with static website hosting</a> <i>is</i> a custom origin.',
    ),
  ),
  v.metadata({ ref: 'CustomOriginConfig' }),
)

export type CustomOriginConfig = v.InferOutput<typeof CustomOriginConfigSchema>

export const OriginShieldRegionSchema = v.pipe(
  v.pipe(v.string(), v.regex(/[a-z]{2}-[a-z]+-\d/), v.minCodePoints(1), v.maxCodePoints(32)),
  v.metadata({ ref: 'OriginShieldRegion' }),
)

export type OriginShieldRegion = v.InferOutput<typeof OriginShieldRegionSchema>

export const OriginShieldSchema = v.pipe(
  v.pipe(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A flag that specifies whether Origin Shield is enabled.</p> <p>When it's enabled, CloudFront routes all requests through Origin Shield, which can help protect your origin. When it's disabled, CloudFront might send requests directly to your origin from multiple edge locations or regional edge caches.</p>",
          ),
        ),
      ]),
      OriginShieldRegion: v.optional(
        v.intersect([
          OriginShieldRegionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Amazon Web Services Region for Origin Shield.</p> <p>Specify the Amazon Web Services Region that has the lowest latency to your origin. To specify a region, use the region code, not the region name. For example, specify the US East (Ohio) region as <code>us-east-2</code>.</p> <p>When you enable CloudFront Origin Shield, you must specify the Amazon Web Services Region for Origin Shield. For the list of Amazon Web Services Regions that you can specify, and for help choosing the best Region for your origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html#choose-origin-shield-region">Choosing the Amazon Web Services Region for Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>CloudFront Origin Shield.</p> <p>Using Origin Shield can help reduce the load on your origin. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html">Using Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'OriginShield' }),
)

export type OriginShield = v.InferOutput<typeof OriginShieldSchema>

export const OriginSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A unique identifier for the origin. This value must be unique within the distribution.</p> <p>Use this value to specify the <code>TargetOriginId</code> in a <code>CacheBehavior</code> or <code>DefaultCacheBehavior</code>.</p>',
          ),
        ),
      ]),
      DomainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The domain name for the origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesDomainName">Origin Domain Name</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          ),
        ),
      ]),
      OriginPath: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An optional path that CloudFront appends to the origin domain name when CloudFront requests content from the origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginPath">Origin Path</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      CustomHeaders: v.optional(
        v.intersect([
          CustomHeadersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of HTTP header names and values that CloudFront adds to the requests that it sends to the origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html">Adding Custom Headers to Origin Requests</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      S3OriginConfig: v.optional(
        v.intersect([
          S3OriginConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use this type to specify an origin that is an Amazon S3 bucket that is not configured with static website hosting. To specify any other type of origin, including an Amazon S3 bucket that is configured with static website hosting, use the <code>CustomOriginConfig</code> type instead.',
            ),
          ),
        ]),
      ),
      CustomOriginConfig: v.optional(
        v.intersect([
          CustomOriginConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Use this type to specify an origin that is not an Amazon S3 bucket, with one exception. If the Amazon S3 bucket is configured with static website hosting, use this type. If the Amazon S3 bucket is not configured with static website hosting, use the <code>S3OriginConfig</code> type instead.',
            ),
          ),
        ]),
      ),
      ConnectionAttempts: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of times that CloudFront attempts to connect to the origin. The minimum number is 1, the maximum is 3, and the default (if you don\'t specify otherwise) is 3.</p> <p>For a custom origin (including an Amazon S3 bucket that\'s configured with static website hosting), this value also specifies the number of times that CloudFront attempts to get a response from the origin, in the case of an <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesOriginResponseTimeout">Origin Response Timeout</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-attempts">Origin Connection Attempts</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ConnectionTimeout: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The number of seconds that CloudFront waits when trying to establish a connection to the origin. The minimum timeout is 1 second, the maximum is 10 seconds, and the default (if you don\'t specify otherwise) is 10 seconds.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#origin-connection-timeout">Origin Connection Timeout</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      OriginShield: v.optional(
        v.intersect([
          OriginShieldSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>CloudFront Origin Shield. Using Origin Shield can help reduce the load on your origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html">Using Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      OriginAccessControlId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier of an origin access control for this origin.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html">Restricting access to an Amazon S3 origin</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>An origin.</p> <p>An origin is the location where content is stored, and from which CloudFront gets content to serve to viewers. To specify an origin:</p> <ul> <li> <p>Use <code>S3OriginConfig</code> to specify an Amazon S3 bucket that is not configured with static website hosting.</p> </li> <li> <p>Use <code>CustomOriginConfig</code> to specify all other kinds of origins, including:</p> <ul> <li> <p>An Amazon S3 bucket that is configured with static website hosting</p> </li> <li> <p>An Elastic Load Balancing load balancer</p> </li> <li> <p>An AWS Elemental MediaPackage endpoint</p> </li> <li> <p>An AWS Elemental MediaStore container</p> </li> <li> <p>Any other HTTP server, running on an Amazon EC2 instance or any other kind of host</p> </li> </ul> </li> </ul> <p>For the current maximum number of origins that you can specify per distribution, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html#limits-web-distributions">General Quotas on Web Distributions</a> in the <i>Amazon CloudFront Developer Guide</i> (quotas were formerly referred to as limits).</p>',
    ),
  ),
  v.metadata({ ref: 'Origin' }),
)

export type Origin = v.InferOutput<typeof OriginSchema>

export const OriginListSchema = v.pipe(
  v.pipe(v.array(v.intersect([OriginSchema, v.any()])), v.minLength(1)),
  v.metadata({ ref: 'OriginList' }),
)

export type OriginList = v.InferOutput<typeof OriginListSchema>

export const OriginsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of origins for this distribution.')),
      ]),
      Items: v.intersect([OriginListSchema, v.pipe(v.any(), v.description('A list of origins.'))]),
    }),
    v.description('Contains information about the origins for this distribution.'),
  ),
  v.metadata({ ref: 'Origins' }),
)

export type Origins = v.InferOutput<typeof OriginsSchema>

export const StatusCodeListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(v.intersect([IntegerSchema, v.any()])), v.minLength(1)),
    v.description('List of status codes for origin failover.'),
  ),
  v.metadata({ ref: 'StatusCodeList' }),
)

export type StatusCodeList = v.InferOutput<typeof StatusCodeListSchema>

export const StatusCodesSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of status codes.')),
      ]),
      Items: v.intersect([
        StatusCodeListSchema,
        v.pipe(v.any(), v.description('The items (status codes) for an origin group.')),
      ]),
    }),
    v.description(
      'A complex data type for the status codes that you specify that, when returned by a primary origin, trigger CloudFront to failover to a second origin.',
    ),
  ),
  v.metadata({ ref: 'StatusCodes' }),
)

export type StatusCodes = v.InferOutput<typeof StatusCodesSchema>

export const OriginGroupFailoverCriteriaSchema = v.pipe(
  v.pipe(
    v.object({
      StatusCodes: v.intersect([
        StatusCodesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status codes that, when returned from the primary origin, will trigger CloudFront to failover to the second origin.',
          ),
        ),
      ]),
    }),
    v.description(
      'A complex data type that includes information about the failover criteria for an origin group, including the status codes for which CloudFront will failover from the primary origin to the second origin.',
    ),
  ),
  v.metadata({ ref: 'OriginGroupFailoverCriteria' }),
)

export type OriginGroupFailoverCriteria = v.InferOutput<typeof OriginGroupFailoverCriteriaSchema>

export const OriginGroupMemberSchema = v.pipe(
  v.pipe(
    v.object({
      OriginId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The ID for an origin in an origin group.')),
      ]),
    }),
    v.description('An origin in an origin group.'),
  ),
  v.metadata({ ref: 'OriginGroupMember' }),
)

export type OriginGroupMember = v.InferOutput<typeof OriginGroupMemberSchema>

export const OriginGroupMemberListSchema = v.pipe(
  v.pipe(
    v.pipe(v.array(v.intersect([OriginGroupMemberSchema, v.any()])), v.length(2)),
    v.description('List of origins in an origin group.'),
  ),
  v.metadata({ ref: 'OriginGroupMemberList' }),
)

export type OriginGroupMemberList = v.InferOutput<typeof OriginGroupMemberListSchema>

export const OriginGroupMembersSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of origins in an origin group.')),
      ]),
      Items: v.intersect([
        OriginGroupMemberListSchema,
        v.pipe(v.any(), v.description('Items (origins) in an origin group.')),
      ]),
    }),
    v.description('A complex data type for the origins included in an origin group.'),
  ),
  v.metadata({ ref: 'OriginGroupMembers' }),
)

export type OriginGroupMembers = v.InferOutput<typeof OriginGroupMembersSchema>

export const OriginGroupSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([StringSchema, v.pipe(v.any(), v.description("The origin group's ID."))]),
      FailoverCriteria: v.intersect([
        OriginGroupFailoverCriteriaSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about the failover criteria for an origin group.',
          ),
        ),
      ]),
      Members: v.intersect([
        OriginGroupMembersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about the origins in an origin group.',
          ),
        ),
      ]),
    }),
    v.description(
      "An origin group includes two origins (a primary origin and a second origin to failover to) and a failover criteria that you specify. You create an origin group to support origin failover in CloudFront. When you create or update a distribution, you can specifiy the origin group instead of a single origin, and CloudFront will failover from the primary origin to the second origin under the failover conditions that you've chosen.",
    ),
  ),
  v.metadata({ ref: 'OriginGroup' }),
)

export type OriginGroup = v.InferOutput<typeof OriginGroupSchema>

export const OriginGroupListSchema = v.pipe(
  v.pipe(
    v.array(v.intersect([OriginGroupSchema, v.any()])),
    v.description('List of origin groups for a distribution.'),
  ),
  v.metadata({ ref: 'OriginGroupList' }),
)

export type OriginGroupList = v.InferOutput<typeof OriginGroupListSchema>

export const OriginGroupsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of origin groups.')),
      ]),
      Items: v.optional(
        v.intersect([
          OriginGroupListSchema,
          v.pipe(v.any(), v.description('The items (origin groups) in a distribution.')),
        ]),
      ),
    }),
    v.description('A complex data type for the origin groups specified for a distribution.'),
  ),
  v.metadata({ ref: 'OriginGroups' }),
)

export type OriginGroups = v.InferOutput<typeof OriginGroupsSchema>

export const AwsAccountNumberListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'AwsAccountNumberList' }),
)

export type AwsAccountNumberList = v.InferOutput<typeof AwsAccountNumberListSchema>

export const TrustedSignersSchema = v.pipe(
  v.pipe(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'This field is <code>true</code> if any of the Amazon Web Services accounts in the list are configured as trusted signers. If not, this field is <code>false</code>.',
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of Amazon Web Services accounts in the list.')),
      ]),
      Items: v.optional(
        v.intersect([
          AwsAccountNumberListSchema,
          v.pipe(v.any(), v.description('A list of Amazon Web Services account identifiers.')),
        ]),
      ),
    }),
    v.description(
      'A list of Amazon Web Services accounts whose public keys CloudFront can use to verify the signatures of signed URLs and signed cookies.',
    ),
  ),
  v.metadata({ ref: 'TrustedSigners' }),
)

export type TrustedSigners = v.InferOutput<typeof TrustedSignersSchema>

export const TrustedKeyGroupIdListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'TrustedKeyGroupIdList' }),
)

export type TrustedKeyGroupIdList = v.InferOutput<typeof TrustedKeyGroupIdListSchema>

export const TrustedKeyGroupsSchema = v.pipe(
  v.pipe(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'This field is <code>true</code> if any of the key groups in the list have public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies. If not, this field is <code>false</code>.',
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of key groups in the list.')),
      ]),
      Items: v.optional(
        v.intersect([
          TrustedKeyGroupIdListSchema,
          v.pipe(v.any(), v.description('A list of key groups identifiers.')),
        ]),
      ),
    }),
    v.description(
      'A list of key groups whose public keys CloudFront can use to verify the signatures of signed URLs and signed cookies.',
    ),
  ),
  v.metadata({ ref: 'TrustedKeyGroups' }),
)

export type TrustedKeyGroups = v.InferOutput<typeof TrustedKeyGroupsSchema>

export const ViewerProtocolPolicySchema = v.pipe(
  v.picklist(['allow-all', 'https-only', 'redirect-to-https']),
  v.metadata({ ref: 'ViewerProtocolPolicy' }),
)

export type ViewerProtocolPolicy = v.InferOutput<typeof ViewerProtocolPolicySchema>

export const MethodSchema = v.pipe(
  v.picklist(['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'OPTIONS', 'DELETE']),
  v.metadata({ ref: 'Method' }),
)

export type Method = v.InferOutput<typeof MethodSchema>

export const MethodsListSchema = v.pipe(
  v.array(v.intersect([MethodSchema, v.any()])),
  v.metadata({ ref: 'MethodsList' }),
)

export type MethodsList = v.InferOutput<typeof MethodsListSchema>

export const CachedMethodsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of HTTP methods for which you want CloudFront to cache responses. Valid values are <code>2</code> (for caching responses to <code>GET</code> and <code>HEAD</code> requests) and <code>3</code> (for caching responses to <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests).',
          ),
        ),
      ]),
      Items: v.intersect([
        MethodsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains the HTTP methods that you want CloudFront to cache responses to.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>A complex type that controls whether CloudFront caches the response to requests using the specified HTTP methods. There are two choices:</p> <ul> <li> <p>CloudFront caches responses to <code>GET</code> and <code>HEAD</code> requests.</p> </li> <li> <p>CloudFront caches responses to <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests.</p> </li> </ul> <p>If you pick the second choice for your Amazon S3 Origin, you may need to forward Access-Control-Request-Method, Access-Control-Request-Headers, and Origin headers for the responses to be cached correctly.</p>',
    ),
  ),
  v.metadata({ ref: 'CachedMethods' }),
)

export type CachedMethods = v.InferOutput<typeof CachedMethodsSchema>

export const AllowedMethodsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of HTTP methods that you want CloudFront to forward to your origin. Valid values are 2 (for <code>GET</code> and <code>HEAD</code> requests), 3 (for <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests) and 7 (for <code>GET, HEAD, OPTIONS, PUT, PATCH, POST</code>, and <code>DELETE</code> requests).',
          ),
        ),
      ]),
      Items: v.intersect([
        MethodsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains the HTTP methods that you want CloudFront to process and forward to your origin.',
          ),
        ),
      ]),
      CachedMethods: v.optional(CachedMethodsSchema),
    }),
    v.description(
      "<p>A complex type that controls which HTTP methods CloudFront processes and forwards to your Amazon S3 bucket or your custom origin. There are three choices:</p> <ul> <li> <p>CloudFront forwards only <code>GET</code> and <code>HEAD</code> requests.</p> </li> <li> <p>CloudFront forwards only <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests.</p> </li> <li> <p>CloudFront forwards <code>GET, HEAD, OPTIONS, PUT, PATCH, POST</code>, and <code>DELETE</code> requests.</p> </li> </ul> <p>If you pick the third choice, you may need to restrict access to your Amazon S3 bucket or to your custom origin so users can't perform operations that you don't want them to. For example, you might not want users to have permissions to delete objects from your origin.</p>",
    ),
  ),
  v.metadata({ ref: 'AllowedMethods' }),
)

export type AllowedMethods = v.InferOutput<typeof AllowedMethodsSchema>

export const LambdaFunctionARNSchema = v.pipe(v.string(), v.metadata({ ref: 'LambdaFunctionARN' }))

export type LambdaFunctionARN = v.InferOutput<typeof LambdaFunctionARNSchema>

export const EventTypeSchema = v.pipe(
  v.picklist(['viewer-request', 'viewer-response', 'origin-request', 'origin-response']),
  v.metadata({ ref: 'EventType' }),
)

export type EventType = v.InferOutput<typeof EventTypeSchema>

export const LambdaFunctionAssociationSchema = v.pipe(
  v.pipe(
    v.object({
      LambdaFunctionARN: v.intersect([
        LambdaFunctionARNSchema,
        v.pipe(
          v.any(),
          v.description(
            "The ARN of the Lambda@Edge function. You must specify the ARN of a function version; you can't specify an alias or $LATEST.",
          ),
        ),
      ]),
      EventType: v.intersect([
        EventTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specifies the event type that triggers a Lambda@Edge function invocation. You can specify the following values:</p> <ul> <li> <p> <code>viewer-request</code>: The function executes when CloudFront receives a request from a viewer and before it checks to see whether the requested object is in the edge cache.</p> </li> <li> <p> <code>origin-request</code>: The function executes only when CloudFront sends a request to your origin. When the requested object is in the edge cache, the function doesn't execute.</p> </li> <li> <p> <code>origin-response</code>: The function executes after CloudFront receives a response from the origin and before it caches the object in the response. When the requested object is in the edge cache, the function doesn't execute.</p> </li> <li> <p> <code>viewer-response</code>: The function executes before CloudFront returns the requested object to the viewer. The function executes regardless of whether the object was already in the edge cache.</p> <p>If the origin returns an HTTP status code other than HTTP 200 (OK), the function doesn't execute.</p> </li> </ul>",
          ),
        ),
      ]),
      IncludeBody: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A flag that allows a Lambda@Edge function to have read access to the body content. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/lambda-include-body-access.html">Accessing the Request Body by Choosing the Include Body Option</a> in the Amazon CloudFront Developer Guide.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A complex type that contains a Lambda@Edge function association.'),
  ),
  v.metadata({ ref: 'LambdaFunctionAssociation' }),
)

export type LambdaFunctionAssociation = v.InferOutput<typeof LambdaFunctionAssociationSchema>

export const LambdaFunctionAssociationListSchema = v.pipe(
  v.array(v.intersect([LambdaFunctionAssociationSchema, v.any()])),
  v.metadata({ ref: 'LambdaFunctionAssociationList' }),
)

export type LambdaFunctionAssociationList = v.InferOutput<
  typeof LambdaFunctionAssociationListSchema
>

export const LambdaFunctionAssociationsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of Lambda@Edge function associations for this cache behavior.'),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          LambdaFunctionAssociationListSchema,
          v.pipe(
            v.any(),
            v.description(
              ' <b>Optional</b>: A complex type that contains <code>LambdaFunctionAssociation</code> items for this cache behavior. If <code>Quantity</code> is <code>0</code>, you can omit <code>Items</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "<p>A complex type that specifies a list of Lambda@Edge functions associations for a cache behavior.</p> <p>If you want to invoke one or more Lambda@Edge functions triggered by requests that match the <code>PathPattern</code> of the cache behavior, specify the applicable values for <code>Quantity</code> and <code>Items</code>. Note that there can be up to 4 <code>LambdaFunctionAssociation</code> items in this list (one for each possible value of <code>EventType</code>) and each <code>EventType</code> can be associated with only one function.</p> <p>If you don't want to invoke any Lambda@Edge functions for the requests that match <code>PathPattern</code>, specify <code>0</code> for <code>Quantity</code> and omit <code>Items</code>.</p>",
    ),
  ),
  v.metadata({ ref: 'LambdaFunctionAssociations' }),
)

export type LambdaFunctionAssociations = v.InferOutput<typeof LambdaFunctionAssociationsSchema>

export const FunctionARNSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/arn:aws:cloudfront::[0-9]{12}:function\/[a-zA-Z0-9-_]{1,64}$/),
    v.maxCodePoints(108),
  ),
  v.metadata({ ref: 'FunctionARN' }),
)

export type FunctionARN = v.InferOutput<typeof FunctionARNSchema>

export const FunctionAssociationSchema = v.pipe(
  v.pipe(
    v.object({
      FunctionARN: v.intersect([
        FunctionARNSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the function.')),
      ]),
      EventType: v.intersect([
        EventTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The event type of the function, either <code>viewer-request</code> or <code>viewer-response</code>. You cannot use origin-facing event types (<code>origin-request</code> and <code>origin-response</code>) with a CloudFront function.',
          ),
        ),
      ]),
    }),
    v.description(
      'A CloudFront function that is associated with a cache behavior in a CloudFront distribution.',
    ),
  ),
  v.metadata({ ref: 'FunctionAssociation' }),
)

export type FunctionAssociation = v.InferOutput<typeof FunctionAssociationSchema>

export const FunctionAssociationListSchema = v.pipe(
  v.array(v.intersect([FunctionAssociationSchema, v.any()])),
  v.metadata({ ref: 'FunctionAssociationList' }),
)

export type FunctionAssociationList = v.InferOutput<typeof FunctionAssociationListSchema>

export const FunctionAssociationsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of CloudFront functions in the list.')),
      ]),
      Items: v.optional(
        v.intersect([
          FunctionAssociationListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The CloudFront functions that are associated with a cache behavior in a CloudFront distribution. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A list of CloudFront functions that are associated with a cache behavior in a CloudFront distribution. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
    ),
  ),
  v.metadata({ ref: 'FunctionAssociations' }),
)

export type FunctionAssociations = v.InferOutput<typeof FunctionAssociationsSchema>

export const ItemSelectionSchema = v.pipe(
  v.picklist(['none', 'whitelist', 'all']),
  v.metadata({ ref: 'ItemSelection' }),
)

export type ItemSelection = v.InferOutput<typeof ItemSelectionSchema>

export const CookieNameListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'CookieNameList' }),
)

export type CookieNameList = v.InferOutput<typeof CookieNameListSchema>

export const CookieNamesSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of cookie names in the <code>Items</code> list.'),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          CookieNameListSchema,
          v.pipe(v.any(), v.description('A list of cookie names.')),
        ]),
      ),
    }),
    v.description('Contains a list of cookie names.'),
  ),
  v.metadata({ ref: 'CookieNames' }),
)

export type CookieNames = v.InferOutput<typeof CookieNamesSchema>

export const CookiePreferenceSchema = v.pipe(
  v.pipe(
    v.object({
      Forward: v.intersect([
        ItemSelectionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>Specifies which cookies to forward to the origin for this cache behavior: all, none, or the list of cookies specified in the <code>WhitelistedNames</code> complex type.</p> <p>Amazon S3 doesn\'t process cookies. When the cache behavior is forwarding requests to an Amazon S3 origin, specify none for the <code>Forward</code> element.</p>',
          ),
        ),
      ]),
      WhitelistedNames: v.optional(
        v.intersect([
          CookieNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>Required if you specify <code>whitelist</code> for the value of <code>Forward</code>. A complex type that specifies how many different cookies you want CloudFront to forward to the origin for this cache behavior and, if you want to forward selected cookies, the names of those cookies.</p> <p>If you specify <code>all</code> or <code>none</code> for the value of <code>Forward</code>, omit <code>WhitelistedNames</code>. If you change the value of <code>Forward</code> from <code>whitelist</code> to <code>all</code> or <code>none</code> and you don\'t delete the <code>WhitelistedNames</code> element and its child elements, CloudFront deletes them automatically.</p> <p>For the current limit on the number of cookie names that you can whitelist for each cache behavior, see <a href="https://docs.aws.amazon.com/general/latest/gr/xrefaws_service_limits.html#limits_cloudfront"> CloudFront Limits</a> in the <i>Amazon Web Services General Reference</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use <code>CookiesConfig</code> in a cache policy. See <code>CachePolicy</code>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use <code>CookiesConfig</code> in an origin request policy. See <code>OriginRequestPolicy</code>.</p> <p>A complex type that specifies whether you want CloudFront to forward cookies to the origin and, if so, which ones. For more information about forwarding cookies to the origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Cookies.html">Caching Content Based on Cookies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'CookiePreference' }),
)

export type CookiePreference = v.InferOutput<typeof CookiePreferenceSchema>

export const HeaderListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'HeaderList' }),
)

export type HeaderList = v.InferOutput<typeof HeaderListSchema>

export const HeadersSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of header names in the <code>Items</code> list.'),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          HeaderListSchema,
          v.pipe(v.any(), v.description('A list of HTTP header names.')),
        ]),
      ),
    }),
    v.description('Contains a list of HTTP header names.'),
  ),
  v.metadata({ ref: 'Headers' }),
)

export type Headers = v.InferOutput<typeof HeadersSchema>

export const QueryStringCacheKeysListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'QueryStringCacheKeysList' }),
)

export type QueryStringCacheKeysList = v.InferOutput<typeof QueryStringCacheKeysListSchema>

export const QueryStringCacheKeysSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of <code>whitelisted</code> query string parameters for a cache behavior.',
          ),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          QueryStringCacheKeysListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list that contains the query string parameters that you want CloudFront to use as a basis for caching for a cache behavior. If <code>Quantity</code> is 0, you can omit <code>Items</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use <code>QueryStringsConfig</code> in a cache policy. See <code>CachePolicy</code>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use <code>QueryStringsConfig</code> in an origin request policy. See <code>OriginRequestPolicy</code>.</p> <p>A complex type that contains information about the query string parameters that you want CloudFront to use for caching for a cache behavior.</p>',
    ),
  ),
  v.metadata({ ref: 'QueryStringCacheKeys' }),
)

export type QueryStringCacheKeys = v.InferOutput<typeof QueryStringCacheKeysSchema>

export const ForwardedValuesSchema = v.pipe(
  v.pipe(
    v.object({
      QueryString: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>Indicates whether you want CloudFront to forward query strings to the origin that is associated with this cache behavior and cache based on the query string parameters. CloudFront behavior depends on the value of <code>QueryString</code> and on the values that you specify for <code>QueryStringCacheKeys</code>, if any:</p> <p>If you specify true for <code>QueryString</code> and you don\'t specify any values for <code>QueryStringCacheKeys</code>, CloudFront forwards all query string parameters to the origin and caches based on all query string parameters. Depending on how many query string parameters and values you have, this can adversely affect performance because CloudFront must forward more requests to the origin.</p> <p>If you specify true for <code>QueryString</code> and you specify one or more values for <code>QueryStringCacheKeys</code>, CloudFront forwards all query string parameters to the origin, but it only caches based on the query string parameters that you specify.</p> <p>If you specify false for <code>QueryString</code>, CloudFront doesn\'t forward any query string parameters to the origin, and doesn\'t cache based on query string parameters.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/QueryStringParameters.html">Configuring CloudFront to Cache Based on Query String Parameters</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          ),
        ),
      ]),
      Cookies: v.intersect([
        CookiePreferenceSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies whether you want CloudFront to forward cookies to the origin and, if so, which ones. For more information about forwarding cookies to the origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Cookies.html">How CloudFront Forwards, Caches, and Logs Cookies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          ),
        ),
      ]),
      Headers: v.optional(
        v.intersect([
          HeadersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include headers in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send headers to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies the <code>Headers</code>, if any, that you want CloudFront to forward to the origin for this cache behavior (whitelisted headers). For the headers that you specify, CloudFront also caches separate versions of a specified object that is based on the header values in viewer requests.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/header-caching.html"> Caching Content Based on Request Headers</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      QueryStringCacheKeys: v.optional(
        v.intersect([
          QueryStringCacheKeysSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that contains information about the query string parameters that you want CloudFront to use for caching for this cache behavior.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
    ),
  ),
  v.metadata({ ref: 'ForwardedValues' }),
)

export type ForwardedValues = v.InferOutput<typeof ForwardedValuesSchema>

export const LongSchema = v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ ref: 'long' }))

export type Long = v.InferOutput<typeof LongSchema>

export const DefaultCacheBehaviorSchema = v.pipe(
  v.pipe(
    v.object({
      TargetOriginId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of <code>ID</code> for the origin that you want CloudFront to route requests to when they use the default cache behavior.',
          ),
        ),
      ]),
      TrustedSigners: v.optional(
        v.intersect([
          TrustedSignersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<important> <p>We recommend using <code>TrustedKeyGroups</code> instead of <code>TrustedSigners</code>.</p> </important> <p>A list of Amazon Web Services account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in a trusted signer\'s Amazon Web Services account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      TrustedKeyGroups: v.optional(
        v.intersect([
          TrustedKeyGroupsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of key groups that CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ViewerProtocolPolicy: v.intersect([
        ViewerProtocolPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The protocol that viewers can use to access the files in the origin specified by <code>TargetOriginId</code> when a request matches the path pattern in <code>PathPattern</code>. You can specify the following options:</p> <ul> <li> <p> <code>allow-all</code>: Viewers can use HTTP or HTTPS.</p> </li> <li> <p> <code>redirect-to-https</code>: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.</p> </li> <li> <p> <code>https-only</code>: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).</p> </li> </ul> <p>For more information about requiring the HTTPS protocol, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html">Requiring HTTPS Between Viewers and CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <note> <p>The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects\' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing Cache Expiration</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      AllowedMethods: v.optional(AllowedMethodsSchema),
      SmoothStreaming: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify <code>true</code>; if not, specify <code>false</code>. If you specify <code>true</code> for <code>SmoothStreaming</code>, you can still distribute other content using this cache behavior if the content matches the value of <code>PathPattern</code>.',
            ),
          ),
        ]),
      ),
      Compress: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify <code>true</code>; if not, specify <code>false</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html">Serving Compressed Files</a> in the <i>Amazon CloudFront Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      LambdaFunctionAssociations: v.optional(
        v.intersect([
          LambdaFunctionAssociationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.',
            ),
          ),
        ]),
      ),
      FunctionAssociations: v.optional(
        v.intersect([
          FunctionAssociationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of CloudFront functions that are associated with this cache behavior. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
            ),
          ),
        ]),
      ),
      FieldLevelEncryptionId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value of <code>ID</code> for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for the default cache behavior.',
            ),
          ),
        ]),
      ),
      RealtimeLogConfigArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html">Real-time logs</a> in the <i>Amazon CloudFront Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      CachePolicyId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier of the cache policy that is attached to the default cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>DefaultCacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p>',
            ),
          ),
        ]),
      ),
      OriginRequestPolicyId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifier of the origin request policy that is attached to the default cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ResponseHeadersPolicyId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The identifier for a response headers policy.')),
        ]),
      ),
      ForwardedValues: v.optional(
        v.intersect([
          ForwardedValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/working-with-policies.html">Working with policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>DefaultCacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      MinTTL: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. We recommend that you use the <code>MinTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>You must specify <code>0</code> for <code>MinTTL</code> if you configure CloudFront to forward all headers to your origin (under <code>Headers</code>, if you specify <code>1</code> for <code>Quantity</code> and <code>*</code> for <code>Name</code>).</p>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      DefaultTTL: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. We recommend that you use the <code>DefaultTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      MaxTTL: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. We recommend that you use the <code>MaxTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
    }),
    v.description(
      "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if request URLs don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
    ),
  ),
  v.metadata({ ref: 'DefaultCacheBehavior' }),
)

export type DefaultCacheBehavior = v.InferOutput<typeof DefaultCacheBehaviorSchema>

export const CacheBehaviorSchema = v.pipe(
  v.pipe(
    v.object({
      PathPattern: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The pattern (for example, <code>images/*.jpg</code>) that specifies which requests to apply the behavior to. When CloudFront receives a viewer request, the requested path is compared with path patterns in the order in which cache behaviors are listed in the distribution.</p> <note> <p>You can optionally include a slash (<code>/</code>) at the beginning of the path pattern. For example, <code>/images/*.jpg</code>. CloudFront behavior is the same with or without the leading <code>/</code>.</p> </note> <p>The path pattern for the default cache behavior is <code>*</code> and cannot be changed. If the request for an object does not match the path pattern for any cache behaviors, CloudFront applies the behavior in the default cache behavior.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesPathPattern">Path Pattern</a> in the <i> Amazon CloudFront Developer Guide</i>.</p>',
          ),
        ),
      ]),
      TargetOriginId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of <code>ID</code> for the origin that you want CloudFront to route requests to when they match this cache behavior.',
          ),
        ),
      ]),
      TrustedSigners: v.optional(
        v.intersect([
          TrustedSignersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<important> <p>We recommend using <code>TrustedKeyGroups</code> instead of <code>TrustedSigners</code>.</p> </important> <p>A list of Amazon Web Services account IDs whose public keys CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted signers, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with the private key of a CloudFront key pair in the trusted signer\'s Amazon Web Services account. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      TrustedKeyGroups: v.optional(
        v.intersect([
          TrustedKeyGroupsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of key groups that CloudFront can use to validate signed URLs or signed cookies.</p> <p>When a cache behavior contains trusted key groups, CloudFront requires signed URLs or signed cookies for all requests that match the cache behavior. The URLs or cookies must be signed with a private key whose corresponding public key is in the key group. The signed URL or cookie contains information about which public key CloudFront should use to verify the signature. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving private content</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      ViewerProtocolPolicy: v.intersect([
        ViewerProtocolPolicySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The protocol that viewers can use to access the files in the origin specified by <code>TargetOriginId</code> when a request matches the path pattern in <code>PathPattern</code>. You can specify the following options:</p> <ul> <li> <p> <code>allow-all</code>: Viewers can use HTTP or HTTPS.</p> </li> <li> <p> <code>redirect-to-https</code>: If a viewer submits an HTTP request, CloudFront returns an HTTP status code of 301 (Moved Permanently) to the viewer along with the HTTPS URL. The viewer then resubmits the request using the new URL.</p> </li> <li> <p> <code>https-only</code>: If a viewer sends an HTTP request, CloudFront returns an HTTP status code of 403 (Forbidden).</p> </li> </ul> <p>For more information about requiring the HTTPS protocol, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-viewers-to-cloudfront.html">Requiring HTTPS Between Viewers and CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <note> <p>The only way to guarantee that viewers retrieve an object that was fetched from the origin using HTTPS is never to use any other protocol to fetch the object. If you have recently changed from HTTP to HTTPS, we recommend that you clear your objects\' cache because cached objects are protocol agnostic. That means that an edge location will return an object from the cache regardless of whether the current request protocol matches the protocol used previously. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing Cache Expiration</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </note>',
          ),
        ),
      ]),
      AllowedMethods: v.optional(AllowedMethodsSchema),
      SmoothStreaming: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether you want to distribute media files in the Microsoft Smooth Streaming format using the origin that is associated with this cache behavior. If so, specify <code>true</code>; if not, specify <code>false</code>. If you specify <code>true</code> for <code>SmoothStreaming</code>, you can still distribute other content using this cache behavior if the content matches the value of <code>PathPattern</code>.',
            ),
          ),
        ]),
      ),
      Compress: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'Whether you want CloudFront to automatically compress certain files for this cache behavior. If so, specify true; if not, specify false. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/ServingCompressedFiles.html">Serving Compressed Files</a> in the <i>Amazon CloudFront Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      LambdaFunctionAssociations: v.optional(
        v.intersect([
          LambdaFunctionAssociationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains zero or more Lambda@Edge function associations for a cache behavior.',
            ),
          ),
        ]),
      ),
      FunctionAssociations: v.optional(
        v.intersect([
          FunctionAssociationsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A list of CloudFront functions that are associated with this cache behavior. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
            ),
          ),
        ]),
      ),
      FieldLevelEncryptionId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The value of <code>ID</code> for the field-level encryption configuration that you want CloudFront to use for encrypting specific fields of data for this cache behavior.',
            ),
          ),
        ]),
      ),
      RealtimeLogConfigArn: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the real-time log configuration that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html">Real-time logs</a> in the <i>Amazon CloudFront Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      CachePolicyId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The unique identifier of the cache policy that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>CacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p>',
            ),
          ),
        ]),
      ),
      OriginRequestPolicyId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The unique identifier of the origin request policy that is attached to this cache behavior. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.',
            ),
          ),
        ]),
      ),
      ResponseHeadersPolicyId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The identifier for a response headers policy.')),
        ]),
      ),
      ForwardedValues: v.optional(
        v.intersect([
          ForwardedValuesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/working-with-policies.html">Working with policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html">Using the managed origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A <code>CacheBehavior</code> must include either a <code>CachePolicyId</code> or <code>ForwardedValues</code>. We recommend that you use a <code>CachePolicyId</code>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      MinTTL: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. We recommend that you use the <code>MinTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The minimum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html"> Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i> Amazon CloudFront Developer Guide</i>.</p> <p>You must specify <code>0</code> for <code>MinTTL</code> if you configure CloudFront to forward all headers to your origin (under <code>Headers</code>, if you specify <code>1</code> for <code>Quantity</code> and <code>*</code> for <code>Name</code>).</p>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      DefaultTTL: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. We recommend that you use the <code>DefaultTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin does not add HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
      MaxTTL: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. We recommend that you use the <code>MaxTTL</code> field in a cache policy instead of this field. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> or <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-cache-policies.html">Using the managed cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The maximum amount of time that you want objects to stay in CloudFront caches before CloudFront forwards another request to your origin to determine whether the object has been updated. The value that you specify applies only when your origin adds HTTP headers such as <code>Cache-Control max-age</code>, <code>Cache-Control s-maxage</code>, and <code>Expires</code> to objects. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A complex type that describes how CloudFront processes requests.</p> <p>You must create at least as many cache behaviors (including the default cache behavior) as you have origins if you want CloudFront to serve objects from all of the origins. Each cache behavior specifies the one origin from which you want CloudFront to get objects. If you have two origins and only the default cache behavior, the default cache behavior will cause CloudFront to get objects from one of the origins, but the other origin is never used.</p> <p>For the current quota (formerly known as limit) on the number of cache behaviors that you can add to a distribution, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html">Quotas</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you don\'t want to specify any cache behaviors, include only an empty <code>CacheBehaviors</code> element. Don\'t include an empty <code>CacheBehavior</code> element because this is invalid.</p> <p>To delete all cache behaviors in an existing distribution, update the distribution configuration and include only an empty <code>CacheBehaviors</code> element.</p> <p>To add, change, or remove one or more cache behaviors, update the distribution configuration and specify all of the cache behaviors that you want to include in the updated distribution.</p> <p>For more information about cache behaviors, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesCacheBehavior">Cache Behavior Settings</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'CacheBehavior' }),
)

export type CacheBehavior = v.InferOutput<typeof CacheBehaviorSchema>

export const CacheBehaviorListSchema = v.pipe(
  v.array(v.intersect([CacheBehaviorSchema, v.any()])),
  v.metadata({ ref: 'CacheBehaviorList' }),
)

export type CacheBehaviorList = v.InferOutput<typeof CacheBehaviorListSchema>

export const CacheBehaviorsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of cache behaviors for this distribution.')),
      ]),
      Items: v.optional(
        v.intersect([
          CacheBehaviorListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Optional: A complex type that contains cache behaviors for this distribution. If <code>Quantity</code> is <code>0</code>, you can omit <code>Items</code>.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A complex type that contains zero or more <code>CacheBehavior</code> elements.'),
  ),
  v.metadata({ ref: 'CacheBehaviors' }),
)

export type CacheBehaviors = v.InferOutput<typeof CacheBehaviorsSchema>

export const CustomErrorResponseSchema = v.pipe(
  v.pipe(
    v.object({
      ErrorCode: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP status code for which you want to specify a custom error page and/or a caching duration.',
          ),
        ),
      ]),
      ResponsePagePath: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The path to the custom error page that you want CloudFront to return to a viewer when your origin returns the HTTP status code specified by <code>ErrorCode</code>, for example, <code>/4xx-errors/403-forbidden.html</code>. If you want to store your objects and your custom error pages in different locations, your distribution must include a cache behavior for which the following is true:</p> <ul> <li> <p>The value of <code>PathPattern</code> matches the path to your custom error messages. For example, suppose you saved custom error pages for 4xx errors in an Amazon S3 bucket in a directory named <code>/4xx-errors</code>. Your distribution must include a cache behavior for which the path pattern routes requests for your custom error pages to that location, for example, <code>/4xx-errors/*</code>.</p> </li> <li> <p>The value of <code>TargetOriginId</code> specifies the value of the <code>ID</code> element for the origin that contains your custom error pages.</p> </li> </ul> <p>If you specify a value for <code>ResponsePagePath</code>, you must also specify a value for <code>ResponseCode</code>.</p> <p>We recommend that you store custom error pages in an Amazon S3 bucket. If you store custom error pages on an HTTP server and the server starts to return 5xx errors, CloudFront can't get the files that you want to return to viewers because the origin server is unavailable.</p>",
            ),
          ),
        ]),
      ),
      ResponseCode: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The HTTP status code that you want CloudFront to return to the viewer along with the custom error page. There are a variety of reasons that you might want CloudFront to return a status code different from the status code that your origin returned to CloudFront, for example:</p> <ul> <li> <p>Some Internet devices (some firewalls and corporate proxies, for example) intercept HTTP 4xx and 5xx and prevent the response from being returned to the viewer. If you substitute <code>200</code>, the response typically won't be intercepted.</p> </li> <li> <p>If you don't care about distinguishing among different client errors or server errors, you can specify <code>400</code> or <code>500</code> as the <code>ResponseCode</code> for all 4xx or 5xx errors.</p> </li> <li> <p>You might want to return a <code>200</code> status code (OK) and static website so your customers don't know that your website is down.</p> </li> </ul> <p>If you specify a value for <code>ResponseCode</code>, you must also specify a value for <code>ResponsePagePath</code>.</p>",
            ),
          ),
        ]),
      ),
      ErrorCachingMinTTL: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The minimum amount of time, in seconds, that you want CloudFront to cache the HTTP status code specified in <code>ErrorCode</code>. When this time period has elapsed, CloudFront queries your origin to see whether the problem that caused the error has been resolved and the requested object is now available.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A complex type that controls:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'CustomErrorResponse' }),
)

export type CustomErrorResponse = v.InferOutput<typeof CustomErrorResponseSchema>

export const CustomErrorResponseListSchema = v.pipe(
  v.array(v.intersect([CustomErrorResponseSchema, v.any()])),
  v.metadata({ ref: 'CustomErrorResponseList' }),
)

export type CustomErrorResponseList = v.InferOutput<typeof CustomErrorResponseListSchema>

export const CustomErrorResponsesSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of HTTP status codes for which you want to specify a custom error page and/or a caching duration. If <code>Quantity</code> is <code>0</code>, you can omit <code>Items</code>.',
          ),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          CustomErrorResponseListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains a <code>CustomErrorResponse</code> element for each HTTP status code for which you want to specify a custom error page and/or a caching duration. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A complex type that controls:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'CustomErrorResponses' }),
)

export type CustomErrorResponses = v.InferOutput<typeof CustomErrorResponsesSchema>

export const CommentTypeSchema = v.pipe(v.string(), v.metadata({ ref: 'CommentType' }))

export type CommentType = v.InferOutput<typeof CommentTypeSchema>

export const LoggingConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether you want CloudFront to save access logs to an Amazon S3 bucket. If you don't want to enable logging when you create a distribution or if you want to disable logging for an existing distribution, specify <code>false</code> for <code>Enabled</code>, and specify empty <code>Bucket</code> and <code>Prefix</code> elements. If you specify <code>false</code> for <code>Enabled</code> but you specify values for <code>Bucket</code>, <code>prefix</code>, and <code>IncludeCookies</code>, the values are automatically deleted.",
          ),
        ),
      ]),
      IncludeCookies: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether you want CloudFront to include cookies in access logs, specify <code>true</code> for <code>IncludeCookies</code>. If you choose to include cookies in logs, CloudFront logs all cookies regardless of how you configure the cache behaviors for this distribution. If you don't want to include cookies when you create a distribution or if you want to disable include cookies for an existing distribution, specify <code>false</code> for <code>IncludeCookies</code>.",
          ),
        ),
      ]),
      Bucket: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 bucket to store the access logs in, for example, <code>myawslogbucket.s3.amazonaws.com</code>.',
          ),
        ),
      ]),
      Prefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "An optional string that you want CloudFront to prefix to the access log <code>filenames</code> for this distribution, for example, <code>myprefix/</code>. If you want to enable logging, but you don't want to specify a prefix, you still must include an empty <code>Prefix</code> element in the <code>Logging</code> element.",
          ),
        ),
      ]),
    }),
    v.description(
      'A complex type that controls whether access logs are written for the distribution.',
    ),
  ),
  v.metadata({ ref: 'LoggingConfig' }),
)

export type LoggingConfig = v.InferOutput<typeof LoggingConfigSchema>

export const PriceClassSchema = v.pipe(
  v.picklist(['PriceClass_100', 'PriceClass_200', 'PriceClass_All']),
  v.metadata({ ref: 'PriceClass' }),
)

export type PriceClass = v.InferOutput<typeof PriceClassSchema>

export const SSLSupportMethodSchema = v.pipe(
  v.picklist(['sni-only', 'vip', 'static-ip']),
  v.metadata({ ref: 'SSLSupportMethod' }),
)

export type SSLSupportMethod = v.InferOutput<typeof SSLSupportMethodSchema>

export const MinimumProtocolVersionSchema = v.pipe(
  v.picklist([
    'SSLv3',
    'TLSv1',
    'TLSv1_2016',
    'TLSv1.1_2016',
    'TLSv1.2_2018',
    'TLSv1.2_2019',
    'TLSv1.2_2021',
  ]),
  v.metadata({ ref: 'MinimumProtocolVersion' }),
)

export type MinimumProtocolVersion = v.InferOutput<typeof MinimumProtocolVersionSchema>

export const CertificateSourceSchema = v.pipe(
  v.picklist(['cloudfront', 'iam', 'acm']),
  v.metadata({ ref: 'CertificateSource' }),
)

export type CertificateSource = v.InferOutput<typeof CertificateSourceSchema>

export const ViewerCertificateSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudFrontDefaultCertificate: v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>, set this field to <code>true</code>.</p> <p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), set this field to <code>false</code> and specify values for the following fields:</p> <ul> <li> <p> <code>ACMCertificateArn</code> or <code>IAMCertificateId</code> (specify a value for one, not both)</p> </li> <li> <p> <code>MinimumProtocolVersion</code> </p> </li> <li> <p> <code>SSLSupportMethod</code> </p> </li> </ul>',
            ),
          ),
        ]),
        IAMCertificateId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs) and the SSL/TLS certificate is stored in <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Identity and Access Management (IAM)</a>, provide the ID of the IAM certificate.</p> <p>If you specify an IAM certificate ID, you must also specify values for <code>MinimumProtocolVersion</code> and <code>SSLSupportMethod</code>. </p>',
            ),
          ),
        ]),
        ACMCertificateArn: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs) and the SSL/TLS certificate is stored in <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html">Certificate Manager (ACM)</a>, provide the Amazon Resource Name (ARN) of the ACM certificate. CloudFront only supports ACM certificates in the US East (N. Virginia) Region (<code>us-east-1</code>).</p> <p>If you specify an ACM certificate ARN, you must also specify values for <code>MinimumProtocolVersion</code> and <code>SSLSupportMethod</code>.</p>',
            ),
          ),
        ]),
        SSLSupportMethod: v.intersect([
          SSLSupportMethodSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), specify which viewers the distribution accepts HTTPS connections from.</p> <ul> <li> <p> <code>sni-only</code> – The distribution accepts HTTPS connections from only viewers that support <a href="https://en.wikipedia.org/wiki/Server_Name_Indication">server name indication (SNI)</a>. This is recommended. Most browsers and clients support SNI.</p> </li> <li> <p> <code>vip</code> – The distribution accepts HTTPS connections from all viewers including those that don\'t support SNI. This is not recommended, and results in additional monthly charges from CloudFront.</p> </li> <li> <p> <code>static-ip</code> - Do not specify this value unless your distribution has been enabled for this feature by the CloudFront team. If you have a use case that requires static IP addresses for a distribution, contact CloudFront through the <a href="https://console.aws.amazon.com/support/home">Amazon Web Services Support Center</a>.</p> </li> </ul> <p>If the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>, don\'t set a value for this field.</p>',
            ),
          ),
        ]),
        MinimumProtocolVersion: v.intersect([
          MinimumProtocolVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), specify the security policy that you want CloudFront to use for HTTPS connections with viewers. The security policy determines two settings:</p> <ul> <li> <p>The minimum SSL/TLS protocol that CloudFront can use to communicate with viewers.</p> </li> <li> <p>The ciphers that CloudFront can use to encrypt the content that it returns to viewers.</p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValues-security-policy">Security Policy</a> and <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html#secure-connections-supported-ciphers">Supported Protocols and Ciphers Between Viewers and CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <note> <p>On the CloudFront console, this setting is called <b>Security Policy</b>.</p> </note> <p>When you\'re using SNI only (you set <code>SSLSupportMethod</code> to <code>sni-only</code>), you must specify <code>TLSv1</code> or higher.</p> <p>If the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code> (you set <code>CloudFrontDefaultCertificate</code> to <code>true</code>), CloudFront automatically sets the security policy to <code>TLSv1</code> regardless of the value that you set here.</p>',
            ),
          ),
        ]),
        Certificate: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. Use one of the following fields instead:</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> <li> <p> <code>CloudFrontDefaultCertificate</code> </p> </li> </ul>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        CertificateSource: v.intersect([
          CertificateSourceSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>This field is deprecated. Use one of the following fields instead:</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> <li> <p> <code>CloudFrontDefaultCertificate</code> </p> </li> </ul>',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>A complex type that determines the distribution\'s SSL/TLS configuration for communicating with viewers.</p> <p>If the distribution doesn\'t use <code>Aliases</code> (also known as alternate domain names or CNAMEs)—that is, if the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>—set <code>CloudFrontDefaultCertificate</code> to <code>true</code> and leave all other fields empty.</p> <p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), use the fields in this type to specify the following settings:</p> <ul> <li> <p>Which viewers the distribution accepts HTTPS connections from: only viewers that support <a href="https://en.wikipedia.org/wiki/Server_Name_Indication">server name indication (SNI)</a> (recommended), or all viewers including those that don\'t support SNI.</p> <ul> <li> <p>To accept HTTPS connections from only viewers that support SNI, set <code>SSLSupportMethod</code> to <code>sni-only</code>. This is recommended. Most browsers and clients support SNI. </p> </li> <li> <p>To accept HTTPS connections from all viewers, including those that don\'t support SNI, set <code>SSLSupportMethod</code> to <code>vip</code>. This is not recommended, and results in additional monthly charges from CloudFront.</p> </li> </ul> </li> <li> <p>The minimum SSL/TLS protocol version that the distribution can use to communicate with viewers. To specify a minimum version, choose a value for <code>MinimumProtocolVersion</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValues-security-policy">Security Policy</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </li> <li> <p>The location of the SSL/TLS certificate, <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html">Certificate Manager (ACM)</a> (recommended) or <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Identity and Access Management (IAM)</a>. You specify the location by setting a value in one of the following fields (not both):</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> </ul> </li> </ul> <p>All distributions support HTTPS connections from viewers. To require viewers to use HTTPS only, or to redirect them from HTTP to HTTPS, use <code>ViewerProtocolPolicy</code> in the <code>CacheBehavior</code> or <code>DefaultCacheBehavior</code>. To specify how CloudFront should use SSL/TLS to communicate with your custom origin, use <code>CustomOriginConfig</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https.html">Using HTTPS with CloudFront</a> and <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-alternate-domain-names.html"> Using Alternate Domain Names and HTTPS</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'ViewerCertificate' }),
)

export type ViewerCertificate = v.InferOutput<typeof ViewerCertificateSchema>

export const GeoRestrictionTypeSchema = v.pipe(
  v.picklist(['blacklist', 'whitelist', 'none']),
  v.metadata({ ref: 'GeoRestrictionType' }),
)

export type GeoRestrictionType = v.InferOutput<typeof GeoRestrictionTypeSchema>

export const LocationListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'LocationList' }),
)

export type LocationList = v.InferOutput<typeof LocationListSchema>

export const GeoRestrictionSchema = v.pipe(
  v.pipe(
    v.object({
      RestrictionType: v.intersect([
        GeoRestrictionTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The method that you want to use to restrict distribution of your content by country:</p> <ul> <li> <p> <code>none</code>: No geo restriction is enabled, meaning access to content is not restricted by client geo location.</p> </li> <li> <p> <code>blacklist</code>: The <code>Location</code> elements specify the countries in which you don't want CloudFront to distribute your content.</p> </li> <li> <p> <code>whitelist</code>: The <code>Location</code> elements specify the countries in which you want CloudFront to distribute your content.</p> </li> </ul>",
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'When geo restriction is <code>enabled</code>, this is the number of countries in your <code>whitelist</code> or <code>blacklist</code>. Otherwise, when it is not enabled, <code>Quantity</code> is <code>0</code>, and you can omit <code>Items</code>.',
          ),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          LocationListSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A complex type that contains a <code>Location</code> element for each country in which you want CloudFront either to distribute your content (<code>whitelist</code>) or not distribute your content (<code>blacklist</code>).</p> <p>The <code>Location</code> element is a two-letter, uppercase country code for a country that you want to include in your <code>blacklist</code> or <code>whitelist</code>. Include one <code>Location</code> element for each country.</p> <p>CloudFront and <code>MaxMind</code> both use <code>ISO 3166</code> country codes. For the current list of countries and the corresponding codes, see <code>ISO 3166-1-alpha-2</code> code on the <i>International Organization for Standardization</i> website. You can also refer to the country list on the CloudFront console, which includes both country names and codes.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A complex type that controls the countries in which your content is distributed. CloudFront determines the location of your users using <code>MaxMind</code> GeoIP databases. ',
    ),
  ),
  v.metadata({ ref: 'GeoRestriction' }),
)

export type GeoRestriction = v.InferOutput<typeof GeoRestrictionSchema>

export const RestrictionsSchema = v.pipe(
  v.pipe(
    v.object({
      GeoRestriction: v.intersect([
        GeoRestrictionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that controls the countries in which your content is distributed. CloudFront determines the location of your users using <code>MaxMind</code> GeoIP databases.',
          ),
        ),
      ]),
    }),
    v.description(
      'A complex type that identifies ways in which you want to restrict distribution of your content.',
    ),
  ),
  v.metadata({ ref: 'Restrictions' }),
)

export type Restrictions = v.InferOutput<typeof RestrictionsSchema>

export const HttpVersionSchema = v.pipe(
  v.picklist(['http1.1', 'http2', 'http3', 'http2and3']),
  v.metadata({ ref: 'HttpVersion' }),
)

export type HttpVersion = v.InferOutput<typeof HttpVersionSchema>

export const DistributionConfigSchema = v.pipe(
  v.pipe(
    v.object({
      CallerReference: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A unique value (for example, a date-time stamp) that ensures that the request can't be replayed.</p> <p>If the value of <code>CallerReference</code> is new (regardless of the content of the <code>DistributionConfig</code> object), CloudFront creates a new distribution.</p> <p>If <code>CallerReference</code> is a value that you already sent in a previous request to create a distribution, CloudFront returns a <code>DistributionAlreadyExists</code> error.</p>",
          ),
        ),
      ]),
      Aliases: v.optional(
        v.intersect([
          AliasesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
            ),
          ),
        ]),
      ),
      DefaultRootObject: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The object that you want CloudFront to request from your origin (for example, <code>index.html</code>) when a viewer requests the root URL for your distribution (<code>https://www.example.com</code>) instead of an object in your distribution (<code>https://www.example.com/product-description.html</code>). Specifying a default root object avoids exposing the contents of your distribution.</p> <p>Specify only the object name, for example, <code>index.html</code>. Don\'t add a <code>/</code> before the object name.</p> <p>If you don\'t want to specify a default root object when you create a distribution, include an empty <code>DefaultRootObject</code> element.</p> <p>To delete the default root object from an existing distribution, update the distribution configuration and include an empty <code>DefaultRootObject</code> element.</p> <p>To replace the default root object, update the distribution configuration and specify the new object.</p> <p>For more information about the default root object, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DefaultRootObject.html">Creating a Default Root Object</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      Origins: v.intersect([
        OriginsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about origins for this distribution.',
          ),
        ),
      ]),
      OriginGroups: v.optional(
        v.intersect([
          OriginGroupsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains information about origin groups for this distribution.',
            ),
          ),
        ]),
      ),
      DefaultCacheBehavior: v.intersect([
        DefaultCacheBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if files don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
          ),
        ),
      ]),
      CacheBehaviors: v.optional(
        v.intersect([
          CacheBehaviorsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains zero or more <code>CacheBehavior</code> elements.',
            ),
          ),
        ]),
      ),
      CustomErrorResponses: v.optional(
        v.intersect([
          CustomErrorResponsesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A complex type that controls the following:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      Comment: v.intersect([
        CommentTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'A comment to describe the distribution. The comment cannot be longer than 128 characters.',
          ),
        ),
      ]),
      Logging: v.optional(
        v.intersect([
          LoggingConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A complex type that controls whether access logs are written for the distribution.</p> <p>For more information about logging, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/AccessLogs.html">Access Logs</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
            ),
          ),
        ]),
      ),
      PriceClass: v.optional(
        v.intersect([
          PriceClassSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The price class that corresponds with the maximum price that you want to pay for CloudFront service. If you specify <code>PriceClass_All</code>, CloudFront responds to requests for your objects from all CloudFront edge locations.</p> <p>If you specify a price class other than <code>PriceClass_All</code>, CloudFront serves your objects from the CloudFront edge location that has the lowest latency among the edge locations in your price class. Viewers who are in or near regions that are excluded from your specified price class may encounter slower performance.</p> <p>For more information about price classes, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PriceClass.html">Choosing the Price Class for a CloudFront Distribution</a> in the <i>Amazon CloudFront Developer Guide</i>. For information about CloudFront pricing, including how price classes (such as Price Class 100) map to CloudFront regions, see <a href="http://aws.amazon.com/cloudfront/pricing/">Amazon CloudFront Pricing</a>.</p>',
            ),
          ),
        ]),
      ),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('From this field, you can enable or disable the selected distribution.'),
        ),
      ]),
      ViewerCertificate: v.optional(
        v.intersect([
          ViewerCertificateSchema,
          v.pipe(
            v.any(),
            v.description(
              "A complex type that determines the distribution's SSL/TLS configuration for communicating with viewers.",
            ),
          ),
        ]),
      ),
      Restrictions: v.optional(
        v.intersect([
          RestrictionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that identifies ways in which you want to restrict distribution of your content.',
            ),
          ),
        ]),
      ),
      WebACLId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A unique identifier that specifies the WAF web ACL, if any, to associate with this distribution. To specify a web ACL created using the latest version of WAF, use the ACL ARN, for example <code>arn:aws:wafv2:us-east-1:123456789012:global/webacl/ExampleWebACL/473e64fd-f30b-4765-81a0-62ad96dd167a</code>. To specify a web ACL created using WAF Classic, use the ACL ID, for example <code>473e64fd-f30b-4765-81a0-62ad96dd167a</code>.</p> <p>WAF is a web application firewall that lets you monitor the HTTP and HTTPS requests that are forwarded to CloudFront, and lets you control access to your content. Based on conditions that you specify, such as the IP addresses that requests originate from or the values of query strings, CloudFront responds to requests either with the requested content or with an HTTP 403 status code (Forbidden). You can also configure CloudFront to return a custom error page when a request is blocked. For more information about WAF, see the <a href="https://docs.aws.amazon.com/waf/latest/developerguide/what-is-aws-waf.html">WAF Developer Guide</a>.</p>',
            ),
          ),
        ]),
      ),
      HttpVersion: v.optional(
        v.intersect([
          HttpVersionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>(Optional) Specify the maximum HTTP version(s) that you want viewers to use to communicate with CloudFront. The default value for new web distributions is <code>http2</code>. Viewers that don\'t support HTTP/2 automatically use an earlier HTTP version.</p> <p>For viewers and CloudFront to use HTTP/2, viewers must support TLSv1.2 or later, and must support Server Name Indication (SNI).</p> <p>For viewers and CloudFront to use HTTP/3, viewers must support TLSv1.3 and Server Name Indication (SNI). CloudFront supports HTTP/3 connection migration to allow the viewer to switch networks without losing connection. For more information about connection migration, see <a href="https://www.rfc-editor.org/rfc/rfc9000.html#name-connection-migration">Connection Migration</a> at RFC 9000. For more information about supported TLSv1.3 ciphers, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/secure-connections-supported-viewer-protocols-ciphers.html">Supported protocols and ciphers between viewers and CloudFront</a>.</p>',
            ),
          ),
        ]),
      ),
      IsIPV6Enabled: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>If you want CloudFront to respond to IPv6 DNS requests with an IPv6 address for your distribution, specify <code>true</code>. If you specify <code>false</code>, CloudFront responds to IPv6 DNS requests with the DNS response code <code>NOERROR</code> and with no IP addresses. This allows viewers to submit a second request, for an IPv4 address for your distribution.</p> <p>In general, you should enable IPv6 if you have users on IPv6 networks who want to access your content. However, if you're using signed URLs or signed cookies to restrict access to your content, and if you're using a custom policy that includes the <code>IpAddress</code> parameter to restrict the IP addresses that can access your content, don't enable IPv6. If you want to restrict access to some content by IP address and not restrict access to other content (or restrict access but not by IP address), you can create two distributions. For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-creating-signed-url-custom-policy.html\">Creating a Signed URL Using a Custom Policy</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you're using an Route 53 Amazon Web Services Integration alias resource record set to route traffic to your CloudFront distribution, you need to create a second alias resource record set when both of the following are true:</p> <ul> <li> <p>You enable IPv6 for the distribution</p> </li> <li> <p>You're using alternate domain names in the URLs for your objects</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-to-cloudfront-distribution.html\">Routing Traffic to an Amazon CloudFront Web Distribution by Using Your Domain Name</a> in the <i>Route 53 Amazon Web Services Integration Developer Guide</i>.</p> <p>If you created a CNAME resource record set, either with Route 53 Amazon Web Services Integration or with another DNS service, you don't need to make any changes. A CNAME record will route traffic to your distribution regardless of the IP address format of the viewer request.</p>",
            ),
          ),
        ]),
      ),
      ContinuousDeploymentPolicyId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier of a continuous deployment policy. For more information, see <code>CreateContinuousDeploymentPolicy</code>.',
            ),
          ),
        ]),
      ),
      Staging: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean that indicates whether this is a staging distribution. When this value is <code>true</code>, this is a staging distribution. When this value is <code>false</code>, this is not a staging distribution.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A distribution configuration.'),
  ),
  v.metadata({ ref: 'DistributionConfig' }),
)

export type DistributionConfig = v.InferOutput<typeof DistributionConfigSchema>

export const ICPRecordalStatusSchema = v.pipe(
  v.picklist(['APPROVED', 'SUSPENDED', 'PENDING']),
  v.metadata({ ref: 'ICPRecordalStatus' }),
)

export type ICPRecordalStatus = v.InferOutput<typeof ICPRecordalStatusSchema>

export const AliasICPRecordalSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CNAME: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A domain name associated with a distribution.')),
        ]),
        ICPRecordalStatus: v.intersect([
          ICPRecordalStatusSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The Internet Content Provider (ICP) recordal status for a CNAME. The ICPRecordalStatus is set to APPROVED for all CNAMEs (aliases) in regions outside of China.</p> <p>The status values returned are the following:</p> <ul> <li> <p> <b>APPROVED</b> indicates that the associated CNAME has a valid ICP recordal number. Multiple CNAMEs can be associated with a distribution, and CNAMEs can correspond to different ICP recordals. To be marked as APPROVED, that is, valid to use with China region, a CNAME must have one ICP recordal number associated with it.</p> </li> <li> <p> <b>SUSPENDED</b> indicates that the associated CNAME does not have a valid ICP recordal number.</p> </li> <li> <p> <b>PENDING</b> indicates that CloudFront can't determine the ICP recordal status of the CNAME associated with the distribution because there was an error in trying to determine the status. You can try again to see if the error is resolved in which case CloudFront returns an APPROVED or SUSPENDED status.</p> </li> </ul>",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions. The status is returned in the CloudFront response; you can\'t configure it yourself.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'AliasICPRecordal' }),
)

export type AliasICPRecordal = v.InferOutput<typeof AliasICPRecordalSchema>

export const AliasICPRecordalsSchema = v.pipe(
  v.array(v.intersect([AliasICPRecordalSchema, v.any()])),
  v.metadata({ ref: 'AliasICPRecordals' }),
)

export type AliasICPRecordals = v.InferOutput<typeof AliasICPRecordalsSchema>

export const DistributionSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("The distribution's identifier. For example: <code>E1U5RQF7T870K0</code>."),
        ),
      ]),
      ARN: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description("The distribution's Amazon Resource Name (ARN).")),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The distribution's status. When the status is <code>Deployed</code>, the distribution's information is fully propagated to all CloudFront edge locations.",
          ),
        ),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the distribution was last modified.'),
        ),
      ]),
      InProgressInvalidationBatches: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of invalidation batches currently in progress.')),
      ]),
      DomainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The distribution's CloudFront domain name. For example: <code>d111111abcdef8.cloudfront.net</code>.",
          ),
        ),
      ]),
      ActiveTrustedSigners: v.optional(
        v.intersect([
          ActiveTrustedSignersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<important> <p>We recommend using <code>TrustedKeyGroups</code> instead of <code>TrustedSigners</code>.</p> </important> <p>This field contains a list of Amazon Web Services account IDs and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs or signed cookies.</p>',
            ),
          ),
        ]),
      ),
      ActiveTrustedKeyGroups: v.optional(
        v.intersect([
          ActiveTrustedKeyGroupsSchema,
          v.pipe(
            v.any(),
            v.description(
              'This field contains a list of key groups and the public keys in each key group that CloudFront can use to verify the signatures of signed URLs or signed cookies.',
            ),
          ),
        ]),
      ),
      DistributionConfig: v.intersect([
        DistributionConfigSchema,
        v.pipe(v.any(), v.description("The distribution's configuration.")),
      ]),
      AliasICPRecordals: v.optional(
        v.intersect([
          AliasICPRecordalsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A distribution tells CloudFront where you want content to be delivered from, and the details about how to track and manage content delivery.',
    ),
  ),
  v.metadata({ ref: 'Distribution' }),
)

export type Distribution = v.InferOutput<typeof DistributionSchema>

export const CopyDistributionResultSchema = v.pipe(
  v.partial(v.object({ Distribution: DistributionSchema })),
  v.metadata({ ref: 'CopyDistributionResult' }),
)

export type CopyDistributionResult = v.InferOutput<typeof CopyDistributionResultSchema>

export const CNAMEAlreadyExistsSchema = v.pipe(v.any(), v.metadata({ ref: 'CNAMEAlreadyExists' }))

export type CNAMEAlreadyExists = v.InferOutput<typeof CNAMEAlreadyExistsSchema>

export const DistributionAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DistributionAlreadyExists' }),
)

export type DistributionAlreadyExists = v.InferOutput<typeof DistributionAlreadyExistsSchema>

export const InvalidOriginSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidOrigin' }))

export type InvalidOrigin = v.InferOutput<typeof InvalidOriginSchema>

export const InvalidOriginAccessIdentitySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidOriginAccessIdentity' }),
)

export type InvalidOriginAccessIdentity = v.InferOutput<typeof InvalidOriginAccessIdentitySchema>

export const InvalidOriginAccessControlSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidOriginAccessControl' }),
)

export type InvalidOriginAccessControl = v.InferOutput<typeof InvalidOriginAccessControlSchema>

export const InvalidIfMatchVersionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidIfMatchVersion' }),
)

export type InvalidIfMatchVersion = v.InferOutput<typeof InvalidIfMatchVersionSchema>

export const PreconditionFailedSchema = v.pipe(v.any(), v.metadata({ ref: 'PreconditionFailed' }))

export type PreconditionFailed = v.InferOutput<typeof PreconditionFailedSchema>

export const TooManyTrustedSignersSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyTrustedSigners' }),
)

export type TooManyTrustedSigners = v.InferOutput<typeof TooManyTrustedSignersSchema>

export const TrustedSignerDoesNotExistSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TrustedSignerDoesNotExist' }),
)

export type TrustedSignerDoesNotExist = v.InferOutput<typeof TrustedSignerDoesNotExistSchema>

export const InvalidViewerCertificateSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidViewerCertificate' }),
)

export type InvalidViewerCertificate = v.InferOutput<typeof InvalidViewerCertificateSchema>

export const InvalidMinimumProtocolVersionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidMinimumProtocolVersion' }),
)

export type InvalidMinimumProtocolVersion = v.InferOutput<
  typeof InvalidMinimumProtocolVersionSchema
>

export const MissingBodySchema = v.pipe(v.any(), v.metadata({ ref: 'MissingBody' }))

export type MissingBody = v.InferOutput<typeof MissingBodySchema>

export const TooManyDistributionsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyDistributions' }),
)

export type TooManyDistributions = v.InferOutput<typeof TooManyDistributionsSchema>

export const InvalidDefaultRootObjectSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDefaultRootObject' }),
)

export type InvalidDefaultRootObject = v.InferOutput<typeof InvalidDefaultRootObjectSchema>

export const InvalidRelativePathSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidRelativePath' }))

export type InvalidRelativePath = v.InferOutput<typeof InvalidRelativePathSchema>

export const InvalidErrorCodeSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidErrorCode' }))

export type InvalidErrorCode = v.InferOutput<typeof InvalidErrorCodeSchema>

export const InvalidResponseCodeSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidResponseCode' }))

export type InvalidResponseCode = v.InferOutput<typeof InvalidResponseCodeSchema>

export const InvalidRequiredProtocolSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidRequiredProtocol' }),
)

export type InvalidRequiredProtocol = v.InferOutput<typeof InvalidRequiredProtocolSchema>

export const NoSuchOriginSchema = v.pipe(v.any(), v.metadata({ ref: 'NoSuchOrigin' }))

export type NoSuchOrigin = v.InferOutput<typeof NoSuchOriginSchema>

export const TooManyOriginsSchema = v.pipe(v.any(), v.metadata({ ref: 'TooManyOrigins' }))

export type TooManyOrigins = v.InferOutput<typeof TooManyOriginsSchema>

export const TooManyOriginGroupsPerDistributionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyOriginGroupsPerDistribution' }),
)

export type TooManyOriginGroupsPerDistribution = v.InferOutput<
  typeof TooManyOriginGroupsPerDistributionSchema
>

export const TooManyCacheBehaviorsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyCacheBehaviors' }),
)

export type TooManyCacheBehaviors = v.InferOutput<typeof TooManyCacheBehaviorsSchema>

export const TooManyCookieNamesInWhiteListSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyCookieNamesInWhiteList' }),
)

export type TooManyCookieNamesInWhiteList = v.InferOutput<
  typeof TooManyCookieNamesInWhiteListSchema
>

export const InvalidForwardCookiesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidForwardCookies' }),
)

export type InvalidForwardCookies = v.InferOutput<typeof InvalidForwardCookiesSchema>

export const TooManyHeadersInForwardedValuesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyHeadersInForwardedValues' }),
)

export type TooManyHeadersInForwardedValues = v.InferOutput<
  typeof TooManyHeadersInForwardedValuesSchema
>

export const InvalidHeadersForS3OriginSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidHeadersForS3Origin' }),
)

export type InvalidHeadersForS3Origin = v.InferOutput<typeof InvalidHeadersForS3OriginSchema>

export const InconsistentQuantitiesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InconsistentQuantities' }),
)

export type InconsistentQuantities = v.InferOutput<typeof InconsistentQuantitiesSchema>

export const TooManyCertificatesSchema = v.pipe(v.any(), v.metadata({ ref: 'TooManyCertificates' }))

export type TooManyCertificates = v.InferOutput<typeof TooManyCertificatesSchema>

export const InvalidLocationCodeSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidLocationCode' }))

export type InvalidLocationCode = v.InferOutput<typeof InvalidLocationCodeSchema>

export const InvalidGeoRestrictionParameterSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidGeoRestrictionParameter' }),
)

export type InvalidGeoRestrictionParameter = v.InferOutput<
  typeof InvalidGeoRestrictionParameterSchema
>

export const InvalidProtocolSettingsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidProtocolSettings' }),
)

export type InvalidProtocolSettings = v.InferOutput<typeof InvalidProtocolSettingsSchema>

export const InvalidTTLOrderSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidTTLOrder' }))

export type InvalidTTLOrder = v.InferOutput<typeof InvalidTTLOrderSchema>

export const InvalidWebACLIdSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidWebACLId' }))

export type InvalidWebACLId = v.InferOutput<typeof InvalidWebACLIdSchema>

export const TooManyOriginCustomHeadersSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyOriginCustomHeaders' }),
)

export type TooManyOriginCustomHeaders = v.InferOutput<typeof TooManyOriginCustomHeadersSchema>

export const TooManyQueryStringParametersSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyQueryStringParameters' }),
)

export type TooManyQueryStringParameters = v.InferOutput<typeof TooManyQueryStringParametersSchema>

export const InvalidQueryStringParametersSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidQueryStringParameters' }),
)

export type InvalidQueryStringParameters = v.InferOutput<typeof InvalidQueryStringParametersSchema>

export const TooManyDistributionsWithLambdaAssociationsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyDistributionsWithLambdaAssociations' }),
)

export type TooManyDistributionsWithLambdaAssociations = v.InferOutput<
  typeof TooManyDistributionsWithLambdaAssociationsSchema
>

export const TooManyDistributionsWithSingleFunctionARNSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyDistributionsWithSingleFunctionARN' }),
)

export type TooManyDistributionsWithSingleFunctionARN = v.InferOutput<
  typeof TooManyDistributionsWithSingleFunctionARNSchema
>

export const TooManyLambdaFunctionAssociationsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyLambdaFunctionAssociations' }),
)

export type TooManyLambdaFunctionAssociations = v.InferOutput<
  typeof TooManyLambdaFunctionAssociationsSchema
>

export const InvalidLambdaFunctionAssociationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidLambdaFunctionAssociation' }),
)

export type InvalidLambdaFunctionAssociation = v.InferOutput<
  typeof InvalidLambdaFunctionAssociationSchema
>

export const TooManyDistributionsWithFunctionAssociationsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyDistributionsWithFunctionAssociations' }),
)

export type TooManyDistributionsWithFunctionAssociations = v.InferOutput<
  typeof TooManyDistributionsWithFunctionAssociationsSchema
>

export const TooManyFunctionAssociationsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyFunctionAssociations' }),
)

export type TooManyFunctionAssociations = v.InferOutput<typeof TooManyFunctionAssociationsSchema>

export const InvalidFunctionAssociationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidFunctionAssociation' }),
)

export type InvalidFunctionAssociation = v.InferOutput<typeof InvalidFunctionAssociationSchema>

export const InvalidOriginReadTimeoutSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidOriginReadTimeout' }),
)

export type InvalidOriginReadTimeout = v.InferOutput<typeof InvalidOriginReadTimeoutSchema>

export const InvalidOriginKeepaliveTimeoutSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidOriginKeepaliveTimeout' }),
)

export type InvalidOriginKeepaliveTimeout = v.InferOutput<
  typeof InvalidOriginKeepaliveTimeoutSchema
>

export const NoSuchFieldLevelEncryptionConfigSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchFieldLevelEncryptionConfig' }),
)

export type NoSuchFieldLevelEncryptionConfig = v.InferOutput<
  typeof NoSuchFieldLevelEncryptionConfigSchema
>

export const IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior' }),
)

export type IllegalFieldLevelEncryptionConfigAssociationWithCacheBehavior = v.InferOutput<
  typeof IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema
>

export const TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyDistributionsAssociatedToFieldLevelEncryptionConfig' }),
)

export type TooManyDistributionsAssociatedToFieldLevelEncryptionConfig = v.InferOutput<
  typeof TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema
>

export const NoSuchCachePolicySchema = v.pipe(v.any(), v.metadata({ ref: 'NoSuchCachePolicy' }))

export type NoSuchCachePolicy = v.InferOutput<typeof NoSuchCachePolicySchema>

export const TooManyDistributionsAssociatedToCachePolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyDistributionsAssociatedToCachePolicy' }),
)

export type TooManyDistributionsAssociatedToCachePolicy = v.InferOutput<
  typeof TooManyDistributionsAssociatedToCachePolicySchema
>

export const TooManyDistributionsAssociatedToOriginAccessControlSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyDistributionsAssociatedToOriginAccessControl' }),
)

export type TooManyDistributionsAssociatedToOriginAccessControl = v.InferOutput<
  typeof TooManyDistributionsAssociatedToOriginAccessControlSchema
>

export const NoSuchResponseHeadersPolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchResponseHeadersPolicy' }),
)

export type NoSuchResponseHeadersPolicy = v.InferOutput<typeof NoSuchResponseHeadersPolicySchema>

export const TooManyDistributionsAssociatedToResponseHeadersPolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyDistributionsAssociatedToResponseHeadersPolicy' }),
)

export type TooManyDistributionsAssociatedToResponseHeadersPolicy = v.InferOutput<
  typeof TooManyDistributionsAssociatedToResponseHeadersPolicySchema
>

export const NoSuchOriginRequestPolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchOriginRequestPolicy' }),
)

export type NoSuchOriginRequestPolicy = v.InferOutput<typeof NoSuchOriginRequestPolicySchema>

export const TooManyDistributionsAssociatedToOriginRequestPolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyDistributionsAssociatedToOriginRequestPolicy' }),
)

export type TooManyDistributionsAssociatedToOriginRequestPolicy = v.InferOutput<
  typeof TooManyDistributionsAssociatedToOriginRequestPolicySchema
>

export const TooManyDistributionsAssociatedToKeyGroupSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyDistributionsAssociatedToKeyGroup' }),
)

export type TooManyDistributionsAssociatedToKeyGroup = v.InferOutput<
  typeof TooManyDistributionsAssociatedToKeyGroupSchema
>

export const TooManyKeyGroupsAssociatedToDistributionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyKeyGroupsAssociatedToDistribution' }),
)

export type TooManyKeyGroupsAssociatedToDistribution = v.InferOutput<
  typeof TooManyKeyGroupsAssociatedToDistributionSchema
>

export const TrustedKeyGroupDoesNotExistSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TrustedKeyGroupDoesNotExist' }),
)

export type TrustedKeyGroupDoesNotExist = v.InferOutput<typeof TrustedKeyGroupDoesNotExistSchema>

export const NoSuchRealtimeLogConfigSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchRealtimeLogConfig' }),
)

export type NoSuchRealtimeLogConfig = v.InferOutput<typeof NoSuchRealtimeLogConfigSchema>

export const RealtimeLogConfigOwnerMismatchSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RealtimeLogConfigOwnerMismatch' }),
)

export type RealtimeLogConfigOwnerMismatch = v.InferOutput<
  typeof RealtimeLogConfigOwnerMismatchSchema
>

export const CachePolicyHeaderBehaviorSchema = v.pipe(
  v.picklist(['none', 'whitelist']),
  v.metadata({ ref: 'CachePolicyHeaderBehavior' }),
)

export type CachePolicyHeaderBehavior = v.InferOutput<typeof CachePolicyHeaderBehaviorSchema>

export const CachePolicyHeadersConfigSchema = v.pipe(
  v.pipe(
    v.object({
      HeaderBehavior: v.intersect([
        CachePolicyHeaderBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether any HTTP headers are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No HTTP headers are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any headers that are listed in an <code>OriginRequestPolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the HTTP headers that are listed in the <code>Headers</code> type are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> </ul>',
          ),
        ),
      ]),
      Headers: v.optional(HeadersSchema),
    }),
    v.description(
      'An object that determines whether any HTTP headers (and if so, which headers) are included in the cache key and in requests that CloudFront sends to the origin.',
    ),
  ),
  v.metadata({ ref: 'CachePolicyHeadersConfig' }),
)

export type CachePolicyHeadersConfig = v.InferOutput<typeof CachePolicyHeadersConfigSchema>

export const CachePolicyCookieBehaviorSchema = v.pipe(
  v.picklist(['none', 'whitelist', 'allExcept', 'all']),
  v.metadata({ ref: 'CachePolicyCookieBehavior' }),
)

export type CachePolicyCookieBehavior = v.InferOutput<typeof CachePolicyCookieBehaviorSchema>

export const CachePolicyCookiesConfigSchema = v.pipe(
  v.pipe(
    v.object({
      CookieBehavior: v.intersect([
        CachePolicyCookieBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether any cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No cookies in viewer requests are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any cookies that are listed in an <code>OriginRequestPolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the cookies in viewer requests that are listed in the <code>CookieNames</code> type are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those that are listed in the <code>CookieNames</code> type, which are not included.</p> </li> <li> <p> <code>all</code> – All cookies in viewer requests are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> </ul>',
          ),
        ),
      ]),
      Cookies: v.optional(CookieNamesSchema),
    }),
    v.description(
      'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in the cache key and in requests that CloudFront sends to the origin.',
    ),
  ),
  v.metadata({ ref: 'CachePolicyCookiesConfig' }),
)

export type CachePolicyCookiesConfig = v.InferOutput<typeof CachePolicyCookiesConfigSchema>

export const CachePolicyQueryStringBehaviorSchema = v.pipe(
  v.picklist(['none', 'whitelist', 'allExcept', 'all']),
  v.metadata({ ref: 'CachePolicyQueryStringBehavior' }),
)

export type CachePolicyQueryStringBehavior = v.InferOutput<
  typeof CachePolicyQueryStringBehaviorSchema
>

export const QueryStringNamesListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'QueryStringNamesList' }),
)

export type QueryStringNamesList = v.InferOutput<typeof QueryStringNamesListSchema>

export const QueryStringNamesSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of query string names in the <code>Items</code> list.'),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          QueryStringNamesListSchema,
          v.pipe(v.any(), v.description('A list of query string names.')),
        ]),
      ),
    }),
    v.description('Contains a list of query string names.'),
  ),
  v.metadata({ ref: 'QueryStringNames' }),
)

export type QueryStringNames = v.InferOutput<typeof QueryStringNamesSchema>

export const CachePolicyQueryStringsConfigSchema = v.pipe(
  v.pipe(
    v.object({
      QueryStringBehavior: v.intersect([
        CachePolicyQueryStringBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether any URL query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No query strings in viewer requests are included in the cache key or in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any query strings that are listed in an <code>OriginRequestPolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the query strings in viewer requests that are listed in the <code>QueryStringNames</code> type are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin, <i> <b>except</b> </i> those that are listed in the <code>QueryStringNames</code> type, which are not included.</p> </li> <li> <p> <code>all</code> – All query strings in viewer requests are included in the cache key and in requests that CloudFront sends to the origin.</p> </li> </ul>',
          ),
        ),
      ]),
      QueryStrings: v.optional(
        v.intersect([
          QueryStringNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains the specific query strings in viewer requests that either <i> <b>are</b> </i> or <i> <b>are not</b> </i> included in the cache key and in requests that CloudFront sends to the origin. The behavior depends on whether the <code>QueryStringBehavior</code> field in the <code>CachePolicyQueryStringsConfig</code> type is set to <code>whitelist</code> (the listed query strings <i> <b>are</b> </i> included) or <code>allExcept</code> (the listed query strings <i> <b>are not</b> </i> included, but all other query strings are).',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in the cache key and in requests that CloudFront sends to the origin.',
    ),
  ),
  v.metadata({ ref: 'CachePolicyQueryStringsConfig' }),
)

export type CachePolicyQueryStringsConfig = v.InferOutput<
  typeof CachePolicyQueryStringsConfigSchema
>

export const ParametersInCacheKeyAndForwardedToOriginSchema = v.pipe(
  v.pipe(
    v.object({
      EnableAcceptEncodingGzip: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A flag that can affect whether the <code>Accept-Encoding</code> HTTP header is included in the cache key and included in requests that CloudFront sends to the origin.</p> <p>This field is related to the <code>EnableAcceptEncodingBrotli</code> field. If one or both of these fields is <code>true</code> <i>and</i> the viewer request includes the <code>Accept-Encoding</code> header, then CloudFront does the following:</p> <ul> <li> <p>Normalizes the value of the viewer's <code>Accept-Encoding</code> header</p> </li> <li> <p>Includes the normalized header in the cache key</p> </li> <li> <p>Includes the normalized header in the request to the origin, if a request is necessary</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects\">Compression support</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you set this value to <code>true</code>, and this cache behavior also has an origin request policy attached, do not include the <code>Accept-Encoding</code> header in the origin request policy. CloudFront always includes the <code>Accept-Encoding</code> header in origin requests when the value of this field is <code>true</code>, so including this header in an origin request policy has no effect.</p> <p>If both of these fields are <code>false</code>, then CloudFront treats the <code>Accept-Encoding</code> header the same as any other HTTP header in the viewer request. By default, it's not included in the cache key and it's not included in origin requests. In this case, you can manually add <code>Accept-Encoding</code> to the headers whitelist like any other HTTP header.</p>",
          ),
        ),
      ]),
      EnableAcceptEncodingBrotli: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>A flag that can affect whether the <code>Accept-Encoding</code> HTTP header is included in the cache key and included in requests that CloudFront sends to the origin.</p> <p>This field is related to the <code>EnableAcceptEncodingGzip</code> field. If one or both of these fields is <code>true</code> <i>and</i> the viewer request includes the <code>Accept-Encoding</code> header, then CloudFront does the following:</p> <ul> <li> <p>Normalizes the value of the viewer's <code>Accept-Encoding</code> header</p> </li> <li> <p>Includes the normalized header in the cache key</p> </li> <li> <p>Includes the normalized header in the request to the origin, if a request is necessary</p> </li> </ul> <p>For more information, see <a href=\"https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-policy-compressed-objects\">Compression support</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you set this value to <code>true</code>, and this cache behavior also has an origin request policy attached, do not include the <code>Accept-Encoding</code> header in the origin request policy. CloudFront always includes the <code>Accept-Encoding</code> header in origin requests when the value of this field is <code>true</code>, so including this header in an origin request policy has no effect.</p> <p>If both of these fields are <code>false</code>, then CloudFront treats the <code>Accept-Encoding</code> header the same as any other HTTP header in the viewer request. By default, it's not included in the cache key and it's not included in origin requests. In this case, you can manually add <code>Accept-Encoding</code> to the headers whitelist like any other HTTP header.</p>",
            ),
          ),
        ]),
      ),
      HeadersConfig: v.intersect([
        CachePolicyHeadersConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that determines whether any HTTP headers (and if so, which headers) are included in the cache key and in requests that CloudFront sends to the origin.',
          ),
        ),
      ]),
      CookiesConfig: v.intersect([
        CachePolicyCookiesConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in the cache key and in requests that CloudFront sends to the origin.',
          ),
        ),
      ]),
      QueryStringsConfig: v.intersect([
        CachePolicyQueryStringsConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in the cache key and in requests that CloudFront sends to the origin.',
          ),
        ),
      ]),
    }),
    v.description(
      "<p>This object determines the values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find an object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
    ),
  ),
  v.metadata({ ref: 'ParametersInCacheKeyAndForwardedToOrigin' }),
)

export type ParametersInCacheKeyAndForwardedToOrigin = v.InferOutput<
  typeof ParametersInCacheKeyAndForwardedToOriginSchema
>

export const CachePolicyConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Comment: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A comment to describe the cache policy. The comment cannot be longer than 128 characters.',
            ),
          ),
        ]),
      ),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique name to identify the cache policy.')),
      ]),
      DefaultTTL: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The default amount of time, in seconds, that you want objects to stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. CloudFront uses this value as the object\'s time to live (TTL) only when the origin does <i>not</i> send <code>Cache-Control</code> or <code>Expires</code> headers with the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default value for this field is 86400 seconds (one day). If the value of <code>MinTTL</code> is more than 86400 seconds, then the default value for this field is the same as the value of <code>MinTTL</code>.</p>',
            ),
          ),
        ]),
      ),
      MaxTTL: v.optional(
        v.intersect([
          LongSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The maximum amount of time, in seconds, that objects stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. CloudFront uses this value only when the origin sends <code>Cache-Control</code> or <code>Expires</code> headers with the object. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>The default value for this field is 31536000 seconds (one year). If the value of <code>MinTTL</code> or <code>DefaultTTL</code> is more than 31536000 seconds, then the default value for this field is the same as the value of <code>DefaultTTL</code>.</p>',
            ),
          ),
        ]),
      ),
      MinTTL: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The minimum amount of time, in seconds, that you want objects to stay in the CloudFront cache before CloudFront sends another request to the origin to see if the object has been updated. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html">Managing How Long Content Stays in an Edge Cache (Expiration)</a> in the <i>Amazon CloudFront Developer Guide</i>.',
          ),
        ),
      ]),
      ParametersInCacheKeyAndForwardedToOrigin: v.optional(
        v.intersect([
          ParametersInCacheKeyAndForwardedToOriginSchema,
          v.pipe(
            v.any(),
            v.description(
              'The HTTP headers, cookies, and URL query strings to include in the cache key. The values included in the cache key are also included in requests that CloudFront sends to the origin.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      "<p>A cache policy configuration.</p> <p>This configuration determines the following:</p> <ul> <li> <p>The values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> </li> <li> <p>The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.</p> </li> </ul> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find a valid object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
    ),
  ),
  v.metadata({ ref: 'CachePolicyConfig' }),
)

export type CachePolicyConfig = v.InferOutput<typeof CachePolicyConfigSchema>

export const CachePolicySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the cache policy.')),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the cache policy was last modified.'),
        ),
      ]),
      CachePolicyConfig: v.intersect([
        CachePolicyConfigSchema,
        v.pipe(v.any(), v.description('The cache policy configuration.')),
      ]),
    }),
    v.description(
      "<p>A cache policy.</p> <p>When it's attached to a cache behavior, the cache policy determines the following:</p> <ul> <li> <p>The values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> </li> <li> <p>The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.</p> </li> </ul> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find a valid object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
    ),
  ),
  v.metadata({ ref: 'CachePolicy' }),
)

export type CachePolicy = v.InferOutput<typeof CachePolicySchema>

export const CreateCachePolicyResultSchema = v.pipe(
  v.partial(
    v.object({
      CachePolicy: v.intersect([
        CachePolicySchema,
        v.pipe(v.any(), v.description('A cache policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCachePolicyResult' }),
)

export type CreateCachePolicyResult = v.InferOutput<typeof CreateCachePolicyResultSchema>

export const CachePolicyAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CachePolicyAlreadyExists' }),
)

export type CachePolicyAlreadyExists = v.InferOutput<typeof CachePolicyAlreadyExistsSchema>

export const TooManyCachePoliciesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyCachePolicies' }),
)

export type TooManyCachePolicies = v.InferOutput<typeof TooManyCachePoliciesSchema>

export const TooManyHeadersInCachePolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyHeadersInCachePolicy' }),
)

export type TooManyHeadersInCachePolicy = v.InferOutput<typeof TooManyHeadersInCachePolicySchema>

export const TooManyCookiesInCachePolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyCookiesInCachePolicy' }),
)

export type TooManyCookiesInCachePolicy = v.InferOutput<typeof TooManyCookiesInCachePolicySchema>

export const TooManyQueryStringsInCachePolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyQueryStringsInCachePolicy' }),
)

export type TooManyQueryStringsInCachePolicy = v.InferOutput<
  typeof TooManyQueryStringsInCachePolicySchema
>

export const CloudFrontOriginAccessIdentityConfigSchema = v.pipe(
  v.pipe(
    v.object({
      CallerReference: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A unique value (for example, a date-time stamp) that ensures that the request can't be replayed.</p> <p>If the value of <code>CallerReference</code> is new (regardless of the content of the <code>CloudFrontOriginAccessIdentityConfig</code> object), a new origin access identity is created.</p> <p>If the <code>CallerReference</code> is a value already sent in a previous identity request, and the content of the <code>CloudFrontOriginAccessIdentityConfig</code> is identical to the original request (ignoring white space), the response includes the same information returned to the original request.</p> <p>If the <code>CallerReference</code> is a value you already sent in a previous request to create an identity, but the content of the <code>CloudFrontOriginAccessIdentityConfig</code> is different from the original request, CloudFront returns a <code>CloudFrontOriginAccessIdentityAlreadyExists</code> error. </p>",
          ),
        ),
      ]),
      Comment: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A comment to describe the origin access identity. The comment cannot be longer than 128 characters.',
          ),
        ),
      ]),
    }),
    v.description(
      'Origin access identity configuration. Send a <code>GET</code> request to the <code>/<i>CloudFront API version</i>/CloudFront/identity ID/config</code> resource.',
    ),
  ),
  v.metadata({ ref: 'CloudFrontOriginAccessIdentityConfig' }),
)

export type CloudFrontOriginAccessIdentityConfig = v.InferOutput<
  typeof CloudFrontOriginAccessIdentityConfigSchema
>

export const CloudFrontOriginAccessIdentitySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID for the origin access identity, for example, <code>E74FTE3AJFJ256A</code>. ',
          ),
        ),
      ]),
      S3CanonicalUserId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 canonical user ID for the origin access identity, used when giving the origin access identity read permission to an object in Amazon S3.',
          ),
        ),
      ]),
      CloudFrontOriginAccessIdentityConfig: v.optional(
        v.intersect([
          CloudFrontOriginAccessIdentityConfigSchema,
          v.pipe(v.any(), v.description('The current configuration information for the identity.')),
        ]),
      ),
    }),
    v.description('CloudFront origin access identity.'),
  ),
  v.metadata({ ref: 'CloudFrontOriginAccessIdentity' }),
)

export type CloudFrontOriginAccessIdentity = v.InferOutput<
  typeof CloudFrontOriginAccessIdentitySchema
>

export const CreateCloudFrontOriginAccessIdentityResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudFrontOriginAccessIdentity: v.intersect([
          CloudFrontOriginAccessIdentitySchema,
          v.pipe(v.any(), v.description("The origin access identity's information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'CreateCloudFrontOriginAccessIdentityResult' }),
)

export type CreateCloudFrontOriginAccessIdentityResult = v.InferOutput<
  typeof CreateCloudFrontOriginAccessIdentityResultSchema
>

export const CloudFrontOriginAccessIdentityAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CloudFrontOriginAccessIdentityAlreadyExists' }),
)

export type CloudFrontOriginAccessIdentityAlreadyExists = v.InferOutput<
  typeof CloudFrontOriginAccessIdentityAlreadyExistsSchema
>

export const TooManyCloudFrontOriginAccessIdentitiesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyCloudFrontOriginAccessIdentities' }),
)

export type TooManyCloudFrontOriginAccessIdentities = v.InferOutput<
  typeof TooManyCloudFrontOriginAccessIdentitiesSchema
>

export const StagingDistributionDnsNameListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'StagingDistributionDnsNameList' }),
)

export type StagingDistributionDnsNameList = v.InferOutput<
  typeof StagingDistributionDnsNameListSchema
>

export const StagingDistributionDnsNamesSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of CloudFront domain names in your staging distribution.'),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          StagingDistributionDnsNameListSchema,
          v.pipe(v.any(), v.description('The CloudFront domain name of the staging distribution.')),
        ]),
      ),
    }),
    v.description('The CloudFront domain name of the staging distribution.'),
  ),
  v.metadata({ ref: 'StagingDistributionDnsNames' }),
)

export type StagingDistributionDnsNames = v.InferOutput<typeof StagingDistributionDnsNamesSchema>

export const FloatSchema = v.pipe(
  v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
  v.metadata({ ref: 'float' }),
)

export type Float = v.InferOutput<typeof FloatSchema>

export const SessionStickinessConfigSchema = v.pipe(
  v.pipe(
    v.object({
      IdleTTL: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The amount of time after which you want sessions to cease if no requests are received. Allowed values are 300–3600 seconds (5–60 minutes).</p> <p>The value must be less than or equal to <code>MaximumTTL</code>.</p>',
          ),
        ),
      ]),
      MaximumTTL: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The maximum amount of time to consider requests from the viewer as being part of the same session. Allowed values are 300–3600 seconds (5–60 minutes).</p> <p>The value must be less than or equal to <code>IdleTTL</code>.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      "Session stickiness provides the ability to define multiple requests from a single viewer as a single session. This prevents the potentially inconsistent experience of sending some of a given user's requests to your staging distribution, while others are sent to your primary distribution. Define the session duration using TTL values.",
    ),
  ),
  v.metadata({ ref: 'SessionStickinessConfig' }),
)

export type SessionStickinessConfig = v.InferOutput<typeof SessionStickinessConfigSchema>

export const ContinuousDeploymentSingleWeightConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Weight: v.intersect([
        FloatSchema,
        v.pipe(
          v.any(),
          v.description(
            'The percentage of traffic to send to a staging distribution, expressed as a decimal number between 0 and .15.',
          ),
        ),
      ]),
      SessionStickinessConfig: v.optional(SessionStickinessConfigSchema),
    }),
    v.description('Contains the percentage of traffic to send to a staging distribution.'),
  ),
  v.metadata({ ref: 'ContinuousDeploymentSingleWeightConfig' }),
)

export type ContinuousDeploymentSingleWeightConfig = v.InferOutput<
  typeof ContinuousDeploymentSingleWeightConfigSchema
>

export const ContinuousDeploymentSingleHeaderConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Header: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The request header name that you want CloudFront to send to your staging distribution. The header must contain the prefix <code>aws-cf-cd-</code>.',
          ),
        ),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The request header value.')),
      ]),
    }),
    v.description(
      'This configuration determines which HTTP requests are sent to the staging distribution. If the HTTP request contains a header and value that matches what you specify here, the request is sent to the staging distribution. Otherwise the request is sent to the primary distribution.',
    ),
  ),
  v.metadata({ ref: 'ContinuousDeploymentSingleHeaderConfig' }),
)

export type ContinuousDeploymentSingleHeaderConfig = v.InferOutput<
  typeof ContinuousDeploymentSingleHeaderConfigSchema
>

export const ContinuousDeploymentPolicyTypeSchema = v.pipe(
  v.picklist(['SingleWeight', 'SingleHeader']),
  v.metadata({ ref: 'ContinuousDeploymentPolicyType' }),
)

export type ContinuousDeploymentPolicyType = v.InferOutput<
  typeof ContinuousDeploymentPolicyTypeSchema
>

export const TrafficConfigSchema = v.pipe(
  v.pipe(
    v.object({
      SingleWeightConfig: v.optional(
        v.intersect([
          ContinuousDeploymentSingleWeightConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains the percentage of traffic to send to the staging distribution.',
            ),
          ),
        ]),
      ),
      SingleHeaderConfig: v.optional(
        v.intersect([
          ContinuousDeploymentSingleHeaderConfigSchema,
          v.pipe(
            v.any(),
            v.description('Determines which HTTP requests are sent to the staging distribution.'),
          ),
        ]),
      ),
      Type: v.intersect([
        ContinuousDeploymentPolicyTypeSchema,
        v.pipe(v.any(), v.description('The type of traffic configuration.')),
      ]),
    }),
    v.description('The traffic configuration of your continuous deployment.'),
  ),
  v.metadata({ ref: 'TrafficConfig' }),
)

export type TrafficConfig = v.InferOutput<typeof TrafficConfigSchema>

export const ContinuousDeploymentPolicyConfigSchema = v.pipe(
  v.pipe(
    v.object({
      StagingDistributionDnsNames: v.intersect([
        StagingDistributionDnsNamesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The CloudFront domain name of the staging distribution. For example: <code>d111111abcdef8.cloudfront.net</code>.',
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean that indicates whether this continuous deployment policy is enabled (in effect). When this value is <code>true</code>, this policy is enabled and in effect. When this value is <code>false</code>, this policy is not enabled and has no effect.',
          ),
        ),
      ]),
      TrafficConfig: v.optional(
        v.intersect([
          TrafficConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains the parameters for routing production traffic from your primary to staging distributions.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains the configuration for a continuous deployment policy.'),
  ),
  v.metadata({ ref: 'ContinuousDeploymentPolicyConfig' }),
)

export type ContinuousDeploymentPolicyConfig = v.InferOutput<
  typeof ContinuousDeploymentPolicyConfigSchema
>

export const ContinuousDeploymentPolicySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the continuous deployment policy.')),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the continuous deployment policy was last modified.'),
        ),
      ]),
      ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfigSchema,
    }),
    v.description('A continuous deployment policy.'),
  ),
  v.metadata({ ref: 'ContinuousDeploymentPolicy' }),
)

export type ContinuousDeploymentPolicy = v.InferOutput<typeof ContinuousDeploymentPolicySchema>

export const CreateContinuousDeploymentPolicyResultSchema = v.pipe(
  v.partial(
    v.object({
      ContinuousDeploymentPolicy: v.intersect([
        ContinuousDeploymentPolicySchema,
        v.pipe(v.any(), v.description('A continuous deployment policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateContinuousDeploymentPolicyResult' }),
)

export type CreateContinuousDeploymentPolicyResult = v.InferOutput<
  typeof CreateContinuousDeploymentPolicyResultSchema
>

export const ContinuousDeploymentPolicyAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ContinuousDeploymentPolicyAlreadyExists' }),
)

export type ContinuousDeploymentPolicyAlreadyExists = v.InferOutput<
  typeof ContinuousDeploymentPolicyAlreadyExistsSchema
>

export const TooManyContinuousDeploymentPoliciesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyContinuousDeploymentPolicies' }),
)

export type TooManyContinuousDeploymentPolicies = v.InferOutput<
  typeof TooManyContinuousDeploymentPoliciesSchema
>

export const StagingDistributionInUseSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'StagingDistributionInUse' }),
)

export type StagingDistributionInUse = v.InferOutput<typeof StagingDistributionInUseSchema>

export const CreateDistributionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Distribution: v.intersect([
          DistributionSchema,
          v.pipe(v.any(), v.description("The distribution's information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'CreateDistributionResult' }),
)

export type CreateDistributionResult = v.InferOutput<typeof CreateDistributionResultSchema>

export const IllegalOriginAccessConfigurationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IllegalOriginAccessConfiguration' }),
)

export type IllegalOriginAccessConfiguration = v.InferOutput<
  typeof IllegalOriginAccessConfigurationSchema
>

export const ContinuousDeploymentPolicyInUseSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ContinuousDeploymentPolicyInUse' }),
)

export type ContinuousDeploymentPolicyInUse = v.InferOutput<
  typeof ContinuousDeploymentPolicyInUseSchema
>

export const NoSuchContinuousDeploymentPolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchContinuousDeploymentPolicy' }),
)

export type NoSuchContinuousDeploymentPolicy = v.InferOutput<
  typeof NoSuchContinuousDeploymentPolicySchema
>

export const InvalidDomainNameForOriginAccessControlSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidDomainNameForOriginAccessControl' }),
)

export type InvalidDomainNameForOriginAccessControl = v.InferOutput<
  typeof InvalidDomainNameForOriginAccessControlSchema
>

export const CreateDistributionWithTagsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Distribution: v.intersect([
          DistributionSchema,
          v.pipe(v.any(), v.description("The distribution's information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'CreateDistributionWithTagsResult' }),
)

export type CreateDistributionWithTagsResult = v.InferOutput<
  typeof CreateDistributionWithTagsResultSchema
>

export const TagKeySchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
      v.minCodePoints(1),
      v.maxCodePoints(128),
    ),
    v.description(
      '<p>A string that contains <code>Tag</code> key.</p> <p>The string length should be between 1 and 128 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
    ),
  ),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
    v.minCodePoints(0),
    v.maxCodePoints(256),
  ),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A string that contains <code>Tag</code> key.</p> <p>The string length should be between 1 and 128 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
          ),
        ),
      ]),
      Value: v.optional(
        v.intersect([
          TagValueSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A string that contains an optional <code>Tag</code> value.</p> <p>The string length should be between 0 and 256 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description('A complex type that contains <code>Tag</code> key and <code>Tag</code> value.'),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagListSchema = v.pipe(
  v.array(v.intersect([TagSchema, v.any()])),
  v.metadata({ ref: 'TagList' }),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const TagsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Items: v.intersect([
          TagListSchema,
          v.pipe(v.any(), v.description('A complex type that contains <code>Tag</code> elements.')),
        ]),
      }),
    ),
    v.description('A complex type that contains zero or more <code>Tag</code> elements.'),
  ),
  v.metadata({ ref: 'Tags' }),
)

export type Tags = v.InferOutput<typeof TagsSchema>

export const InvalidTaggingSchema = v.pipe(v.any(), v.metadata({ ref: 'InvalidTagging' }))

export type InvalidTagging = v.InferOutput<typeof InvalidTaggingSchema>

export const QueryArgProfileSchema = v.pipe(
  v.pipe(
    v.object({
      QueryArg: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'Query argument for field-level encryption query argument-profile mapping.',
          ),
        ),
      ]),
      ProfileId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'ID of profile to use for field-level encryption query argument-profile mapping',
          ),
        ),
      ]),
    }),
    v.description('Query argument-profile mapping for field-level encryption.'),
  ),
  v.metadata({ ref: 'QueryArgProfile' }),
)

export type QueryArgProfile = v.InferOutput<typeof QueryArgProfileSchema>

export const QueryArgProfileListSchema = v.pipe(
  v.array(v.intersect([QueryArgProfileSchema, v.any()])),
  v.metadata({ ref: 'QueryArgProfileList' }),
)

export type QueryArgProfileList = v.InferOutput<typeof QueryArgProfileListSchema>

export const QueryArgProfilesSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Number of profiles for query argument-profile mapping for field-level encryption.',
          ),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          QueryArgProfileListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Number of items for query argument-profile mapping for field-level encryption.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Query argument-profile mapping for field-level encryption.'),
  ),
  v.metadata({ ref: 'QueryArgProfiles' }),
)

export type QueryArgProfiles = v.InferOutput<typeof QueryArgProfilesSchema>

export const QueryArgProfileConfigSchema = v.pipe(
  v.pipe(
    v.object({
      ForwardWhenQueryArgProfileIsUnknown: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Flag to set if you want a request to be forwarded to the origin even if the profile specified by the field-level encryption query argument, fle-profile, is unknown.',
          ),
        ),
      ]),
      QueryArgProfiles: v.optional(
        v.intersect([
          QueryArgProfilesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Profiles specified for query argument-profile mapping for field-level encryption.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Configuration for query argument-profile mapping for field-level encryption.'),
  ),
  v.metadata({ ref: 'QueryArgProfileConfig' }),
)

export type QueryArgProfileConfig = v.InferOutput<typeof QueryArgProfileConfigSchema>

export const FormatSchema = v.pipe(v.literal('URLEncoded'), v.metadata({ ref: 'Format' }))

export type Format = v.InferOutput<typeof FormatSchema>

export const ContentTypeProfileSchema = v.pipe(
  v.pipe(
    v.object({
      Format: v.intersect([
        FormatSchema,
        v.pipe(
          v.any(),
          v.description('The format for a field-level encryption content type-profile mapping.'),
        ),
      ]),
      ProfileId: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The profile ID for a field-level encryption content type-profile mapping.',
            ),
          ),
        ]),
      ),
      ContentType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The content type for a field-level encryption content type-profile mapping.',
          ),
        ),
      ]),
    }),
    v.description('A field-level encryption content type profile.'),
  ),
  v.metadata({ ref: 'ContentTypeProfile' }),
)

export type ContentTypeProfile = v.InferOutput<typeof ContentTypeProfileSchema>

export const ContentTypeProfileListSchema = v.pipe(
  v.array(v.intersect([ContentTypeProfileSchema, v.any()])),
  v.metadata({ ref: 'ContentTypeProfileList' }),
)

export type ContentTypeProfileList = v.InferOutput<typeof ContentTypeProfileListSchema>

export const ContentTypeProfilesSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of field-level encryption content type-profile mappings.'),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          ContentTypeProfileListSchema,
          v.pipe(
            v.any(),
            v.description('Items in a field-level encryption content type-profile mapping.'),
          ),
        ]),
      ),
    }),
    v.description('Field-level encryption content type-profile.'),
  ),
  v.metadata({ ref: 'ContentTypeProfiles' }),
)

export type ContentTypeProfiles = v.InferOutput<typeof ContentTypeProfilesSchema>

export const ContentTypeProfileConfigSchema = v.pipe(
  v.pipe(
    v.object({
      ForwardWhenContentTypeIsUnknown: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'The setting in a field-level encryption content type-profile mapping that specifies what to do when an unknown content type is provided for the profile. If true, content is forwarded without being encrypted when the content type is unknown. If false (the default), an error is returned when the content type is unknown.',
          ),
        ),
      ]),
      ContentTypeProfiles: v.optional(
        v.intersect([
          ContentTypeProfilesSchema,
          v.pipe(
            v.any(),
            v.description('The configuration for a field-level encryption content type-profile.'),
          ),
        ]),
      ),
    }),
    v.description('The configuration for a field-level encryption content type-profile mapping.'),
  ),
  v.metadata({ ref: 'ContentTypeProfileConfig' }),
)

export type ContentTypeProfileConfig = v.InferOutput<typeof ContentTypeProfileConfigSchema>

export const FieldLevelEncryptionConfigSchema = v.pipe(
  v.pipe(
    v.object({
      CallerReference: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("A unique number that ensures the request can't be replayed."),
        ),
      ]),
      Comment: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional comment about the configuration. The comment cannot be longer than 128 characters.',
            ),
          ),
        ]),
      ),
      QueryArgProfileConfig: v.optional(
        v.intersect([
          QueryArgProfileConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              "A complex data type that specifies when to forward content if a profile isn't found and the profile that can be provided as a query argument in a request.",
            ),
          ),
        ]),
      ),
      ContentTypeProfileConfig: v.optional(
        v.intersect([
          ContentTypeProfileConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              "A complex data type that specifies when to forward content if a content type isn't recognized and profiles to use as by default in a request if a query argument doesn't specify a profile to use.",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A complex data type that includes the profile configurations specified for field-level encryption.',
    ),
  ),
  v.metadata({ ref: 'FieldLevelEncryptionConfig' }),
)

export type FieldLevelEncryptionConfig = v.InferOutput<typeof FieldLevelEncryptionConfigSchema>

export const FieldLevelEncryptionSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The configuration ID for a field-level encryption configuration which includes a set of profiles that specify certain selected data fields to be encrypted by specific public keys.',
          ),
        ),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The last time the field-level encryption configuration was changed.'),
        ),
      ]),
      FieldLevelEncryptionConfig: v.intersect([
        FieldLevelEncryptionConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex data type that includes the profile configurations specified for field-level encryption.',
          ),
        ),
      ]),
    }),
    v.description(
      'A complex data type that includes the profile configurations and other options specified for field-level encryption.',
    ),
  ),
  v.metadata({ ref: 'FieldLevelEncryption' }),
)

export type FieldLevelEncryption = v.InferOutput<typeof FieldLevelEncryptionSchema>

export const CreateFieldLevelEncryptionConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      FieldLevelEncryption: v.intersect([
        FieldLevelEncryptionSchema,
        v.pipe(
          v.any(),
          v.description('Returned when you create a new field-level encryption configuration.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFieldLevelEncryptionConfigResult' }),
)

export type CreateFieldLevelEncryptionConfigResult = v.InferOutput<
  typeof CreateFieldLevelEncryptionConfigResultSchema
>

export const NoSuchFieldLevelEncryptionProfileSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchFieldLevelEncryptionProfile' }),
)

export type NoSuchFieldLevelEncryptionProfile = v.InferOutput<
  typeof NoSuchFieldLevelEncryptionProfileSchema
>

export const FieldLevelEncryptionConfigAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FieldLevelEncryptionConfigAlreadyExists' }),
)

export type FieldLevelEncryptionConfigAlreadyExists = v.InferOutput<
  typeof FieldLevelEncryptionConfigAlreadyExistsSchema
>

export const TooManyFieldLevelEncryptionConfigsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyFieldLevelEncryptionConfigs' }),
)

export type TooManyFieldLevelEncryptionConfigs = v.InferOutput<
  typeof TooManyFieldLevelEncryptionConfigsSchema
>

export const TooManyFieldLevelEncryptionQueryArgProfilesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyFieldLevelEncryptionQueryArgProfiles' }),
)

export type TooManyFieldLevelEncryptionQueryArgProfiles = v.InferOutput<
  typeof TooManyFieldLevelEncryptionQueryArgProfilesSchema
>

export const TooManyFieldLevelEncryptionContentTypeProfilesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyFieldLevelEncryptionContentTypeProfiles' }),
)

export type TooManyFieldLevelEncryptionContentTypeProfiles = v.InferOutput<
  typeof TooManyFieldLevelEncryptionContentTypeProfilesSchema
>

export const QueryArgProfileEmptySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'QueryArgProfileEmpty' }),
)

export type QueryArgProfileEmpty = v.InferOutput<typeof QueryArgProfileEmptySchema>

export const FieldPatternListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'FieldPatternList' }),
)

export type FieldPatternList = v.InferOutput<typeof FieldPatternListSchema>

export const FieldPatternsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of field-level encryption field patterns.')),
      ]),
      Items: v.optional(
        v.intersect([
          FieldPatternListSchema,
          v.pipe(v.any(), v.description('An array of the field-level encryption field patterns.')),
        ]),
      ),
    }),
    v.description(
      'A complex data type that includes the field patterns to match for field-level encryption.',
    ),
  ),
  v.metadata({ ref: 'FieldPatterns' }),
)

export type FieldPatterns = v.InferOutput<typeof FieldPatternsSchema>

export const EncryptionEntitySchema = v.pipe(
  v.pipe(
    v.object({
      PublicKeyId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The public key associated with a set of field-level encryption patterns, to be used when encrypting the fields that match the patterns.',
          ),
        ),
      ]),
      ProviderId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The provider associated with the public key being used for encryption. This value must also be provided with the private key for applications to be able to decrypt data.',
          ),
        ),
      ]),
      FieldPatterns: v.intersect([
        FieldPatternsSchema,
        v.pipe(
          v.any(),
          v.description(
            "Field patterns in a field-level encryption content type profile specify the fields that you want to be encrypted. You can provide the full field name, or any beginning characters followed by a wildcard (*). You can't overlap field patterns. For example, you can't have both ABC* and AB*. Note that field patterns are case-sensitive.",
          ),
        ),
      ]),
    }),
    v.description(
      'Complex data type for field-level encryption profiles that includes the encryption key and field pattern specifications.',
    ),
  ),
  v.metadata({ ref: 'EncryptionEntity' }),
)

export type EncryptionEntity = v.InferOutput<typeof EncryptionEntitySchema>

export const EncryptionEntityListSchema = v.pipe(
  v.array(v.intersect([EncryptionEntitySchema, v.any()])),
  v.metadata({ ref: 'EncryptionEntityList' }),
)

export type EncryptionEntityList = v.InferOutput<typeof EncryptionEntityListSchema>

export const EncryptionEntitiesSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'Number of field pattern items in a field-level encryption content type-profile mapping.',
          ),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          EncryptionEntityListSchema,
          v.pipe(
            v.any(),
            v.description(
              'An array of field patterns in a field-level encryption content type-profile mapping. ',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Complex data type for field-level encryption profiles that includes all of the encryption entities.',
    ),
  ),
  v.metadata({ ref: 'EncryptionEntities' }),
)

export type EncryptionEntities = v.InferOutput<typeof EncryptionEntitiesSchema>

export const FieldLevelEncryptionProfileConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Profile name for the field-level encryption profile.')),
      ]),
      CallerReference: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description("A unique number that ensures that the request can't be replayed."),
        ),
      ]),
      Comment: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional comment for the field-level encryption profile. The comment cannot be longer than 128 characters.',
            ),
          ),
        ]),
      ),
      EncryptionEntities: v.intersect([
        EncryptionEntitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex data type of encryption entities for the field-level encryption profile that include the public key ID, provider, and field patterns for specifying which fields to encrypt with this key.',
          ),
        ),
      ]),
    }),
    v.description('A complex data type of profiles for the field-level encryption.'),
  ),
  v.metadata({ ref: 'FieldLevelEncryptionProfileConfig' }),
)

export type FieldLevelEncryptionProfileConfig = v.InferOutput<
  typeof FieldLevelEncryptionProfileConfigSchema
>

export const FieldLevelEncryptionProfileSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID for a field-level encryption profile configuration which includes a set of profiles that specify certain selected data fields to be encrypted by specific public keys.',
          ),
        ),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The last time the field-level encryption profile was updated.'),
        ),
      ]),
      FieldLevelEncryptionProfileConfig: v.intersect([
        FieldLevelEncryptionProfileConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex data type that includes the profile name and the encryption entities for the field-level encryption profile.',
          ),
        ),
      ]),
    }),
    v.description('A complex data type for field-level encryption profiles.'),
  ),
  v.metadata({ ref: 'FieldLevelEncryptionProfile' }),
)

export type FieldLevelEncryptionProfile = v.InferOutput<typeof FieldLevelEncryptionProfileSchema>

export const CreateFieldLevelEncryptionProfileResultSchema = v.pipe(
  v.partial(
    v.object({
      FieldLevelEncryptionProfile: v.intersect([
        FieldLevelEncryptionProfileSchema,
        v.pipe(
          v.any(),
          v.description('Returned when you create a new field-level encryption profile.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFieldLevelEncryptionProfileResult' }),
)

export type CreateFieldLevelEncryptionProfileResult = v.InferOutput<
  typeof CreateFieldLevelEncryptionProfileResultSchema
>

export const NoSuchPublicKeySchema = v.pipe(v.any(), v.metadata({ ref: 'NoSuchPublicKey' }))

export type NoSuchPublicKey = v.InferOutput<typeof NoSuchPublicKeySchema>

export const FieldLevelEncryptionProfileAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FieldLevelEncryptionProfileAlreadyExists' }),
)

export type FieldLevelEncryptionProfileAlreadyExists = v.InferOutput<
  typeof FieldLevelEncryptionProfileAlreadyExistsSchema
>

export const FieldLevelEncryptionProfileSizeExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FieldLevelEncryptionProfileSizeExceeded' }),
)

export type FieldLevelEncryptionProfileSizeExceeded = v.InferOutput<
  typeof FieldLevelEncryptionProfileSizeExceededSchema
>

export const TooManyFieldLevelEncryptionProfilesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyFieldLevelEncryptionProfiles' }),
)

export type TooManyFieldLevelEncryptionProfiles = v.InferOutput<
  typeof TooManyFieldLevelEncryptionProfilesSchema
>

export const TooManyFieldLevelEncryptionEncryptionEntitiesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyFieldLevelEncryptionEncryptionEntities' }),
)

export type TooManyFieldLevelEncryptionEncryptionEntities = v.InferOutput<
  typeof TooManyFieldLevelEncryptionEncryptionEntitiesSchema
>

export const TooManyFieldLevelEncryptionFieldPatternsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyFieldLevelEncryptionFieldPatterns' }),
)

export type TooManyFieldLevelEncryptionFieldPatterns = v.InferOutput<
  typeof TooManyFieldLevelEncryptionFieldPatternsSchema
>

export const FunctionNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9-_]{1,64}$/), v.minCodePoints(1), v.maxCodePoints(64)),
  v.metadata({ ref: 'FunctionName' }),
)

export type FunctionName = v.InferOutput<typeof FunctionNameSchema>

export const FunctionRuntimeSchema = v.pipe(
  v.picklist(['cloudfront-js-1.0', 'cloudfront-js-2.0']),
  v.metadata({ ref: 'FunctionRuntime' }),
)

export type FunctionRuntime = v.InferOutput<typeof FunctionRuntimeSchema>

export const FunctionConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Comment: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A comment to describe the function.')),
      ]),
      Runtime: v.intersect([
        FunctionRuntimeSchema,
        v.pipe(v.any(), v.description("The function's runtime environment verion.")),
      ]),
    }),
    v.description('Contains configuration information about a CloudFront function.'),
  ),
  v.metadata({ ref: 'FunctionConfig' }),
)

export type FunctionConfig = v.InferOutput<typeof FunctionConfigSchema>

export const FunctionStageSchema = v.pipe(
  v.picklist(['DEVELOPMENT', 'LIVE']),
  v.metadata({ ref: 'FunctionStage' }),
)

export type FunctionStage = v.InferOutput<typeof FunctionStageSchema>

export const FunctionMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      FunctionARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the function. The ARN uniquely identifies the function.',
          ),
        ),
      ]),
      Stage: v.optional(
        v.intersect([
          FunctionStageSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>The stage that the function is in, either <code>DEVELOPMENT</code> or <code>LIVE</code>.</p> <p>When a function is in the <code>DEVELOPMENT</code> stage, you can test the function with <code>TestFunction</code>, and update it with <code>UpdateFunction</code>.</p> <p>When a function is in the <code>LIVE</code> stage, you can attach the function to a distribution's cache behavior, using the function's ARN.</p>",
            ),
          ),
        ]),
      ),
      CreatedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time when the function was created.')),
        ]),
      ),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the function was most recently updated.'),
        ),
      ]),
    }),
    v.description('Contains metadata about a CloudFront function.'),
  ),
  v.metadata({ ref: 'FunctionMetadata' }),
)

export type FunctionMetadata = v.InferOutput<typeof FunctionMetadataSchema>

export const FunctionSummarySchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        FunctionNameSchema,
        v.pipe(v.any(), v.description('The name of the CloudFront function.')),
      ]),
      Status: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('The status of the CloudFront function.')),
        ]),
      ),
      FunctionConfig: v.intersect([
        FunctionConfigSchema,
        v.pipe(
          v.any(),
          v.description('Contains configuration information about a CloudFront function.'),
        ),
      ]),
      FunctionMetadata: v.intersect([
        FunctionMetadataSchema,
        v.pipe(v.any(), v.description('Contains metadata about a CloudFront function.')),
      ]),
    }),
    v.description('Contains configuration information and metadata about a CloudFront function.'),
  ),
  v.metadata({ ref: 'FunctionSummary' }),
)

export type FunctionSummary = v.InferOutput<typeof FunctionSummarySchema>

export const CreateFunctionResultSchema = v.pipe(
  v.partial(
    v.object({
      FunctionSummary: v.intersect([
        FunctionSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains configuration information and metadata about a CloudFront function.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateFunctionResult' }),
)

export type CreateFunctionResult = v.InferOutput<typeof CreateFunctionResultSchema>

export const TooManyFunctionsSchema = v.pipe(v.any(), v.metadata({ ref: 'TooManyFunctions' }))

export type TooManyFunctions = v.InferOutput<typeof TooManyFunctionsSchema>

export const FunctionAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FunctionAlreadyExists' }),
)

export type FunctionAlreadyExists = v.InferOutput<typeof FunctionAlreadyExistsSchema>

export const FunctionSizeLimitExceededSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FunctionSizeLimitExceeded' }),
)

export type FunctionSizeLimitExceeded = v.InferOutput<typeof FunctionSizeLimitExceededSchema>

export const UnsupportedOperationSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'UnsupportedOperation' }),
)

export type UnsupportedOperation = v.InferOutput<typeof UnsupportedOperationSchema>

export const PathListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'PathList' }),
)

export type PathList = v.InferOutput<typeof PathListSchema>

export const PathsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of invalidation paths specified for the objects that you want to invalidate.',
          ),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          PathListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains a list of the paths that you want to invalidate.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A complex type that contains information about the objects that you want to invalidate. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html#invalidation-specifying-objects">Specifying the Objects to Invalidate</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'Paths' }),
)

export type Paths = v.InferOutput<typeof PathsSchema>

export const InvalidationBatchSchema = v.pipe(
  v.pipe(
    v.object({
      Paths: v.intersect([
        PathsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about the objects that you want to invalidate. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html#invalidation-specifying-objects">Specifying the Objects to Invalidate</a> in the <i>Amazon CloudFront Developer Guide</i>.',
          ),
        ),
      ]),
      CallerReference: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that you specify to uniquely identify an invalidation request. CloudFront uses the value to prevent you from accidentally resubmitting an identical request. Whenever you create a new invalidation request, you must specify a new value for <code>CallerReference</code> and change other values in the request as applicable. One way to ensure that the value of <code>CallerReference</code> is unique is to use a <code>timestamp</code>, for example, <code>20120301090000</code>.</p> <p>If you make a second invalidation request with the same value for <code>CallerReference</code>, and if the rest of the request is the same, CloudFront doesn't create a new invalidation request. Instead, CloudFront returns information about the invalidation request that you previously created with the same <code>CallerReference</code>.</p> <p>If <code>CallerReference</code> is a value you already sent in a previous invalidation batch request but the content of any <code>Path</code> is different from the original request, CloudFront returns an <code>InvalidationBatchAlreadyExists</code> error.</p>",
          ),
        ),
      ]),
    }),
    v.description('An invalidation batch.'),
  ),
  v.metadata({ ref: 'InvalidationBatch' }),
)

export type InvalidationBatch = v.InferOutput<typeof InvalidationBatchSchema>

export const InvalidationSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the invalidation request. For example: <code>IDFDVBD632BHDS5</code>.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status of the invalidation request. When the invalidation batch is finished, the status is <code>Completed</code>.',
          ),
        ),
      ]),
      CreateTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time the invalidation request was first made.'),
        ),
      ]),
      InvalidationBatch: v.intersect([
        InvalidationBatchSchema,
        v.pipe(
          v.any(),
          v.description('The current invalidation information for the batch request.'),
        ),
      ]),
    }),
    v.description('An invalidation.'),
  ),
  v.metadata({ ref: 'Invalidation' }),
)

export type Invalidation = v.InferOutput<typeof InvalidationSchema>

export const CreateInvalidationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Invalidation: v.intersect([
          InvalidationSchema,
          v.pipe(v.any(), v.description("The invalidation's information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'CreateInvalidationResult' }),
)

export type CreateInvalidationResult = v.InferOutput<typeof CreateInvalidationResultSchema>

export const BatchTooLargeSchema = v.pipe(v.any(), v.metadata({ ref: 'BatchTooLarge' }))

export type BatchTooLarge = v.InferOutput<typeof BatchTooLargeSchema>

export const TooManyInvalidationsInProgressSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyInvalidationsInProgress' }),
)

export type TooManyInvalidationsInProgress = v.InferOutput<
  typeof TooManyInvalidationsInProgressSchema
>

export const PublicKeyIdListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'PublicKeyIdList' }),
)

export type PublicKeyIdList = v.InferOutput<typeof PublicKeyIdListSchema>

export const KeyGroupConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A name to identify the key group.')),
      ]),
      Items: v.intersect([
        PublicKeyIdListSchema,
        v.pipe(
          v.any(),
          v.description('A list of the identifiers of the public keys in the key group.'),
        ),
      ]),
      Comment: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A comment to describe the key group. The comment cannot be longer than 128 characters.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A key group configuration.</p> <p>A key group contains a list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">CloudFront signed URLs and signed cookies</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'KeyGroupConfig' }),
)

export type KeyGroupConfig = v.InferOutput<typeof KeyGroupConfigSchema>

export const KeyGroupSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier for the key group.')),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the key group was last modified.')),
      ]),
      KeyGroupConfig: v.intersect([
        KeyGroupConfigSchema,
        v.pipe(v.any(), v.description('The key group configuration.')),
      ]),
    }),
    v.description(
      '<p>A key group.</p> <p>A key group contains a list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">CloudFront signed URLs and signed cookies</a>.</p>',
    ),
  ),
  v.metadata({ ref: 'KeyGroup' }),
)

export type KeyGroup = v.InferOutput<typeof KeyGroupSchema>

export const CreateKeyGroupResultSchema = v.pipe(
  v.partial(
    v.object({
      KeyGroup: v.intersect([
        KeyGroupSchema,
        v.pipe(v.any(), v.description('The key group that was just created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateKeyGroupResult' }),
)

export type CreateKeyGroupResult = v.InferOutput<typeof CreateKeyGroupResultSchema>

export const KeyGroupAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'KeyGroupAlreadyExists' }),
)

export type KeyGroupAlreadyExists = v.InferOutput<typeof KeyGroupAlreadyExistsSchema>

export const TooManyKeyGroupsSchema = v.pipe(v.any(), v.metadata({ ref: 'TooManyKeyGroups' }))

export type TooManyKeyGroups = v.InferOutput<typeof TooManyKeyGroupsSchema>

export const TooManyPublicKeysInKeyGroupSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyPublicKeysInKeyGroup' }),
)

export type TooManyPublicKeysInKeyGroup = v.InferOutput<typeof TooManyPublicKeysInKeyGroupSchema>

export const RealtimeMetricsSubscriptionStatusSchema = v.pipe(
  v.picklist(['Enabled', 'Disabled']),
  v.metadata({ ref: 'RealtimeMetricsSubscriptionStatus' }),
)

export type RealtimeMetricsSubscriptionStatus = v.InferOutput<
  typeof RealtimeMetricsSubscriptionStatusSchema
>

export const RealtimeMetricsSubscriptionConfigSchema = v.pipe(
  v.pipe(
    v.object({
      RealtimeMetricsSubscriptionStatus: v.intersect([
        RealtimeMetricsSubscriptionStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
          ),
        ),
      ]),
    }),
    v.description('A subscription configuration for additional CloudWatch metrics.'),
  ),
  v.metadata({ ref: 'RealtimeMetricsSubscriptionConfig' }),
)

export type RealtimeMetricsSubscriptionConfig = v.InferOutput<
  typeof RealtimeMetricsSubscriptionConfigSchema
>

export const MonitoringSubscriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        RealtimeMetricsSubscriptionConfig: v.intersect([
          RealtimeMetricsSubscriptionConfigSchema,
          v.pipe(
            v.any(),
            v.description('A subscription configuration for additional CloudWatch metrics.'),
          ),
        ]),
      }),
    ),
    v.description(
      'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
    ),
  ),
  v.metadata({ ref: 'MonitoringSubscription' }),
)

export type MonitoringSubscription = v.InferOutput<typeof MonitoringSubscriptionSchema>

export const CreateMonitoringSubscriptionResultSchema = v.pipe(
  v.partial(
    v.object({
      MonitoringSubscription: v.intersect([
        MonitoringSubscriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateMonitoringSubscriptionResult' }),
)

export type CreateMonitoringSubscriptionResult = v.InferOutput<
  typeof CreateMonitoringSubscriptionResultSchema
>

export const MonitoringSubscriptionAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'MonitoringSubscriptionAlreadyExists' }),
)

export type MonitoringSubscriptionAlreadyExists = v.InferOutput<
  typeof MonitoringSubscriptionAlreadyExistsSchema
>

export const OriginAccessControlSigningProtocolsSchema = v.pipe(
  v.literal('sigv4'),
  v.metadata({ ref: 'OriginAccessControlSigningProtocols' }),
)

export type OriginAccessControlSigningProtocols = v.InferOutput<
  typeof OriginAccessControlSigningProtocolsSchema
>

export const OriginAccessControlSigningBehaviorsSchema = v.pipe(
  v.picklist(['never', 'always', 'no-override']),
  v.metadata({ ref: 'OriginAccessControlSigningBehaviors' }),
)

export type OriginAccessControlSigningBehaviors = v.InferOutput<
  typeof OriginAccessControlSigningBehaviorsSchema
>

export const OriginAccessControlOriginTypesSchema = v.pipe(
  v.picklist(['s3', 'mediastore']),
  v.metadata({ ref: 'OriginAccessControlOriginTypes' }),
)

export type OriginAccessControlOriginTypes = v.InferOutput<
  typeof OriginAccessControlOriginTypesSchema
>

export const OriginAccessControlConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A name to identify the origin access control.')),
      ]),
      Description: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('A description of the origin access control.')),
        ]),
      ),
      SigningProtocol: v.intersect([
        OriginAccessControlSigningProtocolsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The signing protocol of the origin access control, which determines how CloudFront signs (authenticates) requests. The only valid value is <code>sigv4</code>.',
          ),
        ),
      ]),
      SigningBehavior: v.intersect([
        OriginAccessControlSigningBehaviorsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Specifies which requests CloudFront signs (adds authentication information to). Specify <code>always</code> for the most common use case. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html#oac-advanced-settings">origin access control advanced settings</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>This field can have one of the following values:</p> <ul> <li> <p> <code>always</code> – CloudFront signs all origin requests, overwriting the <code>Authorization</code> header from the viewer request if one exists.</p> </li> <li> <p> <code>never</code> – CloudFront doesn\'t sign any origin requests. This value turns off origin access control for all origins in all distributions that use this origin access control.</p> </li> <li> <p> <code>no-override</code> – If the viewer request doesn\'t contain the <code>Authorization</code> header, then CloudFront signs the origin request. If the viewer request contains the <code>Authorization</code> header, then CloudFront doesn\'t sign the origin request and instead passes along the <code>Authorization</code> header from the viewer request. <b>WARNING: To pass along the <code>Authorization</code> header from the viewer request, you <i>must</i> add the <code>Authorization</code> header to a <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html">cache policy</a> for all cache behaviors that use origins associated with this origin access control.</b> </p> </li> </ul>',
          ),
        ),
      ]),
      OriginAccessControlOriginType: v.intersect([
        OriginAccessControlOriginTypesSchema,
        v.pipe(
          v.any(),
          v.description('The type of origin that this origin access control is for.'),
        ),
      ]),
    }),
    v.description('A CloudFront origin access control configuration.'),
  ),
  v.metadata({ ref: 'OriginAccessControlConfig' }),
)

export type OriginAccessControlConfig = v.InferOutput<typeof OriginAccessControlConfigSchema>

export const OriginAccessControlSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the origin access control.')),
      ]),
      OriginAccessControlConfig: v.optional(
        v.intersect([
          OriginAccessControlConfigSchema,
          v.pipe(v.any(), v.description('The origin access control.')),
        ]),
      ),
    }),
    v.description('A CloudFront origin access control, including its unique identifier.'),
  ),
  v.metadata({ ref: 'OriginAccessControl' }),
)

export type OriginAccessControl = v.InferOutput<typeof OriginAccessControlSchema>

export const CreateOriginAccessControlResultSchema = v.pipe(
  v.partial(
    v.object({
      OriginAccessControl: v.intersect([
        OriginAccessControlSchema,
        v.pipe(v.any(), v.description('Contains an origin access control.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateOriginAccessControlResult' }),
)

export type CreateOriginAccessControlResult = v.InferOutput<
  typeof CreateOriginAccessControlResultSchema
>

export const OriginAccessControlAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OriginAccessControlAlreadyExists' }),
)

export type OriginAccessControlAlreadyExists = v.InferOutput<
  typeof OriginAccessControlAlreadyExistsSchema
>

export const TooManyOriginAccessControlsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyOriginAccessControls' }),
)

export type TooManyOriginAccessControls = v.InferOutput<typeof TooManyOriginAccessControlsSchema>

export const OriginRequestPolicyHeaderBehaviorSchema = v.pipe(
  v.picklist(['none', 'whitelist', 'allViewer', 'allViewerAndWhitelistCloudFront', 'allExcept']),
  v.metadata({ ref: 'OriginRequestPolicyHeaderBehavior' }),
)

export type OriginRequestPolicyHeaderBehavior = v.InferOutput<
  typeof OriginRequestPolicyHeaderBehaviorSchema
>

export const OriginRequestPolicyHeadersConfigSchema = v.pipe(
  v.pipe(
    v.object({
      HeaderBehavior: v.intersect([
        OriginRequestPolicyHeaderBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether any HTTP headers are included in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No HTTP headers in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any headers that are listed in a <code>CachePolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the HTTP headers that are listed in the <code>Headers</code> type are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allViewer</code> – All HTTP headers in viewer requests are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allViewerAndWhitelistCloudFront</code> – All HTTP headers in viewer requests and the additional CloudFront headers that are listed in the <code>Headers</code> type are included in requests that CloudFront sends to the origin. The additional headers are added by CloudFront.</p> </li> <li> <p> <code>allExcept</code> – All HTTP headers in viewer requests are included in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those listed in the <code>Headers</code> type, which are not included.</p> </li> </ul>',
          ),
        ),
      ]),
      Headers: v.optional(HeadersSchema),
    }),
    v.description(
      'An object that determines whether any HTTP headers (and if so, which headers) are included in requests that CloudFront sends to the origin.',
    ),
  ),
  v.metadata({ ref: 'OriginRequestPolicyHeadersConfig' }),
)

export type OriginRequestPolicyHeadersConfig = v.InferOutput<
  typeof OriginRequestPolicyHeadersConfigSchema
>

export const OriginRequestPolicyCookieBehaviorSchema = v.pipe(
  v.picklist(['none', 'whitelist', 'all', 'allExcept']),
  v.metadata({ ref: 'OriginRequestPolicyCookieBehavior' }),
)

export type OriginRequestPolicyCookieBehavior = v.InferOutput<
  typeof OriginRequestPolicyCookieBehaviorSchema
>

export const OriginRequestPolicyCookiesConfigSchema = v.pipe(
  v.pipe(
    v.object({
      CookieBehavior: v.intersect([
        OriginRequestPolicyCookieBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether cookies in viewer requests are included in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No cookies in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any cookies that are listed in a <code>CachePolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the cookies in viewer requests that are listed in the <code>CookieNames</code> type are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>all</code> – All cookies in viewer requests are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All cookies in viewer requests are included in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those listed in the <code>CookieNames</code> type, which are not included.</p> </li> </ul>',
          ),
        ),
      ]),
      Cookies: v.optional(CookieNamesSchema),
    }),
    v.description(
      'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in requests that CloudFront sends to the origin.',
    ),
  ),
  v.metadata({ ref: 'OriginRequestPolicyCookiesConfig' }),
)

export type OriginRequestPolicyCookiesConfig = v.InferOutput<
  typeof OriginRequestPolicyCookiesConfigSchema
>

export const OriginRequestPolicyQueryStringBehaviorSchema = v.pipe(
  v.picklist(['none', 'whitelist', 'all', 'allExcept']),
  v.metadata({ ref: 'OriginRequestPolicyQueryStringBehavior' }),
)

export type OriginRequestPolicyQueryStringBehavior = v.InferOutput<
  typeof OriginRequestPolicyQueryStringBehaviorSchema
>

export const OriginRequestPolicyQueryStringsConfigSchema = v.pipe(
  v.pipe(
    v.object({
      QueryStringBehavior: v.intersect([
        OriginRequestPolicyQueryStringBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Determines whether any URL query strings in viewer requests are included in requests that CloudFront sends to the origin. Valid values are:</p> <ul> <li> <p> <code>none</code> – No query strings in viewer requests are included in requests that CloudFront sends to the origin. Even when this field is set to <code>none</code>, any query strings that are listed in a <code>CachePolicy</code> <i>are</i> included in origin requests.</p> </li> <li> <p> <code>whitelist</code> – Only the query strings in viewer requests that are listed in the <code>QueryStringNames</code> type are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>all</code> – All query strings in viewer requests are included in requests that CloudFront sends to the origin.</p> </li> <li> <p> <code>allExcept</code> – All query strings in viewer requests are included in requests that CloudFront sends to the origin, <i> <b>except</b> </i> for those listed in the <code>QueryStringNames</code> type, which are not included.</p> </li> </ul>',
          ),
        ),
      ]),
      QueryStrings: v.optional(
        v.intersect([
          QueryStringNamesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains the specific query strings in viewer requests that either <i> <b>are</b> </i> or <i> <b>are not</b> </i> included in requests that CloudFront sends to the origin. The behavior depends on whether the <code>QueryStringBehavior</code> field in the <code>OriginRequestPolicyQueryStringsConfig</code> type is set to <code>whitelist</code> (the listed query strings <i> <b>are</b> </i> included) or <code>allExcept</code> (the listed query strings <i> <b>are not</b> </i> included, but all other query strings are).',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in requests that CloudFront sends to the origin.',
    ),
  ),
  v.metadata({ ref: 'OriginRequestPolicyQueryStringsConfig' }),
)

export type OriginRequestPolicyQueryStringsConfig = v.InferOutput<
  typeof OriginRequestPolicyQueryStringsConfigSchema
>

export const OriginRequestPolicyConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Comment: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A comment to describe the origin request policy. The comment cannot be longer than 128 characters.',
            ),
          ),
        ]),
      ),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique name to identify the origin request policy.')),
      ]),
      HeadersConfig: v.intersect([
        OriginRequestPolicyHeadersConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The HTTP headers to include in origin requests. These can include headers from viewer requests and additional headers added by CloudFront.',
          ),
        ),
      ]),
      CookiesConfig: v.intersect([
        OriginRequestPolicyCookiesConfigSchema,
        v.pipe(
          v.any(),
          v.description('The cookies from viewer requests to include in origin requests.'),
        ),
      ]),
      QueryStringsConfig: v.intersect([
        OriginRequestPolicyQueryStringsConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'The URL query strings from viewer requests to include in origin requests.',
          ),
        ),
      ]),
    }),
    v.description(
      "<p>An origin request policy configuration.</p> <p>This configuration determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:</p> <ul> <li> <p>The request body and the URL path (without the domain name) from the viewer request.</p> </li> <li> <p>The headers that CloudFront automatically includes in every origin request, including <code>Host</code>, <code>User-Agent</code>, and <code>X-Amz-Cf-Id</code>.</p> </li> <li> <p>All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.</p> </li> </ul> <p>CloudFront sends a request when it can't find an object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use <code>CachePolicy</code>.</p>",
    ),
  ),
  v.metadata({ ref: 'OriginRequestPolicyConfig' }),
)

export type OriginRequestPolicyConfig = v.InferOutput<typeof OriginRequestPolicyConfigSchema>

export const OriginRequestPolicySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier for the origin request policy.')),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the origin request policy was last modified.'),
        ),
      ]),
      OriginRequestPolicyConfig: v.intersect([
        OriginRequestPolicyConfigSchema,
        v.pipe(v.any(), v.description('The origin request policy configuration.')),
      ]),
    }),
    v.description(
      "<p>An origin request policy.</p> <p>When it's attached to a cache behavior, the origin request policy determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:</p> <ul> <li> <p>The request body and the URL path (without the domain name) from the viewer request.</p> </li> <li> <p>The headers that CloudFront automatically includes in every origin request, including <code>Host</code>, <code>User-Agent</code>, and <code>X-Amz-Cf-Id</code>.</p> </li> <li> <p>All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.</p> </li> </ul> <p>CloudFront sends a request when it can't find an object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use <code>CachePolicy</code>.</p>",
    ),
  ),
  v.metadata({ ref: 'OriginRequestPolicy' }),
)

export type OriginRequestPolicy = v.InferOutput<typeof OriginRequestPolicySchema>

export const CreateOriginRequestPolicyResultSchema = v.pipe(
  v.partial(
    v.object({
      OriginRequestPolicy: v.intersect([
        OriginRequestPolicySchema,
        v.pipe(v.any(), v.description('An origin request policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateOriginRequestPolicyResult' }),
)

export type CreateOriginRequestPolicyResult = v.InferOutput<
  typeof CreateOriginRequestPolicyResultSchema
>

export const OriginRequestPolicyAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OriginRequestPolicyAlreadyExists' }),
)

export type OriginRequestPolicyAlreadyExists = v.InferOutput<
  typeof OriginRequestPolicyAlreadyExistsSchema
>

export const TooManyOriginRequestPoliciesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyOriginRequestPolicies' }),
)

export type TooManyOriginRequestPolicies = v.InferOutput<typeof TooManyOriginRequestPoliciesSchema>

export const TooManyHeadersInOriginRequestPolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyHeadersInOriginRequestPolicy' }),
)

export type TooManyHeadersInOriginRequestPolicy = v.InferOutput<
  typeof TooManyHeadersInOriginRequestPolicySchema
>

export const TooManyCookiesInOriginRequestPolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyCookiesInOriginRequestPolicy' }),
)

export type TooManyCookiesInOriginRequestPolicy = v.InferOutput<
  typeof TooManyCookiesInOriginRequestPolicySchema
>

export const TooManyQueryStringsInOriginRequestPolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyQueryStringsInOriginRequestPolicy' }),
)

export type TooManyQueryStringsInOriginRequestPolicy = v.InferOutput<
  typeof TooManyQueryStringsInOriginRequestPolicySchema
>

export const PublicKeyConfigSchema = v.pipe(
  v.pipe(
    v.object({
      CallerReference: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "A string included in the request to help make sure that the request can't be replayed.",
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A name to help identify the public key.')),
      ]),
      EncodedKey: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
          ),
        ),
      ]),
      Comment: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A comment to describe the public key. The comment cannot be longer than 128 characters.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Configuration information about a public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
    ),
  ),
  v.metadata({ ref: 'PublicKeyConfig' }),
)

export type PublicKeyConfig = v.InferOutput<typeof PublicKeyConfigSchema>

export const PublicKeySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the public key.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the public key was uploaded.')),
      ]),
      PublicKeyConfig: v.intersect([
        PublicKeyConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            'Configuration information about a public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
          ),
        ),
      ]),
    }),
    v.description(
      'A public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
    ),
  ),
  v.metadata({ ref: 'PublicKey' }),
)

export type PublicKey = v.InferOutput<typeof PublicKeySchema>

export const CreatePublicKeyResultSchema = v.pipe(
  v.partial(
    v.object({
      PublicKey: v.intersect([PublicKeySchema, v.pipe(v.any(), v.description('The public key.'))]),
    }),
  ),
  v.metadata({ ref: 'CreatePublicKeyResult' }),
)

export type CreatePublicKeyResult = v.InferOutput<typeof CreatePublicKeyResultSchema>

export const PublicKeyAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'PublicKeyAlreadyExists' }),
)

export type PublicKeyAlreadyExists = v.InferOutput<typeof PublicKeyAlreadyExistsSchema>

export const TooManyPublicKeysSchema = v.pipe(v.any(), v.metadata({ ref: 'TooManyPublicKeys' }))

export type TooManyPublicKeys = v.InferOutput<typeof TooManyPublicKeysSchema>

export const KinesisStreamConfigSchema = v.pipe(
  v.pipe(
    v.object({
      RoleARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) of an Identity and Access Management (IAM) role that CloudFront can use to send real-time log data to your Kinesis data stream.</p> <p>For more information the IAM role, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-iam-role">Real-time log configuration IAM role</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          ),
        ),
      ]),
      StreamARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the Kinesis data stream where you are sending real-time log data.',
          ),
        ),
      ]),
    }),
    v.description(
      'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
    ),
  ),
  v.metadata({ ref: 'KinesisStreamConfig' }),
)

export type KinesisStreamConfig = v.InferOutput<typeof KinesisStreamConfigSchema>

export const EndPointSchema = v.pipe(
  v.pipe(
    v.object({
      StreamType: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of data stream where you are sending real-time log data. The only valid value is <code>Kinesis</code>.',
          ),
        ),
      ]),
      KinesisStreamConfig: v.optional(
        v.intersect([
          KinesisStreamConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Contains information about the Amazon Kinesis data stream where you are sending real-time log data in a real-time log configuration.',
    ),
  ),
  v.metadata({ ref: 'EndPoint' }),
)

export type EndPoint = v.InferOutput<typeof EndPointSchema>

export const EndPointListSchema = v.pipe(
  v.array(EndPointSchema),
  v.metadata({ ref: 'EndPointList' }),
)

export type EndPointList = v.InferOutput<typeof EndPointListSchema>

export const FieldListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'FieldList' }),
)

export type FieldList = v.InferOutput<typeof FieldListSchema>

export const RealtimeLogConfigSchema = v.pipe(
  v.pipe(
    v.object({
      ARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) of this real-time log configuration.'),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique name of this real-time log configuration.')),
      ]),
      SamplingRate: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. The sampling rate is an integer between 1 and 100, inclusive.',
          ),
        ),
      ]),
      EndPoints: v.intersect([
        EndPointListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the Amazon Kinesis data stream where you are sending real-time log data for this real-time log configuration.',
          ),
        ),
      ]),
      Fields: v.intersect([
        FieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of fields that are included in each real-time log record. In an API response, the fields are provided in the same order in which they are sent to the Amazon Kinesis data stream.</p> <p>For more information about fields, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields">Real-time log configuration fields</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
    v.description('A real-time log configuration.'),
  ),
  v.metadata({ ref: 'RealtimeLogConfig' }),
)

export type RealtimeLogConfig = v.InferOutput<typeof RealtimeLogConfigSchema>

export const CreateRealtimeLogConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      RealtimeLogConfig: v.intersect([
        RealtimeLogConfigSchema,
        v.pipe(v.any(), v.description('A real-time log configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateRealtimeLogConfigResult' }),
)

export type CreateRealtimeLogConfigResult = v.InferOutput<
  typeof CreateRealtimeLogConfigResultSchema
>

export const RealtimeLogConfigAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RealtimeLogConfigAlreadyExists' }),
)

export type RealtimeLogConfigAlreadyExists = v.InferOutput<
  typeof RealtimeLogConfigAlreadyExistsSchema
>

export const TooManyRealtimeLogConfigsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRealtimeLogConfigs' }),
)

export type TooManyRealtimeLogConfigs = v.InferOutput<typeof TooManyRealtimeLogConfigsSchema>

export const AccessControlAllowOriginsListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'AccessControlAllowOriginsList' }),
)

export type AccessControlAllowOriginsList = v.InferOutput<
  typeof AccessControlAllowOriginsListSchema
>

export const ResponseHeadersPolicyAccessControlAllowOriginsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of origins in the list.')),
      ]),
      Items: v.intersect([
        AccessControlAllowOriginsListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of origins (domain names). You can specify <code>*</code> to allow all origins.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>A list of origins (domain names) that CloudFront can use as the value for the <code>Access-Control-Allow-Origin</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Origin</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin">Access-Control-Allow-Origin</a> in the MDN Web Docs.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyAccessControlAllowOrigins' }),
)

export type ResponseHeadersPolicyAccessControlAllowOrigins = v.InferOutput<
  typeof ResponseHeadersPolicyAccessControlAllowOriginsSchema
>

export const AccessControlAllowHeadersListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'AccessControlAllowHeadersList' }),
)

export type AccessControlAllowHeadersList = v.InferOutput<
  typeof AccessControlAllowHeadersListSchema
>

export const ResponseHeadersPolicyAccessControlAllowHeadersSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of HTTP header names in the list.')),
      ]),
      Items: v.intersect([
        AccessControlAllowHeadersListSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of HTTP header names. You can specify <code>*</code> to allow all headers.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>A list of HTTP header names that CloudFront includes as values for the <code>Access-Control-Allow-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Headers">Access-Control-Allow-Headers</a> in the MDN Web Docs.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyAccessControlAllowHeaders' }),
)

export type ResponseHeadersPolicyAccessControlAllowHeaders = v.InferOutput<
  typeof ResponseHeadersPolicyAccessControlAllowHeadersSchema
>

export const ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema = v.pipe(
  v.picklist(['GET', 'POST', 'OPTIONS', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'ALL']),
  v.metadata({ ref: 'ResponseHeadersPolicyAccessControlAllowMethodsValues' }),
)

export type ResponseHeadersPolicyAccessControlAllowMethodsValues = v.InferOutput<
  typeof ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema
>

export const AccessControlAllowMethodsListSchema = v.pipe(
  v.array(v.intersect([ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema, v.any()])),
  v.metadata({ ref: 'AccessControlAllowMethodsList' }),
)

export type AccessControlAllowMethodsList = v.InferOutput<
  typeof AccessControlAllowMethodsListSchema
>

export const ResponseHeadersPolicyAccessControlAllowMethodsSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of HTTP methods in the list.')),
      ]),
      Items: v.intersect([
        AccessControlAllowMethodsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The list of HTTP methods. Valid values are:</p> <ul> <li> <p> <code>GET</code> </p> </li> <li> <p> <code>DELETE</code> </p> </li> <li> <p> <code>HEAD</code> </p> </li> <li> <p> <code>OPTIONS</code> </p> </li> <li> <p> <code>PATCH</code> </p> </li> <li> <p> <code>POST</code> </p> </li> <li> <p> <code>PUT</code> </p> </li> <li> <p> <code>ALL</code> </p> </li> </ul> <p> <code>ALL</code> is a special value that includes all of the listed HTTP methods.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>A list of HTTP methods that CloudFront includes as values for the <code>Access-Control-Allow-Methods</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Methods</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Methods">Access-Control-Allow-Methods</a> in the MDN Web Docs.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyAccessControlAllowMethods' }),
)

export type ResponseHeadersPolicyAccessControlAllowMethods = v.InferOutput<
  typeof ResponseHeadersPolicyAccessControlAllowMethodsSchema
>

export const AccessControlExposeHeadersListSchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'AccessControlExposeHeadersList' }),
)

export type AccessControlExposeHeadersList = v.InferOutput<
  typeof AccessControlExposeHeadersListSchema
>

export const ResponseHeadersPolicyAccessControlExposeHeadersSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of HTTP headers in the list.')),
      ]),
      Items: v.optional(
        v.intersect([
          AccessControlExposeHeadersListSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of HTTP headers. You can specify <code>*</code> to expose all headers.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A list of HTTP headers that CloudFront includes as values for the <code>Access-Control-Expose-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Expose-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Expose-Headers">Access-Control-Expose-Headers</a> in the MDN Web Docs.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyAccessControlExposeHeaders' }),
)

export type ResponseHeadersPolicyAccessControlExposeHeaders = v.InferOutput<
  typeof ResponseHeadersPolicyAccessControlExposeHeadersSchema
>

export const ResponseHeadersPolicyCorsConfigSchema = v.pipe(
  v.pipe(
    v.object({
      AccessControlAllowOrigins: v.intersect([
        ResponseHeadersPolicyAccessControlAllowOriginsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of origins (domain names) that CloudFront can use as the value for the <code>Access-Control-Allow-Origin</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Origin</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin">Access-Control-Allow-Origin</a> in the MDN Web Docs.</p>',
          ),
        ),
      ]),
      AccessControlAllowHeaders: v.intersect([
        ResponseHeadersPolicyAccessControlAllowHeadersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of HTTP header names that CloudFront includes as values for the <code>Access-Control-Allow-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Headers">Access-Control-Allow-Headers</a> in the MDN Web Docs.</p>',
          ),
        ),
      ]),
      AccessControlAllowMethods: v.intersect([
        ResponseHeadersPolicyAccessControlAllowMethodsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of HTTP methods that CloudFront includes as values for the <code>Access-Control-Allow-Methods</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Methods</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Methods">Access-Control-Allow-Methods</a> in the MDN Web Docs.</p>',
          ),
        ),
      ]),
      AccessControlAllowCredentials: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A Boolean that CloudFront uses as the value for the <code>Access-Control-Allow-Credentials</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Credentials</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Credentials">Access-Control-Allow-Credentials</a> in the MDN Web Docs.</p>',
          ),
        ),
      ]),
      AccessControlExposeHeaders: v.optional(
        v.intersect([
          ResponseHeadersPolicyAccessControlExposeHeadersSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A list of HTTP headers that CloudFront includes as values for the <code>Access-Control-Expose-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Expose-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Expose-Headers">Access-Control-Expose-Headers</a> in the MDN Web Docs.</p>',
            ),
          ),
        ]),
      ),
      AccessControlMaxAgeSec: v.optional(
        v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A number that CloudFront uses as the value for the <code>Access-Control-Max-Age</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Max-Age</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Max-Age">Access-Control-Max-Age</a> in the MDN Web Docs.</p>',
            ),
          ),
        ]),
      ),
      OriginOverride: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean that determines whether CloudFront overrides HTTP response headers received from the origin with the ones specified in this response headers policy.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>A configuration for a set of HTTP response headers that are used for cross-origin resource sharing (CORS). CloudFront adds these headers to HTTP responses that it sends for CORS requests that match a cache behavior associated with this response headers policy.</p> <p>For more information about CORS, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">Cross-Origin Resource Sharing (CORS)</a> in the MDN Web Docs.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyCorsConfig' }),
)

export type ResponseHeadersPolicyCorsConfig = v.InferOutput<
  typeof ResponseHeadersPolicyCorsConfigSchema
>

export const ResponseHeadersPolicyXSSProtectionSchema = v.pipe(
  v.pipe(
    v.object({
      Override: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean that determines whether CloudFront overrides the <code>X-XSS-Protection</code> HTTP response header received from the origin with the one specified in this response headers policy.',
          ),
        ),
      ]),
      Protection: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A Boolean that determines the value of the <code>X-XSS-Protection</code> HTTP response header. When this setting is <code>true</code>, the value of the <code>X-XSS-Protection</code> header is <code>1</code>. When this setting is <code>false</code>, the value of the <code>X-XSS-Protection</code> header is <code>0</code>.</p> <p>For more information about these settings, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
          ),
        ),
      ]),
      ModeBlock: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A Boolean that determines whether CloudFront includes the <code>mode=block</code> directive in the <code>X-XSS-Protection</code> header.</p> <p>For more information about this directive, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
            ),
          ),
        ]),
      ),
      ReportUri: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A reporting URI, which CloudFront uses as the value of the <code>report</code> directive in the <code>X-XSS-Protection</code> header.</p> <p>You cannot specify a <code>ReportUri</code> when <code>ModeBlock</code> is <code>true</code>.</p> <p>For more information about using a reporting URL, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>Determines whether CloudFront includes the <code>X-XSS-Protection</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-XSS-Protection</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyXSSProtection' }),
)

export type ResponseHeadersPolicyXSSProtection = v.InferOutput<
  typeof ResponseHeadersPolicyXSSProtectionSchema
>

export const FrameOptionsListSchema = v.pipe(
  v.picklist(['DENY', 'SAMEORIGIN']),
  v.metadata({ ref: 'FrameOptionsList' }),
)

export type FrameOptionsList = v.InferOutput<typeof FrameOptionsListSchema>

export const ResponseHeadersPolicyFrameOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      Override: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean that determines whether CloudFront overrides the <code>X-Frame-Options</code> HTTP response header received from the origin with the one specified in this response headers policy.',
          ),
        ),
      ]),
      FrameOption: v.intersect([
        FrameOptionsListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value of the <code>X-Frame-Options</code> HTTP response header. Valid values are <code>DENY</code> and <code>SAMEORIGIN</code>.</p> <p>For more information about these values, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Determines whether CloudFront includes the <code>X-Frame-Options</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-Frame-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyFrameOptions' }),
)

export type ResponseHeadersPolicyFrameOptions = v.InferOutput<
  typeof ResponseHeadersPolicyFrameOptionsSchema
>

export const ReferrerPolicyListSchema = v.pipe(
  v.picklist([
    'no-referrer',
    'no-referrer-when-downgrade',
    'origin',
    'origin-when-cross-origin',
    'same-origin',
    'strict-origin',
    'strict-origin-when-cross-origin',
    'unsafe-url',
  ]),
  v.metadata({ ref: 'ReferrerPolicyList' }),
)

export type ReferrerPolicyList = v.InferOutput<typeof ReferrerPolicyListSchema>

export const ResponseHeadersPolicyReferrerPolicySchema = v.pipe(
  v.pipe(
    v.object({
      Override: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean that determines whether CloudFront overrides the <code>Referrer-Policy</code> HTTP response header received from the origin with the one specified in this response headers policy.',
          ),
        ),
      ]),
      ReferrerPolicy: v.intersect([
        ReferrerPolicyListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value of the <code>Referrer-Policy</code> HTTP response header. Valid values are:</p> <ul> <li> <p> <code>no-referrer</code> </p> </li> <li> <p> <code>no-referrer-when-downgrade</code> </p> </li> <li> <p> <code>origin</code> </p> </li> <li> <p> <code>origin-when-cross-origin</code> </p> </li> <li> <p> <code>same-origin</code> </p> </li> <li> <p> <code>strict-origin</code> </p> </li> <li> <p> <code>strict-origin-when-cross-origin</code> </p> </li> <li> <p> <code>unsafe-url</code> </p> </li> </ul> <p>For more information about these values, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Determines whether CloudFront includes the <code>Referrer-Policy</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Referrer-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyReferrerPolicy' }),
)

export type ResponseHeadersPolicyReferrerPolicy = v.InferOutput<
  typeof ResponseHeadersPolicyReferrerPolicySchema
>

export const ResponseHeadersPolicyContentSecurityPolicySchema = v.pipe(
  v.pipe(
    v.object({
      Override: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean that determines whether CloudFront overrides the <code>Content-Security-Policy</code> HTTP response header received from the origin with the one specified in this response headers policy.',
          ),
        ),
      ]),
      ContentSecurityPolicy: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.</p> <p>For more information about the <code>Content-Security-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy">Content-Security-Policy</a> in the MDN Web Docs.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyContentSecurityPolicy' }),
)

export type ResponseHeadersPolicyContentSecurityPolicy = v.InferOutput<
  typeof ResponseHeadersPolicyContentSecurityPolicySchema
>

export const ResponseHeadersPolicyContentTypeOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      Override: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean that determines whether CloudFront overrides the <code>X-Content-Type-Options</code> HTTP response header received from the origin with the one specified in this response headers policy.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Determines whether CloudFront includes the <code>X-Content-Type-Options</code> HTTP response header with its value set to <code>nosniff</code>.</p> <p>For more information about the <code>X-Content-Type-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options">X-Content-Type-Options</a> in the MDN Web Docs.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyContentTypeOptions' }),
)

export type ResponseHeadersPolicyContentTypeOptions = v.InferOutput<
  typeof ResponseHeadersPolicyContentTypeOptionsSchema
>

export const ResponseHeadersPolicyStrictTransportSecuritySchema = v.pipe(
  v.pipe(
    v.object({
      Override: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean that determines whether CloudFront overrides the <code>Strict-Transport-Security</code> HTTP response header received from the origin with the one specified in this response headers policy.',
          ),
        ),
      ]),
      IncludeSubdomains: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean that determines whether CloudFront includes the <code>includeSubDomains</code> directive in the <code>Strict-Transport-Security</code> HTTP response header.',
            ),
          ),
        ]),
      ),
      Preload: v.optional(
        v.intersect([
          BooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              'A Boolean that determines whether CloudFront includes the <code>preload</code> directive in the <code>Strict-Transport-Security</code> HTTP response header.',
            ),
          ),
        ]),
      ),
      AccessControlMaxAgeSec: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'A number that CloudFront uses as the value for the <code>max-age</code> directive in the <code>Strict-Transport-Security</code> HTTP response header.',
          ),
        ),
      ]),
    }),
    v.description(
      '<p>Determines whether CloudFront includes the <code>Strict-Transport-Security</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Strict-Transport-Security</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security">Strict-Transport-Security</a> in the MDN Web Docs.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyStrictTransportSecurity' }),
)

export type ResponseHeadersPolicyStrictTransportSecurity = v.InferOutput<
  typeof ResponseHeadersPolicyStrictTransportSecuritySchema
>

export const ResponseHeadersPolicySecurityHeadersConfigSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        XSSProtection: v.intersect([
          ResponseHeadersPolicyXSSProtectionSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Determines whether CloudFront includes the <code>X-XSS-Protection</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-XSS-Protection</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
            ),
          ),
        ]),
        FrameOptions: v.intersect([
          ResponseHeadersPolicyFrameOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Determines whether CloudFront includes the <code>X-Frame-Options</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-Frame-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
            ),
          ),
        ]),
        ReferrerPolicy: v.intersect([
          ResponseHeadersPolicyReferrerPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Determines whether CloudFront includes the <code>Referrer-Policy</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Referrer-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
            ),
          ),
        ]),
        ContentSecurityPolicy: v.intersect([
          ResponseHeadersPolicyContentSecurityPolicySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.</p> <p>For more information about the <code>Content-Security-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy">Content-Security-Policy</a> in the MDN Web Docs.</p>',
            ),
          ),
        ]),
        ContentTypeOptions: v.intersect([
          ResponseHeadersPolicyContentTypeOptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Determines whether CloudFront includes the <code>X-Content-Type-Options</code> HTTP response header with its value set to <code>nosniff</code>.</p> <p>For more information about the <code>X-Content-Type-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options">X-Content-Type-Options</a> in the MDN Web Docs.</p>',
            ),
          ),
        ]),
        StrictTransportSecurity: v.intersect([
          ResponseHeadersPolicyStrictTransportSecuritySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Determines whether CloudFront includes the <code>Strict-Transport-Security</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Strict-Transport-Security</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security">Strict-Transport-Security</a> in the MDN Web Docs.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A configuration for a set of security-related HTTP response headers. CloudFront adds these headers to HTTP responses that it sends for requests that match a cache behavior associated with this response headers policy.',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicySecurityHeadersConfig' }),
)

export type ResponseHeadersPolicySecurityHeadersConfig = v.InferOutput<
  typeof ResponseHeadersPolicySecurityHeadersConfigSchema
>

export const SamplingRateSchema = v.pipe(
  v.pipe(v.number(), v.minValue(0), v.maxValue(100)),
  v.metadata({ ref: 'SamplingRate' }),
)

export type SamplingRate = v.InferOutput<typeof SamplingRateSchema>

export const ResponseHeadersPolicyServerTimingHeadersConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "A Boolean that determines whether CloudFront adds the <code>Server-Timing</code> header to HTTP responses that it sends in response to requests that match a cache behavior that's associated with this response headers policy.",
          ),
        ),
      ]),
      SamplingRate: v.optional(
        v.intersect([
          SamplingRateSchema,
          v.pipe(
            v.any(),
            v.description(
              'A number 0–100 (inclusive) that specifies the percentage of responses that you want CloudFront to add the <code>Server-Timing</code> header to. When you set the sampling rate to 100, CloudFront adds the <code>Server-Timing</code> header to the HTTP response for every request that matches the cache behavior that this response headers policy is attached to. When you set it to 50, CloudFront adds the header to 50% of the responses for requests that match the cache behavior. You can set the sampling rate to any number 0–100 with up to four decimal places.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A configuration for enabling the <code>Server-Timing</code> header in HTTP responses sent from CloudFront. CloudFront adds this header to HTTP responses that it sends in response to requests that match a cache behavior that\'s associated with this response headers policy.</p> <p>You can use the <code>Server-Timing</code> header to view metrics that can help you gain insights about the behavior and performance of CloudFront. For example, you can see which cache layer served a cache hit, or the first byte latency from the origin when there was a cache miss. You can use the metrics in the <code>Server-Timing</code> header to troubleshoot issues or test the efficiency of your CloudFront configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-response-headers-policies.html#server-timing-header">Server-Timing header</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyServerTimingHeadersConfig' }),
)

export type ResponseHeadersPolicyServerTimingHeadersConfig = v.InferOutput<
  typeof ResponseHeadersPolicyServerTimingHeadersConfigSchema
>

export const ResponseHeadersPolicyCustomHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      Header: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The HTTP response header name.')),
      ]),
      Value: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The value for the HTTP response header.')),
      ]),
      Override: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A Boolean that determines whether CloudFront overrides a response header with the same name received from the origin with the header specified here.',
          ),
        ),
      ]),
    }),
    v.description(
      "An HTTP response header name and its value. CloudFront includes this header in HTTP responses that it sends for requests that match a cache behavior that's associated with this response headers policy.",
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyCustomHeader' }),
)

export type ResponseHeadersPolicyCustomHeader = v.InferOutput<
  typeof ResponseHeadersPolicyCustomHeaderSchema
>

export const ResponseHeadersPolicyCustomHeaderListSchema = v.pipe(
  v.array(v.intersect([ResponseHeadersPolicyCustomHeaderSchema, v.any()])),
  v.metadata({ ref: 'ResponseHeadersPolicyCustomHeaderList' }),
)

export type ResponseHeadersPolicyCustomHeaderList = v.InferOutput<
  typeof ResponseHeadersPolicyCustomHeaderListSchema
>

export const ResponseHeadersPolicyCustomHeadersConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of HTTP response headers in the list.')),
      ]),
      Items: v.optional(
        v.intersect([
          ResponseHeadersPolicyCustomHeaderListSchema,
          v.pipe(v.any(), v.description('The list of HTTP response headers and their values.')),
        ]),
      ),
    }),
    v.description(
      "A list of HTTP response header names and their values. CloudFront includes these headers in HTTP responses that it sends for requests that match a cache behavior that's associated with this response headers policy.",
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyCustomHeadersConfig' }),
)

export type ResponseHeadersPolicyCustomHeadersConfig = v.InferOutput<
  typeof ResponseHeadersPolicyCustomHeadersConfigSchema
>

export const ResponseHeadersPolicyRemoveHeaderSchema = v.pipe(
  v.pipe(
    v.object({
      Header: v.intersect([StringSchema, v.pipe(v.any(), v.description('The HTTP header name.'))]),
    }),
    v.description(
      'The name of an HTTP header that CloudFront removes from HTTP responses to requests that match the cache behavior that this response headers policy is attached to.',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyRemoveHeader' }),
)

export type ResponseHeadersPolicyRemoveHeader = v.InferOutput<
  typeof ResponseHeadersPolicyRemoveHeaderSchema
>

export const ResponseHeadersPolicyRemoveHeaderListSchema = v.pipe(
  v.array(v.intersect([ResponseHeadersPolicyRemoveHeaderSchema, v.any()])),
  v.metadata({ ref: 'ResponseHeadersPolicyRemoveHeaderList' }),
)

export type ResponseHeadersPolicyRemoveHeaderList = v.InferOutput<
  typeof ResponseHeadersPolicyRemoveHeaderListSchema
>

export const ResponseHeadersPolicyRemoveHeadersConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of HTTP header names in the list.')),
      ]),
      Items: v.optional(
        v.intersect([
          ResponseHeadersPolicyRemoveHeaderListSchema,
          v.pipe(v.any(), v.description('The list of HTTP header names.')),
        ]),
      ),
    }),
    v.description(
      'A list of HTTP header names that CloudFront removes from HTTP responses to requests that match the cache behavior that this response headers policy is attached to.',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyRemoveHeadersConfig' }),
)

export type ResponseHeadersPolicyRemoveHeadersConfig = v.InferOutput<
  typeof ResponseHeadersPolicyRemoveHeadersConfigSchema
>

export const ResponseHeadersPolicyConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Comment: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>A comment to describe the response headers policy.</p> <p>The comment cannot be longer than 128 characters.</p>',
            ),
          ),
        ]),
      ),
      Name: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A name to identify the response headers policy.</p> <p>The name must be unique for response headers policies in this Amazon Web Services account.</p>',
          ),
        ),
      ]),
      CorsConfig: v.optional(
        v.intersect([
          ResponseHeadersPolicyCorsConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'A configuration for a set of HTTP response headers that are used for cross-origin resource sharing (CORS).',
            ),
          ),
        ]),
      ),
      SecurityHeadersConfig: v.optional(
        v.intersect([
          ResponseHeadersPolicySecurityHeadersConfigSchema,
          v.pipe(
            v.any(),
            v.description('A configuration for a set of security-related HTTP response headers.'),
          ),
        ]),
      ),
      ServerTimingHeadersConfig: v.optional(
        v.intersect([
          ResponseHeadersPolicyServerTimingHeadersConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'A configuration for enabling the <code>Server-Timing</code> header in HTTP responses sent from CloudFront.',
            ),
          ),
        ]),
      ),
      CustomHeadersConfig: v.optional(
        v.intersect([
          ResponseHeadersPolicyCustomHeadersConfigSchema,
          v.pipe(
            v.any(),
            v.description('A configuration for a set of custom HTTP response headers.'),
          ),
        ]),
      ),
      RemoveHeadersConfig: v.optional(
        v.intersect([
          ResponseHeadersPolicyRemoveHeadersConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'A configuration for a set of HTTP headers to remove from the HTTP response.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      '<p>A response headers policy configuration.</p> <p>A response headers policy configuration contains metadata about the response headers policy, and configurations for sets of HTTP response headers.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyConfig' }),
)

export type ResponseHeadersPolicyConfig = v.InferOutput<typeof ResponseHeadersPolicyConfigSchema>

export const ResponseHeadersPolicySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier for the response headers policy.')),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description('The date and time when the response headers policy was last modified.'),
        ),
      ]),
      ResponseHeadersPolicyConfig: v.intersect([
        ResponseHeadersPolicyConfigSchema,
        v.pipe(v.any(), v.description('A response headers policy configuration.')),
      ]),
    }),
    v.description(
      '<p>A response headers policy.</p> <p>A response headers policy contains information about a set of HTTP response headers.</p> <p>After you create a response headers policy, you can use its ID to attach it to one or more cache behaviors in a CloudFront distribution. When it\'s attached to a cache behavior, the response headers policy affects the HTTP headers that CloudFront includes in HTTP responses to requests that match the cache behavior. CloudFront adds or removes response headers according to the configuration of the response headers policy.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/modifying-response-headers.html">Adding or removing HTTP headers in CloudFront responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicy' }),
)

export type ResponseHeadersPolicy = v.InferOutput<typeof ResponseHeadersPolicySchema>

export const CreateResponseHeadersPolicyResultSchema = v.pipe(
  v.partial(
    v.object({
      ResponseHeadersPolicy: v.intersect([
        ResponseHeadersPolicySchema,
        v.pipe(v.any(), v.description('Contains a response headers policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateResponseHeadersPolicyResult' }),
)

export type CreateResponseHeadersPolicyResult = v.InferOutput<
  typeof CreateResponseHeadersPolicyResultSchema
>

export const ResponseHeadersPolicyAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResponseHeadersPolicyAlreadyExists' }),
)

export type ResponseHeadersPolicyAlreadyExists = v.InferOutput<
  typeof ResponseHeadersPolicyAlreadyExistsSchema
>

export const TooManyResponseHeadersPoliciesSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyResponseHeadersPolicies' }),
)

export type TooManyResponseHeadersPolicies = v.InferOutput<
  typeof TooManyResponseHeadersPoliciesSchema
>

export const TooManyCustomHeadersInResponseHeadersPolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyCustomHeadersInResponseHeadersPolicy' }),
)

export type TooManyCustomHeadersInResponseHeadersPolicy = v.InferOutput<
  typeof TooManyCustomHeadersInResponseHeadersPolicySchema
>

export const TooLongCSPInResponseHeadersPolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooLongCSPInResponseHeadersPolicy' }),
)

export type TooLongCSPInResponseHeadersPolicy = v.InferOutput<
  typeof TooLongCSPInResponseHeadersPolicySchema
>

export const TooManyRemoveHeadersInResponseHeadersPolicySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyRemoveHeadersInResponseHeadersPolicy' }),
)

export type TooManyRemoveHeadersInResponseHeadersPolicy = v.InferOutput<
  typeof TooManyRemoveHeadersInResponseHeadersPolicySchema
>

export const S3OriginSchema = v.pipe(
  v.pipe(
    v.object({
      DomainName: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The DNS name of the Amazon S3 origin.')),
      ]),
      OriginAccessIdentity: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The CloudFront origin access identity to associate with the distribution. Use an origin access identity to configure the distribution so that end users can only access objects in an Amazon S3 bucket through CloudFront.</p> <p>If you want end users to be able to access objects using either the CloudFront URL or the Amazon S3 URL, specify an empty <code>OriginAccessIdentity</code> element.</p> <p>To delete the origin access identity from an existing distribution, update the distribution configuration and include an empty <code>OriginAccessIdentity</code> element.</p> <p>To replace the origin access identity, update the distribution configuration and specify the new origin access identity.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html">Using an Origin Access Identity to Restrict Access to Your Amazon S3 Content</a> in the <i> Amazon CloudFront Developer Guide</i>.</p>',
          ),
        ),
      ]),
    }),
    v.description(
      'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
    ),
  ),
  v.metadata({ ref: 'S3Origin' }),
)

export type S3Origin = v.InferOutput<typeof S3OriginSchema>

export const StreamingLoggingConfigSchema = v.pipe(
  v.pipe(
    v.object({
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specifies whether you want CloudFront to save access logs to an Amazon S3 bucket. If you don't want to enable logging when you create a streaming distribution or if you want to disable logging for an existing streaming distribution, specify <code>false</code> for <code>Enabled</code>, and specify <code>empty Bucket</code> and <code>Prefix</code> elements. If you specify <code>false</code> for <code>Enabled</code> but you specify values for <code>Bucket</code> and <code>Prefix</code>, the values are automatically deleted.",
          ),
        ),
      ]),
      Bucket: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 bucket to store the access logs in, for example, <code>myawslogbucket.s3.amazonaws.com</code>.',
          ),
        ),
      ]),
      Prefix: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "An optional string that you want CloudFront to prefix to the access log filenames for this streaming distribution, for example, <code>myprefix/</code>. If you want to enable logging, but you don't want to specify a prefix, you still must include an empty <code>Prefix</code> element in the <code>Logging</code> element.",
          ),
        ),
      ]),
    }),
    v.description(
      'A complex type that controls whether access logs are written for this streaming distribution.',
    ),
  ),
  v.metadata({ ref: 'StreamingLoggingConfig' }),
)

export type StreamingLoggingConfig = v.InferOutput<typeof StreamingLoggingConfigSchema>

export const StreamingDistributionConfigSchema = v.pipe(
  v.pipe(
    v.object({
      CallerReference: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A unique value (for example, a date-time stamp) that ensures that the request can't be replayed.</p> <p>If the value of <code>CallerReference</code> is new (regardless of the content of the <code>StreamingDistributionConfig</code> object), CloudFront creates a new distribution.</p> <p>If <code>CallerReference</code> is a value that you already sent in a previous request to create a distribution, CloudFront returns a <code>DistributionAlreadyExists</code> error.</p>",
          ),
        ),
      ]),
      S3Origin: v.intersect([
        S3OriginSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
          ),
        ),
      ]),
      Aliases: v.optional(
        v.intersect([
          AliasesSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains information about CNAMEs (alternate domain names), if any, for this streaming distribution.',
            ),
          ),
        ]),
      ),
      Comment: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('Any comments you want to include about the streaming distribution.'),
        ),
      ]),
      Logging: v.optional(
        v.intersect([
          StreamingLoggingConfigSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that controls whether access logs are written for the streaming distribution.',
            ),
          ),
        ]),
      ),
      TrustedSigners: v.intersect([
        TrustedSignersSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that specifies any Amazon Web Services accounts that you want to permit to create signed URLs for private content. If you want the distribution to use signed URLs, include this element; if you want the distribution to use public URLs, remove this element. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.',
          ),
        ),
      ]),
      PriceClass: v.optional(
        v.intersect([
          PriceClassSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains information about price class for this streaming distribution.',
            ),
          ),
        ]),
      ),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the streaming distribution is enabled to accept user requests for content.',
          ),
        ),
      ]),
    }),
    v.description("The RTMP distribution's configuration information."),
  ),
  v.metadata({ ref: 'StreamingDistributionConfig' }),
)

export type StreamingDistributionConfig = v.InferOutput<typeof StreamingDistributionConfigSchema>

export const StreamingDistributionSchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the RTMP distribution. For example: <code>EGTXBD79EXAMPLE</code>.',
          ),
        ),
      ]),
      ARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN (Amazon Resource Name) for the distribution. For example: <code>arn:aws:cloudfront::123456789012:distribution/EDFDVBD632BHDS5</code>, where <code>123456789012</code> is your Amazon Web Services account ID.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current status of the RTMP distribution. When the status is <code>Deployed</code>, the distribution's information is propagated to all CloudFront edge locations.",
          ),
        ),
      ]),
      LastModifiedTime: v.optional(
        v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The date and time that the distribution was last modified.'),
          ),
        ]),
      ),
      DomainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain name that corresponds to the streaming distribution, for example, <code>s5c39gqb8ow64r.cloudfront.net</code>.',
          ),
        ),
      ]),
      ActiveTrustedSigners: v.intersect([
        ActiveTrustedSignersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A complex type that lists the Amazon Web Services accounts, if any, that you included in the <code>TrustedSigners</code> complex type for this distribution. These are the accounts that you want to allow to create signed URLs for private content.</p> <p>The <code>Signer</code> complex type lists the Amazon Web Services account number of the trusted signer or <code>self</code> if the signer is the Amazon Web Services account that created the distribution. The <code>Signer</code> element also includes the IDs of any active CloudFront key pairs that are associated with the trusted signer\'s Amazon Web Services account. If no <code>KeyPairId</code> element appears for a <code>Signer</code>, that signer can\'t create signed URLs.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          ),
        ),
      ]),
      StreamingDistributionConfig: v.intersect([
        StreamingDistributionConfigSchema,
        v.pipe(
          v.any(),
          v.description('The current configuration information for the RTMP distribution.'),
        ),
      ]),
    }),
    v.description(
      'A streaming distribution tells CloudFront where you want RTMP content to be delivered from, and the details about how to track and manage content delivery.',
    ),
  ),
  v.metadata({ ref: 'StreamingDistribution' }),
)

export type StreamingDistribution = v.InferOutput<typeof StreamingDistributionSchema>

export const CreateStreamingDistributionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StreamingDistribution: v.intersect([
          StreamingDistributionSchema,
          v.pipe(v.any(), v.description("The streaming distribution's information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'CreateStreamingDistributionResult' }),
)

export type CreateStreamingDistributionResult = v.InferOutput<
  typeof CreateStreamingDistributionResultSchema
>

export const StreamingDistributionAlreadyExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'StreamingDistributionAlreadyExists' }),
)

export type StreamingDistributionAlreadyExists = v.InferOutput<
  typeof StreamingDistributionAlreadyExistsSchema
>

export const TooManyStreamingDistributionCNAMEsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyStreamingDistributionCNAMEs' }),
)

export type TooManyStreamingDistributionCNAMEs = v.InferOutput<
  typeof TooManyStreamingDistributionCNAMEsSchema
>

export const TooManyStreamingDistributionsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TooManyStreamingDistributions' }),
)

export type TooManyStreamingDistributions = v.InferOutput<
  typeof TooManyStreamingDistributionsSchema
>

export const CreateStreamingDistributionWithTagsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StreamingDistribution: v.intersect([
          StreamingDistributionSchema,
          v.pipe(v.any(), v.description("The streaming distribution's information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'CreateStreamingDistributionWithTagsResult' }),
)

export type CreateStreamingDistributionWithTagsResult = v.InferOutput<
  typeof CreateStreamingDistributionWithTagsResultSchema
>

export const IllegalDeleteSchema = v.pipe(v.any(), v.metadata({ ref: 'IllegalDelete' }))

export type IllegalDelete = v.InferOutput<typeof IllegalDeleteSchema>

export const CachePolicyInUseSchema = v.pipe(v.any(), v.metadata({ ref: 'CachePolicyInUse' }))

export type CachePolicyInUse = v.InferOutput<typeof CachePolicyInUseSchema>

export const NoSuchCloudFrontOriginAccessIdentitySchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchCloudFrontOriginAccessIdentity' }),
)

export type NoSuchCloudFrontOriginAccessIdentity = v.InferOutput<
  typeof NoSuchCloudFrontOriginAccessIdentitySchema
>

export const CloudFrontOriginAccessIdentityInUseSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CloudFrontOriginAccessIdentityInUse' }),
)

export type CloudFrontOriginAccessIdentityInUse = v.InferOutput<
  typeof CloudFrontOriginAccessIdentityInUseSchema
>

export const DistributionNotDisabledSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'DistributionNotDisabled' }),
)

export type DistributionNotDisabled = v.InferOutput<typeof DistributionNotDisabledSchema>

export const FieldLevelEncryptionConfigInUseSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FieldLevelEncryptionConfigInUse' }),
)

export type FieldLevelEncryptionConfigInUse = v.InferOutput<
  typeof FieldLevelEncryptionConfigInUseSchema
>

export const FieldLevelEncryptionProfileInUseSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'FieldLevelEncryptionProfileInUse' }),
)

export type FieldLevelEncryptionProfileInUse = v.InferOutput<
  typeof FieldLevelEncryptionProfileInUseSchema
>

export const NoSuchFunctionExistsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchFunctionExists' }),
)

export type NoSuchFunctionExists = v.InferOutput<typeof NoSuchFunctionExistsSchema>

export const FunctionInUseSchema = v.pipe(v.any(), v.metadata({ ref: 'FunctionInUse' }))

export type FunctionInUse = v.InferOutput<typeof FunctionInUseSchema>

export const NoSuchResourceSchema = v.pipe(v.any(), v.metadata({ ref: 'NoSuchResource' }))

export type NoSuchResource = v.InferOutput<typeof NoSuchResourceSchema>

export const ResourceInUseSchema = v.pipe(v.any(), v.metadata({ ref: 'ResourceInUse' }))

export type ResourceInUse = v.InferOutput<typeof ResourceInUseSchema>

export const DeleteMonitoringSubscriptionResultSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteMonitoringSubscriptionResult' }),
)

export type DeleteMonitoringSubscriptionResult = v.InferOutput<
  typeof DeleteMonitoringSubscriptionResultSchema
>

export const NoSuchMonitoringSubscriptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchMonitoringSubscription' }),
)

export type NoSuchMonitoringSubscription = v.InferOutput<typeof NoSuchMonitoringSubscriptionSchema>

export const NoSuchOriginAccessControlSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchOriginAccessControl' }),
)

export type NoSuchOriginAccessControl = v.InferOutput<typeof NoSuchOriginAccessControlSchema>

export const OriginAccessControlInUseSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OriginAccessControlInUse' }),
)

export type OriginAccessControlInUse = v.InferOutput<typeof OriginAccessControlInUseSchema>

export const OriginRequestPolicyInUseSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'OriginRequestPolicyInUse' }),
)

export type OriginRequestPolicyInUse = v.InferOutput<typeof OriginRequestPolicyInUseSchema>

export const PublicKeyInUseSchema = v.pipe(v.any(), v.metadata({ ref: 'PublicKeyInUse' }))

export type PublicKeyInUse = v.InferOutput<typeof PublicKeyInUseSchema>

export const RealtimeLogConfigInUseSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'RealtimeLogConfigInUse' }),
)

export type RealtimeLogConfigInUse = v.InferOutput<typeof RealtimeLogConfigInUseSchema>

export const ResponseHeadersPolicyInUseSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ResponseHeadersPolicyInUse' }),
)

export type ResponseHeadersPolicyInUse = v.InferOutput<typeof ResponseHeadersPolicyInUseSchema>

export const StreamingDistributionNotDisabledSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'StreamingDistributionNotDisabled' }),
)

export type StreamingDistributionNotDisabled = v.InferOutput<
  typeof StreamingDistributionNotDisabledSchema
>

export const NoSuchStreamingDistributionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'NoSuchStreamingDistribution' }),
)

export type NoSuchStreamingDistribution = v.InferOutput<typeof NoSuchStreamingDistributionSchema>

export const DescribeFunctionResultSchema = v.pipe(
  v.partial(
    v.object({
      FunctionSummary: v.intersect([
        FunctionSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains configuration information and metadata about a CloudFront function.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeFunctionResult' }),
)

export type DescribeFunctionResult = v.InferOutput<typeof DescribeFunctionResultSchema>

export const GetCachePolicyResultSchema = v.pipe(
  v.partial(
    v.object({
      CachePolicy: v.intersect([
        CachePolicySchema,
        v.pipe(v.any(), v.description('The cache policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCachePolicyResult' }),
)

export type GetCachePolicyResult = v.InferOutput<typeof GetCachePolicyResultSchema>

export const GetCachePolicyConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      CachePolicyConfig: v.intersect([
        CachePolicyConfigSchema,
        v.pipe(v.any(), v.description('The cache policy configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetCachePolicyConfigResult' }),
)

export type GetCachePolicyConfigResult = v.InferOutput<typeof GetCachePolicyConfigResultSchema>

export const GetCloudFrontOriginAccessIdentityResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudFrontOriginAccessIdentity: v.intersect([
          CloudFrontOriginAccessIdentitySchema,
          v.pipe(v.any(), v.description("The origin access identity's information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'GetCloudFrontOriginAccessIdentityResult' }),
)

export type GetCloudFrontOriginAccessIdentityResult = v.InferOutput<
  typeof GetCloudFrontOriginAccessIdentityResultSchema
>

export const GetCloudFrontOriginAccessIdentityConfigResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudFrontOriginAccessIdentityConfig: v.intersect([
          CloudFrontOriginAccessIdentityConfigSchema,
          v.pipe(v.any(), v.description("The origin access identity's configuration information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'GetCloudFrontOriginAccessIdentityConfigResult' }),
)

export type GetCloudFrontOriginAccessIdentityConfigResult = v.InferOutput<
  typeof GetCloudFrontOriginAccessIdentityConfigResultSchema
>

export const GetContinuousDeploymentPolicyResultSchema = v.pipe(
  v.partial(
    v.object({
      ContinuousDeploymentPolicy: v.intersect([
        ContinuousDeploymentPolicySchema,
        v.pipe(v.any(), v.description('A continuous deployment policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetContinuousDeploymentPolicyResult' }),
)

export type GetContinuousDeploymentPolicyResult = v.InferOutput<
  typeof GetContinuousDeploymentPolicyResultSchema
>

export const GetContinuousDeploymentPolicyConfigResultSchema = v.pipe(
  v.partial(v.object({ ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfigSchema })),
  v.metadata({ ref: 'GetContinuousDeploymentPolicyConfigResult' }),
)

export type GetContinuousDeploymentPolicyConfigResult = v.InferOutput<
  typeof GetContinuousDeploymentPolicyConfigResultSchema
>

export const GetDistributionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Distribution: v.intersect([
          DistributionSchema,
          v.pipe(v.any(), v.description("The distribution's information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'GetDistributionResult' }),
)

export type GetDistributionResult = v.InferOutput<typeof GetDistributionResultSchema>

export const GetDistributionConfigResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DistributionConfig: v.intersect([
          DistributionConfigSchema,
          v.pipe(v.any(), v.description("The distribution's configuration information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'GetDistributionConfigResult' }),
)

export type GetDistributionConfigResult = v.InferOutput<typeof GetDistributionConfigResultSchema>

export const GetFieldLevelEncryptionResultSchema = v.pipe(
  v.partial(
    v.object({
      FieldLevelEncryption: v.intersect([
        FieldLevelEncryptionSchema,
        v.pipe(
          v.any(),
          v.description('Return the field-level encryption configuration information.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFieldLevelEncryptionResult' }),
)

export type GetFieldLevelEncryptionResult = v.InferOutput<
  typeof GetFieldLevelEncryptionResultSchema
>

export const GetFieldLevelEncryptionConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      FieldLevelEncryptionConfig: v.intersect([
        FieldLevelEncryptionConfigSchema,
        v.pipe(
          v.any(),
          v.description('Return the field-level encryption configuration information.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFieldLevelEncryptionConfigResult' }),
)

export type GetFieldLevelEncryptionConfigResult = v.InferOutput<
  typeof GetFieldLevelEncryptionConfigResultSchema
>

export const GetFieldLevelEncryptionProfileResultSchema = v.pipe(
  v.partial(
    v.object({
      FieldLevelEncryptionProfile: v.intersect([
        FieldLevelEncryptionProfileSchema,
        v.pipe(v.any(), v.description('Return the field-level encryption profile information.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFieldLevelEncryptionProfileResult' }),
)

export type GetFieldLevelEncryptionProfileResult = v.InferOutput<
  typeof GetFieldLevelEncryptionProfileResultSchema
>

export const GetFieldLevelEncryptionProfileConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      FieldLevelEncryptionProfileConfig: v.intersect([
        FieldLevelEncryptionProfileConfigSchema,
        v.pipe(
          v.any(),
          v.description('Return the field-level encryption profile configuration information.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFieldLevelEncryptionProfileConfigResult' }),
)

export type GetFieldLevelEncryptionProfileConfigResult = v.InferOutput<
  typeof GetFieldLevelEncryptionProfileConfigResultSchema
>

export const FunctionBlobSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40960)),
  v.metadata({ ref: 'FunctionBlob' }),
)

export type FunctionBlob = v.InferOutput<typeof FunctionBlobSchema>

export const GetFunctionResultSchema = v.pipe(
  v.partial(
    v.object({
      FunctionCode: v.intersect([
        FunctionBlobSchema,
        v.pipe(v.any(), v.description('The function code of a CloudFront function.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetFunctionResult' }),
)

export type GetFunctionResult = v.InferOutput<typeof GetFunctionResultSchema>

export const GetInvalidationResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Invalidation: v.intersect([
          InvalidationSchema,
          v.pipe(
            v.any(),
            v.description(
              'The invalidation\'s information. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/InvalidationDatatype.html">Invalidation Complex Type</a>.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'GetInvalidationResult' }),
)

export type GetInvalidationResult = v.InferOutput<typeof GetInvalidationResultSchema>

export const NoSuchInvalidationSchema = v.pipe(v.any(), v.metadata({ ref: 'NoSuchInvalidation' }))

export type NoSuchInvalidation = v.InferOutput<typeof NoSuchInvalidationSchema>

export const GetKeyGroupResultSchema = v.pipe(
  v.partial(
    v.object({
      KeyGroup: v.intersect([KeyGroupSchema, v.pipe(v.any(), v.description('The key group.'))]),
    }),
  ),
  v.metadata({ ref: 'GetKeyGroupResult' }),
)

export type GetKeyGroupResult = v.InferOutput<typeof GetKeyGroupResultSchema>

export const GetKeyGroupConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      KeyGroupConfig: v.intersect([
        KeyGroupConfigSchema,
        v.pipe(v.any(), v.description('The key group configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetKeyGroupConfigResult' }),
)

export type GetKeyGroupConfigResult = v.InferOutput<typeof GetKeyGroupConfigResultSchema>

export const GetMonitoringSubscriptionResultSchema = v.pipe(
  v.partial(
    v.object({
      MonitoringSubscription: v.intersect([
        MonitoringSubscriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetMonitoringSubscriptionResult' }),
)

export type GetMonitoringSubscriptionResult = v.InferOutput<
  typeof GetMonitoringSubscriptionResultSchema
>

export const GetOriginAccessControlResultSchema = v.pipe(
  v.partial(
    v.object({
      OriginAccessControl: v.intersect([
        OriginAccessControlSchema,
        v.pipe(
          v.any(),
          v.description('Contains an origin access control, including its unique identifier.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetOriginAccessControlResult' }),
)

export type GetOriginAccessControlResult = v.InferOutput<typeof GetOriginAccessControlResultSchema>

export const GetOriginAccessControlConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      OriginAccessControlConfig: v.intersect([
        OriginAccessControlConfigSchema,
        v.pipe(v.any(), v.description('Contains an origin access control configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetOriginAccessControlConfigResult' }),
)

export type GetOriginAccessControlConfigResult = v.InferOutput<
  typeof GetOriginAccessControlConfigResultSchema
>

export const GetOriginRequestPolicyResultSchema = v.pipe(
  v.partial(
    v.object({
      OriginRequestPolicy: v.intersect([
        OriginRequestPolicySchema,
        v.pipe(v.any(), v.description('The origin request policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetOriginRequestPolicyResult' }),
)

export type GetOriginRequestPolicyResult = v.InferOutput<typeof GetOriginRequestPolicyResultSchema>

export const GetOriginRequestPolicyConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      OriginRequestPolicyConfig: v.intersect([
        OriginRequestPolicyConfigSchema,
        v.pipe(v.any(), v.description('The origin request policy configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetOriginRequestPolicyConfigResult' }),
)

export type GetOriginRequestPolicyConfigResult = v.InferOutput<
  typeof GetOriginRequestPolicyConfigResultSchema
>

export const GetPublicKeyResultSchema = v.pipe(
  v.partial(
    v.object({
      PublicKey: v.intersect([PublicKeySchema, v.pipe(v.any(), v.description('The public key.'))]),
    }),
  ),
  v.metadata({ ref: 'GetPublicKeyResult' }),
)

export type GetPublicKeyResult = v.InferOutput<typeof GetPublicKeyResultSchema>

export const GetPublicKeyConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      PublicKeyConfig: v.intersect([
        PublicKeyConfigSchema,
        v.pipe(v.any(), v.description('A public key configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetPublicKeyConfigResult' }),
)

export type GetPublicKeyConfigResult = v.InferOutput<typeof GetPublicKeyConfigResultSchema>

export const GetRealtimeLogConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      RealtimeLogConfig: v.intersect([
        RealtimeLogConfigSchema,
        v.pipe(v.any(), v.description('A real-time log configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRealtimeLogConfigResult' }),
)

export type GetRealtimeLogConfigResult = v.InferOutput<typeof GetRealtimeLogConfigResultSchema>

export const GetResponseHeadersPolicyResultSchema = v.pipe(
  v.partial(
    v.object({
      ResponseHeadersPolicy: v.intersect([
        ResponseHeadersPolicySchema,
        v.pipe(v.any(), v.description('Contains a response headers policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResponseHeadersPolicyResult' }),
)

export type GetResponseHeadersPolicyResult = v.InferOutput<
  typeof GetResponseHeadersPolicyResultSchema
>

export const GetResponseHeadersPolicyConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      ResponseHeadersPolicyConfig: v.intersect([
        ResponseHeadersPolicyConfigSchema,
        v.pipe(v.any(), v.description('Contains a response headers policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetResponseHeadersPolicyConfigResult' }),
)

export type GetResponseHeadersPolicyConfigResult = v.InferOutput<
  typeof GetResponseHeadersPolicyConfigResultSchema
>

export const GetStreamingDistributionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StreamingDistribution: v.intersect([
          StreamingDistributionSchema,
          v.pipe(v.any(), v.description("The streaming distribution's information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'GetStreamingDistributionResult' }),
)

export type GetStreamingDistributionResult = v.InferOutput<
  typeof GetStreamingDistributionResultSchema
>

export const GetStreamingDistributionConfigResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StreamingDistributionConfig: v.intersect([
          StreamingDistributionConfigSchema,
          v.pipe(v.any(), v.description("The streaming distribution's configuration information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'GetStreamingDistributionConfigResult' }),
)

export type GetStreamingDistributionConfigResult = v.InferOutput<
  typeof GetStreamingDistributionConfigResultSchema
>

export const CachePolicyTypeSchema = v.pipe(
  v.picklist(['managed', 'custom']),
  v.metadata({ ref: 'CachePolicyType' }),
)

export type CachePolicyType = v.InferOutput<typeof CachePolicyTypeSchema>

export const CachePolicySummarySchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        CachePolicyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of cache policy, either <code>managed</code> (created by Amazon Web Services) or <code>custom</code> (created in this Amazon Web Services account).',
          ),
        ),
      ]),
      CachePolicy: v.intersect([
        CachePolicySchema,
        v.pipe(v.any(), v.description('The cache policy.')),
      ]),
    }),
    v.description('Contains a cache policy.'),
  ),
  v.metadata({ ref: 'CachePolicySummary' }),
)

export type CachePolicySummary = v.InferOutput<typeof CachePolicySummarySchema>

export const CachePolicySummaryListSchema = v.pipe(
  v.array(v.intersect([CachePolicySummarySchema, v.any()])),
  v.metadata({ ref: 'CachePolicySummaryList' }),
)

export type CachePolicySummaryList = v.InferOutput<typeof CachePolicySummaryListSchema>

export const CachePolicyListSchema = v.pipe(
  v.pipe(
    v.object({
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing cache policies where you left off.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of cache policies requested.')),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The total number of cache policies returned in the response.'),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          CachePolicySummaryListSchema,
          v.pipe(v.any(), v.description('Contains the cache policies in the list.')),
        ]),
      ),
    }),
    v.description('A list of cache policies.'),
  ),
  v.metadata({ ref: 'CachePolicyList' }),
)

export type CachePolicyList = v.InferOutput<typeof CachePolicyListSchema>

export const ListCachePoliciesResultSchema = v.pipe(
  v.partial(
    v.object({
      CachePolicyList: v.intersect([
        CachePolicyListSchema,
        v.pipe(v.any(), v.description('A list of cache policies.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCachePoliciesResult' }),
)

export type ListCachePoliciesResult = v.InferOutput<typeof ListCachePoliciesResultSchema>

export const CloudFrontOriginAccessIdentitySummarySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID for the origin access identity. For example: <code>E74FTE3AJFJ256A</code>.',
          ),
        ),
      ]),
      S3CanonicalUserId: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon S3 canonical user ID for the origin access identity, which you use when giving the origin access identity read permission to an object in Amazon S3.',
          ),
        ),
      ]),
      Comment: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The comment for this origin access identity, as originally specified when created.',
          ),
        ),
      ]),
    }),
    v.description('Summary of the information about a CloudFront origin access identity.'),
  ),
  v.metadata({ ref: 'CloudFrontOriginAccessIdentitySummary' }),
)

export type CloudFrontOriginAccessIdentitySummary = v.InferOutput<
  typeof CloudFrontOriginAccessIdentitySummarySchema
>

export const CloudFrontOriginAccessIdentitySummaryListSchema = v.pipe(
  v.array(v.intersect([CloudFrontOriginAccessIdentitySummarySchema, v.any()])),
  v.metadata({ ref: 'CloudFrontOriginAccessIdentitySummaryList' }),
)

export type CloudFrontOriginAccessIdentitySummaryList = v.InferOutput<
  typeof CloudFrontOriginAccessIdentitySummaryListSchema
>

export const CloudFrontOriginAccessIdentityListSchema = v.pipe(
  v.pipe(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Use this when paginating results to indicate where to begin in your list of origin access identities. The results include identities in the list that occur after the marker. To get the next page of results, set the <code>Marker</code> to the value of the <code>NextMarker</code> from the current page's response (which is also the ID of the last identity on that page).",
          ),
        ),
      ]),
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value you can use for the <code>Marker</code> request parameter to continue listing your origin access identities where they left off.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of origin access identities you want in the response body.',
          ),
        ),
      ]),
      IsTruncated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether more origin access identities remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more items in the list.',
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of CloudFront origin access identities that were created by the current Amazon Web Services account.',
          ),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          CloudFrontOriginAccessIdentitySummaryListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains one <code>CloudFrontOriginAccessIdentitySummary</code> element for each origin access identity that was created by the current Amazon Web Services account.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'Lists the origin access identities for CloudFront.Send a <code>GET</code> request to the <code>/<i>CloudFront API version</i>/origin-access-identity/cloudfront</code> resource. The response includes a <code>CloudFrontOriginAccessIdentityList</code> element with zero or more <code>CloudFrontOriginAccessIdentitySummary</code> child elements. By default, your entire list of origin access identities is returned in one single page. If the list is long, you can paginate it using the <code>MaxItems</code> and <code>Marker</code> parameters.',
    ),
  ),
  v.metadata({ ref: 'CloudFrontOriginAccessIdentityList' }),
)

export type CloudFrontOriginAccessIdentityList = v.InferOutput<
  typeof CloudFrontOriginAccessIdentityListSchema
>

export const ListCloudFrontOriginAccessIdentitiesResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudFrontOriginAccessIdentityList: v.intersect([
          CloudFrontOriginAccessIdentityListSchema,
          v.pipe(
            v.any(),
            v.description('The <code>CloudFrontOriginAccessIdentityList</code> type.'),
          ),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'ListCloudFrontOriginAccessIdentitiesResult' }),
)

export type ListCloudFrontOriginAccessIdentitiesResult = v.InferOutput<
  typeof ListCloudFrontOriginAccessIdentitiesResultSchema
>

export const ConflictingAliasSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Alias: v.intersect([
          StringSchema,
          v.pipe(v.any(), v.description('An alias (also called a CNAME).')),
        ]),
        DistributionId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The (partially hidden) ID of the CloudFront distribution associated with the alias.',
            ),
          ),
        ]),
        AccountId: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              "The (partially hidden) ID of the Amazon Web Services account that owns the distribution that's associated with the alias.",
            ),
          ),
        ]),
      }),
    ),
    v.description(
      "An alias (also called a CNAME) and the CloudFront distribution and Amazon Web Services account ID that it's associated with. The distribution and account IDs are partially hidden, which allows you to identify the distributions and accounts that you own, but helps to protect the information of ones that you don't own.",
    ),
  ),
  v.metadata({ ref: 'ConflictingAlias' }),
)

export type ConflictingAlias = v.InferOutput<typeof ConflictingAliasSchema>

export const ConflictingAliasesSchema = v.pipe(
  v.array(v.intersect([ConflictingAliasSchema, v.any()])),
  v.metadata({ ref: 'ConflictingAliases' }),
)

export type ConflictingAliases = v.InferOutput<typeof ConflictingAliasesSchema>

export const ConflictingAliasesListSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        NextMarker: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing conflicting aliases where you left off.',
            ),
          ),
        ]),
        MaxItems: v.intersect([
          IntegerSchema,
          v.pipe(v.any(), v.description('The maximum number of conflicting aliases requested.')),
        ]),
        Quantity: v.intersect([
          IntegerSchema,
          v.pipe(
            v.any(),
            v.description('The number of conflicting aliases returned in the response.'),
          ),
        ]),
        Items: v.intersect([
          ConflictingAliasesSchema,
          v.pipe(v.any(), v.description('Contains the conflicting aliases in the list.')),
        ]),
      }),
    ),
    v.description(
      "A list of aliases (also called CNAMEs) and the CloudFront distributions and Amazon Web Services accounts that they are associated with. In the list, the distribution and account IDs are partially hidden, which allows you to identify the distributions and accounts that you own, but helps to protect the information of ones that you don't own.",
    ),
  ),
  v.metadata({ ref: 'ConflictingAliasesList' }),
)

export type ConflictingAliasesList = v.InferOutput<typeof ConflictingAliasesListSchema>

export const ListConflictingAliasesResultSchema = v.pipe(
  v.partial(
    v.object({
      ConflictingAliasesList: v.intersect([
        ConflictingAliasesListSchema,
        v.pipe(v.any(), v.description('A list of conflicting aliases.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListConflictingAliasesResult' }),
)

export type ListConflictingAliasesResult = v.InferOutput<typeof ListConflictingAliasesResultSchema>

export const ContinuousDeploymentPolicySummarySchema = v.pipe(
  v.pipe(
    v.object({
      ContinuousDeploymentPolicy: v.intersect([
        ContinuousDeploymentPolicySchema,
        v.pipe(v.any(), v.description('The continuous deployment policy.')),
      ]),
    }),
    v.description('A summary of the information about your continuous deployment policies.'),
  ),
  v.metadata({ ref: 'ContinuousDeploymentPolicySummary' }),
)

export type ContinuousDeploymentPolicySummary = v.InferOutput<
  typeof ContinuousDeploymentPolicySummarySchema
>

export const ContinuousDeploymentPolicySummaryListSchema = v.pipe(
  v.array(v.intersect([ContinuousDeploymentPolicySummarySchema, v.any()])),
  v.metadata({ ref: 'ContinuousDeploymentPolicySummaryList' }),
)

export type ContinuousDeploymentPolicySummaryList = v.InferOutput<
  typeof ContinuousDeploymentPolicySummaryListSchema
>

export const ContinuousDeploymentPolicyListSchema = v.pipe(
  v.pipe(
    v.object({
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates the next page of continuous deployment policies. To get the next page of the list, use this value in the <code>Marker</code> field of your request.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of continuous deployment policies that were specified in your request.',
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The total number of continuous deployment policies in your Amazon Web Services account, regardless of the <code>MaxItems</code> value.',
          ),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          ContinuousDeploymentPolicySummaryListSchema,
          v.pipe(v.any(), v.description('A list of continuous deployment policy items.')),
        ]),
      ),
    }),
    v.description('Contains a list of continuous deployment policies.'),
  ),
  v.metadata({ ref: 'ContinuousDeploymentPolicyList' }),
)

export type ContinuousDeploymentPolicyList = v.InferOutput<
  typeof ContinuousDeploymentPolicyListSchema
>

export const ListContinuousDeploymentPoliciesResultSchema = v.pipe(
  v.partial(
    v.object({
      ContinuousDeploymentPolicyList: v.intersect([
        ContinuousDeploymentPolicyListSchema,
        v.pipe(v.any(), v.description('A list of continuous deployment policies.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListContinuousDeploymentPoliciesResult' }),
)

export type ListContinuousDeploymentPoliciesResult = v.InferOutput<
  typeof ListContinuousDeploymentPoliciesResultSchema
>

export const DistributionSummarySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the distribution. For example: <code>EDFDVBD632BHDS5</code>.',
          ),
        ),
      ]),
      ARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN (Amazon Resource Name) for the distribution. For example: <code>arn:aws:cloudfront::123456789012:distribution/EDFDVBD632BHDS5</code>, where <code>123456789012</code> is your Amazon Web Services account ID.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "The current status of the distribution. When the status is <code>Deployed</code>, the distribution's information is propagated to all CloudFront edge locations.",
          ),
        ),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time the distribution was last modified.')),
      ]),
      DomainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain name that corresponds to the distribution, for example, <code>d111111abcdef8.cloudfront.net</code>.',
          ),
        ),
      ]),
      Aliases: v.intersect([
        AliasesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
          ),
        ),
      ]),
      Origins: v.intersect([
        OriginsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about origins for this distribution.',
          ),
        ),
      ]),
      OriginGroups: v.optional(
        v.intersect([
          OriginGroupsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains information about origin groups for this distribution.',
            ),
          ),
        ]),
      ),
      DefaultCacheBehavior: v.intersect([
        DefaultCacheBehaviorSchema,
        v.pipe(
          v.any(),
          v.description(
            "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if files don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
          ),
        ),
      ]),
      CacheBehaviors: v.intersect([
        CacheBehaviorsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains zero or more <code>CacheBehavior</code> elements.',
          ),
        ),
      ]),
      CustomErrorResponses: v.intersect([
        CustomErrorResponsesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains zero or more <code>CustomErrorResponses</code> elements.',
          ),
        ),
      ]),
      Comment: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The comment originally specified when this distribution was created.'),
        ),
      ]),
      PriceClass: v.intersect([
        PriceClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about price class for this streaming distribution.',
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the distribution is enabled to accept user requests for content.'),
        ),
      ]),
      ViewerCertificate: v.intersect([
        ViewerCertificateSchema,
        v.pipe(
          v.any(),
          v.description(
            "A complex type that determines the distribution's SSL/TLS configuration for communicating with viewers.",
          ),
        ),
      ]),
      Restrictions: v.intersect([
        RestrictionsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that identifies ways in which you want to restrict distribution of your content.',
          ),
        ),
      ]),
      WebACLId: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The Web ACL Id (if any) associated with the distribution.')),
      ]),
      HttpVersion: v.intersect([
        HttpVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            "Specify the maximum HTTP version that you want viewers to use to communicate with CloudFront. The default value for new web distributions is <code>http2</code>. Viewers that don't support <code>HTTP/2</code> will automatically use an earlier version.",
          ),
        ),
      ]),
      IsIPV6Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether CloudFront responds to IPv6 DNS requests with an IPv6 address for your distribution.',
          ),
        ),
      ]),
      AliasICPRecordals: v.optional(
        v.intersect([
          AliasICPRecordalsSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
            ),
          ),
        ]),
      ),
      Staging: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description('Whether the primary distribution has a staging distribution enabled.'),
        ),
      ]),
    }),
    v.description('A summary of the information about a CloudFront distribution.'),
  ),
  v.metadata({ ref: 'DistributionSummary' }),
)

export type DistributionSummary = v.InferOutput<typeof DistributionSummarySchema>

export const DistributionSummaryListSchema = v.pipe(
  v.array(v.intersect([DistributionSummarySchema, v.any()])),
  v.metadata({ ref: 'DistributionSummaryList' }),
)

export type DistributionSummaryList = v.InferOutput<typeof DistributionSummaryListSchema>

export const DistributionListSchema = v.pipe(
  v.pipe(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The value you provided for the <code>Marker</code> request parameter.'),
        ),
      ]),
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value you can use for the <code>Marker</code> request parameter to continue listing your distributions where they left off.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The value you provided for the <code>MaxItems</code> request parameter.'),
        ),
      ]),
      IsTruncated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether more distributions remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more distributions in the list.',
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of distributions that were created by the current Amazon Web Services account.',
          ),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          DistributionSummaryListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains one <code>DistributionSummary</code> element for each distribution that was created by the current Amazon Web Services account.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A distribution list.'),
  ),
  v.metadata({ ref: 'DistributionList' }),
)

export type DistributionList = v.InferOutput<typeof DistributionListSchema>

export const ListDistributionsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DistributionList: v.intersect([
          DistributionListSchema,
          v.pipe(v.any(), v.description('The <code>DistributionList</code> type.')),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'ListDistributionsResult' }),
)

export type ListDistributionsResult = v.InferOutput<typeof ListDistributionsResultSchema>

export const DistributionIdListSummarySchema = v.pipe(
  v.array(v.intersect([StringSchema, v.any()])),
  v.metadata({ ref: 'DistributionIdListSummary' }),
)

export type DistributionIdListSummary = v.InferOutput<typeof DistributionIdListSummarySchema>

export const DistributionIdListSchema = v.pipe(
  v.pipe(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The value provided in the <code>Marker</code> request field.'),
        ),
      ]),
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing distribution IDs where you left off.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of distribution IDs requested.')),
      ]),
      IsTruncated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether more distribution IDs remain to be listed. If your results were truncated, you can make a subsequent request using the <code>Marker</code> request field to retrieve more distribution IDs in the list.',
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The total number of distribution IDs returned in the response.'),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          DistributionIdListSummarySchema,
          v.pipe(v.any(), v.description('Contains the distribution IDs in the list.')),
        ]),
      ),
    }),
    v.description('A list of distribution IDs.'),
  ),
  v.metadata({ ref: 'DistributionIdList' }),
)

export type DistributionIdList = v.InferOutput<typeof DistributionIdListSchema>

export const ListDistributionsByCachePolicyIdResultSchema = v.pipe(
  v.partial(
    v.object({
      DistributionIdList: v.intersect([
        DistributionIdListSchema,
        v.pipe(v.any(), v.description('A list of distribution IDs.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDistributionsByCachePolicyIdResult' }),
)

export type ListDistributionsByCachePolicyIdResult = v.InferOutput<
  typeof ListDistributionsByCachePolicyIdResultSchema
>

export const ListDistributionsByKeyGroupResultSchema = v.pipe(
  v.partial(v.object({ DistributionIdList: DistributionIdListSchema })),
  v.metadata({ ref: 'ListDistributionsByKeyGroupResult' }),
)

export type ListDistributionsByKeyGroupResult = v.InferOutput<
  typeof ListDistributionsByKeyGroupResultSchema
>

export const ListDistributionsByOriginRequestPolicyIdResultSchema = v.pipe(
  v.partial(
    v.object({
      DistributionIdList: v.intersect([
        DistributionIdListSchema,
        v.pipe(v.any(), v.description('A list of distribution IDs.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDistributionsByOriginRequestPolicyIdResult' }),
)

export type ListDistributionsByOriginRequestPolicyIdResult = v.InferOutput<
  typeof ListDistributionsByOriginRequestPolicyIdResultSchema
>

export const ListDistributionsByRealtimeLogConfigResultSchema = v.pipe(
  v.partial(v.object({ DistributionList: DistributionListSchema })),
  v.metadata({ ref: 'ListDistributionsByRealtimeLogConfigResult' }),
)

export type ListDistributionsByRealtimeLogConfigResult = v.InferOutput<
  typeof ListDistributionsByRealtimeLogConfigResultSchema
>

export const ListDistributionsByResponseHeadersPolicyIdResultSchema = v.pipe(
  v.partial(v.object({ DistributionIdList: DistributionIdListSchema })),
  v.metadata({ ref: 'ListDistributionsByResponseHeadersPolicyIdResult' }),
)

export type ListDistributionsByResponseHeadersPolicyIdResult = v.InferOutput<
  typeof ListDistributionsByResponseHeadersPolicyIdResultSchema
>

export const ListDistributionsByWebACLIdResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        DistributionList: v.intersect([
          DistributionListSchema,
          v.pipe(v.any(), v.description('The <code>DistributionList</code> type.')),
        ]),
      }),
    ),
    v.description(
      'The response to a request to list the distributions that are associated with a specified WAF web ACL.',
    ),
  ),
  v.metadata({ ref: 'ListDistributionsByWebACLIdResult' }),
)

export type ListDistributionsByWebACLIdResult = v.InferOutput<
  typeof ListDistributionsByWebACLIdResultSchema
>

export const FieldLevelEncryptionSummarySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID of a field-level encryption item.')),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last time that the summary of field-level encryption items was modified.',
          ),
        ),
      ]),
      Comment: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional comment about the field-level encryption item. The comment cannot be longer than 128 characters.',
            ),
          ),
        ]),
      ),
      QueryArgProfileConfig: v.optional(
        v.intersect([
          QueryArgProfileConfigSchema,
          v.pipe(v.any(), v.description('A summary of a query argument-profile mapping.')),
        ]),
      ),
      ContentTypeProfileConfig: v.optional(
        v.intersect([
          ContentTypeProfileConfigSchema,
          v.pipe(v.any(), v.description('A summary of a content type-profile mapping.')),
        ]),
      ),
    }),
    v.description('A summary of a field-level encryption item.'),
  ),
  v.metadata({ ref: 'FieldLevelEncryptionSummary' }),
)

export type FieldLevelEncryptionSummary = v.InferOutput<typeof FieldLevelEncryptionSummarySchema>

export const FieldLevelEncryptionSummaryListSchema = v.pipe(
  v.array(v.intersect([FieldLevelEncryptionSummarySchema, v.any()])),
  v.metadata({ ref: 'FieldLevelEncryptionSummaryList' }),
)

export type FieldLevelEncryptionSummaryList = v.InferOutput<
  typeof FieldLevelEncryptionSummaryListSchema
>

export const FieldLevelEncryptionListSchema = v.pipe(
  v.pipe(
    v.object({
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there are more elements to be listed, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your configurations where you left off.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of elements you want in the response body.'),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of field-level encryption items.')),
      ]),
      Items: v.optional(
        v.intersect([
          FieldLevelEncryptionSummaryListSchema,
          v.pipe(v.any(), v.description('An array of field-level encryption items.')),
        ]),
      ),
    }),
    v.description('List of field-level encrpytion configurations.'),
  ),
  v.metadata({ ref: 'FieldLevelEncryptionList' }),
)

export type FieldLevelEncryptionList = v.InferOutput<typeof FieldLevelEncryptionListSchema>

export const ListFieldLevelEncryptionConfigsResultSchema = v.pipe(
  v.partial(
    v.object({
      FieldLevelEncryptionList: v.intersect([
        FieldLevelEncryptionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a list of all field-level encryption configurations that have been created in CloudFront for this account.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFieldLevelEncryptionConfigsResult' }),
)

export type ListFieldLevelEncryptionConfigsResult = v.InferOutput<
  typeof ListFieldLevelEncryptionConfigsResultSchema
>

export const FieldLevelEncryptionProfileSummarySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('ID for the field-level encryption profile summary.')),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time when the the field-level encryption profile summary was last updated.',
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('Name for the field-level encryption profile summary.')),
      ]),
      EncryptionEntities: v.intersect([
        EncryptionEntitiesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex data type of encryption entities for the field-level encryption profile that include the public key ID, provider, and field patterns for specifying which fields to encrypt with this key.',
          ),
        ),
      ]),
      Comment: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An optional comment for the field-level encryption profile summary. The comment cannot be longer than 128 characters.',
            ),
          ),
        ]),
      ),
    }),
    v.description('The field-level encryption profile summary.'),
  ),
  v.metadata({ ref: 'FieldLevelEncryptionProfileSummary' }),
)

export type FieldLevelEncryptionProfileSummary = v.InferOutput<
  typeof FieldLevelEncryptionProfileSummarySchema
>

export const FieldLevelEncryptionProfileSummaryListSchema = v.pipe(
  v.array(v.intersect([FieldLevelEncryptionProfileSummarySchema, v.any()])),
  v.metadata({ ref: 'FieldLevelEncryptionProfileSummaryList' }),
)

export type FieldLevelEncryptionProfileSummaryList = v.InferOutput<
  typeof FieldLevelEncryptionProfileSummaryListSchema
>

export const FieldLevelEncryptionProfileListSchema = v.pipe(
  v.pipe(
    v.object({
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there are more elements to be listed, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your profiles where you left off.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of field-level encryption profiles you want in the response body. ',
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of field-level encryption profiles.')),
      ]),
      Items: v.optional(
        v.intersect([
          FieldLevelEncryptionProfileSummaryListSchema,
          v.pipe(v.any(), v.description('The field-level encryption profile items.')),
        ]),
      ),
    }),
    v.description('List of field-level encryption profiles.'),
  ),
  v.metadata({ ref: 'FieldLevelEncryptionProfileList' }),
)

export type FieldLevelEncryptionProfileList = v.InferOutput<
  typeof FieldLevelEncryptionProfileListSchema
>

export const ListFieldLevelEncryptionProfilesResultSchema = v.pipe(
  v.partial(
    v.object({
      FieldLevelEncryptionProfileList: v.intersect([
        FieldLevelEncryptionProfileListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a list of the field-level encryption profiles that have been created in CloudFront for this account.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFieldLevelEncryptionProfilesResult' }),
)

export type ListFieldLevelEncryptionProfilesResult = v.InferOutput<
  typeof ListFieldLevelEncryptionProfilesResultSchema
>

export const FunctionSummaryListSchema = v.pipe(
  v.array(v.intersect([FunctionSummarySchema, v.any()])),
  v.metadata({ ref: 'FunctionSummaryList' }),
)

export type FunctionSummaryList = v.InferOutput<typeof FunctionSummaryListSchema>

export const FunctionListSchema = v.pipe(
  v.pipe(
    v.object({
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing functions where you left off.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of functions requested.')),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of functions returned in the response.')),
      ]),
      Items: v.optional(
        v.intersect([
          FunctionSummaryListSchema,
          v.pipe(v.any(), v.description('Contains the functions in the list.')),
        ]),
      ),
    }),
    v.description('A list of CloudFront functions.'),
  ),
  v.metadata({ ref: 'FunctionList' }),
)

export type FunctionList = v.InferOutput<typeof FunctionListSchema>

export const ListFunctionsResultSchema = v.pipe(
  v.partial(
    v.object({
      FunctionList: v.intersect([
        FunctionListSchema,
        v.pipe(v.any(), v.description('A list of CloudFront functions.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListFunctionsResult' }),
)

export type ListFunctionsResult = v.InferOutput<typeof ListFunctionsResultSchema>

export const InvalidationSummarySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique ID for an invalidation request.')),
      ]),
      CreateTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The time that an invalidation request was created.')),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The status of an invalidation request.')),
      ]),
    }),
    v.description('A summary of an invalidation request.'),
  ),
  v.metadata({ ref: 'InvalidationSummary' }),
)

export type InvalidationSummary = v.InferOutput<typeof InvalidationSummarySchema>

export const InvalidationSummaryListSchema = v.pipe(
  v.array(v.intersect([InvalidationSummarySchema, v.any()])),
  v.metadata({ ref: 'InvalidationSummaryList' }),
)

export type InvalidationSummaryList = v.InferOutput<typeof InvalidationSummaryListSchema>

export const InvalidationListSchema = v.pipe(
  v.pipe(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value that you provided for the <code>Marker</code> request parameter.',
          ),
        ),
      ]),
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your invalidation batches where they left off.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value that you provided for the <code>MaxItems</code> request parameter.',
          ),
        ),
      ]),
      IsTruncated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether more invalidation batch requests remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more invalidation batches in the list.',
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of invalidation batches that were created by the current Amazon Web Services account. ',
          ),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          InvalidationSummaryListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains one <code>InvalidationSummary</code> element for each invalidation batch created by the current Amazon Web Services account.',
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'The <code>InvalidationList</code> complex type describes the list of invalidation objects. For more information about invalidation, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html">Invalidating Objects (Web Distributions Only)</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'InvalidationList' }),
)

export type InvalidationList = v.InferOutput<typeof InvalidationListSchema>

export const ListInvalidationsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        InvalidationList: v.intersect([
          InvalidationListSchema,
          v.pipe(v.any(), v.description('Information about invalidation batches.')),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'ListInvalidationsResult' }),
)

export type ListInvalidationsResult = v.InferOutput<typeof ListInvalidationsResultSchema>

export const KeyGroupSummarySchema = v.pipe(
  v.pipe(
    v.object({
      KeyGroup: v.intersect([KeyGroupSchema, v.pipe(v.any(), v.description('A key group.'))]),
    }),
    v.description('Contains information about a key group.'),
  ),
  v.metadata({ ref: 'KeyGroupSummary' }),
)

export type KeyGroupSummary = v.InferOutput<typeof KeyGroupSummarySchema>

export const KeyGroupSummaryListSchema = v.pipe(
  v.array(v.intersect([KeyGroupSummarySchema, v.any()])),
  v.metadata({ ref: 'KeyGroupSummaryList' }),
)

export type KeyGroupSummaryList = v.InferOutput<typeof KeyGroupSummaryListSchema>

export const KeyGroupListSchema = v.pipe(
  v.pipe(
    v.object({
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing key groups.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of key groups requested.')),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of key groups returned in the response.')),
      ]),
      Items: v.optional(
        v.intersect([
          KeyGroupSummaryListSchema,
          v.pipe(v.any(), v.description('A list of key groups.')),
        ]),
      ),
    }),
    v.description('A list of key groups.'),
  ),
  v.metadata({ ref: 'KeyGroupList' }),
)

export type KeyGroupList = v.InferOutput<typeof KeyGroupListSchema>

export const ListKeyGroupsResultSchema = v.pipe(
  v.partial(
    v.object({
      KeyGroupList: v.intersect([
        KeyGroupListSchema,
        v.pipe(v.any(), v.description('A list of key groups.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListKeyGroupsResult' }),
)

export type ListKeyGroupsResult = v.InferOutput<typeof ListKeyGroupsResultSchema>

export const OriginAccessControlSummarySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The unique identifier of the origin access control.')),
      ]),
      Description: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A description of the origin access control.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A unique name that identifies the origin access control.')),
      ]),
      SigningProtocol: v.intersect([
        OriginAccessControlSigningProtocolsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The signing protocol of the origin access control. The signing protocol determines how CloudFront signs (authenticates) requests. The only valid value is <code>sigv4</code>.',
          ),
        ),
      ]),
      SigningBehavior: v.intersect([
        OriginAccessControlSigningBehaviorsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A value that specifies which requests CloudFront signs (adds authentication information to). This field can have one of the following values:</p> <ul> <li> <p> <code>never</code> – CloudFront doesn't sign any origin requests.</p> </li> <li> <p> <code>always</code> – CloudFront signs all origin requests, overwriting the <code>Authorization</code> header from the viewer request if necessary.</p> </li> <li> <p> <code>no-override</code> – If the viewer request doesn't contain the <code>Authorization</code> header, CloudFront signs the origin request. If the viewer request contains the <code>Authorization</code> header, CloudFront doesn't sign the origin request, but instead passes along the <code>Authorization</code> header that it received in the viewer request.</p> </li> </ul>",
          ),
        ),
      ]),
      OriginAccessControlOriginType: v.intersect([
        OriginAccessControlOriginTypesSchema,
        v.pipe(
          v.any(),
          v.description('The type of origin that this origin access control is for.'),
        ),
      ]),
    }),
    v.description('A CloudFront origin access control.'),
  ),
  v.metadata({ ref: 'OriginAccessControlSummary' }),
)

export type OriginAccessControlSummary = v.InferOutput<typeof OriginAccessControlSummarySchema>

export const OriginAccessControlSummaryListSchema = v.pipe(
  v.array(v.intersect([OriginAccessControlSummarySchema, v.any()])),
  v.metadata({ ref: 'OriginAccessControlSummaryList' }),
)

export type OriginAccessControlSummaryList = v.InferOutput<
  typeof OriginAccessControlSummaryListSchema
>

export const OriginAccessControlListSchema = v.pipe(
  v.pipe(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value of the <code>Marker</code> field that was provided in the request.',
          ),
        ),
      ]),
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there are more items in the list than are in this response, this element is present. It contains the value to use in the <code>Marker</code> field of another request to continue listing origin access controls.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of origin access controls requested.')),
      ]),
      IsTruncated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'If there are more items in the list than are in this response, this value is <code>true</code>.',
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The number of origin access controls returned in the response.'),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          OriginAccessControlSummaryListSchema,
          v.pipe(v.any(), v.description('Contains the origin access controls in the list.')),
        ]),
      ),
    }),
    v.description('A list of CloudFront origin access controls.'),
  ),
  v.metadata({ ref: 'OriginAccessControlList' }),
)

export type OriginAccessControlList = v.InferOutput<typeof OriginAccessControlListSchema>

export const ListOriginAccessControlsResultSchema = v.pipe(
  v.partial(
    v.object({
      OriginAccessControlList: v.intersect([
        OriginAccessControlListSchema,
        v.pipe(v.any(), v.description('A list of origin access controls.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOriginAccessControlsResult' }),
)

export type ListOriginAccessControlsResult = v.InferOutput<
  typeof ListOriginAccessControlsResultSchema
>

export const OriginRequestPolicyTypeSchema = v.pipe(
  v.picklist(['managed', 'custom']),
  v.metadata({ ref: 'OriginRequestPolicyType' }),
)

export type OriginRequestPolicyType = v.InferOutput<typeof OriginRequestPolicyTypeSchema>

export const OriginRequestPolicySummarySchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        OriginRequestPolicyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of origin request policy, either <code>managed</code> (created by Amazon Web Services) or <code>custom</code> (created in this Amazon Web Services account).',
          ),
        ),
      ]),
      OriginRequestPolicy: v.intersect([
        OriginRequestPolicySchema,
        v.pipe(v.any(), v.description('The origin request policy.')),
      ]),
    }),
    v.description('Contains an origin request policy.'),
  ),
  v.metadata({ ref: 'OriginRequestPolicySummary' }),
)

export type OriginRequestPolicySummary = v.InferOutput<typeof OriginRequestPolicySummarySchema>

export const OriginRequestPolicySummaryListSchema = v.pipe(
  v.array(v.intersect([OriginRequestPolicySummarySchema, v.any()])),
  v.metadata({ ref: 'OriginRequestPolicySummaryList' }),
)

export type OriginRequestPolicySummaryList = v.InferOutput<
  typeof OriginRequestPolicySummaryListSchema
>

export const OriginRequestPolicyListSchema = v.pipe(
  v.pipe(
    v.object({
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing origin request policies where you left off.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The maximum number of origin request policies requested.')),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The total number of origin request policies returned in the response.'),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          OriginRequestPolicySummaryListSchema,
          v.pipe(v.any(), v.description('Contains the origin request policies in the list.')),
        ]),
      ),
    }),
    v.description('A list of origin request policies.'),
  ),
  v.metadata({ ref: 'OriginRequestPolicyList' }),
)

export type OriginRequestPolicyList = v.InferOutput<typeof OriginRequestPolicyListSchema>

export const ListOriginRequestPoliciesResultSchema = v.pipe(
  v.partial(
    v.object({
      OriginRequestPolicyList: v.intersect([
        OriginRequestPolicyListSchema,
        v.pipe(v.any(), v.description('A list of origin request policies.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListOriginRequestPoliciesResult' }),
)

export type ListOriginRequestPoliciesResult = v.InferOutput<
  typeof ListOriginRequestPoliciesResultSchema
>

export const PublicKeySummarySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The identifier of the public key.')),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('A name to help identify the public key.')),
      ]),
      CreatedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time when the public key was uploaded.')),
      ]),
      EncodedKey: v.intersect([StringSchema, v.pipe(v.any(), v.description('The public key.'))]),
      Comment: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A comment to describe the public key. The comment cannot be longer than 128 characters.',
            ),
          ),
        ]),
      ),
    }),
    v.description('Contains information about a public key.'),
  ),
  v.metadata({ ref: 'PublicKeySummary' }),
)

export type PublicKeySummary = v.InferOutput<typeof PublicKeySummarySchema>

export const PublicKeySummaryListSchema = v.pipe(
  v.array(v.intersect([PublicKeySummarySchema, v.any()])),
  v.metadata({ ref: 'PublicKeySummaryList' }),
)

export type PublicKeySummaryList = v.InferOutput<typeof PublicKeySummaryListSchema>

export const PublicKeyListSchema = v.pipe(
  v.pipe(
    v.object({
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there are more elements to be listed, this element is present and contains the value that you can use for the <code>Marker</code> request parameter to continue listing your public keys where you left off.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of public keys you want in the response.'),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of public keys in the list.')),
      ]),
      Items: v.optional(
        v.intersect([
          PublicKeySummaryListSchema,
          v.pipe(v.any(), v.description('A list of public keys.')),
        ]),
      ),
    }),
    v.description(
      'A list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
    ),
  ),
  v.metadata({ ref: 'PublicKeyList' }),
)

export type PublicKeyList = v.InferOutput<typeof PublicKeyListSchema>

export const ListPublicKeysResultSchema = v.pipe(
  v.partial(
    v.object({
      PublicKeyList: v.intersect([
        PublicKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Returns a list of all public keys that have been added to CloudFront for this account.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListPublicKeysResult' }),
)

export type ListPublicKeysResult = v.InferOutput<typeof ListPublicKeysResultSchema>

export const RealtimeLogConfigListSchema = v.pipe(
  v.array(RealtimeLogConfigSchema),
  v.metadata({ ref: 'RealtimeLogConfigList' }),
)

export type RealtimeLogConfigList = v.InferOutput<typeof RealtimeLogConfigListSchema>

export const RealtimeLogConfigsSchema = v.pipe(
  v.pipe(
    v.object({
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of real-time log configurations requested.'),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          RealtimeLogConfigListSchema,
          v.pipe(v.any(), v.description('Contains the list of real-time log configurations.')),
        ]),
      ),
      IsTruncated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether there are more real-time log configurations than are contained in this list.',
          ),
        ),
      ]),
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'This parameter indicates where this list of real-time log configurations begins. This list includes real-time log configurations that occur after the marker.',
          ),
        ),
      ]),
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing real-time log configurations where you left off. ',
            ),
          ),
        ]),
      ),
    }),
    v.description('A list of real-time log configurations.'),
  ),
  v.metadata({ ref: 'RealtimeLogConfigs' }),
)

export type RealtimeLogConfigs = v.InferOutput<typeof RealtimeLogConfigsSchema>

export const ListRealtimeLogConfigsResultSchema = v.pipe(
  v.partial(
    v.object({
      RealtimeLogConfigs: v.intersect([
        RealtimeLogConfigsSchema,
        v.pipe(v.any(), v.description('A list of real-time log configurations.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListRealtimeLogConfigsResult' }),
)

export type ListRealtimeLogConfigsResult = v.InferOutput<typeof ListRealtimeLogConfigsResultSchema>

export const ResponseHeadersPolicyTypeSchema = v.pipe(
  v.picklist(['managed', 'custom']),
  v.metadata({ ref: 'ResponseHeadersPolicyType' }),
)

export type ResponseHeadersPolicyType = v.InferOutput<typeof ResponseHeadersPolicyTypeSchema>

export const ResponseHeadersPolicySummarySchema = v.pipe(
  v.pipe(
    v.object({
      Type: v.intersect([
        ResponseHeadersPolicyTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The type of response headers policy, either <code>managed</code> (created by Amazon Web Services) or <code>custom</code> (created in this Amazon Web Services account).',
          ),
        ),
      ]),
      ResponseHeadersPolicy: v.intersect([
        ResponseHeadersPolicySchema,
        v.pipe(v.any(), v.description('The response headers policy.')),
      ]),
    }),
    v.description('Contains a response headers policy.'),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicySummary' }),
)

export type ResponseHeadersPolicySummary = v.InferOutput<typeof ResponseHeadersPolicySummarySchema>

export const ResponseHeadersPolicySummaryListSchema = v.pipe(
  v.array(v.intersect([ResponseHeadersPolicySummarySchema, v.any()])),
  v.metadata({ ref: 'ResponseHeadersPolicySummaryList' }),
)

export type ResponseHeadersPolicySummaryList = v.InferOutput<
  typeof ResponseHeadersPolicySummaryListSchema
>

export const ResponseHeadersPolicyListSchema = v.pipe(
  v.pipe(
    v.object({
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If there are more items in the list than are in this response, this element is present. It contains the value that you should use in the <code>Marker</code> field of a subsequent request to continue listing response headers policies where you left off.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of response headers policies requested.'),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(v.any(), v.description('The number of response headers policies returned.')),
      ]),
      Items: v.optional(
        v.intersect([
          ResponseHeadersPolicySummaryListSchema,
          v.pipe(v.any(), v.description('The response headers policies in the list.')),
        ]),
      ),
    }),
    v.description('A list of response headers policies.'),
  ),
  v.metadata({ ref: 'ResponseHeadersPolicyList' }),
)

export type ResponseHeadersPolicyList = v.InferOutput<typeof ResponseHeadersPolicyListSchema>

export const ListResponseHeadersPoliciesResultSchema = v.pipe(
  v.partial(
    v.object({
      ResponseHeadersPolicyList: v.intersect([
        ResponseHeadersPolicyListSchema,
        v.pipe(v.any(), v.description('A list of response headers policies.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListResponseHeadersPoliciesResult' }),
)

export type ListResponseHeadersPoliciesResult = v.InferOutput<
  typeof ListResponseHeadersPoliciesResultSchema
>

export const StreamingDistributionSummarySchema = v.pipe(
  v.pipe(
    v.object({
      Id: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The identifier for the distribution, for example, <code>EDFDVBD632BHDS5</code>.',
          ),
        ),
      ]),
      ARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN (Amazon Resource Name) for the streaming distribution. For example: <code>arn:aws:cloudfront::123456789012:streaming-distribution/EDFDVBD632BHDS5</code>, where <code>123456789012</code> is your Amazon Web Services account ID.',
          ),
        ),
      ]),
      Status: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Indicates the current status of the distribution. When the status is <code>Deployed</code>, the distribution's information is fully propagated throughout the Amazon CloudFront system.",
          ),
        ),
      ]),
      LastModifiedTime: v.intersect([
        TimestampSchema,
        v.pipe(v.any(), v.description('The date and time the distribution was last modified.')),
      ]),
      DomainName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The domain name corresponding to the distribution, for example, <code>d111111abcdef8.cloudfront.net</code>.',
          ),
        ),
      ]),
      S3Origin: v.intersect([
        S3OriginSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
          ),
        ),
      ]),
      Aliases: v.intersect([
        AliasesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about CNAMEs (alternate domain names), if any, for this streaming distribution.',
          ),
        ),
      ]),
      TrustedSigners: v.intersect([
        TrustedSignersSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A complex type that specifies the Amazon Web Services accounts, if any, that you want to allow to create signed URLs for private content. If you want to require signed URLs in requests for objects in the target origin that match the <code>PathPattern</code> for this cache behavior, specify <code>true</code> for <code>Enabled</code>, and specify the applicable values for <code>Quantity</code> and <code>Items</code>.If you don\'t want to require signed URLs in requests for objects that match <code>PathPattern</code>, specify <code>false</code> for <code>Enabled</code> and <code>0</code> for <code>Quantity</code>. Omit <code>Items</code>. To add, change, or remove one or more trusted signers, change <code>Enabled</code> to <code>true</code> (if it\'s currently <code>false</code>), change <code>Quantity</code> as applicable, and specify all of the trusted signers that you want to include in the updated distribution.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">Serving Private Content through CloudFront</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          ),
        ),
      ]),
      Comment: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The comment originally specified when this distribution was created.'),
        ),
      ]),
      PriceClass: v.intersect([
        PriceClassSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about price class for this streaming distribution.',
          ),
        ),
      ]),
      Enabled: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'Whether the distribution is enabled to accept end user requests for content.',
          ),
        ),
      ]),
    }),
    v.description('A summary of the information for a CloudFront streaming distribution.'),
  ),
  v.metadata({ ref: 'StreamingDistributionSummary' }),
)

export type StreamingDistributionSummary = v.InferOutput<typeof StreamingDistributionSummarySchema>

export const StreamingDistributionSummaryListSchema = v.pipe(
  v.array(v.intersect([StreamingDistributionSummarySchema, v.any()])),
  v.metadata({ ref: 'StreamingDistributionSummaryList' }),
)

export type StreamingDistributionSummaryList = v.InferOutput<
  typeof StreamingDistributionSummaryListSchema
>

export const StreamingDistributionListSchema = v.pipe(
  v.pipe(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The value you provided for the <code>Marker</code> request parameter.'),
        ),
      ]),
      NextMarker: v.optional(
        v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'If <code>IsTruncated</code> is <code>true</code>, this element is present and contains the value you can use for the <code>Marker</code> request parameter to continue listing your RTMP distributions where they left off.',
            ),
          ),
        ]),
      ),
      MaxItems: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description('The value you provided for the <code>MaxItems</code> request parameter.'),
        ),
      ]),
      IsTruncated: v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            'A flag that indicates whether more streaming distributions remain to be listed. If your results were truncated, you can make a follow-up pagination request using the <code>Marker</code> request parameter to retrieve more distributions in the list. ',
          ),
        ),
      ]),
      Quantity: v.intersect([
        IntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of streaming distributions that were created by the current Amazon Web Services account. ',
          ),
        ),
      ]),
      Items: v.optional(
        v.intersect([
          StreamingDistributionSummaryListSchema,
          v.pipe(
            v.any(),
            v.description(
              'A complex type that contains one <code>StreamingDistributionSummary</code> element for each distribution that was created by the current Amazon Web Services account.',
            ),
          ),
        ]),
      ),
    }),
    v.description('A streaming distribution list.'),
  ),
  v.metadata({ ref: 'StreamingDistributionList' }),
)

export type StreamingDistributionList = v.InferOutput<typeof StreamingDistributionListSchema>

export const ListStreamingDistributionsResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StreamingDistributionList: v.intersect([
          StreamingDistributionListSchema,
          v.pipe(v.any(), v.description('The <code>StreamingDistributionList</code> type.')),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'ListStreamingDistributionsResult' }),
)

export type ListStreamingDistributionsResult = v.InferOutput<
  typeof ListStreamingDistributionsResultSchema
>

export const ListTagsForResourceResultSchema = v.pipe(
  v.pipe(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('A complex type that contains zero or more <code>Tag</code> elements.'),
        ),
      ]),
    }),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'ListTagsForResourceResult' }),
)

export type ListTagsForResourceResult = v.InferOutput<typeof ListTagsForResourceResultSchema>

export const PublishFunctionResultSchema = v.pipe(
  v.partial(
    v.object({
      FunctionSummary: v.intersect([
        FunctionSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains configuration information and metadata about a CloudFront function.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'PublishFunctionResult' }),
)

export type PublishFunctionResult = v.InferOutput<typeof PublishFunctionResultSchema>

export const FunctionExecutionLogListSchema = v.pipe(
  v.array(StringSchema),
  v.metadata({ ref: 'FunctionExecutionLogList' }),
)

export type FunctionExecutionLogList = v.InferOutput<typeof FunctionExecutionLogListSchema>

export const TestResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FunctionSummary: v.intersect([
          FunctionSummarySchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains configuration information and metadata about the CloudFront function that was tested.',
            ),
          ),
        ]),
        ComputeUtilization: v.intersect([
          StringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The amount of time that the function took to run as a percentage of the maximum allowed time. For example, a compute utilization of 35 means that the function completed in 35% of the maximum allowed time.',
            ),
          ),
        ]),
        FunctionExecutionLogs: v.intersect([
          FunctionExecutionLogListSchema,
          v.pipe(
            v.any(),
            v.description(
              'Contains the log lines that the function wrote (if any) when running the test.',
            ),
          ),
        ]),
        FunctionErrorMessage: v.intersect([
          SensitiveStringTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the result of testing the function was an error, this field contains the error message.',
            ),
          ),
        ]),
        FunctionOutput: v.intersect([
          SensitiveStringTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The event object returned by the function. For more information about the structure of the event object, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/functions-event-structure.html">Event object structure</a> in the <i>Amazon CloudFront Developer Guide</i>.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Contains the result of testing a CloudFront function with <code>TestFunction</code>.',
    ),
  ),
  v.metadata({ ref: 'TestResult' }),
)

export type TestResult = v.InferOutput<typeof TestResultSchema>

export const TestFunctionResultSchema = v.pipe(
  v.partial(
    v.object({
      TestResult: v.intersect([
        TestResultSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that represents the result of running the function with the provided event object.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'TestFunctionResult' }),
)

export type TestFunctionResult = v.InferOutput<typeof TestFunctionResultSchema>

export const TestFunctionFailedSchema = v.pipe(v.any(), v.metadata({ ref: 'TestFunctionFailed' }))

export type TestFunctionFailed = v.InferOutput<typeof TestFunctionFailedSchema>

export const TagKeyListSchema = v.pipe(
  v.array(v.intersect([TagKeySchema, v.any()])),
  v.metadata({ ref: 'TagKeyList' }),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const UpdateCachePolicyResultSchema = v.pipe(
  v.partial(
    v.object({
      CachePolicy: v.intersect([
        CachePolicySchema,
        v.pipe(v.any(), v.description('A cache policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCachePolicyResult' }),
)

export type UpdateCachePolicyResult = v.InferOutput<typeof UpdateCachePolicyResultSchema>

export const UpdateCloudFrontOriginAccessIdentityResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        CloudFrontOriginAccessIdentity: v.intersect([
          CloudFrontOriginAccessIdentitySchema,
          v.pipe(v.any(), v.description("The origin access identity's information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'UpdateCloudFrontOriginAccessIdentityResult' }),
)

export type UpdateCloudFrontOriginAccessIdentityResult = v.InferOutput<
  typeof UpdateCloudFrontOriginAccessIdentityResultSchema
>

export const UpdateContinuousDeploymentPolicyResultSchema = v.pipe(
  v.partial(
    v.object({
      ContinuousDeploymentPolicy: v.intersect([
        ContinuousDeploymentPolicySchema,
        v.pipe(v.any(), v.description('A continuous deployment policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateContinuousDeploymentPolicyResult' }),
)

export type UpdateContinuousDeploymentPolicyResult = v.InferOutput<
  typeof UpdateContinuousDeploymentPolicyResultSchema
>

export const UpdateDistributionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Distribution: v.intersect([
          DistributionSchema,
          v.pipe(v.any(), v.description("The distribution's information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'UpdateDistributionResult' }),
)

export type UpdateDistributionResult = v.InferOutput<typeof UpdateDistributionResultSchema>

export const UpdateDistributionWithStagingConfigResultSchema = v.pipe(
  v.partial(v.object({ Distribution: DistributionSchema })),
  v.metadata({ ref: 'UpdateDistributionWithStagingConfigResult' }),
)

export type UpdateDistributionWithStagingConfigResult = v.InferOutput<
  typeof UpdateDistributionWithStagingConfigResultSchema
>

export const UpdateFieldLevelEncryptionConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      FieldLevelEncryption: v.intersect([
        FieldLevelEncryptionSchema,
        v.pipe(v.any(), v.description('Return the results of updating the configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFieldLevelEncryptionConfigResult' }),
)

export type UpdateFieldLevelEncryptionConfigResult = v.InferOutput<
  typeof UpdateFieldLevelEncryptionConfigResultSchema
>

export const UpdateFieldLevelEncryptionProfileResultSchema = v.pipe(
  v.partial(
    v.object({
      FieldLevelEncryptionProfile: v.intersect([
        FieldLevelEncryptionProfileSchema,
        v.pipe(v.any(), v.description('Return the results of updating the profile.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFieldLevelEncryptionProfileResult' }),
)

export type UpdateFieldLevelEncryptionProfileResult = v.InferOutput<
  typeof UpdateFieldLevelEncryptionProfileResultSchema
>

export const UpdateFunctionResultSchema = v.pipe(
  v.partial(
    v.object({
      FunctionSummary: v.intersect([
        FunctionSummarySchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains configuration information and metadata about a CloudFront function.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateFunctionResult' }),
)

export type UpdateFunctionResult = v.InferOutput<typeof UpdateFunctionResultSchema>

export const UpdateKeyGroupResultSchema = v.pipe(
  v.partial(
    v.object({
      KeyGroup: v.intersect([
        KeyGroupSchema,
        v.pipe(v.any(), v.description('The key group that was just updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateKeyGroupResult' }),
)

export type UpdateKeyGroupResult = v.InferOutput<typeof UpdateKeyGroupResultSchema>

export const UpdateOriginAccessControlResultSchema = v.pipe(
  v.partial(
    v.object({
      OriginAccessControl: v.intersect([
        OriginAccessControlSchema,
        v.pipe(v.any(), v.description('The origin access control after it has been updated.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateOriginAccessControlResult' }),
)

export type UpdateOriginAccessControlResult = v.InferOutput<
  typeof UpdateOriginAccessControlResultSchema
>

export const UpdateOriginRequestPolicyResultSchema = v.pipe(
  v.partial(
    v.object({
      OriginRequestPolicy: v.intersect([
        OriginRequestPolicySchema,
        v.pipe(v.any(), v.description('An origin request policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateOriginRequestPolicyResult' }),
)

export type UpdateOriginRequestPolicyResult = v.InferOutput<
  typeof UpdateOriginRequestPolicyResultSchema
>

export const UpdatePublicKeyResultSchema = v.pipe(
  v.partial(
    v.object({
      PublicKey: v.intersect([PublicKeySchema, v.pipe(v.any(), v.description('The public key.'))]),
    }),
  ),
  v.metadata({ ref: 'UpdatePublicKeyResult' }),
)

export type UpdatePublicKeyResult = v.InferOutput<typeof UpdatePublicKeyResultSchema>

export const CannotChangeImmutablePublicKeyFieldsSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'CannotChangeImmutablePublicKeyFields' }),
)

export type CannotChangeImmutablePublicKeyFields = v.InferOutput<
  typeof CannotChangeImmutablePublicKeyFieldsSchema
>

export const UpdateRealtimeLogConfigResultSchema = v.pipe(
  v.partial(
    v.object({
      RealtimeLogConfig: v.intersect([
        RealtimeLogConfigSchema,
        v.pipe(v.any(), v.description('A real-time log configuration.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateRealtimeLogConfigResult' }),
)

export type UpdateRealtimeLogConfigResult = v.InferOutput<
  typeof UpdateRealtimeLogConfigResultSchema
>

export const UpdateResponseHeadersPolicyResultSchema = v.pipe(
  v.partial(
    v.object({
      ResponseHeadersPolicy: v.intersect([
        ResponseHeadersPolicySchema,
        v.pipe(v.any(), v.description('A response headers policy.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateResponseHeadersPolicyResult' }),
)

export type UpdateResponseHeadersPolicyResult = v.InferOutput<
  typeof UpdateResponseHeadersPolicyResultSchema
>

export const UpdateStreamingDistributionResultSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        StreamingDistribution: v.intersect([
          StreamingDistributionSchema,
          v.pipe(v.any(), v.description("The streaming distribution's information.")),
        ]),
      }),
    ),
    v.description('The returned result of the corresponding request.'),
  ),
  v.metadata({ ref: 'UpdateStreamingDistributionResult' }),
)

export type UpdateStreamingDistributionResult = v.InferOutput<
  typeof UpdateStreamingDistributionResultSchema
>

export const AssociateAliasRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'AssociateAliasRequest' }),
)

export type AssociateAliasRequest = v.InferOutput<typeof AssociateAliasRequestSchema>

export const CopyDistributionRequestSchema = v.pipe(
  v.object({
    CallerReference: v.intersect([
      StringSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that uniquely identifies a request to create a resource. This helps to prevent CloudFront from creating a duplicate resource if you accidentally resubmit an identical request.',
        ),
      ),
    ]),
    Enabled: v.optional(
      v.intersect([
        BooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A Boolean flag to specify the state of the staging distribution when it's created. When you set this value to <code>True</code>, the staging distribution is enabled. When you set this value to <code>False</code>, the staging distribution is disabled.</p> <p>If you omit this field, the default value is <code>True</code>.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CopyDistributionRequest' }),
)

export type CopyDistributionRequest = v.InferOutput<typeof CopyDistributionRequestSchema>

export const CreateCachePolicyRequestSchema = v.pipe(
  v.object({
    CachePolicyConfig: v.intersect([
      CachePolicyConfigSchema,
      v.pipe(v.any(), v.description('A cache policy configuration.')),
    ]),
  }),
  v.metadata({ ref: 'CreateCachePolicyRequest' }),
)

export type CreateCachePolicyRequest = v.InferOutput<typeof CreateCachePolicyRequestSchema>

export const CreateCloudFrontOriginAccessIdentityRequestSchema = v.pipe(
  v.pipe(
    v.object({
      CloudFrontOriginAccessIdentityConfig: v.intersect([
        CloudFrontOriginAccessIdentityConfigSchema,
        v.pipe(v.any(), v.description('The current configuration information for the identity.')),
      ]),
    }),
    v.description(
      'The request to create a new origin access identity (OAI). An origin access identity is a special CloudFront user that you can associate with Amazon S3 origins, so that you can secure all or just some of your Amazon S3 content. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html"> Restricting Access to Amazon S3 Content by Using an Origin Access Identity</a> in the <i>Amazon CloudFront Developer Guide</i>.',
    ),
  ),
  v.metadata({ ref: 'CreateCloudFrontOriginAccessIdentityRequest' }),
)

export type CreateCloudFrontOriginAccessIdentityRequest = v.InferOutput<
  typeof CreateCloudFrontOriginAccessIdentityRequestSchema
>

export const CreateContinuousDeploymentPolicyRequestSchema = v.pipe(
  v.object({
    ContinuousDeploymentPolicyConfig: v.intersect([
      ContinuousDeploymentPolicyConfigSchema,
      v.pipe(
        v.any(),
        v.description('Contains the configuration for a continuous deployment policy.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateContinuousDeploymentPolicyRequest' }),
)

export type CreateContinuousDeploymentPolicyRequest = v.InferOutput<
  typeof CreateContinuousDeploymentPolicyRequestSchema
>

export const CreateDistributionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DistributionConfig: v.intersect([
        DistributionConfigSchema,
        v.pipe(v.any(), v.description("The distribution's configuration information.")),
      ]),
    }),
    v.description('The request to create a new distribution.'),
  ),
  v.metadata({ ref: 'CreateDistributionRequest' }),
)

export type CreateDistributionRequest = v.InferOutput<typeof CreateDistributionRequestSchema>

export const DistributionConfigWithTagsSchema = v.pipe(
  v.pipe(
    v.object({
      DistributionConfig: v.intersect([
        DistributionConfigSchema,
        v.pipe(v.any(), v.description('A distribution configuration.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('A complex type that contains zero or more <code>Tag</code> elements.'),
        ),
      ]),
    }),
    v.description(
      'A distribution Configuration and a list of tags to be associated with the distribution.',
    ),
  ),
  v.metadata({ ref: 'DistributionConfigWithTags' }),
)

export type DistributionConfigWithTags = v.InferOutput<typeof DistributionConfigWithTagsSchema>

export const CreateDistributionWithTagsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DistributionConfigWithTags: v.intersect([
        DistributionConfigWithTagsSchema,
        v.pipe(v.any(), v.description("The distribution's configuration information.")),
      ]),
    }),
    v.description('The request to create a new distribution with tags.'),
  ),
  v.metadata({ ref: 'CreateDistributionWithTagsRequest' }),
)

export type CreateDistributionWithTagsRequest = v.InferOutput<
  typeof CreateDistributionWithTagsRequestSchema
>

export const CreateFieldLevelEncryptionConfigRequestSchema = v.pipe(
  v.object({
    FieldLevelEncryptionConfig: v.intersect([
      FieldLevelEncryptionConfigSchema,
      v.pipe(
        v.any(),
        v.description('The request to create a new field-level encryption configuration.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateFieldLevelEncryptionConfigRequest' }),
)

export type CreateFieldLevelEncryptionConfigRequest = v.InferOutput<
  typeof CreateFieldLevelEncryptionConfigRequestSchema
>

export const CreateFieldLevelEncryptionProfileRequestSchema = v.pipe(
  v.object({
    FieldLevelEncryptionProfileConfig: v.intersect([
      FieldLevelEncryptionProfileConfigSchema,
      v.pipe(v.any(), v.description('The request to create a field-level encryption profile.')),
    ]),
  }),
  v.metadata({ ref: 'CreateFieldLevelEncryptionProfileRequest' }),
)

export type CreateFieldLevelEncryptionProfileRequest = v.InferOutput<
  typeof CreateFieldLevelEncryptionProfileRequestSchema
>

export const CreateFunctionRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      FunctionNameSchema,
      v.pipe(v.any(), v.description('A name to identify the function.')),
    ]),
    FunctionConfig: v.intersect([
      FunctionConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          "Configuration information about the function, including an optional comment and the function's runtime.",
        ),
      ),
    ]),
    FunctionCode: v.intersect([
      FunctionBlobSchema,
      v.pipe(
        v.any(),
        v.description(
          'The function code. For more information about writing a CloudFront function, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/writing-function-code.html">Writing function code for CloudFront Functions</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateFunctionRequest' }),
)

export type CreateFunctionRequest = v.InferOutput<typeof CreateFunctionRequestSchema>

export const CreateInvalidationRequestSchema = v.pipe(
  v.pipe(
    v.object({
      InvalidationBatch: v.intersect([
        InvalidationBatchSchema,
        v.pipe(v.any(), v.description('The batch information for the invalidation.')),
      ]),
    }),
    v.description('The request to create an invalidation.'),
  ),
  v.metadata({ ref: 'CreateInvalidationRequest' }),
)

export type CreateInvalidationRequest = v.InferOutput<typeof CreateInvalidationRequestSchema>

export const CreateKeyGroupRequestSchema = v.pipe(
  v.object({
    KeyGroupConfig: v.intersect([
      KeyGroupConfigSchema,
      v.pipe(v.any(), v.description('A key group configuration.')),
    ]),
  }),
  v.metadata({ ref: 'CreateKeyGroupRequest' }),
)

export type CreateKeyGroupRequest = v.InferOutput<typeof CreateKeyGroupRequestSchema>

export const CreateMonitoringSubscriptionRequestSchema = v.pipe(
  v.object({
    MonitoringSubscription: v.intersect([
      MonitoringSubscriptionSchema,
      v.pipe(
        v.any(),
        v.description(
          'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateMonitoringSubscriptionRequest' }),
)

export type CreateMonitoringSubscriptionRequest = v.InferOutput<
  typeof CreateMonitoringSubscriptionRequestSchema
>

export const CreateOriginAccessControlRequestSchema = v.pipe(
  v.object({
    OriginAccessControlConfig: v.intersect([
      OriginAccessControlConfigSchema,
      v.pipe(v.any(), v.description('Contains the origin access control.')),
    ]),
  }),
  v.metadata({ ref: 'CreateOriginAccessControlRequest' }),
)

export type CreateOriginAccessControlRequest = v.InferOutput<
  typeof CreateOriginAccessControlRequestSchema
>

export const CreateOriginRequestPolicyRequestSchema = v.pipe(
  v.object({
    OriginRequestPolicyConfig: v.intersect([
      OriginRequestPolicyConfigSchema,
      v.pipe(v.any(), v.description('An origin request policy configuration.')),
    ]),
  }),
  v.metadata({ ref: 'CreateOriginRequestPolicyRequest' }),
)

export type CreateOriginRequestPolicyRequest = v.InferOutput<
  typeof CreateOriginRequestPolicyRequestSchema
>

export const CreatePublicKeyRequestSchema = v.pipe(
  v.object({
    PublicKeyConfig: v.intersect([
      PublicKeyConfigSchema,
      v.pipe(v.any(), v.description('A CloudFront public key configuration.')),
    ]),
  }),
  v.metadata({ ref: 'CreatePublicKeyRequest' }),
)

export type CreatePublicKeyRequest = v.InferOutput<typeof CreatePublicKeyRequestSchema>

export const CreateRealtimeLogConfigRequestSchema = v.pipe(
  v.object({
    EndPoints: v.intersect([
      EndPointListSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
        ),
      ),
    ]),
    Fields: v.intersect([
      FieldListSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A list of fields to include in each real-time log record.</p> <p>For more information about fields, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields">Real-time log configuration fields</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
        ),
      ),
    ]),
    Name: v.intersect([
      StringSchema,
      v.pipe(v.any(), v.description('A unique name to identify this real-time log configuration.')),
    ]),
    SamplingRate: v.intersect([
      LongSchema,
      v.pipe(
        v.any(),
        v.description(
          'The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. You must provide an integer between 1 and 100, inclusive.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateRealtimeLogConfigRequest' }),
)

export type CreateRealtimeLogConfigRequest = v.InferOutput<
  typeof CreateRealtimeLogConfigRequestSchema
>

export const CreateResponseHeadersPolicyRequestSchema = v.pipe(
  v.object({
    ResponseHeadersPolicyConfig: v.intersect([
      ResponseHeadersPolicyConfigSchema,
      v.pipe(
        v.any(),
        v.description(
          'Contains metadata about the response headers policy, and a set of configurations that specify the HTTP headers.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateResponseHeadersPolicyRequest' }),
)

export type CreateResponseHeadersPolicyRequest = v.InferOutput<
  typeof CreateResponseHeadersPolicyRequestSchema
>

export const CreateStreamingDistributionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      StreamingDistributionConfig: v.intersect([
        StreamingDistributionConfigSchema,
        v.pipe(v.any(), v.description("The streaming distribution's configuration information.")),
      ]),
    }),
    v.description('The request to create a new streaming distribution.'),
  ),
  v.metadata({ ref: 'CreateStreamingDistributionRequest' }),
)

export type CreateStreamingDistributionRequest = v.InferOutput<
  typeof CreateStreamingDistributionRequestSchema
>

export const StreamingDistributionConfigWithTagsSchema = v.pipe(
  v.pipe(
    v.object({
      StreamingDistributionConfig: v.intersect([
        StreamingDistributionConfigSchema,
        v.pipe(v.any(), v.description('A streaming distribution Configuration.')),
      ]),
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('A complex type that contains zero or more <code>Tag</code> elements.'),
        ),
      ]),
    }),
    v.description(
      'A streaming distribution Configuration and a list of tags to be associated with the streaming distribution.',
    ),
  ),
  v.metadata({ ref: 'StreamingDistributionConfigWithTags' }),
)

export type StreamingDistributionConfigWithTags = v.InferOutput<
  typeof StreamingDistributionConfigWithTagsSchema
>

export const CreateStreamingDistributionWithTagsRequestSchema = v.pipe(
  v.pipe(
    v.object({
      StreamingDistributionConfigWithTags: v.intersect([
        StreamingDistributionConfigWithTagsSchema,
        v.pipe(v.any(), v.description("The streaming distribution's configuration information.")),
      ]),
    }),
    v.description('The request to create a new streaming distribution with tags.'),
  ),
  v.metadata({ ref: 'CreateStreamingDistributionWithTagsRequest' }),
)

export type CreateStreamingDistributionWithTagsRequest = v.InferOutput<
  typeof CreateStreamingDistributionWithTagsRequestSchema
>

export const DeleteCachePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteCachePolicyRequest' }),
)

export type DeleteCachePolicyRequest = v.InferOutput<typeof DeleteCachePolicyRequestSchema>

export const DeleteCloudFrontOriginAccessIdentityRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('Deletes a origin access identity.')),
  v.metadata({ ref: 'DeleteCloudFrontOriginAccessIdentityRequest' }),
)

export type DeleteCloudFrontOriginAccessIdentityRequest = v.InferOutput<
  typeof DeleteCloudFrontOriginAccessIdentityRequestSchema
>

export const DeleteContinuousDeploymentPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteContinuousDeploymentPolicyRequest' }),
)

export type DeleteContinuousDeploymentPolicyRequest = v.InferOutput<
  typeof DeleteContinuousDeploymentPolicyRequestSchema
>

export const DeleteDistributionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      '<p>This action deletes a web distribution. To delete a web distribution using the CloudFront API, perform the following steps.</p> <p> <b>To delete a web distribution using the CloudFront API:</b> </p> <ol> <li> <p>Disable the web distribution</p> </li> <li> <p>Submit a <code>GET Distribution Config</code> request to get the current configuration and the <code>Etag</code> header for the distribution.</p> </li> <li> <p>Update the XML document that was returned in the response to your <code>GET Distribution Config</code> request to change the value of <code>Enabled</code> to <code>false</code>.</p> </li> <li> <p>Submit a <code>PUT Distribution Config</code> request to update the configuration for your distribution. In the request body, include the XML document that you updated in Step 3. Set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Distribution Config</code> request in Step 2.</p> </li> <li> <p>Review the response to the <code>PUT Distribution Config</code> request to confirm that the distribution was successfully disabled.</p> </li> <li> <p>Submit a <code>GET Distribution</code> request to confirm that your changes have propagated. When propagation is complete, the value of <code>Status</code> is <code>Deployed</code>.</p> </li> <li> <p>Submit a <code>DELETE Distribution</code> request. Set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Distribution Config</code> request in Step 6.</p> </li> <li> <p>Review the response to your <code>DELETE Distribution</code> request to confirm that the distribution was successfully deleted.</p> </li> </ol> <p>For information about deleting a distribution using the CloudFront console, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowToDeleteDistribution.html">Deleting a Distribution</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'DeleteDistributionRequest' }),
)

export type DeleteDistributionRequest = v.InferOutput<typeof DeleteDistributionRequestSchema>

export const DeleteFieldLevelEncryptionConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFieldLevelEncryptionConfigRequest' }),
)

export type DeleteFieldLevelEncryptionConfigRequest = v.InferOutput<
  typeof DeleteFieldLevelEncryptionConfigRequestSchema
>

export const DeleteFieldLevelEncryptionProfileRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFieldLevelEncryptionProfileRequest' }),
)

export type DeleteFieldLevelEncryptionProfileRequest = v.InferOutput<
  typeof DeleteFieldLevelEncryptionProfileRequestSchema
>

export const DeleteFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteFunctionRequest' }),
)

export type DeleteFunctionRequest = v.InferOutput<typeof DeleteFunctionRequestSchema>

export const DeleteKeyGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteKeyGroupRequest' }),
)

export type DeleteKeyGroupRequest = v.InferOutput<typeof DeleteKeyGroupRequestSchema>

export const DeleteMonitoringSubscriptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteMonitoringSubscriptionRequest' }),
)

export type DeleteMonitoringSubscriptionRequest = v.InferOutput<
  typeof DeleteMonitoringSubscriptionRequestSchema
>

export const DeleteOriginAccessControlRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteOriginAccessControlRequest' }),
)

export type DeleteOriginAccessControlRequest = v.InferOutput<
  typeof DeleteOriginAccessControlRequestSchema
>

export const DeleteOriginRequestPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteOriginRequestPolicyRequest' }),
)

export type DeleteOriginRequestPolicyRequest = v.InferOutput<
  typeof DeleteOriginRequestPolicyRequestSchema
>

export const DeletePublicKeyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeletePublicKeyRequest' }),
)

export type DeletePublicKeyRequest = v.InferOutput<typeof DeletePublicKeyRequestSchema>

export const DeleteRealtimeLogConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the real-time log configuration to delete.')),
      ]),
      ARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the real-time log configuration to delete.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeleteRealtimeLogConfigRequest' }),
)

export type DeleteRealtimeLogConfigRequest = v.InferOutput<
  typeof DeleteRealtimeLogConfigRequestSchema
>

export const DeleteResponseHeadersPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DeleteResponseHeadersPolicyRequest' }),
)

export type DeleteResponseHeadersPolicyRequest = v.InferOutput<
  typeof DeleteResponseHeadersPolicyRequestSchema
>

export const DeleteStreamingDistributionRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The request to delete a streaming distribution.')),
  v.metadata({ ref: 'DeleteStreamingDistributionRequest' }),
)

export type DeleteStreamingDistributionRequest = v.InferOutput<
  typeof DeleteStreamingDistributionRequestSchema
>

export const DescribeFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'DescribeFunctionRequest' }),
)

export type DescribeFunctionRequest = v.InferOutput<typeof DescribeFunctionRequestSchema>

export const FunctionEventObjectSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(40960)),
  v.metadata({ ref: 'FunctionEventObject' }),
)

export type FunctionEventObject = v.InferOutput<typeof FunctionEventObjectSchema>

export const GetCachePolicyConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCachePolicyConfigRequest' }),
)

export type GetCachePolicyConfigRequest = v.InferOutput<typeof GetCachePolicyConfigRequestSchema>

export const GetCachePolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetCachePolicyRequest' }),
)

export type GetCachePolicyRequest = v.InferOutput<typeof GetCachePolicyRequestSchema>

export const GetCloudFrontOriginAccessIdentityConfigRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'The origin access identity\'s configuration information. For more information, see <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CloudFrontOriginAccessIdentityConfig.html">CloudFrontOriginAccessIdentityConfig</a>.',
    ),
  ),
  v.metadata({ ref: 'GetCloudFrontOriginAccessIdentityConfigRequest' }),
)

export type GetCloudFrontOriginAccessIdentityConfigRequest = v.InferOutput<
  typeof GetCloudFrontOriginAccessIdentityConfigRequestSchema
>

export const GetCloudFrontOriginAccessIdentityRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description("The request to get an origin access identity's information."),
  ),
  v.metadata({ ref: 'GetCloudFrontOriginAccessIdentityRequest' }),
)

export type GetCloudFrontOriginAccessIdentityRequest = v.InferOutput<
  typeof GetCloudFrontOriginAccessIdentityRequestSchema
>

export const GetContinuousDeploymentPolicyConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetContinuousDeploymentPolicyConfigRequest' }),
)

export type GetContinuousDeploymentPolicyConfigRequest = v.InferOutput<
  typeof GetContinuousDeploymentPolicyConfigRequestSchema
>

export const GetContinuousDeploymentPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetContinuousDeploymentPolicyRequest' }),
)

export type GetContinuousDeploymentPolicyRequest = v.InferOutput<
  typeof GetContinuousDeploymentPolicyRequestSchema
>

export const GetDistributionConfigRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request to get a distribution configuration.'),
  ),
  v.metadata({ ref: 'GetDistributionConfigRequest' }),
)

export type GetDistributionConfigRequest = v.InferOutput<typeof GetDistributionConfigRequestSchema>

export const GetDistributionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description("The request to get a distribution's information."),
  ),
  v.metadata({ ref: 'GetDistributionRequest' }),
)

export type GetDistributionRequest = v.InferOutput<typeof GetDistributionRequestSchema>

export const GetFieldLevelEncryptionConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFieldLevelEncryptionConfigRequest' }),
)

export type GetFieldLevelEncryptionConfigRequest = v.InferOutput<
  typeof GetFieldLevelEncryptionConfigRequestSchema
>

export const GetFieldLevelEncryptionProfileConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFieldLevelEncryptionProfileConfigRequest' }),
)

export type GetFieldLevelEncryptionProfileConfigRequest = v.InferOutput<
  typeof GetFieldLevelEncryptionProfileConfigRequestSchema
>

export const GetFieldLevelEncryptionProfileRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFieldLevelEncryptionProfileRequest' }),
)

export type GetFieldLevelEncryptionProfileRequest = v.InferOutput<
  typeof GetFieldLevelEncryptionProfileRequestSchema
>

export const GetFieldLevelEncryptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFieldLevelEncryptionRequest' }),
)

export type GetFieldLevelEncryptionRequest = v.InferOutput<
  typeof GetFieldLevelEncryptionRequestSchema
>

export const GetFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetFunctionRequest' }),
)

export type GetFunctionRequest = v.InferOutput<typeof GetFunctionRequestSchema>

export const GetInvalidationRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description("The request to get an invalidation's information."),
  ),
  v.metadata({ ref: 'GetInvalidationRequest' }),
)

export type GetInvalidationRequest = v.InferOutput<typeof GetInvalidationRequestSchema>

export const GetKeyGroupConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetKeyGroupConfigRequest' }),
)

export type GetKeyGroupConfigRequest = v.InferOutput<typeof GetKeyGroupConfigRequestSchema>

export const GetKeyGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetKeyGroupRequest' }),
)

export type GetKeyGroupRequest = v.InferOutput<typeof GetKeyGroupRequestSchema>

export const GetMonitoringSubscriptionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetMonitoringSubscriptionRequest' }),
)

export type GetMonitoringSubscriptionRequest = v.InferOutput<
  typeof GetMonitoringSubscriptionRequestSchema
>

export const GetOriginAccessControlConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetOriginAccessControlConfigRequest' }),
)

export type GetOriginAccessControlConfigRequest = v.InferOutput<
  typeof GetOriginAccessControlConfigRequestSchema
>

export const GetOriginAccessControlRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetOriginAccessControlRequest' }),
)

export type GetOriginAccessControlRequest = v.InferOutput<
  typeof GetOriginAccessControlRequestSchema
>

export const GetOriginRequestPolicyConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetOriginRequestPolicyConfigRequest' }),
)

export type GetOriginRequestPolicyConfigRequest = v.InferOutput<
  typeof GetOriginRequestPolicyConfigRequestSchema
>

export const GetOriginRequestPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetOriginRequestPolicyRequest' }),
)

export type GetOriginRequestPolicyRequest = v.InferOutput<
  typeof GetOriginRequestPolicyRequestSchema
>

export const GetPublicKeyConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetPublicKeyConfigRequest' }),
)

export type GetPublicKeyConfigRequest = v.InferOutput<typeof GetPublicKeyConfigRequestSchema>

export const GetPublicKeyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetPublicKeyRequest' }),
)

export type GetPublicKeyRequest = v.InferOutput<typeof GetPublicKeyRequestSchema>

export const GetRealtimeLogConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name of the real-time log configuration to get.')),
      ]),
      ARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the real-time log configuration to get.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'GetRealtimeLogConfigRequest' }),
)

export type GetRealtimeLogConfigRequest = v.InferOutput<typeof GetRealtimeLogConfigRequestSchema>

export const GetResponseHeadersPolicyConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResponseHeadersPolicyConfigRequest' }),
)

export type GetResponseHeadersPolicyConfigRequest = v.InferOutput<
  typeof GetResponseHeadersPolicyConfigRequestSchema
>

export const GetResponseHeadersPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'GetResponseHeadersPolicyRequest' }),
)

export type GetResponseHeadersPolicyRequest = v.InferOutput<
  typeof GetResponseHeadersPolicyRequestSchema
>

export const GetStreamingDistributionConfigRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('To request to get a streaming distribution configuration.'),
  ),
  v.metadata({ ref: 'GetStreamingDistributionConfigRequest' }),
)

export type GetStreamingDistributionConfigRequest = v.InferOutput<
  typeof GetStreamingDistributionConfigRequestSchema
>

export const GetStreamingDistributionRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description("The request to get a streaming distribution's information."),
  ),
  v.metadata({ ref: 'GetStreamingDistributionRequest' }),
)

export type GetStreamingDistributionRequest = v.InferOutput<
  typeof GetStreamingDistributionRequestSchema
>

export const ListCachePoliciesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListCachePoliciesRequest' }),
)

export type ListCachePoliciesRequest = v.InferOutput<typeof ListCachePoliciesRequestSchema>

export const ListCloudFrontOriginAccessIdentitiesRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The request to list origin access identities.')),
  v.metadata({ ref: 'ListCloudFrontOriginAccessIdentitiesRequest' }),
)

export type ListCloudFrontOriginAccessIdentitiesRequest = v.InferOutput<
  typeof ListCloudFrontOriginAccessIdentitiesRequestSchema
>

export const DistributionIdStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(25)),
  v.metadata({ ref: 'distributionIdString' }),
)

export type DistributionIdString = v.InferOutput<typeof DistributionIdStringSchema>

export const AliasStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(253)),
  v.metadata({ ref: 'aliasString' }),
)

export type AliasString = v.InferOutput<typeof AliasStringSchema>

export const ListConflictingAliasesMaxItemsIntegerSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.maxValue(100)),
  v.metadata({ ref: 'listConflictingAliasesMaxItemsInteger' }),
)

export type ListConflictingAliasesMaxItemsInteger = v.InferOutput<
  typeof ListConflictingAliasesMaxItemsIntegerSchema
>

export const ListConflictingAliasesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListConflictingAliasesRequest' }),
)

export type ListConflictingAliasesRequest = v.InferOutput<
  typeof ListConflictingAliasesRequestSchema
>

export const ListContinuousDeploymentPoliciesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListContinuousDeploymentPoliciesRequest' }),
)

export type ListContinuousDeploymentPoliciesRequest = v.InferOutput<
  typeof ListContinuousDeploymentPoliciesRequestSchema
>

export const ListDistributionsByCachePolicyIdRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDistributionsByCachePolicyIdRequest' }),
)

export type ListDistributionsByCachePolicyIdRequest = v.InferOutput<
  typeof ListDistributionsByCachePolicyIdRequestSchema
>

export const ListDistributionsByKeyGroupRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDistributionsByKeyGroupRequest' }),
)

export type ListDistributionsByKeyGroupRequest = v.InferOutput<
  typeof ListDistributionsByKeyGroupRequestSchema
>

export const ListDistributionsByOriginRequestPolicyIdRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDistributionsByOriginRequestPolicyIdRequest' }),
)

export type ListDistributionsByOriginRequestPolicyIdRequest = v.InferOutput<
  typeof ListDistributionsByOriginRequestPolicyIdRequestSchema
>

export const ListDistributionsByRealtimeLogConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      Marker: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            "Use this field when paginating results to indicate where to begin in your list of distributions. The response includes distributions in the list that occur after the marker. To get the next page of the list, set this field's value to the value of <code>NextMarker</code> from the current page's response.",
          ),
        ),
      ]),
      MaxItems: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The maximum number of distributions that you want in the response.'),
        ),
      ]),
      RealtimeLogConfigName: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the real-time log configuration whose associated distributions you want to list.',
          ),
        ),
      ]),
      RealtimeLogConfigArn: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the real-time log configuration whose associated distributions you want to list.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListDistributionsByRealtimeLogConfigRequest' }),
)

export type ListDistributionsByRealtimeLogConfigRequest = v.InferOutput<
  typeof ListDistributionsByRealtimeLogConfigRequestSchema
>

export const ListDistributionsByResponseHeadersPolicyIdRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListDistributionsByResponseHeadersPolicyIdRequest' }),
)

export type ListDistributionsByResponseHeadersPolicyIdRequest = v.InferOutput<
  typeof ListDistributionsByResponseHeadersPolicyIdRequestSchema
>

export const ListDistributionsByWebACLIdRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description(
      'The request to list distributions that are associated with a specified WAF web ACL.',
    ),
  ),
  v.metadata({ ref: 'ListDistributionsByWebACLIdRequest' }),
)

export type ListDistributionsByWebACLIdRequest = v.InferOutput<
  typeof ListDistributionsByWebACLIdRequestSchema
>

export const ListDistributionsRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The request to list your distributions.')),
  v.metadata({ ref: 'ListDistributionsRequest' }),
)

export type ListDistributionsRequest = v.InferOutput<typeof ListDistributionsRequestSchema>

export const ListFieldLevelEncryptionConfigsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFieldLevelEncryptionConfigsRequest' }),
)

export type ListFieldLevelEncryptionConfigsRequest = v.InferOutput<
  typeof ListFieldLevelEncryptionConfigsRequestSchema
>

export const ListFieldLevelEncryptionProfilesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFieldLevelEncryptionProfilesRequest' }),
)

export type ListFieldLevelEncryptionProfilesRequest = v.InferOutput<
  typeof ListFieldLevelEncryptionProfilesRequestSchema
>

export const ListFunctionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListFunctionsRequest' }),
)

export type ListFunctionsRequest = v.InferOutput<typeof ListFunctionsRequestSchema>

export const ListInvalidationsRequestSchema = v.pipe(
  v.pipe(v.partial(v.object({})), v.description('The request to list invalidations.')),
  v.metadata({ ref: 'ListInvalidationsRequest' }),
)

export type ListInvalidationsRequest = v.InferOutput<typeof ListInvalidationsRequestSchema>

export const ListKeyGroupsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListKeyGroupsRequest' }),
)

export type ListKeyGroupsRequest = v.InferOutput<typeof ListKeyGroupsRequestSchema>

export const ListOriginAccessControlsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListOriginAccessControlsRequest' }),
)

export type ListOriginAccessControlsRequest = v.InferOutput<
  typeof ListOriginAccessControlsRequestSchema
>

export const ListOriginRequestPoliciesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListOriginRequestPoliciesRequest' }),
)

export type ListOriginRequestPoliciesRequest = v.InferOutput<
  typeof ListOriginRequestPoliciesRequestSchema
>

export const ListPublicKeysRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListPublicKeysRequest' }),
)

export type ListPublicKeysRequest = v.InferOutput<typeof ListPublicKeysRequestSchema>

export const ListRealtimeLogConfigsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListRealtimeLogConfigsRequest' }),
)

export type ListRealtimeLogConfigsRequest = v.InferOutput<
  typeof ListRealtimeLogConfigsRequestSchema
>

export const ListResponseHeadersPoliciesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'ListResponseHeadersPoliciesRequest' }),
)

export type ListResponseHeadersPoliciesRequest = v.InferOutput<
  typeof ListResponseHeadersPoliciesRequestSchema
>

export const ListStreamingDistributionsRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request to list your streaming distributions.'),
  ),
  v.metadata({ ref: 'ListStreamingDistributionsRequest' }),
)

export type ListStreamingDistributionsRequest = v.InferOutput<
  typeof ListStreamingDistributionsRequestSchema
>

export const ResourceARNSchema = v.pipe(
  v.pipe(v.string(), v.regex(/arn:aws(-cn)?:cloudfront::[0-9]+:.*/)),
  v.metadata({ ref: 'ResourceARN' }),
)

export type ResourceARN = v.InferOutput<typeof ResourceARNSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.pipe(
    v.partial(v.object({})),
    v.description('The request to list tags for a CloudFront resource.'),
  ),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const PublishFunctionRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'PublishFunctionRequest' }),
)

export type PublishFunctionRequest = v.InferOutput<typeof PublishFunctionRequestSchema>

export const TagKeysSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Items: v.intersect([
          TagKeyListSchema,
          v.pipe(
            v.any(),
            v.description('A complex type that contains <code>Tag</code> key elements.'),
          ),
        ]),
      }),
    ),
    v.description('A complex type that contains zero or more <code>Tag</code> elements.'),
  ),
  v.metadata({ ref: 'TagKeys' }),
)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const TagResourceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description('A complex type that contains zero or more <code>Tag</code> elements.'),
        ),
      ]),
    }),
    v.description('The request to add tags to a CloudFront resource.'),
  ),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const TestFunctionRequestSchema = v.pipe(
  v.object({
    Stage: v.optional(
      v.intersect([
        FunctionStageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The stage of the function that you are testing, either <code>DEVELOPMENT</code> or <code>LIVE</code>.',
          ),
        ),
      ]),
    ),
    EventObject: v.intersect([
      FunctionEventObjectSchema,
      v.pipe(
        v.any(),
        v.description(
          'The event object to test the function with. For more information about the structure of the event object, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/managing-functions.html#test-function">Testing functions</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TestFunctionRequest' }),
)

export type TestFunctionRequest = v.InferOutput<typeof TestFunctionRequestSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.pipe(
    v.object({
      TagKeys: v.intersect([
        TagKeysSchema,
        v.pipe(
          v.any(),
          v.description('A complex type that contains zero or more <code>Tag</code> key elements.'),
        ),
      ]),
    }),
    v.description('The request to remove tags from a CloudFront resource.'),
  ),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateCachePolicyRequestSchema = v.pipe(
  v.object({
    CachePolicyConfig: v.intersect([
      CachePolicyConfigSchema,
      v.pipe(v.any(), v.description('A cache policy configuration.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateCachePolicyRequest' }),
)

export type UpdateCachePolicyRequest = v.InferOutput<typeof UpdateCachePolicyRequestSchema>

export const UpdateCloudFrontOriginAccessIdentityRequestSchema = v.pipe(
  v.pipe(
    v.object({
      CloudFrontOriginAccessIdentityConfig: v.intersect([
        CloudFrontOriginAccessIdentityConfigSchema,
        v.pipe(v.any(), v.description("The identity's configuration information.")),
      ]),
    }),
    v.description('The request to update an origin access identity.'),
  ),
  v.metadata({ ref: 'UpdateCloudFrontOriginAccessIdentityRequest' }),
)

export type UpdateCloudFrontOriginAccessIdentityRequest = v.InferOutput<
  typeof UpdateCloudFrontOriginAccessIdentityRequestSchema
>

export const UpdateContinuousDeploymentPolicyRequestSchema = v.pipe(
  v.object({
    ContinuousDeploymentPolicyConfig: v.intersect([
      ContinuousDeploymentPolicyConfigSchema,
      v.pipe(v.any(), v.description('The continuous deployment policy configuration.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateContinuousDeploymentPolicyRequest' }),
)

export type UpdateContinuousDeploymentPolicyRequest = v.InferOutput<
  typeof UpdateContinuousDeploymentPolicyRequestSchema
>

export const UpdateDistributionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      DistributionConfig: v.intersect([
        DistributionConfigSchema,
        v.pipe(v.any(), v.description("The distribution's configuration information.")),
      ]),
    }),
    v.description('The request to update a distribution.'),
  ),
  v.metadata({ ref: 'UpdateDistributionRequest' }),
)

export type UpdateDistributionRequest = v.InferOutput<typeof UpdateDistributionRequestSchema>

export const UpdateDistributionWithStagingConfigRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UpdateDistributionWithStagingConfigRequest' }),
)

export type UpdateDistributionWithStagingConfigRequest = v.InferOutput<
  typeof UpdateDistributionWithStagingConfigRequestSchema
>

export const UpdateFieldLevelEncryptionConfigRequestSchema = v.pipe(
  v.object({
    FieldLevelEncryptionConfig: v.intersect([
      FieldLevelEncryptionConfigSchema,
      v.pipe(v.any(), v.description('Request to update a field-level encryption configuration.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateFieldLevelEncryptionConfigRequest' }),
)

export type UpdateFieldLevelEncryptionConfigRequest = v.InferOutput<
  typeof UpdateFieldLevelEncryptionConfigRequestSchema
>

export const UpdateFieldLevelEncryptionProfileRequestSchema = v.pipe(
  v.object({
    FieldLevelEncryptionProfileConfig: v.intersect([
      FieldLevelEncryptionProfileConfigSchema,
      v.pipe(v.any(), v.description('Request to update a field-level encryption profile.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateFieldLevelEncryptionProfileRequest' }),
)

export type UpdateFieldLevelEncryptionProfileRequest = v.InferOutput<
  typeof UpdateFieldLevelEncryptionProfileRequestSchema
>

export const UpdateFunctionRequestSchema = v.pipe(
  v.object({
    FunctionConfig: v.intersect([
      FunctionConfigSchema,
      v.pipe(v.any(), v.description('Configuration information about the function.')),
    ]),
    FunctionCode: v.intersect([
      FunctionBlobSchema,
      v.pipe(
        v.any(),
        v.description(
          'The function code. For more information about writing a CloudFront function, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/writing-function-code.html">Writing function code for CloudFront Functions</a> in the <i>Amazon CloudFront Developer Guide</i>.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateFunctionRequest' }),
)

export type UpdateFunctionRequest = v.InferOutput<typeof UpdateFunctionRequestSchema>

export const UpdateKeyGroupRequestSchema = v.pipe(
  v.object({
    KeyGroupConfig: v.intersect([
      KeyGroupConfigSchema,
      v.pipe(v.any(), v.description('The key group configuration.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateKeyGroupRequest' }),
)

export type UpdateKeyGroupRequest = v.InferOutput<typeof UpdateKeyGroupRequestSchema>

export const UpdateOriginAccessControlRequestSchema = v.pipe(
  v.object({
    OriginAccessControlConfig: v.intersect([
      OriginAccessControlConfigSchema,
      v.pipe(v.any(), v.description('An origin access control.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateOriginAccessControlRequest' }),
)

export type UpdateOriginAccessControlRequest = v.InferOutput<
  typeof UpdateOriginAccessControlRequestSchema
>

export const UpdateOriginRequestPolicyRequestSchema = v.pipe(
  v.object({
    OriginRequestPolicyConfig: v.intersect([
      OriginRequestPolicyConfigSchema,
      v.pipe(v.any(), v.description('An origin request policy configuration.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateOriginRequestPolicyRequest' }),
)

export type UpdateOriginRequestPolicyRequest = v.InferOutput<
  typeof UpdateOriginRequestPolicyRequestSchema
>

export const UpdatePublicKeyRequestSchema = v.pipe(
  v.object({
    PublicKeyConfig: v.intersect([
      PublicKeyConfigSchema,
      v.pipe(v.any(), v.description('A public key configuration.')),
    ]),
  }),
  v.metadata({ ref: 'UpdatePublicKeyRequest' }),
)

export type UpdatePublicKeyRequest = v.InferOutput<typeof UpdatePublicKeyRequestSchema>

export const UpdateRealtimeLogConfigRequestSchema = v.pipe(
  v.partial(
    v.object({
      EndPoints: v.intersect([
        EndPointListSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
          ),
        ),
      ]),
      Fields: v.intersect([
        FieldListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of fields to include in each real-time log record.</p> <p>For more information about fields, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/real-time-logs.html#understand-real-time-log-config-fields">Real-time log configuration fields</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
          ),
        ),
      ]),
      Name: v.intersect([
        StringSchema,
        v.pipe(v.any(), v.description('The name for this real-time log configuration.')),
      ]),
      ARN: v.intersect([
        StringSchema,
        v.pipe(
          v.any(),
          v.description('The Amazon Resource Name (ARN) for this real-time log configuration.'),
        ),
      ]),
      SamplingRate: v.intersect([
        LongSchema,
        v.pipe(
          v.any(),
          v.description(
            'The sampling rate for this real-time log configuration. The sampling rate determines the percentage of viewer requests that are represented in the real-time log data. You must provide an integer between 1 and 100, inclusive.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateRealtimeLogConfigRequest' }),
)

export type UpdateRealtimeLogConfigRequest = v.InferOutput<
  typeof UpdateRealtimeLogConfigRequestSchema
>

export const UpdateResponseHeadersPolicyRequestSchema = v.pipe(
  v.object({
    ResponseHeadersPolicyConfig: v.intersect([
      ResponseHeadersPolicyConfigSchema,
      v.pipe(v.any(), v.description('A response headers policy configuration.')),
    ]),
  }),
  v.metadata({ ref: 'UpdateResponseHeadersPolicyRequest' }),
)

export type UpdateResponseHeadersPolicyRequest = v.InferOutput<
  typeof UpdateResponseHeadersPolicyRequestSchema
>

export const UpdateStreamingDistributionRequestSchema = v.pipe(
  v.pipe(
    v.object({
      StreamingDistributionConfig: v.intersect([
        StreamingDistributionConfigSchema,
        v.pipe(v.any(), v.description("The streaming distribution's configuration information.")),
      ]),
    }),
    v.description('The request to update a streaming distribution.'),
  ),
  v.metadata({ ref: 'UpdateStreamingDistributionRequest' }),
)

export type UpdateStreamingDistributionRequest = v.InferOutput<
  typeof UpdateStreamingDistributionRequestSchema
>

export const XAmzContentSha256ParamsSchema = resolver(v.string())
export const XAmzDateParamsSchema = resolver(v.string())
export const XAmzAlgorithmParamsSchema = resolver(v.string())
export const XAmzCredentialParamsSchema = resolver(v.string())
export const XAmzSecurityTokenParamsSchema = resolver(v.string())
export const XAmzSignatureParamsSchema = resolver(v.string())
export const XAmzSignedHeadersParamsSchema = resolver(v.string())

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
