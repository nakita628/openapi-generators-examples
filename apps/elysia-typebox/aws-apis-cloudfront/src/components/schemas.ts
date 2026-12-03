import { t } from 'elysia'

export const InvalidArgumentSchema = t.Unknown()

export const NoSuchDistributionSchema = t.Unknown()

export const TooManyDistributionCNAMEsSchema = t.Unknown()

export const IllegalUpdateSchema = t.Unknown()

export const AccessDeniedSchema = t.Unknown()

export const StringSchema = t.String()

export const TimestampSchema = t.Date()

export const IntegerSchema = t.Integer({ maximum: 9007199254740991 })

export const BooleanSchema = t.Boolean()

export const KeyPairIdListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const KeyPairIdsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([KeyPairIdListSchema, t.Unknown()])),
  },
  { description: 'A list of CloudFront key pair identifiers.' },
)

export const SignerSchema = t.Object(
  {
    AwsAccountNumber: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyPairIds: t.Optional(t.Intersect([KeyPairIdsSchema, t.Unknown()])),
  },
  {
    description:
      'A list of Amazon Web Services accounts and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  },
)

export const SignerListSchema = t.Array(t.Intersect([SignerSchema, t.Unknown()]))

export const ActiveTrustedSignersSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([SignerListSchema, t.Unknown()])),
  },
  {
    description:
      'A list of Amazon Web Services accounts and the active CloudFront key pairs in each account that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  },
)

export const KGKeyPairIdsSchema = t.Object(
  {
    KeyGroupId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    KeyPairIds: t.Optional(KeyPairIdsSchema),
  },
  {
    description:
      'A list of identifiers for the public keys that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  },
)

export const KGKeyPairIdsListSchema = t.Array(t.Intersect([KGKeyPairIdsSchema, t.Unknown()]))

export const ActiveTrustedKeyGroupsSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([KGKeyPairIdsListSchema, t.Unknown()])),
  },
  {
    description:
      'A list of key groups, and the public keys in each key group, that CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  },
)

export const AliasListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const AliasesSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([AliasListSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains information about CNAMEs (alternate domain names), if any, for this distribution.',
  },
)

export const SensitiveStringTypeSchema = t.String()

export const OriginCustomHeaderSchema = t.Object(
  {
    HeaderName: t.Intersect([StringSchema, t.Unknown()]),
    HeaderValue: t.Intersect([SensitiveStringTypeSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains <code>HeaderName</code> and <code>HeaderValue</code> elements, if any, for this distribution.',
  },
)

export const OriginCustomHeadersListSchema = t.Array(
  t.Intersect([OriginCustomHeaderSchema, t.Unknown()]),
)

export const CustomHeadersSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([OriginCustomHeadersListSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains the list of Custom Headers for each origin.' },
)

export const S3OriginConfigSchema = t.Object(
  { OriginAccessIdentity: t.Intersect([StringSchema, t.Unknown()]) },
  {
    description:
      'A complex type that contains information about the Amazon S3 origin. If the origin is a custom origin or an S3 bucket that is configured as a website endpoint, use the <code>CustomOriginConfig</code> element instead.',
  },
)

export const OriginProtocolPolicySchema = t.UnionEnum(['http-only', 'match-viewer', 'https-only'], {
  default: undefined,
})

export const SslProtocolSchema = t.UnionEnum(['SSLv3', 'TLSv1', 'TLSv1.1', 'TLSv1.2'], {
  default: undefined,
})

export const SslProtocolsListSchema = t.Array(t.Intersect([SslProtocolSchema, t.Unknown()]))

export const OriginSslProtocolsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Intersect([SslProtocolsListSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains information about the SSL/TLS protocols that CloudFront can use when establishing an HTTPS connection with your origin.',
  },
)

export const CustomOriginConfigSchema = t.Object(
  {
    HTTPPort: t.Intersect([IntegerSchema, t.Unknown()]),
    HTTPSPort: t.Intersect([IntegerSchema, t.Unknown()]),
    OriginProtocolPolicy: t.Intersect([OriginProtocolPolicySchema, t.Unknown()]),
    OriginSslProtocols: t.Optional(t.Intersect([OriginSslProtocolsSchema, t.Unknown()])),
    OriginReadTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OriginKeepaliveTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
  },
  {
    description:
      'A custom origin. A custom origin is any origin that is <i>not</i> an Amazon S3 bucket, with one exception. An Amazon S3 bucket that is <a href="https://docs.aws.amazon.com/AmazonS3/latest/dev/WebsiteHosting.html">configured with static website hosting</a> <i>is</i> a custom origin.',
  },
)

export const OriginShieldRegionSchema = t.String({
  pattern: '[a-z]{2}-[a-z]+-\\d',
  minLength: 1,
  maxLength: 32,
})

export const OriginShieldSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    OriginShieldRegion: t.Optional(t.Intersect([OriginShieldRegionSchema, t.Unknown()])),
  },
  {
    description:
      '<p>CloudFront Origin Shield.</p> <p>Using Origin Shield can help reduce the load on your origin. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/origin-shield.html">Using Origin Shield</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export const OriginSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    DomainName: t.Intersect([StringSchema, t.Unknown()]),
    OriginPath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CustomHeaders: t.Optional(t.Intersect([CustomHeadersSchema, t.Unknown()])),
    S3OriginConfig: t.Optional(t.Intersect([S3OriginConfigSchema, t.Unknown()])),
    CustomOriginConfig: t.Optional(t.Intersect([CustomOriginConfigSchema, t.Unknown()])),
    ConnectionAttempts: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    ConnectionTimeout: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OriginShield: t.Optional(t.Intersect([OriginShieldSchema, t.Unknown()])),
    OriginAccessControlId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>An origin.</p> <p>An origin is the location where content is stored, and from which CloudFront gets content to serve to viewers. To specify an origin:</p> <ul> <li> <p>Use <code>S3OriginConfig</code> to specify an Amazon S3 bucket that is not configured with static website hosting.</p> </li> <li> <p>Use <code>CustomOriginConfig</code> to specify all other kinds of origins, including:</p> <ul> <li> <p>An Amazon S3 bucket that is configured with static website hosting</p> </li> <li> <p>An Elastic Load Balancing load balancer</p> </li> <li> <p>An AWS Elemental MediaPackage endpoint</p> </li> <li> <p>An AWS Elemental MediaStore container</p> </li> <li> <p>Any other HTTP server, running on an Amazon EC2 instance or any other kind of host</p> </li> </ul> </li> </ul> <p>For the current maximum number of origins that you can specify per distribution, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html#limits-web-distributions">General Quotas on Web Distributions</a> in the <i>Amazon CloudFront Developer Guide</i> (quotas were formerly referred to as limits).</p>',
  },
)

export const OriginListSchema = t.Array(t.Intersect([OriginSchema, t.Unknown()]), { minItems: 1 })

export const OriginsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Intersect([OriginListSchema, t.Unknown()]),
  },
  { description: 'Contains information about the origins for this distribution.' },
)

export const StatusCodeListSchema = t.Array(t.Intersect([IntegerSchema, t.Unknown()]), {
  minItems: 1,
  description: 'List of status codes for origin failover.',
})

export const StatusCodesSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Intersect([StatusCodeListSchema, t.Unknown()]),
  },
  {
    description:
      'A complex data type for the status codes that you specify that, when returned by a primary origin, trigger CloudFront to failover to a second origin.',
  },
)

export const OriginGroupFailoverCriteriaSchema = t.Object(
  { StatusCodes: t.Intersect([StatusCodesSchema, t.Unknown()]) },
  {
    description:
      'A complex data type that includes information about the failover criteria for an origin group, including the status codes for which CloudFront will failover from the primary origin to the second origin.',
  },
)

export const OriginGroupMemberSchema = t.Object(
  { OriginId: t.Intersect([StringSchema, t.Unknown()]) },
  { description: 'An origin in an origin group.' },
)

export const OriginGroupMemberListSchema = t.Array(
  t.Intersect([OriginGroupMemberSchema, t.Unknown()]),
  { minItems: 2, maxItems: 2, description: 'List of origins in an origin group.' },
)

export const OriginGroupMembersSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Intersect([OriginGroupMemberListSchema, t.Unknown()]),
  },
  { description: 'A complex data type for the origins included in an origin group.' },
)

export const OriginGroupSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    FailoverCriteria: t.Intersect([OriginGroupFailoverCriteriaSchema, t.Unknown()]),
    Members: t.Intersect([OriginGroupMembersSchema, t.Unknown()]),
  },
  {
    description:
      "An origin group includes two origins (a primary origin and a second origin to failover to) and a failover criteria that you specify. You create an origin group to support origin failover in CloudFront. When you create or update a distribution, you can specifiy the origin group instead of a single origin, and CloudFront will failover from the primary origin to the second origin under the failover conditions that you've chosen.",
  },
)

export const OriginGroupListSchema = t.Array(t.Intersect([OriginGroupSchema, t.Unknown()]), {
  description: 'List of origin groups for a distribution.',
})

export const OriginGroupsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([OriginGroupListSchema, t.Unknown()])),
  },
  { description: 'A complex data type for the origin groups specified for a distribution.' },
)

export const AwsAccountNumberListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const TrustedSignersSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([AwsAccountNumberListSchema, t.Unknown()])),
  },
  {
    description:
      'A list of Amazon Web Services accounts whose public keys CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  },
)

export const TrustedKeyGroupIdListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const TrustedKeyGroupsSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([TrustedKeyGroupIdListSchema, t.Unknown()])),
  },
  {
    description:
      'A list of key groups whose public keys CloudFront can use to verify the signatures of signed URLs and signed cookies.',
  },
)

export const ViewerProtocolPolicySchema = t.UnionEnum(
  ['allow-all', 'https-only', 'redirect-to-https'],
  { default: undefined },
)

export const MethodSchema = t.UnionEnum(
  ['GET', 'HEAD', 'POST', 'PUT', 'PATCH', 'OPTIONS', 'DELETE'],
  { default: undefined },
)

export const MethodsListSchema = t.Array(t.Intersect([MethodSchema, t.Unknown()]))

export const CachedMethodsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Intersect([MethodsListSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A complex type that controls whether CloudFront caches the response to requests using the specified HTTP methods. There are two choices:</p> <ul> <li> <p>CloudFront caches responses to <code>GET</code> and <code>HEAD</code> requests.</p> </li> <li> <p>CloudFront caches responses to <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests.</p> </li> </ul> <p>If you pick the second choice for your Amazon S3 Origin, you may need to forward Access-Control-Request-Method, Access-Control-Request-Headers, and Origin headers for the responses to be cached correctly.</p>',
  },
)

export const AllowedMethodsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Intersect([MethodsListSchema, t.Unknown()]),
    CachedMethods: t.Optional(CachedMethodsSchema),
  },
  {
    description:
      "<p>A complex type that controls which HTTP methods CloudFront processes and forwards to your Amazon S3 bucket or your custom origin. There are three choices:</p> <ul> <li> <p>CloudFront forwards only <code>GET</code> and <code>HEAD</code> requests.</p> </li> <li> <p>CloudFront forwards only <code>GET</code>, <code>HEAD</code>, and <code>OPTIONS</code> requests.</p> </li> <li> <p>CloudFront forwards <code>GET, HEAD, OPTIONS, PUT, PATCH, POST</code>, and <code>DELETE</code> requests.</p> </li> </ul> <p>If you pick the third choice, you may need to restrict access to your Amazon S3 bucket or to your custom origin so users can't perform operations that you don't want them to. For example, you might not want users to have permissions to delete objects from your origin.</p>",
  },
)

export const LambdaFunctionARNSchema = t.String()

export const EventTypeSchema = t.UnionEnum(
  ['viewer-request', 'viewer-response', 'origin-request', 'origin-response'],
  { default: undefined },
)

export const LambdaFunctionAssociationSchema = t.Object(
  {
    LambdaFunctionARN: t.Intersect([LambdaFunctionARNSchema, t.Unknown()]),
    EventType: t.Intersect([EventTypeSchema, t.Unknown()]),
    IncludeBody: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains a Lambda@Edge function association.' },
)

export const LambdaFunctionAssociationListSchema = t.Array(
  t.Intersect([LambdaFunctionAssociationSchema, t.Unknown()]),
)

export const LambdaFunctionAssociationsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([LambdaFunctionAssociationListSchema, t.Unknown()])),
  },
  {
    description:
      "<p>A complex type that specifies a list of Lambda@Edge functions associations for a cache behavior.</p> <p>If you want to invoke one or more Lambda@Edge functions triggered by requests that match the <code>PathPattern</code> of the cache behavior, specify the applicable values for <code>Quantity</code> and <code>Items</code>. Note that there can be up to 4 <code>LambdaFunctionAssociation</code> items in this list (one for each possible value of <code>EventType</code>) and each <code>EventType</code> can be associated with only one function.</p> <p>If you don't want to invoke any Lambda@Edge functions for the requests that match <code>PathPattern</code>, specify <code>0</code> for <code>Quantity</code> and omit <code>Items</code>.</p>",
  },
)

export const FunctionARNSchema = t.String({
  pattern: 'arn:aws:cloudfront::[0-9]{12}:function\\/[a-zA-Z0-9-_]{1,64}$',
  maxLength: 108,
})

export const FunctionAssociationSchema = t.Object(
  {
    FunctionARN: t.Intersect([FunctionARNSchema, t.Unknown()]),
    EventType: t.Intersect([EventTypeSchema, t.Unknown()]),
  },
  {
    description:
      'A CloudFront function that is associated with a cache behavior in a CloudFront distribution.',
  },
)

export const FunctionAssociationListSchema = t.Array(
  t.Intersect([FunctionAssociationSchema, t.Unknown()]),
)

export const FunctionAssociationsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([FunctionAssociationListSchema, t.Unknown()])),
  },
  {
    description:
      'A list of CloudFront functions that are associated with a cache behavior in a CloudFront distribution. CloudFront functions must be published to the <code>LIVE</code> stage to associate them with a cache behavior.',
  },
)

export const ItemSelectionSchema = t.UnionEnum(['none', 'whitelist', 'all'], { default: undefined })

export const CookieNameListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const CookieNamesSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([CookieNameListSchema, t.Unknown()])),
  },
  { description: 'Contains a list of cookie names.' },
)

