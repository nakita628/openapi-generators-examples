import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ResourceIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
)

export type ResourceId = typeof ResourceIdSchema.infer

export const ChangeStatusSchema = type("'PENDING' | 'INSYNC'")

export type ChangeStatus = typeof ChangeStatusSchema.infer

export const TimeStampSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type TimeStamp = typeof TimeStampSchema.infer

export const ResourceDescriptionSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type ResourceDescription = typeof ResourceDescriptionSchema.infer

export const ChangeInfoSchema = type({
  Id: type(ResourceIdSchema).and(
    type('unknown').describe(
      'This element contains an ID that you use when performing a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetChange.html">GetChange</a> action to get detailed information about the change.',
    ),
  ),
  Status: type(ChangeStatusSchema).and(
    type('unknown').describe(
      'The current state of the request. <code>PENDING</code> indicates that this request has not yet been applied to all Amazon Route 53 DNS servers.',
    ),
  ),
  SubmittedAt: type(TimeStampSchema).and(
    type('unknown').describe(
      'The date and time that the change request was submitted in <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a> and Coordinated Universal Time (UTC). For example, the value <code>2017-03-27T17:48:16.751Z</code> represents March 27, 2017 at 17:48:16.751 UTC.',
    ),
  ),
  'Comment?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('A comment you can provide.'),
  ),
}).describe(
  'A complex type that describes change information about changes made to your hosted zone.',
)

export type ChangeInfo = typeof ChangeInfoSchema.infer

export const ActivateKeySigningKeyResponseSchema = type({ ChangeInfo: ChangeInfoSchema })

export type ActivateKeySigningKeyResponse = typeof ActivateKeySigningKeyResponseSchema.infer

export const ConcurrentModificationSchema = type('unknown')

export type ConcurrentModification = typeof ConcurrentModificationSchema.infer

export const NoSuchKeySigningKeySchema = type('unknown')

export type NoSuchKeySigningKey = typeof NoSuchKeySigningKeySchema.infer

export const InvalidKeySigningKeyStatusSchema = type('unknown')

export type InvalidKeySigningKeyStatus = typeof InvalidKeySigningKeyStatusSchema.infer

export const InvalidSigningStatusSchema = type('unknown')

export type InvalidSigningStatus = typeof InvalidSigningStatusSchema.infer

export const InvalidKMSArnSchema = type('unknown')

export type InvalidKMSArn = typeof InvalidKMSArnSchema.infer

export const InvalidInputSchema = type('unknown')

export type InvalidInput = typeof InvalidInputSchema.infer

export const AssociateVPCWithHostedZoneResponseSchema = type({
  ChangeInfo: type(ChangeInfoSchema).and(
    type('unknown').describe('A complex type that describes the changes made to your hosted zone.'),
  ),
}).describe(
  'A complex type that contains the response information for the <code>AssociateVPCWithHostedZone</code> request.',
)

export type AssociateVPCWithHostedZoneResponse =
  typeof AssociateVPCWithHostedZoneResponseSchema.infer

export const VPCRegionSchema = type.enumerated(
  'us-east-1',
  'us-east-2',
  'us-west-1',
  'us-west-2',
  'eu-west-1',
  'eu-west-2',
  'eu-west-3',
  'eu-central-1',
  'eu-central-2',
  'ap-east-1',
  'me-south-1',
  'us-gov-west-1',
  'us-gov-east-1',
  'us-iso-east-1',
  'us-iso-west-1',
  'us-isob-east-1',
  'me-central-1',
  'ap-southeast-1',
  'ap-southeast-2',
  'ap-southeast-3',
  'ap-south-1',
  'ap-south-2',
  'ap-northeast-1',
  'ap-northeast-2',
  'ap-northeast-3',
  'eu-north-1',
  'sa-east-1',
  'ca-central-1',
  'cn-north-1',
  'af-south-1',
  'eu-south-1',
  'eu-south-2',
  'ap-southeast-4',
  'il-central-1',
)

export type VPCRegion = typeof VPCRegionSchema.infer

export const VPCIdSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
  .describe('(Private hosted zones only) The ID of an Amazon VPC. ')

export type VPCId = typeof VPCIdSchema.infer

export const NoSuchHostedZoneSchema = type('unknown')

export type NoSuchHostedZone = typeof NoSuchHostedZoneSchema.infer

export const NotAuthorizedExceptionSchema = type('unknown')

export type NotAuthorizedException = typeof NotAuthorizedExceptionSchema.infer

export const InvalidVPCIdSchema = type('unknown')

export type InvalidVPCId = typeof InvalidVPCIdSchema.infer

export const PublicZoneVPCAssociationSchema = type('unknown')

export type PublicZoneVPCAssociation = typeof PublicZoneVPCAssociationSchema.infer

export const ConflictingDomainExistsSchema = type('unknown')

export type ConflictingDomainExists = typeof ConflictingDomainExistsSchema.infer

export const LimitsExceededSchema = type('unknown')

export type LimitsExceeded = typeof LimitsExceededSchema.infer

export const PriorRequestNotCompleteSchema = type('unknown')

export type PriorRequestNotComplete = typeof PriorRequestNotCompleteSchema.infer

export const ChangeIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 6500 || ctx.mustBe('at most 6500 characters'))

export type ChangeId = typeof ChangeIdSchema.infer

export const ChangeCidrCollectionResponseSchema = type({
  Id: type(ChangeIdSchema).and(
    type('unknown').describe(
      'The ID that is returned by <code>ChangeCidrCollection</code>. You can use it as input to <code>GetChange</code> to see if a CIDR collection change has propagated or not.',
    ),
  ),
})

export type ChangeCidrCollectionResponse = typeof ChangeCidrCollectionResponseSchema.infer

export const CidrLocationNameDefaultNotAllowedSchema = type('string')
  .and(/[0-9A-Za-z_\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))

export type CidrLocationNameDefaultNotAllowed = typeof CidrLocationNameDefaultNotAllowedSchema.infer

export const CidrCollectionChangeActionSchema = type("'PUT' | 'DELETE_IF_EXISTS'")

export type CidrCollectionChangeAction = typeof CidrCollectionChangeActionSchema.infer

export const CidrSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))

export type Cidr = typeof CidrSchema.infer

export const CidrListSchema = type(type(type(CidrSchema).and('unknown')).array()).and(
  type('1 <= unknown[] <= 1000'),
)

export type CidrList = typeof CidrListSchema.infer

export const CidrCollectionChangeSchema = type({
  LocationName: type(CidrLocationNameDefaultNotAllowedSchema).and(
    type('unknown').describe('Name of the location that is associated with the CIDR collection.'),
  ),
  Action: type(CidrCollectionChangeActionSchema).and(
    type('unknown').describe('CIDR collection change action. '),
  ),
  CidrList: type(CidrListSchema).and(type('unknown').describe('List of CIDR blocks.')),
}).describe('A complex type that contains information about the CIDR collection change.')

export type CidrCollectionChange = typeof CidrCollectionChangeSchema.infer

export const NoSuchCidrCollectionExceptionSchema = type('unknown')

export type NoSuchCidrCollectionException = typeof NoSuchCidrCollectionExceptionSchema.infer

export const CidrCollectionVersionMismatchExceptionSchema = type('unknown')

export type CidrCollectionVersionMismatchException =
  typeof CidrCollectionVersionMismatchExceptionSchema.infer

export const CidrBlockInUseExceptionSchema = type('unknown')

export type CidrBlockInUseException = typeof CidrBlockInUseExceptionSchema.infer

export const ChangeResourceRecordSetsResponseSchema = type({
  ChangeInfo: type(ChangeInfoSchema).and(
    type('unknown').describe(
      '<p>A complex type that contains information about changes made to your hosted zone.</p> <p>This element contains an ID that you use when performing a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetChange.html">GetChange</a> action to get detailed information about the change.</p>',
    ),
  ),
}).describe('A complex type containing the response for the request.')

export type ChangeResourceRecordSetsResponse = typeof ChangeResourceRecordSetsResponseSchema.infer

export const ChangeActionSchema = type("'CREATE' | 'DELETE' | 'UPSERT'")

export type ChangeAction = typeof ChangeActionSchema.infer

export const DNSNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type DNSName = typeof DNSNameSchema.infer

export const RRTypeSchema = type(
  "'SOA' | 'A' | 'TXT' | 'NS' | 'CNAME' | 'MX' | 'NAPTR' | 'PTR' | 'SRV' | 'SPF' | 'AAAA' | 'CAA' | 'DS'",
)

export type RRType = typeof RRTypeSchema.infer

export const ResourceRecordSetIdentifierSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type ResourceRecordSetIdentifier = typeof ResourceRecordSetIdentifierSchema.infer

export const ResourceRecordSetWeightSchema = type('number.integer >= 0 & number.integer <= 255')

export type ResourceRecordSetWeight = typeof ResourceRecordSetWeightSchema.infer

export const ResourceRecordSetRegionSchema = type.enumerated(
  'us-east-1',
  'us-east-2',
  'us-west-1',
  'us-west-2',
  'ca-central-1',
  'eu-west-1',
  'eu-west-2',
  'eu-west-3',
  'eu-central-1',
  'eu-central-2',
  'ap-southeast-1',
  'ap-southeast-2',
  'ap-southeast-3',
  'ap-northeast-1',
  'ap-northeast-2',
  'ap-northeast-3',
  'eu-north-1',
  'sa-east-1',
  'cn-north-1',
  'cn-northwest-1',
  'ap-east-1',
  'me-south-1',
  'me-central-1',
  'ap-south-1',
  'ap-south-2',
  'af-south-1',
  'eu-south-1',
  'eu-south-2',
  'ap-southeast-4',
  'il-central-1',
)

export type ResourceRecordSetRegion = typeof ResourceRecordSetRegionSchema.infer

export const GeoLocationContinentCodeSchema = type('string').narrow(
  (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
)

export type GeoLocationContinentCode = typeof GeoLocationContinentCodeSchema.infer

export const GeoLocationCountryCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))

export type GeoLocationCountryCode = typeof GeoLocationCountryCodeSchema.infer

export const GeoLocationSubdivisionCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))

export type GeoLocationSubdivisionCode = typeof GeoLocationSubdivisionCodeSchema.infer

export const GeoLocationSchema = type({
  'ContinentCode?': type(GeoLocationContinentCodeSchema).and(
    type('unknown').describe(
      '<p>The two-letter code for the continent.</p> <p>Amazon Route 53 supports the following continent codes:</p> <ul> <li> <p> <b>AF</b>: Africa</p> </li> <li> <p> <b>AN</b>: Antarctica</p> </li> <li> <p> <b>AS</b>: Asia</p> </li> <li> <p> <b>EU</b>: Europe</p> </li> <li> <p> <b>OC</b>: Oceania</p> </li> <li> <p> <b>NA</b>: North America</p> </li> <li> <p> <b>SA</b>: South America</p> </li> </ul> <p>Constraint: Specifying <code>ContinentCode</code> with either <code>CountryCode</code> or <code>SubdivisionCode</code> returns an <code>InvalidInput</code> error.</p>',
    ),
  ),
  'CountryCode?': type(GeoLocationCountryCodeSchema).and(
    type('unknown').describe(
      '<p>For geolocation resource record sets, the two-letter code for a country.</p> <p>Amazon Route 53 uses the two-letter country codes that are specified in <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO standard 3166-1 alpha-2</a>.</p>',
    ),
  ),
  'SubdivisionCode?': type(GeoLocationSubdivisionCodeSchema).and(
    type('unknown').describe(
      '<p>For geolocation resource record sets, the two-letter code for a state of the United States. Route 53 doesn\'t support any other values for <code>SubdivisionCode</code>. For a list of state abbreviations, see <a href="https://pe.usps.com/text/pub28/28apb.htm">Appendix B: Two–Letter State and Possession Abbreviations</a> on the United States Postal Service website. </p> <p>If you specify <code>subdivisioncode</code>, you must also specify <code>US</code> for <code>CountryCode</code>. </p>',
    ),
  ),
}).describe('A complex type that contains information about a geographic location.')

export type GeoLocation = typeof GeoLocationSchema.infer

export const ResourceRecordSetFailoverSchema = type("'PRIMARY' | 'SECONDARY'")

export type ResourceRecordSetFailover = typeof ResourceRecordSetFailoverSchema.infer

export const ResourceRecordSetMultiValueAnswerSchema = type('boolean')

export type ResourceRecordSetMultiValueAnswer = typeof ResourceRecordSetMultiValueAnswerSchema.infer

export const TTLSchema = type('number.integer >= 0 & number.integer <= 2147483647')

export type TTL = typeof TTLSchema.infer

export const RDataSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
)

export type RData = typeof RDataSchema.infer

export const ResourceRecordSchema = type({
  Value: type(RDataSchema).and(
    type('unknown').describe(
      '<p>The current or new DNS record value, not to exceed 4,000 characters. In the case of a <code>DELETE</code> action, if the current value does not match the actual value, an error is returned. For descriptions about how to format <code>Value</code> for different record types, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html">Supported DNS Resource Record Types</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>You can specify more than one value for all record types except <code>CNAME</code> and <code>SOA</code>. </p> <note> <p>If you\'re creating an alias resource record set, omit <code>Value</code>.</p> </note>',
    ),
  ),
}).describe(
  "<p>Information specific to the resource record.</p> <note> <p>If you're creating an alias resource record set, omit <code>ResourceRecord</code>.</p> </note>",
)

export type ResourceRecord = typeof ResourceRecordSchema.infer

export const ResourceRecordsSchema = type(
  type(type(ResourceRecordSchema).and('unknown')).array(),
).and(type('unknown[] >= 1'))

export type ResourceRecords = typeof ResourceRecordsSchema.infer

export const AliasHealthEnabledSchema = type('boolean')

export type AliasHealthEnabled = typeof AliasHealthEnabledSchema.infer

export const AliasTargetSchema = type({
  HostedZoneId: type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p> <i>Alias resource records sets only</i>: The value used depends on where you want to route traffic:</p> <dl> <dt>Amazon API Gateway custom regional APIs and edge-optimized APIs</dt> <dd> <p>Specify the hosted zone ID for your API. You can get the applicable value using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/apigateway/get-domain-names.html">get-domain-names</a>:</p> <ul> <li> <p>For regional APIs, specify the value of <code>regionalHostedZoneId</code>.</p> </li> <li> <p>For edge-optimized APIs, specify the value of <code>distributionHostedZoneId</code>.</p> </li> </ul> </dd> <dt>Amazon Virtual Private Cloud interface VPC endpoint</dt> <dd> <p>Specify the hosted zone ID for your interface endpoint. You can get the value of <code>HostedZoneId</code> using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpc-endpoints.html">describe-vpc-endpoints</a>.</p> </dd> <dt>CloudFront distribution</dt> <dd> <p>Specify <code>Z2FDTNDATAQYW2</code>.</p> <note> <p>Alias resource record sets for CloudFront can\'t be created in a private zone.</p> </note> </dd> <dt>Elastic Beanstalk environment</dt> <dd> <p>Specify the hosted zone ID for the region that you created the environment in. The environment must have a regionalized subdomain. For a list of regions and the corresponding hosted zone IDs, see <a href="https://docs.aws.amazon.com/general/latest/gr/elasticbeanstalk.html">Elastic Beanstalk endpoints and quotas</a> in the the <i>Amazon Web Services General Reference</i>.</p> </dd> <dt>ELB load balancer</dt> <dd> <p>Specify the value of the hosted zone ID for the load balancer. Use the following methods to get the hosted zone ID:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/general/latest/gr/elb.html">Elastic Load Balancing endpoints and quotas</a> topic in the <i>Amazon Web Services General Reference</i>: Use the value that corresponds with the region that you created your load balancer in. Note that there are separate columns for Application and Classic Load Balancers and for Network Load Balancers.</p> </li> <li> <p> <b>Amazon Web Services Management Console</b>: Go to the Amazon EC2 page, choose <b>Load Balancers</b> in the navigation pane, select the load balancer, and get the value of the <b>Hosted zone</b> field on the <b>Description</b> tab.</p> </li> <li> <p> <b>Elastic Load Balancing API</b>: Use <code>DescribeLoadBalancers</code> to get the applicable value. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: Use <a href="https://docs.aws.amazon.com/elasticloadbalancing/2012-06-01/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> to get the value of <code>CanonicalHostedZoneNameId</code>.</p> </li> <li> <p>Application and Network Load Balancers: Use <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> to get the value of <code>CanonicalHostedZoneId</code>.</p> </li> </ul> </li> <li> <p> <b>CLI</b>: Use <code>describe-load-balancers</code> to get the applicable value. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: Use <a href="http://docs.aws.amazon.com/cli/latest/reference/elb/describe-load-balancers.html">describe-load-balancers</a> to get the value of <code>CanonicalHostedZoneNameId</code>.</p> </li> <li> <p>Application and Network Load Balancers: Use <a href="http://docs.aws.amazon.com/cli/latest/reference/elbv2/describe-load-balancers.html">describe-load-balancers</a> to get the value of <code>CanonicalHostedZoneId</code>.</p> </li> </ul> </li> </ul> </dd> <dt>Global Accelerator accelerator</dt> <dd> <p>Specify <code>Z2BJ6XQ5FK7U4H</code>.</p> </dd> <dt>An Amazon S3 bucket configured as a static website</dt> <dd> <p>Specify the hosted zone ID for the region that you created the bucket in. For more information about valid values, see the table <a href="https://docs.aws.amazon.com/general/latest/gr/s3.html#s3_website_region_endpoints">Amazon S3 Website Endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p> </dd> <dt>Another Route 53 resource record set in your hosted zone</dt> <dd> <p>Specify the hosted zone ID of your hosted zone. (An alias resource record set can\'t reference a resource record set in a different hosted zone.)</p> </dd> </dl>',
    ),
  ),
  DNSName: type(DNSNameSchema).and(
    type('unknown').describe(
      '<p> <i>Alias resource record sets only:</i> The value that you specify depends on where you want to route queries:</p> <dl> <dt>Amazon API Gateway custom regional APIs and edge-optimized APIs</dt> <dd> <p>Specify the applicable domain name for your API. You can get the applicable value using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/apigateway/get-domain-names.html">get-domain-names</a>:</p> <ul> <li> <p>For regional APIs, specify the value of <code>regionalDomainName</code>.</p> </li> <li> <p>For edge-optimized APIs, specify the value of <code>distributionDomainName</code>. This is the name of the associated CloudFront distribution, such as <code>da1b2c3d4e5.cloudfront.net</code>.</p> </li> </ul> <note> <p>The name of the record that you\'re creating must match a custom domain name for your API, such as <code>api.example.com</code>.</p> </note> </dd> <dt>Amazon Virtual Private Cloud interface VPC endpoint</dt> <dd> <p>Enter the API endpoint for the interface endpoint, such as <code>vpce-123456789abcdef01-example-us-east-1a.elasticloadbalancing.us-east-1.vpce.amazonaws.com</code>. For edge-optimized APIs, this is the domain name for the corresponding CloudFront distribution. You can get the value of <code>DnsName</code> using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpc-endpoints.html">describe-vpc-endpoints</a>.</p> </dd> <dt>CloudFront distribution</dt> <dd> <p>Specify the domain name that CloudFront assigned when you created your distribution.</p> <p>Your CloudFront distribution must include an alternate domain name that matches the name of the resource record set. For example, if the name of the resource record set is <i>acme.example.com</i>, your CloudFront distribution must include <i>acme.example.com</i> as one of the alternate domain names. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/CNAMEs.html">Using Alternate Domain Names (CNAMEs)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>You can\'t create a resource record set in a private hosted zone to route traffic to a CloudFront distribution.</p> <note> <p>For failover alias records, you can\'t specify a CloudFront distribution for both the primary and secondary records. A distribution must include an alternate domain name that matches the name of the record. However, the primary and secondary records have the same name, and you can\'t include the same alternate domain name in more than one distribution. </p> </note> </dd> <dt>Elastic Beanstalk environment</dt> <dd> <p>If the domain name for your Elastic Beanstalk environment includes the region that you deployed the environment in, you can create an alias record that routes traffic to the environment. For example, the domain name <code>my-environment.<i>us-west-2</i>.elasticbeanstalk.com</code> is a regionalized domain name. </p> <important> <p>For environments that were created before early 2016, the domain name doesn\'t include the region. To route traffic to these environments, you must create a CNAME record instead of an alias record. Note that you can\'t create a CNAME record for the root domain name. For example, if your domain name is example.com, you can create a record that routes traffic for acme.example.com to your Elastic Beanstalk environment, but you can\'t create a record that routes traffic for example.com to your Elastic Beanstalk environment.</p> </important> <p>For Elastic Beanstalk environments that have regionalized subdomains, specify the <code>CNAME</code> attribute for the environment. You can use the following methods to get the value of the CNAME attribute:</p> <ul> <li> <p> <i>Amazon Web Services Management Console</i>: For information about how to get the value by using the console, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/customdomains.html">Using Custom Domains with Elastic Beanstalk</a> in the <i>Elastic Beanstalk Developer Guide</i>.</p> </li> <li> <p> <i>Elastic Beanstalk API</i>: Use the <code>DescribeEnvironments</code> action to get the value of the <code>CNAME</code> attribute. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/api/API_DescribeEnvironments.html">DescribeEnvironments</a> in the <i>Elastic Beanstalk API Reference</i>.</p> </li> <li> <p> <i>CLI</i>: Use the <code>describe-environments</code> command to get the value of the <code>CNAME</code> attribute. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/reference/elasticbeanstalk/describe-environments.html">describe-environments</a> in the <i>CLI Command Reference</i>.</p> </li> </ul> </dd> <dt>ELB load balancer</dt> <dd> <p>Specify the DNS name that is associated with the load balancer. Get the DNS name by using the Amazon Web Services Management Console, the ELB API, or the CLI. </p> <ul> <li> <p> <b>Amazon Web Services Management Console</b>: Go to the EC2 page, choose <b>Load Balancers</b> in the navigation pane, choose the load balancer, choose the <b>Description</b> tab, and get the value of the <b>DNS name</b> field. </p> <p>If you\'re routing traffic to a Classic Load Balancer, get the value that begins with <b>dualstack</b>. If you\'re routing traffic to another type of load balancer, get the value that applies to the record type, A or AAAA.</p> </li> <li> <p> <b>Elastic Load Balancing API</b>: Use <code>DescribeLoadBalancers</code> to get the value of <code>DNSName</code>. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: <a href="https://docs.aws.amazon.com/elasticloadbalancing/2012-06-01/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> </p> </li> <li> <p>Application and Network Load Balancers: <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> </p> </li> </ul> </li> <li> <p> <b>CLI</b>: Use <code>describe-load-balancers</code> to get the value of <code>DNSName</code>. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: <a href="http://docs.aws.amazon.com/cli/latest/reference/elb/describe-load-balancers.html">describe-load-balancers</a> </p> </li> <li> <p>Application and Network Load Balancers: <a href="http://docs.aws.amazon.com/cli/latest/reference/elbv2/describe-load-balancers.html">describe-load-balancers</a> </p> </li> </ul> </li> </ul> </dd> <dt>Global Accelerator accelerator</dt> <dd> <p>Specify the DNS name for your accelerator:</p> <ul> <li> <p> <b>Global Accelerator API:</b> To get the DNS name, use <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_DescribeAccelerator.html">DescribeAccelerator</a>.</p> </li> <li> <p> <b>CLI:</b> To get the DNS name, use <a href="https://docs.aws.amazon.com/cli/latest/reference/globalaccelerator/describe-accelerator.html">describe-accelerator</a>.</p> </li> </ul> </dd> <dt>Amazon S3 bucket that is configured as a static website</dt> <dd> <p>Specify the domain name of the Amazon S3 website endpoint that you created the bucket in, for example, <code>s3-website.us-east-2.amazonaws.com</code>. For more information about valid values, see the table <a href="https://docs.aws.amazon.com/general/latest/gr/s3.html#s3_website_region_endpoints">Amazon S3 Website Endpoints</a> in the <i>Amazon Web Services General Reference</i>. For more information about using S3 buckets for websites, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/getting-started.html">Getting Started with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide.</i> </p> </dd> <dt>Another Route 53 resource record set</dt> <dd> <p>Specify the value of the <code>Name</code> element for a resource record set in the current hosted zone.</p> <note> <p>If you\'re creating an alias record that has the same name as the hosted zone (known as the zone apex), you can\'t specify the domain name for a record for which the value of <code>Type</code> is <code>CNAME</code>. This is because the alias record must have the same type as the record that you\'re routing traffic to, and creating a CNAME record for the zone apex isn\'t supported even for an alias record.</p> </note> </dd> </dl>',
    ),
  ),
  EvaluateTargetHealth: type(AliasHealthEnabledSchema).and(
    type('unknown').describe(
      '<p> <i>Applies only to alias, failover alias, geolocation alias, latency alias, and weighted alias resource record sets:</i> When <code>EvaluateTargetHealth</code> is <code>true</code>, an alias resource record set inherits the health of the referenced Amazon Web Services resource, such as an ELB load balancer or another resource record set in the hosted zone.</p> <p>Note the following:</p> <dl> <dt>CloudFront distributions</dt> <dd> <p>You can\'t set <code>EvaluateTargetHealth</code> to <code>true</code> when the alias target is a CloudFront distribution.</p> </dd> <dt>Elastic Beanstalk environments that have regionalized subdomains</dt> <dd> <p>If you specify an Elastic Beanstalk environment in <code>DNSName</code> and the environment contains an ELB load balancer, Elastic Load Balancing routes queries only to the healthy Amazon EC2 instances that are registered with the load balancer. (An environment automatically contains an ELB load balancer if it includes more than one Amazon EC2 instance.) If you set <code>EvaluateTargetHealth</code> to <code>true</code> and either no Amazon EC2 instances are healthy or the load balancer itself is unhealthy, Route 53 routes queries to other available resources that are healthy, if any. </p> <p>If the environment contains a single Amazon EC2 instance, there are no special requirements.</p> </dd> <dt>ELB load balancers</dt> <dd> <p>Health checking behavior depends on the type of load balancer:</p> <ul> <li> <p> <b>Classic Load Balancers</b>: If you specify an ELB Classic Load Balancer in <code>DNSName</code>, Elastic Load Balancing routes queries only to the healthy Amazon EC2 instances that are registered with the load balancer. If you set <code>EvaluateTargetHealth</code> to <code>true</code> and either no EC2 instances are healthy or the load balancer itself is unhealthy, Route 53 routes queries to other resources.</p> </li> <li> <p> <b>Application and Network Load Balancers</b>: If you specify an ELB Application or Network Load Balancer and you set <code>EvaluateTargetHealth</code> to <code>true</code>, Route 53 routes queries to the load balancer based on the health of the target groups that are associated with the load balancer:</p> <ul> <li> <p>For an Application or Network Load Balancer to be considered healthy, every target group that contains targets must contain at least one healthy target. If any target group contains only unhealthy targets, the load balancer is considered unhealthy, and Route 53 routes queries to other resources.</p> </li> <li> <p>A target group that has no registered targets is considered unhealthy.</p> </li> </ul> </li> </ul> <note> <p>When you create a load balancer, you configure settings for Elastic Load Balancing health checks; they\'re not Route 53 health checks, but they perform a similar function. Do not create Route 53 health checks for the EC2 instances that you register with an ELB load balancer. </p> </note> </dd> <dt>S3 buckets</dt> <dd> <p>There are no special requirements for setting <code>EvaluateTargetHealth</code> to <code>true</code> when the alias target is an S3 bucket.</p> </dd> <dt>Other records in the same hosted zone</dt> <dd> <p>If the Amazon Web Services resource that you specify in <code>DNSName</code> is a record or a group of records (for example, a group of weighted records) but is not another alias record, we recommend that you associate a health check with all of the records in the alias target. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-complex-configs.html#dns-failover-complex-configs-hc-omitting">What Happens When You Omit Health Checks?</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </dd> </dl> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html">Amazon Route 53 Health Checks and DNS Failover</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
    ),
  ),
}).describe(
  '<p> <i>Alias resource record sets only:</i> Information about the Amazon Web Services resource, such as a CloudFront distribution or an Amazon S3 bucket, that you want to route traffic to.</p> <p>When creating resource record sets for a private hosted zone, note the following:</p> <ul> <li> <p>For information about creating failover resource record sets in a private hosted zone, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a>.</p> </li> </ul>',
)