export const CookiePreferenceSchema = t.Object(
  {
    Forward: t.Intersect([ItemSelectionSchema, t.Unknown()]),
    WhitelistedNames: t.Optional(t.Intersect([CookieNamesSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include cookies in the cache key, use <code>CookiesConfig</code> in a cache policy. See <code>CachePolicy</code>.</p> <p>If you want to send cookies to the origin but not include them in the cache key, use <code>CookiesConfig</code> in an origin request policy. See <code>OriginRequestPolicy</code>.</p> <p>A complex type that specifies whether you want CloudFront to forward cookies to the origin and, if so, which ones. For more information about forwarding cookies to the origin, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Cookies.html">Caching Content Based on Cookies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export const HeaderListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const HeadersSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([HeaderListSchema, t.Unknown()])),
  },
  { description: 'Contains a list of HTTP header names.' },
)

export const QueryStringCacheKeysListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const QueryStringCacheKeysSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([QueryStringCacheKeysListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include query strings in the cache key, use <code>QueryStringsConfig</code> in a cache policy. See <code>CachePolicy</code>.</p> <p>If you want to send query strings to the origin but not include them in the cache key, use <code>QueryStringsConfig</code> in an origin request policy. See <code>OriginRequestPolicy</code>.</p> <p>A complex type that contains information about the query string parameters that you want CloudFront to use for caching for a cache behavior.</p>',
  },
)

export const ForwardedValuesSchema = t.Object(
  {
    QueryString: t.Intersect([BooleanSchema, t.Unknown()]),
    Cookies: t.Intersect([CookiePreferenceSchema, t.Unknown()]),
    Headers: t.Optional(t.Intersect([HeadersSchema, t.Unknown()])),
    QueryStringCacheKeys: t.Optional(t.Intersect([QueryStringCacheKeysSchema, t.Unknown()])),
  },
  {
    description:
      '<p>This field is deprecated. We recommend that you use a cache policy or an origin request policy instead of this field.</p> <p>If you want to include values in the cache key, use a cache policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-the-cache-key.html#cache-key-create-cache-policy">Creating cache policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you want to send values to the origin but not include them in the cache key, use an origin request policy. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/controlling-origin-requests.html#origin-request-create-origin-request-policy">Creating origin request policies</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>A complex type that specifies how CloudFront handles query strings, cookies, and HTTP headers.</p>',
  },
)

export const LongSchema = t.Integer({ maximum: 9007199254740991 })

export const DefaultCacheBehaviorSchema = t.Object(
  {
    TargetOriginId: t.Intersect([StringSchema, t.Unknown()]),
    TrustedSigners: t.Optional(t.Intersect([TrustedSignersSchema, t.Unknown()])),
    TrustedKeyGroups: t.Optional(t.Intersect([TrustedKeyGroupsSchema, t.Unknown()])),
    ViewerProtocolPolicy: t.Intersect([ViewerProtocolPolicySchema, t.Unknown()]),
    AllowedMethods: t.Optional(AllowedMethodsSchema),
    SmoothStreaming: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Compress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LambdaFunctionAssociations: t.Optional(
      t.Intersect([LambdaFunctionAssociationsSchema, t.Unknown()]),
    ),
    FunctionAssociations: t.Optional(t.Intersect([FunctionAssociationsSchema, t.Unknown()])),
    FieldLevelEncryptionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RealtimeLogConfigArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CachePolicyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OriginRequestPolicyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResponseHeadersPolicyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ForwardedValues: t.Optional(t.Intersect([ForwardedValuesSchema, t.Unknown()])),
    MinTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    DefaultTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    MaxTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      "A complex type that describes the default cache behavior if you don't specify a <code>CacheBehavior</code> element or if request URLs don't match any of the values of <code>PathPattern</code> in <code>CacheBehavior</code> elements. You must create exactly one default cache behavior.",
  },
)

export const CacheBehaviorSchema = t.Object(
  {
    PathPattern: t.Intersect([StringSchema, t.Unknown()]),
    TargetOriginId: t.Intersect([StringSchema, t.Unknown()]),
    TrustedSigners: t.Optional(t.Intersect([TrustedSignersSchema, t.Unknown()])),
    TrustedKeyGroups: t.Optional(t.Intersect([TrustedKeyGroupsSchema, t.Unknown()])),
    ViewerProtocolPolicy: t.Intersect([ViewerProtocolPolicySchema, t.Unknown()]),
    AllowedMethods: t.Optional(AllowedMethodsSchema),
    SmoothStreaming: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Compress: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    LambdaFunctionAssociations: t.Optional(
      t.Intersect([LambdaFunctionAssociationsSchema, t.Unknown()]),
    ),
    FunctionAssociations: t.Optional(t.Intersect([FunctionAssociationsSchema, t.Unknown()])),
    FieldLevelEncryptionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RealtimeLogConfigArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CachePolicyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    OriginRequestPolicyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResponseHeadersPolicyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ForwardedValues: t.Optional(t.Intersect([ForwardedValuesSchema, t.Unknown()])),
    MinTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    DefaultTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    MaxTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A complex type that describes how CloudFront processes requests.</p> <p>You must create at least as many cache behaviors (including the default cache behavior) as you have origins if you want CloudFront to serve objects from all of the origins. Each cache behavior specifies the one origin from which you want CloudFront to get objects. If you have two origins and only the default cache behavior, the default cache behavior will cause CloudFront to get objects from one of the origins, but the other origin is never used.</p> <p>For the current quota (formerly known as limit) on the number of cache behaviors that you can add to a distribution, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html">Quotas</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>If you don\'t want to specify any cache behaviors, include only an empty <code>CacheBehaviors</code> element. Don\'t include an empty <code>CacheBehavior</code> element because this is invalid.</p> <p>To delete all cache behaviors in an existing distribution, update the distribution configuration and include only an empty <code>CacheBehaviors</code> element.</p> <p>To add, change, or remove one or more cache behaviors, update the distribution configuration and specify all of the cache behaviors that you want to include in the updated distribution.</p> <p>For more information about cache behaviors, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValuesCacheBehavior">Cache Behavior Settings</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export const CacheBehaviorListSchema = t.Array(t.Intersect([CacheBehaviorSchema, t.Unknown()]))

export const CacheBehaviorsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([CacheBehaviorListSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains zero or more <code>CacheBehavior</code> elements.' },
)

export const CustomErrorResponseSchema = t.Object(
  {
    ErrorCode: t.Intersect([IntegerSchema, t.Unknown()]),
    ResponsePagePath: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ResponseCode: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ErrorCachingMinTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A complex type that controls:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export const CustomErrorResponseListSchema = t.Array(
  t.Intersect([CustomErrorResponseSchema, t.Unknown()]),
)

export const CustomErrorResponsesSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([CustomErrorResponseListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A complex type that controls:</p> <ul> <li> <p>Whether CloudFront replaces HTTP status codes in the 4xx and 5xx range with custom error messages before returning the response to the viewer.</p> </li> <li> <p>How long CloudFront caches HTTP status codes in the 4xx and 5xx range.</p> </li> </ul> <p>For more information about custom error pages, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/custom-error-pages.html">Customizing Error Responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export const CommentTypeSchema = t.String()

export const LoggingConfigSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    IncludeCookies: t.Intersect([BooleanSchema, t.Unknown()]),
    Bucket: t.Intersect([StringSchema, t.Unknown()]),
    Prefix: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that controls whether access logs are written for the distribution.',
  },
)

export const PriceClassSchema = t.UnionEnum(
  ['PriceClass_100', 'PriceClass_200', 'PriceClass_All'],
  { default: undefined },
)

export const SSLSupportMethodSchema = t.UnionEnum(['sni-only', 'vip', 'static-ip'], {
  default: undefined,
})

export const MinimumProtocolVersionSchema = t.UnionEnum(
  ['SSLv3', 'TLSv1', 'TLSv1_2016', 'TLSv1.1_2016', 'TLSv1.2_2018', 'TLSv1.2_2019', 'TLSv1.2_2021'],
  { default: undefined },
)

export const CertificateSourceSchema = t.UnionEnum(['cloudfront', 'iam', 'acm'], {
  default: undefined,
})

export const ViewerCertificateSchema = t.Object(
  {
    CloudFrontDefaultCertificate: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    IAMCertificateId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ACMCertificateArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SSLSupportMethod: t.Optional(t.Intersect([SSLSupportMethodSchema, t.Unknown()])),
    MinimumProtocolVersion: t.Optional(t.Intersect([MinimumProtocolVersionSchema, t.Unknown()])),
    Certificate: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    CertificateSource: t.Optional(t.Intersect([CertificateSourceSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A complex type that determines the distribution\'s SSL/TLS configuration for communicating with viewers.</p> <p>If the distribution doesn\'t use <code>Aliases</code> (also known as alternate domain names or CNAMEs)—that is, if the distribution uses the CloudFront domain name such as <code>d111111abcdef8.cloudfront.net</code>—set <code>CloudFrontDefaultCertificate</code> to <code>true</code> and leave all other fields empty.</p> <p>If the distribution uses <code>Aliases</code> (alternate domain names or CNAMEs), use the fields in this type to specify the following settings:</p> <ul> <li> <p>Which viewers the distribution accepts HTTPS connections from: only viewers that support <a href="https://en.wikipedia.org/wiki/Server_Name_Indication">server name indication (SNI)</a> (recommended), or all viewers including those that don\'t support SNI.</p> <ul> <li> <p>To accept HTTPS connections from only viewers that support SNI, set <code>SSLSupportMethod</code> to <code>sni-only</code>. This is recommended. Most browsers and clients support SNI. </p> </li> <li> <p>To accept HTTPS connections from all viewers, including those that don\'t support SNI, set <code>SSLSupportMethod</code> to <code>vip</code>. This is not recommended, and results in additional monthly charges from CloudFront.</p> </li> </ul> </li> <li> <p>The minimum SSL/TLS protocol version that the distribution can use to communicate with viewers. To specify a minimum version, choose a value for <code>MinimumProtocolVersion</code>. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/distribution-web-values-specify.html#DownloadDistValues-security-policy">Security Policy</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> </li> <li> <p>The location of the SSL/TLS certificate, <a href="https://docs.aws.amazon.com/acm/latest/userguide/acm-overview.html">Certificate Manager (ACM)</a> (recommended) or <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_server-certs.html">Identity and Access Management (IAM)</a>. You specify the location by setting a value in one of the following fields (not both):</p> <ul> <li> <p> <code>ACMCertificateArn</code> </p> </li> <li> <p> <code>IAMCertificateId</code> </p> </li> </ul> </li> </ul> <p>All distributions support HTTPS connections from viewers. To require viewers to use HTTPS only, or to redirect them from HTTP to HTTPS, use <code>ViewerProtocolPolicy</code> in the <code>CacheBehavior</code> or <code>DefaultCacheBehavior</code>. To specify how CloudFront should use SSL/TLS to communicate with your custom origin, use <code>CustomOriginConfig</code>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https.html">Using HTTPS with CloudFront</a> and <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-https-alternate-domain-names.html"> Using Alternate Domain Names and HTTPS</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export const GeoRestrictionTypeSchema = t.UnionEnum(['blacklist', 'whitelist', 'none'], {
  default: undefined,
})

export const LocationListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const GeoRestrictionSchema = t.Object(
  {
    RestrictionType: t.Intersect([GeoRestrictionTypeSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([LocationListSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that controls the countries in which your content is distributed. CloudFront determines the location of your users using <code>MaxMind</code> GeoIP databases. ',
  },
)

export const RestrictionsSchema = t.Object(
  { GeoRestriction: t.Intersect([GeoRestrictionSchema, t.Unknown()]) },
  {
    description:
      'A complex type that identifies ways in which you want to restrict distribution of your content.',
  },
)

export const HttpVersionSchema = t.UnionEnum(['http1.1', 'http2', 'http3', 'http2and3'], {
  default: undefined,
})

export const DistributionConfigSchema = t.Object(
  {
    CallerReference: t.Intersect([StringSchema, t.Unknown()]),
    Aliases: t.Optional(t.Intersect([AliasesSchema, t.Unknown()])),
    DefaultRootObject: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Origins: t.Intersect([OriginsSchema, t.Unknown()]),
    OriginGroups: t.Optional(t.Intersect([OriginGroupsSchema, t.Unknown()])),
    DefaultCacheBehavior: t.Intersect([DefaultCacheBehaviorSchema, t.Unknown()]),
    CacheBehaviors: t.Optional(t.Intersect([CacheBehaviorsSchema, t.Unknown()])),
    CustomErrorResponses: t.Optional(t.Intersect([CustomErrorResponsesSchema, t.Unknown()])),
    Comment: t.Intersect([CommentTypeSchema, t.Unknown()]),
    Logging: t.Optional(t.Intersect([LoggingConfigSchema, t.Unknown()])),
    PriceClass: t.Optional(t.Intersect([PriceClassSchema, t.Unknown()])),
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    ViewerCertificate: t.Optional(t.Intersect([ViewerCertificateSchema, t.Unknown()])),
    Restrictions: t.Optional(t.Intersect([RestrictionsSchema, t.Unknown()])),
    WebACLId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    HttpVersion: t.Optional(t.Intersect([HttpVersionSchema, t.Unknown()])),
    IsIPV6Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ContinuousDeploymentPolicyId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Staging: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { description: 'A distribution configuration.' },
)

export const ICPRecordalStatusSchema = t.UnionEnum(['APPROVED', 'SUSPENDED', 'PENDING'], {
  default: undefined,
})

export const AliasICPRecordalSchema = t.Object(
  {
    CNAME: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ICPRecordalStatus: t.Optional(t.Intersect([ICPRecordalStatusSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Amazon Web Services services in China customers must file for an Internet Content Provider (ICP) recordal if they want to serve content publicly on an alternate domain name, also known as a CNAME, that they\'ve added to CloudFront. AliasICPRecordal provides the ICP recordal status for CNAMEs associated with distributions. The status is returned in the CloudFront response; you can\'t configure it yourself.</p> <p>For more information about ICP recordals, see <a href="https://docs.amazonaws.cn/en_us/aws/latest/userguide/accounts-and-credentials.html"> Signup, Accounts, and Credentials</a> in <i>Getting Started with Amazon Web Services services in China</i>.</p>',
  },
)

export const AliasICPRecordalsSchema = t.Array(t.Intersect([AliasICPRecordalSchema, t.Unknown()]))

export const DistributionSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    ARN: t.Intersect([StringSchema, t.Unknown()]),
    Status: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    InProgressInvalidationBatches: t.Intersect([IntegerSchema, t.Unknown()]),
    DomainName: t.Intersect([StringSchema, t.Unknown()]),
    ActiveTrustedSigners: t.Optional(t.Intersect([ActiveTrustedSignersSchema, t.Unknown()])),
    ActiveTrustedKeyGroups: t.Optional(t.Intersect([ActiveTrustedKeyGroupsSchema, t.Unknown()])),
    DistributionConfig: t.Intersect([DistributionConfigSchema, t.Unknown()]),
    AliasICPRecordals: t.Optional(t.Intersect([AliasICPRecordalsSchema, t.Unknown()])),
  },
  {
    description:
      'A distribution tells CloudFront where you want content to be delivered from, and the details about how to track and manage content delivery.',
  },
)

export const CopyDistributionResultSchema = t.Object({
  Distribution: t.Optional(DistributionSchema),
})

export const CNAMEAlreadyExistsSchema = t.Unknown()

export const DistributionAlreadyExistsSchema = t.Unknown()

export const InvalidOriginSchema = t.Unknown()

export const InvalidOriginAccessIdentitySchema = t.Unknown()

export const InvalidOriginAccessControlSchema = t.Unknown()

export const InvalidIfMatchVersionSchema = t.Unknown()

export const PreconditionFailedSchema = t.Unknown()

export const TooManyTrustedSignersSchema = t.Unknown()

export const TrustedSignerDoesNotExistSchema = t.Unknown()

export const InvalidViewerCertificateSchema = t.Unknown()

export const InvalidMinimumProtocolVersionSchema = t.Unknown()

export const MissingBodySchema = t.Unknown()

export const TooManyDistributionsSchema = t.Unknown()

export const InvalidDefaultRootObjectSchema = t.Unknown()

export const InvalidRelativePathSchema = t.Unknown()

export const InvalidErrorCodeSchema = t.Unknown()

export const InvalidResponseCodeSchema = t.Unknown()

export const InvalidRequiredProtocolSchema = t.Unknown()

export const NoSuchOriginSchema = t.Unknown()

export const TooManyOriginsSchema = t.Unknown()

export const TooManyOriginGroupsPerDistributionSchema = t.Unknown()

export const TooManyCacheBehaviorsSchema = t.Unknown()

export const TooManyCookieNamesInWhiteListSchema = t.Unknown()

export const InvalidForwardCookiesSchema = t.Unknown()

export const TooManyHeadersInForwardedValuesSchema = t.Unknown()

export const InvalidHeadersForS3OriginSchema = t.Unknown()

export const InconsistentQuantitiesSchema = t.Unknown()

export const TooManyCertificatesSchema = t.Unknown()

export const InvalidLocationCodeSchema = t.Unknown()

export const InvalidGeoRestrictionParameterSchema = t.Unknown()

export const InvalidProtocolSettingsSchema = t.Unknown()

export const InvalidTTLOrderSchema = t.Unknown()

export const InvalidWebACLIdSchema = t.Unknown()

export const TooManyOriginCustomHeadersSchema = t.Unknown()

export const TooManyQueryStringParametersSchema = t.Unknown()

export const InvalidQueryStringParametersSchema = t.Unknown()

export const TooManyDistributionsWithLambdaAssociationsSchema = t.Unknown()

export const TooManyDistributionsWithSingleFunctionARNSchema = t.Unknown()

export const TooManyLambdaFunctionAssociationsSchema = t.Unknown()

export const InvalidLambdaFunctionAssociationSchema = t.Unknown()

export const TooManyDistributionsWithFunctionAssociationsSchema = t.Unknown()

export const TooManyFunctionAssociationsSchema = t.Unknown()

export const InvalidFunctionAssociationSchema = t.Unknown()

export const InvalidOriginReadTimeoutSchema = t.Unknown()

export const InvalidOriginKeepaliveTimeoutSchema = t.Unknown()

export const NoSuchFieldLevelEncryptionConfigSchema = t.Unknown()

export const IllegalFieldLevelEncryptionConfigAssociationWithCacheBehaviorSchema = t.Unknown()

export const TooManyDistributionsAssociatedToFieldLevelEncryptionConfigSchema = t.Unknown()

export const NoSuchCachePolicySchema = t.Unknown()

export const TooManyDistributionsAssociatedToCachePolicySchema = t.Unknown()

export const TooManyDistributionsAssociatedToOriginAccessControlSchema = t.Unknown()

export const NoSuchResponseHeadersPolicySchema = t.Unknown()

export const TooManyDistributionsAssociatedToResponseHeadersPolicySchema = t.Unknown()

export const NoSuchOriginRequestPolicySchema = t.Unknown()

export const TooManyDistributionsAssociatedToOriginRequestPolicySchema = t.Unknown()

export const TooManyDistributionsAssociatedToKeyGroupSchema = t.Unknown()

export const TooManyKeyGroupsAssociatedToDistributionSchema = t.Unknown()

export const TrustedKeyGroupDoesNotExistSchema = t.Unknown()

export const NoSuchRealtimeLogConfigSchema = t.Unknown()

export const RealtimeLogConfigOwnerMismatchSchema = t.Unknown()

export const CachePolicyHeaderBehaviorSchema = t.UnionEnum(['none', 'whitelist'], {
  default: undefined,
})

export const CachePolicyHeadersConfigSchema = t.Object(
  {
    HeaderBehavior: t.Intersect([CachePolicyHeaderBehaviorSchema, t.Unknown()]),
    Headers: t.Optional(HeadersSchema),
  },
  {
    description:
      'An object that determines whether any HTTP headers (and if so, which headers) are included in the cache key and in requests that CloudFront sends to the origin.',
  },
)

export const CachePolicyCookieBehaviorSchema = t.UnionEnum(
  ['none', 'whitelist', 'allExcept', 'all'],
  { default: undefined },
)

export const CachePolicyCookiesConfigSchema = t.Object(
  {
    CookieBehavior: t.Intersect([CachePolicyCookieBehaviorSchema, t.Unknown()]),
    Cookies: t.Optional(CookieNamesSchema),
  },
  {
    description:
      'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in the cache key and in requests that CloudFront sends to the origin.',
  },
)

export const CachePolicyQueryStringBehaviorSchema = t.UnionEnum(
  ['none', 'whitelist', 'allExcept', 'all'],
  { default: undefined },
)

export const QueryStringNamesListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const QueryStringNamesSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([QueryStringNamesListSchema, t.Unknown()])),
  },
  { description: 'Contains a list of query string names.' },
)

export const CachePolicyQueryStringsConfigSchema = t.Object(
  {
    QueryStringBehavior: t.Intersect([CachePolicyQueryStringBehaviorSchema, t.Unknown()]),
    QueryStrings: t.Optional(t.Intersect([QueryStringNamesSchema, t.Unknown()])),
  },
  {
    description:
      'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in the cache key and in requests that CloudFront sends to the origin.',
  },
)

export const ParametersInCacheKeyAndForwardedToOriginSchema = t.Object(
  {
    EnableAcceptEncodingGzip: t.Intersect([BooleanSchema, t.Unknown()]),
    EnableAcceptEncodingBrotli: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    HeadersConfig: t.Intersect([CachePolicyHeadersConfigSchema, t.Unknown()]),
    CookiesConfig: t.Intersect([CachePolicyCookiesConfigSchema, t.Unknown()]),
    QueryStringsConfig: t.Intersect([CachePolicyQueryStringsConfigSchema, t.Unknown()]),
  },
  {
    description:
      "<p>This object determines the values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find an object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
  },
)

export const CachePolicyConfigSchema = t.Object(
  {
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    DefaultTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    MaxTTL: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
    MinTTL: t.Intersect([LongSchema, t.Unknown()]),
    ParametersInCacheKeyAndForwardedToOrigin: t.Optional(
      t.Intersect([ParametersInCacheKeyAndForwardedToOriginSchema, t.Unknown()]),
    ),
  },
  {
    description:
      "<p>A cache policy configuration.</p> <p>This configuration determines the following:</p> <ul> <li> <p>The values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> </li> <li> <p>The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.</p> </li> </ul> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find a valid object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
  },
)

export const CachePolicySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    CachePolicyConfig: t.Intersect([CachePolicyConfigSchema, t.Unknown()]),
  },
  {
    description:
      "<p>A cache policy.</p> <p>When it's attached to a cache behavior, the cache policy determines the following:</p> <ul> <li> <p>The values that CloudFront includes in the cache key. These values can include HTTP headers, cookies, and URL query strings. CloudFront uses the cache key to find an object in its cache that it can return to the viewer.</p> </li> <li> <p>The default, minimum, and maximum time to live (TTL) values that you want objects to stay in the CloudFront cache.</p> </li> </ul> <p>The headers, cookies, and query strings that are included in the cache key are also included in requests that CloudFront sends to the origin. CloudFront sends a request when it can't find a valid object in its cache that matches the request's cache key. If you want to send values to the origin but <i>not</i> include them in the cache key, use <code>OriginRequestPolicy</code>.</p>",
  },
)

export const CreateCachePolicyResultSchema = t.Object({
  CachePolicy: t.Optional(t.Intersect([CachePolicySchema, t.Unknown()])),
})

export const CachePolicyAlreadyExistsSchema = t.Unknown()

export const TooManyCachePoliciesSchema = t.Unknown()

export const TooManyHeadersInCachePolicySchema = t.Unknown()

export const TooManyCookiesInCachePolicySchema = t.Unknown()

export const TooManyQueryStringsInCachePolicySchema = t.Unknown()

export const CloudFrontOriginAccessIdentityConfigSchema = t.Object(
  {
    CallerReference: t.Intersect([StringSchema, t.Unknown()]),
    Comment: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Origin access identity configuration. Send a <code>GET</code> request to the <code>/<i>CloudFront API version</i>/CloudFront/identity ID/config</code> resource.',
  },
)

export const CloudFrontOriginAccessIdentitySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    S3CanonicalUserId: t.Intersect([StringSchema, t.Unknown()]),
    CloudFrontOriginAccessIdentityConfig: t.Optional(
      t.Intersect([CloudFrontOriginAccessIdentityConfigSchema, t.Unknown()]),
    ),
  },
  { description: 'CloudFront origin access identity.' },
)

export const CreateCloudFrontOriginAccessIdentityResultSchema = t.Object(
  {
    CloudFrontOriginAccessIdentity: t.Optional(
      t.Intersect([CloudFrontOriginAccessIdentitySchema, t.Unknown()]),
    ),
  },
  { description: 'The returned result of the corresponding request.' },
)

export const CloudFrontOriginAccessIdentityAlreadyExistsSchema = t.Unknown()

export const TooManyCloudFrontOriginAccessIdentitiesSchema = t.Unknown()

export const StagingDistributionDnsNameListSchema = t.Array(
  t.Intersect([StringSchema, t.Unknown()]),
)

export const StagingDistributionDnsNamesSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([StagingDistributionDnsNameListSchema, t.Unknown()])),
  },
  { description: 'The CloudFront domain name of the staging distribution.' },
)

export const FloatSchema = t.Number({ format: 'float' })

export const SessionStickinessConfigSchema = t.Object(
  {
    IdleTTL: t.Intersect([IntegerSchema, t.Unknown()]),
    MaximumTTL: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    description:
      "Session stickiness provides the ability to define multiple requests from a single viewer as a single session. This prevents the potentially inconsistent experience of sending some of a given user's requests to your staging distribution, while others are sent to your primary distribution. Define the session duration using TTL values.",
  },
)

export const ContinuousDeploymentSingleWeightConfigSchema = t.Object(
  {
    Weight: t.Intersect([FloatSchema, t.Unknown()]),
    SessionStickinessConfig: t.Optional(SessionStickinessConfigSchema),
  },
  { description: 'Contains the percentage of traffic to send to a staging distribution.' },
)

export const ContinuousDeploymentSingleHeaderConfigSchema = t.Object(
  {
    Header: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'This configuration determines which HTTP requests are sent to the staging distribution. If the HTTP request contains a header and value that matches what you specify here, the request is sent to the staging distribution. Otherwise the request is sent to the primary distribution.',
  },
)

export const ContinuousDeploymentPolicyTypeSchema = t.UnionEnum(['SingleWeight', 'SingleHeader'], {
  default: undefined,
})

export const TrafficConfigSchema = t.Object(
  {
    SingleWeightConfig: t.Optional(
      t.Intersect([ContinuousDeploymentSingleWeightConfigSchema, t.Unknown()]),
    ),
    SingleHeaderConfig: t.Optional(
      t.Intersect([ContinuousDeploymentSingleHeaderConfigSchema, t.Unknown()]),
    ),
    Type: t.Intersect([ContinuousDeploymentPolicyTypeSchema, t.Unknown()]),
  },
  { description: 'The traffic configuration of your continuous deployment.' },
)

export const ContinuousDeploymentPolicyConfigSchema = t.Object(
  {
    StagingDistributionDnsNames: t.Intersect([StagingDistributionDnsNamesSchema, t.Unknown()]),
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    TrafficConfig: t.Optional(t.Intersect([TrafficConfigSchema, t.Unknown()])),
  },
  { description: 'Contains the configuration for a continuous deployment policy.' },
)

export const ContinuousDeploymentPolicySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    ContinuousDeploymentPolicyConfig: ContinuousDeploymentPolicyConfigSchema,
  },
  { description: 'A continuous deployment policy.' },
)

export const CreateContinuousDeploymentPolicyResultSchema = t.Object({
  ContinuousDeploymentPolicy: t.Optional(
    t.Intersect([ContinuousDeploymentPolicySchema, t.Unknown()]),
  ),
})

export const ContinuousDeploymentPolicyAlreadyExistsSchema = t.Unknown()

export const TooManyContinuousDeploymentPoliciesSchema = t.Unknown()

export const StagingDistributionInUseSchema = t.Unknown()

export const CreateDistributionResultSchema = t.Object(
  { Distribution: t.Optional(t.Intersect([DistributionSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const IllegalOriginAccessConfigurationSchema = t.Unknown()

export const ContinuousDeploymentPolicyInUseSchema = t.Unknown()

export const NoSuchContinuousDeploymentPolicySchema = t.Unknown()

export const InvalidDomainNameForOriginAccessControlSchema = t.Unknown()

export const CreateDistributionWithTagsResultSchema = t.Object(
  { Distribution: t.Optional(t.Intersect([DistributionSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const TagKeySchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 1,
  maxLength: 128,
  description:
    '<p>A string that contains <code>Tag</code> key.</p> <p>The string length should be between 1 and 128 characters. Valid characters include <code>a-z</code>, <code>A-Z</code>, <code>0-9</code>, space, and the special characters <code>_ - . : / = + @</code>.</p>',
})

export const TagValueSchema = t.String({
  pattern: '^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$',
  minLength: 0,
  maxLength: 256,
})

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Optional(t.Intersect([TagValueSchema, t.Unknown()])),
  },
  { description: 'A complex type that contains <code>Tag</code> key and <code>Tag</code> value.' },
)

export const TagListSchema = t.Array(t.Intersect([TagSchema, t.Unknown()]))

export const TagsSchema = t.Object(
  { Items: t.Optional(t.Intersect([TagListSchema, t.Unknown()])) },
  { description: 'A complex type that contains zero or more <code>Tag</code> elements.' },
)

export const InvalidTaggingSchema = t.Unknown()

export const QueryArgProfileSchema = t.Object(
  {
    QueryArg: t.Intersect([StringSchema, t.Unknown()]),
    ProfileId: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Query argument-profile mapping for field-level encryption.' },
)

export const QueryArgProfileListSchema = t.Array(t.Intersect([QueryArgProfileSchema, t.Unknown()]))

export const QueryArgProfilesSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([QueryArgProfileListSchema, t.Unknown()])),
  },
  { description: 'Query argument-profile mapping for field-level encryption.' },
)

export const QueryArgProfileConfigSchema = t.Object(
  {
    ForwardWhenQueryArgProfileIsUnknown: t.Intersect([BooleanSchema, t.Unknown()]),
    QueryArgProfiles: t.Optional(t.Intersect([QueryArgProfilesSchema, t.Unknown()])),
  },
  { description: 'Configuration for query argument-profile mapping for field-level encryption.' },
)

export const FormatSchema = t.Literal('URLEncoded')

export const ContentTypeProfileSchema = t.Object(
  {
    Format: t.Intersect([FormatSchema, t.Unknown()]),
    ProfileId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ContentType: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'A field-level encryption content type profile.' },
)

export const ContentTypeProfileListSchema = t.Array(
  t.Intersect([ContentTypeProfileSchema, t.Unknown()]),
)

export const ContentTypeProfilesSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([ContentTypeProfileListSchema, t.Unknown()])),
  },
  { description: 'Field-level encryption content type-profile.' },
)

export const ContentTypeProfileConfigSchema = t.Object(
  {
    ForwardWhenContentTypeIsUnknown: t.Intersect([BooleanSchema, t.Unknown()]),
    ContentTypeProfiles: t.Optional(t.Intersect([ContentTypeProfilesSchema, t.Unknown()])),
  },
  { description: 'The configuration for a field-level encryption content type-profile mapping.' },
)

export const FieldLevelEncryptionConfigSchema = t.Object(
  {
    CallerReference: t.Intersect([StringSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    QueryArgProfileConfig: t.Optional(t.Intersect([QueryArgProfileConfigSchema, t.Unknown()])),
    ContentTypeProfileConfig: t.Optional(
      t.Intersect([ContentTypeProfileConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A complex data type that includes the profile configurations specified for field-level encryption.',
  },
)

export const FieldLevelEncryptionSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    FieldLevelEncryptionConfig: t.Intersect([FieldLevelEncryptionConfigSchema, t.Unknown()]),
  },
  {
    description:
      'A complex data type that includes the profile configurations and other options specified for field-level encryption.',
  },
)

export const CreateFieldLevelEncryptionConfigResultSchema = t.Object({
  FieldLevelEncryption: t.Optional(t.Intersect([FieldLevelEncryptionSchema, t.Unknown()])),
})

export const NoSuchFieldLevelEncryptionProfileSchema = t.Unknown()

export const FieldLevelEncryptionConfigAlreadyExistsSchema = t.Unknown()

export const TooManyFieldLevelEncryptionConfigsSchema = t.Unknown()

export const TooManyFieldLevelEncryptionQueryArgProfilesSchema = t.Unknown()

export const TooManyFieldLevelEncryptionContentTypeProfilesSchema = t.Unknown()

export const QueryArgProfileEmptySchema = t.Unknown()

export const FieldPatternListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const FieldPatternsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([FieldPatternListSchema, t.Unknown()])),
  },
  {
    description:
      'A complex data type that includes the field patterns to match for field-level encryption.',
  },
)

export const EncryptionEntitySchema = t.Object(
  {
    PublicKeyId: t.Intersect([StringSchema, t.Unknown()]),
    ProviderId: t.Intersect([StringSchema, t.Unknown()]),
    FieldPatterns: t.Intersect([FieldPatternsSchema, t.Unknown()]),
  },
  {
    description:
      'Complex data type for field-level encryption profiles that includes the encryption key and field pattern specifications.',
  },
)

export const EncryptionEntityListSchema = t.Array(
  t.Intersect([EncryptionEntitySchema, t.Unknown()]),
)

export const EncryptionEntitiesSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([EncryptionEntityListSchema, t.Unknown()])),
  },
  {
    description:
      'Complex data type for field-level encryption profiles that includes all of the encryption entities.',
  },
)

export const FieldLevelEncryptionProfileConfigSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    CallerReference: t.Intersect([StringSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    EncryptionEntities: t.Intersect([EncryptionEntitiesSchema, t.Unknown()]),
  },
  { description: 'A complex data type of profiles for the field-level encryption.' },
)

export const FieldLevelEncryptionProfileSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    FieldLevelEncryptionProfileConfig: t.Intersect([
      FieldLevelEncryptionProfileConfigSchema,
      t.Unknown(),
    ]),
  },
  { description: 'A complex data type for field-level encryption profiles.' },
)

export const CreateFieldLevelEncryptionProfileResultSchema = t.Object({
  FieldLevelEncryptionProfile: t.Optional(
    t.Intersect([FieldLevelEncryptionProfileSchema, t.Unknown()]),
  ),
})

export const NoSuchPublicKeySchema = t.Unknown()

export const FieldLevelEncryptionProfileAlreadyExistsSchema = t.Unknown()

export const FieldLevelEncryptionProfileSizeExceededSchema = t.Unknown()

export const TooManyFieldLevelEncryptionProfilesSchema = t.Unknown()

export const TooManyFieldLevelEncryptionEncryptionEntitiesSchema = t.Unknown()

export const TooManyFieldLevelEncryptionFieldPatternsSchema = t.Unknown()

export const FunctionNameSchema = t.String({
  pattern: '^[a-zA-Z0-9-_]{1,64}$',
  minLength: 1,
  maxLength: 64,
})

export const FunctionRuntimeSchema = t.UnionEnum(['cloudfront-js-1.0', 'cloudfront-js-2.0'], {
  default: undefined,
})

export const FunctionConfigSchema = t.Object(
  {
    Comment: t.Intersect([StringSchema, t.Unknown()]),
    Runtime: t.Intersect([FunctionRuntimeSchema, t.Unknown()]),
  },
  { description: 'Contains configuration information about a CloudFront function.' },
)

export const FunctionStageSchema = t.UnionEnum(['DEVELOPMENT', 'LIVE'], { default: undefined })

export const FunctionMetadataSchema = t.Object(
  {
    FunctionARN: t.Intersect([StringSchema, t.Unknown()]),
    Stage: t.Optional(t.Intersect([FunctionStageSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
  },
  { description: 'Contains metadata about a CloudFront function.' },
)

export const FunctionSummarySchema = t.Object(
  {
    Name: t.Intersect([FunctionNameSchema, t.Unknown()]),
    Status: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FunctionConfig: t.Intersect([FunctionConfigSchema, t.Unknown()]),
    FunctionMetadata: t.Intersect([FunctionMetadataSchema, t.Unknown()]),
  },
  { description: 'Contains configuration information and metadata about a CloudFront function.' },
)

export const CreateFunctionResultSchema = t.Object({
  FunctionSummary: t.Optional(t.Intersect([FunctionSummarySchema, t.Unknown()])),
})

export const TooManyFunctionsSchema = t.Unknown()

export const FunctionAlreadyExistsSchema = t.Unknown()

export const FunctionSizeLimitExceededSchema = t.Unknown()

export const UnsupportedOperationSchema = t.Unknown()

export const PathListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const PathsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([PathListSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains information about the objects that you want to invalidate. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html#invalidation-specifying-objects">Specifying the Objects to Invalidate</a> in the <i>Amazon CloudFront Developer Guide</i>.',
  },
)

export const InvalidationBatchSchema = t.Object(
  {
    Paths: t.Intersect([PathsSchema, t.Unknown()]),
    CallerReference: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'An invalidation batch.' },
)

export const InvalidationSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Status: t.Intersect([StringSchema, t.Unknown()]),
    CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    InvalidationBatch: t.Intersect([InvalidationBatchSchema, t.Unknown()]),
  },
  { description: 'An invalidation.' },
)

export const CreateInvalidationResultSchema = t.Object(
  { Invalidation: t.Optional(t.Intersect([InvalidationSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const BatchTooLargeSchema = t.Unknown()

export const TooManyInvalidationsInProgressSchema = t.Unknown()

export const PublicKeyIdListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const KeyGroupConfigSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Items: t.Intersect([PublicKeyIdListSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A key group configuration.</p> <p>A key group contains a list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">CloudFront signed URLs and signed cookies</a>.</p>',
  },
)

export const KeyGroupSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    KeyGroupConfig: t.Intersect([KeyGroupConfigSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A key group.</p> <p>A key group contains a list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">CloudFront signed URLs and signed cookies</a>.</p>',
  },
)

export const CreateKeyGroupResultSchema = t.Object({
  KeyGroup: t.Optional(t.Intersect([KeyGroupSchema, t.Unknown()])),
})

export const KeyGroupAlreadyExistsSchema = t.Unknown()

export const TooManyKeyGroupsSchema = t.Unknown()

export const TooManyPublicKeysInKeyGroupSchema = t.Unknown()

export const RealtimeMetricsSubscriptionStatusSchema = t.UnionEnum(['Enabled', 'Disabled'], {
  default: undefined,
})

export const RealtimeMetricsSubscriptionConfigSchema = t.Object(
  {
    RealtimeMetricsSubscriptionStatus: t.Intersect([
      RealtimeMetricsSubscriptionStatusSchema,
      t.Unknown(),
    ]),
  },
  { description: 'A subscription configuration for additional CloudWatch metrics.' },
)

export const MonitoringSubscriptionSchema = t.Object(
  {
    RealtimeMetricsSubscriptionConfig: t.Optional(
      t.Intersect([RealtimeMetricsSubscriptionConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A monitoring subscription. This structure contains information about whether additional CloudWatch metrics are enabled for a given CloudFront distribution.',
  },
)

export const CreateMonitoringSubscriptionResultSchema = t.Object({
  MonitoringSubscription: t.Optional(t.Intersect([MonitoringSubscriptionSchema, t.Unknown()])),
})

export const MonitoringSubscriptionAlreadyExistsSchema = t.Unknown()

export const OriginAccessControlSigningProtocolsSchema = t.Literal('sigv4')

export const OriginAccessControlSigningBehaviorsSchema = t.UnionEnum(
  ['never', 'always', 'no-override'],
  { default: undefined },
)

export const OriginAccessControlOriginTypesSchema = t.UnionEnum(['s3', 'mediastore'], {
  default: undefined,
})

export const OriginAccessControlConfigSchema = t.Object(
  {
    Name: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SigningProtocol: t.Intersect([OriginAccessControlSigningProtocolsSchema, t.Unknown()]),
    SigningBehavior: t.Intersect([OriginAccessControlSigningBehaviorsSchema, t.Unknown()]),
    OriginAccessControlOriginType: t.Intersect([OriginAccessControlOriginTypesSchema, t.Unknown()]),
  },
  { description: 'A CloudFront origin access control configuration.' },
)

export const OriginAccessControlSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    OriginAccessControlConfig: t.Optional(
      t.Intersect([OriginAccessControlConfigSchema, t.Unknown()]),
    ),
  },
  { description: 'A CloudFront origin access control, including its unique identifier.' },
)

export const CreateOriginAccessControlResultSchema = t.Object({
  OriginAccessControl: t.Optional(t.Intersect([OriginAccessControlSchema, t.Unknown()])),
})

export const OriginAccessControlAlreadyExistsSchema = t.Unknown()

export const TooManyOriginAccessControlsSchema = t.Unknown()

export const OriginRequestPolicyHeaderBehaviorSchema = t.UnionEnum(
  ['none', 'whitelist', 'allViewer', 'allViewerAndWhitelistCloudFront', 'allExcept'],
  { default: undefined },
)

export const OriginRequestPolicyHeadersConfigSchema = t.Object(
  {
    HeaderBehavior: t.Intersect([OriginRequestPolicyHeaderBehaviorSchema, t.Unknown()]),
    Headers: t.Optional(HeadersSchema),
  },
  {
    description:
      'An object that determines whether any HTTP headers (and if so, which headers) are included in requests that CloudFront sends to the origin.',
  },
)

export const OriginRequestPolicyCookieBehaviorSchema = t.UnionEnum(
  ['none', 'whitelist', 'all', 'allExcept'],
  { default: undefined },
)

export const OriginRequestPolicyCookiesConfigSchema = t.Object(
  {
    CookieBehavior: t.Intersect([OriginRequestPolicyCookieBehaviorSchema, t.Unknown()]),
    Cookies: t.Optional(CookieNamesSchema),
  },
  {
    description:
      'An object that determines whether any cookies in viewer requests (and if so, which cookies) are included in requests that CloudFront sends to the origin.',
  },
)

export const OriginRequestPolicyQueryStringBehaviorSchema = t.UnionEnum(
  ['none', 'whitelist', 'all', 'allExcept'],
  { default: undefined },
)

export const OriginRequestPolicyQueryStringsConfigSchema = t.Object(
  {
    QueryStringBehavior: t.Intersect([OriginRequestPolicyQueryStringBehaviorSchema, t.Unknown()]),
    QueryStrings: t.Optional(t.Intersect([QueryStringNamesSchema, t.Unknown()])),
  },
  {
    description:
      'An object that determines whether any URL query strings in viewer requests (and if so, which query strings) are included in requests that CloudFront sends to the origin.',
  },
)

export const OriginRequestPolicyConfigSchema = t.Object(
  {
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    HeadersConfig: t.Intersect([OriginRequestPolicyHeadersConfigSchema, t.Unknown()]),
    CookiesConfig: t.Intersect([OriginRequestPolicyCookiesConfigSchema, t.Unknown()]),
    QueryStringsConfig: t.Intersect([OriginRequestPolicyQueryStringsConfigSchema, t.Unknown()]),
  },
  {
    description:
      "<p>An origin request policy configuration.</p> <p>This configuration determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:</p> <ul> <li> <p>The request body and the URL path (without the domain name) from the viewer request.</p> </li> <li> <p>The headers that CloudFront automatically includes in every origin request, including <code>Host</code>, <code>User-Agent</code>, and <code>X-Amz-Cf-Id</code>.</p> </li> <li> <p>All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.</p> </li> </ul> <p>CloudFront sends a request when it can't find an object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use <code>CachePolicy</code>.</p>",
  },
)

export const OriginRequestPolicySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    OriginRequestPolicyConfig: t.Intersect([OriginRequestPolicyConfigSchema, t.Unknown()]),
  },
  {
    description:
      "<p>An origin request policy.</p> <p>When it's attached to a cache behavior, the origin request policy determines the values that CloudFront includes in requests that it sends to the origin. Each request that CloudFront sends to the origin includes the following:</p> <ul> <li> <p>The request body and the URL path (without the domain name) from the viewer request.</p> </li> <li> <p>The headers that CloudFront automatically includes in every origin request, including <code>Host</code>, <code>User-Agent</code>, and <code>X-Amz-Cf-Id</code>.</p> </li> <li> <p>All HTTP headers, cookies, and URL query strings that are specified in the cache policy or the origin request policy. These can include items from the viewer request and, in the case of headers, additional ones that are added by CloudFront.</p> </li> </ul> <p>CloudFront sends a request when it can't find an object in its cache that matches the request. If you want to send values to the origin and also include them in the cache key, use <code>CachePolicy</code>.</p>",
  },
)

export const CreateOriginRequestPolicyResultSchema = t.Object({
  OriginRequestPolicy: t.Optional(t.Intersect([OriginRequestPolicySchema, t.Unknown()])),
})

export const OriginRequestPolicyAlreadyExistsSchema = t.Unknown()

export const TooManyOriginRequestPoliciesSchema = t.Unknown()

export const TooManyHeadersInOriginRequestPolicySchema = t.Unknown()

export const TooManyCookiesInOriginRequestPolicySchema = t.Unknown()

export const TooManyQueryStringsInOriginRequestPolicySchema = t.Unknown()

export const PublicKeyConfigSchema = t.Object(
  {
    CallerReference: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    EncodedKey: t.Intersect([StringSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      'Configuration information about a public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
  },
)

export const PublicKeySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    CreatedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    PublicKeyConfig: t.Intersect([PublicKeyConfigSchema, t.Unknown()]),
  },
  {
    description:
      'A public key that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
  },
)

export const CreatePublicKeyResultSchema = t.Object({
  PublicKey: t.Optional(t.Intersect([PublicKeySchema, t.Unknown()])),
})

export const PublicKeyAlreadyExistsSchema = t.Unknown()

export const TooManyPublicKeysSchema = t.Unknown()

export const KinesisStreamConfigSchema = t.Object(
  {
    RoleARN: t.Intersect([StringSchema, t.Unknown()]),
    StreamARN: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'Contains information about the Amazon Kinesis data stream where you are sending real-time log data.',
  },
)

export const EndPointSchema = t.Object(
  {
    StreamType: t.Intersect([StringSchema, t.Unknown()]),
    KinesisStreamConfig: t.Optional(t.Intersect([KinesisStreamConfigSchema, t.Unknown()])),
  },
  {
    description:
      'Contains information about the Amazon Kinesis data stream where you are sending real-time log data in a real-time log configuration.',
  },
)

export const EndPointListSchema = t.Array(EndPointSchema)

export const FieldListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const RealtimeLogConfigSchema = t.Object(
  {
    ARN: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    SamplingRate: t.Intersect([LongSchema, t.Unknown()]),
    EndPoints: t.Intersect([EndPointListSchema, t.Unknown()]),
    Fields: t.Intersect([FieldListSchema, t.Unknown()]),
  },
  { description: 'A real-time log configuration.' },
)

export const CreateRealtimeLogConfigResultSchema = t.Object({
  RealtimeLogConfig: t.Optional(t.Intersect([RealtimeLogConfigSchema, t.Unknown()])),
})

export const RealtimeLogConfigAlreadyExistsSchema = t.Unknown()

export const TooManyRealtimeLogConfigsSchema = t.Unknown()

export const AccessControlAllowOriginsListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const ResponseHeadersPolicyAccessControlAllowOriginsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Intersect([AccessControlAllowOriginsListSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A list of origins (domain names) that CloudFront can use as the value for the <code>Access-Control-Allow-Origin</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Origin</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Origin">Access-Control-Allow-Origin</a> in the MDN Web Docs.</p>',
  },
)

export const AccessControlAllowHeadersListSchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const ResponseHeadersPolicyAccessControlAllowHeadersSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Intersect([AccessControlAllowHeadersListSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A list of HTTP header names that CloudFront includes as values for the <code>Access-Control-Allow-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Headers">Access-Control-Allow-Headers</a> in the MDN Web Docs.</p>',
  },
)

export const ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema = t.UnionEnum(
  ['GET', 'POST', 'OPTIONS', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'ALL'],
  { default: undefined },
)

export const AccessControlAllowMethodsListSchema = t.Array(
  t.Intersect([ResponseHeadersPolicyAccessControlAllowMethodsValuesSchema, t.Unknown()]),
)

export const ResponseHeadersPolicyAccessControlAllowMethodsSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Intersect([AccessControlAllowMethodsListSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A list of HTTP methods that CloudFront includes as values for the <code>Access-Control-Allow-Methods</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Allow-Methods</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Allow-Methods">Access-Control-Allow-Methods</a> in the MDN Web Docs.</p>',
  },
)

export const AccessControlExposeHeadersListSchema = t.Array(
  t.Intersect([StringSchema, t.Unknown()]),
)

export const ResponseHeadersPolicyAccessControlExposeHeadersSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([AccessControlExposeHeadersListSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A list of HTTP headers that CloudFront includes as values for the <code>Access-Control-Expose-Headers</code> HTTP response header.</p> <p>For more information about the <code>Access-Control-Expose-Headers</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Access-Control-Expose-Headers">Access-Control-Expose-Headers</a> in the MDN Web Docs.</p>',
  },
)

export const ResponseHeadersPolicyCorsConfigSchema = t.Object(
  {
    AccessControlAllowOrigins: t.Intersect([
      ResponseHeadersPolicyAccessControlAllowOriginsSchema,
      t.Unknown(),
    ]),
    AccessControlAllowHeaders: t.Intersect([
      ResponseHeadersPolicyAccessControlAllowHeadersSchema,
      t.Unknown(),
    ]),
    AccessControlAllowMethods: t.Intersect([
      ResponseHeadersPolicyAccessControlAllowMethodsSchema,
      t.Unknown(),
    ]),
    AccessControlAllowCredentials: t.Intersect([BooleanSchema, t.Unknown()]),
    AccessControlExposeHeaders: t.Optional(
      t.Intersect([ResponseHeadersPolicyAccessControlExposeHeadersSchema, t.Unknown()]),
    ),
    AccessControlMaxAgeSec: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    OriginOverride: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A configuration for a set of HTTP response headers that are used for cross-origin resource sharing (CORS). CloudFront adds these headers to HTTP responses that it sends for CORS requests that match a cache behavior associated with this response headers policy.</p> <p>For more information about CORS, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS">Cross-Origin Resource Sharing (CORS)</a> in the MDN Web Docs.</p>',
  },
)

export const ResponseHeadersPolicyXSSProtectionSchema = t.Object(
  {
    Override: t.Intersect([BooleanSchema, t.Unknown()]),
    Protection: t.Intersect([BooleanSchema, t.Unknown()]),
    ModeBlock: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    ReportUri: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Determines whether CloudFront includes the <code>X-XSS-Protection</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-XSS-Protection</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-XSS-Protection">X-XSS-Protection</a> in the MDN Web Docs.</p>',
  },
)

export const FrameOptionsListSchema = t.UnionEnum(['DENY', 'SAMEORIGIN'], { default: undefined })

export const ResponseHeadersPolicyFrameOptionsSchema = t.Object(
  {
    Override: t.Intersect([BooleanSchema, t.Unknown()]),
    FrameOption: t.Intersect([FrameOptionsListSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Determines whether CloudFront includes the <code>X-Frame-Options</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>X-Frame-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options">X-Frame-Options</a> in the MDN Web Docs.</p>',
  },
)

export const ReferrerPolicyListSchema = t.UnionEnum(
  [
    'no-referrer',
    'no-referrer-when-downgrade',
    'origin',
    'origin-when-cross-origin',
    'same-origin',
    'strict-origin',
    'strict-origin-when-cross-origin',
    'unsafe-url',
  ],
  { default: undefined },
)

export const ResponseHeadersPolicyReferrerPolicySchema = t.Object(
  {
    Override: t.Intersect([BooleanSchema, t.Unknown()]),
    ReferrerPolicy: t.Intersect([ReferrerPolicyListSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Determines whether CloudFront includes the <code>Referrer-Policy</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Referrer-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy">Referrer-Policy</a> in the MDN Web Docs.</p>',
  },
)

export const ResponseHeadersPolicyContentSecurityPolicySchema = t.Object(
  {
    Override: t.Intersect([BooleanSchema, t.Unknown()]),
    ContentSecurityPolicy: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>The policy directives and their values that CloudFront includes as values for the <code>Content-Security-Policy</code> HTTP response header.</p> <p>For more information about the <code>Content-Security-Policy</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Security-Policy">Content-Security-Policy</a> in the MDN Web Docs.</p>',
  },
)

export const ResponseHeadersPolicyContentTypeOptionsSchema = t.Object(
  { Override: t.Intersect([BooleanSchema, t.Unknown()]) },
  {
    description:
      '<p>Determines whether CloudFront includes the <code>X-Content-Type-Options</code> HTTP response header with its value set to <code>nosniff</code>.</p> <p>For more information about the <code>X-Content-Type-Options</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options">X-Content-Type-Options</a> in the MDN Web Docs.</p>',
  },
)

export const ResponseHeadersPolicyStrictTransportSecuritySchema = t.Object(
  {
    Override: t.Intersect([BooleanSchema, t.Unknown()]),
    IncludeSubdomains: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    Preload: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
    AccessControlMaxAgeSec: t.Intersect([IntegerSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Determines whether CloudFront includes the <code>Strict-Transport-Security</code> HTTP response header and the header\'s value.</p> <p>For more information about the <code>Strict-Transport-Security</code> HTTP response header, see <a href="https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security">Strict-Transport-Security</a> in the MDN Web Docs.</p>',
  },
)

export const ResponseHeadersPolicySecurityHeadersConfigSchema = t.Object(
  {
    XSSProtection: t.Optional(t.Intersect([ResponseHeadersPolicyXSSProtectionSchema, t.Unknown()])),
    FrameOptions: t.Optional(t.Intersect([ResponseHeadersPolicyFrameOptionsSchema, t.Unknown()])),
    ReferrerPolicy: t.Optional(
      t.Intersect([ResponseHeadersPolicyReferrerPolicySchema, t.Unknown()]),
    ),
    ContentSecurityPolicy: t.Optional(
      t.Intersect([ResponseHeadersPolicyContentSecurityPolicySchema, t.Unknown()]),
    ),
    ContentTypeOptions: t.Optional(
      t.Intersect([ResponseHeadersPolicyContentTypeOptionsSchema, t.Unknown()]),
    ),
    StrictTransportSecurity: t.Optional(
      t.Intersect([ResponseHeadersPolicyStrictTransportSecuritySchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A configuration for a set of security-related HTTP response headers. CloudFront adds these headers to HTTP responses that it sends for requests that match a cache behavior associated with this response headers policy.',
  },
)

export const SamplingRateSchema = t.Number({ format: 'double', minimum: 0, maximum: 100 })

export const ResponseHeadersPolicyServerTimingHeadersConfigSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    SamplingRate: t.Optional(t.Intersect([SamplingRateSchema, t.Unknown()])),
  },
  {
    description:
      '<p>A configuration for enabling the <code>Server-Timing</code> header in HTTP responses sent from CloudFront. CloudFront adds this header to HTTP responses that it sends in response to requests that match a cache behavior that\'s associated with this response headers policy.</p> <p>You can use the <code>Server-Timing</code> header to view metrics that can help you gain insights about the behavior and performance of CloudFront. For example, you can see which cache layer served a cache hit, or the first byte latency from the origin when there was a cache miss. You can use the metrics in the <code>Server-Timing</code> header to troubleshoot issues or test the efficiency of your CloudFront configuration. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/understanding-response-headers-policies.html#server-timing-header">Server-Timing header</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export const ResponseHeadersPolicyCustomHeaderSchema = t.Object(
  {
    Header: t.Intersect([StringSchema, t.Unknown()]),
    Value: t.Intersect([StringSchema, t.Unknown()]),
    Override: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  {
    description:
      "An HTTP response header name and its value. CloudFront includes this header in HTTP responses that it sends for requests that match a cache behavior that's associated with this response headers policy.",
  },
)

export const ResponseHeadersPolicyCustomHeaderListSchema = t.Array(
  t.Intersect([ResponseHeadersPolicyCustomHeaderSchema, t.Unknown()]),
)

export const ResponseHeadersPolicyCustomHeadersConfigSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([ResponseHeadersPolicyCustomHeaderListSchema, t.Unknown()])),
  },
  {
    description:
      "A list of HTTP response header names and their values. CloudFront includes these headers in HTTP responses that it sends for requests that match a cache behavior that's associated with this response headers policy.",
  },
)

export const ResponseHeadersPolicyRemoveHeaderSchema = t.Object(
  { Header: t.Intersect([StringSchema, t.Unknown()]) },
  {
    description:
      'The name of an HTTP header that CloudFront removes from HTTP responses to requests that match the cache behavior that this response headers policy is attached to.',
  },
)

export const ResponseHeadersPolicyRemoveHeaderListSchema = t.Array(
  t.Intersect([ResponseHeadersPolicyRemoveHeaderSchema, t.Unknown()]),
)

export const ResponseHeadersPolicyRemoveHeadersConfigSchema = t.Object(
  {
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([ResponseHeadersPolicyRemoveHeaderListSchema, t.Unknown()])),
  },
  {
    description:
      'A list of HTTP header names that CloudFront removes from HTTP responses to requests that match the cache behavior that this response headers policy is attached to.',
  },
)

export const ResponseHeadersPolicyConfigSchema = t.Object(
  {
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    CorsConfig: t.Optional(t.Intersect([ResponseHeadersPolicyCorsConfigSchema, t.Unknown()])),
    SecurityHeadersConfig: t.Optional(
      t.Intersect([ResponseHeadersPolicySecurityHeadersConfigSchema, t.Unknown()]),
    ),
    ServerTimingHeadersConfig: t.Optional(
      t.Intersect([ResponseHeadersPolicyServerTimingHeadersConfigSchema, t.Unknown()]),
    ),
    CustomHeadersConfig: t.Optional(
      t.Intersect([ResponseHeadersPolicyCustomHeadersConfigSchema, t.Unknown()]),
    ),
    RemoveHeadersConfig: t.Optional(
      t.Intersect([ResponseHeadersPolicyRemoveHeadersConfigSchema, t.Unknown()]),
    ),
  },
  {
    description:
      '<p>A response headers policy configuration.</p> <p>A response headers policy configuration contains metadata about the response headers policy, and configurations for sets of HTTP response headers.</p>',
  },
)

export const ResponseHeadersPolicySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    ResponseHeadersPolicyConfig: t.Intersect([ResponseHeadersPolicyConfigSchema, t.Unknown()]),
  },
  {
    description:
      '<p>A response headers policy.</p> <p>A response headers policy contains information about a set of HTTP response headers.</p> <p>After you create a response headers policy, you can use its ID to attach it to one or more cache behaviors in a CloudFront distribution. When it\'s attached to a cache behavior, the response headers policy affects the HTTP headers that CloudFront includes in HTTP responses to requests that match the cache behavior. CloudFront adds or removes response headers according to the configuration of the response headers policy.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/modifying-response-headers.html">Adding or removing HTTP headers in CloudFront responses</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export const CreateResponseHeadersPolicyResultSchema = t.Object({
  ResponseHeadersPolicy: t.Optional(t.Intersect([ResponseHeadersPolicySchema, t.Unknown()])),
})

export const ResponseHeadersPolicyAlreadyExistsSchema = t.Unknown()

export const TooManyResponseHeadersPoliciesSchema = t.Unknown()

export const TooManyCustomHeadersInResponseHeadersPolicySchema = t.Unknown()

export const TooLongCSPInResponseHeadersPolicySchema = t.Unknown()

export const TooManyRemoveHeadersInResponseHeadersPolicySchema = t.Unknown()

export const S3OriginSchema = t.Object(
  {
    DomainName: t.Intersect([StringSchema, t.Unknown()]),
    OriginAccessIdentity: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that contains information about the Amazon S3 bucket from which you want CloudFront to get your media files for distribution.',
  },
)

export const StreamingLoggingConfigSchema = t.Object(
  {
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    Bucket: t.Intersect([StringSchema, t.Unknown()]),
    Prefix: t.Intersect([StringSchema, t.Unknown()]),
  },
  {
    description:
      'A complex type that controls whether access logs are written for this streaming distribution.',
  },
)

export const StreamingDistributionConfigSchema = t.Object(
  {
    CallerReference: t.Intersect([StringSchema, t.Unknown()]),
    S3Origin: t.Intersect([S3OriginSchema, t.Unknown()]),
    Aliases: t.Optional(t.Intersect([AliasesSchema, t.Unknown()])),
    Comment: t.Intersect([StringSchema, t.Unknown()]),
    Logging: t.Optional(t.Intersect([StreamingLoggingConfigSchema, t.Unknown()])),
    TrustedSigners: t.Intersect([TrustedSignersSchema, t.Unknown()]),
    PriceClass: t.Optional(t.Intersect([PriceClassSchema, t.Unknown()])),
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { description: "The RTMP distribution's configuration information." },
)

export const StreamingDistributionSchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    ARN: t.Intersect([StringSchema, t.Unknown()]),
    Status: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DomainName: t.Intersect([StringSchema, t.Unknown()]),
    ActiveTrustedSigners: t.Intersect([ActiveTrustedSignersSchema, t.Unknown()]),
    StreamingDistributionConfig: t.Intersect([StreamingDistributionConfigSchema, t.Unknown()]),
  },
  {
    description:
      'A streaming distribution tells CloudFront where you want RTMP content to be delivered from, and the details about how to track and manage content delivery.',
  },
)

export const CreateStreamingDistributionResultSchema = t.Object(
  { StreamingDistribution: t.Optional(t.Intersect([StreamingDistributionSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const StreamingDistributionAlreadyExistsSchema = t.Unknown()

export const TooManyStreamingDistributionCNAMEsSchema = t.Unknown()

export const TooManyStreamingDistributionsSchema = t.Unknown()

export const CreateStreamingDistributionWithTagsResultSchema = t.Object(
  { StreamingDistribution: t.Optional(t.Intersect([StreamingDistributionSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const IllegalDeleteSchema = t.Unknown()

export const CachePolicyInUseSchema = t.Unknown()

export const NoSuchCloudFrontOriginAccessIdentitySchema = t.Unknown()

export const CloudFrontOriginAccessIdentityInUseSchema = t.Unknown()

export const DistributionNotDisabledSchema = t.Unknown()

export const FieldLevelEncryptionConfigInUseSchema = t.Unknown()

export const FieldLevelEncryptionProfileInUseSchema = t.Unknown()

export const NoSuchFunctionExistsSchema = t.Unknown()

export const FunctionInUseSchema = t.Unknown()

export const NoSuchResourceSchema = t.Unknown()

export const ResourceInUseSchema = t.Unknown()

export const DeleteMonitoringSubscriptionResultSchema = t.Object({})

export const NoSuchMonitoringSubscriptionSchema = t.Unknown()

export const NoSuchOriginAccessControlSchema = t.Unknown()

export const OriginAccessControlInUseSchema = t.Unknown()

export const OriginRequestPolicyInUseSchema = t.Unknown()

export const PublicKeyInUseSchema = t.Unknown()

export const RealtimeLogConfigInUseSchema = t.Unknown()

export const ResponseHeadersPolicyInUseSchema = t.Unknown()

export const StreamingDistributionNotDisabledSchema = t.Unknown()

export const NoSuchStreamingDistributionSchema = t.Unknown()

export const DescribeFunctionResultSchema = t.Object({
  FunctionSummary: t.Optional(t.Intersect([FunctionSummarySchema, t.Unknown()])),
})

export const GetCachePolicyResultSchema = t.Object({
  CachePolicy: t.Optional(t.Intersect([CachePolicySchema, t.Unknown()])),
})

export const GetCachePolicyConfigResultSchema = t.Object({
  CachePolicyConfig: t.Optional(t.Intersect([CachePolicyConfigSchema, t.Unknown()])),
})

export const GetCloudFrontOriginAccessIdentityResultSchema = t.Object(
  {
    CloudFrontOriginAccessIdentity: t.Optional(
      t.Intersect([CloudFrontOriginAccessIdentitySchema, t.Unknown()]),
    ),
  },
  { description: 'The returned result of the corresponding request.' },
)

export const GetCloudFrontOriginAccessIdentityConfigResultSchema = t.Object(
  {
    CloudFrontOriginAccessIdentityConfig: t.Optional(
      t.Intersect([CloudFrontOriginAccessIdentityConfigSchema, t.Unknown()]),
    ),
  },
  { description: 'The returned result of the corresponding request.' },
)

export const GetContinuousDeploymentPolicyResultSchema = t.Object({
  ContinuousDeploymentPolicy: t.Optional(
    t.Intersect([ContinuousDeploymentPolicySchema, t.Unknown()]),
  ),
})

export const GetContinuousDeploymentPolicyConfigResultSchema = t.Object({
  ContinuousDeploymentPolicyConfig: t.Optional(ContinuousDeploymentPolicyConfigSchema),
})

export const GetDistributionResultSchema = t.Object(
  { Distribution: t.Optional(t.Intersect([DistributionSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const GetDistributionConfigResultSchema = t.Object(
  { DistributionConfig: t.Optional(t.Intersect([DistributionConfigSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const GetFieldLevelEncryptionResultSchema = t.Object({
  FieldLevelEncryption: t.Optional(t.Intersect([FieldLevelEncryptionSchema, t.Unknown()])),
})

export const GetFieldLevelEncryptionConfigResultSchema = t.Object({
  FieldLevelEncryptionConfig: t.Optional(
    t.Intersect([FieldLevelEncryptionConfigSchema, t.Unknown()]),
  ),
})

export const GetFieldLevelEncryptionProfileResultSchema = t.Object({
  FieldLevelEncryptionProfile: t.Optional(
    t.Intersect([FieldLevelEncryptionProfileSchema, t.Unknown()]),
  ),
})

export const GetFieldLevelEncryptionProfileConfigResultSchema = t.Object({
  FieldLevelEncryptionProfileConfig: t.Optional(
    t.Intersect([FieldLevelEncryptionProfileConfigSchema, t.Unknown()]),
  ),
})

export const FunctionBlobSchema = t.String({ minLength: 1, maxLength: 40960 })

export const GetFunctionResultSchema = t.Object({
  FunctionCode: t.Optional(t.Intersect([FunctionBlobSchema, t.Unknown()])),
})

export const GetInvalidationResultSchema = t.Object(
  { Invalidation: t.Optional(t.Intersect([InvalidationSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const NoSuchInvalidationSchema = t.Unknown()

export const GetKeyGroupResultSchema = t.Object({
  KeyGroup: t.Optional(t.Intersect([KeyGroupSchema, t.Unknown()])),
})

export const GetKeyGroupConfigResultSchema = t.Object({
  KeyGroupConfig: t.Optional(t.Intersect([KeyGroupConfigSchema, t.Unknown()])),
})

export const GetMonitoringSubscriptionResultSchema = t.Object({
  MonitoringSubscription: t.Optional(t.Intersect([MonitoringSubscriptionSchema, t.Unknown()])),
})

export const GetOriginAccessControlResultSchema = t.Object({
  OriginAccessControl: t.Optional(t.Intersect([OriginAccessControlSchema, t.Unknown()])),
})

export const GetOriginAccessControlConfigResultSchema = t.Object({
  OriginAccessControlConfig: t.Optional(
    t.Intersect([OriginAccessControlConfigSchema, t.Unknown()]),
  ),
})

export const GetOriginRequestPolicyResultSchema = t.Object({
  OriginRequestPolicy: t.Optional(t.Intersect([OriginRequestPolicySchema, t.Unknown()])),
})

export const GetOriginRequestPolicyConfigResultSchema = t.Object({
  OriginRequestPolicyConfig: t.Optional(
    t.Intersect([OriginRequestPolicyConfigSchema, t.Unknown()]),
  ),
})

export const GetPublicKeyResultSchema = t.Object({
  PublicKey: t.Optional(t.Intersect([PublicKeySchema, t.Unknown()])),
})

export const GetPublicKeyConfigResultSchema = t.Object({
  PublicKeyConfig: t.Optional(t.Intersect([PublicKeyConfigSchema, t.Unknown()])),
})

export const GetRealtimeLogConfigResultSchema = t.Object({
  RealtimeLogConfig: t.Optional(t.Intersect([RealtimeLogConfigSchema, t.Unknown()])),
})

export const GetResponseHeadersPolicyResultSchema = t.Object({
  ResponseHeadersPolicy: t.Optional(t.Intersect([ResponseHeadersPolicySchema, t.Unknown()])),
})

export const GetResponseHeadersPolicyConfigResultSchema = t.Object({
  ResponseHeadersPolicyConfig: t.Optional(
    t.Intersect([ResponseHeadersPolicyConfigSchema, t.Unknown()]),
  ),
})

export const GetStreamingDistributionResultSchema = t.Object(
  { StreamingDistribution: t.Optional(t.Intersect([StreamingDistributionSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const GetStreamingDistributionConfigResultSchema = t.Object(
  {
    StreamingDistributionConfig: t.Optional(
      t.Intersect([StreamingDistributionConfigSchema, t.Unknown()]),
    ),
  },
  { description: 'The returned result of the corresponding request.' },
)

export const CachePolicyTypeSchema = t.UnionEnum(['managed', 'custom'], { default: undefined })

export const CachePolicySummarySchema = t.Object(
  {
    Type: t.Intersect([CachePolicyTypeSchema, t.Unknown()]),
    CachePolicy: t.Intersect([CachePolicySchema, t.Unknown()]),
  },
  { description: 'Contains a cache policy.' },
)

export const CachePolicySummaryListSchema = t.Array(
  t.Intersect([CachePolicySummarySchema, t.Unknown()]),
)

export const CachePolicyListSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([CachePolicySummaryListSchema, t.Unknown()])),
  },
  { description: 'A list of cache policies.' },
)

export const ListCachePoliciesResultSchema = t.Object({
  CachePolicyList: t.Optional(t.Intersect([CachePolicyListSchema, t.Unknown()])),
})

export const CloudFrontOriginAccessIdentitySummarySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    S3CanonicalUserId: t.Intersect([StringSchema, t.Unknown()]),
    Comment: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'Summary of the information about a CloudFront origin access identity.' },
)

export const CloudFrontOriginAccessIdentitySummaryListSchema = t.Array(
  t.Intersect([CloudFrontOriginAccessIdentitySummarySchema, t.Unknown()]),
)

export const CloudFrontOriginAccessIdentityListSchema = t.Object(
  {
    Marker: t.Intersect([StringSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    IsTruncated: t.Intersect([BooleanSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([CloudFrontOriginAccessIdentitySummaryListSchema, t.Unknown()])),
  },
  {
    description:
      'Lists the origin access identities for CloudFront.Send a <code>GET</code> request to the <code>/<i>CloudFront API version</i>/origin-access-identity/cloudfront</code> resource. The response includes a <code>CloudFrontOriginAccessIdentityList</code> element with zero or more <code>CloudFrontOriginAccessIdentitySummary</code> child elements. By default, your entire list of origin access identities is returned in one single page. If the list is long, you can paginate it using the <code>MaxItems</code> and <code>Marker</code> parameters.',
  },
)

export const ListCloudFrontOriginAccessIdentitiesResultSchema = t.Object(
  {
    CloudFrontOriginAccessIdentityList: t.Optional(
      t.Intersect([CloudFrontOriginAccessIdentityListSchema, t.Unknown()]),
    ),
  },
  { description: 'The returned result of the corresponding request.' },
)

export const ConflictingAliasSchema = t.Object(
  {
    Alias: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    DistributionId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    AccountId: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  {
    description:
      "An alias (also called a CNAME) and the CloudFront distribution and Amazon Web Services account ID that it's associated with. The distribution and account IDs are partially hidden, which allows you to identify the distributions and accounts that you own, but helps to protect the information of ones that you don't own.",
  },
)

export const ConflictingAliasesSchema = t.Array(t.Intersect([ConflictingAliasSchema, t.Unknown()]))

export const ConflictingAliasesListSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Quantity: t.Optional(t.Intersect([IntegerSchema, t.Unknown()])),
    Items: t.Optional(t.Intersect([ConflictingAliasesSchema, t.Unknown()])),
  },
  {
    description:
      "A list of aliases (also called CNAMEs) and the CloudFront distributions and Amazon Web Services accounts that they are associated with. In the list, the distribution and account IDs are partially hidden, which allows you to identify the distributions and accounts that you own, but helps to protect the information of ones that you don't own.",
  },
)

export const ListConflictingAliasesResultSchema = t.Object({
  ConflictingAliasesList: t.Optional(t.Intersect([ConflictingAliasesListSchema, t.Unknown()])),
})

export const ContinuousDeploymentPolicySummarySchema = t.Object(
  { ContinuousDeploymentPolicy: t.Intersect([ContinuousDeploymentPolicySchema, t.Unknown()]) },
  { description: 'A summary of the information about your continuous deployment policies.' },
)

export const ContinuousDeploymentPolicySummaryListSchema = t.Array(
  t.Intersect([ContinuousDeploymentPolicySummarySchema, t.Unknown()]),
)

export const ContinuousDeploymentPolicyListSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([ContinuousDeploymentPolicySummaryListSchema, t.Unknown()])),
  },
  { description: 'Contains a list of continuous deployment policies.' },
)

export const ListContinuousDeploymentPoliciesResultSchema = t.Object({
  ContinuousDeploymentPolicyList: t.Optional(
    t.Intersect([ContinuousDeploymentPolicyListSchema, t.Unknown()]),
  ),
})

export const DistributionSummarySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    ARN: t.Intersect([StringSchema, t.Unknown()]),
    Status: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    DomainName: t.Intersect([StringSchema, t.Unknown()]),
    Aliases: t.Intersect([AliasesSchema, t.Unknown()]),
    Origins: t.Intersect([OriginsSchema, t.Unknown()]),
    OriginGroups: t.Optional(t.Intersect([OriginGroupsSchema, t.Unknown()])),
    DefaultCacheBehavior: t.Intersect([DefaultCacheBehaviorSchema, t.Unknown()]),
    CacheBehaviors: t.Intersect([CacheBehaviorsSchema, t.Unknown()]),
    CustomErrorResponses: t.Intersect([CustomErrorResponsesSchema, t.Unknown()]),
    Comment: t.Intersect([StringSchema, t.Unknown()]),
    PriceClass: t.Intersect([PriceClassSchema, t.Unknown()]),
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    ViewerCertificate: t.Intersect([ViewerCertificateSchema, t.Unknown()]),
    Restrictions: t.Intersect([RestrictionsSchema, t.Unknown()]),
    WebACLId: t.Intersect([StringSchema, t.Unknown()]),
    HttpVersion: t.Intersect([HttpVersionSchema, t.Unknown()]),
    IsIPV6Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
    AliasICPRecordals: t.Optional(t.Intersect([AliasICPRecordalsSchema, t.Unknown()])),
    Staging: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { description: 'A summary of the information about a CloudFront distribution.' },
)

export const DistributionSummaryListSchema = t.Array(
  t.Intersect([DistributionSummarySchema, t.Unknown()]),
)

export const DistributionListSchema = t.Object(
  {
    Marker: t.Intersect([StringSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    IsTruncated: t.Intersect([BooleanSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([DistributionSummaryListSchema, t.Unknown()])),
  },
  { description: 'A distribution list.' },
)

export const ListDistributionsResultSchema = t.Object(
  { DistributionList: t.Optional(t.Intersect([DistributionListSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const DistributionIdListSummarySchema = t.Array(t.Intersect([StringSchema, t.Unknown()]))

export const DistributionIdListSchema = t.Object(
  {
    Marker: t.Intersect([StringSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    IsTruncated: t.Intersect([BooleanSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([DistributionIdListSummarySchema, t.Unknown()])),
  },
  { description: 'A list of distribution IDs.' },
)

export const ListDistributionsByCachePolicyIdResultSchema = t.Object({
  DistributionIdList: t.Optional(t.Intersect([DistributionIdListSchema, t.Unknown()])),
})

export const ListDistributionsByKeyGroupResultSchema = t.Object({
  DistributionIdList: t.Optional(DistributionIdListSchema),
})

export const ListDistributionsByOriginRequestPolicyIdResultSchema = t.Object({
  DistributionIdList: t.Optional(t.Intersect([DistributionIdListSchema, t.Unknown()])),
})

export const ListDistributionsByRealtimeLogConfigResultSchema = t.Object({
  DistributionList: t.Optional(DistributionListSchema),
})

export const ListDistributionsByResponseHeadersPolicyIdResultSchema = t.Object({
  DistributionIdList: t.Optional(DistributionIdListSchema),
})

export const ListDistributionsByWebACLIdResultSchema = t.Object(
  { DistributionList: t.Optional(t.Intersect([DistributionListSchema, t.Unknown()])) },
  {
    description:
      'The response to a request to list the distributions that are associated with a specified WAF web ACL.',
  },
)

export const FieldLevelEncryptionSummarySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    QueryArgProfileConfig: t.Optional(t.Intersect([QueryArgProfileConfigSchema, t.Unknown()])),
    ContentTypeProfileConfig: t.Optional(
      t.Intersect([ContentTypeProfileConfigSchema, t.Unknown()]),
    ),
  },
  { description: 'A summary of a field-level encryption item.' },
)

export const FieldLevelEncryptionSummaryListSchema = t.Array(
  t.Intersect([FieldLevelEncryptionSummarySchema, t.Unknown()]),
)

export const FieldLevelEncryptionListSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([FieldLevelEncryptionSummaryListSchema, t.Unknown()])),
  },
  { description: 'List of field-level encrpytion configurations.' },
)

export const ListFieldLevelEncryptionConfigsResultSchema = t.Object({
  FieldLevelEncryptionList: t.Optional(t.Intersect([FieldLevelEncryptionListSchema, t.Unknown()])),
})

export const FieldLevelEncryptionProfileSummarySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    EncryptionEntities: t.Intersect([EncryptionEntitiesSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'The field-level encryption profile summary.' },
)

export const FieldLevelEncryptionProfileSummaryListSchema = t.Array(
  t.Intersect([FieldLevelEncryptionProfileSummarySchema, t.Unknown()]),
)

export const FieldLevelEncryptionProfileListSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([FieldLevelEncryptionProfileSummaryListSchema, t.Unknown()])),
  },
  { description: 'List of field-level encryption profiles.' },
)

export const ListFieldLevelEncryptionProfilesResultSchema = t.Object({
  FieldLevelEncryptionProfileList: t.Optional(
    t.Intersect([FieldLevelEncryptionProfileListSchema, t.Unknown()]),
  ),
})

export const FunctionSummaryListSchema = t.Array(t.Intersect([FunctionSummarySchema, t.Unknown()]))

export const FunctionListSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([FunctionSummaryListSchema, t.Unknown()])),
  },
  { description: 'A list of CloudFront functions.' },
)

export const ListFunctionsResultSchema = t.Object({
  FunctionList: t.Optional(t.Intersect([FunctionListSchema, t.Unknown()])),
})

export const InvalidationSummarySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    CreateTime: t.Intersect([TimestampSchema, t.Unknown()]),
    Status: t.Intersect([StringSchema, t.Unknown()]),
  },
  { description: 'A summary of an invalidation request.' },
)

export const InvalidationSummaryListSchema = t.Array(
  t.Intersect([InvalidationSummarySchema, t.Unknown()]),
)

export const InvalidationListSchema = t.Object(
  {
    Marker: t.Intersect([StringSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    IsTruncated: t.Intersect([BooleanSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([InvalidationSummaryListSchema, t.Unknown()])),
  },
  {
    description:
      'The <code>InvalidationList</code> complex type describes the list of invalidation objects. For more information about invalidation, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html">Invalidating Objects (Web Distributions Only)</a> in the <i>Amazon CloudFront Developer Guide</i>.',
  },
)

export const ListInvalidationsResultSchema = t.Object(
  { InvalidationList: t.Optional(t.Intersect([InvalidationListSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const KeyGroupSummarySchema = t.Object(
  { KeyGroup: t.Intersect([KeyGroupSchema, t.Unknown()]) },
  { description: 'Contains information about a key group.' },
)

export const KeyGroupSummaryListSchema = t.Array(t.Intersect([KeyGroupSummarySchema, t.Unknown()]))

export const KeyGroupListSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([KeyGroupSummaryListSchema, t.Unknown()])),
  },
  { description: 'A list of key groups.' },
)

export const ListKeyGroupsResultSchema = t.Object({
  KeyGroupList: t.Optional(t.Intersect([KeyGroupListSchema, t.Unknown()])),
})

export const OriginAccessControlSummarySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Description: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    SigningProtocol: t.Intersect([OriginAccessControlSigningProtocolsSchema, t.Unknown()]),
    SigningBehavior: t.Intersect([OriginAccessControlSigningBehaviorsSchema, t.Unknown()]),
    OriginAccessControlOriginType: t.Intersect([OriginAccessControlOriginTypesSchema, t.Unknown()]),
  },
  { description: 'A CloudFront origin access control.' },
)

export const OriginAccessControlSummaryListSchema = t.Array(
  t.Intersect([OriginAccessControlSummarySchema, t.Unknown()]),
)

export const OriginAccessControlListSchema = t.Object(
  {
    Marker: t.Intersect([StringSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    IsTruncated: t.Intersect([BooleanSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([OriginAccessControlSummaryListSchema, t.Unknown()])),
  },
  { description: 'A list of CloudFront origin access controls.' },
)

export const ListOriginAccessControlsResultSchema = t.Object({
  OriginAccessControlList: t.Optional(t.Intersect([OriginAccessControlListSchema, t.Unknown()])),
})

export const OriginRequestPolicyTypeSchema = t.UnionEnum(['managed', 'custom'], {
  default: undefined,
})

export const OriginRequestPolicySummarySchema = t.Object(
  {
    Type: t.Intersect([OriginRequestPolicyTypeSchema, t.Unknown()]),
    OriginRequestPolicy: t.Intersect([OriginRequestPolicySchema, t.Unknown()]),
  },
  { description: 'Contains an origin request policy.' },
)

export const OriginRequestPolicySummaryListSchema = t.Array(
  t.Intersect([OriginRequestPolicySummarySchema, t.Unknown()]),
)

export const OriginRequestPolicyListSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([OriginRequestPolicySummaryListSchema, t.Unknown()])),
  },
  { description: 'A list of origin request policies.' },
)

export const ListOriginRequestPoliciesResultSchema = t.Object({
  OriginRequestPolicyList: t.Optional(t.Intersect([OriginRequestPolicyListSchema, t.Unknown()])),
})

export const PublicKeySummarySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    CreatedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    EncodedKey: t.Intersect([StringSchema, t.Unknown()]),
    Comment: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'Contains information about a public key.' },
)

export const PublicKeySummaryListSchema = t.Array(
  t.Intersect([PublicKeySummarySchema, t.Unknown()]),
)

export const PublicKeyListSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([PublicKeySummaryListSchema, t.Unknown()])),
  },
  {
    description:
      'A list of public keys that you can use with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/PrivateContent.html">signed URLs and signed cookies</a>, or with <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/field-level-encryption.html">field-level encryption</a>.',
  },
)

export const ListPublicKeysResultSchema = t.Object({
  PublicKeyList: t.Optional(t.Intersect([PublicKeyListSchema, t.Unknown()])),
})

export const RealtimeLogConfigListSchema = t.Array(RealtimeLogConfigSchema)

export const RealtimeLogConfigsSchema = t.Object(
  {
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([RealtimeLogConfigListSchema, t.Unknown()])),
    IsTruncated: t.Intersect([BooleanSchema, t.Unknown()]),
    Marker: t.Intersect([StringSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { description: 'A list of real-time log configurations.' },
)

export const ListRealtimeLogConfigsResultSchema = t.Object({
  RealtimeLogConfigs: t.Optional(t.Intersect([RealtimeLogConfigsSchema, t.Unknown()])),
})

export const ResponseHeadersPolicyTypeSchema = t.UnionEnum(['managed', 'custom'], {
  default: undefined,
})

export const ResponseHeadersPolicySummarySchema = t.Object(
  {
    Type: t.Intersect([ResponseHeadersPolicyTypeSchema, t.Unknown()]),
    ResponseHeadersPolicy: t.Intersect([ResponseHeadersPolicySchema, t.Unknown()]),
  },
  { description: 'Contains a response headers policy.' },
)

export const ResponseHeadersPolicySummaryListSchema = t.Array(
  t.Intersect([ResponseHeadersPolicySummarySchema, t.Unknown()]),
)

export const ResponseHeadersPolicyListSchema = t.Object(
  {
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([ResponseHeadersPolicySummaryListSchema, t.Unknown()])),
  },
  { description: 'A list of response headers policies.' },
)

export const ListResponseHeadersPoliciesResultSchema = t.Object({
  ResponseHeadersPolicyList: t.Optional(
    t.Intersect([ResponseHeadersPolicyListSchema, t.Unknown()]),
  ),
})

export const StreamingDistributionSummarySchema = t.Object(
  {
    Id: t.Intersect([StringSchema, t.Unknown()]),
    ARN: t.Intersect([StringSchema, t.Unknown()]),
    Status: t.Intersect([StringSchema, t.Unknown()]),
    LastModifiedTime: t.Intersect([TimestampSchema, t.Unknown()]),
    DomainName: t.Intersect([StringSchema, t.Unknown()]),
    S3Origin: t.Intersect([S3OriginSchema, t.Unknown()]),
    Aliases: t.Intersect([AliasesSchema, t.Unknown()]),
    TrustedSigners: t.Intersect([TrustedSignersSchema, t.Unknown()]),
    Comment: t.Intersect([StringSchema, t.Unknown()]),
    PriceClass: t.Intersect([PriceClassSchema, t.Unknown()]),
    Enabled: t.Intersect([BooleanSchema, t.Unknown()]),
  },
  { description: 'A summary of the information for a CloudFront streaming distribution.' },
)

export const StreamingDistributionSummaryListSchema = t.Array(
  t.Intersect([StreamingDistributionSummarySchema, t.Unknown()]),
)

export const StreamingDistributionListSchema = t.Object(
  {
    Marker: t.Intersect([StringSchema, t.Unknown()]),
    NextMarker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Intersect([IntegerSchema, t.Unknown()]),
    IsTruncated: t.Intersect([BooleanSchema, t.Unknown()]),
    Quantity: t.Intersect([IntegerSchema, t.Unknown()]),
    Items: t.Optional(t.Intersect([StreamingDistributionSummaryListSchema, t.Unknown()])),
  },
  { description: 'A streaming distribution list.' },
)

export const ListStreamingDistributionsResultSchema = t.Object(
  {
    StreamingDistributionList: t.Optional(
      t.Intersect([StreamingDistributionListSchema, t.Unknown()]),
    ),
  },
  { description: 'The returned result of the corresponding request.' },
)

export const ListTagsForResourceResultSchema = t.Object(
  { Tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { description: 'The returned result of the corresponding request.' },
)

export const PublishFunctionResultSchema = t.Object({
  FunctionSummary: t.Optional(t.Intersect([FunctionSummarySchema, t.Unknown()])),
})

export const FunctionExecutionLogListSchema = t.Array(StringSchema)

export const TestResultSchema = t.Object(
  {
    FunctionSummary: t.Optional(t.Intersect([FunctionSummarySchema, t.Unknown()])),
    ComputeUtilization: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    FunctionExecutionLogs: t.Optional(t.Intersect([FunctionExecutionLogListSchema, t.Unknown()])),
    FunctionErrorMessage: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
    FunctionOutput: t.Optional(t.Intersect([SensitiveStringTypeSchema, t.Unknown()])),
  },
  {
    description:
      'Contains the result of testing a CloudFront function with <code>TestFunction</code>.',
  },
)

export const TestFunctionResultSchema = t.Object({
  TestResult: t.Optional(t.Intersect([TestResultSchema, t.Unknown()])),
})

export const TestFunctionFailedSchema = t.Unknown()

export const TagKeyListSchema = t.Array(t.Intersect([TagKeySchema, t.Unknown()]))

export const UpdateCachePolicyResultSchema = t.Object({
  CachePolicy: t.Optional(t.Intersect([CachePolicySchema, t.Unknown()])),
})

export const UpdateCloudFrontOriginAccessIdentityResultSchema = t.Object(
  {
    CloudFrontOriginAccessIdentity: t.Optional(
      t.Intersect([CloudFrontOriginAccessIdentitySchema, t.Unknown()]),
    ),
  },
  { description: 'The returned result of the corresponding request.' },
)

export const UpdateContinuousDeploymentPolicyResultSchema = t.Object({
  ContinuousDeploymentPolicy: t.Optional(
    t.Intersect([ContinuousDeploymentPolicySchema, t.Unknown()]),
  ),
})

export const UpdateDistributionResultSchema = t.Object(
  { Distribution: t.Optional(t.Intersect([DistributionSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const UpdateDistributionWithStagingConfigResultSchema = t.Object({
  Distribution: t.Optional(DistributionSchema),
})

export const UpdateFieldLevelEncryptionConfigResultSchema = t.Object({
  FieldLevelEncryption: t.Optional(t.Intersect([FieldLevelEncryptionSchema, t.Unknown()])),
})

export const UpdateFieldLevelEncryptionProfileResultSchema = t.Object({
  FieldLevelEncryptionProfile: t.Optional(
    t.Intersect([FieldLevelEncryptionProfileSchema, t.Unknown()]),
  ),
})

export const UpdateFunctionResultSchema = t.Object({
  FunctionSummary: t.Optional(t.Intersect([FunctionSummarySchema, t.Unknown()])),
})

export const UpdateKeyGroupResultSchema = t.Object({
  KeyGroup: t.Optional(t.Intersect([KeyGroupSchema, t.Unknown()])),
})

export const UpdateOriginAccessControlResultSchema = t.Object({
  OriginAccessControl: t.Optional(t.Intersect([OriginAccessControlSchema, t.Unknown()])),
})

export const UpdateOriginRequestPolicyResultSchema = t.Object({
  OriginRequestPolicy: t.Optional(t.Intersect([OriginRequestPolicySchema, t.Unknown()])),
})

export const UpdatePublicKeyResultSchema = t.Object({
  PublicKey: t.Optional(t.Intersect([PublicKeySchema, t.Unknown()])),
})

export const CannotChangeImmutablePublicKeyFieldsSchema = t.Unknown()

export const UpdateRealtimeLogConfigResultSchema = t.Object({
  RealtimeLogConfig: t.Optional(t.Intersect([RealtimeLogConfigSchema, t.Unknown()])),
})

export const UpdateResponseHeadersPolicyResultSchema = t.Object({
  ResponseHeadersPolicy: t.Optional(t.Intersect([ResponseHeadersPolicySchema, t.Unknown()])),
})

export const UpdateStreamingDistributionResultSchema = t.Object(
  { StreamingDistribution: t.Optional(t.Intersect([StreamingDistributionSchema, t.Unknown()])) },
  { description: 'The returned result of the corresponding request.' },
)

export const AssociateAliasRequestSchema = t.Object({}, { title: 'AssociateAliasRequest' })

export const CopyDistributionRequestSchema = t.Object(
  {
    CallerReference: t.Intersect([StringSchema, t.Unknown()]),
    Enabled: t.Optional(t.Intersect([BooleanSchema, t.Unknown()])),
  },
  { title: 'CopyDistributionRequest' },
)

export const CreateCachePolicyRequestSchema = t.Object(
  { CachePolicyConfig: t.Intersect([CachePolicyConfigSchema, t.Unknown()]) },
  { title: 'CreateCachePolicyRequest' },
)

export const CreateCloudFrontOriginAccessIdentityRequestSchema = t.Object(
  {
    CloudFrontOriginAccessIdentityConfig: t.Intersect([
      CloudFrontOriginAccessIdentityConfigSchema,
      t.Unknown(),
    ]),
  },
  {
    title: 'CreateCloudFrontOriginAccessIdentityRequest',
    description:
      'The request to create a new origin access identity (OAI). An origin access identity is a special CloudFront user that you can associate with Amazon S3 origins, so that you can secure all or just some of your Amazon S3 content. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/private-content-restricting-access-to-s3.html"> Restricting Access to Amazon S3 Content by Using an Origin Access Identity</a> in the <i>Amazon CloudFront Developer Guide</i>.',
  },
)

export const CreateContinuousDeploymentPolicyRequestSchema = t.Object(
  {
    ContinuousDeploymentPolicyConfig: t.Intersect([
      ContinuousDeploymentPolicyConfigSchema,
      t.Unknown(),
    ]),
  },
  { title: 'CreateContinuousDeploymentPolicyRequest' },
)

export const CreateDistributionRequestSchema = t.Object(
  { DistributionConfig: t.Intersect([DistributionConfigSchema, t.Unknown()]) },
  { title: 'CreateDistributionRequest', description: 'The request to create a new distribution.' },
)

export const DistributionConfigWithTagsSchema = t.Object(
  {
    DistributionConfig: t.Intersect([DistributionConfigSchema, t.Unknown()]),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  {
    description:
      'A distribution Configuration and a list of tags to be associated with the distribution.',
  },
)

export const CreateDistributionWithTagsRequestSchema = t.Object(
  { DistributionConfigWithTags: t.Intersect([DistributionConfigWithTagsSchema, t.Unknown()]) },
  {
    title: 'CreateDistributionWithTagsRequest',
    description: 'The request to create a new distribution with tags.',
  },
)

export const CreateFieldLevelEncryptionConfigRequestSchema = t.Object(
  { FieldLevelEncryptionConfig: t.Intersect([FieldLevelEncryptionConfigSchema, t.Unknown()]) },
  { title: 'CreateFieldLevelEncryptionConfigRequest' },
)

export const CreateFieldLevelEncryptionProfileRequestSchema = t.Object(
  {
    FieldLevelEncryptionProfileConfig: t.Intersect([
      FieldLevelEncryptionProfileConfigSchema,
      t.Unknown(),
    ]),
  },
  { title: 'CreateFieldLevelEncryptionProfileRequest' },
)

export const CreateFunctionRequestSchema = t.Object(
  {
    Name: t.Intersect([FunctionNameSchema, t.Unknown()]),
    FunctionConfig: t.Intersect([FunctionConfigSchema, t.Unknown()]),
    FunctionCode: t.Intersect([FunctionBlobSchema, t.Unknown()]),
  },
  { title: 'CreateFunctionRequest' },
)

export const CreateInvalidationRequestSchema = t.Object(
  { InvalidationBatch: t.Intersect([InvalidationBatchSchema, t.Unknown()]) },
  { title: 'CreateInvalidationRequest', description: 'The request to create an invalidation.' },
)

export const CreateKeyGroupRequestSchema = t.Object(
  { KeyGroupConfig: t.Intersect([KeyGroupConfigSchema, t.Unknown()]) },
  { title: 'CreateKeyGroupRequest' },
)

export const CreateMonitoringSubscriptionRequestSchema = t.Object(
  { MonitoringSubscription: t.Intersect([MonitoringSubscriptionSchema, t.Unknown()]) },
  { title: 'CreateMonitoringSubscriptionRequest' },
)

export const CreateOriginAccessControlRequestSchema = t.Object(
  { OriginAccessControlConfig: t.Intersect([OriginAccessControlConfigSchema, t.Unknown()]) },
  { title: 'CreateOriginAccessControlRequest' },
)

export const CreateOriginRequestPolicyRequestSchema = t.Object(
  { OriginRequestPolicyConfig: t.Intersect([OriginRequestPolicyConfigSchema, t.Unknown()]) },
  { title: 'CreateOriginRequestPolicyRequest' },
)

export const CreatePublicKeyRequestSchema = t.Object(
  { PublicKeyConfig: t.Intersect([PublicKeyConfigSchema, t.Unknown()]) },
  { title: 'CreatePublicKeyRequest' },
)

export const CreateRealtimeLogConfigRequestSchema = t.Object(
  {
    EndPoints: t.Intersect([EndPointListSchema, t.Unknown()]),
    Fields: t.Intersect([FieldListSchema, t.Unknown()]),
    Name: t.Intersect([StringSchema, t.Unknown()]),
    SamplingRate: t.Intersect([LongSchema, t.Unknown()]),
  },
  { title: 'CreateRealtimeLogConfigRequest' },
)

export const CreateResponseHeadersPolicyRequestSchema = t.Object(
  { ResponseHeadersPolicyConfig: t.Intersect([ResponseHeadersPolicyConfigSchema, t.Unknown()]) },
  { title: 'CreateResponseHeadersPolicyRequest' },
)

export const CreateStreamingDistributionRequestSchema = t.Object(
  { StreamingDistributionConfig: t.Intersect([StreamingDistributionConfigSchema, t.Unknown()]) },
  {
    title: 'CreateStreamingDistributionRequest',
    description: 'The request to create a new streaming distribution.',
  },
)

export const StreamingDistributionConfigWithTagsSchema = t.Object(
  {
    StreamingDistributionConfig: t.Intersect([StreamingDistributionConfigSchema, t.Unknown()]),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  {
    description:
      'A streaming distribution Configuration and a list of tags to be associated with the streaming distribution.',
  },
)

export const CreateStreamingDistributionWithTagsRequestSchema = t.Object(
  {
    StreamingDistributionConfigWithTags: t.Intersect([
      StreamingDistributionConfigWithTagsSchema,
      t.Unknown(),
    ]),
  },
  {
    title: 'CreateStreamingDistributionWithTagsRequest',
    description: 'The request to create a new streaming distribution with tags.',
  },
)

export const DeleteCachePolicyRequestSchema = t.Object({}, { title: 'DeleteCachePolicyRequest' })

export const DeleteCloudFrontOriginAccessIdentityRequestSchema = t.Object(
  {},
  {
    title: 'DeleteCloudFrontOriginAccessIdentityRequest',
    description: 'Deletes a origin access identity.',
  },
)

export const DeleteContinuousDeploymentPolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteContinuousDeploymentPolicyRequest' },
)

export const DeleteDistributionRequestSchema = t.Object(
  {},
  {
    title: 'DeleteDistributionRequest',
    description:
      '<p>This action deletes a web distribution. To delete a web distribution using the CloudFront API, perform the following steps.</p> <p> <b>To delete a web distribution using the CloudFront API:</b> </p> <ol> <li> <p>Disable the web distribution</p> </li> <li> <p>Submit a <code>GET Distribution Config</code> request to get the current configuration and the <code>Etag</code> header for the distribution.</p> </li> <li> <p>Update the XML document that was returned in the response to your <code>GET Distribution Config</code> request to change the value of <code>Enabled</code> to <code>false</code>.</p> </li> <li> <p>Submit a <code>PUT Distribution Config</code> request to update the configuration for your distribution. In the request body, include the XML document that you updated in Step 3. Set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Distribution Config</code> request in Step 2.</p> </li> <li> <p>Review the response to the <code>PUT Distribution Config</code> request to confirm that the distribution was successfully disabled.</p> </li> <li> <p>Submit a <code>GET Distribution</code> request to confirm that your changes have propagated. When propagation is complete, the value of <code>Status</code> is <code>Deployed</code>.</p> </li> <li> <p>Submit a <code>DELETE Distribution</code> request. Set the value of the HTTP <code>If-Match</code> header to the value of the <code>ETag</code> header that CloudFront returned when you submitted the <code>GET Distribution Config</code> request in Step 6.</p> </li> <li> <p>Review the response to your <code>DELETE Distribution</code> request to confirm that the distribution was successfully deleted.</p> </li> </ol> <p>For information about deleting a distribution using the CloudFront console, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HowToDeleteDistribution.html">Deleting a Distribution</a> in the <i>Amazon CloudFront Developer Guide</i>.</p>',
  },
)

export const DeleteFieldLevelEncryptionConfigRequestSchema = t.Object(
  {},
  { title: 'DeleteFieldLevelEncryptionConfigRequest' },
)

export const DeleteFieldLevelEncryptionProfileRequestSchema = t.Object(
  {},
  { title: 'DeleteFieldLevelEncryptionProfileRequest' },
)

export const DeleteFunctionRequestSchema = t.Object({}, { title: 'DeleteFunctionRequest' })

export const DeleteKeyGroupRequestSchema = t.Object({}, { title: 'DeleteKeyGroupRequest' })

export const DeleteMonitoringSubscriptionRequestSchema = t.Object(
  {},
  { title: 'DeleteMonitoringSubscriptionRequest' },
)

export const DeleteOriginAccessControlRequestSchema = t.Object(
  {},
  { title: 'DeleteOriginAccessControlRequest' },
)

export const DeleteOriginRequestPolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteOriginRequestPolicyRequest' },
)

export const DeletePublicKeyRequestSchema = t.Object({}, { title: 'DeletePublicKeyRequest' })

export const DeleteRealtimeLogConfigRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'DeleteRealtimeLogConfigRequest' },
)

export const DeleteResponseHeadersPolicyRequestSchema = t.Object(
  {},
  { title: 'DeleteResponseHeadersPolicyRequest' },
)

export const DeleteStreamingDistributionRequestSchema = t.Object(
  {},
  {
    title: 'DeleteStreamingDistributionRequest',
    description: 'The request to delete a streaming distribution.',
  },
)

export const DescribeFunctionRequestSchema = t.Object({}, { title: 'DescribeFunctionRequest' })

export const FunctionEventObjectSchema = t.String({ maxLength: 40960 })

export const GetCachePolicyConfigRequestSchema = t.Object(
  {},
  { title: 'GetCachePolicyConfigRequest' },
)

export const GetCachePolicyRequestSchema = t.Object({}, { title: 'GetCachePolicyRequest' })

export const GetCloudFrontOriginAccessIdentityConfigRequestSchema = t.Object(
  {},
  {
    title: 'GetCloudFrontOriginAccessIdentityConfigRequest',
    description:
      'The origin access identity\'s configuration information. For more information, see <a href="https://docs.aws.amazon.com/cloudfront/latest/APIReference/API_CloudFrontOriginAccessIdentityConfig.html">CloudFrontOriginAccessIdentityConfig</a>.',
  },
)

export const GetCloudFrontOriginAccessIdentityRequestSchema = t.Object(
  {},
  {
    title: 'GetCloudFrontOriginAccessIdentityRequest',
    description: "The request to get an origin access identity's information.",
  },
)

export const GetContinuousDeploymentPolicyConfigRequestSchema = t.Object(
  {},
  { title: 'GetContinuousDeploymentPolicyConfigRequest' },
)

export const GetContinuousDeploymentPolicyRequestSchema = t.Object(
  {},
  { title: 'GetContinuousDeploymentPolicyRequest' },
)

export const GetDistributionConfigRequestSchema = t.Object(
  {},
  {
    title: 'GetDistributionConfigRequest',
    description: 'The request to get a distribution configuration.',
  },
)

export const GetDistributionRequestSchema = t.Object(
  {},
  {
    title: 'GetDistributionRequest',
    description: "The request to get a distribution's information.",
  },
)

export const GetFieldLevelEncryptionConfigRequestSchema = t.Object(
  {},
  { title: 'GetFieldLevelEncryptionConfigRequest' },
)

export const GetFieldLevelEncryptionProfileConfigRequestSchema = t.Object(
  {},
  { title: 'GetFieldLevelEncryptionProfileConfigRequest' },
)

export const GetFieldLevelEncryptionProfileRequestSchema = t.Object(
  {},
  { title: 'GetFieldLevelEncryptionProfileRequest' },
)

export const GetFieldLevelEncryptionRequestSchema = t.Object(
  {},
  { title: 'GetFieldLevelEncryptionRequest' },
)

export const GetFunctionRequestSchema = t.Object({}, { title: 'GetFunctionRequest' })

export const GetInvalidationRequestSchema = t.Object(
  {},
  {
    title: 'GetInvalidationRequest',
    description: "The request to get an invalidation's information.",
  },
)

export const GetKeyGroupConfigRequestSchema = t.Object({}, { title: 'GetKeyGroupConfigRequest' })

export const GetKeyGroupRequestSchema = t.Object({}, { title: 'GetKeyGroupRequest' })

export const GetMonitoringSubscriptionRequestSchema = t.Object(
  {},
  { title: 'GetMonitoringSubscriptionRequest' },
)

export const GetOriginAccessControlConfigRequestSchema = t.Object(
  {},
  { title: 'GetOriginAccessControlConfigRequest' },
)

export const GetOriginAccessControlRequestSchema = t.Object(
  {},
  { title: 'GetOriginAccessControlRequest' },
)

export const GetOriginRequestPolicyConfigRequestSchema = t.Object(
  {},
  { title: 'GetOriginRequestPolicyConfigRequest' },
)

export const GetOriginRequestPolicyRequestSchema = t.Object(
  {},
  { title: 'GetOriginRequestPolicyRequest' },
)

export const GetPublicKeyConfigRequestSchema = t.Object({}, { title: 'GetPublicKeyConfigRequest' })

export const GetPublicKeyRequestSchema = t.Object({}, { title: 'GetPublicKeyRequest' })

export const GetRealtimeLogConfigRequestSchema = t.Object(
  {
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'GetRealtimeLogConfigRequest' },
)

export const GetResponseHeadersPolicyConfigRequestSchema = t.Object(
  {},
  { title: 'GetResponseHeadersPolicyConfigRequest' },
)

export const GetResponseHeadersPolicyRequestSchema = t.Object(
  {},
  { title: 'GetResponseHeadersPolicyRequest' },
)

export const GetStreamingDistributionConfigRequestSchema = t.Object(
  {},
  {
    title: 'GetStreamingDistributionConfigRequest',
    description: 'To request to get a streaming distribution configuration.',
  },
)

export const GetStreamingDistributionRequestSchema = t.Object(
  {},
  {
    title: 'GetStreamingDistributionRequest',
    description: "The request to get a streaming distribution's information.",
  },
)

export const ListCachePoliciesRequestSchema = t.Object({}, { title: 'ListCachePoliciesRequest' })

export const ListCloudFrontOriginAccessIdentitiesRequestSchema = t.Object(
  {},
  {
    title: 'ListCloudFrontOriginAccessIdentitiesRequest',
    description: 'The request to list origin access identities.',
  },
)

export const DistributionIdStringSchema = t.String({ maxLength: 25 })

export const AliasStringSchema = t.String({ maxLength: 253 })

export const ListConflictingAliasesMaxItemsIntegerSchema = t.Integer({ maximum: 100 })

export const ListConflictingAliasesRequestSchema = t.Object(
  {},
  { title: 'ListConflictingAliasesRequest' },
)

export const ListContinuousDeploymentPoliciesRequestSchema = t.Object(
  {},
  { title: 'ListContinuousDeploymentPoliciesRequest' },
)

export const ListDistributionsByCachePolicyIdRequestSchema = t.Object(
  {},
  { title: 'ListDistributionsByCachePolicyIdRequest' },
)

export const ListDistributionsByKeyGroupRequestSchema = t.Object(
  {},
  { title: 'ListDistributionsByKeyGroupRequest' },
)

export const ListDistributionsByOriginRequestPolicyIdRequestSchema = t.Object(
  {},
  { title: 'ListDistributionsByOriginRequestPolicyIdRequest' },
)

export const ListDistributionsByRealtimeLogConfigRequestSchema = t.Object(
  {
    Marker: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    MaxItems: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RealtimeLogConfigName: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    RealtimeLogConfigArn: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
  },
  { title: 'ListDistributionsByRealtimeLogConfigRequest' },
)

export const ListDistributionsByResponseHeadersPolicyIdRequestSchema = t.Object(
  {},
  { title: 'ListDistributionsByResponseHeadersPolicyIdRequest' },
)

export const ListDistributionsByWebACLIdRequestSchema = t.Object(
  {},
  {
    title: 'ListDistributionsByWebACLIdRequest',
    description:
      'The request to list distributions that are associated with a specified WAF web ACL.',
  },
)

export const ListDistributionsRequestSchema = t.Object(
  {},
  { title: 'ListDistributionsRequest', description: 'The request to list your distributions.' },
)

export const ListFieldLevelEncryptionConfigsRequestSchema = t.Object(
  {},
  { title: 'ListFieldLevelEncryptionConfigsRequest' },
)

export const ListFieldLevelEncryptionProfilesRequestSchema = t.Object(
  {},
  { title: 'ListFieldLevelEncryptionProfilesRequest' },
)

export const ListFunctionsRequestSchema = t.Object({}, { title: 'ListFunctionsRequest' })

export const ListInvalidationsRequestSchema = t.Object(
  {},
  { title: 'ListInvalidationsRequest', description: 'The request to list invalidations.' },
)

export const ListKeyGroupsRequestSchema = t.Object({}, { title: 'ListKeyGroupsRequest' })

export const ListOriginAccessControlsRequestSchema = t.Object(
  {},
  { title: 'ListOriginAccessControlsRequest' },
)

export const ListOriginRequestPoliciesRequestSchema = t.Object(
  {},
  { title: 'ListOriginRequestPoliciesRequest' },
)

export const ListPublicKeysRequestSchema = t.Object({}, { title: 'ListPublicKeysRequest' })

export const ListRealtimeLogConfigsRequestSchema = t.Object(
  {},
  { title: 'ListRealtimeLogConfigsRequest' },
)

export const ListResponseHeadersPoliciesRequestSchema = t.Object(
  {},
  { title: 'ListResponseHeadersPoliciesRequest' },
)

export const ListStreamingDistributionsRequestSchema = t.Object(
  {},
  {
    title: 'ListStreamingDistributionsRequest',
    description: 'The request to list your streaming distributions.',
  },
)

export const ResourceARNSchema = t.String({ pattern: 'arn:aws(-cn)?:cloudfront::[0-9]+:.*' })

export const ListTagsForResourceRequestSchema = t.Object(
  {},
  {
    title: 'ListTagsForResourceRequest',
    description: 'The request to list tags for a CloudFront resource.',
  },
)

export const PublishFunctionRequestSchema = t.Object({}, { title: 'PublishFunctionRequest' })

export const TagKeysSchema = t.Object(
  { Items: t.Optional(t.Intersect([TagKeyListSchema, t.Unknown()])) },
  { description: 'A complex type that contains zero or more <code>Tag</code> elements.' },
)

export const TagResourceRequestSchema = t.Object(
  { Tags: t.Intersect([TagsSchema, t.Unknown()]) },
  { title: 'TagResourceRequest', description: 'The request to add tags to a CloudFront resource.' },
)

export const TestFunctionRequestSchema = t.Object(
  {
    Stage: t.Optional(t.Intersect([FunctionStageSchema, t.Unknown()])),
    EventObject: t.Intersect([FunctionEventObjectSchema, t.Unknown()]),
  },
  { title: 'TestFunctionRequest' },
)

export const UntagResourceRequestSchema = t.Object(
  { TagKeys: t.Intersect([TagKeysSchema, t.Unknown()]) },
  {
    title: 'UntagResourceRequest',
    description: 'The request to remove tags from a CloudFront resource.',
  },
)

export const UpdateCachePolicyRequestSchema = t.Object(
  { CachePolicyConfig: t.Intersect([CachePolicyConfigSchema, t.Unknown()]) },
  { title: 'UpdateCachePolicyRequest' },
)

export const UpdateCloudFrontOriginAccessIdentityRequestSchema = t.Object(
  {
    CloudFrontOriginAccessIdentityConfig: t.Intersect([
      CloudFrontOriginAccessIdentityConfigSchema,
      t.Unknown(),
    ]),
  },
  {
    title: 'UpdateCloudFrontOriginAccessIdentityRequest',
    description: 'The request to update an origin access identity.',
  },
)

export const UpdateContinuousDeploymentPolicyRequestSchema = t.Object(
  {
    ContinuousDeploymentPolicyConfig: t.Intersect([
      ContinuousDeploymentPolicyConfigSchema,
      t.Unknown(),
    ]),
  },
  { title: 'UpdateContinuousDeploymentPolicyRequest' },
)

export const UpdateDistributionRequestSchema = t.Object(
  { DistributionConfig: t.Intersect([DistributionConfigSchema, t.Unknown()]) },
  { title: 'UpdateDistributionRequest', description: 'The request to update a distribution.' },
)

export const UpdateDistributionWithStagingConfigRequestSchema = t.Object(
  {},
  { title: 'UpdateDistributionWithStagingConfigRequest' },
)

export const UpdateFieldLevelEncryptionConfigRequestSchema = t.Object(
  { FieldLevelEncryptionConfig: t.Intersect([FieldLevelEncryptionConfigSchema, t.Unknown()]) },
  { title: 'UpdateFieldLevelEncryptionConfigRequest' },
)

export const UpdateFieldLevelEncryptionProfileRequestSchema = t.Object(
  {
    FieldLevelEncryptionProfileConfig: t.Intersect([
      FieldLevelEncryptionProfileConfigSchema,
      t.Unknown(),
    ]),
  },
  { title: 'UpdateFieldLevelEncryptionProfileRequest' },
)

export const UpdateFunctionRequestSchema = t.Object(
  {
    FunctionConfig: t.Intersect([FunctionConfigSchema, t.Unknown()]),
    FunctionCode: t.Intersect([FunctionBlobSchema, t.Unknown()]),
  },
  { title: 'UpdateFunctionRequest' },
)

export const UpdateKeyGroupRequestSchema = t.Object(
  { KeyGroupConfig: t.Intersect([KeyGroupConfigSchema, t.Unknown()]) },
  { title: 'UpdateKeyGroupRequest' },
)

export const UpdateOriginAccessControlRequestSchema = t.Object(
  { OriginAccessControlConfig: t.Intersect([OriginAccessControlConfigSchema, t.Unknown()]) },
  { title: 'UpdateOriginAccessControlRequest' },
)

export const UpdateOriginRequestPolicyRequestSchema = t.Object(
  { OriginRequestPolicyConfig: t.Intersect([OriginRequestPolicyConfigSchema, t.Unknown()]) },
  { title: 'UpdateOriginRequestPolicyRequest' },
)

export const UpdatePublicKeyRequestSchema = t.Object(
  { PublicKeyConfig: t.Intersect([PublicKeyConfigSchema, t.Unknown()]) },
  { title: 'UpdatePublicKeyRequest' },
)

export const UpdateRealtimeLogConfigRequestSchema = t.Object(
  {
    EndPoints: t.Optional(t.Intersect([EndPointListSchema, t.Unknown()])),
    Fields: t.Optional(t.Intersect([FieldListSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    ARN: t.Optional(t.Intersect([StringSchema, t.Unknown()])),
    SamplingRate: t.Optional(t.Intersect([LongSchema, t.Unknown()])),
  },
  { title: 'UpdateRealtimeLogConfigRequest' },
)

export const UpdateResponseHeadersPolicyRequestSchema = t.Object(
  { ResponseHeadersPolicyConfig: t.Intersect([ResponseHeadersPolicyConfigSchema, t.Unknown()]) },
  { title: 'UpdateResponseHeadersPolicyRequest' },
)

export const UpdateStreamingDistributionRequestSchema = t.Object(
  { StreamingDistributionConfig: t.Intersect([StreamingDistributionConfigSchema, t.Unknown()]) },
  {
    title: 'UpdateStreamingDistributionRequest',
    description: 'The request to update a streaming distribution.',
  },
)