export type AliasTarget = typeof AliasTargetSchema.infer

export const HealthCheckIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)

export type HealthCheckId = typeof HealthCheckIdSchema.infer

export const TrafficPolicyInstanceIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type TrafficPolicyInstanceId = typeof TrafficPolicyInstanceIdSchema.infer

export const UUIDSchema = type('string').and(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/)

export type UUID = typeof UUIDSchema.infer

export const CidrLocationNameDefaultAllowedSchema = type('string')
  .and(/[0-9A-Za-z_\-\*]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))

export type CidrLocationNameDefaultAllowed = typeof CidrLocationNameDefaultAllowedSchema.infer

export const CidrRoutingConfigSchema = type({
  CollectionId: type(UUIDSchema).and(type('unknown').describe('The CIDR collection ID.')),
  LocationName: type(CidrLocationNameDefaultAllowedSchema).and(
    type('unknown').describe('The CIDR collection location name.'),
  ),
}).describe(
  '<p>The object that is specified in resource record set object when you are linking a resource record set to a CIDR location.</p> <p>A <code>LocationName</code> with an asterisk “*” can be used to create a default CIDR record. <code>CollectionId</code> is still required for default record.</p>',
)

export type CidrRoutingConfig = typeof CidrRoutingConfigSchema.infer

export const ResourceRecordSetSchema = type({
  Name: type(DNSNameSchema).and(
    type('unknown').describe(
      "<p>For <code>ChangeResourceRecordSets</code> requests, the name of the record that you want to create, update, or delete. For <code>ListResourceRecordSets</code> responses, the name of a record in the specified hosted zone.</p> <p> <b>ChangeResourceRecordSets Only</b> </p> <p>Enter a fully qualified domain name, for example, <code>www.example.com</code>. You can optionally include a trailing dot. If you omit the trailing dot, Amazon Route 53 assumes that the domain name that you specify is fully qualified. This means that Route 53 treats <code>www.example.com</code> (without a trailing dot) and <code>www.example.com.</code> (with a trailing dot) as identical.</p> <p>For information about how to specify characters other than <code>a-z</code>, <code>0-9</code>, and <code>-</code> (hyphen) and how to specify internationalized domain names, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html\">DNS Domain Name Format</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>You can use the asterisk (*) wildcard to replace the leftmost label in a domain name, for example, <code>*.example.com</code>. Note the following:</p> <ul> <li> <p>The * must replace the entire label. For example, you can't specify <code>*prod.example.com</code> or <code>prod*.example.com</code>.</p> </li> <li> <p>The * can't replace any of the middle labels, for example, marketing.*.example.com.</p> </li> <li> <p>If you include * in any position other than the leftmost label in a domain name, DNS treats it as an * character (ASCII 42), not as a wildcard.</p> <important> <p>You can't use the * wildcard for resource records sets that have a type of NS.</p> </important> </li> </ul> <p>You can use the * wildcard as the leftmost label in a domain name, for example, <code>*.example.com</code>. You can't use an * for one of the middle labels, for example, <code>marketing.*.example.com</code>. In addition, the * must replace the entire label; for example, you can't specify <code>prod*.example.com</code>.</p>",
    ),
  ),
  Type: type(RRTypeSchema).and(
    type('unknown').describe(
      '<p>The DNS record type. For information about different record types and how data is encoded for them, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html">Supported DNS Resource Record Types</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Valid values for basic resource record sets: <code>A</code> | <code>AAAA</code> | <code>CAA</code> | <code>CNAME</code> | <code>DS</code> |<code>MX</code> | <code>NAPTR</code> | <code>NS</code> | <code>PTR</code> | <code>SOA</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code> </p> <p>Values for weighted, latency, geolocation, and failover resource record sets: <code>A</code> | <code>AAAA</code> | <code>CAA</code> | <code>CNAME</code> | <code>MX</code> | <code>NAPTR</code> | <code>PTR</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code>. When creating a group of weighted, latency, geolocation, or failover resource record sets, specify the same value for all of the resource record sets in the group.</p> <p>Valid values for multivalue answer resource record sets: <code>A</code> | <code>AAAA</code> | <code>MX</code> | <code>NAPTR</code> | <code>PTR</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code> </p> <note> <p>SPF records were formerly used to verify the identity of the sender of email messages. However, we no longer recommend that you create resource record sets for which the value of <code>Type</code> is <code>SPF</code>. RFC 7208, <i>Sender Policy Framework (SPF) for Authorizing Use of Domains in Email, Version 1</i>, has been updated to say, "...[I]ts existence and mechanism defined in [RFC4408] have led to some interoperability issues. Accordingly, its use is no longer appropriate for SPF version 1; implementations are not to use it." In RFC 7208, see section 14.1, <a href="http://tools.ietf.org/html/rfc7208#section-14.1">The SPF DNS Record Type</a>.</p> </note> <p>Values for alias resource record sets:</p> <ul> <li> <p> <b>Amazon API Gateway custom regional APIs and edge-optimized APIs:</b> <code>A</code> </p> </li> <li> <p> <b>CloudFront distributions:</b> <code>A</code> </p> <p>If IPv6 is enabled for the distribution, create two resource record sets to route traffic to your distribution, one with a value of <code>A</code> and one with a value of <code>AAAA</code>. </p> </li> <li> <p> <b>Amazon API Gateway environment that has a regionalized subdomain</b>: <code>A</code> </p> </li> <li> <p> <b>ELB load balancers:</b> <code>A</code> | <code>AAAA</code> </p> </li> <li> <p> <b>Amazon S3 buckets:</b> <code>A</code> </p> </li> <li> <p> <b>Amazon Virtual Private Cloud interface VPC endpoints</b> <code>A</code> </p> </li> <li> <p> <b>Another resource record set in this hosted zone:</b> Specify the type of the resource record set that you\'re creating the alias for. All values are supported except <code>NS</code> and <code>SOA</code>.</p> <note> <p>If you\'re creating an alias record that has the same name as the hosted zone (known as the zone apex), you can\'t route traffic to a record for which the value of <code>Type</code> is <code>CNAME</code>. This is because the alias record must have the same type as the record you\'re routing traffic to, and creating a CNAME record for the zone apex isn\'t supported even for an alias record.</p> </note> </li> </ul>',
    ),
  ),
  'SetIdentifier?': type(ResourceRecordSetIdentifierSchema).and(
    type('unknown').describe(
      '<p> <i>Resource record sets that have a routing policy other than simple:</i> An identifier that differentiates among multiple resource record sets that have the same combination of name and type, such as multiple weighted resource record sets named acme.example.com that have a type of A. In a group of resource record sets that have the same name and type, the value of <code>SetIdentifier</code> must be unique for each resource record set. </p> <p>For information about routing policies, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html">Choosing a Routing Policy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
    ),
  ),
  'Weight?': type(ResourceRecordSetWeightSchema).and(
    type('unknown').describe(
      '<p> <i>Weighted resource record sets only:</i> Among resource record sets that have the same combination of DNS name and type, a value that determines the proportion of DNS queries that Amazon Route 53 responds to using the current resource record set. Route 53 calculates the sum of the weights for the resource record sets that have the same combination of DNS name and type. Route 53 then responds to queries based on the ratio of a resource\'s weight to the total. Note the following:</p> <ul> <li> <p>You must specify a value for the <code>Weight</code> element for every weighted resource record set.</p> </li> <li> <p>You can only specify one <code>ResourceRecord</code> per weighted resource record set.</p> </li> <li> <p>You can\'t create latency, failover, or geolocation resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as weighted resource record sets.</p> </li> <li> <p>You can create a maximum of 100 weighted resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements.</p> </li> <li> <p>For weighted (but not weighted alias) resource record sets, if you set <code>Weight</code> to <code>0</code> for a resource record set, Route 53 never responds to queries with the applicable value for that resource record set. However, if you set <code>Weight</code> to <code>0</code> for all resource record sets that have the same combination of DNS name and type, traffic is routed to all resources with equal probability.</p> <p>The effect of setting <code>Weight</code> to <code>0</code> is different when you associate health checks with weighted resource record sets. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-configuring-options.html">Options for Configuring Route 53 Active-Active and Active-Passive Failover</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </li> </ul>',
    ),
  ),
  'Region?': type(ResourceRecordSetRegionSchema).and(
    type('unknown').describe(
      "<p> <i>Latency-based resource record sets only:</i> The Amazon EC2 Region where you created the resource that this resource record set refers to. The resource typically is an Amazon Web Services resource, such as an EC2 instance or an ELB load balancer, and is referred to by an IP address or a DNS domain name, depending on the record type.</p> <p>When Amazon Route 53 receives a DNS query for a domain name and type for which you have created latency resource record sets, Route 53 selects the latency resource record set that has the lowest latency between the end user and the associated Amazon EC2 Region. Route 53 then returns the value that is associated with the selected resource record set.</p> <p>Note the following:</p> <ul> <li> <p>You can only specify one <code>ResourceRecord</code> per latency resource record set.</p> </li> <li> <p>You can only create one latency resource record set for each Amazon EC2 Region.</p> </li> <li> <p>You aren't required to create latency resource record sets for all Amazon EC2 Regions. Route 53 will choose the region with the best latency from among the regions that you create latency resource record sets for.</p> </li> <li> <p>You can't create non-latency resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as latency resource record sets.</p> </li> </ul>",
    ),
  ),
  'GeoLocation?': type(GeoLocationSchema).and(
    type('unknown').describe(
      "<p> <i>Geolocation resource record sets only:</i> A complex type that lets you control how Amazon Route 53 responds to DNS queries based on the geographic origin of the query. For example, if you want all queries from Africa to be routed to a web server with an IP address of <code>192.0.2.111</code>, create a resource record set with a <code>Type</code> of <code>A</code> and a <code>ContinentCode</code> of <code>AF</code>.</p> <note> <p>Although creating geolocation and geolocation alias resource record sets in a private hosted zone is allowed, it's not supported.</p> </note> <p>If you create separate resource record sets for overlapping geographic regions (for example, one resource record set for a continent and one for a country on the same continent), priority goes to the smallest geographic region. This allows you to route most queries for a continent to one resource and to route queries for a country on that continent to a different resource.</p> <p>You can't create two geolocation resource record sets that specify the same geographic location.</p> <p>The value <code>*</code> in the <code>CountryCode</code> element matches all geographic locations that aren't specified in other geolocation resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements.</p> <important> <p>Geolocation works by mapping IP addresses to locations. However, some IP addresses aren't mapped to geographic locations, so even if you create geolocation resource record sets that cover all seven continents, Route 53 will receive some DNS queries from locations that it can't identify. We recommend that you create a resource record set for which the value of <code>CountryCode</code> is <code>*</code>. Two groups of queries are routed to the resource that you specify in this record: queries that come from locations for which you haven't created geolocation resource record sets and queries from IP addresses that aren't mapped to a location. If you don't create a <code>*</code> resource record set, Route 53 returns a \"no answer\" response for queries from those locations.</p> </important> <p>You can't create non-geolocation resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as geolocation resource record sets.</p>",
    ),
  ),
  'Failover?': type(ResourceRecordSetFailoverSchema).and(
    type('unknown').describe(
      '<p> <i>Failover resource record sets only:</i> To configure failover, you add the <code>Failover</code> element to two resource record sets. For one resource record set, you specify <code>PRIMARY</code> as the value for <code>Failover</code>; for the other resource record set, you specify <code>SECONDARY</code>. In addition, you include the <code>HealthCheckId</code> element and specify the health check that you want Amazon Route 53 to perform for each resource record set.</p> <p>Except where noted, the following failover behaviors assume that you have included the <code>HealthCheckId</code> element in both resource record sets:</p> <ul> <li> <p>When the primary resource record set is healthy, Route 53 responds to DNS queries with the applicable value from the primary resource record set regardless of the health of the secondary resource record set.</p> </li> <li> <p>When the primary resource record set is unhealthy and the secondary resource record set is healthy, Route 53 responds to DNS queries with the applicable value from the secondary resource record set.</p> </li> <li> <p>When the secondary resource record set is unhealthy, Route 53 responds to DNS queries with the applicable value from the primary resource record set regardless of the health of the primary resource record set.</p> </li> <li> <p>If you omit the <code>HealthCheckId</code> element for the secondary resource record set, and if the primary resource record set is unhealthy, Route 53 always responds to DNS queries with the applicable value from the secondary resource record set. This is true regardless of the health of the associated endpoint.</p> </li> </ul> <p>You can\'t create non-failover resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as failover resource record sets.</p> <p>For failover alias resource record sets, you must also include the <code>EvaluateTargetHealth</code> element and set the value to true.</p> <p>For more information about configuring failover for Route 53, see the following topics in the <i>Amazon Route 53 Developer Guide</i>: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html">Route 53 Health Checks and DNS Failover</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a> </p> </li> </ul>',
    ),
  ),
  'MultiValueAnswer?': type(ResourceRecordSetMultiValueAnswerSchema).and(
    type('unknown').describe(
      "<p> <i>Multivalue answer resource record sets only</i>: To route traffic approximately randomly to multiple resources, such as web servers, create one multivalue answer record for each resource and specify <code>true</code> for <code>MultiValueAnswer</code>. Note the following:</p> <ul> <li> <p>If you associate a health check with a multivalue answer resource record set, Amazon Route 53 responds to DNS queries with the corresponding IP address only when the health check is healthy.</p> </li> <li> <p>If you don't associate a health check with a multivalue answer record, Route 53 always considers the record to be healthy.</p> </li> <li> <p>Route 53 responds to DNS queries with up to eight healthy records; if you have eight or fewer healthy records, Route 53 responds to all DNS queries with all the healthy records.</p> </li> <li> <p>If you have more than eight healthy records, Route 53 responds to different DNS resolvers with different combinations of healthy records.</p> </li> <li> <p>When all records are unhealthy, Route 53 responds to DNS queries with up to eight unhealthy records.</p> </li> <li> <p>If a resource becomes unavailable after a resolver caches a response, client software typically tries another of the IP addresses in the response.</p> </li> </ul> <p>You can't create multivalue answer alias records.</p>",
    ),
  ),
  'TTL?': type(TTLSchema).and(
    type('unknown').describe(
      "<p>The resource record cache time to live (TTL), in seconds. Note the following:</p> <ul> <li> <p>If you're creating or updating an alias resource record set, omit <code>TTL</code>. Amazon Route 53 uses the value of <code>TTL</code> for the alias target. </p> </li> <li> <p>If you're associating this resource record set with a health check (if you're adding a <code>HealthCheckId</code> element), we recommend that you specify a <code>TTL</code> of 60 seconds or less so clients respond quickly to changes in health status.</p> </li> <li> <p>All of the resource record sets in a group of weighted resource record sets must have the same value for <code>TTL</code>.</p> </li> <li> <p>If a group of weighted resource record sets includes one or more weighted alias resource record sets for which the alias target is an ELB load balancer, we recommend that you specify a <code>TTL</code> of 60 seconds for all of the non-alias weighted resource record sets that have the same name and type. Values other than 60 seconds (the TTL for load balancers) will change the effect of the values that you specify for <code>Weight</code>.</p> </li> </ul>",
    ),
  ),
  'ResourceRecords?': type(ResourceRecordsSchema).and(
    type('unknown').describe(
      "<p>Information about the resource records to act upon.</p> <note> <p>If you're creating an alias resource record set, omit <code>ResourceRecords</code>.</p> </note>",
    ),
  ),
  'AliasTarget?': type(AliasTargetSchema).and(
    type('unknown').describe(
      '<p> <i>Alias resource record sets only:</i> Information about the Amazon Web Services resource, such as a CloudFront distribution or an Amazon S3 bucket, that you want to route traffic to. </p> <p>If you\'re creating resource records sets for a private hosted zone, note the following:</p> <ul> <li> <p>You can\'t create an alias resource record set in a private hosted zone to route traffic to a CloudFront distribution.</p> </li> <li> <p>For information about creating failover resource record sets in a private hosted zone, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </li> </ul>',
    ),
  ),
  'HealthCheckId?': type(HealthCheckIdSchema).and(
    type('unknown').describe(
      '<p>If you want Amazon Route 53 to return this resource record set in response to a DNS query only when the status of a health check is healthy, include the <code>HealthCheckId</code> element and specify the ID of the applicable health check.</p> <p>Route 53 determines whether a resource record set is healthy based on one of the following:</p> <ul> <li> <p>By periodically sending a request to the endpoint that is specified in the health check</p> </li> <li> <p>By aggregating the status of a specified group of health checks (calculated health checks)</p> </li> <li> <p>By determining the current state of a CloudWatch alarm (CloudWatch metric health checks)</p> </li> </ul> <important> <p>Route 53 doesn\'t check the health of the endpoint that is specified in the resource record set, for example, the endpoint specified by the IP address in the <code>Value</code> element. When you add a <code>HealthCheckId</code> element to a resource record set, Route 53 checks the health of the endpoint that you specified in the health check. </p> </important> <p>For more information, see the following topics in the <i>Amazon Route 53 Developer Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Amazon Route 53 Determines Whether an Endpoint Is Healthy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html">Route 53 Health Checks and DNS Failover</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a> </p> </li> </ul> <p> <b>When to Specify HealthCheckId</b> </p> <p>Specifying a value for <code>HealthCheckId</code> is useful only when Route 53 is choosing between two or more resource record sets to respond to a DNS query, and you want Route 53 to base the choice in part on the status of a health check. Configuring health checks makes sense only in the following configurations:</p> <ul> <li> <p> <b>Non-alias resource record sets</b>: You\'re checking the health of a group of non-alias resource record sets that have the same routing policy, name, and type (such as multiple weighted records named www.example.com with a type of A) and you specify health check IDs for all the resource record sets. </p> <p>If the health check status for a resource record set is healthy, Route 53 includes the record among the records that it responds to DNS queries with.</p> <p>If the health check status for a resource record set is unhealthy, Route 53 stops responding to DNS queries using the value for that resource record set.</p> <p>If the health check status for all resource record sets in the group is unhealthy, Route 53 considers all resource record sets in the group healthy and responds to DNS queries accordingly. </p> </li> <li> <p> <b>Alias resource record sets</b>: You specify the following settings:</p> <ul> <li> <p>You set <code>EvaluateTargetHealth</code> to true for an alias resource record set in a group of resource record sets that have the same routing policy, name, and type (such as multiple weighted records named www.example.com with a type of A). </p> </li> <li> <p>You configure the alias resource record set to route traffic to a non-alias resource record set in the same hosted zone.</p> </li> <li> <p>You specify a health check ID for the non-alias resource record set. </p> </li> </ul> <p>If the health check status is healthy, Route 53 considers the alias resource record set to be healthy and includes the alias record among the records that it responds to DNS queries with.</p> <p>If the health check status is unhealthy, Route 53 stops responding to DNS queries using the alias resource record set.</p> <note> <p>The alias resource record set can also route traffic to a <i>group</i> of non-alias resource record sets that have the same routing policy, name, and type. In that configuration, associate health checks with all of the resource record sets in the group of non-alias resource record sets.</p> </note> </li> </ul> <p> <b>Geolocation Routing</b> </p> <p>For geolocation resource record sets, if an endpoint is unhealthy, Route 53 looks for a resource record set for the larger, associated geographic region. For example, suppose you have resource record sets for a state in the United States, for the entire United States, for North America, and a resource record set that has <code>*</code> for <code>CountryCode</code> is <code>*</code>, which applies to all locations. If the endpoint for the state resource record set is unhealthy, Route 53 checks for healthy resource record sets in the following order until it finds a resource record set for which the endpoint is healthy:</p> <ul> <li> <p>The United States</p> </li> <li> <p>North America</p> </li> <li> <p>The default resource record set</p> </li> </ul> <p> <b>Specifying the Health Check Endpoint by Domain Name</b> </p> <p>If your health checks specify the endpoint only by domain name, we recommend that you create a separate health check for each endpoint. For example, create a health check for each <code>HTTP</code> server that is serving content for <code>www.example.com</code>. For the value of <code>FullyQualifiedDomainName</code>, specify the domain name of the server (such as <code>us-east-2-www.example.com</code>), not the name of the resource record sets (<code>www.example.com</code>).</p> <important> <p>Health check results will be unpredictable if you do the following:</p> <ul> <li> <p>Create a health check that has the same value for <code>FullyQualifiedDomainName</code> as the name of a resource record set.</p> </li> <li> <p>Associate that health check with the resource record set.</p> </li> </ul> </important>',
    ),
  ),
  'TrafficPolicyInstanceId?': type(TrafficPolicyInstanceIdSchema).and(
    type('unknown').describe(
      "<p>When you create a traffic policy instance, Amazon Route 53 automatically creates a resource record set. <code>TrafficPolicyInstanceId</code> is the ID of the traffic policy instance that Route 53 created this resource record set for.</p> <important> <p>To delete the resource record set that is associated with a traffic policy instance, use <code>DeleteTrafficPolicyInstance</code>. Route 53 will delete the resource record set automatically. If you delete the resource record set by using <code>ChangeResourceRecordSets</code>, Route 53 doesn't automatically delete the traffic policy instance, and you'll continue to be charged for it even though it's no longer in use. </p> </important>",
    ),
  ),
  'CidrRoutingConfig?': CidrRoutingConfigSchema,
}).describe('Information about the resource record set to create or delete.')

export type ResourceRecordSet = typeof ResourceRecordSetSchema.infer

export const ChangeSchema = type({
  Action: type(ChangeActionSchema).and(
    type('unknown').describe(
      "<p>The action to perform:</p> <ul> <li> <p> <code>CREATE</code>: Creates a resource record set that has the specified values.</p> </li> <li> <p> <code>DELETE</code>: Deletes a existing resource record set.</p> <important> <p>To delete the resource record set that is associated with a traffic policy instance, use <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_DeleteTrafficPolicyInstance.html\">DeleteTrafficPolicyInstance</a>. Amazon Route 53 will delete the resource record set automatically. If you delete the resource record set by using <code>ChangeResourceRecordSets</code>, Route 53 doesn't automatically delete the traffic policy instance, and you'll continue to be charged for it even though it's no longer in use. </p> </important> </li> <li> <p> <code>UPSERT</code>: If a resource record set doesn't already exist, Route 53 creates it. If a resource record set does exist, Route 53 updates it with the values in the request.</p> </li> </ul>",
    ),
  ),
  ResourceRecordSet: type(ResourceRecordSetSchema).and(
    type('unknown').describe(
      'Information about the resource record set to create, delete, or update.',
    ),
  ),
}).describe('The information for each resource record set that you want to change.')

export type Change = typeof ChangeSchema.infer

export const ChangesSchema = type(type(type(ChangeSchema).and('unknown')).array()).and(
  type('unknown[] >= 1'),
)

export type Changes = typeof ChangesSchema.infer

export const NoSuchHealthCheckSchema = type('unknown')

export type NoSuchHealthCheck = typeof NoSuchHealthCheckSchema.infer

export const InvalidChangeBatchSchema = type('unknown')

export type InvalidChangeBatch = typeof InvalidChangeBatchSchema.infer

export const ChangeTagsForResourceResponseSchema = type({}).describe(
  'Empty response for the request.',
)

export type ChangeTagsForResourceResponse = typeof ChangeTagsForResourceResponseSchema.infer

export const TagKeySchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type TagKey = typeof TagKeySchema.infer

export const TagValueSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
)

export type TagValue = typeof TagValueSchema.infer

export const TagSchema = type({
  'Key?': type(TagKeySchema).and(
    type('unknown').describe(
      "<p>The value of <code>Key</code> depends on the operation that you want to perform:</p> <ul> <li> <p> <b>Add a tag to a health check or hosted zone</b>: <code>Key</code> is the name that you want to give the new tag.</p> </li> <li> <p> <b>Edit a tag</b>: <code>Key</code> is the name of the tag that you want to change the <code>Value</code> for.</p> </li> <li> <p> <b> Delete a key</b>: <code>Key</code> is the name of the tag you want to remove.</p> </li> <li> <p> <b>Give a name to a health check</b>: Edit the default <code>Name</code> tag. In the Amazon Route 53 console, the list of your health checks includes a <b>Name</b> column that lets you see the name that you've given to each health check.</p> </li> </ul>",
    ),
  ),
  'Value?': type(TagValueSchema).and(
    type('unknown').describe(
      '<p>The value of <code>Value</code> depends on the operation that you want to perform:</p> <ul> <li> <p> <b>Add a tag to a health check or hosted zone</b>: <code>Value</code> is the value that you want to give the new tag.</p> </li> <li> <p> <b>Edit a tag</b>: <code>Value</code> is the new value that you want to assign the tag.</p> </li> </ul>',
    ),
  ),
}).describe(
  'A complex type that contains information about a tag that you want to add or edit for the specified health check or hosted zone.',
)

export type Tag = typeof TagSchema.infer

export const ThrottlingExceptionSchema = type('unknown')

export type ThrottlingException = typeof ThrottlingExceptionSchema.infer

export const ARNSchema = type('string')
  .and(/.*\S.*/)
  .narrow((data, ctx) => [...data].length >= 20 || ctx.mustBe('at least 20 characters'))
  .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))

export type ARN = typeof ARNSchema.infer

export const CollectionNameSchema = type('string')
  .and(/[0-9A-Za-z_\-]+/)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type CollectionName = typeof CollectionNameSchema.infer

export const CollectionVersionSchema = type('number.integer >= 1')

export type CollectionVersion = typeof CollectionVersionSchema.infer

export const CidrCollectionSchema = type({
  'Arn?': type(ARNSchema).and(
    type('unknown').describe(
      'The ARN of the collection. Can be used to reference the collection in IAM policy or in another Amazon Web Services account.',
    ),
  ),
  'Id?': type(UUIDSchema).and(type('unknown').describe('The unique ID of the CIDR collection.')),
  'Name?': type(CollectionNameSchema).and(
    type('unknown').describe('The name of a CIDR collection.'),
  ),
  'Version?': type(CollectionVersionSchema).and(
    type('unknown').describe(
      'A sequential counter that Route 53 sets to 1 when you create a CIDR collection and increments by 1 each time you update settings for the CIDR collection.',
    ),
  ),
}).describe('A complex type that identifies a CIDR collection.')

export type CidrCollection = typeof CidrCollectionSchema.infer

export const CreateCidrCollectionResponseSchema = type({
  'Collection?': type(CidrCollectionSchema).and(
    type('unknown').describe('A complex type that contains information about the CIDR collection.'),
  ),
})

export type CreateCidrCollectionResponse = typeof CreateCidrCollectionResponseSchema.infer

export const CidrCollectionAlreadyExistsExceptionSchema = type('unknown')

export type CidrCollectionAlreadyExistsException =
  typeof CidrCollectionAlreadyExistsExceptionSchema.infer

export const HealthCheckNonceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type HealthCheckNonce = typeof HealthCheckNonceSchema.infer

export const ServicePrincipalSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type ServicePrincipal = typeof ServicePrincipalSchema.infer

export const LinkedServiceSchema = type({
  'ServicePrincipal?': type(ServicePrincipalSchema).and(
    type('unknown').describe(
      "If the health check or hosted zone was created by another service, the service that created the resource. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
    ),
  ),
  'Description?': type(ResourceDescriptionSchema).and(
    type('unknown').describe(
      "If the health check or hosted zone was created by another service, an optional description that can be provided by the other service. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
    ),
  ),
}).describe(
  "If a health check or hosted zone was created by another service, <code>LinkedService</code> is a complex type that describes the service that created the resource. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
)

export type LinkedService = typeof LinkedServiceSchema.infer

export const IPAddressSchema = type('string')
  .and(
    /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
  )
  .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters'))

export type IPAddress = typeof IPAddressSchema.infer

export const PortSchema = type('number.integer >= 1 & number.integer <= 65535')

export type Port = typeof PortSchema.infer

export const HealthCheckTypeSchema = type(
  "'HTTP' | 'HTTPS' | 'HTTP_STR_MATCH' | 'HTTPS_STR_MATCH' | 'TCP' | 'CALCULATED' | 'CLOUDWATCH_METRIC' | 'RECOVERY_CONTROL'",
)

export type HealthCheckType = typeof HealthCheckTypeSchema.infer

export const ResourcePathSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type ResourcePath = typeof ResourcePathSchema.infer

export const FullyQualifiedDomainNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type FullyQualifiedDomainName = typeof FullyQualifiedDomainNameSchema.infer

export const SearchStringSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
)

export type SearchString = typeof SearchStringSchema.infer

export const RequestIntervalSchema = type('number.integer >= 10 & number.integer <= 30')

export type RequestInterval = typeof RequestIntervalSchema.infer

export const FailureThresholdSchema = type('number.integer >= 1 & number.integer <= 10')

export type FailureThreshold = typeof FailureThresholdSchema.infer

export const MeasureLatencySchema = type('boolean')

export type MeasureLatency = typeof MeasureLatencySchema.infer

export const InvertedSchema = type('boolean')

export type Inverted = typeof InvertedSchema.infer

export const DisabledSchema = type('boolean')

export type Disabled = typeof DisabledSchema.infer

export const HealthThresholdSchema = type('number.integer >= 0 & number.integer <= 256')

export type HealthThreshold = typeof HealthThresholdSchema.infer

export const ChildHealthCheckListSchema = type(
  type(type(HealthCheckIdSchema).and('unknown')).array(),
).and(type('unknown[] <= 256'))

export type ChildHealthCheckList = typeof ChildHealthCheckListSchema.infer

export const EnableSNISchema = type('boolean')

export type EnableSNI = typeof EnableSNISchema.infer

export const HealthCheckRegionSchema = type(
  "'us-east-1' | 'us-west-1' | 'us-west-2' | 'eu-west-1' | 'ap-southeast-1' | 'ap-southeast-2' | 'ap-northeast-1' | 'sa-east-1'",
)

export type HealthCheckRegion = typeof HealthCheckRegionSchema.infer

export const HealthCheckRegionListSchema = type(
  type(type(HealthCheckRegionSchema).and('unknown')).array(),
).and(type('3 <= unknown[] <= 64'))

export type HealthCheckRegionList = typeof HealthCheckRegionListSchema.infer

export const CloudWatchRegionSchema = type.enumerated(
  'us-east-1',
  'us-east-2',
  'us-west-1',
  'us-west-2',
  'ca-central-1',
  'eu-central-1',
  'eu-central-2',
  'eu-west-1',
  'eu-west-2',
  'eu-west-3',
  'ap-east-1',
  'me-south-1',
  'me-central-1',
  'ap-south-1',
  'ap-south-2',
  'ap-southeast-1',
  'ap-southeast-2',
  'ap-southeast-3',
  'ap-northeast-1',
  'ap-northeast-2',
  'ap-northeast-3',
  'eu-north-1',
  'sa-east-1',
  'cn-northwest-1',
  'cn-north-1',
  'af-south-1',
  'eu-south-1',
  'eu-south-2',
  'us-gov-west-1',
  'us-gov-east-1',
  'us-iso-east-1',
  'us-iso-west-1',
  'us-isob-east-1',
  'ap-southeast-4',
  'il-central-1',
)

export type CloudWatchRegion = typeof CloudWatchRegionSchema.infer

export const AlarmNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type AlarmName = typeof AlarmNameSchema.infer

export const AlarmIdentifierSchema = type({
  Region: type(CloudWatchRegionSchema).and(
    type('unknown').describe(
      '<p>For the CloudWatch alarm that you want Route 53 health checkers to use to determine whether this health check is healthy, the region that the alarm was created in.</p> <p>For the current list of CloudWatch regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/cw_region.html">Amazon CloudWatch endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p>',
    ),
  ),
  Name: type(AlarmNameSchema).and(
    type('unknown').describe(
      '<p>The name of the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether this health check is healthy.</p> <note> <p>Route 53 supports CloudWatch alarms with the following features:</p> <ul> <li> <p>Standard-resolution metrics. High-resolution metrics aren\'t supported. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/publishingMetrics.html#high-resolution-metrics">High-Resolution Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Statistics: Average, Minimum, Maximum, Sum, and SampleCount. Extended statistics aren\'t supported.</p> </li> </ul> </note>',
    ),
  ),
}).describe(
  'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
)

export type AlarmIdentifier = typeof AlarmIdentifierSchema.infer

export const InsufficientDataHealthStatusSchema = type(
  "'Healthy' | 'Unhealthy' | 'LastKnownStatus'",
)

export type InsufficientDataHealthStatus = typeof InsufficientDataHealthStatusSchema.infer

export const RoutingControlArnSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type RoutingControlArn = typeof RoutingControlArnSchema.infer

export const HealthCheckConfigSchema = type({
  'IPAddress?': type(IPAddressSchema).and(
    type('unknown').describe(
      '<p>The IPv4 or IPv6 IP address of the endpoint that you want Amazon Route 53 to perform health checks on. If you don\'t specify a value for <code>IPAddress</code>, Route 53 sends a DNS request to resolve the domain name that you specify in <code>FullyQualifiedDomainName</code> at the interval that you specify in <code>RequestInterval</code>. Using an IP address returned by DNS, Route 53 then checks the health of the endpoint.</p> <p>Use one of the following formats for the value of <code>IPAddress</code>: </p> <ul> <li> <p> <b>IPv4 address</b>: four values between 0 and 255, separated by periods (.), for example, <code>192.0.2.44</code>.</p> </li> <li> <p> <b>IPv6 address</b>: eight groups of four hexadecimal values, separated by colons (:), for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>. You can also shorten IPv6 addresses as described in RFC 5952, for example, <code>2001:db8:85a3::abcd:1:2345</code>.</p> </li> </ul> <p>If the endpoint is an EC2 instance, we recommend that you create an Elastic IP address, associate it with your EC2 instance, and specify the Elastic IP address for <code>IPAddress</code>. This ensures that the IP address of your instance will never change.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-FullyQualifiedDomainName">FullyQualifiedDomainName</a>. </p> <p>Constraints: Route 53 can\'t check the health of endpoints for which the IP address is in local, private, non-routable, or multicast ranges. For more information about IP addresses for which you can\'t create health checks, see the following documents:</p> <ul> <li> <p> <a href="https://tools.ietf.org/html/rfc5735">RFC 5735, Special Use IPv4 Addresses</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc6598">RFC 6598, IANA-Reserved IPv4 Prefix for Shared Address Space</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc5156">RFC 5156, Special-Use IPv6 Addresses</a> </p> </li> </ul> <p>When the value of <code>Type</code> is <code>CALCULATED</code> or <code>CLOUDWATCH_METRIC</code>, omit <code>IPAddress</code>.</p>',
    ),
  ),
  'Port?': type(PortSchema).and(
    type('unknown').describe(
      "<p>The port on the endpoint that you want Amazon Route 53 to perform health checks on.</p> <note> <p>Don't specify a value for <code>Port</code> when you specify a value for <code>Type</code> of <code>CLOUDWATCH_METRIC</code> or <code>CALCULATED</code>.</p> </note>",
    ),
  ),
  Type: type(HealthCheckTypeSchema).and(
    type('unknown').describe(
      '<p>The type of health check that you want to create, which indicates how Amazon Route 53 determines whether an endpoint is healthy.</p> <important> <p>You can\'t change the value of <code>Type</code> after you create a health check.</p> </important> <p>You can create the following types of health checks:</p> <ul> <li> <p> <b>HTTP</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTP request and waits for an HTTP status code of 200 or greater and less than 400.</p> </li> <li> <p> <b>HTTPS</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTPS request and waits for an HTTP status code of 200 or greater and less than 400.</p> <important> <p>If you specify <code>HTTPS</code> for the value of <code>Type</code>, the endpoint must support TLS v1.0 or later.</p> </important> </li> <li> <p> <b>HTTP_STR_MATCH</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTP request and searches the first 5,120 bytes of the response body for the string that you specify in <code>SearchString</code>.</p> </li> <li> <p> <b>HTTPS_STR_MATCH</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an <code>HTTPS</code> request and searches the first 5,120 bytes of the response body for the string that you specify in <code>SearchString</code>.</p> </li> <li> <p> <b>TCP</b>: Route 53 tries to establish a TCP connection.</p> </li> <li> <p> <b>CLOUDWATCH_METRIC</b>: The health check is associated with a CloudWatch alarm. If the state of the alarm is <code>OK</code>, the health check is considered healthy. If the state is <code>ALARM</code>, the health check is considered unhealthy. If CloudWatch doesn\'t have sufficient data to determine whether the state is <code>OK</code> or <code>ALARM</code>, the health check status depends on the setting for <code>InsufficientDataHealthStatus</code>: <code>Healthy</code>, <code>Unhealthy</code>, or <code>LastKnownStatus</code>. </p> </li> <li> <p> <b>CALCULATED</b>: For health checks that monitor the status of other health checks, Route 53 adds up the number of health checks that Route 53 health checkers consider to be healthy and compares that number with the value of <code>HealthThreshold</code>. </p> </li> <li> <p> <b>RECOVERY_CONTROL</b>: The health check is assocated with a Route53 Application Recovery Controller routing control. If the routing control state is <code>ON</code>, the health check is considered healthy. If the state is <code>OFF</code>, the health check is considered unhealthy. </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
    ),
  ),
  'ResourcePath?': type(ResourcePathSchema).and(
    type('unknown').describe(
      'The path, if any, that you want Amazon Route 53 to request when performing health checks. The path can be any value for which your endpoint will return an HTTP status code of 2xx or 3xx when the endpoint is healthy, for example, the file /docs/route53-health-check.html. You can also include query string parameters, for example, <code>/welcome.html?language=jp&amp;login=y</code>. ',
    ),
  ),
  'FullyQualifiedDomainName?': type(FullyQualifiedDomainNameSchema).and(
    type('unknown').describe(
      "<p>Amazon Route 53 behavior depends on whether you specify a value for <code>IPAddress</code>.</p> <p> <b>If you specify a value for</b> <code>IPAddress</code>:</p> <p>Amazon Route 53 sends health check requests to the specified IPv4 or IPv6 address and passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header for all health checks except TCP health checks. This is typically the fully qualified DNS name of the endpoint on which you want Route 53 to perform health checks.</p> <p>When Route 53 checks the health of an endpoint, here is how it constructs the <code>Host</code> header:</p> <ul> <li> <p>If you specify a value of <code>80</code> for <code>Port</code> and <code>HTTP</code> or <code>HTTP_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the Host header. </p> </li> <li> <p>If you specify a value of <code>443</code> for <code>Port</code> and <code>HTTPS</code> or <code>HTTPS_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>Host</code> header.</p> </li> <li> <p>If you specify another value for <code>Port</code> and any value except <code>TCP</code> for <code>Type</code>, Route 53 passes <code>FullyQualifiedDomainName:Port</code> to the endpoint in the <code>Host</code> header.</p> </li> </ul> <p>If you don't specify a value for <code>FullyQualifiedDomainName</code>, Route 53 substitutes the value of <code>IPAddress</code> in the <code>Host</code> header in each of the preceding cases.</p> <p> <b>If you don't specify a value for</b> <code>IPAddress</code>:</p> <p>Route 53 sends a DNS request to the domain that you specify for <code>FullyQualifiedDomainName</code> at the interval that you specify for <code>RequestInterval</code>. Using an IPv4 address that DNS returns, Route 53 then checks the health of the endpoint.</p> <note> <p>If you don't specify a value for <code>IPAddress</code>, Route 53 uses only IPv4 to send health checks to the endpoint. If there's no resource record set with a type of A for the name that you specify for <code>FullyQualifiedDomainName</code>, the health check fails with a \"DNS resolution failed\" error.</p> </note> <p>If you want to check the health of weighted, latency, or failover resource record sets and you choose to specify the endpoint only by <code>FullyQualifiedDomainName</code>, we recommend that you create a separate health check for each endpoint. For example, create a health check for each HTTP server that is serving content for www.example.com. For the value of <code>FullyQualifiedDomainName</code>, specify the domain name of the server (such as us-east-2-www.example.com), not the name of the resource record sets (www.example.com).</p> <important> <p>In this configuration, if you create a health check for which the value of <code>FullyQualifiedDomainName</code> matches the name of the resource record sets and you then associate the health check with those resource record sets, health check results will be unpredictable.</p> </important> <p>In addition, if the value that you specify for <code>Type</code> is <code>HTTP</code>, <code>HTTPS</code>, <code>HTTP_STR_MATCH</code>, or <code>HTTPS_STR_MATCH</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header, as it does when you specify a value for <code>IPAddress</code>. If the value of <code>Type</code> is <code>TCP</code>, Route 53 doesn't pass a <code>Host</code> header.</p>",
    ),
  ),
  'SearchString?': type(SearchStringSchema).and(
    type('unknown').describe(
      '<p>If the value of Type is <code>HTTP_STR_MATCH</code> or <code>HTTPS_STR_MATCH</code>, the string that you want Amazon Route 53 to search for in the response body from the specified resource. If the string appears in the response body, Route 53 considers the resource healthy.</p> <p>Route 53 considers case when searching for <code>SearchString</code> in the response body. </p>',
    ),
  ),
  'RequestInterval?': type(RequestIntervalSchema).and(
    type('unknown').describe(
      "<p>The number of seconds between the time that Amazon Route 53 gets a response from your endpoint and the time that it sends the next health check request. Each Route 53 health checker makes requests at this interval.</p> <important> <p>You can't change the value of <code>RequestInterval</code> after you create a health check.</p> </important> <p>If you don't specify a value for <code>RequestInterval</code>, the default value is <code>30</code> seconds.</p>",
    ),
  ),
  'FailureThreshold?': type(FailureThresholdSchema).and(
    type('unknown').describe(
      '<p>The number of consecutive health checks that an endpoint must pass or fail for Amazon Route 53 to change the current status of the endpoint from unhealthy to healthy or vice versa. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Amazon Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>If you don\'t specify a value for <code>FailureThreshold</code>, the default value is three health checks.</p>',
    ),
  ),
  'MeasureLatency?': type(MeasureLatencySchema).and(
    type('unknown').describe(
      "<p>Specify whether you want Amazon Route 53 to measure the latency between health checkers in multiple Amazon Web Services regions and your endpoint, and to display CloudWatch latency graphs on the <b>Health Checks</b> page in the Route 53 console.</p> <important> <p>You can't change the value of <code>MeasureLatency</code> after you create a health check.</p> </important>",
    ),
  ),
  'Inverted?': type(InvertedSchema).and(
    type('unknown').describe(
      'Specify whether you want Amazon Route 53 to invert the status of a health check, for example, to consider a health check unhealthy when it otherwise would be considered healthy.',
    ),
  ),
  'Disabled?': type(DisabledSchema).and(
    type('unknown').describe(
      '<p>Stops Route 53 from performing health checks. When you disable a health check, here\'s what happens:</p> <ul> <li> <p> <b>Health checks that check the health of endpoints:</b> Route 53 stops submitting requests to your application, server, or other resource.</p> </li> <li> <p> <b>Calculated health checks:</b> Route 53 stops aggregating the status of the referenced health checks.</p> </li> <li> <p> <b>Health checks that monitor CloudWatch alarms:</b> Route 53 stops monitoring the corresponding CloudWatch metrics.</p> </li> </ul> <p>After you disable a health check, Route 53 considers the status of the health check to always be healthy. If you configured DNS failover, Route 53 continues to route traffic to the corresponding resources. If you want to stop routing traffic to a resource, change the value of <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-Inverted">Inverted</a>. </p> <p>Charges for a health check still apply when the health check is disabled. For more information, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p>',
    ),
  ),
  'HealthThreshold?': type(HealthThresholdSchema).and(
    type('unknown').describe(
      '<p>The number of child health checks that are associated with a <code>CALCULATED</code> health check that Amazon Route 53 must consider healthy for the <code>CALCULATED</code> health check to be considered healthy. To specify the child health checks that you want to associate with a <code>CALCULATED</code> health check, use the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-ChildHealthChecks">ChildHealthChecks</a> element.</p> <p>Note the following:</p> <ul> <li> <p>If you specify a number greater than the number of child health checks, Route 53 always considers this health check to be unhealthy.</p> </li> <li> <p>If you specify <code>0</code>, Route 53 always considers this health check to be healthy.</p> </li> </ul>',
    ),
  ),
  'ChildHealthChecks?': type(ChildHealthCheckListSchema).and(
    type('unknown').describe(
      '(CALCULATED Health Checks Only) A complex type that contains one <code>ChildHealthCheck</code> element for each health check that you want to associate with a <code>CALCULATED</code> health check.',
    ),
  ),
  'EnableSNI?': type(EnableSNISchema).and(
    type('unknown').describe(
      "<p>Specify whether you want Amazon Route 53 to send the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>client_hello</code> message during TLS negotiation. This allows the endpoint to respond to <code>HTTPS</code> health check requests with the applicable SSL/TLS certificate.</p> <p>Some endpoints require that <code>HTTPS</code> requests include the host name in the <code>client_hello</code> message. If you don't enable SNI, the status of the health check will be <code>SSL alert handshake_failure</code>. A health check can also have that status for other reasons. If SNI is enabled and you're still getting the error, check the SSL/TLS configuration on your endpoint and confirm that your certificate is valid.</p> <p>The SSL/TLS certificate on your endpoint includes a domain name in the <code>Common Name</code> field and possibly several more in the <code>Subject Alternative Names</code> field. One of the domain names in the certificate should match the value that you specify for <code>FullyQualifiedDomainName</code>. If the endpoint responds to the <code>client_hello</code> message with a certificate that does not include the domain name that you specified in <code>FullyQualifiedDomainName</code>, a health checker will retry the handshake. In the second attempt, the health checker will omit <code>FullyQualifiedDomainName</code> from the <code>client_hello</code> message.</p>",
    ),
  ),
  'Regions?': type(HealthCheckRegionListSchema).and(
    type('unknown').describe(
      "<p>A complex type that contains one <code>Region</code> element for each region from which you want Amazon Route 53 health checkers to check the specified endpoint.</p> <p>If you don't specify any regions, Route 53 health checkers automatically performs checks from all of the regions that are listed under <b>Valid Values</b>.</p> <p>If you update a health check to remove a region that has been performing health checks, Route 53 will briefly continue to perform checks from that region to ensure that some health checkers are always checking the endpoint (for example, if you replace three regions with four different regions). </p>",
    ),
  ),
  'AlarmIdentifier?': type(AlarmIdentifierSchema).and(
    type('unknown').describe(
      'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
    ),
  ),
  'InsufficientDataHealthStatus?': type(InsufficientDataHealthStatusSchema).and(
    type('unknown').describe(
      '<p>When CloudWatch has insufficient data about the metric to determine the alarm state, the status that you want Amazon Route 53 to assign to the health check:</p> <ul> <li> <p> <code>Healthy</code>: Route 53 considers the health check to be healthy.</p> </li> <li> <p> <code>Unhealthy</code>: Route 53 considers the health check to be unhealthy.</p> </li> <li> <p> <code>LastKnownStatus</code>: Route 53 uses the status of the health check from the last time that CloudWatch had sufficient data to determine the alarm state. For new health checks that have no last known status, the default status for the health check is healthy.</p> </li> </ul>',
    ),
  ),
  'RoutingControlArn?': type(RoutingControlArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the Route 53 Application Recovery Controller routing control.</p> <p>For more information about Route 53 Application Recovery Controller, see <a href="https://docs.aws.amazon.com/r53recovery/latest/dg/what-is-route-53-recovery.html">Route 53 Application Recovery Controller Developer Guide.</a>.</p>',
    ),
  ),
}).describe('A complex type that contains information about the health check.')

export type HealthCheckConfig = typeof HealthCheckConfigSchema.infer

export const HealthCheckVersionSchema = type('number.integer >= 1')

export type HealthCheckVersion = typeof HealthCheckVersionSchema.infer

export const EvaluationPeriodsSchema = type('number.integer >= 1')

export type EvaluationPeriods = typeof EvaluationPeriodsSchema.infer

export const ThresholdSchema = type('number')

export type Threshold = typeof ThresholdSchema.infer

export const ComparisonOperatorSchema = type(
  "'GreaterThanOrEqualToThreshold' | 'GreaterThanThreshold' | 'LessThanThreshold' | 'LessThanOrEqualToThreshold'",
)

export type ComparisonOperator = typeof ComparisonOperatorSchema.infer

export const PeriodSchema = type('number.integer >= 60')

export type Period = typeof PeriodSchema.infer

export const MetricNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type MetricName = typeof MetricNameSchema.infer

export const NamespaceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Namespace = typeof NamespaceSchema.infer

export const StatisticSchema = type("'Average' | 'Sum' | 'SampleCount' | 'Maximum' | 'Minimum'")

export type Statistic = typeof StatisticSchema.infer

export const DimensionFieldSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type DimensionField = typeof DimensionFieldSchema.infer

export const DimensionSchema = type({
  Name: type(DimensionFieldSchema).and(
    type('unknown').describe(
      'For the metric that the CloudWatch alarm is associated with, the name of one dimension.',
    ),
  ),
  Value: type(DimensionFieldSchema).and(
    type('unknown').describe(
      'For the metric that the CloudWatch alarm is associated with, the value of one dimension.',
    ),
  ),
}).describe(
  'For the metric that the CloudWatch alarm is associated with, a complex type that contains information about one dimension.',
)

export type Dimension = typeof DimensionSchema.infer

export const DimensionListSchema = type(type(type(DimensionSchema).and('unknown')).array()).and(
  type('unknown[] <= 10'),
)

export type DimensionList = typeof DimensionListSchema.infer

export const CloudWatchAlarmConfigurationSchema = type({
  EvaluationPeriods: type(EvaluationPeriodsSchema).and(
    type('unknown').describe(
      'For the metric that the CloudWatch alarm is associated with, the number of periods that the metric is compared to the threshold.',
    ),
  ),
  Threshold: type(ThresholdSchema).and(
    type('unknown').describe(
      'For the metric that the CloudWatch alarm is associated with, the value the metric is compared with.',
    ),
  ),
  ComparisonOperator: type(ComparisonOperatorSchema).and(
    type('unknown').describe(
      'For the metric that the CloudWatch alarm is associated with, the arithmetic operation that is used for the comparison.',
    ),
  ),
  Period: type(PeriodSchema).and(
    type('unknown').describe(
      'For the metric that the CloudWatch alarm is associated with, the duration of one evaluation period in seconds.',
    ),
  ),
  MetricName: type(MetricNameSchema).and(
    type('unknown').describe(
      'The name of the CloudWatch metric that the alarm is associated with.',
    ),
  ),
  Namespace: type(NamespaceSchema).and(
    type('unknown').describe(
      'The namespace of the metric that the alarm is associated with. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/CW_Support_For_AWS.html">Amazon CloudWatch Namespaces, Dimensions, and Metrics Reference</a> in the <i>Amazon CloudWatch User Guide</i>.',
    ),
  ),
  Statistic: type(StatisticSchema).and(
    type('unknown').describe(
      'For the metric that the CloudWatch alarm is associated with, the statistic that is applied to the metric.',
    ),
  ),
  'Dimensions?': type(DimensionListSchema).and(
    type('unknown').describe(
      'For the metric that the CloudWatch alarm is associated with, a complex type that contains information about the dimensions for the metric. For information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/CW_Support_For_AWS.html">Amazon CloudWatch Namespaces, Dimensions, and Metrics Reference</a> in the <i>Amazon CloudWatch User Guide</i>.',
    ),
  ),
}).describe(
  'A complex type that contains information about the CloudWatch alarm that Amazon Route 53 is monitoring for this health check.',
)

export type CloudWatchAlarmConfiguration = typeof CloudWatchAlarmConfigurationSchema.infer

export const HealthCheckSchema = type({
  Id: type(HealthCheckIdSchema).and(
    type('unknown').describe(
      'The identifier that Amazon Route 53 assigned to the health check when you created it. When you add or update a resource record set, you use this value to specify which health check to use. The value can be up to 64 characters long. ',
    ),
  ),
  CallerReference: type(HealthCheckNonceSchema).and(
    type('unknown').describe(
      'A unique string that you specified when you created the health check.',
    ),
  ),
  'LinkedService?': type(LinkedServiceSchema).and(
    type('unknown').describe(
      "If the health check was created by another service, the service that created the health check. When a health check is created by another service, you can't edit or delete it using Amazon Route 53. ",
    ),
  ),
  HealthCheckConfig: type(HealthCheckConfigSchema).and(
    type('unknown').describe(
      'A complex type that contains detailed information about one health check.',
    ),
  ),
  HealthCheckVersion: type(HealthCheckVersionSchema).and(
    type('unknown').describe(
      'The version of the health check. You can optionally pass this value in a call to <code>UpdateHealthCheck</code> to prevent overwriting another change to the health check.',
    ),
  ),
  'CloudWatchAlarmConfiguration?': type(CloudWatchAlarmConfigurationSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the CloudWatch alarm that Amazon Route 53 is monitoring for this health check.',
    ),
  ),
}).describe(
  'A complex type that contains information about one health check that is associated with the current Amazon Web Services account.',
)

export type HealthCheck = typeof HealthCheckSchema.infer

export const CreateHealthCheckResponseSchema = type({
  HealthCheck: type(HealthCheckSchema).and(
    type('unknown').describe(
      'A complex type that contains identifying information about the health check.',
    ),
  ),
}).describe('A complex type containing the response information for the new health check.')

export type CreateHealthCheckResponse = typeof CreateHealthCheckResponseSchema.infer

export const TooManyHealthChecksSchema = type('unknown')

export type TooManyHealthChecks = typeof TooManyHealthChecksSchema.infer

export const HealthCheckAlreadyExistsSchema = type('unknown')

export type HealthCheckAlreadyExists = typeof HealthCheckAlreadyExistsSchema.infer

export const NonceSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type Nonce = typeof NonceSchema.infer

export const IsPrivateZoneSchema = type('boolean')

export type IsPrivateZone = typeof IsPrivateZoneSchema.infer

export const HostedZoneConfigSchema = type({
  'Comment?': type(ResourceDescriptionSchema).and(
    type('unknown').describe('Any comments that you want to include about the hosted zone.'),
  ),
  'PrivateZone?': type(IsPrivateZoneSchema).and(
    type('unknown').describe('A value that indicates whether this is a private hosted zone.'),
  ),
}).describe(
  "A complex type that contains an optional comment about your hosted zone. If you don't want to specify a comment, omit both the <code>HostedZoneConfig</code> and <code>Comment</code> elements.",
)

export type HostedZoneConfig = typeof HostedZoneConfigSchema.infer

export const HostedZoneRRSetCountSchema = type('number.integer')

export type HostedZoneRRSetCount = typeof HostedZoneRRSetCountSchema.infer

export const HostedZoneSchema = type({
  Id: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID that Amazon Route 53 assigned to the hosted zone when you created it.',
    ),
  ),
  Name: type(DNSNameSchema).and(
    type('unknown').describe(
      '<p>The name of the domain. For public hosted zones, this is the name that you have registered with your DNS registrar.</p> <p>For information about how to specify characters other than <code>a-z</code>, <code>0-9</code>, and <code>-</code> (hyphen) and how to specify internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateHostedZone.html">CreateHostedZone</a>.</p>',
    ),
  ),
  CallerReference: type(NonceSchema).and(
    type('unknown').describe(
      'The value that you specified for <code>CallerReference</code> when you created the hosted zone.',
    ),
  ),
  'Config?': type(HostedZoneConfigSchema).and(
    type('unknown').describe(
      "A complex type that includes the <code>Comment</code> and <code>PrivateZone</code> elements. If you omitted the <code>HostedZoneConfig</code> and <code>Comment</code> elements from the request, the <code>Config</code> and <code>Comment</code> elements don't appear in the response.",
    ),
  ),
  'ResourceRecordSetCount?': type(HostedZoneRRSetCountSchema).and(
    type('unknown').describe('The number of resource record sets in the hosted zone.'),
  ),
  'LinkedService?': type(LinkedServiceSchema).and(
    type('unknown').describe(
      "If the hosted zone was created by another service, the service that created the hosted zone. When a hosted zone is created by another service, you can't edit or delete it using Route 53. ",
    ),
  ),
}).describe('A complex type that contains general information about the hosted zone.')

export type HostedZone = typeof HostedZoneSchema.infer

export const DelegationSetNameServersSchema = type(
  type(type(DNSNameSchema).and('unknown')).array(),
).and(type('unknown[] >= 1'))

export type DelegationSetNameServers = typeof DelegationSetNameServersSchema.infer

export const DelegationSetSchema = type({
  'Id?': type(ResourceIdSchema).and(
    type('unknown').describe('The ID that Amazon Route 53 assigns to a reusable delegation set.'),
  ),
  'CallerReference?': type(NonceSchema).and(
    type('unknown').describe(
      'The value that you specified for <code>CallerReference</code> when you created the reusable delegation set.',
    ),
  ),
  NameServers: type(DelegationSetNameServersSchema).and(
    type('unknown').describe(
      'A complex type that contains a list of the authoritative name servers for a hosted zone or for a reusable delegation set.',
    ),
  ),
}).describe(
  'A complex type that lists the name servers in a delegation set, as well as the <code>CallerReference</code> and the <code>ID</code> for the delegation set.',
)

export type DelegationSet = typeof DelegationSetSchema.infer

export const VPCSchema = type({
  'VPCRegion?': type(VPCRegionSchema).and(
    type('unknown').describe(
      '(Private hosted zones only) The region that an Amazon VPC was created in.',
    ),
  ),
  'VPCId?': VPCIdSchema,
}).describe(
  '<p>(Private hosted zones only) A complex type that contains information about an Amazon VPC.</p> <p>If you associate a private hosted zone with an Amazon VPC when you make a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateHostedZone.html">CreateHostedZone</a> request, the following parameters are also required.</p>',
)

export type VPC = typeof VPCSchema.infer

export const CreateHostedZoneResponseSchema = type({
  HostedZone: type(HostedZoneSchema).and(
    type('unknown').describe(
      'A complex type that contains general information about the hosted zone.',
    ),
  ),
  ChangeInfo: type(ChangeInfoSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the <code>CreateHostedZone</code> request.',
    ),
  ),
  DelegationSet: type(DelegationSetSchema).and(
    type('unknown').describe(
      'A complex type that describes the name servers for this hosted zone.',
    ),
  ),
  'VPC?': type(VPCSchema).and(
    type('unknown').describe(
      'A complex type that contains information about an Amazon VPC that you associated with this hosted zone.',
    ),
  ),
}).describe('A complex type containing the response information for the hosted zone.')

export type CreateHostedZoneResponse = typeof CreateHostedZoneResponseSchema.infer

export const InvalidDomainNameSchema = type('unknown')

export type InvalidDomainName = typeof InvalidDomainNameSchema.infer

export const HostedZoneAlreadyExistsSchema = type('unknown')

export type HostedZoneAlreadyExists = typeof HostedZoneAlreadyExistsSchema.infer

export const TooManyHostedZonesSchema = type('unknown')

export type TooManyHostedZones = typeof TooManyHostedZonesSchema.infer

export const DelegationSetNotAvailableSchema = type('unknown')

export type DelegationSetNotAvailable = typeof DelegationSetNotAvailableSchema.infer

export const NoSuchDelegationSetSchema = type('unknown')

export type NoSuchDelegationSet = typeof NoSuchDelegationSetSchema.infer

export const DelegationSetNotReusableSchema = type('unknown')

export type DelegationSetNotReusable = typeof DelegationSetNotReusableSchema.infer

export const SigningKeyNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
  .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))

export type SigningKeyName = typeof SigningKeyNameSchema.infer

export const SigningKeyStringSchema = type('string')

export type SigningKeyString = typeof SigningKeyStringSchema.infer

export const SigningKeyIntegerSchema = type('number.integer')

export type SigningKeyInteger = typeof SigningKeyIntegerSchema.infer

export const SigningKeyTagSchema = type('number.integer >= 0 & number.integer <= 65536')

export type SigningKeyTag = typeof SigningKeyTagSchema.infer

export const SigningKeyStatusSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 5 || ctx.mustBe('at least 5 characters'))
  .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))

export type SigningKeyStatus = typeof SigningKeyStatusSchema.infer

export const SigningKeyStatusMessageSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))

export type SigningKeyStatusMessage = typeof SigningKeyStatusMessageSchema.infer

export const KeySigningKeySchema = type({
  'Name?': type(SigningKeyNameSchema).and(
    type('unknown').describe(
      'A string used to identify a key-signing key (KSK). <code>Name</code> can include numbers, letters, and underscores (_). <code>Name</code> must be unique for each key-signing key in the same hosted zone.',
    ),
  ),
  'KmsArn?': type(SigningKeyStringSchema).and(
    type('unknown').describe(
      '<p>The Amazon resource name (ARN) used to identify the customer managed key in Key Management Service (KMS). The <code>KmsArn</code> must be unique for each key-signing key (KSK) in a single hosted zone.</p> <p>You must configure the customer managed key as follows:</p> <dl> <dt>Status</dt> <dd> <p>Enabled</p> </dd> <dt>Key spec</dt> <dd> <p>ECC_NIST_P256</p> </dd> <dt>Key usage</dt> <dd> <p>Sign and verify</p> </dd> <dt>Key policy</dt> <dd> <p>The key policy must give permission for the following actions:</p> <ul> <li> <p>DescribeKey</p> </li> <li> <p>GetPublicKey</p> </li> <li> <p>Sign</p> </li> </ul> <p>The key policy must also include the Amazon Route 53 service in the principal for your account. Specify the following:</p> <ul> <li> <p> <code>"Service": "dnssec-route53.amazonaws.com"</code> </p> </li> </ul> </dd> </dl> <p>For more information about working with the customer managed key in KMS, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html">Key Management Service concepts</a>.</p>',
    ),
  ),
  'Flag?': type(SigningKeyIntegerSchema).and(
    type('unknown').describe(
      'An integer that specifies how the key is used. For key-signing key (KSK), this value is always 257.',
    ),
  ),
  'SigningAlgorithmMnemonic?': type(SigningKeyStringSchema).and(
    type('unknown').describe(
      'A string used to represent the signing algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.1">RFC-8624 Section 3.1</a>. ',
    ),
  ),
  'SigningAlgorithmType?': type(SigningKeyIntegerSchema).and(
    type('unknown').describe(
      'An integer used to represent the signing algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.1">RFC-8624 Section 3.1</a>. ',
    ),
  ),
  'DigestAlgorithmMnemonic?': type(SigningKeyStringSchema).and(
    type('unknown').describe(
      'A string used to represent the delegation signer digest algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.3">RFC-8624 Section 3.3</a>. ',
    ),
  ),
  'DigestAlgorithmType?': type(SigningKeyIntegerSchema).and(
    type('unknown').describe(
      'An integer used to represent the delegation signer digest algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.3">RFC-8624 Section 3.3</a>.',
    ),
  ),
  'KeyTag?': type(SigningKeyTagSchema).and(
    type('unknown').describe(
      'An integer used to identify the DNSSEC record for the domain name. The process used to calculate the value is described in <a href="https://tools.ietf.org/rfc/rfc4034.txt">RFC-4034 Appendix B</a>.',
    ),
  ),
  'DigestValue?': type(SigningKeyStringSchema).and(
    type('unknown').describe(
      'A cryptographic digest of a DNSKEY resource record (RR). DNSKEY records are used to publish the public key that resolvers can use to verify DNSSEC signatures that are used to secure certain kinds of information provided by the DNS system.',
    ),
  ),
  'PublicKey?': type(SigningKeyStringSchema).and(
    type('unknown').describe(
      'The public key, represented as a Base64 encoding, as required by <a href="https://tools.ietf.org/rfc/rfc4034.txt"> RFC-4034 Page 5</a>.',
    ),
  ),
  'DSRecord?': type(SigningKeyStringSchema).and(
    type('unknown').describe('A string that represents a delegation signer (DS) record.'),
  ),
  'DNSKEYRecord?': type(SigningKeyStringSchema).and(
    type('unknown').describe('A string that represents a DNSKEY record.'),
  ),
  'Status?': type(SigningKeyStatusSchema).and(
    type('unknown').describe(
      '<p>A string that represents the current key-signing key (KSK) status.</p> <p>Status can have one of the following values:</p> <dl> <dt>ACTIVE</dt> <dd> <p>The KSK is being used for signing.</p> </dd> <dt>INACTIVE</dt> <dd> <p>The KSK is not being used for signing.</p> </dd> <dt>DELETING</dt> <dd> <p>The KSK is in the process of being deleted.</p> </dd> <dt>ACTION_NEEDED</dt> <dd> <p>There is a problem with the KSK that requires you to take action to resolve. For example, the customer managed key might have been deleted, or the permissions for the customer managed key might have been changed.</p> </dd> <dt>INTERNAL_FAILURE</dt> <dd> <p>There was an error during a request. Before you can continue to work with DNSSEC signing, including actions that involve this KSK, you must correct the problem. For example, you may need to activate or deactivate the KSK.</p> </dd> </dl>',
    ),
  ),
  'StatusMessage?': type(SigningKeyStatusMessageSchema).and(
    type('unknown').describe(
      'The status message provided for the following key-signing key (KSK) statuses: <code>ACTION_NEEDED</code> or <code>INTERNAL_FAILURE</code>. The status message includes information about what the problem might be and steps that you can take to correct the issue.',
    ),
  ),
  'CreatedDate?': type(TimeStampSchema).and(
    type('unknown').describe('The date when the key-signing key (KSK) was created.'),
  ),
  'LastModifiedDate?': type(TimeStampSchema).and(
    type('unknown').describe('The last time that the key-signing key (KSK) was changed.'),
  ),
}).describe(
  'A key-signing key (KSK) is a complex type that represents a public/private key pair. The private key is used to generate a digital signature for the zone signing key (ZSK). The public key is stored in the DNS and is used to authenticate the ZSK. A KSK is always associated with a hosted zone; it cannot exist by itself.',
)

export type KeySigningKey = typeof KeySigningKeySchema.infer

export const CreateKeySigningKeyResponseSchema = type({
  ChangeInfo: ChangeInfoSchema,
  KeySigningKey: type(KeySigningKeySchema).and(
    type('unknown').describe('The key-signing key (KSK) that the request creates.'),
  ),
})

export type CreateKeySigningKeyResponse = typeof CreateKeySigningKeyResponseSchema.infer

export const InvalidArgumentSchema = type('unknown')

export type InvalidArgument = typeof InvalidArgumentSchema.infer

export const InvalidKeySigningKeyNameSchema = type('unknown')

export type InvalidKeySigningKeyName = typeof InvalidKeySigningKeyNameSchema.infer

export const KeySigningKeyAlreadyExistsSchema = type('unknown')

export type KeySigningKeyAlreadyExists = typeof KeySigningKeyAlreadyExistsSchema.infer

export const TooManyKeySigningKeysSchema = type('unknown')

export type TooManyKeySigningKeys = typeof TooManyKeySigningKeysSchema.infer

export const QueryLoggingConfigIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type QueryLoggingConfigId = typeof QueryLoggingConfigIdSchema.infer

export const CloudWatchLogsLogGroupArnSchema = type('string')

export type CloudWatchLogsLogGroupArn = typeof CloudWatchLogsLogGroupArnSchema.infer

export const QueryLoggingConfigSchema = type({
  Id: type(QueryLoggingConfigIdSchema).and(
    type('unknown').describe('The ID for a configuration for DNS query logging.'),
  ),
  HostedZoneId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the hosted zone that CloudWatch Logs is logging queries for. ',
    ),
  ),
  CloudWatchLogsLogGroupArn: type(CloudWatchLogsLogGroupArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the CloudWatch Logs log group that Amazon Route 53 is publishing logs to.',
    ),
  ),
}).describe('A complex type that contains information about a configuration for DNS query logging.')

export type QueryLoggingConfig = typeof QueryLoggingConfigSchema.infer

export const CreateQueryLoggingConfigResponseSchema = type({
  QueryLoggingConfig: type(QueryLoggingConfigSchema).and(
    type('unknown').describe(
      'A complex type that contains the ID for a query logging configuration, the ID of the hosted zone that you want to log queries for, and the ARN for the log group that you want Amazon Route 53 to send query logs to.',
    ),
  ),
})

export type CreateQueryLoggingConfigResponse = typeof CreateQueryLoggingConfigResponseSchema.infer

export const NoSuchCloudWatchLogsLogGroupSchema = type('unknown')

export type NoSuchCloudWatchLogsLogGroup = typeof NoSuchCloudWatchLogsLogGroupSchema.infer

export const QueryLoggingConfigAlreadyExistsSchema = type('unknown')

export type QueryLoggingConfigAlreadyExists = typeof QueryLoggingConfigAlreadyExistsSchema.infer

export const InsufficientCloudWatchLogsResourcePolicySchema = type('unknown')

export type InsufficientCloudWatchLogsResourcePolicy =
  typeof InsufficientCloudWatchLogsResourcePolicySchema.infer

export const CreateReusableDelegationSetResponseSchema = type({
  DelegationSet: type(DelegationSetSchema).and(
    type('unknown').describe('A complex type that contains name server information.'),
  ),
})

export type CreateReusableDelegationSetResponse =
  typeof CreateReusableDelegationSetResponseSchema.infer

export const DelegationSetAlreadyCreatedSchema = type('unknown')

export type DelegationSetAlreadyCreated = typeof DelegationSetAlreadyCreatedSchema.infer

export const HostedZoneNotFoundSchema = type('unknown')

export type HostedZoneNotFound = typeof HostedZoneNotFoundSchema.infer

export const DelegationSetAlreadyReusableSchema = type('unknown')

export type DelegationSetAlreadyReusable = typeof DelegationSetAlreadyReusableSchema.infer

export const TrafficPolicyIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters'))

export type TrafficPolicyId = typeof TrafficPolicyIdSchema.infer

export const TrafficPolicyVersionSchema = type('number.integer >= 1 & number.integer <= 1000')

export type TrafficPolicyVersion = typeof TrafficPolicyVersionSchema.infer

export const TrafficPolicyNameSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
)

export type TrafficPolicyName = typeof TrafficPolicyNameSchema.infer

export const TrafficPolicyDocumentSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 102400 || ctx.mustBe('at most 102400 characters'),
)

export type TrafficPolicyDocument = typeof TrafficPolicyDocumentSchema.infer

export const TrafficPolicyCommentSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type TrafficPolicyComment = typeof TrafficPolicyCommentSchema.infer

export const TrafficPolicySchema = type({
  Id: type(TrafficPolicyIdSchema).and(
    type('unknown').describe(
      'The ID that Amazon Route 53 assigned to a traffic policy when you created it.',
    ),
  ),
  Version: type(TrafficPolicyVersionSchema).and(
    type('unknown').describe(
      'The version number that Amazon Route 53 assigns to a traffic policy. For a new traffic policy, the value of <code>Version</code> is always 1.',
    ),
  ),
  Name: type(TrafficPolicyNameSchema).and(
    type('unknown').describe('The name that you specified when you created the traffic policy.'),
  ),
  Type: type(RRTypeSchema).and(
    type('unknown').describe(
      'The DNS type of the resource record sets that Amazon Route 53 creates when you use a traffic policy to create a traffic policy instance.',
    ),
  ),
  Document: type(TrafficPolicyDocumentSchema).and(
    type('unknown').describe(
      'The definition of a traffic policy in JSON format. You specify the JSON document to use for a new traffic policy in the <code>CreateTrafficPolicy</code> request. For more information about the JSON format, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/api-policies-traffic-policy-document-format.html">Traffic Policy Document Format</a>.',
    ),
  ),
  'Comment?': type(TrafficPolicyCommentSchema).and(
    type('unknown').describe(
      'The comment that you specify in the <code>CreateTrafficPolicy</code> request, if any.',
    ),
  ),
}).describe('A complex type that contains settings for a traffic policy.')

export type TrafficPolicy = typeof TrafficPolicySchema.infer

export const CreateTrafficPolicyResponseSchema = type({
  TrafficPolicy: type(TrafficPolicySchema).and(
    type('unknown').describe('A complex type that contains settings for the new traffic policy.'),
  ),
}).describe(
  'A complex type that contains the response information for the <code>CreateTrafficPolicy</code> request.',
)

export type CreateTrafficPolicyResponse = typeof CreateTrafficPolicyResponseSchema.infer

export const TooManyTrafficPoliciesSchema = type('unknown')

export type TooManyTrafficPolicies = typeof TooManyTrafficPoliciesSchema.infer

export const TrafficPolicyAlreadyExistsSchema = type('unknown')

export type TrafficPolicyAlreadyExists = typeof TrafficPolicyAlreadyExistsSchema.infer

export const InvalidTrafficPolicyDocumentSchema = type('unknown')

export type InvalidTrafficPolicyDocument = typeof InvalidTrafficPolicyDocumentSchema.infer

export const TrafficPolicyInstanceStateSchema = type('string')

export type TrafficPolicyInstanceState = typeof TrafficPolicyInstanceStateSchema.infer

export const MessageSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type Message = typeof MessageSchema.infer

export const TrafficPolicyInstanceSchema = type({
  Id: type(TrafficPolicyInstanceIdSchema).and(
    type('unknown').describe(
      'The ID that Amazon Route 53 assigned to the new traffic policy instance.',
    ),
  ),
  HostedZoneId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the hosted zone that Amazon Route 53 created resource record sets in.',
    ),
  ),
  Name: type(DNSNameSchema).and(
    type('unknown').describe(
      'The DNS name, such as www.example.com, for which Amazon Route 53 responds to queries by using the resource record sets that are associated with this traffic policy instance. ',
    ),
  ),
  TTL: type(TTLSchema).and(
    type('unknown').describe(
      'The TTL that Amazon Route 53 assigned to all of the resource record sets that it created in the specified hosted zone.',
    ),
  ),
  State: type(TrafficPolicyInstanceStateSchema).and(
    type('unknown').describe(
      "<p>The value of <code>State</code> is one of the following values:</p> <dl> <dt>Applied</dt> <dd> <p>Amazon Route 53 has finished creating resource record sets, and changes have propagated to all Route 53 edge locations.</p> </dd> <dt>Creating</dt> <dd> <p>Route 53 is creating the resource record sets. Use <code>GetTrafficPolicyInstance</code> to confirm that the <code>CreateTrafficPolicyInstance</code> request completed successfully.</p> </dd> <dt>Failed</dt> <dd> <p>Route 53 wasn't able to create or update the resource record sets. When the value of <code>State</code> is <code>Failed</code>, see <code>Message</code> for an explanation of what caused the request to fail.</p> </dd> </dl>",
    ),
  ),
  Message: type(MessageSchema).and(
    type('unknown').describe(
      'If <code>State</code> is <code>Failed</code>, an explanation of the reason for the failure. If <code>State</code> is another value, <code>Message</code> is empty.',
    ),
  ),
  TrafficPolicyId: type(TrafficPolicyIdSchema).and(
    type('unknown').describe(
      'The ID of the traffic policy that Amazon Route 53 used to create resource record sets in the specified hosted zone.',
    ),
  ),
  TrafficPolicyVersion: type(TrafficPolicyVersionSchema).and(
    type('unknown').describe(
      'The version of the traffic policy that Amazon Route 53 used to create resource record sets in the specified hosted zone.',
    ),
  ),
  TrafficPolicyType: type(RRTypeSchema).and(
    type('unknown').describe(
      'The DNS type that Amazon Route 53 assigned to all of the resource record sets that it created for this traffic policy instance. ',
    ),
  ),
}).describe('A complex type that contains settings for the new traffic policy instance.')

export type TrafficPolicyInstance = typeof TrafficPolicyInstanceSchema.infer

export const CreateTrafficPolicyInstanceResponseSchema = type({
  TrafficPolicyInstance: type(TrafficPolicyInstanceSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for the new traffic policy instance.',
    ),
  ),
}).describe(
  'A complex type that contains the response information for the <code>CreateTrafficPolicyInstance</code> request.',
)

export type CreateTrafficPolicyInstanceResponse =
  typeof CreateTrafficPolicyInstanceResponseSchema.infer

export const TooManyTrafficPolicyInstancesSchema = type('unknown')

export type TooManyTrafficPolicyInstances = typeof TooManyTrafficPolicyInstancesSchema.infer

export const NoSuchTrafficPolicySchema = type('unknown')

export type NoSuchTrafficPolicy = typeof NoSuchTrafficPolicySchema.infer

export const TrafficPolicyInstanceAlreadyExistsSchema = type('unknown')

export type TrafficPolicyInstanceAlreadyExists =
  typeof TrafficPolicyInstanceAlreadyExistsSchema.infer

export const CreateTrafficPolicyVersionResponseSchema = type({
  TrafficPolicy: type(TrafficPolicySchema).and(
    type('unknown').describe(
      'A complex type that contains settings for the new version of the traffic policy.',
    ),
  ),
}).describe(
  'A complex type that contains the response information for the <code>CreateTrafficPolicyVersion</code> request.',
)

export type CreateTrafficPolicyVersionResponse =
  typeof CreateTrafficPolicyVersionResponseSchema.infer

export const TooManyTrafficPolicyVersionsForCurrentPolicySchema = type('unknown')

export type TooManyTrafficPolicyVersionsForCurrentPolicy =
  typeof TooManyTrafficPolicyVersionsForCurrentPolicySchema.infer

export const CreateVPCAssociationAuthorizationResponseSchema = type({
  HostedZoneId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the hosted zone that you authorized associating a VPC with.',
    ),
  ),
  VPC: type(VPCSchema).and(
    type('unknown').describe('The VPC that you authorized associating with a hosted zone.'),
  ),
}).describe(
  'A complex type that contains the response information from a <code>CreateVPCAssociationAuthorization</code> request.',
)

export type CreateVPCAssociationAuthorizationResponse =
  typeof CreateVPCAssociationAuthorizationResponseSchema.infer

export const TooManyVPCAssociationAuthorizationsSchema = type('unknown')

export type TooManyVPCAssociationAuthorizations =
  typeof TooManyVPCAssociationAuthorizationsSchema.infer

export const DeactivateKeySigningKeyResponseSchema = type({ ChangeInfo: ChangeInfoSchema })

export type DeactivateKeySigningKeyResponse = typeof DeactivateKeySigningKeyResponseSchema.infer

export const KeySigningKeyInUseSchema = type('unknown')

export type KeySigningKeyInUse = typeof KeySigningKeyInUseSchema.infer

export const KeySigningKeyInParentDSRecordSchema = type('unknown')

export type KeySigningKeyInParentDSRecord = typeof KeySigningKeyInParentDSRecordSchema.infer

export const DeleteCidrCollectionResponseSchema = type({})

export type DeleteCidrCollectionResponse = typeof DeleteCidrCollectionResponseSchema.infer

export const CidrCollectionInUseExceptionSchema = type('unknown')

export type CidrCollectionInUseException = typeof CidrCollectionInUseExceptionSchema.infer

export const DeleteHealthCheckResponseSchema = type({}).describe('An empty element.')

export type DeleteHealthCheckResponse = typeof DeleteHealthCheckResponseSchema.infer

export const HealthCheckInUseSchema = type('unknown')

export type HealthCheckInUse = typeof HealthCheckInUseSchema.infer

export const DeleteHostedZoneResponseSchema = type({
  ChangeInfo: type(ChangeInfoSchema).and(
    type('unknown').describe(
      'A complex type that contains the ID, the status, and the date and time of a request to delete a hosted zone.',
    ),
  ),
}).describe('A complex type that contains the response to a <code>DeleteHostedZone</code> request.')

export type DeleteHostedZoneResponse = typeof DeleteHostedZoneResponseSchema.infer

export const HostedZoneNotEmptySchema = type('unknown')

export type HostedZoneNotEmpty = typeof HostedZoneNotEmptySchema.infer

export const DeleteKeySigningKeyResponseSchema = type({ ChangeInfo: ChangeInfoSchema })

export type DeleteKeySigningKeyResponse = typeof DeleteKeySigningKeyResponseSchema.infer

export const DeleteQueryLoggingConfigResponseSchema = type({})

export type DeleteQueryLoggingConfigResponse = typeof DeleteQueryLoggingConfigResponseSchema.infer

export const NoSuchQueryLoggingConfigSchema = type('unknown')

export type NoSuchQueryLoggingConfig = typeof NoSuchQueryLoggingConfigSchema.infer

export const DeleteReusableDelegationSetResponseSchema = type({}).describe('An empty element.')

export type DeleteReusableDelegationSetResponse =
  typeof DeleteReusableDelegationSetResponseSchema.infer

export const DelegationSetInUseSchema = type('unknown')

export type DelegationSetInUse = typeof DelegationSetInUseSchema.infer

export const DeleteTrafficPolicyResponseSchema = type({}).describe('An empty element.')

export type DeleteTrafficPolicyResponse = typeof DeleteTrafficPolicyResponseSchema.infer

export const TrafficPolicyInUseSchema = type('unknown')

export type TrafficPolicyInUse = typeof TrafficPolicyInUseSchema.infer

export const DeleteTrafficPolicyInstanceResponseSchema = type({}).describe('An empty element.')

export type DeleteTrafficPolicyInstanceResponse =
  typeof DeleteTrafficPolicyInstanceResponseSchema.infer

export const NoSuchTrafficPolicyInstanceSchema = type('unknown')

export type NoSuchTrafficPolicyInstance = typeof NoSuchTrafficPolicyInstanceSchema.infer

export const DeleteVPCAssociationAuthorizationResponseSchema = type({}).describe(
  'Empty response for the request.',
)

export type DeleteVPCAssociationAuthorizationResponse =
  typeof DeleteVPCAssociationAuthorizationResponseSchema.infer

export const VPCAssociationAuthorizationNotFoundSchema = type('unknown')

export type VPCAssociationAuthorizationNotFound =
  typeof VPCAssociationAuthorizationNotFoundSchema.infer

export const DisableHostedZoneDNSSECResponseSchema = type({ ChangeInfo: ChangeInfoSchema })

export type DisableHostedZoneDNSSECResponse = typeof DisableHostedZoneDNSSECResponseSchema.infer

export const DNSSECNotFoundSchema = type('unknown')

export type DNSSECNotFound = typeof DNSSECNotFoundSchema.infer

export const DisassociateVPCFromHostedZoneResponseSchema = type({
  ChangeInfo: type(ChangeInfoSchema).and(
    type('unknown').describe(
      'A complex type that describes the changes made to the specified private hosted zone.',
    ),
  ),
}).describe('A complex type that contains the response information for the disassociate request.')

export type DisassociateVPCFromHostedZoneResponse =
  typeof DisassociateVPCFromHostedZoneResponseSchema.infer

export const VPCAssociationNotFoundSchema = type('unknown')

export type VPCAssociationNotFound = typeof VPCAssociationNotFoundSchema.infer

export const LastVPCAssociationSchema = type('unknown')

export type LastVPCAssociation = typeof LastVPCAssociationSchema.infer

export const EnableHostedZoneDNSSECResponseSchema = type({ ChangeInfo: ChangeInfoSchema })

export type EnableHostedZoneDNSSECResponse = typeof EnableHostedZoneDNSSECResponseSchema.infer

export const KeySigningKeyWithActiveStatusNotFoundSchema = type('unknown')

export type KeySigningKeyWithActiveStatusNotFound =
  typeof KeySigningKeyWithActiveStatusNotFoundSchema.infer

export const HostedZonePartiallyDelegatedSchema = type('unknown')

export type HostedZonePartiallyDelegated = typeof HostedZonePartiallyDelegatedSchema.infer

export const AccountLimitTypeSchema = type(
  "'MAX_HEALTH_CHECKS_BY_OWNER' | 'MAX_HOSTED_ZONES_BY_OWNER' | 'MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER' | 'MAX_REUSABLE_DELEGATION_SETS_BY_OWNER' | 'MAX_TRAFFIC_POLICIES_BY_OWNER'",
)

export type AccountLimitType = typeof AccountLimitTypeSchema.infer

export const LimitValueSchema = type('number.integer >= 1')

export type LimitValue = typeof LimitValueSchema.infer

export const AccountLimitSchema = type({
  Type: type(AccountLimitTypeSchema).and(
    type('unknown').describe(
      '<p>The limit that you requested. Valid values include the following:</p> <ul> <li> <p> <b>MAX_HEALTH_CHECKS_BY_OWNER</b>: The maximum number of health checks that you can create using the current account.</p> </li> <li> <p> <b>MAX_HOSTED_ZONES_BY_OWNER</b>: The maximum number of hosted zones that you can create using the current account.</p> </li> <li> <p> <b>MAX_REUSABLE_DELEGATION_SETS_BY_OWNER</b>: The maximum number of reusable delegation sets that you can create using the current account.</p> </li> <li> <p> <b>MAX_TRAFFIC_POLICIES_BY_OWNER</b>: The maximum number of traffic policies that you can create using the current account.</p> </li> <li> <p> <b>MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER</b>: The maximum number of traffic policy instances that you can create using the current account. (Traffic policy instances are referred to as traffic flow policy records in the Amazon Route 53 console.)</p> </li> </ul>',
    ),
  ),
  Value: type(LimitValueSchema).and(
    type('unknown').describe(
      'The current value for the limit that is specified by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AccountLimit.html#Route53-Type-AccountLimit-Type">Type</a>.',
    ),
  ),
}).describe(
  'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
)

export type AccountLimit = typeof AccountLimitSchema.infer

export const UsageCountSchema = type('number.integer >= 0')

export type UsageCount = typeof UsageCountSchema.infer

export const GetAccountLimitResponseSchema = type({
  Limit: type(AccountLimitSchema).and(
    type('unknown').describe(
      'The current setting for the specified limit. For example, if you specified <code>MAX_HEALTH_CHECKS_BY_OWNER</code> for the value of <code>Type</code> in the request, the value of <code>Limit</code> is the maximum number of health checks that you can create using the current account.',
    ),
  ),
  Count: type(UsageCountSchema).and(
    type('unknown').describe(
      'The current number of entities that you have created of the specified type. For example, if you specified <code>MAX_HEALTH_CHECKS_BY_OWNER</code> for the value of <code>Type</code> in the request, the value of <code>Count</code> is the current number of health checks that you have created using the current account.',
    ),
  ),
}).describe('A complex type that contains the requested limit. ')

export type GetAccountLimitResponse = typeof GetAccountLimitResponseSchema.infer

export const GetChangeResponseSchema = type({
  ChangeInfo: type(ChangeInfoSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the specified change batch.',
    ),
  ),
}).describe('A complex type that contains the <code>ChangeInfo</code> element.')

export type GetChangeResponse = typeof GetChangeResponseSchema.infer

export const NoSuchChangeSchema = type('unknown')

export type NoSuchChange = typeof NoSuchChangeSchema.infer

export const IPAddressCidrSchema = type('string')

export type IPAddressCidr = typeof IPAddressCidrSchema.infer

export const CheckerIpRangesSchema = type(IPAddressCidrSchema).array()

export type CheckerIpRanges = typeof CheckerIpRangesSchema.infer

export const GetCheckerIpRangesResponseSchema = type({
  CheckerIpRanges: type(CheckerIpRangesSchema).and(
    type('unknown').describe(
      'A complex type that contains sorted list of IP ranges in CIDR format for Amazon Route 53 health checkers.',
    ),
  ),
}).describe('A complex type that contains the <code>CheckerIpRanges</code> element.')

export type GetCheckerIpRangesResponse = typeof GetCheckerIpRangesResponseSchema.infer

export const ServeSignatureSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type ServeSignature = typeof ServeSignatureSchema.infer

export const DNSSECStatusSchema = type({
  'ServeSignature?': type(ServeSignatureSchema).and(
    type('unknown').describe(
      '<p>A string that represents the current hosted zone signing status.</p> <p>Status can have one of the following values:</p> <dl> <dt>SIGNING</dt> <dd> <p>DNSSEC signing is enabled for the hosted zone.</p> </dd> <dt>NOT_SIGNING</dt> <dd> <p>DNSSEC signing is not enabled for the hosted zone.</p> </dd> <dt>DELETING</dt> <dd> <p>DNSSEC signing is in the process of being removed for the hosted zone.</p> </dd> <dt>ACTION_NEEDED</dt> <dd> <p>There is a problem with signing in the hosted zone that requires you to take action to resolve. For example, the customer managed key might have been deleted, or the permissions for the customer managed key might have been changed.</p> </dd> <dt>INTERNAL_FAILURE</dt> <dd> <p>There was an error during a request. Before you can continue to work with DNSSEC signing, including with key-signing keys (KSKs), you must correct the problem by enabling or disabling DNSSEC signing for the hosted zone.</p> </dd> </dl>',
    ),
  ),
  'StatusMessage?': type(SigningKeyStatusMessageSchema).and(
    type('unknown').describe(
      'The status message provided for the following DNSSEC signing status: <code>INTERNAL_FAILURE</code>. The status message includes information about what the problem might be and steps that you can take to correct the issue.',
    ),
  ),
}).describe('A string repesenting the status of DNSSEC signing.')

export type DNSSECStatus = typeof DNSSECStatusSchema.infer

export const KeySigningKeysSchema = type(KeySigningKeySchema).array()

export type KeySigningKeys = typeof KeySigningKeysSchema.infer

export const GetDNSSECResponseSchema = type({
  Status: type(DNSSECStatusSchema).and(
    type('unknown').describe('A string repesenting the status of DNSSEC.'),
  ),
  KeySigningKeys: type(KeySigningKeysSchema).and(
    type('unknown').describe('The key-signing keys (KSKs) in your account.'),
  ),
})

export type GetDNSSECResponse = typeof GetDNSSECResponseSchema.infer

export const GeoLocationContinentNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))

export type GeoLocationContinentName = typeof GeoLocationContinentNameSchema.infer

export const GeoLocationCountryNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type GeoLocationCountryName = typeof GeoLocationCountryNameSchema.infer

export const GeoLocationSubdivisionNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type GeoLocationSubdivisionName = typeof GeoLocationSubdivisionNameSchema.infer

export const GeoLocationDetailsSchema = type({
  'ContinentCode?': type(GeoLocationContinentCodeSchema).and(
    type('unknown').describe('The two-letter code for the continent.'),
  ),
  'ContinentName?': type(GeoLocationContinentNameSchema).and(
    type('unknown').describe('The full name of the continent.'),
  ),
  'CountryCode?': type(GeoLocationCountryCodeSchema).and(
    type('unknown').describe('The two-letter code for the country.'),
  ),
  'CountryName?': type(GeoLocationCountryNameSchema).and(
    type('unknown').describe('The name of the country.'),
  ),
  'SubdivisionCode?': type(GeoLocationSubdivisionCodeSchema).and(
    type('unknown').describe(
      'The code for the subdivision, such as a particular state within the United States. For a list of US state abbreviations, see <a href="https://pe.usps.com/text/pub28/28apb.htm">Appendix B: Two–Letter State and Possession Abbreviations</a> on the United States Postal Service website. For a list of all supported subdivision codes, use the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListGeoLocations.html">ListGeoLocations</a> API.',
    ),
  ),
  'SubdivisionName?': type(GeoLocationSubdivisionNameSchema).and(
    type('unknown').describe(
      'The full name of the subdivision. Route 53 currently supports only states in the United States.',
    ),
  ),
}).describe(
  'A complex type that contains the codes and full continent, country, and subdivision names for the specified <code>geolocation</code> code.',
)

export type GeoLocationDetails = typeof GeoLocationDetailsSchema.infer

export const GetGeoLocationResponseSchema = type({
  GeoLocationDetails: type(GeoLocationDetailsSchema).and(
    type('unknown').describe(
      'A complex type that contains the codes and full continent, country, and subdivision names for the specified geolocation code.',
    ),
  ),
}).describe(
  'A complex type that contains the response information for the specified geolocation code.',
)

export type GetGeoLocationResponse = typeof GetGeoLocationResponseSchema.infer

export const NoSuchGeoLocationSchema = type('unknown')

export type NoSuchGeoLocation = typeof NoSuchGeoLocationSchema.infer

export const GetHealthCheckResponseSchema = type({
  HealthCheck: type(HealthCheckSchema).and(
    type('unknown').describe(
      'A complex type that contains information about one health check that is associated with the current Amazon Web Services account.',
    ),
  ),
}).describe('A complex type that contains the response to a <code>GetHealthCheck</code> request.')

export type GetHealthCheckResponse = typeof GetHealthCheckResponseSchema.infer

export const IncompatibleVersionSchema = type('unknown')

export type IncompatibleVersion = typeof IncompatibleVersionSchema.infer

export const HealthCheckCountSchema = type('number.integer')

export type HealthCheckCount = typeof HealthCheckCountSchema.infer

export const GetHealthCheckCountResponseSchema = type({
  HealthCheckCount: type(HealthCheckCountSchema).and(
    type('unknown').describe(
      'The number of health checks associated with the current Amazon Web Services account.',
    ),
  ),
}).describe(
  'A complex type that contains the response to a <code>GetHealthCheckCount</code> request.',
)

export type GetHealthCheckCountResponse = typeof GetHealthCheckCountResponseSchema.infer

export const StatusSchema = type('string')

export type Status = typeof StatusSchema.infer

export const StatusReportSchema = type({
  'Status?': type(StatusSchema).and(
    type('unknown').describe(
      'A description of the status of the health check endpoint as reported by one of the Amazon Route 53 health checkers.',
    ),
  ),
  'CheckedTime?': type(TimeStampSchema).and(
    type('unknown').describe(
      'The date and time that the health checker performed the health check in <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a> and Coordinated Universal Time (UTC). For example, the value <code>2017-03-27T17:48:16.751Z</code> represents March 27, 2017 at 17:48:16.751 UTC.',
    ),
  ),
}).describe(
  'A complex type that contains the status that one Amazon Route 53 health checker reports and the time of the health check.',
)

export type StatusReport = typeof StatusReportSchema.infer

export const HealthCheckObservationSchema = type({
  'Region?': type(HealthCheckRegionSchema).and(
    type('unknown').describe(
      'The region of the Amazon Route 53 health checker that provided the status in <code>StatusReport</code>.',
    ),
  ),
  'IPAddress?': type(IPAddressSchema).and(
    type('unknown').describe(
      'The IP address of the Amazon Route 53 health checker that provided the failure reason in <code>StatusReport</code>.',
    ),
  ),
  'StatusReport?': type(StatusReportSchema).and(
    type('unknown').describe(
      'A complex type that contains the last failure reason as reported by one Amazon Route 53 health checker and the time of the failed health check.',
    ),
  ),
}).describe(
  'A complex type that contains the last failure reason as reported by one Amazon Route 53 health checker.',
)

export type HealthCheckObservation = typeof HealthCheckObservationSchema.infer

export const HealthCheckObservationsSchema = type(
  type(HealthCheckObservationSchema).and('unknown'),
).array()

export type HealthCheckObservations = typeof HealthCheckObservationsSchema.infer

export const GetHealthCheckLastFailureReasonResponseSchema = type({
  HealthCheckObservations: type(HealthCheckObservationsSchema).and(
    type('unknown').describe(
      'A list that contains one <code>Observation</code> element for each Amazon Route 53 health checker that is reporting a last failure reason. ',
    ),
  ),
}).describe(
  'A complex type that contains the response to a <code>GetHealthCheckLastFailureReason</code> request.',
)

export type GetHealthCheckLastFailureReasonResponse =
  typeof GetHealthCheckLastFailureReasonResponseSchema.infer

export const GetHealthCheckStatusResponseSchema = type({
  HealthCheckObservations: type(HealthCheckObservationsSchema).and(
    type('unknown').describe(
      'A list that contains one <code>HealthCheckObservation</code> element for each Amazon Route 53 health checker that is reporting a status about the health check endpoint.',
    ),
  ),
}).describe('A complex type that contains the response to a <code>GetHealthCheck</code> request.')

export type GetHealthCheckStatusResponse = typeof GetHealthCheckStatusResponseSchema.infer

export const VPCsSchema = type(type(type(VPCSchema).and('unknown')).array())
  .and(type('unknown[] >= 1'))
  .describe('(Private hosted zones only) A list of <code>VPC</code> elements.')

export type VPCs = typeof VPCsSchema.infer

export const GetHostedZoneResponseSchema = type({
  HostedZone: type(HostedZoneSchema).and(
    type('unknown').describe(
      'A complex type that contains general information about the specified hosted zone.',
    ),
  ),
  'DelegationSet?': type(DelegationSetSchema).and(
    type('unknown').describe(
      'A complex type that lists the Amazon Route 53 name servers for the specified hosted zone.',
    ),
  ),
  'VPCs?': type(VPCsSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the VPCs that are associated with the specified hosted zone.',
    ),
  ),
}).describe('A complex type that contain the response to a <code>GetHostedZone</code> request.')

export type GetHostedZoneResponse = typeof GetHostedZoneResponseSchema.infer

export const HostedZoneCountSchema = type('number.integer')

export type HostedZoneCount = typeof HostedZoneCountSchema.infer

export const GetHostedZoneCountResponseSchema = type({
  HostedZoneCount: type(HostedZoneCountSchema).and(
    type('unknown').describe(
      'The total number of public and private hosted zones that are associated with the current Amazon Web Services account.',
    ),
  ),
}).describe(
  'A complex type that contains the response to a <code>GetHostedZoneCount</code> request.',
)

export type GetHostedZoneCountResponse = typeof GetHostedZoneCountResponseSchema.infer

export const HostedZoneLimitTypeSchema = type(
  "'MAX_RRSETS_BY_ZONE' | 'MAX_VPCS_ASSOCIATED_BY_ZONE'",
)

export type HostedZoneLimitType = typeof HostedZoneLimitTypeSchema.infer

export const HostedZoneLimitSchema = type({
  Type: type(HostedZoneLimitTypeSchema).and(
    type('unknown').describe(
      '<p>The limit that you requested. Valid values include the following:</p> <ul> <li> <p> <b>MAX_RRSETS_BY_ZONE</b>: The maximum number of records that you can create in the specified hosted zone.</p> </li> <li> <p> <b>MAX_VPCS_ASSOCIATED_BY_ZONE</b>: The maximum number of Amazon VPCs that you can associate with the specified private hosted zone.</p> </li> </ul>',
    ),
  ),
  Value: type(LimitValueSchema).and(
    type('unknown').describe(
      'The current value for the limit that is specified by <code>Type</code>.',
    ),
  ),
}).describe(
  'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
)

export type HostedZoneLimit = typeof HostedZoneLimitSchema.infer

export const GetHostedZoneLimitResponseSchema = type({
  Limit: type(HostedZoneLimitSchema).and(
    type('unknown').describe(
      'The current setting for the specified limit. For example, if you specified <code>MAX_RRSETS_BY_ZONE</code> for the value of <code>Type</code> in the request, the value of <code>Limit</code> is the maximum number of records that you can create in the specified hosted zone.',
    ),
  ),
  Count: type(UsageCountSchema).and(
    type('unknown').describe(
      'The current number of entities that you have created of the specified type. For example, if you specified <code>MAX_RRSETS_BY_ZONE</code> for the value of <code>Type</code> in the request, the value of <code>Count</code> is the current number of records that you have created in the specified hosted zone.',
    ),
  ),
}).describe('A complex type that contains the requested limit. ')

export type GetHostedZoneLimitResponse = typeof GetHostedZoneLimitResponseSchema.infer

export const HostedZoneNotPrivateSchema = type('unknown')

export type HostedZoneNotPrivate = typeof HostedZoneNotPrivateSchema.infer

export const GetQueryLoggingConfigResponseSchema = type({
  QueryLoggingConfig: type(QueryLoggingConfigSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the query logging configuration that you specified in a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetQueryLoggingConfig.html">GetQueryLoggingConfig</a> request.',
    ),
  ),
})

export type GetQueryLoggingConfigResponse = typeof GetQueryLoggingConfigResponseSchema.infer

export const GetReusableDelegationSetResponseSchema = type({
  DelegationSet: type(DelegationSetSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the reusable delegation set.',
    ),
  ),
}).describe(
  'A complex type that contains the response to the <code>GetReusableDelegationSet</code> request.',
)

export type GetReusableDelegationSetResponse = typeof GetReusableDelegationSetResponseSchema.infer

export const ReusableDelegationSetLimitTypeSchema = type("'MAX_ZONES_BY_REUSABLE_DELEGATION_SET'")

export type ReusableDelegationSetLimitType = typeof ReusableDelegationSetLimitTypeSchema.infer

export const ReusableDelegationSetLimitSchema = type({
  Type: type(ReusableDelegationSetLimitTypeSchema).and(
    type('unknown').describe(
      'The limit that you requested: <code>MAX_ZONES_BY_REUSABLE_DELEGATION_SET</code>, the maximum number of hosted zones that you can associate with the specified reusable delegation set.',
    ),
  ),
  Value: type(LimitValueSchema).and(
    type('unknown').describe(
      'The current value for the <code>MAX_ZONES_BY_REUSABLE_DELEGATION_SET</code> limit.',
    ),
  ),
}).describe(
  'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
)

export type ReusableDelegationSetLimit = typeof ReusableDelegationSetLimitSchema.infer

export const GetReusableDelegationSetLimitResponseSchema = type({
  Limit: type(ReusableDelegationSetLimitSchema).and(
    type('unknown').describe(
      'The current setting for the limit on hosted zones that you can associate with the specified reusable delegation set.',
    ),
  ),
  Count: type(UsageCountSchema).and(
    type('unknown').describe(
      'The current number of hosted zones that you can associate with the specified reusable delegation set.',
    ),
  ),
}).describe('A complex type that contains the requested limit. ')

export type GetReusableDelegationSetLimitResponse =
  typeof GetReusableDelegationSetLimitResponseSchema.infer

export const GetTrafficPolicyResponseSchema = type({
  TrafficPolicy: type(TrafficPolicySchema).and(
    type('unknown').describe(
      'A complex type that contains settings for the specified traffic policy.',
    ),
  ),
}).describe('A complex type that contains the response information for the request.')

export type GetTrafficPolicyResponse = typeof GetTrafficPolicyResponseSchema.infer

export const GetTrafficPolicyInstanceResponseSchema = type({
  TrafficPolicyInstance: type(TrafficPolicyInstanceSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for the traffic policy instance.',
    ),
  ),
}).describe(
  'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
)

export type GetTrafficPolicyInstanceResponse = typeof GetTrafficPolicyInstanceResponseSchema.infer

export const TrafficPolicyInstanceCountSchema = type('number.integer')

export type TrafficPolicyInstanceCount = typeof TrafficPolicyInstanceCountSchema.infer

export const GetTrafficPolicyInstanceCountResponseSchema = type({
  TrafficPolicyInstanceCount: type(TrafficPolicyInstanceCountSchema).and(
    type('unknown').describe(
      'The number of traffic policy instances that are associated with the current Amazon Web Services account.',
    ),
  ),
}).describe(
  'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
)

export type GetTrafficPolicyInstanceCountResponse =
  typeof GetTrafficPolicyInstanceCountResponseSchema.infer

export const PaginationTokenSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type PaginationToken = typeof PaginationTokenSchema.infer

export const CidrBlockSummarySchema = type({
  'CidrBlock?': type(CidrSchema).and(type('unknown').describe('Value for the CIDR block.')),
  'LocationName?': type(CidrLocationNameDefaultNotAllowedSchema).and(
    type('unknown').describe('The location name of the CIDR block.'),
  ),
}).describe('A complex type that lists the CIDR blocks.')

export type CidrBlockSummary = typeof CidrBlockSummarySchema.infer

export const CidrBlockSummariesSchema = type(CidrBlockSummarySchema).array()

export type CidrBlockSummaries = typeof CidrBlockSummariesSchema.infer

export const ListCidrBlocksResponseSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      '<p>An opaque pagination token to indicate where the service is to begin enumerating results. </p> <p>If no value is provided, the listing of results starts from the beginning.</p>',
    ),
  ),
  'CidrBlocks?': type(CidrBlockSummariesSchema).and(
    type('unknown').describe('A complex type that contains information about the CIDR blocks.'),
  ),
})

export type ListCidrBlocksResponse = typeof ListCidrBlocksResponseSchema.infer

export const NoSuchCidrLocationExceptionSchema = type('unknown')

export type NoSuchCidrLocationException = typeof NoSuchCidrLocationExceptionSchema.infer

export const CollectionSummarySchema = type({
  'Arn?': type(ARNSchema).and(
    type('unknown').describe(
      'The ARN of the collection summary. Can be used to reference the collection in IAM policy or cross-account.',
    ),
  ),
  'Id?': type(UUIDSchema).and(type('unknown').describe('Unique ID for the CIDR collection.')),
  'Name?': type(CollectionNameSchema).and(
    type('unknown').describe('The name of a CIDR collection.'),
  ),
  'Version?': type(CollectionVersionSchema).and(
    type('unknown').describe(
      'A sequential counter that Route 53 sets to 1 when you create a CIDR collection and increments by 1 each time you update settings for the CIDR collection.',
    ),
  ),
}).describe(
  'A complex type that is an entry in an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CidrCollection.html">CidrCollection</a> array.',
)

export type CollectionSummary = typeof CollectionSummarySchema.infer

export const CollectionSummariesSchema = type(CollectionSummarySchema).array()

export type CollectionSummaries = typeof CollectionSummariesSchema.infer

export const ListCidrCollectionsResponseSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      '<p>An opaque pagination token to indicate where the service is to begin enumerating results.</p> <p>If no value is provided, the listing of results starts from the beginning.</p>',
    ),
  ),
  'CidrCollections?': type(CollectionSummariesSchema).and(
    type('unknown').describe('A complex type with information about the CIDR collection.'),
  ),
})

export type ListCidrCollectionsResponse = typeof ListCidrCollectionsResponseSchema.infer

export const LocationSummarySchema = type({
  'LocationName?': type(CidrLocationNameDefaultAllowedSchema).and(
    type('unknown').describe('A string that specifies a location name.'),
  ),
}).describe('A complex type that contains information about the CIDR location.')

export type LocationSummary = typeof LocationSummarySchema.infer

export const LocationSummariesSchema = type(LocationSummarySchema).array()

export type LocationSummaries = typeof LocationSummariesSchema.infer

export const ListCidrLocationsResponseSchema = type({
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      '<p>An opaque pagination token to indicate where the service is to begin enumerating results.</p> <p>If no value is provided, the listing of results starts from the beginning.</p>',
    ),
  ),
  'CidrLocations?': type(LocationSummariesSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the list of CIDR locations.',
    ),
  ),
})

export type ListCidrLocationsResponse = typeof ListCidrLocationsResponseSchema.infer

export const GeoLocationDetailsListSchema = type(
  type(GeoLocationDetailsSchema).and('unknown'),
).array()

export type GeoLocationDetailsList = typeof GeoLocationDetailsListSchema.infer

export const PageTruncatedSchema = type('boolean')

export type PageTruncated = typeof PageTruncatedSchema.infer

export const PageMaxItemsSchema = type('string')

export type PageMaxItems = typeof PageMaxItemsSchema.infer

export const ListGeoLocationsResponseSchema = type({
  GeoLocationDetailsList: type(GeoLocationDetailsListSchema).and(
    type('unknown').describe(
      'A complex type that contains one <code>GeoLocationDetails</code> element for each location that Amazon Route 53 supports for geolocation.',
    ),
  ),
  IsTruncated: type(PageTruncatedSchema).and(
    type('unknown').describe(
      'A value that indicates whether more locations remain to be listed after the last location in this response. If so, the value of <code>IsTruncated</code> is <code>true</code>. To get more values, submit another request and include the values of <code>NextContinentCode</code>, <code>NextCountryCode</code>, and <code>NextSubdivisionCode</code> in the <code>startcontinentcode</code>, <code>startcountrycode</code>, and <code>startsubdivisioncode</code>, as applicable.',
    ),
  ),
  'NextContinentCode?': type(GeoLocationContinentCodeSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, you can make a follow-up request to display more locations. Enter the value of <code>NextContinentCode</code> in the <code>startcontinentcode</code> parameter in another <code>ListGeoLocations</code> request.',
    ),
  ),
  'NextCountryCode?': type(GeoLocationCountryCodeSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, you can make a follow-up request to display more locations. Enter the value of <code>NextCountryCode</code> in the <code>startcountrycode</code> parameter in another <code>ListGeoLocations</code> request.',
    ),
  ),
  'NextSubdivisionCode?': type(GeoLocationSubdivisionCodeSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, you can make a follow-up request to display more locations. Enter the value of <code>NextSubdivisionCode</code> in the <code>startsubdivisioncode</code> parameter in another <code>ListGeoLocations</code> request.',
    ),
  ),
  MaxItems: type(PageMaxItemsSchema).and(
    type('unknown').describe(
      'The value that you specified for <code>MaxItems</code> in the request.',
    ),
  ),
}).describe('A complex type containing the response information for the request.')

export type ListGeoLocationsResponse = typeof ListGeoLocationsResponseSchema.infer

export const HealthChecksSchema = type(type(HealthCheckSchema).and('unknown')).array()

export type HealthChecks = typeof HealthChecksSchema.infer

export const PageMarkerSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)

export type PageMarker = typeof PageMarkerSchema.infer

export const ListHealthChecksResponseSchema = type({
  HealthChecks: type(HealthChecksSchema).and(
    type('unknown').describe(
      'A complex type that contains one <code>HealthCheck</code> element for each health check that is associated with the current Amazon Web Services account.',
    ),
  ),
  Marker: type(PageMarkerSchema).and(
    type('unknown').describe(
      'For the second and subsequent calls to <code>ListHealthChecks</code>, <code>Marker</code> is the value that you specified for the <code>marker</code> parameter in the previous request.',
    ),
  ),
  IsTruncated: type(PageTruncatedSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more health checks to be listed. If the response was truncated, you can get the next group of health checks by submitting another <code>ListHealthChecks</code> request and specifying the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
    ),
  ),
  'NextMarker?': type(PageMarkerSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextMarker</code> identifies the first health check that Amazon Route 53 returns if you submit another <code>ListHealthChecks</code> request and specify the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
    ),
  ),
  MaxItems: type(PageMaxItemsSchema).and(
    type('unknown').describe(
      'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListHealthChecks</code> that produced the current response.',
    ),
  ),
}).describe('A complex type that contains the response to a <code>ListHealthChecks</code> request.')

export type ListHealthChecksResponse = typeof ListHealthChecksResponseSchema.infer

export const HostedZonesSchema = type(type(HostedZoneSchema).and('unknown')).array()

export type HostedZones = typeof HostedZonesSchema.infer

export const ListHostedZonesResponseSchema = type({
  HostedZones: type(HostedZonesSchema).and(
    type('unknown').describe(
      'A complex type that contains general information about the hosted zone.',
    ),
  ),
  Marker: type(PageMarkerSchema).and(
    type('unknown').describe(
      'For the second and subsequent calls to <code>ListHostedZones</code>, <code>Marker</code> is the value that you specified for the <code>marker</code> parameter in the request that produced the current response.',
    ),
  ),
  IsTruncated: type(PageTruncatedSchema).and(
    type('unknown').describe(
      'A flag indicating whether there are more hosted zones to be listed. If the response was truncated, you can get more hosted zones by submitting another <code>ListHostedZones</code> request and specifying the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
    ),
  ),
  'NextMarker?': type(PageMarkerSchema).and(
    type('unknown').describe(
      '<p>If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextMarker</code> identifies the first hosted zone in the next group of hosted zones. Submit another <code>ListHostedZones</code> request, and specify the value of <code>NextMarker</code> from the response in the <code>marker</code> parameter.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
    ),
  ),
  MaxItems: type(PageMaxItemsSchema).and(
    type('unknown').describe(
      'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListHostedZones</code> that produced the current response.',
    ),
  ),
})

export type ListHostedZonesResponse = typeof ListHostedZonesResponseSchema.infer

export const ListHostedZonesByNameResponseSchema = type({
  HostedZones: type(HostedZonesSchema).and(
    type('unknown').describe(
      'A complex type that contains general information about the hosted zone.',
    ),
  ),
  'DNSName?': type(DNSNameSchema).and(
    type('unknown').describe(
      'For the second and subsequent calls to <code>ListHostedZonesByName</code>, <code>DNSName</code> is the value that you specified for the <code>dnsname</code> parameter in the request that produced the current response.',
    ),
  ),
  'HostedZoneId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID that Amazon Route 53 assigned to the hosted zone when you created it.',
    ),
  ),
  IsTruncated: type(PageTruncatedSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more hosted zones to be listed. If the response was truncated, you can get the next group of <code>maxitems</code> hosted zones by calling <code>ListHostedZonesByName</code> again and specifying the values of <code>NextDNSName</code> and <code>NextHostedZoneId</code> elements in the <code>dnsname</code> and <code>hostedzoneid</code> parameters.',
    ),
  ),
  'NextDNSName?': type(DNSNameSchema).and(
    type('unknown').describe(
      '<p>If <code>IsTruncated</code> is true, the value of <code>NextDNSName</code> is the name of the first hosted zone in the next group of <code>maxitems</code> hosted zones. Call <code>ListHostedZonesByName</code> again and specify the value of <code>NextDNSName</code> and <code>NextHostedZoneId</code> in the <code>dnsname</code> and <code>hostedzoneid</code> parameters, respectively.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
    ),
  ),
  'NextHostedZoneId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextHostedZoneId</code> identifies the first hosted zone in the next group of <code>maxitems</code> hosted zones. Call <code>ListHostedZonesByName</code> again and specify the value of <code>NextDNSName</code> and <code>NextHostedZoneId</code> in the <code>dnsname</code> and <code>hostedzoneid</code> parameters, respectively.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
    ),
  ),
  MaxItems: type(PageMaxItemsSchema).and(
    type('unknown').describe(
      'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListHostedZonesByName</code> that produced the current response.',
    ),
  ),
}).describe('A complex type that contains the response information for the request.')

export type ListHostedZonesByNameResponse = typeof ListHostedZonesByNameResponseSchema.infer

export const AWSAccountIDSchema = type('string')

export type AWSAccountID = typeof AWSAccountIDSchema.infer

export const HostedZoneOwningServiceSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'),
)

export type HostedZoneOwningService = typeof HostedZoneOwningServiceSchema.infer

export const HostedZoneOwnerSchema = type({
  'OwningAccount?': type(AWSAccountIDSchema).and(
    type('unknown').describe(
      'If the hosted zone was created by an Amazon Web Services account, or was created by an Amazon Web Services service that creates hosted zones using the current account, <code>OwningAccount</code> contains the account ID of that account. For example, when you use Cloud Map to create a hosted zone, Cloud Map creates the hosted zone using the current Amazon Web Services account. ',
    ),
  ),
  'OwningService?': type(HostedZoneOwningServiceSchema).and(
    type('unknown').describe(
      'If an Amazon Web Services service uses its own account to create a hosted zone and associate the specified VPC with that hosted zone, <code>OwningService</code> contains an abbreviation that identifies the service. For example, if Amazon Elastic File System (Amazon EFS) created a hosted zone and associated a VPC with the hosted zone, the value of <code>OwningService</code> is <code>efs.amazonaws.com</code>.',
    ),
  ),
}).describe(
  'A complex type that identifies a hosted zone that a specified Amazon VPC is associated with and the owner of the hosted zone. If there is a value for <code>OwningAccount</code>, there is no value for <code>OwningService</code>, and vice versa. ',
)

export type HostedZoneOwner = typeof HostedZoneOwnerSchema.infer

export const HostedZoneSummarySchema = type({
  HostedZoneId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The Route 53 hosted zone ID of a private hosted zone that the specified VPC is associated with.',
    ),
  ),
  Name: type(DNSNameSchema).and(
    type('unknown').describe(
      'The name of the private hosted zone, such as <code>example.com</code>.',
    ),
  ),
  Owner: type(HostedZoneOwnerSchema).and(
    type('unknown').describe(
      'The owner of a private hosted zone that the specified VPC is associated with. The owner can be either an Amazon Web Services account or an Amazon Web Services service.',
    ),
  ),
}).describe(
  'In the response to a <code>ListHostedZonesByVPC</code> request, the <code>HostedZoneSummaries</code> element contains one <code>HostedZoneSummary</code> element for each hosted zone that the specified Amazon VPC is associated with. Each <code>HostedZoneSummary</code> element contains the hosted zone name and ID, and information about who owns the hosted zone.',
)

export type HostedZoneSummary = typeof HostedZoneSummarySchema.infer

export const HostedZoneSummariesSchema = type(type(HostedZoneSummarySchema).and('unknown')).array()

export type HostedZoneSummaries = typeof HostedZoneSummariesSchema.infer

export const ListHostedZonesByVPCResponseSchema = type({
  HostedZoneSummaries: type(HostedZoneSummariesSchema).and(
    type('unknown').describe(
      'A list that contains one <code>HostedZoneSummary</code> element for each hosted zone that the specified Amazon VPC is associated with. Each <code>HostedZoneSummary</code> element contains the hosted zone name and ID, and information about who owns the hosted zone.',
    ),
  ),
  MaxItems: type(PageMaxItemsSchema).and(
    type('unknown').describe(
      'The value that you specified for <code>MaxItems</code> in the most recent <code>ListHostedZonesByVPC</code> request.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'The value that you will use for <code>NextToken</code> in the next <code>ListHostedZonesByVPC</code> request.',
    ),
  ),
})

export type ListHostedZonesByVPCResponse = typeof ListHostedZonesByVPCResponseSchema.infer

export const InvalidPaginationTokenSchema = type('unknown')

export type InvalidPaginationToken = typeof InvalidPaginationTokenSchema.infer

export const QueryLoggingConfigsSchema = type(type(QueryLoggingConfigSchema).and('unknown')).array()

export type QueryLoggingConfigs = typeof QueryLoggingConfigsSchema.infer

export const ListQueryLoggingConfigsResponseSchema = type({
  QueryLoggingConfigs: type(QueryLoggingConfigsSchema).and(
    type('unknown').describe(
      'An array that contains one <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_QueryLoggingConfig.html">QueryLoggingConfig</a> element for each configuration for DNS query logging that is associated with the current Amazon Web Services account.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      '<p>If a response includes the last of the query logging configurations that are associated with the current Amazon Web Services account, <code>NextToken</code> doesn\'t appear in the response.</p> <p>If a response doesn\'t include the last of the configurations, you can get more configurations by submitting another <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListQueryLoggingConfigs.html">ListQueryLoggingConfigs</a> request. Get the value of <code>NextToken</code> that Amazon Route 53 returned in the previous response and include it in <code>NextToken</code> in the next request.</p>',
    ),
  ),
})

export type ListQueryLoggingConfigsResponse = typeof ListQueryLoggingConfigsResponseSchema.infer

export const ResourceRecordSetsSchema = type(type(ResourceRecordSetSchema).and('unknown')).array()

export type ResourceRecordSets = typeof ResourceRecordSetsSchema.infer

export const ListResourceRecordSetsResponseSchema = type({
  ResourceRecordSets: type(ResourceRecordSetsSchema).and(
    type('unknown').describe('Information about multiple resource record sets.'),
  ),
  IsTruncated: type(PageTruncatedSchema).and(
    type('unknown').describe(
      'A flag that indicates whether more resource record sets remain to be listed. If your results were truncated, you can make a follow-up pagination request by using the <code>NextRecordName</code> element.',
    ),
  ),
  'NextRecordName?': type(DNSNameSchema).and(
    type('unknown').describe(
      '<p>If the results were truncated, the name of the next record in the list.</p> <p>This element is present only if <code>IsTruncated</code> is true. </p>',
    ),
  ),
  'NextRecordType?': type(RRTypeSchema).and(
    type('unknown').describe(
      '<p>If the results were truncated, the type of the next record in the list.</p> <p>This element is present only if <code>IsTruncated</code> is true. </p>',
    ),
  ),
  'NextRecordIdentifier?': type(ResourceRecordSetIdentifierSchema).and(
    type('unknown').describe(
      '<p> <i>Resource record sets that have a routing policy other than simple:</i> If results were truncated for a given DNS name and type, the value of <code>SetIdentifier</code> for the next resource record set that has the current DNS name and type.</p> <p>For information about routing policies, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html">Choosing a Routing Policy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
    ),
  ),
  MaxItems: type(PageMaxItemsSchema).and(
    type('unknown').describe('The maximum number of records you requested.'),
  ),
}).describe('A complex type that contains list information for the resource record set.')

export type ListResourceRecordSetsResponse = typeof ListResourceRecordSetsResponseSchema.infer

export const DelegationSetsSchema = type(type(DelegationSetSchema).and('unknown')).array()

export type DelegationSets = typeof DelegationSetsSchema.infer

export const ListReusableDelegationSetsResponseSchema = type({
  DelegationSets: type(DelegationSetsSchema).and(
    type('unknown').describe(
      'A complex type that contains one <code>DelegationSet</code> element for each reusable delegation set that was created by the current Amazon Web Services account.',
    ),
  ),
  Marker: type(PageMarkerSchema).and(
    type('unknown').describe(
      'For the second and subsequent calls to <code>ListReusableDelegationSets</code>, <code>Marker</code> is the value that you specified for the <code>marker</code> parameter in the request that produced the current response.',
    ),
  ),
  IsTruncated: type(PageTruncatedSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more reusable delegation sets to be listed.',
    ),
  ),
  'NextMarker?': type(PageMarkerSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextMarker</code> identifies the next reusable delegation set that Amazon Route 53 will return if you submit another <code>ListReusableDelegationSets</code> request and specify the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
    ),
  ),
  MaxItems: type(PageMaxItemsSchema).and(
    type('unknown').describe(
      'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListReusableDelegationSets</code> that produced the current response.',
    ),
  ),
}).describe(
  'A complex type that contains information about the reusable delegation sets that are associated with the current Amazon Web Services account.',
)

export type ListReusableDelegationSetsResponse =
  typeof ListReusableDelegationSetsResponseSchema.infer

export const TagResourceTypeSchema = type("'healthcheck' | 'hostedzone'")

export type TagResourceType = typeof TagResourceTypeSchema.infer

export const TagResourceIdSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)

export type TagResourceId = typeof TagResourceIdSchema.infer

export const TagListSchema = type(type(type(TagSchema).and('unknown')).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type TagList = typeof TagListSchema.infer

export const ResourceTagSetSchema = type({
  'ResourceType?': type(TagResourceTypeSchema).and(
    type('unknown').describe(
      '<p>The type of the resource.</p> <ul> <li> <p>The resource type for health checks is <code>healthcheck</code>.</p> </li> <li> <p>The resource type for hosted zones is <code>hostedzone</code>.</p> </li> </ul>',
    ),
  ),
  'ResourceId?': type(TagResourceIdSchema).and(
    type('unknown').describe('The ID for the specified resource.'),
  ),
  'Tags?': type(TagListSchema).and(
    type('unknown').describe('The tags associated with the specified resource.'),
  ),
}).describe('A complex type containing a resource and its associated tags.')

export type ResourceTagSet = typeof ResourceTagSetSchema.infer

export const ListTagsForResourceResponseSchema = type({
  ResourceTagSet: type(ResourceTagSetSchema).and(
    type('unknown').describe(
      'A <code>ResourceTagSet</code> containing tags associated with the specified resource.',
    ),
  ),
}).describe(
  'A complex type that contains information about the health checks or hosted zones for which you want to list tags.',
)

export type ListTagsForResourceResponse = typeof ListTagsForResourceResponseSchema.infer

export const ResourceTagSetListSchema = type(type(ResourceTagSetSchema).and('unknown')).array()

export type ResourceTagSetList = typeof ResourceTagSetListSchema.infer

export const ListTagsForResourcesResponseSchema = type({
  ResourceTagSets: type(ResourceTagSetListSchema).and(
    type('unknown').describe(
      'A list of <code>ResourceTagSet</code>s containing tags associated with the specified resources.',
    ),
  ),
}).describe('A complex type containing tags for the specified resources.')

export type ListTagsForResourcesResponse = typeof ListTagsForResourcesResponseSchema.infer

export const TrafficPolicySummarySchema = type({
  Id: type(TrafficPolicyIdSchema).and(
    type('unknown').describe(
      'The ID that Amazon Route 53 assigned to the traffic policy when you created it.',
    ),
  ),
  Name: type(TrafficPolicyNameSchema).and(
    type('unknown').describe(
      'The name that you specified for the traffic policy when you created it.',
    ),
  ),
  Type: type(RRTypeSchema).and(
    type('unknown').describe(
      'The DNS type of the resource record sets that Amazon Route 53 creates when you use a traffic policy to create a traffic policy instance.',
    ),
  ),
  LatestVersion: type(TrafficPolicyVersionSchema).and(
    type('unknown').describe('The version number of the latest version of the traffic policy.'),
  ),
  TrafficPolicyCount: type(TrafficPolicyVersionSchema).and(
    type('unknown').describe(
      'The number of traffic policies that are associated with the current Amazon Web Services account.',
    ),
  ),
}).describe(
  'A complex type that contains information about the latest version of one traffic policy that is associated with the current Amazon Web Services account.',
)

export type TrafficPolicySummary = typeof TrafficPolicySummarySchema.infer

export const TrafficPolicySummariesSchema = type(
  type(TrafficPolicySummarySchema).and('unknown'),
).array()

export type TrafficPolicySummaries = typeof TrafficPolicySummariesSchema.infer

export const ListTrafficPoliciesResponseSchema = type({
  TrafficPolicySummaries: type(TrafficPolicySummariesSchema).and(
    type('unknown').describe(
      'A list that contains one <code>TrafficPolicySummary</code> element for each traffic policy that was created by the current Amazon Web Services account.',
    ),
  ),
  IsTruncated: type(PageTruncatedSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more traffic policies to be listed. If the response was truncated, you can get the next group of traffic policies by submitting another <code>ListTrafficPolicies</code> request and specifying the value of <code>TrafficPolicyIdMarker</code> in the <code>TrafficPolicyIdMarker</code> request parameter.',
    ),
  ),
  TrafficPolicyIdMarker: type(TrafficPolicyIdSchema).and(
    type('unknown').describe(
      'If the value of <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyIdMarker</code> is the ID of the first traffic policy in the next group of <code>MaxItems</code> traffic policies.',
    ),
  ),
  MaxItems: type(PageMaxItemsSchema).and(
    type('unknown').describe(
      'The value that you specified for the <code>MaxItems</code> parameter in the <code>ListTrafficPolicies</code> request that produced the current response.',
    ),
  ),
}).describe('A complex type that contains the response information for the request.')

export type ListTrafficPoliciesResponse = typeof ListTrafficPoliciesResponseSchema.infer

export const TrafficPolicyInstancesSchema = type(
  type(TrafficPolicyInstanceSchema).and('unknown'),
).array()

export type TrafficPolicyInstances = typeof TrafficPolicyInstancesSchema.infer

export const ListTrafficPolicyInstancesResponseSchema = type({
  TrafficPolicyInstances: type(TrafficPolicyInstancesSchema).and(
    type('unknown').describe(
      'A list that contains one <code>TrafficPolicyInstance</code> element for each traffic policy instance that matches the elements in the request.',
    ),
  ),
  'HostedZoneIdMarker?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, <code>HostedZoneIdMarker</code> is the ID of the hosted zone of the first traffic policy instance that Route 53 will return if you submit another <code>ListTrafficPolicyInstances</code> request. ',
    ),
  ),
  'TrafficPolicyInstanceNameMarker?': type(DNSNameSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceNameMarker</code> is the name of the first traffic policy instance that Route 53 will return if you submit another <code>ListTrafficPolicyInstances</code> request. ',
    ),
  ),
  'TrafficPolicyInstanceTypeMarker?': type(RRTypeSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceTypeMarker</code> is the DNS type of the resource record sets that are associated with the first traffic policy instance that Amazon Route 53 will return if you submit another <code>ListTrafficPolicyInstances</code> request. ',
    ),
  ),
  IsTruncated: type(PageTruncatedSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more traffic policy instances to be listed. If the response was truncated, you can get more traffic policy instances by calling <code>ListTrafficPolicyInstances</code> again and specifying the values of the <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> in the corresponding request parameters.',
    ),
  ),
  MaxItems: type(PageMaxItemsSchema).and(
    type('unknown').describe(
      'The value that you specified for the <code>MaxItems</code> parameter in the call to <code>ListTrafficPolicyInstances</code> that produced the current response.',
    ),
  ),
}).describe('A complex type that contains the response information for the request.')

export type ListTrafficPolicyInstancesResponse =
  typeof ListTrafficPolicyInstancesResponseSchema.infer

export const ListTrafficPolicyInstancesByHostedZoneResponseSchema = type({
  TrafficPolicyInstances: type(TrafficPolicyInstancesSchema).and(
    type('unknown').describe(
      'A list that contains one <code>TrafficPolicyInstance</code> element for each traffic policy instance that matches the elements in the request. ',
    ),
  ),
  'TrafficPolicyInstanceNameMarker?': type(DNSNameSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceNameMarker</code> is the name of the first traffic policy instance in the next group of traffic policy instances.',
    ),
  ),
  'TrafficPolicyInstanceTypeMarker?': type(RRTypeSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is true, <code>TrafficPolicyInstanceTypeMarker</code> is the DNS type of the resource record sets that are associated with the first traffic policy instance in the next group of traffic policy instances.',
    ),
  ),
  IsTruncated: type(PageTruncatedSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more traffic policy instances to be listed. If the response was truncated, you can get the next group of traffic policy instances by submitting another <code>ListTrafficPolicyInstancesByHostedZone</code> request and specifying the values of <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> in the corresponding request parameters.',
    ),
  ),
  MaxItems: type(PageMaxItemsSchema).and(
    type('unknown').describe(
      'The value that you specified for the <code>MaxItems</code> parameter in the <code>ListTrafficPolicyInstancesByHostedZone</code> request that produced the current response.',
    ),
  ),
}).describe('A complex type that contains the response information for the request.')

export type ListTrafficPolicyInstancesByHostedZoneResponse =
  typeof ListTrafficPolicyInstancesByHostedZoneResponseSchema.infer

export const ListTrafficPolicyInstancesByPolicyResponseSchema = type({
  TrafficPolicyInstances: type(TrafficPolicyInstancesSchema).and(
    type('unknown').describe(
      'A list that contains one <code>TrafficPolicyInstance</code> element for each traffic policy instance that matches the elements in the request.',
    ),
  ),
  'HostedZoneIdMarker?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, <code>HostedZoneIdMarker</code> is the ID of the hosted zone of the first traffic policy instance in the next group of traffic policy instances.',
    ),
  ),
  'TrafficPolicyInstanceNameMarker?': type(DNSNameSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceNameMarker</code> is the name of the first traffic policy instance in the next group of <code>MaxItems</code> traffic policy instances.',
    ),
  ),
  'TrafficPolicyInstanceTypeMarker?': type(RRTypeSchema).and(
    type('unknown').describe(
      'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceTypeMarker</code> is the DNS type of the resource record sets that are associated with the first traffic policy instance in the next group of <code>MaxItems</code> traffic policy instances.',
    ),
  ),
  IsTruncated: type(PageTruncatedSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more traffic policy instances to be listed. If the response was truncated, you can get the next group of traffic policy instances by calling <code>ListTrafficPolicyInstancesByPolicy</code> again and specifying the values of the <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> elements in the corresponding request parameters.',
    ),
  ),
  MaxItems: type(PageMaxItemsSchema).and(
    type('unknown').describe(
      'The value that you specified for the <code>MaxItems</code> parameter in the call to <code>ListTrafficPolicyInstancesByPolicy</code> that produced the current response.',
    ),
  ),
}).describe('A complex type that contains the response information for the request.')

export type ListTrafficPolicyInstancesByPolicyResponse =
  typeof ListTrafficPolicyInstancesByPolicyResponseSchema.infer

export const TrafficPoliciesSchema = type(type(TrafficPolicySchema).and('unknown')).array()

export type TrafficPolicies = typeof TrafficPoliciesSchema.infer

export const TrafficPolicyVersionMarkerSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
)

export type TrafficPolicyVersionMarker = typeof TrafficPolicyVersionMarkerSchema.infer

export const ListTrafficPolicyVersionsResponseSchema = type({
  TrafficPolicies: type(TrafficPoliciesSchema).and(
    type('unknown').describe(
      'A list that contains one <code>TrafficPolicy</code> element for each traffic policy version that is associated with the specified traffic policy.',
    ),
  ),
  IsTruncated: type(PageTruncatedSchema).and(
    type('unknown').describe(
      'A flag that indicates whether there are more traffic policies to be listed. If the response was truncated, you can get the next group of traffic policies by submitting another <code>ListTrafficPolicyVersions</code> request and specifying the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
    ),
  ),
  TrafficPolicyVersionMarker: type(TrafficPolicyVersionMarkerSchema).and(
    type('unknown').describe(
      '<p>If <code>IsTruncated</code> is <code>true</code>, the value of <code>TrafficPolicyVersionMarker</code> identifies the first traffic policy that Amazon Route 53 will return if you submit another request. Call <code>ListTrafficPolicyVersions</code> again and specify the value of <code>TrafficPolicyVersionMarker</code> in the <code>TrafficPolicyVersionMarker</code> request parameter.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
    ),
  ),
  MaxItems: type(PageMaxItemsSchema).and(
    type('unknown').describe(
      'The value that you specified for the <code>maxitems</code> parameter in the <code>ListTrafficPolicyVersions</code> request that produced the current response.',
    ),
  ),
}).describe('A complex type that contains the response information for the request.')

export type ListTrafficPolicyVersionsResponse = typeof ListTrafficPolicyVersionsResponseSchema.infer

export const ListVPCAssociationAuthorizationsResponseSchema = type({
  HostedZoneId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the hosted zone that you can associate the listed VPCs with.',
    ),
  ),
  'NextToken?': type(PaginationTokenSchema).and(
    type('unknown').describe(
      'When the response includes a <code>NextToken</code> element, there are more VPCs that can be associated with the specified hosted zone. To get the next page of VPCs, submit another <code>ListVPCAssociationAuthorizations</code> request, and include the value of the <code>NextToken</code> element from the response in the <code>nexttoken</code> request parameter.',
    ),
  ),
  VPCs: type(VPCsSchema).and(
    type('unknown').describe(
      'The list of VPCs that are authorized to be associated with the specified hosted zone.',
    ),
  ),
}).describe('A complex type that contains the response information for the request.')

export type ListVPCAssociationAuthorizationsResponse =
  typeof ListVPCAssociationAuthorizationsResponseSchema.infer

export const NameserverSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))

export type Nameserver = typeof NameserverSchema.infer

export const RecordDataEntrySchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
  .describe(
    '<p>A value that Amazon Route 53 returned for this resource record set. A <code>RecordDataEntry</code> element is one of the following:</p> <ul> <li> <p>For non-alias resource record sets, a <code>RecordDataEntry</code> element contains one value in the resource record set. If the resource record set contains multiple values, the response includes one <code>RecordDataEntry</code> element for each value.</p> </li> <li> <p>For multiple resource record sets that have the same name and type, which includes weighted, latency, geolocation, and failover, a <code>RecordDataEntry</code> element contains the value from the appropriate resource record set based on the request.</p> </li> <li> <p>For alias resource record sets that refer to Amazon Web Services resources other than another resource record set, the <code>RecordDataEntry</code> element contains an IP address or a domain name for the Amazon Web Services resource, depending on the type of resource.</p> </li> <li> <p>For alias resource record sets that refer to other resource record sets, a <code>RecordDataEntry</code> element contains one value from the referenced resource record set. If the referenced resource record set contains multiple values, the response includes one <code>RecordDataEntry</code> element for each value.</p> </li> </ul>',
  )

export type RecordDataEntry = typeof RecordDataEntrySchema.infer

export const RecordDataSchema = type(type(RecordDataEntrySchema).and('unknown')).array()

export type RecordData = typeof RecordDataSchema.infer

export const DNSRCodeSchema = type('string')

export type DNSRCode = typeof DNSRCodeSchema.infer

export const TransportProtocolSchema = type('string')

export type TransportProtocol = typeof TransportProtocolSchema.infer

export const TestDNSAnswerResponseSchema = type({
  Nameserver: type(NameserverSchema).and(
    type('unknown').describe('The Amazon Route 53 name server used to respond to the request.'),
  ),
  RecordName: type(DNSNameSchema).and(
    type('unknown').describe(
      'The name of the resource record set that you submitted a request for.',
    ),
  ),
  RecordType: type(RRTypeSchema).and(
    type('unknown').describe(
      'The type of the resource record set that you submitted a request for.',
    ),
  ),
  RecordData: type(RecordDataSchema).and(
    type('unknown').describe(
      'A list that contains values that Amazon Route 53 returned for this resource record set.',
    ),
  ),
  ResponseCode: type(DNSRCodeSchema).and(
    type('unknown').describe(
      'A code that indicates whether the request is valid or not. The most common response code is <code>NOERROR</code>, meaning that the request is valid. If the response is not valid, Amazon Route 53 returns a response code that describes the error. For a list of possible response codes, see <a href="http://www.iana.org/assignments/dns-parameters/dns-parameters.xhtml#dns-parameters-6">DNS RCODES</a> on the IANA website. ',
    ),
  ),
  Protocol: type(TransportProtocolSchema).and(
    type('unknown').describe(
      'The protocol that Amazon Route 53 used to respond to the request, either <code>UDP</code> or <code>TCP</code>. ',
    ),
  ),
}).describe('A complex type that contains the response to a <code>TestDNSAnswer</code> request. ')

export type TestDNSAnswerResponse = typeof TestDNSAnswerResponseSchema.infer

export const UpdateHealthCheckResponseSchema = type({
  HealthCheck: type(HealthCheckSchema).and(
    type('unknown').describe(
      'A complex type that contains the response to an <code>UpdateHealthCheck</code> request.',
    ),
  ),
}).describe(
  'A complex type that contains the response to the <code>UpdateHealthCheck</code> request.',
)

export type UpdateHealthCheckResponse = typeof UpdateHealthCheckResponseSchema.infer

export const ResettableElementNameSchema = type(
  "'FullyQualifiedDomainName' | 'Regions' | 'ResourcePath' | 'ChildHealthChecks'",
)

export type ResettableElementName = typeof ResettableElementNameSchema.infer

export const HealthCheckVersionMismatchSchema = type('unknown')

export type HealthCheckVersionMismatch = typeof HealthCheckVersionMismatchSchema.infer

export const UpdateHostedZoneCommentResponseSchema = type({
  HostedZone: type(HostedZoneSchema).and(
    type('unknown').describe(
      'A complex type that contains the response to the <code>UpdateHostedZoneComment</code> request.',
    ),
  ),
}).describe(
  'A complex type that contains the response to the <code>UpdateHostedZoneComment</code> request.',
)

export type UpdateHostedZoneCommentResponse = typeof UpdateHostedZoneCommentResponseSchema.infer

export const UpdateTrafficPolicyCommentResponseSchema = type({
  TrafficPolicy: type(TrafficPolicySchema).and(
    type('unknown').describe(
      'A complex type that contains settings for the specified traffic policy.',
    ),
  ),
}).describe('A complex type that contains the response information for the traffic policy.')

export type UpdateTrafficPolicyCommentResponse =
  typeof UpdateTrafficPolicyCommentResponseSchema.infer

export const UpdateTrafficPolicyInstanceResponseSchema = type({
  TrafficPolicyInstance: type(TrafficPolicyInstanceSchema).and(
    type('unknown').describe(
      'A complex type that contains settings for the updated traffic policy instance.',
    ),
  ),
}).describe(
  'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
)

export type UpdateTrafficPolicyInstanceResponse =
  typeof UpdateTrafficPolicyInstanceResponseSchema.infer

export const ConflictingTypesSchema = type('unknown')

export type ConflictingTypes = typeof ConflictingTypesSchema.infer

export const ActivateKeySigningKeyRequestSchema = type({})

export type ActivateKeySigningKeyRequest = typeof ActivateKeySigningKeyRequestSchema.infer

export const AssociateVPCCommentSchema = type('string')

export type AssociateVPCComment = typeof AssociateVPCCommentSchema.infer

export const AssociateVPCWithHostedZoneRequestSchema = type({
  VPC: type(VPCSchema).and(
    type('unknown').describe(
      'A complex type that contains information about the VPC that you want to associate with a private hosted zone.',
    ),
  ),
  'Comment?': type(AssociateVPCCommentSchema).and(
    type('unknown').describe(' <i>Optional:</i> A comment about the association request.'),
  ),
}).describe(
  'A complex type that contains information about the request to associate a VPC with a private hosted zone.',
)

export type AssociateVPCWithHostedZoneRequest = typeof AssociateVPCWithHostedZoneRequestSchema.infer

export const ChangeBatchSchema = type({
  'Comment?': type(ResourceDescriptionSchema).and(
    type('unknown').describe(
      ' <i>Optional:</i> Any comments you want to include about a change batch request.',
    ),
  ),
  Changes: type(ChangesSchema).and(
    type('unknown').describe('Information about the changes to make to the record sets.'),
  ),
}).describe('The information for a change request.')

export type ChangeBatch = typeof ChangeBatchSchema.infer

export const CidrCollectionChangesSchema = type(type(CidrCollectionChangeSchema).array()).and(
  type('1 <= unknown[] <= 1000'),
)

export type CidrCollectionChanges = typeof CidrCollectionChangesSchema.infer

export const ChangeCidrCollectionRequestSchema = type({
  'CollectionVersion?': type(CollectionVersionSchema).and(
    type('unknown').describe(
      '<p>A sequential counter that Amazon Route 53 sets to 1 when you create a collection and increments it by 1 each time you update the collection.</p> <p>We recommend that you use <code>ListCidrCollection</code> to get the current value of <code>CollectionVersion</code> for the collection that you want to update, and then include that value with the change request. This prevents Route 53 from overwriting an intervening update: </p> <ul> <li> <p>If the value in the request matches the value of <code>CollectionVersion</code> in the collection, Route 53 updates the collection.</p> </li> <li> <p>If the value of <code>CollectionVersion</code> in the collection is greater than the value in the request, the collection was changed after you got the version number. Route 53 does not update the collection, and it returns a <code>CidrCollectionVersionMismatch</code> error. </p> </li> </ul>',
    ),
  ),
  Changes: type(CidrCollectionChangesSchema).and(
    type('unknown').describe(' Information about changes to a CIDR collection.'),
  ),
})

export type ChangeCidrCollectionRequest = typeof ChangeCidrCollectionRequestSchema.infer

export const ChangeResourceRecordSetsRequestSchema = type({
  ChangeBatch: type(ChangeBatchSchema).and(
    type('unknown').describe(
      'A complex type that contains an optional comment and the <code>Changes</code> element.',
    ),
  ),
}).describe('A complex type that contains change information for the resource record set.')

export type ChangeResourceRecordSetsRequest = typeof ChangeResourceRecordSetsRequestSchema.infer

export const TagKeyListSchema = type(type(type(TagKeySchema).and('unknown')).array()).and(
  type('1 <= unknown[] <= 10'),
)

export type TagKeyList = typeof TagKeyListSchema.infer

export const ChangeTagsForResourceRequestSchema = type({
  'AddTags?': type(TagListSchema).and(
    type('unknown').describe(
      '<p>A complex type that contains a list of the tags that you want to add to the specified health check or hosted zone and/or the tags that you want to edit <code>Value</code> for.</p> <p>You can add a maximum of 10 tags to a health check or a hosted zone.</p>',
    ),
  ),
  'RemoveTagKeys?': type(TagKeyListSchema).and(
    type('unknown').describe(
      'A complex type that contains a list of the tags that you want to delete from the specified health check or hosted zone. You can specify up to 10 keys.',
    ),
  ),
}).describe(
  'A complex type that contains information about the tags that you want to add, edit, or delete.',
)

export type ChangeTagsForResourceRequest = typeof ChangeTagsForResourceRequestSchema.infer

export const CidrNonceSchema = type('string')
  .and(/\p{ASCII}+/u)
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))

export type CidrNonce = typeof CidrNonceSchema.infer

export const CreateCidrCollectionRequestSchema = type({
  Name: type(CollectionNameSchema).and(
    type('unknown').describe(
      'A unique identifier for the account that can be used to reference the collection from other API calls.',
    ),
  ),
  CallerReference: type(CidrNonceSchema).and(
    type('unknown').describe(
      'A client-specific token that allows requests to be securely retried so that the intended outcome will only occur once, retries receive a similar response, and there are no additional edge cases to handle.',
    ),
  ),
})

export type CreateCidrCollectionRequest = typeof CreateCidrCollectionRequestSchema.infer

export const ResourceURISchema = type('string').narrow(
  (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
)

export type ResourceURI = typeof ResourceURISchema.infer

export const CreateHealthCheckRequestSchema = type({
  CallerReference: type(HealthCheckNonceSchema).and(
    type('unknown').describe(
      "<p>A unique string that identifies the request and that allows you to retry a failed <code>CreateHealthCheck</code> request without the risk of creating two identical health checks:</p> <ul> <li> <p>If you send a <code>CreateHealthCheck</code> request with the same <code>CallerReference</code> and settings as a previous request, and if the health check doesn't exist, Amazon Route 53 creates the health check. If the health check does exist, Route 53 returns the settings for the existing health check.</p> </li> <li> <p>If you send a <code>CreateHealthCheck</code> request with the same <code>CallerReference</code> as a deleted health check, regardless of the settings, Route 53 returns a <code>HealthCheckAlreadyExists</code> error.</p> </li> <li> <p>If you send a <code>CreateHealthCheck</code> request with the same <code>CallerReference</code> as an existing health check but with different settings, Route 53 returns a <code>HealthCheckAlreadyExists</code> error.</p> </li> <li> <p>If you send a <code>CreateHealthCheck</code> request with a unique <code>CallerReference</code> but settings identical to an existing health check, Route 53 creates the health check.</p> </li> </ul>",
    ),
  ),
  HealthCheckConfig: type(HealthCheckConfigSchema).and(
    type('unknown').describe('A complex type that contains settings for a new health check.'),
  ),
}).describe('A complex type that contains the health check request information.')

export type CreateHealthCheckRequest = typeof CreateHealthCheckRequestSchema.infer

export const CreateHostedZoneRequestSchema = type({
  Name: type(DNSNameSchema).and(
    type('unknown').describe(
      "<p>The name of the domain. Specify a fully qualified domain name, for example, <i>www.example.com</i>. The trailing dot is optional; Amazon Route 53 assumes that the domain name is fully qualified. This means that Route 53 treats <i>www.example.com</i> (without a trailing dot) and <i>www.example.com.</i> (with a trailing dot) as identical.</p> <p>If you're creating a public hosted zone, this is the name you have registered with your DNS registrar. If your domain name is registered with a registrar other than Route 53, change the name servers for your domain to the set of <code>NameServers</code> that <code>CreateHostedZone</code> returns in <code>DelegationSet</code>.</p>",
    ),
  ),
  'VPC?': type(VPCSchema).and(
    type('unknown').describe(
      '<p>(Private hosted zones only) A complex type that contains information about the Amazon VPC that you\'re associating with this hosted zone.</p> <p>You can specify only one Amazon VPC when you create a private hosted zone. If you are associating a VPC with a hosted zone with this request, the paramaters <code>VPCId</code> and <code>VPCRegion</code> are also required.</p> <p>To associate additional Amazon VPCs with the hosted zone, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AssociateVPCWithHostedZone.html">AssociateVPCWithHostedZone</a> after you create a hosted zone.</p>',
    ),
  ),
  CallerReference: type(NonceSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request and that allows failed <code>CreateHostedZone</code> requests to be retried without the risk of executing the operation twice. You must use a unique <code>CallerReference</code> string every time you submit a <code>CreateHostedZone</code> request. <code>CallerReference</code> can be any unique string, for example, a date/time stamp.',
    ),
  ),
  'HostedZoneConfig?': type(HostedZoneConfigSchema).and(
    type('unknown').describe(
      "<p>(Optional) A complex type that contains the following optional values:</p> <ul> <li> <p>For public and private hosted zones, an optional comment</p> </li> <li> <p>For private hosted zones, an optional <code>PrivateZone</code> element</p> </li> </ul> <p>If you don't specify a comment or the <code>PrivateZone</code> element, omit <code>HostedZoneConfig</code> and the other elements.</p>",
    ),
  ),
  'DelegationSetId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      '<p>If you want to associate a reusable delegation set with this hosted zone, the ID that Amazon Route 53 assigned to the reusable delegation set when you created it. For more information about reusable delegation sets, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateReusableDelegationSet.html">CreateReusableDelegationSet</a>.</p> <p>If you are using a reusable delegation set to create a public hosted zone for a subdomain, make sure that the parent hosted zone doesn\'t use one or more of the same name servers. If you have overlapping nameservers, the operation will cause a <code>ConflictingDomainsExist</code> error.</p>',
    ),
  ),
}).describe(
  'A complex type that contains information about the request to create a public or private hosted zone.',
)

export type CreateHostedZoneRequest = typeof CreateHostedZoneRequestSchema.infer

export const CreateKeySigningKeyRequestSchema = type({
  CallerReference: type(NonceSchema).and(
    type('unknown').describe('A unique string that identifies the request.'),
  ),
  HostedZoneId: type(ResourceIdSchema).and(
    type('unknown').describe('The unique string (ID) used to identify a hosted zone.'),
  ),
  KeyManagementServiceArn: type(SigningKeyStringSchema).and(
    type('unknown').describe(
      '<p>The Amazon resource name (ARN) for a customer managed key in Key Management Service (KMS). The <code>KeyManagementServiceArn</code> must be unique for each key-signing key (KSK) in a single hosted zone. To see an example of <code>KeyManagementServiceArn</code> that grants the correct permissions for DNSSEC, scroll down to <b>Example</b>. </p> <p>You must configure the customer managed customer managed key as follows:</p> <dl> <dt>Status</dt> <dd> <p>Enabled</p> </dd> <dt>Key spec</dt> <dd> <p>ECC_NIST_P256</p> </dd> <dt>Key usage</dt> <dd> <p>Sign and verify</p> </dd> <dt>Key policy</dt> <dd> <p>The key policy must give permission for the following actions:</p> <ul> <li> <p>DescribeKey</p> </li> <li> <p>GetPublicKey</p> </li> <li> <p>Sign</p> </li> </ul> <p>The key policy must also include the Amazon Route 53 service in the principal for your account. Specify the following:</p> <ul> <li> <p> <code>"Service": "dnssec-route53.amazonaws.com"</code> </p> </li> </ul> </dd> </dl> <p>For more information about working with a customer managed key in KMS, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html">Key Management Service concepts</a>.</p>',
    ),
  ),
  Name: type(SigningKeyNameSchema).and(
    type('unknown').describe(
      'A string used to identify a key-signing key (KSK). <code>Name</code> can include numbers, letters, and underscores (_). <code>Name</code> must be unique for each key-signing key in the same hosted zone.',
    ),
  ),
  Status: type(SigningKeyStatusSchema).and(
    type('unknown').describe(
      'A string specifying the initial status of the key-signing key (KSK). You can set the value to <code>ACTIVE</code> or <code>INACTIVE</code>.',
    ),
  ),
})

export type CreateKeySigningKeyRequest = typeof CreateKeySigningKeyRequestSchema.infer

export const CreateQueryLoggingConfigRequestSchema = type({
  HostedZoneId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the hosted zone that you want to log queries for. You can log queries only for public hosted zones.',
    ),
  ),
  CloudWatchLogsLogGroupArn: type(CloudWatchLogsLogGroupArnSchema).and(
    type('unknown').describe(
      '<p>The Amazon Resource Name (ARN) for the log group that you want to Amazon Route 53 to send query logs to. This is the format of the ARN:</p> <p>arn:aws:logs:<i>region</i>:<i>account-id</i>:log-group:<i>log_group_name</i> </p> <p>To get the ARN for a log group, you can use the CloudWatch console, the <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeLogGroups.html">DescribeLogGroups</a> API action, the <a href="https://docs.aws.amazon.com/cli/latest/reference/logs/describe-log-groups.html">describe-log-groups</a> command, or the applicable command in one of the Amazon Web Services SDKs.</p>',
    ),
  ),
})

export type CreateQueryLoggingConfigRequest = typeof CreateQueryLoggingConfigRequestSchema.infer

export const CreateReusableDelegationSetRequestSchema = type({
  CallerReference: type(NonceSchema).and(
    type('unknown').describe(
      'A unique string that identifies the request, and that allows you to retry failed <code>CreateReusableDelegationSet</code> requests without the risk of executing the operation twice. You must use a unique <code>CallerReference</code> string every time you submit a <code>CreateReusableDelegationSet</code> request. <code>CallerReference</code> can be any unique string, for example a date/time stamp.',
    ),
  ),
  'HostedZoneId?': type(ResourceIdSchema).and(
    type('unknown').describe(
      'If you want to mark the delegation set for an existing hosted zone as reusable, the ID for that hosted zone.',
    ),
  ),
})

export type CreateReusableDelegationSetRequest =
  typeof CreateReusableDelegationSetRequestSchema.infer

export const CreateTrafficPolicyInstanceRequestSchema = type({
  HostedZoneId: type(ResourceIdSchema).and(
    type('unknown').describe(
      'The ID of the hosted zone that you want Amazon Route 53 to create resource record sets in by using the configuration in a traffic policy.',
    ),
  ),
  Name: type(DNSNameSchema).and(
    type('unknown').describe(
      'The domain name (such as example.com) or subdomain name (such as www.example.com) for which Amazon Route 53 responds to DNS queries by using the resource record sets that Route 53 creates for this traffic policy instance.',
    ),
  ),
  TTL: type(TTLSchema).and(
    type('unknown').describe(
      '(Optional) The TTL that you want Amazon Route 53 to assign to all of the resource record sets that it creates in the specified hosted zone.',
    ),
  ),
  TrafficPolicyId: type(TrafficPolicyIdSchema).and(
    type('unknown').describe(
      'The ID of the traffic policy that you want to use to create resource record sets in the specified hosted zone.',
    ),
  ),
  TrafficPolicyVersion: type(TrafficPolicyVersionSchema).and(
    type('unknown').describe(
      'The version of the traffic policy that you want to use to create resource record sets in the specified hosted zone.',
    ),
  ),
}).describe(
  'A complex type that contains information about the resource record sets that you want to create based on a specified traffic policy.',
)

export type CreateTrafficPolicyInstanceRequest =
  typeof CreateTrafficPolicyInstanceRequestSchema.infer

export const CreateTrafficPolicyRequestSchema = type({
  Name: type(TrafficPolicyNameSchema).and(
    type('unknown').describe('The name of the traffic policy.'),
  ),
  Document: type(TrafficPolicyDocumentSchema).and(
    type('unknown').describe(
      'The definition of this traffic policy in JSON format. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/api-policies-traffic-policy-document-format.html">Traffic Policy Document Format</a>.',
    ),
  ),
  'Comment?': type(TrafficPolicyCommentSchema).and(
    type('unknown').describe(
      '(Optional) Any comments that you want to include about the traffic policy.',
    ),
  ),
}).describe(
  'A complex type that contains information about the traffic policy that you want to create.',
)

export type CreateTrafficPolicyRequest = typeof CreateTrafficPolicyRequestSchema.infer

export const CreateTrafficPolicyVersionRequestSchema = type({
  Document: type(TrafficPolicyDocumentSchema).and(
    type('unknown').describe(
      'The definition of this version of the traffic policy, in JSON format. You specified the JSON in the <code>CreateTrafficPolicyVersion</code> request. For more information about the JSON format, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateTrafficPolicy.html">CreateTrafficPolicy</a>.',
    ),
  ),
  'Comment?': type(TrafficPolicyCommentSchema).and(
    type('unknown').describe(
      'The comment that you specified in the <code>CreateTrafficPolicyVersion</code> request, if any.',
    ),
  ),
}).describe(
  'A complex type that contains information about the traffic policy that you want to create a new version for.',
)

export type CreateTrafficPolicyVersionRequest = typeof CreateTrafficPolicyVersionRequestSchema.infer

export const CreateVPCAssociationAuthorizationRequestSchema = type({
  VPC: type(VPCSchema).and(
    type('unknown').describe(
      'A complex type that contains the VPC ID and region for the VPC that you want to authorize associating with your hosted zone.',
    ),
  ),
}).describe(
  'A complex type that contains information about the request to authorize associating a VPC with your private hosted zone. Authorization is only required when a private hosted zone and a VPC were created by using different accounts.',
)

export type CreateVPCAssociationAuthorizationRequest =
  typeof CreateVPCAssociationAuthorizationRequestSchema.infer

export const DeactivateKeySigningKeyRequestSchema = type({})

export type DeactivateKeySigningKeyRequest = typeof DeactivateKeySigningKeyRequestSchema.infer

export const DeleteCidrCollectionRequestSchema = type({})

export type DeleteCidrCollectionRequest = typeof DeleteCidrCollectionRequestSchema.infer

export const DeleteHealthCheckRequestSchema = type({}).describe(
  'This action deletes a health check.',
)

export type DeleteHealthCheckRequest = typeof DeleteHealthCheckRequestSchema.infer

export const DeleteHostedZoneRequestSchema = type({}).describe('A request to delete a hosted zone.')

export type DeleteHostedZoneRequest = typeof DeleteHostedZoneRequestSchema.infer

export const DeleteKeySigningKeyRequestSchema = type({})

export type DeleteKeySigningKeyRequest = typeof DeleteKeySigningKeyRequestSchema.infer

export const DeleteQueryLoggingConfigRequestSchema = type({})

export type DeleteQueryLoggingConfigRequest = typeof DeleteQueryLoggingConfigRequestSchema.infer

export const DeleteReusableDelegationSetRequestSchema = type({}).describe(
  'A request to delete a reusable delegation set.',
)

export type DeleteReusableDelegationSetRequest =
  typeof DeleteReusableDelegationSetRequestSchema.infer

export const DeleteTrafficPolicyInstanceRequestSchema = type({}).describe(
  'A request to delete a specified traffic policy instance.',
)

export type DeleteTrafficPolicyInstanceRequest =
  typeof DeleteTrafficPolicyInstanceRequestSchema.infer

export const DeleteTrafficPolicyRequestSchema = type({}).describe(
  'A request to delete a specified traffic policy version.',
)

export type DeleteTrafficPolicyRequest = typeof DeleteTrafficPolicyRequestSchema.infer

export const DeleteVPCAssociationAuthorizationRequestSchema = type({
  VPC: type(VPCSchema).and(
    type('unknown').describe(
      'When removing authorization to associate a VPC that was created by one Amazon Web Services account with a hosted zone that was created with a different Amazon Web Services account, a complex type that includes the ID and region of the VPC.',
    ),
  ),
}).describe(
  'A complex type that contains information about the request to remove authorization to associate a VPC that was created by one Amazon Web Services account with a hosted zone that was created with a different Amazon Web Services account. ',
)

export type DeleteVPCAssociationAuthorizationRequest =
  typeof DeleteVPCAssociationAuthorizationRequestSchema.infer

export const DisableHostedZoneDNSSECRequestSchema = type({})

export type DisableHostedZoneDNSSECRequest = typeof DisableHostedZoneDNSSECRequestSchema.infer

export const DisassociateVPCCommentSchema = type('string')

export type DisassociateVPCComment = typeof DisassociateVPCCommentSchema.infer

export const DisassociateVPCFromHostedZoneRequestSchema = type({
  VPC: type(VPCSchema).and(
    type('unknown').describe(
      "A complex type that contains information about the VPC that you're disassociating from the specified hosted zone.",
    ),
  ),
  'Comment?': type(DisassociateVPCCommentSchema).and(
    type('unknown').describe(' <i>Optional:</i> A comment about the disassociation request.'),
  ),
}).describe(
  'A complex type that contains information about the VPC that you want to disassociate from a specified private hosted zone.',
)

export type DisassociateVPCFromHostedZoneRequest =
  typeof DisassociateVPCFromHostedZoneRequestSchema.infer

export const EnableHostedZoneDNSSECRequestSchema = type({})

export type EnableHostedZoneDNSSECRequest = typeof EnableHostedZoneDNSSECRequestSchema.infer

export const GetAccountLimitRequestSchema = type({}).describe(
  'A complex type that contains information about the request to create a hosted zone.',
)

export type GetAccountLimitRequest = typeof GetAccountLimitRequestSchema.infer

export const GetChangeRequestSchema = type({}).describe('The input for a GetChange request.')

export type GetChangeRequest = typeof GetChangeRequestSchema.infer

export const GetCheckerIpRangesRequestSchema = type({}).describe('Empty request.')

export type GetCheckerIpRangesRequest = typeof GetCheckerIpRangesRequestSchema.infer

export const GetDNSSECRequestSchema = type({})

export type GetDNSSECRequest = typeof GetDNSSECRequestSchema.infer

export const GetGeoLocationRequestSchema = type({}).describe(
  'A request for information about whether a specified geographic location is supported for Amazon Route 53 geolocation resource record sets.',
)

export type GetGeoLocationRequest = typeof GetGeoLocationRequestSchema.infer

export const GetHealthCheckCountRequestSchema = type({}).describe(
  'A request for the number of health checks that are associated with the current Amazon Web Services account.',
)

export type GetHealthCheckCountRequest = typeof GetHealthCheckCountRequestSchema.infer

export const GetHealthCheckLastFailureReasonRequestSchema = type({}).describe(
  'A request for the reason that a health check failed most recently.',
)

export type GetHealthCheckLastFailureReasonRequest =
  typeof GetHealthCheckLastFailureReasonRequestSchema.infer

export const GetHealthCheckRequestSchema = type({}).describe(
  'A request to get information about a specified health check. ',
)

export type GetHealthCheckRequest = typeof GetHealthCheckRequestSchema.infer

export const GetHealthCheckStatusRequestSchema = type({}).describe(
  'A request to get the status for a health check.',
)

export type GetHealthCheckStatusRequest = typeof GetHealthCheckStatusRequestSchema.infer

export const GetHostedZoneCountRequestSchema = type({}).describe(
  'A request to retrieve a count of all the hosted zones that are associated with the current Amazon Web Services account.',
)

export type GetHostedZoneCountRequest = typeof GetHostedZoneCountRequestSchema.infer

export const GetHostedZoneLimitRequestSchema = type({}).describe(
  'A complex type that contains information about the request to create a hosted zone.',
)

export type GetHostedZoneLimitRequest = typeof GetHostedZoneLimitRequestSchema.infer

export const GetHostedZoneRequestSchema = type({}).describe(
  'A request to get information about a specified hosted zone. ',
)

export type GetHostedZoneRequest = typeof GetHostedZoneRequestSchema.infer

export const GetQueryLoggingConfigRequestSchema = type({})

export type GetQueryLoggingConfigRequest = typeof GetQueryLoggingConfigRequestSchema.infer

export const GetReusableDelegationSetLimitRequestSchema = type({}).describe(
  'A complex type that contains information about the request to create a hosted zone.',
)

export type GetReusableDelegationSetLimitRequest =
  typeof GetReusableDelegationSetLimitRequestSchema.infer

export const GetReusableDelegationSetRequestSchema = type({}).describe(
  'A request to get information about a specified reusable delegation set.',
)

export type GetReusableDelegationSetRequest = typeof GetReusableDelegationSetRequestSchema.infer

export const GetTrafficPolicyInstanceCountRequestSchema = type({}).describe(
  'Request to get the number of traffic policy instances that are associated with the current Amazon Web Services account.',
)

export type GetTrafficPolicyInstanceCountRequest =
  typeof GetTrafficPolicyInstanceCountRequestSchema.infer

export const GetTrafficPolicyInstanceRequestSchema = type({}).describe(
  'Gets information about a specified traffic policy instance.',
)

export type GetTrafficPolicyInstanceRequest = typeof GetTrafficPolicyInstanceRequestSchema.infer

export const GetTrafficPolicyRequestSchema = type({}).describe(
  'Gets information about a specific traffic policy version.',
)

export type GetTrafficPolicyRequest = typeof GetTrafficPolicyRequestSchema.infer

export const MaxResultsSchema = type('string')

export type MaxResults = typeof MaxResultsSchema.infer

export const ListCidrBlocksRequestSchema = type({})

export type ListCidrBlocksRequest = typeof ListCidrBlocksRequestSchema.infer

export const ListCidrCollectionsRequestSchema = type({})

export type ListCidrCollectionsRequest = typeof ListCidrCollectionsRequestSchema.infer

export const ListCidrLocationsRequestSchema = type({})

export type ListCidrLocationsRequest = typeof ListCidrLocationsRequestSchema.infer

export const ListGeoLocationsRequestSchema = type({}).describe(
  'A request to get a list of geographic locations that Amazon Route 53 supports for geolocation resource record sets. ',
)

export type ListGeoLocationsRequest = typeof ListGeoLocationsRequestSchema.infer

export const ListHealthChecksRequestSchema = type({}).describe(
  'A request to retrieve a list of the health checks that are associated with the current Amazon Web Services account.',
)

export type ListHealthChecksRequest = typeof ListHealthChecksRequestSchema.infer

export const ListHostedZonesByNameRequestSchema = type({}).describe(
  'Retrieves a list of the public and private hosted zones that are associated with the current Amazon Web Services account in ASCII order by domain name. ',
)

export type ListHostedZonesByNameRequest = typeof ListHostedZonesByNameRequestSchema.infer

export const ListHostedZonesByVPCRequestSchema = type({}).describe(
  'Lists all the private hosted zones that a specified VPC is associated with, regardless of which Amazon Web Services account created the hosted zones.',
)

export type ListHostedZonesByVPCRequest = typeof ListHostedZonesByVPCRequestSchema.infer

export const ListHostedZonesRequestSchema = type({}).describe(
  'A request to retrieve a list of the public and private hosted zones that are associated with the current Amazon Web Services account.',
)

export type ListHostedZonesRequest = typeof ListHostedZonesRequestSchema.infer

export const ListQueryLoggingConfigsRequestSchema = type({})

export type ListQueryLoggingConfigsRequest = typeof ListQueryLoggingConfigsRequestSchema.infer

export const ListResourceRecordSetsRequestSchema = type({}).describe(
  'A request for the resource record sets that are associated with a specified hosted zone.',
)

export type ListResourceRecordSetsRequest = typeof ListResourceRecordSetsRequestSchema.infer

export const ListReusableDelegationSetsRequestSchema = type({}).describe(
  'A request to get a list of the reusable delegation sets that are associated with the current Amazon Web Services account.',
)

export type ListReusableDelegationSetsRequest = typeof ListReusableDelegationSetsRequestSchema.infer

export const ListTagsForResourceRequestSchema = type({}).describe(
  'A complex type containing information about a request for a list of the tags that are associated with an individual resource.',
)

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequestSchema.infer

export const TagResourceIdListSchema = type(
  type(type(TagResourceIdSchema).and('unknown')).array(),
).and(type('1 <= unknown[] <= 10'))

export type TagResourceIdList = typeof TagResourceIdListSchema.infer

export const ListTagsForResourcesRequestSchema = type({
  ResourceIds: type(TagResourceIdListSchema).and(
    type('unknown').describe(
      'A complex type that contains the ResourceId element for each resource for which you want to get a list of tags.',
    ),
  ),
}).describe(
  'A complex type that contains information about the health checks or hosted zones for which you want to list tags.',
)

export type ListTagsForResourcesRequest = typeof ListTagsForResourcesRequestSchema.infer

export const ListTrafficPoliciesRequestSchema = type({}).describe(
  'A complex type that contains the information about the request to list the traffic policies that are associated with the current Amazon Web Services account.',
)

export type ListTrafficPoliciesRequest = typeof ListTrafficPoliciesRequestSchema.infer

export const ListTrafficPolicyInstancesByHostedZoneRequestSchema = type({}).describe(
  'A request for the traffic policy instances that you created in a specified hosted zone.',
)

export type ListTrafficPolicyInstancesByHostedZoneRequest =
  typeof ListTrafficPolicyInstancesByHostedZoneRequestSchema.infer

export const ListTrafficPolicyInstancesByPolicyRequestSchema = type({}).describe(
  'A complex type that contains the information about the request to list your traffic policy instances.',
)

export type ListTrafficPolicyInstancesByPolicyRequest =
  typeof ListTrafficPolicyInstancesByPolicyRequestSchema.infer

export const ListTrafficPolicyInstancesRequestSchema = type({}).describe(
  'A request to get information about the traffic policy instances that you created by using the current Amazon Web Services account.',
)

export type ListTrafficPolicyInstancesRequest = typeof ListTrafficPolicyInstancesRequestSchema.infer

export const ListTrafficPolicyVersionsRequestSchema = type({}).describe(
  'A complex type that contains the information about the request to list your traffic policies.',
)

export type ListTrafficPolicyVersionsRequest = typeof ListTrafficPolicyVersionsRequestSchema.infer

export const ListVPCAssociationAuthorizationsRequestSchema = type({}).describe(
  'A complex type that contains information about that can be associated with your hosted zone.',
)

export type ListVPCAssociationAuthorizationsRequest =
  typeof ListVPCAssociationAuthorizationsRequestSchema.infer

export const ResettableElementNameListSchema = type(
  type(type(ResettableElementNameSchema).and('unknown')).array(),
).and(type('unknown[] <= 64'))

export type ResettableElementNameList = typeof ResettableElementNameListSchema.infer

export const SubnetMaskSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
  .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))

export type SubnetMask = typeof SubnetMaskSchema.infer

export const TestDNSAnswerRequestSchema = type({}).describe(
  'Gets the value that Amazon Route 53 returns in response to a DNS request for a specified record name and type. You can optionally specify the IP address of a DNS resolver, an EDNS0 client subnet IP address, and a subnet mask. ',
)

export type TestDNSAnswerRequest = typeof TestDNSAnswerRequestSchema.infer

export const UpdateHealthCheckRequestSchema = type({
  'HealthCheckVersion?': type(HealthCheckVersionSchema).and(
    type('unknown').describe(
      '<p>A sequential counter that Amazon Route 53 sets to <code>1</code> when you create a health check and increments by 1 each time you update settings for the health check.</p> <p>We recommend that you use <code>GetHealthCheck</code> or <code>ListHealthChecks</code> to get the current value of <code>HealthCheckVersion</code> for the health check that you want to update, and that you include that value in your <code>UpdateHealthCheck</code> request. This prevents Route 53 from overwriting an intervening update:</p> <ul> <li> <p>If the value in the <code>UpdateHealthCheck</code> request matches the value of <code>HealthCheckVersion</code> in the health check, Route 53 updates the health check with the new settings.</p> </li> <li> <p>If the value of <code>HealthCheckVersion</code> in the health check is greater, the health check was changed after you got the version number. Route 53 does not update the health check, and it returns a <code>HealthCheckVersionMismatch</code> error.</p> </li> </ul>',
    ),
  ),
  'IPAddress?': type(IPAddressSchema).and(
    type('unknown').describe(
      '<p>The IPv4 or IPv6 IP address for the endpoint that you want Amazon Route 53 to perform health checks on. If you don\'t specify a value for <code>IPAddress</code>, Route 53 sends a DNS request to resolve the domain name that you specify in <code>FullyQualifiedDomainName</code> at the interval that you specify in <code>RequestInterval</code>. Using an IP address that is returned by DNS, Route 53 then checks the health of the endpoint.</p> <p>Use one of the following formats for the value of <code>IPAddress</code>: </p> <ul> <li> <p> <b>IPv4 address</b>: four values between 0 and 255, separated by periods (.), for example, <code>192.0.2.44</code>.</p> </li> <li> <p> <b>IPv6 address</b>: eight groups of four hexadecimal values, separated by colons (:), for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>. You can also shorten IPv6 addresses as described in RFC 5952, for example, <code>2001:db8:85a3::abcd:1:2345</code>.</p> </li> </ul> <p>If the endpoint is an EC2 instance, we recommend that you create an Elastic IP address, associate it with your EC2 instance, and specify the Elastic IP address for <code>IPAddress</code>. This ensures that the IP address of your instance never changes. For more information, see the applicable documentation:</p> <ul> <li> <p>Linux: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP Addresses (EIP)</a> in the <i>Amazon EC2 User Guide for Linux Instances</i> </p> </li> <li> <p>Windows: <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/elastic-ip-addresses-eip.html">Elastic IP Addresses (EIP)</a> in the <i>Amazon EC2 User Guide for Windows Instances</i> </p> </li> </ul> <note> <p>If a health check already has a value for <code>IPAddress</code>, you can change the value. However, you can\'t update an existing health check to add or remove the value of <code>IPAddress</code>. </p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-FullyQualifiedDomainName">FullyQualifiedDomainName</a>. </p> <p>Constraints: Route 53 can\'t check the health of endpoints for which the IP address is in local, private, non-routable, or multicast ranges. For more information about IP addresses for which you can\'t create health checks, see the following documents:</p> <ul> <li> <p> <a href="https://tools.ietf.org/html/rfc5735">RFC 5735, Special Use IPv4 Addresses</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc6598">RFC 6598, IANA-Reserved IPv4 Prefix for Shared Address Space</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc5156">RFC 5156, Special-Use IPv6 Addresses</a> </p> </li> </ul>',
    ),
  ),
  'Port?': type(PortSchema).and(
    type('unknown').describe(
      "<p>The port on the endpoint that you want Amazon Route 53 to perform health checks on.</p> <note> <p>Don't specify a value for <code>Port</code> when you specify a value for <code>Type</code> of <code>CLOUDWATCH_METRIC</code> or <code>CALCULATED</code>.</p> </note>",
    ),
  ),
  'ResourcePath?': type(ResourcePathSchema).and(
    type('unknown').describe(
      '<p>The path that you want Amazon Route 53 to request when performing health checks. The path can be any value for which your endpoint will return an HTTP status code of 2xx or 3xx when the endpoint is healthy, for example the file /docs/route53-health-check.html. You can also include query string parameters, for example, <code>/welcome.html?language=jp&amp;login=y</code>. </p> <p>Specify this value only if you want to change it.</p>',
    ),
  ),
  'FullyQualifiedDomainName?': type(FullyQualifiedDomainNameSchema).and(
    type('unknown').describe(
      "<p>Amazon Route 53 behavior depends on whether you specify a value for <code>IPAddress</code>.</p> <note> <p>If a health check already has a value for <code>IPAddress</code>, you can change the value. However, you can't update an existing health check to add or remove the value of <code>IPAddress</code>. </p> </note> <p> <b>If you specify a value for</b> <code>IPAddress</code>:</p> <p>Route 53 sends health check requests to the specified IPv4 or IPv6 address and passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header for all health checks except TCP health checks. This is typically the fully qualified DNS name of the endpoint on which you want Route 53 to perform health checks.</p> <p>When Route 53 checks the health of an endpoint, here is how it constructs the <code>Host</code> header:</p> <ul> <li> <p>If you specify a value of <code>80</code> for <code>Port</code> and <code>HTTP</code> or <code>HTTP_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>Host</code> header.</p> </li> <li> <p>If you specify a value of <code>443</code> for <code>Port</code> and <code>HTTPS</code> or <code>HTTPS_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>Host</code> header.</p> </li> <li> <p>If you specify another value for <code>Port</code> and any value except <code>TCP</code> for <code>Type</code>, Route 53 passes <i> <code>FullyQualifiedDomainName</code>:<code>Port</code> </i> to the endpoint in the <code>Host</code> header.</p> </li> </ul> <p>If you don't specify a value for <code>FullyQualifiedDomainName</code>, Route 53 substitutes the value of <code>IPAddress</code> in the <code>Host</code> header in each of the above cases.</p> <p> <b>If you don't specify a value for</b> <code>IPAddress</code>:</p> <p>If you don't specify a value for <code>IPAddress</code>, Route 53 sends a DNS request to the domain that you specify in <code>FullyQualifiedDomainName</code> at the interval you specify in <code>RequestInterval</code>. Using an IPv4 address that is returned by DNS, Route 53 then checks the health of the endpoint.</p> <note> <p>If you don't specify a value for <code>IPAddress</code>, Route 53 uses only IPv4 to send health checks to the endpoint. If there's no resource record set with a type of A for the name that you specify for <code>FullyQualifiedDomainName</code>, the health check fails with a \"DNS resolution failed\" error.</p> </note> <p>If you want to check the health of weighted, latency, or failover resource record sets and you choose to specify the endpoint only by <code>FullyQualifiedDomainName</code>, we recommend that you create a separate health check for each endpoint. For example, create a health check for each HTTP server that is serving content for www.example.com. For the value of <code>FullyQualifiedDomainName</code>, specify the domain name of the server (such as <code>us-east-2-www.example.com</code>), not the name of the resource record sets (www.example.com).</p> <important> <p>In this configuration, if the value of <code>FullyQualifiedDomainName</code> matches the name of the resource record sets and you then associate the health check with those resource record sets, health check results will be unpredictable.</p> </important> <p>In addition, if the value of <code>Type</code> is <code>HTTP</code>, <code>HTTPS</code>, <code>HTTP_STR_MATCH</code>, or <code>HTTPS_STR_MATCH</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header, as it does when you specify a value for <code>IPAddress</code>. If the value of <code>Type</code> is <code>TCP</code>, Route 53 doesn't pass a <code>Host</code> header.</p>",
    ),
  ),
  'SearchString?': type(SearchStringSchema).and(
    type('unknown').describe(
      "If the value of <code>Type</code> is <code>HTTP_STR_MATCH</code> or <code>HTTPS_STR_MATCH</code>, the string that you want Amazon Route 53 to search for in the response body from the specified resource. If the string appears in the response body, Route 53 considers the resource healthy. (You can't change the value of <code>Type</code> when you update a health check.)",
    ),
  ),
  'FailureThreshold?': type(FailureThresholdSchema).and(
    type('unknown').describe(
      '<p>The number of consecutive health checks that an endpoint must pass or fail for Amazon Route 53 to change the current status of the endpoint from unhealthy to healthy or vice versa. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Amazon Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>If you don\'t specify a value for <code>FailureThreshold</code>, the default value is three health checks.</p>',
    ),
  ),
  'Inverted?': type(InvertedSchema).and(
    type('unknown').describe(
      'Specify whether you want Amazon Route 53 to invert the status of a health check, for example, to consider a health check unhealthy when it otherwise would be considered healthy.',
    ),
  ),
  'Disabled?': type(DisabledSchema).and(
    type('unknown').describe(
      '<p>Stops Route 53 from performing health checks. When you disable a health check, here\'s what happens:</p> <ul> <li> <p> <b>Health checks that check the health of endpoints:</b> Route 53 stops submitting requests to your application, server, or other resource.</p> </li> <li> <p> <b>Calculated health checks:</b> Route 53 stops aggregating the status of the referenced health checks.</p> </li> <li> <p> <b>Health checks that monitor CloudWatch alarms:</b> Route 53 stops monitoring the corresponding CloudWatch metrics.</p> </li> </ul> <p>After you disable a health check, Route 53 considers the status of the health check to always be healthy. If you configured DNS failover, Route 53 continues to route traffic to the corresponding resources. If you want to stop routing traffic to a resource, change the value of <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-Inverted">Inverted</a>. </p> <p>Charges for a health check still apply when the health check is disabled. For more information, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p>',
    ),
  ),
  'HealthThreshold?': type(HealthThresholdSchema).and(
    type('unknown').describe(
      '<p>The number of child health checks that are associated with a <code>CALCULATED</code> health that Amazon Route 53 must consider healthy for the <code>CALCULATED</code> health check to be considered healthy. To specify the child health checks that you want to associate with a <code>CALCULATED</code> health check, use the <code>ChildHealthChecks</code> and <code>ChildHealthCheck</code> elements.</p> <p>Note the following:</p> <ul> <li> <p>If you specify a number greater than the number of child health checks, Route 53 always considers this health check to be unhealthy.</p> </li> <li> <p>If you specify <code>0</code>, Route 53 always considers this health check to be healthy.</p> </li> </ul>',
    ),
  ),
  'ChildHealthChecks?': type(ChildHealthCheckListSchema).and(
    type('unknown').describe(
      'A complex type that contains one <code>ChildHealthCheck</code> element for each health check that you want to associate with a <code>CALCULATED</code> health check.',
    ),
  ),
  'EnableSNI?': type(EnableSNISchema).and(
    type('unknown').describe(
      "<p>Specify whether you want Amazon Route 53 to send the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>client_hello</code> message during <code>TLS</code> negotiation. This allows the endpoint to respond to <code>HTTPS</code> health check requests with the applicable SSL/TLS certificate.</p> <p>Some endpoints require that HTTPS requests include the host name in the <code>client_hello</code> message. If you don't enable SNI, the status of the health check will be SSL alert <code>handshake_failure</code>. A health check can also have that status for other reasons. If SNI is enabled and you're still getting the error, check the SSL/TLS configuration on your endpoint and confirm that your certificate is valid.</p> <p>The SSL/TLS certificate on your endpoint includes a domain name in the <code>Common Name</code> field and possibly several more in the <code>Subject Alternative Names</code> field. One of the domain names in the certificate should match the value that you specify for <code>FullyQualifiedDomainName</code>. If the endpoint responds to the <code>client_hello</code> message with a certificate that does not include the domain name that you specified in <code>FullyQualifiedDomainName</code>, a health checker will retry the handshake. In the second attempt, the health checker will omit <code>FullyQualifiedDomainName</code> from the <code>client_hello</code> message.</p>",
    ),
  ),
  'Regions?': type(HealthCheckRegionListSchema).and(
    type('unknown').describe(
      'A complex type that contains one <code>Region</code> element for each region that you want Amazon Route 53 health checkers to check the specified endpoint from.',
    ),
  ),
  'AlarmIdentifier?': type(AlarmIdentifierSchema).and(
    type('unknown').describe(
      'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
    ),
  ),
  'InsufficientDataHealthStatus?': type(InsufficientDataHealthStatusSchema).and(
    type('unknown').describe(
      '<p>When CloudWatch has insufficient data about the metric to determine the alarm state, the status that you want Amazon Route 53 to assign to the health check:</p> <ul> <li> <p> <code>Healthy</code>: Route 53 considers the health check to be healthy.</p> </li> <li> <p> <code>Unhealthy</code>: Route 53 considers the health check to be unhealthy.</p> </li> <li> <p> <code>LastKnownStatus</code>: By default, Route 53 uses the status of the health check from the last time CloudWatch had sufficient data to determine the alarm state. For new health checks that have no last known status, the status for the health check is healthy.</p> </li> </ul>',
    ),
  ),
  'ResetElements?': type(ResettableElementNameListSchema).and(
    type('unknown').describe(
      '<p>A complex type that contains one <code>ResettableElementName</code> element for each element that you want to reset to the default value. Valid values for <code>ResettableElementName</code> include the following:</p> <ul> <li> <p> <code>ChildHealthChecks</code>: Amazon Route 53 resets <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-ChildHealthChecks">ChildHealthChecks</a> to null.</p> </li> <li> <p> <code>FullyQualifiedDomainName</code>: Route 53 resets <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-FullyQualifiedDomainName">FullyQualifiedDomainName</a>. to null.</p> </li> <li> <p> <code>Regions</code>: Route 53 resets the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-Regions">Regions</a> list to the default set of regions. </p> </li> <li> <p> <code>ResourcePath</code>: Route 53 resets <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-ResourcePath">ResourcePath</a> to null.</p> </li> </ul>',
    ),
  ),
}).describe('A complex type that contains information about a request to update a health check.')

export type UpdateHealthCheckRequest = typeof UpdateHealthCheckRequestSchema.infer

export const UpdateHostedZoneCommentRequestSchema = type({
  'Comment?': type(ResourceDescriptionSchema).and(
    type('unknown').describe(
      "The new comment for the hosted zone. If you don't specify a value for <code>Comment</code>, Amazon Route 53 deletes the existing value of the <code>Comment</code> element, if any.",
    ),
  ),
}).describe('A request to update the comment for a hosted zone.')

export type UpdateHostedZoneCommentRequest = typeof UpdateHostedZoneCommentRequestSchema.infer

export const UpdateTrafficPolicyCommentRequestSchema = type({
  Comment: type(TrafficPolicyCommentSchema).and(
    type('unknown').describe('The new comment for the specified traffic policy and version.'),
  ),
}).describe(
  'A complex type that contains information about the traffic policy that you want to update the comment for.',
)

export type UpdateTrafficPolicyCommentRequest = typeof UpdateTrafficPolicyCommentRequestSchema.infer

export const UpdateTrafficPolicyInstanceRequestSchema = type({
  TTL: type(TTLSchema).and(
    type('unknown').describe(
      'The TTL that you want Amazon Route 53 to assign to all of the updated resource record sets.',
    ),
  ),
  TrafficPolicyId: type(TrafficPolicyIdSchema).and(
    type('unknown').describe(
      'The ID of the traffic policy that you want Amazon Route 53 to use to update resource record sets for the specified traffic policy instance.',
    ),
  ),
  TrafficPolicyVersion: type(TrafficPolicyVersionSchema).and(
    type('unknown').describe(
      'The version of the traffic policy that you want Amazon Route 53 to use to update resource record sets for the specified traffic policy instance.',
    ),
  ),
}).describe(
  'A complex type that contains information about the resource record sets that you want to update based on a specified traffic policy instance.',
)

export type UpdateTrafficPolicyInstanceRequest =
  typeof UpdateTrafficPolicyInstanceRequestSchema.infer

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

export const post20130401KeysigningkeyHostedZoneIdNameActivateHandler = defineHandler({
  param: {
    '~standard': type({
      HostedZoneId: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401HostedzoneIdAssociatevpcHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401CidrcollectionCidrCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      CidrCollectionId: type('string').and(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nexttoken?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'maxresults?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401CidrcollectionCidrCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      CidrCollectionId: type('string').and(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const delete20130401CidrcollectionCidrCollectionIdHandler = defineHandler({
  param: {
    '~standard': type({
      CidrCollectionId: type('string').and(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401HostedzoneIdRrsetIndexHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401TagsResourceTypeResourceIdHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceType: "'healthcheck' | 'hostedzone'",
      ResourceId: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401TagsResourceTypeResourceIdHandler = defineHandler({
  param: {
    '~standard': type({
      ResourceType: "'healthcheck' | 'hostedzone'",
      ResourceId: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401CidrcollectionHandler = defineHandler({
  query: {
    '~standard': type({
      'nexttoken?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'maxresults?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401CidrcollectionHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HealthcheckHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'maxitems?': 'string',
      'MaxItems?': 'string',
      'Marker?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401HealthcheckHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HostedzoneHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'maxitems?': 'string',
      'delegationsetid?': type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      'MaxItems?': 'string',
      'Marker?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401HostedzoneHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401KeysigningkeyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401QueryloggingconfigHandler = defineHandler({
  query: {
    '~standard': type({
      'hostedzoneid?': type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      'nexttoken?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'maxresults?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401QueryloggingconfigHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401DelegationsetHandler = defineHandler({
  query: {
    '~standard': type({
      'marker?': type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'maxitems?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401DelegationsetHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401TrafficpolicyHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401TrafficpolicyinstanceHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401TrafficpolicyIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HostedzoneIdAuthorizevpcassociationHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'nexttoken?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'maxresults?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401HostedzoneIdAuthorizevpcassociationHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401KeysigningkeyHostedZoneIdNameDeactivateHandler = defineHandler({
  param: {
    '~standard': type({
      HostedZoneId: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HealthcheckHealthCheckIdHandler = defineHandler({
  param: {
    '~standard': type({
      HealthCheckId: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401HealthcheckHealthCheckIdHandler = defineHandler({
  param: {
    '~standard': type({
      HealthCheckId: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const delete20130401HealthcheckHealthCheckIdHandler = defineHandler({
  param: {
    '~standard': type({
      HealthCheckId: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HostedzoneIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401HostedzoneIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const delete20130401HostedzoneIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const delete20130401KeysigningkeyHostedZoneIdNameHandler = defineHandler({
  param: {
    '~standard': type({
      HostedZoneId: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      Name: type('string')
        .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401QueryloggingconfigIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const delete20130401QueryloggingconfigIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401DelegationsetIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const delete20130401DelegationsetIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401TrafficpolicyIdVersionHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      Version: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401TrafficpolicyIdVersionHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      Version: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const delete20130401TrafficpolicyIdVersionHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      Version: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401TrafficpolicyinstanceIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401TrafficpolicyinstanceIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const delete20130401TrafficpolicyinstanceIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401HostedzoneIdDeauthorizevpcassociationHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401HostedzoneIdDisableDnssecHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401HostedzoneIdDisassociatevpcHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401HostedzoneIdEnableDnssecHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401AccountlimitTypeHandler = defineHandler({
  param: {
    '~standard': type({
      Type: "'MAX_HEALTH_CHECKS_BY_OWNER' | 'MAX_HOSTED_ZONES_BY_OWNER' | 'MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER' | 'MAX_REUSABLE_DELEGATION_SETS_BY_OWNER' | 'MAX_TRAFFIC_POLICIES_BY_OWNER'",
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401ChangeIdHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 6500 || ctx.mustBe('at most 6500 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401CheckeriprangesHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HostedzoneIdDnssecHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401GeolocationHandler = defineHandler({
  query: {
    '~standard': type({
      'continentcode?': type('string').narrow(
        (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
      ),
      'countrycode?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters')),
      'subdivisioncode?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HealthcheckcountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HealthcheckHealthCheckIdLastfailurereasonHandler = defineHandler({
  param: {
    '~standard': type({
      HealthCheckId: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HealthcheckHealthCheckIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      HealthCheckId: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HostedzonecountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HostedzonelimitIdTypeHandler = defineHandler({
  param: {
    '~standard': type({
      Type: "'MAX_RRSETS_BY_ZONE' | 'MAX_VPCS_ASSOCIATED_BY_ZONE'",
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401ReusabledelegationsetlimitIdTypeHandler = defineHandler({
  param: {
    '~standard': type({
      Type: "'MAX_ZONES_BY_REUSABLE_DELEGATION_SET'",
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401TrafficpolicyinstancecountHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401CidrcollectionCidrCollectionIdCidrblocksHandler = defineHandler({
  param: {
    '~standard': type({
      CidrCollectionId: type('string').and(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'location?': type('string')
        .and(/[0-9A-Za-z_\-]+/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
      'nexttoken?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'maxresults?': 'string',
      'MaxResults?': 'string',
      'NextToken?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401GeolocationsHandler = defineHandler({
  query: {
    '~standard': type({
      'startcontinentcode?': type('string').narrow(
        (data, ctx) => [...data].length === 2 || ctx.mustBe('exactly 2 characters'),
      ),
      'startcountrycode?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters')),
      'startsubdivisioncode?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters')),
      'maxitems?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HostedzonesbynameHandler = defineHandler({
  query: {
    '~standard': type({
      'dnsname?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'hostedzoneid?': type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      'maxitems?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HostedzonesbyvpcVpcidVpcregionHandler = defineHandler({
  query: {
    '~standard': type({
      vpcid: type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('(Private hosted zones only) The ID of an Amazon VPC. '),
      vpcregion: type.enumerated(
        'us-east-1',
        'us-east-2',
        'us-west-1',
        'us-west-2',
        'eu-west-1',
        'eu-west-2',
        'eu-west-3',
        'eu-central-1',
        'eu-central-2',
        'ap-east-1',
        'me-south-1',
        'us-gov-west-1',
        'us-gov-east-1',
        'us-iso-east-1',
        'us-iso-west-1',
        'us-isob-east-1',
        'me-central-1',
        'ap-southeast-1',
        'ap-southeast-2',
        'ap-southeast-3',
        'ap-south-1',
        'ap-south-2',
        'ap-northeast-1',
        'ap-northeast-2',
        'ap-northeast-3',
        'eu-north-1',
        'sa-east-1',
        'ca-central-1',
        'cn-north-1',
        'af-south-1',
        'eu-south-1',
        'eu-south-2',
        'ap-southeast-4',
        'il-central-1',
      ),
      'maxitems?': 'string',
      'nexttoken?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401HostedzoneIdRrsetHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'name?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'type?':
        "'SOA' | 'A' | 'TXT' | 'NS' | 'CNAME' | 'MX' | 'NAPTR' | 'PTR' | 'SRV' | 'SPF' | 'AAAA' | 'CAA' | 'DS'",
      'identifier?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      'maxitems?': 'string',
      'MaxItems?': 'string',
      'StartRecordName?': 'string',
      'StartRecordType?': 'string',
      'StartRecordIdentifier?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const post20130401TagsResourceTypeHandler = defineHandler({
  param: { '~standard': type({ ResourceType: "'healthcheck' | 'hostedzone'" })['~standard'] },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401TrafficpoliciesHandler = defineHandler({
  query: {
    '~standard': type({
      'trafficpolicyid?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      'maxitems?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401TrafficpolicyinstancesHandler = defineHandler({
  query: {
    '~standard': type({
      'hostedzoneid?': type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      'trafficpolicyinstancename?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'trafficpolicyinstancetype?':
        "'SOA' | 'A' | 'TXT' | 'NS' | 'CNAME' | 'MX' | 'NAPTR' | 'PTR' | 'SRV' | 'SPF' | 'AAAA' | 'CAA' | 'DS'",
      'maxitems?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401TrafficpolicyinstancesHostedzoneIdHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      'trafficpolicyinstancename?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'trafficpolicyinstancetype?':
        "'SOA' | 'A' | 'TXT' | 'NS' | 'CNAME' | 'MX' | 'NAPTR' | 'PTR' | 'SRV' | 'SPF' | 'AAAA' | 'CAA' | 'DS'",
      'maxitems?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401TrafficpolicyinstancesTrafficpolicyIdVersionHandler = defineHandler({
  query: {
    '~standard': type({
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
      version: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'hostedzoneid?': type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      'trafficpolicyinstancename?': type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      'trafficpolicyinstancetype?':
        "'SOA' | 'A' | 'TXT' | 'NS' | 'CNAME' | 'MX' | 'NAPTR' | 'PTR' | 'SRV' | 'SPF' | 'AAAA' | 'CAA' | 'DS'",
      'maxitems?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401TrafficpoliciesIdVersionsHandler = defineHandler({
  param: {
    '~standard': type({
      Id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 36 || ctx.mustBe('at most 36 characters')),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'trafficpolicyversion?': type('string').narrow(
        (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
      ),
      'maxitems?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})

export const get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeHandler = defineHandler({
  query: {
    '~standard': type({
      hostedzoneid: type('string').narrow(
        (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
      ),
      recordname: type('string').narrow(
        (data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'),
      ),
      recordtype:
        "'SOA' | 'A' | 'TXT' | 'NS' | 'CNAME' | 'MX' | 'NAPTR' | 'PTR' | 'SRV' | 'SPF' | 'AAAA' | 'CAA' | 'DS'",
      'resolverip?': type('string')
        .and(
          /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
        )
        .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
      'edns0clientsubnetip?': type('string')
        .and(
          /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
        )
        .narrow((data, ctx) => [...data].length <= 45 || ctx.mustBe('at most 45 characters')),
      'edns0clientsubnetmask?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters')),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
})
