import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ResourceIdSchema = v.pipe(v.string(), v.maxCodePoints(32))

export type ResourceId = v.InferOutput<typeof ResourceIdSchema>

export const ChangeStatusSchema = v.picklist(['PENDING', 'INSYNC'])

export type ChangeStatus = v.InferOutput<typeof ChangeStatusSchema>

export const TimeStampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type TimeStamp = v.InferOutput<typeof TimeStampSchema>

export const ResourceDescriptionSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type ResourceDescription = v.InferOutput<typeof ResourceDescriptionSchema>

export const ChangeInfoSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'This element contains an ID that you use when performing a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetChange.html">GetChange</a> action to get detailed information about the change.',
        ),
      ),
    ]),
    Status: v.intersect([
      ChangeStatusSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current state of the request. <code>PENDING</code> indicates that this request has not yet been applied to all Amazon Route 53 DNS servers.',
        ),
      ),
    ]),
    SubmittedAt: v.intersect([
      TimeStampSchema,
      v.pipe(
        v.any(),
        v.description(
          'The date and time that the change request was submitted in <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a> and Coordinated Universal Time (UTC). For example, the value <code>2017-03-27T17:48:16.751Z</code> represents March 27, 2017 at 17:48:16.751 UTC.',
        ),
      ),
    ]),
    Comment: v.optional(
      v.intersect([
        ResourceDescriptionSchema,
        v.pipe(v.any(), v.description('A comment you can provide.')),
      ]),
    ),
  }),
  v.description(
    'A complex type that describes change information about changes made to your hosted zone.',
  ),
)

export type ChangeInfo = v.InferOutput<typeof ChangeInfoSchema>

export const ActivateKeySigningKeyResponseSchema = v.object({ ChangeInfo: ChangeInfoSchema })

export type ActivateKeySigningKeyResponse = v.InferOutput<
  typeof ActivateKeySigningKeyResponseSchema
>

export const ConcurrentModificationSchema = v.any()

export type ConcurrentModification = v.InferOutput<typeof ConcurrentModificationSchema>

export const NoSuchKeySigningKeySchema = v.any()

export type NoSuchKeySigningKey = v.InferOutput<typeof NoSuchKeySigningKeySchema>

export const InvalidKeySigningKeyStatusSchema = v.any()

export type InvalidKeySigningKeyStatus = v.InferOutput<typeof InvalidKeySigningKeyStatusSchema>

export const InvalidSigningStatusSchema = v.any()

export type InvalidSigningStatus = v.InferOutput<typeof InvalidSigningStatusSchema>

export const InvalidKMSArnSchema = v.any()

export type InvalidKMSArn = v.InferOutput<typeof InvalidKMSArnSchema>

export const InvalidInputSchema = v.any()

export type InvalidInput = v.InferOutput<typeof InvalidInputSchema>

export const AssociateVPCWithHostedZoneResponseSchema = v.pipe(
  v.object({
    ChangeInfo: v.intersect([
      ChangeInfoSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that describes the changes made to your hosted zone.'),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response information for the <code>AssociateVPCWithHostedZone</code> request.',
  ),
  v.metadata({
    examples: [
      {
        ChangeInfo: {
          Comment: '',
          Id: '/change/C3HC6WDB2UANE2',
          Status: 'INSYNC',
          SubmittedAt: '2017-01-31T01:36:41.958Z',
        },
      },
    ],
  }),
)

export type AssociateVPCWithHostedZoneResponse = v.InferOutput<
  typeof AssociateVPCWithHostedZoneResponseSchema
>

export const VPCRegionSchema = v.picklist([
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
])

export type VPCRegion = v.InferOutput<typeof VPCRegionSchema>

export const VPCIdSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(1024)),
  v.description('(Private hosted zones only) The ID of an Amazon VPC. '),
)

export type VPCId = v.InferOutput<typeof VPCIdSchema>

export const NoSuchHostedZoneSchema = v.any()

export type NoSuchHostedZone = v.InferOutput<typeof NoSuchHostedZoneSchema>

export const NotAuthorizedExceptionSchema = v.any()

export type NotAuthorizedException = v.InferOutput<typeof NotAuthorizedExceptionSchema>

export const InvalidVPCIdSchema = v.any()

export type InvalidVPCId = v.InferOutput<typeof InvalidVPCIdSchema>

export const PublicZoneVPCAssociationSchema = v.any()

export type PublicZoneVPCAssociation = v.InferOutput<typeof PublicZoneVPCAssociationSchema>

export const ConflictingDomainExistsSchema = v.any()

export type ConflictingDomainExists = v.InferOutput<typeof ConflictingDomainExistsSchema>

export const LimitsExceededSchema = v.any()

export type LimitsExceeded = v.InferOutput<typeof LimitsExceededSchema>

export const PriorRequestNotCompleteSchema = v.any()

export type PriorRequestNotComplete = v.InferOutput<typeof PriorRequestNotCompleteSchema>

export const ChangeIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(6500))

export type ChangeId = v.InferOutput<typeof ChangeIdSchema>

export const ChangeCidrCollectionResponseSchema = v.object({
  Id: v.intersect([
    ChangeIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID that is returned by <code>ChangeCidrCollection</code>. You can use it as input to <code>GetChange</code> to see if a CIDR collection change has propagated or not.',
      ),
    ),
  ]),
})

export type ChangeCidrCollectionResponse = v.InferOutput<typeof ChangeCidrCollectionResponseSchema>

export const CidrLocationNameDefaultNotAllowedSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Za-z_\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(16),
)

export type CidrLocationNameDefaultNotAllowed = v.InferOutput<
  typeof CidrLocationNameDefaultNotAllowedSchema
>

export const CidrCollectionChangeActionSchema = v.picklist(['PUT', 'DELETE_IF_EXISTS'])

export type CidrCollectionChangeAction = v.InferOutput<typeof CidrCollectionChangeActionSchema>

export const CidrSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(1),
  v.maxCodePoints(50),
)

export type Cidr = v.InferOutput<typeof CidrSchema>

export const CidrListSchema = v.pipe(
  v.array(v.intersect([CidrSchema, v.any()])),
  v.minLength(1),
  v.maxLength(1000),
)

export type CidrList = v.InferOutput<typeof CidrListSchema>

export const CidrCollectionChangeSchema = v.pipe(
  v.object({
    LocationName: v.intersect([
      CidrLocationNameDefaultNotAllowedSchema,
      v.pipe(
        v.any(),
        v.description('Name of the location that is associated with the CIDR collection.'),
      ),
    ]),
    Action: v.intersect([
      CidrCollectionChangeActionSchema,
      v.pipe(v.any(), v.description('CIDR collection change action. ')),
    ]),
    CidrList: v.intersect([CidrListSchema, v.pipe(v.any(), v.description('List of CIDR blocks.'))]),
  }),
  v.description('A complex type that contains information about the CIDR collection change.'),
)

export type CidrCollectionChange = v.InferOutput<typeof CidrCollectionChangeSchema>

export const NoSuchCidrCollectionExceptionSchema = v.any()

export type NoSuchCidrCollectionException = v.InferOutput<
  typeof NoSuchCidrCollectionExceptionSchema
>

export const CidrCollectionVersionMismatchExceptionSchema = v.any()

export type CidrCollectionVersionMismatchException = v.InferOutput<
  typeof CidrCollectionVersionMismatchExceptionSchema
>

export const CidrBlockInUseExceptionSchema = v.any()

export type CidrBlockInUseException = v.InferOutput<typeof CidrBlockInUseExceptionSchema>

export const ChangeResourceRecordSetsResponseSchema = v.pipe(
  v.object({
    ChangeInfo: v.intersect([
      ChangeInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A complex type that contains information about changes made to your hosted zone.</p> <p>This element contains an ID that you use when performing a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetChange.html">GetChange</a> action to get detailed information about the change.</p>',
        ),
      ),
    ]),
  }),
  v.description('A complex type containing the response for the request.'),
  v.metadata({
    examples: [
      {
        ChangeInfo: {
          Comment: 'Geolocation alias configuration for example.com',
          Id: '/change/C2682N5HXP0BZ4',
          Status: 'PENDING',
          SubmittedAt: '2017-02-10T01:36:41.958Z',
        },
      },
    ],
  }),
)

export type ChangeResourceRecordSetsResponse = v.InferOutput<
  typeof ChangeResourceRecordSetsResponseSchema
>

export const ChangeActionSchema = v.picklist(['CREATE', 'DELETE', 'UPSERT'])

export type ChangeAction = v.InferOutput<typeof ChangeActionSchema>

export const DNSNameSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type DNSName = v.InferOutput<typeof DNSNameSchema>

export const RRTypeSchema = v.picklist([
  'SOA',
  'A',
  'TXT',
  'NS',
  'CNAME',
  'MX',
  'NAPTR',
  'PTR',
  'SRV',
  'SPF',
  'AAAA',
  'CAA',
  'DS',
])

export type RRType = v.InferOutput<typeof RRTypeSchema>

export const ResourceRecordSetIdentifierSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(128),
)

export type ResourceRecordSetIdentifier = v.InferOutput<typeof ResourceRecordSetIdentifierSchema>

export const ResourceRecordSetWeightSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(0),
  v.maxValue(255),
)

export type ResourceRecordSetWeight = v.InferOutput<typeof ResourceRecordSetWeightSchema>

export const ResourceRecordSetRegionSchema = v.picklist([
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
])

export type ResourceRecordSetRegion = v.InferOutput<typeof ResourceRecordSetRegionSchema>

export const GeoLocationContinentCodeSchema = v.pipe(v.string(), v.codePoints(2))

export type GeoLocationContinentCode = v.InferOutput<typeof GeoLocationContinentCodeSchema>

export const GeoLocationCountryCodeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(2),
)

export type GeoLocationCountryCode = v.InferOutput<typeof GeoLocationCountryCodeSchema>

export const GeoLocationSubdivisionCodeSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(3),
)

export type GeoLocationSubdivisionCode = v.InferOutput<typeof GeoLocationSubdivisionCodeSchema>

export const GeoLocationSchema = v.pipe(
  v.partial(
    v.object({
      ContinentCode: v.intersect([
        GeoLocationContinentCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The two-letter code for the continent.</p> <p>Amazon Route 53 supports the following continent codes:</p> <ul> <li> <p> <b>AF</b>: Africa</p> </li> <li> <p> <b>AN</b>: Antarctica</p> </li> <li> <p> <b>AS</b>: Asia</p> </li> <li> <p> <b>EU</b>: Europe</p> </li> <li> <p> <b>OC</b>: Oceania</p> </li> <li> <p> <b>NA</b>: North America</p> </li> <li> <p> <b>SA</b>: South America</p> </li> </ul> <p>Constraint: Specifying <code>ContinentCode</code> with either <code>CountryCode</code> or <code>SubdivisionCode</code> returns an <code>InvalidInput</code> error.</p>',
          ),
        ),
      ]),
      CountryCode: v.intersect([
        GeoLocationCountryCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For geolocation resource record sets, the two-letter code for a country.</p> <p>Amazon Route 53 uses the two-letter country codes that are specified in <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO standard 3166-1 alpha-2</a>.</p>',
          ),
        ),
      ]),
      SubdivisionCode: v.intersect([
        GeoLocationSubdivisionCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>For geolocation resource record sets, the two-letter code for a state of the United States. Route 53 doesn\'t support any other values for <code>SubdivisionCode</code>. For a list of state abbreviations, see <a href="https://pe.usps.com/text/pub28/28apb.htm">Appendix B: Two–Letter State and Possession Abbreviations</a> on the United States Postal Service website. </p> <p>If you specify <code>subdivisioncode</code>, you must also specify <code>US</code> for <code>CountryCode</code>. </p>',
          ),
        ),
      ]),
    }),
  ),
  v.description('A complex type that contains information about a geographic location.'),
)

export type GeoLocation = v.InferOutput<typeof GeoLocationSchema>

export const ResourceRecordSetFailoverSchema = v.picklist(['PRIMARY', 'SECONDARY'])

export type ResourceRecordSetFailover = v.InferOutput<typeof ResourceRecordSetFailoverSchema>

export const ResourceRecordSetMultiValueAnswerSchema = v.boolean()

export type ResourceRecordSetMultiValueAnswer = v.InferOutput<
  typeof ResourceRecordSetMultiValueAnswerSchema
>

export const TTLSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(2147483647))

export type TTL = v.InferOutput<typeof TTLSchema>

export const RDataSchema = v.pipe(v.string(), v.maxCodePoints(4000))

export type RData = v.InferOutput<typeof RDataSchema>

export const ResourceRecordSchema = v.pipe(
  v.object({
    Value: v.intersect([
      RDataSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The current or new DNS record value, not to exceed 4,000 characters. In the case of a <code>DELETE</code> action, if the current value does not match the actual value, an error is returned. For descriptions about how to format <code>Value</code> for different record types, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html">Supported DNS Resource Record Types</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>You can specify more than one value for all record types except <code>CNAME</code> and <code>SOA</code>. </p> <note> <p>If you\'re creating an alias resource record set, omit <code>Value</code>.</p> </note>',
        ),
      ),
    ]),
  }),
  v.description(
    "<p>Information specific to the resource record.</p> <note> <p>If you're creating an alias resource record set, omit <code>ResourceRecord</code>.</p> </note>",
  ),
)

export type ResourceRecord = v.InferOutput<typeof ResourceRecordSchema>

export const ResourceRecordsSchema = v.pipe(
  v.array(v.intersect([ResourceRecordSchema, v.any()])),
  v.minLength(1),
)

export type ResourceRecords = v.InferOutput<typeof ResourceRecordsSchema>

export const AliasHealthEnabledSchema = v.boolean()

export type AliasHealthEnabled = v.InferOutput<typeof AliasHealthEnabledSchema>

export const AliasTargetSchema = v.pipe(
  v.object({
    HostedZoneId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> <i>Alias resource records sets only</i>: The value used depends on where you want to route traffic:</p> <dl> <dt>Amazon API Gateway custom regional APIs and edge-optimized APIs</dt> <dd> <p>Specify the hosted zone ID for your API. You can get the applicable value using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/apigateway/get-domain-names.html">get-domain-names</a>:</p> <ul> <li> <p>For regional APIs, specify the value of <code>regionalHostedZoneId</code>.</p> </li> <li> <p>For edge-optimized APIs, specify the value of <code>distributionHostedZoneId</code>.</p> </li> </ul> </dd> <dt>Amazon Virtual Private Cloud interface VPC endpoint</dt> <dd> <p>Specify the hosted zone ID for your interface endpoint. You can get the value of <code>HostedZoneId</code> using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpc-endpoints.html">describe-vpc-endpoints</a>.</p> </dd> <dt>CloudFront distribution</dt> <dd> <p>Specify <code>Z2FDTNDATAQYW2</code>.</p> <note> <p>Alias resource record sets for CloudFront can\'t be created in a private zone.</p> </note> </dd> <dt>Elastic Beanstalk environment</dt> <dd> <p>Specify the hosted zone ID for the region that you created the environment in. The environment must have a regionalized subdomain. For a list of regions and the corresponding hosted zone IDs, see <a href="https://docs.aws.amazon.com/general/latest/gr/elasticbeanstalk.html">Elastic Beanstalk endpoints and quotas</a> in the the <i>Amazon Web Services General Reference</i>.</p> </dd> <dt>ELB load balancer</dt> <dd> <p>Specify the value of the hosted zone ID for the load balancer. Use the following methods to get the hosted zone ID:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/general/latest/gr/elb.html">Elastic Load Balancing endpoints and quotas</a> topic in the <i>Amazon Web Services General Reference</i>: Use the value that corresponds with the region that you created your load balancer in. Note that there are separate columns for Application and Classic Load Balancers and for Network Load Balancers.</p> </li> <li> <p> <b>Amazon Web Services Management Console</b>: Go to the Amazon EC2 page, choose <b>Load Balancers</b> in the navigation pane, select the load balancer, and get the value of the <b>Hosted zone</b> field on the <b>Description</b> tab.</p> </li> <li> <p> <b>Elastic Load Balancing API</b>: Use <code>DescribeLoadBalancers</code> to get the applicable value. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: Use <a href="https://docs.aws.amazon.com/elasticloadbalancing/2012-06-01/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> to get the value of <code>CanonicalHostedZoneNameId</code>.</p> </li> <li> <p>Application and Network Load Balancers: Use <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> to get the value of <code>CanonicalHostedZoneId</code>.</p> </li> </ul> </li> <li> <p> <b>CLI</b>: Use <code>describe-load-balancers</code> to get the applicable value. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: Use <a href="http://docs.aws.amazon.com/cli/latest/reference/elb/describe-load-balancers.html">describe-load-balancers</a> to get the value of <code>CanonicalHostedZoneNameId</code>.</p> </li> <li> <p>Application and Network Load Balancers: Use <a href="http://docs.aws.amazon.com/cli/latest/reference/elbv2/describe-load-balancers.html">describe-load-balancers</a> to get the value of <code>CanonicalHostedZoneId</code>.</p> </li> </ul> </li> </ul> </dd> <dt>Global Accelerator accelerator</dt> <dd> <p>Specify <code>Z2BJ6XQ5FK7U4H</code>.</p> </dd> <dt>An Amazon S3 bucket configured as a static website</dt> <dd> <p>Specify the hosted zone ID for the region that you created the bucket in. For more information about valid values, see the table <a href="https://docs.aws.amazon.com/general/latest/gr/s3.html#s3_website_region_endpoints">Amazon S3 Website Endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p> </dd> <dt>Another Route 53 resource record set in your hosted zone</dt> <dd> <p>Specify the hosted zone ID of your hosted zone. (An alias resource record set can\'t reference a resource record set in a different hosted zone.)</p> </dd> </dl>',
        ),
      ),
    ]),
    DNSName: v.intersect([
      DNSNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> <i>Alias resource record sets only:</i> The value that you specify depends on where you want to route queries:</p> <dl> <dt>Amazon API Gateway custom regional APIs and edge-optimized APIs</dt> <dd> <p>Specify the applicable domain name for your API. You can get the applicable value using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/apigateway/get-domain-names.html">get-domain-names</a>:</p> <ul> <li> <p>For regional APIs, specify the value of <code>regionalDomainName</code>.</p> </li> <li> <p>For edge-optimized APIs, specify the value of <code>distributionDomainName</code>. This is the name of the associated CloudFront distribution, such as <code>da1b2c3d4e5.cloudfront.net</code>.</p> </li> </ul> <note> <p>The name of the record that you\'re creating must match a custom domain name for your API, such as <code>api.example.com</code>.</p> </note> </dd> <dt>Amazon Virtual Private Cloud interface VPC endpoint</dt> <dd> <p>Enter the API endpoint for the interface endpoint, such as <code>vpce-123456789abcdef01-example-us-east-1a.elasticloadbalancing.us-east-1.vpce.amazonaws.com</code>. For edge-optimized APIs, this is the domain name for the corresponding CloudFront distribution. You can get the value of <code>DnsName</code> using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpc-endpoints.html">describe-vpc-endpoints</a>.</p> </dd> <dt>CloudFront distribution</dt> <dd> <p>Specify the domain name that CloudFront assigned when you created your distribution.</p> <p>Your CloudFront distribution must include an alternate domain name that matches the name of the resource record set. For example, if the name of the resource record set is <i>acme.example.com</i>, your CloudFront distribution must include <i>acme.example.com</i> as one of the alternate domain names. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/CNAMEs.html">Using Alternate Domain Names (CNAMEs)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>You can\'t create a resource record set in a private hosted zone to route traffic to a CloudFront distribution.</p> <note> <p>For failover alias records, you can\'t specify a CloudFront distribution for both the primary and secondary records. A distribution must include an alternate domain name that matches the name of the record. However, the primary and secondary records have the same name, and you can\'t include the same alternate domain name in more than one distribution. </p> </note> </dd> <dt>Elastic Beanstalk environment</dt> <dd> <p>If the domain name for your Elastic Beanstalk environment includes the region that you deployed the environment in, you can create an alias record that routes traffic to the environment. For example, the domain name <code>my-environment.<i>us-west-2</i>.elasticbeanstalk.com</code> is a regionalized domain name. </p> <important> <p>For environments that were created before early 2016, the domain name doesn\'t include the region. To route traffic to these environments, you must create a CNAME record instead of an alias record. Note that you can\'t create a CNAME record for the root domain name. For example, if your domain name is example.com, you can create a record that routes traffic for acme.example.com to your Elastic Beanstalk environment, but you can\'t create a record that routes traffic for example.com to your Elastic Beanstalk environment.</p> </important> <p>For Elastic Beanstalk environments that have regionalized subdomains, specify the <code>CNAME</code> attribute for the environment. You can use the following methods to get the value of the CNAME attribute:</p> <ul> <li> <p> <i>Amazon Web Services Management Console</i>: For information about how to get the value by using the console, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/customdomains.html">Using Custom Domains with Elastic Beanstalk</a> in the <i>Elastic Beanstalk Developer Guide</i>.</p> </li> <li> <p> <i>Elastic Beanstalk API</i>: Use the <code>DescribeEnvironments</code> action to get the value of the <code>CNAME</code> attribute. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/api/API_DescribeEnvironments.html">DescribeEnvironments</a> in the <i>Elastic Beanstalk API Reference</i>.</p> </li> <li> <p> <i>CLI</i>: Use the <code>describe-environments</code> command to get the value of the <code>CNAME</code> attribute. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/reference/elasticbeanstalk/describe-environments.html">describe-environments</a> in the <i>CLI Command Reference</i>.</p> </li> </ul> </dd> <dt>ELB load balancer</dt> <dd> <p>Specify the DNS name that is associated with the load balancer. Get the DNS name by using the Amazon Web Services Management Console, the ELB API, or the CLI. </p> <ul> <li> <p> <b>Amazon Web Services Management Console</b>: Go to the EC2 page, choose <b>Load Balancers</b> in the navigation pane, choose the load balancer, choose the <b>Description</b> tab, and get the value of the <b>DNS name</b> field. </p> <p>If you\'re routing traffic to a Classic Load Balancer, get the value that begins with <b>dualstack</b>. If you\'re routing traffic to another type of load balancer, get the value that applies to the record type, A or AAAA.</p> </li> <li> <p> <b>Elastic Load Balancing API</b>: Use <code>DescribeLoadBalancers</code> to get the value of <code>DNSName</code>. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: <a href="https://docs.aws.amazon.com/elasticloadbalancing/2012-06-01/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> </p> </li> <li> <p>Application and Network Load Balancers: <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> </p> </li> </ul> </li> <li> <p> <b>CLI</b>: Use <code>describe-load-balancers</code> to get the value of <code>DNSName</code>. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: <a href="http://docs.aws.amazon.com/cli/latest/reference/elb/describe-load-balancers.html">describe-load-balancers</a> </p> </li> <li> <p>Application and Network Load Balancers: <a href="http://docs.aws.amazon.com/cli/latest/reference/elbv2/describe-load-balancers.html">describe-load-balancers</a> </p> </li> </ul> </li> </ul> </dd> <dt>Global Accelerator accelerator</dt> <dd> <p>Specify the DNS name for your accelerator:</p> <ul> <li> <p> <b>Global Accelerator API:</b> To get the DNS name, use <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_DescribeAccelerator.html">DescribeAccelerator</a>.</p> </li> <li> <p> <b>CLI:</b> To get the DNS name, use <a href="https://docs.aws.amazon.com/cli/latest/reference/globalaccelerator/describe-accelerator.html">describe-accelerator</a>.</p> </li> </ul> </dd> <dt>Amazon S3 bucket that is configured as a static website</dt> <dd> <p>Specify the domain name of the Amazon S3 website endpoint that you created the bucket in, for example, <code>s3-website.us-east-2.amazonaws.com</code>. For more information about valid values, see the table <a href="https://docs.aws.amazon.com/general/latest/gr/s3.html#s3_website_region_endpoints">Amazon S3 Website Endpoints</a> in the <i>Amazon Web Services General Reference</i>. For more information about using S3 buckets for websites, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/getting-started.html">Getting Started with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide.</i> </p> </dd> <dt>Another Route 53 resource record set</dt> <dd> <p>Specify the value of the <code>Name</code> element for a resource record set in the current hosted zone.</p> <note> <p>If you\'re creating an alias record that has the same name as the hosted zone (known as the zone apex), you can\'t specify the domain name for a record for which the value of <code>Type</code> is <code>CNAME</code>. This is because the alias record must have the same type as the record that you\'re routing traffic to, and creating a CNAME record for the zone apex isn\'t supported even for an alias record.</p> </note> </dd> </dl>',
        ),
      ),
    ]),
    EvaluateTargetHealth: v.intersect([
      AliasHealthEnabledSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p> <i>Applies only to alias, failover alias, geolocation alias, latency alias, and weighted alias resource record sets:</i> When <code>EvaluateTargetHealth</code> is <code>true</code>, an alias resource record set inherits the health of the referenced Amazon Web Services resource, such as an ELB load balancer or another resource record set in the hosted zone.</p> <p>Note the following:</p> <dl> <dt>CloudFront distributions</dt> <dd> <p>You can\'t set <code>EvaluateTargetHealth</code> to <code>true</code> when the alias target is a CloudFront distribution.</p> </dd> <dt>Elastic Beanstalk environments that have regionalized subdomains</dt> <dd> <p>If you specify an Elastic Beanstalk environment in <code>DNSName</code> and the environment contains an ELB load balancer, Elastic Load Balancing routes queries only to the healthy Amazon EC2 instances that are registered with the load balancer. (An environment automatically contains an ELB load balancer if it includes more than one Amazon EC2 instance.) If you set <code>EvaluateTargetHealth</code> to <code>true</code> and either no Amazon EC2 instances are healthy or the load balancer itself is unhealthy, Route 53 routes queries to other available resources that are healthy, if any. </p> <p>If the environment contains a single Amazon EC2 instance, there are no special requirements.</p> </dd> <dt>ELB load balancers</dt> <dd> <p>Health checking behavior depends on the type of load balancer:</p> <ul> <li> <p> <b>Classic Load Balancers</b>: If you specify an ELB Classic Load Balancer in <code>DNSName</code>, Elastic Load Balancing routes queries only to the healthy Amazon EC2 instances that are registered with the load balancer. If you set <code>EvaluateTargetHealth</code> to <code>true</code> and either no EC2 instances are healthy or the load balancer itself is unhealthy, Route 53 routes queries to other resources.</p> </li> <li> <p> <b>Application and Network Load Balancers</b>: If you specify an ELB Application or Network Load Balancer and you set <code>EvaluateTargetHealth</code> to <code>true</code>, Route 53 routes queries to the load balancer based on the health of the target groups that are associated with the load balancer:</p> <ul> <li> <p>For an Application or Network Load Balancer to be considered healthy, every target group that contains targets must contain at least one healthy target. If any target group contains only unhealthy targets, the load balancer is considered unhealthy, and Route 53 routes queries to other resources.</p> </li> <li> <p>A target group that has no registered targets is considered unhealthy.</p> </li> </ul> </li> </ul> <note> <p>When you create a load balancer, you configure settings for Elastic Load Balancing health checks; they\'re not Route 53 health checks, but they perform a similar function. Do not create Route 53 health checks for the EC2 instances that you register with an ELB load balancer. </p> </note> </dd> <dt>S3 buckets</dt> <dd> <p>There are no special requirements for setting <code>EvaluateTargetHealth</code> to <code>true</code> when the alias target is an S3 bucket.</p> </dd> <dt>Other records in the same hosted zone</dt> <dd> <p>If the Amazon Web Services resource that you specify in <code>DNSName</code> is a record or a group of records (for example, a group of weighted records) but is not another alias record, we recommend that you associate a health check with all of the records in the alias target. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-complex-configs.html#dns-failover-complex-configs-hc-omitting">What Happens When You Omit Health Checks?</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </dd> </dl> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html">Amazon Route 53 Health Checks and DNS Failover</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
        ),
      ),
    ]),
  }),
  v.description(
    '<p> <i>Alias resource record sets only:</i> Information about the Amazon Web Services resource, such as a CloudFront distribution or an Amazon S3 bucket, that you want to route traffic to.</p> <p>When creating resource record sets for a private hosted zone, note the following:</p> <ul> <li> <p>For information about creating failover resource record sets in a private hosted zone, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a>.</p> </li> </ul>',
  ),
)

export type AliasTarget = v.InferOutput<typeof AliasTargetSchema>

export const HealthCheckIdSchema = v.pipe(v.string(), v.maxCodePoints(64))

export type HealthCheckId = v.InferOutput<typeof HealthCheckIdSchema>

export const TrafficPolicyInstanceIdSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(36),
)

export type TrafficPolicyInstanceId = v.InferOutput<typeof TrafficPolicyInstanceIdSchema>

export const UUIDSchema = v.pipe(v.string(), v.regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/))

export type UUID = v.InferOutput<typeof UUIDSchema>

export const CidrLocationNameDefaultAllowedSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Za-z_\-\*]+/),
  v.minCodePoints(1),
  v.maxCodePoints(16),
)

export type CidrLocationNameDefaultAllowed = v.InferOutput<
  typeof CidrLocationNameDefaultAllowedSchema
>

export const CidrRoutingConfigSchema = v.pipe(
  v.object({
    CollectionId: v.intersect([
      UUIDSchema,
      v.pipe(v.any(), v.description('The CIDR collection ID.')),
    ]),
    LocationName: v.intersect([
      CidrLocationNameDefaultAllowedSchema,
      v.pipe(v.any(), v.description('The CIDR collection location name.')),
    ]),
  }),
  v.description(
    '<p>The object that is specified in resource record set object when you are linking a resource record set to a CIDR location.</p> <p>A <code>LocationName</code> with an asterisk “*” can be used to create a default CIDR record. <code>CollectionId</code> is still required for default record.</p>',
  ),
)

export type CidrRoutingConfig = v.InferOutput<typeof CidrRoutingConfigSchema>

export const ResourceRecordSetSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DNSNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>For <code>ChangeResourceRecordSets</code> requests, the name of the record that you want to create, update, or delete. For <code>ListResourceRecordSets</code> responses, the name of a record in the specified hosted zone.</p> <p> <b>ChangeResourceRecordSets Only</b> </p> <p>Enter a fully qualified domain name, for example, <code>www.example.com</code>. You can optionally include a trailing dot. If you omit the trailing dot, Amazon Route 53 assumes that the domain name that you specify is fully qualified. This means that Route 53 treats <code>www.example.com</code> (without a trailing dot) and <code>www.example.com.</code> (with a trailing dot) as identical.</p> <p>For information about how to specify characters other than <code>a-z</code>, <code>0-9</code>, and <code>-</code> (hyphen) and how to specify internationalized domain names, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html\">DNS Domain Name Format</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>You can use the asterisk (*) wildcard to replace the leftmost label in a domain name, for example, <code>*.example.com</code>. Note the following:</p> <ul> <li> <p>The * must replace the entire label. For example, you can't specify <code>*prod.example.com</code> or <code>prod*.example.com</code>.</p> </li> <li> <p>The * can't replace any of the middle labels, for example, marketing.*.example.com.</p> </li> <li> <p>If you include * in any position other than the leftmost label in a domain name, DNS treats it as an * character (ASCII 42), not as a wildcard.</p> <important> <p>You can't use the * wildcard for resource records sets that have a type of NS.</p> </important> </li> </ul> <p>You can use the * wildcard as the leftmost label in a domain name, for example, <code>*.example.com</code>. You can't use an * for one of the middle labels, for example, <code>marketing.*.example.com</code>. In addition, the * must replace the entire label; for example, you can't specify <code>prod*.example.com</code>.</p>",
        ),
      ),
    ]),
    Type: v.intersect([
      RRTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The DNS record type. For information about different record types and how data is encoded for them, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html">Supported DNS Resource Record Types</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Valid values for basic resource record sets: <code>A</code> | <code>AAAA</code> | <code>CAA</code> | <code>CNAME</code> | <code>DS</code> |<code>MX</code> | <code>NAPTR</code> | <code>NS</code> | <code>PTR</code> | <code>SOA</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code> </p> <p>Values for weighted, latency, geolocation, and failover resource record sets: <code>A</code> | <code>AAAA</code> | <code>CAA</code> | <code>CNAME</code> | <code>MX</code> | <code>NAPTR</code> | <code>PTR</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code>. When creating a group of weighted, latency, geolocation, or failover resource record sets, specify the same value for all of the resource record sets in the group.</p> <p>Valid values for multivalue answer resource record sets: <code>A</code> | <code>AAAA</code> | <code>MX</code> | <code>NAPTR</code> | <code>PTR</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code> </p> <note> <p>SPF records were formerly used to verify the identity of the sender of email messages. However, we no longer recommend that you create resource record sets for which the value of <code>Type</code> is <code>SPF</code>. RFC 7208, <i>Sender Policy Framework (SPF) for Authorizing Use of Domains in Email, Version 1</i>, has been updated to say, "...[I]ts existence and mechanism defined in [RFC4408] have led to some interoperability issues. Accordingly, its use is no longer appropriate for SPF version 1; implementations are not to use it." In RFC 7208, see section 14.1, <a href="http://tools.ietf.org/html/rfc7208#section-14.1">The SPF DNS Record Type</a>.</p> </note> <p>Values for alias resource record sets:</p> <ul> <li> <p> <b>Amazon API Gateway custom regional APIs and edge-optimized APIs:</b> <code>A</code> </p> </li> <li> <p> <b>CloudFront distributions:</b> <code>A</code> </p> <p>If IPv6 is enabled for the distribution, create two resource record sets to route traffic to your distribution, one with a value of <code>A</code> and one with a value of <code>AAAA</code>. </p> </li> <li> <p> <b>Amazon API Gateway environment that has a regionalized subdomain</b>: <code>A</code> </p> </li> <li> <p> <b>ELB load balancers:</b> <code>A</code> | <code>AAAA</code> </p> </li> <li> <p> <b>Amazon S3 buckets:</b> <code>A</code> </p> </li> <li> <p> <b>Amazon Virtual Private Cloud interface VPC endpoints</b> <code>A</code> </p> </li> <li> <p> <b>Another resource record set in this hosted zone:</b> Specify the type of the resource record set that you\'re creating the alias for. All values are supported except <code>NS</code> and <code>SOA</code>.</p> <note> <p>If you\'re creating an alias record that has the same name as the hosted zone (known as the zone apex), you can\'t route traffic to a record for which the value of <code>Type</code> is <code>CNAME</code>. This is because the alias record must have the same type as the record you\'re routing traffic to, and creating a CNAME record for the zone apex isn\'t supported even for an alias record.</p> </note> </li> </ul>',
        ),
      ),
    ]),
    SetIdentifier: v.optional(
      v.intersect([
        ResourceRecordSetIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <i>Resource record sets that have a routing policy other than simple:</i> An identifier that differentiates among multiple resource record sets that have the same combination of name and type, such as multiple weighted resource record sets named acme.example.com that have a type of A. In a group of resource record sets that have the same name and type, the value of <code>SetIdentifier</code> must be unique for each resource record set. </p> <p>For information about routing policies, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html">Choosing a Routing Policy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    Weight: v.optional(
      v.intersect([
        ResourceRecordSetWeightSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <i>Weighted resource record sets only:</i> Among resource record sets that have the same combination of DNS name and type, a value that determines the proportion of DNS queries that Amazon Route 53 responds to using the current resource record set. Route 53 calculates the sum of the weights for the resource record sets that have the same combination of DNS name and type. Route 53 then responds to queries based on the ratio of a resource\'s weight to the total. Note the following:</p> <ul> <li> <p>You must specify a value for the <code>Weight</code> element for every weighted resource record set.</p> </li> <li> <p>You can only specify one <code>ResourceRecord</code> per weighted resource record set.</p> </li> <li> <p>You can\'t create latency, failover, or geolocation resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as weighted resource record sets.</p> </li> <li> <p>You can create a maximum of 100 weighted resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements.</p> </li> <li> <p>For weighted (but not weighted alias) resource record sets, if you set <code>Weight</code> to <code>0</code> for a resource record set, Route 53 never responds to queries with the applicable value for that resource record set. However, if you set <code>Weight</code> to <code>0</code> for all resource record sets that have the same combination of DNS name and type, traffic is routed to all resources with equal probability.</p> <p>The effect of setting <code>Weight</code> to <code>0</code> is different when you associate health checks with weighted resource record sets. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-configuring-options.html">Options for Configuring Route 53 Active-Active and Active-Passive Failover</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    Region: v.optional(
      v.intersect([
        ResourceRecordSetRegionSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> <i>Latency-based resource record sets only:</i> The Amazon EC2 Region where you created the resource that this resource record set refers to. The resource typically is an Amazon Web Services resource, such as an EC2 instance or an ELB load balancer, and is referred to by an IP address or a DNS domain name, depending on the record type.</p> <p>When Amazon Route 53 receives a DNS query for a domain name and type for which you have created latency resource record sets, Route 53 selects the latency resource record set that has the lowest latency between the end user and the associated Amazon EC2 Region. Route 53 then returns the value that is associated with the selected resource record set.</p> <p>Note the following:</p> <ul> <li> <p>You can only specify one <code>ResourceRecord</code> per latency resource record set.</p> </li> <li> <p>You can only create one latency resource record set for each Amazon EC2 Region.</p> </li> <li> <p>You aren't required to create latency resource record sets for all Amazon EC2 Regions. Route 53 will choose the region with the best latency from among the regions that you create latency resource record sets for.</p> </li> <li> <p>You can't create non-latency resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as latency resource record sets.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    GeoLocation: v.optional(
      v.intersect([
        GeoLocationSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> <i>Geolocation resource record sets only:</i> A complex type that lets you control how Amazon Route 53 responds to DNS queries based on the geographic origin of the query. For example, if you want all queries from Africa to be routed to a web server with an IP address of <code>192.0.2.111</code>, create a resource record set with a <code>Type</code> of <code>A</code> and a <code>ContinentCode</code> of <code>AF</code>.</p> <note> <p>Although creating geolocation and geolocation alias resource record sets in a private hosted zone is allowed, it's not supported.</p> </note> <p>If you create separate resource record sets for overlapping geographic regions (for example, one resource record set for a continent and one for a country on the same continent), priority goes to the smallest geographic region. This allows you to route most queries for a continent to one resource and to route queries for a country on that continent to a different resource.</p> <p>You can't create two geolocation resource record sets that specify the same geographic location.</p> <p>The value <code>*</code> in the <code>CountryCode</code> element matches all geographic locations that aren't specified in other geolocation resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements.</p> <important> <p>Geolocation works by mapping IP addresses to locations. However, some IP addresses aren't mapped to geographic locations, so even if you create geolocation resource record sets that cover all seven continents, Route 53 will receive some DNS queries from locations that it can't identify. We recommend that you create a resource record set for which the value of <code>CountryCode</code> is <code>*</code>. Two groups of queries are routed to the resource that you specify in this record: queries that come from locations for which you haven't created geolocation resource record sets and queries from IP addresses that aren't mapped to a location. If you don't create a <code>*</code> resource record set, Route 53 returns a \"no answer\" response for queries from those locations.</p> </important> <p>You can't create non-geolocation resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as geolocation resource record sets.</p>",
          ),
        ),
      ]),
    ),
    Failover: v.optional(
      v.intersect([
        ResourceRecordSetFailoverSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <i>Failover resource record sets only:</i> To configure failover, you add the <code>Failover</code> element to two resource record sets. For one resource record set, you specify <code>PRIMARY</code> as the value for <code>Failover</code>; for the other resource record set, you specify <code>SECONDARY</code>. In addition, you include the <code>HealthCheckId</code> element and specify the health check that you want Amazon Route 53 to perform for each resource record set.</p> <p>Except where noted, the following failover behaviors assume that you have included the <code>HealthCheckId</code> element in both resource record sets:</p> <ul> <li> <p>When the primary resource record set is healthy, Route 53 responds to DNS queries with the applicable value from the primary resource record set regardless of the health of the secondary resource record set.</p> </li> <li> <p>When the primary resource record set is unhealthy and the secondary resource record set is healthy, Route 53 responds to DNS queries with the applicable value from the secondary resource record set.</p> </li> <li> <p>When the secondary resource record set is unhealthy, Route 53 responds to DNS queries with the applicable value from the primary resource record set regardless of the health of the primary resource record set.</p> </li> <li> <p>If you omit the <code>HealthCheckId</code> element for the secondary resource record set, and if the primary resource record set is unhealthy, Route 53 always responds to DNS queries with the applicable value from the secondary resource record set. This is true regardless of the health of the associated endpoint.</p> </li> </ul> <p>You can\'t create non-failover resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as failover resource record sets.</p> <p>For failover alias resource record sets, you must also include the <code>EvaluateTargetHealth</code> element and set the value to true.</p> <p>For more information about configuring failover for Route 53, see the following topics in the <i>Amazon Route 53 Developer Guide</i>: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html">Route 53 Health Checks and DNS Failover</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a> </p> </li> </ul>',
          ),
        ),
      ]),
    ),
    MultiValueAnswer: v.optional(
      v.intersect([
        ResourceRecordSetMultiValueAnswerSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p> <i>Multivalue answer resource record sets only</i>: To route traffic approximately randomly to multiple resources, such as web servers, create one multivalue answer record for each resource and specify <code>true</code> for <code>MultiValueAnswer</code>. Note the following:</p> <ul> <li> <p>If you associate a health check with a multivalue answer resource record set, Amazon Route 53 responds to DNS queries with the corresponding IP address only when the health check is healthy.</p> </li> <li> <p>If you don't associate a health check with a multivalue answer record, Route 53 always considers the record to be healthy.</p> </li> <li> <p>Route 53 responds to DNS queries with up to eight healthy records; if you have eight or fewer healthy records, Route 53 responds to all DNS queries with all the healthy records.</p> </li> <li> <p>If you have more than eight healthy records, Route 53 responds to different DNS resolvers with different combinations of healthy records.</p> </li> <li> <p>When all records are unhealthy, Route 53 responds to DNS queries with up to eight unhealthy records.</p> </li> <li> <p>If a resource becomes unavailable after a resolver caches a response, client software typically tries another of the IP addresses in the response.</p> </li> </ul> <p>You can't create multivalue answer alias records.</p>",
          ),
        ),
      ]),
    ),
    TTL: v.optional(
      v.intersect([
        TTLSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The resource record cache time to live (TTL), in seconds. Note the following:</p> <ul> <li> <p>If you're creating or updating an alias resource record set, omit <code>TTL</code>. Amazon Route 53 uses the value of <code>TTL</code> for the alias target. </p> </li> <li> <p>If you're associating this resource record set with a health check (if you're adding a <code>HealthCheckId</code> element), we recommend that you specify a <code>TTL</code> of 60 seconds or less so clients respond quickly to changes in health status.</p> </li> <li> <p>All of the resource record sets in a group of weighted resource record sets must have the same value for <code>TTL</code>.</p> </li> <li> <p>If a group of weighted resource record sets includes one or more weighted alias resource record sets for which the alias target is an ELB load balancer, we recommend that you specify a <code>TTL</code> of 60 seconds for all of the non-alias weighted resource record sets that have the same name and type. Values other than 60 seconds (the TTL for load balancers) will change the effect of the values that you specify for <code>Weight</code>.</p> </li> </ul>",
          ),
        ),
      ]),
    ),
    ResourceRecords: v.optional(
      v.intersect([
        ResourceRecordsSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Information about the resource records to act upon.</p> <note> <p>If you're creating an alias resource record set, omit <code>ResourceRecords</code>.</p> </note>",
          ),
        ),
      ]),
    ),
    AliasTarget: v.optional(
      v.intersect([
        AliasTargetSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <i>Alias resource record sets only:</i> Information about the Amazon Web Services resource, such as a CloudFront distribution or an Amazon S3 bucket, that you want to route traffic to. </p> <p>If you\'re creating resource records sets for a private hosted zone, note the following:</p> <ul> <li> <p>You can\'t create an alias resource record set in a private hosted zone to route traffic to a CloudFront distribution.</p> </li> <li> <p>For information about creating failover resource record sets in a private hosted zone, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    HealthCheckId: v.optional(
      v.intersect([
        HealthCheckIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you want Amazon Route 53 to return this resource record set in response to a DNS query only when the status of a health check is healthy, include the <code>HealthCheckId</code> element and specify the ID of the applicable health check.</p> <p>Route 53 determines whether a resource record set is healthy based on one of the following:</p> <ul> <li> <p>By periodically sending a request to the endpoint that is specified in the health check</p> </li> <li> <p>By aggregating the status of a specified group of health checks (calculated health checks)</p> </li> <li> <p>By determining the current state of a CloudWatch alarm (CloudWatch metric health checks)</p> </li> </ul> <important> <p>Route 53 doesn\'t check the health of the endpoint that is specified in the resource record set, for example, the endpoint specified by the IP address in the <code>Value</code> element. When you add a <code>HealthCheckId</code> element to a resource record set, Route 53 checks the health of the endpoint that you specified in the health check. </p> </important> <p>For more information, see the following topics in the <i>Amazon Route 53 Developer Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Amazon Route 53 Determines Whether an Endpoint Is Healthy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html">Route 53 Health Checks and DNS Failover</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a> </p> </li> </ul> <p> <b>When to Specify HealthCheckId</b> </p> <p>Specifying a value for <code>HealthCheckId</code> is useful only when Route 53 is choosing between two or more resource record sets to respond to a DNS query, and you want Route 53 to base the choice in part on the status of a health check. Configuring health checks makes sense only in the following configurations:</p> <ul> <li> <p> <b>Non-alias resource record sets</b>: You\'re checking the health of a group of non-alias resource record sets that have the same routing policy, name, and type (such as multiple weighted records named www.example.com with a type of A) and you specify health check IDs for all the resource record sets. </p> <p>If the health check status for a resource record set is healthy, Route 53 includes the record among the records that it responds to DNS queries with.</p> <p>If the health check status for a resource record set is unhealthy, Route 53 stops responding to DNS queries using the value for that resource record set.</p> <p>If the health check status for all resource record sets in the group is unhealthy, Route 53 considers all resource record sets in the group healthy and responds to DNS queries accordingly. </p> </li> <li> <p> <b>Alias resource record sets</b>: You specify the following settings:</p> <ul> <li> <p>You set <code>EvaluateTargetHealth</code> to true for an alias resource record set in a group of resource record sets that have the same routing policy, name, and type (such as multiple weighted records named www.example.com with a type of A). </p> </li> <li> <p>You configure the alias resource record set to route traffic to a non-alias resource record set in the same hosted zone.</p> </li> <li> <p>You specify a health check ID for the non-alias resource record set. </p> </li> </ul> <p>If the health check status is healthy, Route 53 considers the alias resource record set to be healthy and includes the alias record among the records that it responds to DNS queries with.</p> <p>If the health check status is unhealthy, Route 53 stops responding to DNS queries using the alias resource record set.</p> <note> <p>The alias resource record set can also route traffic to a <i>group</i> of non-alias resource record sets that have the same routing policy, name, and type. In that configuration, associate health checks with all of the resource record sets in the group of non-alias resource record sets.</p> </note> </li> </ul> <p> <b>Geolocation Routing</b> </p> <p>For geolocation resource record sets, if an endpoint is unhealthy, Route 53 looks for a resource record set for the larger, associated geographic region. For example, suppose you have resource record sets for a state in the United States, for the entire United States, for North America, and a resource record set that has <code>*</code> for <code>CountryCode</code> is <code>*</code>, which applies to all locations. If the endpoint for the state resource record set is unhealthy, Route 53 checks for healthy resource record sets in the following order until it finds a resource record set for which the endpoint is healthy:</p> <ul> <li> <p>The United States</p> </li> <li> <p>North America</p> </li> <li> <p>The default resource record set</p> </li> </ul> <p> <b>Specifying the Health Check Endpoint by Domain Name</b> </p> <p>If your health checks specify the endpoint only by domain name, we recommend that you create a separate health check for each endpoint. For example, create a health check for each <code>HTTP</code> server that is serving content for <code>www.example.com</code>. For the value of <code>FullyQualifiedDomainName</code>, specify the domain name of the server (such as <code>us-east-2-www.example.com</code>), not the name of the resource record sets (<code>www.example.com</code>).</p> <important> <p>Health check results will be unpredictable if you do the following:</p> <ul> <li> <p>Create a health check that has the same value for <code>FullyQualifiedDomainName</code> as the name of a resource record set.</p> </li> <li> <p>Associate that health check with the resource record set.</p> </li> </ul> </important>',
          ),
        ),
      ]),
    ),
    TrafficPolicyInstanceId: v.optional(
      v.intersect([
        TrafficPolicyInstanceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>When you create a traffic policy instance, Amazon Route 53 automatically creates a resource record set. <code>TrafficPolicyInstanceId</code> is the ID of the traffic policy instance that Route 53 created this resource record set for.</p> <important> <p>To delete the resource record set that is associated with a traffic policy instance, use <code>DeleteTrafficPolicyInstance</code>. Route 53 will delete the resource record set automatically. If you delete the resource record set by using <code>ChangeResourceRecordSets</code>, Route 53 doesn't automatically delete the traffic policy instance, and you'll continue to be charged for it even though it's no longer in use. </p> </important>",
          ),
        ),
      ]),
    ),
    CidrRoutingConfig: v.optional(CidrRoutingConfigSchema),
  }),
  v.description('Information about the resource record set to create or delete.'),
)

export type ResourceRecordSet = v.InferOutput<typeof ResourceRecordSetSchema>

export const ChangeSchema = v.pipe(
  v.object({
    Action: v.intersect([
      ChangeActionSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The action to perform:</p> <ul> <li> <p> <code>CREATE</code>: Creates a resource record set that has the specified values.</p> </li> <li> <p> <code>DELETE</code>: Deletes a existing resource record set.</p> <important> <p>To delete the resource record set that is associated with a traffic policy instance, use <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_DeleteTrafficPolicyInstance.html\">DeleteTrafficPolicyInstance</a>. Amazon Route 53 will delete the resource record set automatically. If you delete the resource record set by using <code>ChangeResourceRecordSets</code>, Route 53 doesn't automatically delete the traffic policy instance, and you'll continue to be charged for it even though it's no longer in use. </p> </important> </li> <li> <p> <code>UPSERT</code>: If a resource record set doesn't already exist, Route 53 creates it. If a resource record set does exist, Route 53 updates it with the values in the request.</p> </li> </ul>",
        ),
      ),
    ]),
    ResourceRecordSet: v.intersect([
      ResourceRecordSetSchema,
      v.pipe(
        v.any(),
        v.description('Information about the resource record set to create, delete, or update.'),
      ),
    ]),
  }),
  v.description('The information for each resource record set that you want to change.'),
)

export type Change = v.InferOutput<typeof ChangeSchema>

export const ChangesSchema = v.pipe(v.array(v.intersect([ChangeSchema, v.any()])), v.minLength(1))

export type Changes = v.InferOutput<typeof ChangesSchema>

export const NoSuchHealthCheckSchema = v.any()

export type NoSuchHealthCheck = v.InferOutput<typeof NoSuchHealthCheckSchema>

export const InvalidChangeBatchSchema = v.any()

export type InvalidChangeBatch = v.InferOutput<typeof InvalidChangeBatchSchema>

export const ChangeTagsForResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Empty response for the request.'),
  v.metadata({ examples: [{}] }),
)

export type ChangeTagsForResourceResponse = v.InferOutput<
  typeof ChangeTagsForResourceResponseSchema
>

export const TagKeySchema = v.pipe(v.string(), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The value of <code>Key</code> depends on the operation that you want to perform:</p> <ul> <li> <p> <b>Add a tag to a health check or hosted zone</b>: <code>Key</code> is the name that you want to give the new tag.</p> </li> <li> <p> <b>Edit a tag</b>: <code>Key</code> is the name of the tag that you want to change the <code>Value</code> for.</p> </li> <li> <p> <b> Delete a key</b>: <code>Key</code> is the name of the tag you want to remove.</p> </li> <li> <p> <b>Give a name to a health check</b>: Edit the default <code>Name</code> tag. In the Amazon Route 53 console, the list of your health checks includes a <b>Name</b> column that lets you see the name that you've given to each health check.</p> </li> </ul>",
          ),
        ),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The value of <code>Value</code> depends on the operation that you want to perform:</p> <ul> <li> <p> <b>Add a tag to a health check or hosted zone</b>: <code>Value</code> is the value that you want to give the new tag.</p> </li> <li> <p> <b>Edit a tag</b>: <code>Value</code> is the new value that you want to assign the tag.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A complex type that contains information about a tag that you want to add or edit for the specified health check or hosted zone.',
  ),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const ThrottlingExceptionSchema = v.any()

export type ThrottlingException = v.InferOutput<typeof ThrottlingExceptionSchema>

export const ARNSchema = v.pipe(
  v.string(),
  v.regex(/.*\S.*/),
  v.minCodePoints(20),
  v.maxCodePoints(2048),
)

export type ARN = v.InferOutput<typeof ARNSchema>

export const CollectionNameSchema = v.pipe(
  v.string(),
  v.regex(/[0-9A-Za-z_\-]+/),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type CollectionName = v.InferOutput<typeof CollectionNameSchema>

export const CollectionVersionSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type CollectionVersion = v.InferOutput<typeof CollectionVersionSchema>

export const CidrCollectionSchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the collection. Can be used to reference the collection in IAM policy or in another Amazon Web Services account.',
          ),
        ),
      ]),
      Id: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('The unique ID of the CIDR collection.')),
      ]),
      Name: v.intersect([
        CollectionNameSchema,
        v.pipe(v.any(), v.description('The name of a CIDR collection.')),
      ]),
      Version: v.intersect([
        CollectionVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A sequential counter that Route 53 sets to 1 when you create a CIDR collection and increments by 1 each time you update settings for the CIDR collection.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A complex type that identifies a CIDR collection.'),
)

export type CidrCollection = v.InferOutput<typeof CidrCollectionSchema>

export const CreateCidrCollectionResponseSchema = v.partial(
  v.object({
    Collection: v.intersect([
      CidrCollectionSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains information about the CIDR collection.'),
      ),
    ]),
  }),
)

export type CreateCidrCollectionResponse = v.InferOutput<typeof CreateCidrCollectionResponseSchema>

export const CidrCollectionAlreadyExistsExceptionSchema = v.any()

export type CidrCollectionAlreadyExistsException = v.InferOutput<
  typeof CidrCollectionAlreadyExistsExceptionSchema
>

export const HealthCheckNonceSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))

export type HealthCheckNonce = v.InferOutput<typeof HealthCheckNonceSchema>

export const ServicePrincipalSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type ServicePrincipal = v.InferOutput<typeof ServicePrincipalSchema>

export const LinkedServiceSchema = v.pipe(
  v.partial(
    v.object({
      ServicePrincipal: v.intersect([
        ServicePrincipalSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the health check or hosted zone was created by another service, the service that created the resource. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
          ),
        ),
      ]),
      Description: v.intersect([
        ResourceDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the health check or hosted zone was created by another service, an optional description that can be provided by the other service. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
          ),
        ),
      ]),
    }),
  ),
  v.description(
    "If a health check or hosted zone was created by another service, <code>LinkedService</code> is a complex type that describes the service that created the resource. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
  ),
)

export type LinkedService = v.InferOutput<typeof LinkedServiceSchema>

export const IPAddressSchema = v.pipe(
  v.string(),
  v.regex(
    /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
  ),
  v.maxCodePoints(45),
)

export type IPAddress = v.InferOutput<typeof IPAddressSchema>

export const PortSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))

export type Port = v.InferOutput<typeof PortSchema>

export const HealthCheckTypeSchema = v.picklist([
  'HTTP',
  'HTTPS',
  'HTTP_STR_MATCH',
  'HTTPS_STR_MATCH',
  'TCP',
  'CALCULATED',
  'CLOUDWATCH_METRIC',
  'RECOVERY_CONTROL',
])

export type HealthCheckType = v.InferOutput<typeof HealthCheckTypeSchema>

export const ResourcePathSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type ResourcePath = v.InferOutput<typeof ResourcePathSchema>

export const FullyQualifiedDomainNameSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type FullyQualifiedDomainName = v.InferOutput<typeof FullyQualifiedDomainNameSchema>

export const SearchStringSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type SearchString = v.InferOutput<typeof SearchStringSchema>

export const RequestIntervalSchema = v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(30))

export type RequestInterval = v.InferOutput<typeof RequestIntervalSchema>

export const FailureThresholdSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))

export type FailureThreshold = v.InferOutput<typeof FailureThresholdSchema>

export const MeasureLatencySchema = v.boolean()

export type MeasureLatency = v.InferOutput<typeof MeasureLatencySchema>

export const InvertedSchema = v.boolean()

export type Inverted = v.InferOutput<typeof InvertedSchema>

export const DisabledSchema = v.boolean()

export type Disabled = v.InferOutput<typeof DisabledSchema>

export const HealthThresholdSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(256))

export type HealthThreshold = v.InferOutput<typeof HealthThresholdSchema>

export const ChildHealthCheckListSchema = v.pipe(
  v.array(v.intersect([HealthCheckIdSchema, v.any()])),
  v.maxLength(256),
)

export type ChildHealthCheckList = v.InferOutput<typeof ChildHealthCheckListSchema>

export const EnableSNISchema = v.boolean()

export type EnableSNI = v.InferOutput<typeof EnableSNISchema>

export const HealthCheckRegionSchema = v.picklist([
  'us-east-1',
  'us-west-1',
  'us-west-2',
  'eu-west-1',
  'ap-southeast-1',
  'ap-southeast-2',
  'ap-northeast-1',
  'sa-east-1',
])

export type HealthCheckRegion = v.InferOutput<typeof HealthCheckRegionSchema>

export const HealthCheckRegionListSchema = v.pipe(
  v.array(v.intersect([HealthCheckRegionSchema, v.any()])),
  v.minLength(3),
  v.maxLength(64),
)

export type HealthCheckRegionList = v.InferOutput<typeof HealthCheckRegionListSchema>

export const CloudWatchRegionSchema = v.picklist([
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
])

export type CloudWatchRegion = v.InferOutput<typeof CloudWatchRegionSchema>

export const AlarmNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type AlarmName = v.InferOutput<typeof AlarmNameSchema>

export const AlarmIdentifierSchema = v.pipe(
  v.object({
    Region: v.intersect([
      CloudWatchRegionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>For the CloudWatch alarm that you want Route 53 health checkers to use to determine whether this health check is healthy, the region that the alarm was created in.</p> <p>For the current list of CloudWatch regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/cw_region.html">Amazon CloudWatch endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        ),
      ),
    ]),
    Name: v.intersect([
      AlarmNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether this health check is healthy.</p> <note> <p>Route 53 supports CloudWatch alarms with the following features:</p> <ul> <li> <p>Standard-resolution metrics. High-resolution metrics aren\'t supported. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/publishingMetrics.html#high-resolution-metrics">High-Resolution Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Statistics: Average, Minimum, Maximum, Sum, and SampleCount. Extended statistics aren\'t supported.</p> </li> </ul> </note>',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
  ),
)

export type AlarmIdentifier = v.InferOutput<typeof AlarmIdentifierSchema>

export const InsufficientDataHealthStatusSchema = v.picklist([
  'Healthy',
  'Unhealthy',
  'LastKnownStatus',
])

export type InsufficientDataHealthStatus = v.InferOutput<typeof InsufficientDataHealthStatusSchema>

export const RoutingControlArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type RoutingControlArn = v.InferOutput<typeof RoutingControlArnSchema>

export const HealthCheckConfigSchema = v.pipe(
  v.object({
    IPAddress: v.optional(
      v.intersect([
        IPAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IPv4 or IPv6 IP address of the endpoint that you want Amazon Route 53 to perform health checks on. If you don\'t specify a value for <code>IPAddress</code>, Route 53 sends a DNS request to resolve the domain name that you specify in <code>FullyQualifiedDomainName</code> at the interval that you specify in <code>RequestInterval</code>. Using an IP address returned by DNS, Route 53 then checks the health of the endpoint.</p> <p>Use one of the following formats for the value of <code>IPAddress</code>: </p> <ul> <li> <p> <b>IPv4 address</b>: four values between 0 and 255, separated by periods (.), for example, <code>192.0.2.44</code>.</p> </li> <li> <p> <b>IPv6 address</b>: eight groups of four hexadecimal values, separated by colons (:), for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>. You can also shorten IPv6 addresses as described in RFC 5952, for example, <code>2001:db8:85a3::abcd:1:2345</code>.</p> </li> </ul> <p>If the endpoint is an EC2 instance, we recommend that you create an Elastic IP address, associate it with your EC2 instance, and specify the Elastic IP address for <code>IPAddress</code>. This ensures that the IP address of your instance will never change.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-FullyQualifiedDomainName">FullyQualifiedDomainName</a>. </p> <p>Constraints: Route 53 can\'t check the health of endpoints for which the IP address is in local, private, non-routable, or multicast ranges. For more information about IP addresses for which you can\'t create health checks, see the following documents:</p> <ul> <li> <p> <a href="https://tools.ietf.org/html/rfc5735">RFC 5735, Special Use IPv4 Addresses</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc6598">RFC 6598, IANA-Reserved IPv4 Prefix for Shared Address Space</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc5156">RFC 5156, Special-Use IPv6 Addresses</a> </p> </li> </ul> <p>When the value of <code>Type</code> is <code>CALCULATED</code> or <code>CLOUDWATCH_METRIC</code>, omit <code>IPAddress</code>.</p>',
          ),
        ),
      ]),
    ),
    Port: v.optional(
      v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The port on the endpoint that you want Amazon Route 53 to perform health checks on.</p> <note> <p>Don't specify a value for <code>Port</code> when you specify a value for <code>Type</code> of <code>CLOUDWATCH_METRIC</code> or <code>CALCULATED</code>.</p> </note>",
          ),
        ),
      ]),
    ),
    Type: v.intersect([
      HealthCheckTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The type of health check that you want to create, which indicates how Amazon Route 53 determines whether an endpoint is healthy.</p> <important> <p>You can\'t change the value of <code>Type</code> after you create a health check.</p> </important> <p>You can create the following types of health checks:</p> <ul> <li> <p> <b>HTTP</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTP request and waits for an HTTP status code of 200 or greater and less than 400.</p> </li> <li> <p> <b>HTTPS</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTPS request and waits for an HTTP status code of 200 or greater and less than 400.</p> <important> <p>If you specify <code>HTTPS</code> for the value of <code>Type</code>, the endpoint must support TLS v1.0 or later.</p> </important> </li> <li> <p> <b>HTTP_STR_MATCH</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTP request and searches the first 5,120 bytes of the response body for the string that you specify in <code>SearchString</code>.</p> </li> <li> <p> <b>HTTPS_STR_MATCH</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an <code>HTTPS</code> request and searches the first 5,120 bytes of the response body for the string that you specify in <code>SearchString</code>.</p> </li> <li> <p> <b>TCP</b>: Route 53 tries to establish a TCP connection.</p> </li> <li> <p> <b>CLOUDWATCH_METRIC</b>: The health check is associated with a CloudWatch alarm. If the state of the alarm is <code>OK</code>, the health check is considered healthy. If the state is <code>ALARM</code>, the health check is considered unhealthy. If CloudWatch doesn\'t have sufficient data to determine whether the state is <code>OK</code> or <code>ALARM</code>, the health check status depends on the setting for <code>InsufficientDataHealthStatus</code>: <code>Healthy</code>, <code>Unhealthy</code>, or <code>LastKnownStatus</code>. </p> </li> <li> <p> <b>CALCULATED</b>: For health checks that monitor the status of other health checks, Route 53 adds up the number of health checks that Route 53 health checkers consider to be healthy and compares that number with the value of <code>HealthThreshold</code>. </p> </li> <li> <p> <b>RECOVERY_CONTROL</b>: The health check is assocated with a Route53 Application Recovery Controller routing control. If the routing control state is <code>ON</code>, the health check is considered healthy. If the state is <code>OFF</code>, the health check is considered unhealthy. </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
        ),
      ),
    ]),
    ResourcePath: v.optional(
      v.intersect([
        ResourcePathSchema,
        v.pipe(
          v.any(),
          v.description(
            'The path, if any, that you want Amazon Route 53 to request when performing health checks. The path can be any value for which your endpoint will return an HTTP status code of 2xx or 3xx when the endpoint is healthy, for example, the file /docs/route53-health-check.html. You can also include query string parameters, for example, <code>/welcome.html?language=jp&amp;login=y</code>. ',
          ),
        ),
      ]),
    ),
    FullyQualifiedDomainName: v.optional(
      v.intersect([
        FullyQualifiedDomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Amazon Route 53 behavior depends on whether you specify a value for <code>IPAddress</code>.</p> <p> <b>If you specify a value for</b> <code>IPAddress</code>:</p> <p>Amazon Route 53 sends health check requests to the specified IPv4 or IPv6 address and passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header for all health checks except TCP health checks. This is typically the fully qualified DNS name of the endpoint on which you want Route 53 to perform health checks.</p> <p>When Route 53 checks the health of an endpoint, here is how it constructs the <code>Host</code> header:</p> <ul> <li> <p>If you specify a value of <code>80</code> for <code>Port</code> and <code>HTTP</code> or <code>HTTP_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the Host header. </p> </li> <li> <p>If you specify a value of <code>443</code> for <code>Port</code> and <code>HTTPS</code> or <code>HTTPS_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>Host</code> header.</p> </li> <li> <p>If you specify another value for <code>Port</code> and any value except <code>TCP</code> for <code>Type</code>, Route 53 passes <code>FullyQualifiedDomainName:Port</code> to the endpoint in the <code>Host</code> header.</p> </li> </ul> <p>If you don't specify a value for <code>FullyQualifiedDomainName</code>, Route 53 substitutes the value of <code>IPAddress</code> in the <code>Host</code> header in each of the preceding cases.</p> <p> <b>If you don't specify a value for</b> <code>IPAddress</code>:</p> <p>Route 53 sends a DNS request to the domain that you specify for <code>FullyQualifiedDomainName</code> at the interval that you specify for <code>RequestInterval</code>. Using an IPv4 address that DNS returns, Route 53 then checks the health of the endpoint.</p> <note> <p>If you don't specify a value for <code>IPAddress</code>, Route 53 uses only IPv4 to send health checks to the endpoint. If there's no resource record set with a type of A for the name that you specify for <code>FullyQualifiedDomainName</code>, the health check fails with a \"DNS resolution failed\" error.</p> </note> <p>If you want to check the health of weighted, latency, or failover resource record sets and you choose to specify the endpoint only by <code>FullyQualifiedDomainName</code>, we recommend that you create a separate health check for each endpoint. For example, create a health check for each HTTP server that is serving content for www.example.com. For the value of <code>FullyQualifiedDomainName</code>, specify the domain name of the server (such as us-east-2-www.example.com), not the name of the resource record sets (www.example.com).</p> <important> <p>In this configuration, if you create a health check for which the value of <code>FullyQualifiedDomainName</code> matches the name of the resource record sets and you then associate the health check with those resource record sets, health check results will be unpredictable.</p> </important> <p>In addition, if the value that you specify for <code>Type</code> is <code>HTTP</code>, <code>HTTPS</code>, <code>HTTP_STR_MATCH</code>, or <code>HTTPS_STR_MATCH</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header, as it does when you specify a value for <code>IPAddress</code>. If the value of <code>Type</code> is <code>TCP</code>, Route 53 doesn't pass a <code>Host</code> header.</p>",
          ),
        ),
      ]),
    ),
    SearchString: v.optional(
      v.intersect([
        SearchStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If the value of Type is <code>HTTP_STR_MATCH</code> or <code>HTTPS_STR_MATCH</code>, the string that you want Amazon Route 53 to search for in the response body from the specified resource. If the string appears in the response body, Route 53 considers the resource healthy.</p> <p>Route 53 considers case when searching for <code>SearchString</code> in the response body. </p>',
          ),
        ),
      ]),
    ),
    RequestInterval: v.optional(
      v.intersect([
        RequestIntervalSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The number of seconds between the time that Amazon Route 53 gets a response from your endpoint and the time that it sends the next health check request. Each Route 53 health checker makes requests at this interval.</p> <important> <p>You can't change the value of <code>RequestInterval</code> after you create a health check.</p> </important> <p>If you don't specify a value for <code>RequestInterval</code>, the default value is <code>30</code> seconds.</p>",
          ),
        ),
      ]),
    ),
    FailureThreshold: v.optional(
      v.intersect([
        FailureThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of consecutive health checks that an endpoint must pass or fail for Amazon Route 53 to change the current status of the endpoint from unhealthy to healthy or vice versa. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Amazon Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>If you don\'t specify a value for <code>FailureThreshold</code>, the default value is three health checks.</p>',
          ),
        ),
      ]),
    ),
    MeasureLatency: v.optional(
      v.intersect([
        MeasureLatencySchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specify whether you want Amazon Route 53 to measure the latency between health checkers in multiple Amazon Web Services regions and your endpoint, and to display CloudWatch latency graphs on the <b>Health Checks</b> page in the Route 53 console.</p> <important> <p>You can't change the value of <code>MeasureLatency</code> after you create a health check.</p> </important>",
          ),
        ),
      ]),
    ),
    Inverted: v.optional(
      v.intersect([
        InvertedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify whether you want Amazon Route 53 to invert the status of a health check, for example, to consider a health check unhealthy when it otherwise would be considered healthy.',
          ),
        ),
      ]),
    ),
    Disabled: v.optional(
      v.intersect([
        DisabledSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Stops Route 53 from performing health checks. When you disable a health check, here\'s what happens:</p> <ul> <li> <p> <b>Health checks that check the health of endpoints:</b> Route 53 stops submitting requests to your application, server, or other resource.</p> </li> <li> <p> <b>Calculated health checks:</b> Route 53 stops aggregating the status of the referenced health checks.</p> </li> <li> <p> <b>Health checks that monitor CloudWatch alarms:</b> Route 53 stops monitoring the corresponding CloudWatch metrics.</p> </li> </ul> <p>After you disable a health check, Route 53 considers the status of the health check to always be healthy. If you configured DNS failover, Route 53 continues to route traffic to the corresponding resources. If you want to stop routing traffic to a resource, change the value of <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-Inverted">Inverted</a>. </p> <p>Charges for a health check still apply when the health check is disabled. For more information, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p>',
          ),
        ),
      ]),
    ),
    HealthThreshold: v.optional(
      v.intersect([
        HealthThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of child health checks that are associated with a <code>CALCULATED</code> health check that Amazon Route 53 must consider healthy for the <code>CALCULATED</code> health check to be considered healthy. To specify the child health checks that you want to associate with a <code>CALCULATED</code> health check, use the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-ChildHealthChecks">ChildHealthChecks</a> element.</p> <p>Note the following:</p> <ul> <li> <p>If you specify a number greater than the number of child health checks, Route 53 always considers this health check to be unhealthy.</p> </li> <li> <p>If you specify <code>0</code>, Route 53 always considers this health check to be healthy.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    ChildHealthChecks: v.optional(
      v.intersect([
        ChildHealthCheckListSchema,
        v.pipe(
          v.any(),
          v.description(
            '(CALCULATED Health Checks Only) A complex type that contains one <code>ChildHealthCheck</code> element for each health check that you want to associate with a <code>CALCULATED</code> health check.',
          ),
        ),
      ]),
    ),
    EnableSNI: v.optional(
      v.intersect([
        EnableSNISchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specify whether you want Amazon Route 53 to send the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>client_hello</code> message during TLS negotiation. This allows the endpoint to respond to <code>HTTPS</code> health check requests with the applicable SSL/TLS certificate.</p> <p>Some endpoints require that <code>HTTPS</code> requests include the host name in the <code>client_hello</code> message. If you don't enable SNI, the status of the health check will be <code>SSL alert handshake_failure</code>. A health check can also have that status for other reasons. If SNI is enabled and you're still getting the error, check the SSL/TLS configuration on your endpoint and confirm that your certificate is valid.</p> <p>The SSL/TLS certificate on your endpoint includes a domain name in the <code>Common Name</code> field and possibly several more in the <code>Subject Alternative Names</code> field. One of the domain names in the certificate should match the value that you specify for <code>FullyQualifiedDomainName</code>. If the endpoint responds to the <code>client_hello</code> message with a certificate that does not include the domain name that you specified in <code>FullyQualifiedDomainName</code>, a health checker will retry the handshake. In the second attempt, the health checker will omit <code>FullyQualifiedDomainName</code> from the <code>client_hello</code> message.</p>",
          ),
        ),
      ]),
    ),
    Regions: v.optional(
      v.intersect([
        HealthCheckRegionListSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>A complex type that contains one <code>Region</code> element for each region from which you want Amazon Route 53 health checkers to check the specified endpoint.</p> <p>If you don't specify any regions, Route 53 health checkers automatically performs checks from all of the regions that are listed under <b>Valid Values</b>.</p> <p>If you update a health check to remove a region that has been performing health checks, Route 53 will briefly continue to perform checks from that region to ensure that some health checkers are always checking the endpoint (for example, if you replace three regions with four different regions). </p>",
          ),
        ),
      ]),
    ),
    AlarmIdentifier: v.optional(
      v.intersect([
        AlarmIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
          ),
        ),
      ]),
    ),
    InsufficientDataHealthStatus: v.optional(
      v.intersect([
        InsufficientDataHealthStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When CloudWatch has insufficient data about the metric to determine the alarm state, the status that you want Amazon Route 53 to assign to the health check:</p> <ul> <li> <p> <code>Healthy</code>: Route 53 considers the health check to be healthy.</p> </li> <li> <p> <code>Unhealthy</code>: Route 53 considers the health check to be unhealthy.</p> </li> <li> <p> <code>LastKnownStatus</code>: Route 53 uses the status of the health check from the last time that CloudWatch had sufficient data to determine the alarm state. For new health checks that have no last known status, the default status for the health check is healthy.</p> </li> </ul>',
          ),
        ),
      ]),
    ),
    RoutingControlArn: v.optional(
      v.intersect([
        RoutingControlArnSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon Resource Name (ARN) for the Route 53 Application Recovery Controller routing control.</p> <p>For more information about Route 53 Application Recovery Controller, see <a href="https://docs.aws.amazon.com/r53recovery/latest/dg/what-is-route-53-recovery.html">Route 53 Application Recovery Controller Developer Guide.</a>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description('A complex type that contains information about the health check.'),
)

export type HealthCheckConfig = v.InferOutput<typeof HealthCheckConfigSchema>

export const HealthCheckVersionSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type HealthCheckVersion = v.InferOutput<typeof HealthCheckVersionSchema>

export const EvaluationPeriodsSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type EvaluationPeriods = v.InferOutput<typeof EvaluationPeriodsSchema>

export const ThresholdSchema = v.number()

export type Threshold = v.InferOutput<typeof ThresholdSchema>

export const ComparisonOperatorSchema = v.picklist([
  'GreaterThanOrEqualToThreshold',
  'GreaterThanThreshold',
  'LessThanThreshold',
  'LessThanOrEqualToThreshold',
])

export type ComparisonOperator = v.InferOutput<typeof ComparisonOperatorSchema>

export const PeriodSchema = v.pipe(v.number(), v.integer(), v.minValue(60))

export type Period = v.InferOutput<typeof PeriodSchema>

export const MetricNameSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type MetricName = v.InferOutput<typeof MetricNameSchema>

export const NamespaceSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type Namespace = v.InferOutput<typeof NamespaceSchema>

export const StatisticSchema = v.picklist(['Average', 'Sum', 'SampleCount', 'Maximum', 'Minimum'])

export type Statistic = v.InferOutput<typeof StatisticSchema>

export const DimensionFieldSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(255))

export type DimensionField = v.InferOutput<typeof DimensionFieldSchema>

export const DimensionSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DimensionFieldSchema,
      v.pipe(
        v.any(),
        v.description(
          'For the metric that the CloudWatch alarm is associated with, the name of one dimension.',
        ),
      ),
    ]),
    Value: v.intersect([
      DimensionFieldSchema,
      v.pipe(
        v.any(),
        v.description(
          'For the metric that the CloudWatch alarm is associated with, the value of one dimension.',
        ),
      ),
    ]),
  }),
  v.description(
    'For the metric that the CloudWatch alarm is associated with, a complex type that contains information about one dimension.',
  ),
)

export type Dimension = v.InferOutput<typeof DimensionSchema>

export const DimensionListSchema = v.pipe(
  v.array(v.intersect([DimensionSchema, v.any()])),
  v.maxLength(10),
)

export type DimensionList = v.InferOutput<typeof DimensionListSchema>

export const CloudWatchAlarmConfigurationSchema = v.pipe(
  v.object({
    EvaluationPeriods: v.intersect([
      EvaluationPeriodsSchema,
      v.pipe(
        v.any(),
        v.description(
          'For the metric that the CloudWatch alarm is associated with, the number of periods that the metric is compared to the threshold.',
        ),
      ),
    ]),
    Threshold: v.intersect([
      ThresholdSchema,
      v.pipe(
        v.any(),
        v.description(
          'For the metric that the CloudWatch alarm is associated with, the value the metric is compared with.',
        ),
      ),
    ]),
    ComparisonOperator: v.intersect([
      ComparisonOperatorSchema,
      v.pipe(
        v.any(),
        v.description(
          'For the metric that the CloudWatch alarm is associated with, the arithmetic operation that is used for the comparison.',
        ),
      ),
    ]),
    Period: v.intersect([
      PeriodSchema,
      v.pipe(
        v.any(),
        v.description(
          'For the metric that the CloudWatch alarm is associated with, the duration of one evaluation period in seconds.',
        ),
      ),
    ]),
    MetricName: v.intersect([
      MetricNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the CloudWatch metric that the alarm is associated with.'),
      ),
    ]),
    Namespace: v.intersect([
      NamespaceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The namespace of the metric that the alarm is associated with. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/CW_Support_For_AWS.html">Amazon CloudWatch Namespaces, Dimensions, and Metrics Reference</a> in the <i>Amazon CloudWatch User Guide</i>.',
        ),
      ),
    ]),
    Statistic: v.intersect([
      StatisticSchema,
      v.pipe(
        v.any(),
        v.description(
          'For the metric that the CloudWatch alarm is associated with, the statistic that is applied to the metric.',
        ),
      ),
    ]),
    Dimensions: v.optional(
      v.intersect([
        DimensionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'For the metric that the CloudWatch alarm is associated with, a complex type that contains information about the dimensions for the metric. For information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/CW_Support_For_AWS.html">Amazon CloudWatch Namespaces, Dimensions, and Metrics Reference</a> in the <i>Amazon CloudWatch User Guide</i>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A complex type that contains information about the CloudWatch alarm that Amazon Route 53 is monitoring for this health check.',
  ),
)

export type CloudWatchAlarmConfiguration = v.InferOutput<typeof CloudWatchAlarmConfigurationSchema>

export const HealthCheckSchema = v.pipe(
  v.object({
    Id: v.intersect([
      HealthCheckIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The identifier that Amazon Route 53 assigned to the health check when you created it. When you add or update a resource record set, you use this value to specify which health check to use. The value can be up to 64 characters long. ',
        ),
      ),
    ]),
    CallerReference: v.intersect([
      HealthCheckNonceSchema,
      v.pipe(
        v.any(),
        v.description('A unique string that you specified when you created the health check.'),
      ),
    ]),
    LinkedService: v.optional(
      v.intersect([
        LinkedServiceSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the health check was created by another service, the service that created the health check. When a health check is created by another service, you can't edit or delete it using Amazon Route 53. ",
          ),
        ),
      ]),
    ),
    HealthCheckConfig: v.intersect([
      HealthCheckConfigSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains detailed information about one health check.'),
      ),
    ]),
    HealthCheckVersion: v.intersect([
      HealthCheckVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the health check. You can optionally pass this value in a call to <code>UpdateHealthCheck</code> to prevent overwriting another change to the health check.',
        ),
      ),
    ]),
    CloudWatchAlarmConfiguration: v.optional(
      v.intersect([
        CloudWatchAlarmConfigurationSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about the CloudWatch alarm that Amazon Route 53 is monitoring for this health check.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A complex type that contains information about one health check that is associated with the current Amazon Web Services account.',
  ),
)

export type HealthCheck = v.InferOutput<typeof HealthCheckSchema>

export const CreateHealthCheckResponseSchema = v.pipe(
  v.object({
    HealthCheck: v.intersect([
      HealthCheckSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains identifying information about the health check.',
        ),
      ),
    ]),
  }),
  v.description('A complex type containing the response information for the new health check.'),
)

export type CreateHealthCheckResponse = v.InferOutput<typeof CreateHealthCheckResponseSchema>

export const TooManyHealthChecksSchema = v.any()

export type TooManyHealthChecks = v.InferOutput<typeof TooManyHealthChecksSchema>

export const HealthCheckAlreadyExistsSchema = v.any()

export type HealthCheckAlreadyExists = v.InferOutput<typeof HealthCheckAlreadyExistsSchema>

export const NonceSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type Nonce = v.InferOutput<typeof NonceSchema>

export const IsPrivateZoneSchema = v.boolean()

export type IsPrivateZone = v.InferOutput<typeof IsPrivateZoneSchema>

export const HostedZoneConfigSchema = v.pipe(
  v.partial(
    v.object({
      Comment: v.intersect([
        ResourceDescriptionSchema,
        v.pipe(
          v.any(),
          v.description('Any comments that you want to include about the hosted zone.'),
        ),
      ]),
      PrivateZone: v.intersect([
        IsPrivateZoneSchema,
        v.pipe(
          v.any(),
          v.description('A value that indicates whether this is a private hosted zone.'),
        ),
      ]),
    }),
  ),
  v.description(
    "A complex type that contains an optional comment about your hosted zone. If you don't want to specify a comment, omit both the <code>HostedZoneConfig</code> and <code>Comment</code> elements.",
  ),
)

export type HostedZoneConfig = v.InferOutput<typeof HostedZoneConfigSchema>

export const HostedZoneRRSetCountSchema = v.pipe(v.number(), v.integer())

export type HostedZoneRRSetCount = v.InferOutput<typeof HostedZoneRRSetCountSchema>

export const HostedZoneSchema = v.pipe(
  v.object({
    Id: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID that Amazon Route 53 assigned to the hosted zone when you created it.',
        ),
      ),
    ]),
    Name: v.intersect([
      DNSNameSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The name of the domain. For public hosted zones, this is the name that you have registered with your DNS registrar.</p> <p>For information about how to specify characters other than <code>a-z</code>, <code>0-9</code>, and <code>-</code> (hyphen) and how to specify internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateHostedZone.html">CreateHostedZone</a>.</p>',
        ),
      ),
    ]),
    CallerReference: v.intersect([
      NonceSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that you specified for <code>CallerReference</code> when you created the hosted zone.',
        ),
      ),
    ]),
    Config: v.optional(
      v.intersect([
        HostedZoneConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "A complex type that includes the <code>Comment</code> and <code>PrivateZone</code> elements. If you omitted the <code>HostedZoneConfig</code> and <code>Comment</code> elements from the request, the <code>Config</code> and <code>Comment</code> elements don't appear in the response.",
          ),
        ),
      ]),
    ),
    ResourceRecordSetCount: v.optional(
      v.intersect([
        HostedZoneRRSetCountSchema,
        v.pipe(v.any(), v.description('The number of resource record sets in the hosted zone.')),
      ]),
    ),
    LinkedService: v.optional(
      v.intersect([
        LinkedServiceSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the hosted zone was created by another service, the service that created the hosted zone. When a hosted zone is created by another service, you can't edit or delete it using Route 53. ",
          ),
        ),
      ]),
    ),
  }),
  v.description('A complex type that contains general information about the hosted zone.'),
)

export type HostedZone = v.InferOutput<typeof HostedZoneSchema>

export const DelegationSetNameServersSchema = v.pipe(
  v.array(v.intersect([DNSNameSchema, v.any()])),
  v.minLength(1),
)

export type DelegationSetNameServers = v.InferOutput<typeof DelegationSetNameServersSchema>

export const DelegationSetSchema = v.pipe(
  v.object({
    Id: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description('The ID that Amazon Route 53 assigns to a reusable delegation set.'),
        ),
      ]),
    ),
    CallerReference: v.optional(
      v.intersect([
        NonceSchema,
        v.pipe(
          v.any(),
          v.description(
            'The value that you specified for <code>CallerReference</code> when you created the reusable delegation set.',
          ),
        ),
      ]),
    ),
    NameServers: v.intersect([
      DelegationSetNameServersSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains a list of the authoritative name servers for a hosted zone or for a reusable delegation set.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that lists the name servers in a delegation set, as well as the <code>CallerReference</code> and the <code>ID</code> for the delegation set.',
  ),
)

export type DelegationSet = v.InferOutput<typeof DelegationSetSchema>

export const VPCSchema = v.pipe(
  v.partial(
    v.object({
      VPCRegion: v.intersect([
        VPCRegionSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Private hosted zones only) The region that an Amazon VPC was created in.',
          ),
        ),
      ]),
      VPCId: VPCIdSchema,
    }),
  ),
  v.description(
    '<p>(Private hosted zones only) A complex type that contains information about an Amazon VPC.</p> <p>If you associate a private hosted zone with an Amazon VPC when you make a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateHostedZone.html">CreateHostedZone</a> request, the following parameters are also required.</p>',
  ),
)

export type VPC = v.InferOutput<typeof VPCSchema>

export const CreateHostedZoneResponseSchema = v.pipe(
  v.object({
    HostedZone: v.intersect([
      HostedZoneSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains general information about the hosted zone.'),
      ),
    ]),
    ChangeInfo: v.intersect([
      ChangeInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains information about the <code>CreateHostedZone</code> request.',
        ),
      ),
    ]),
    DelegationSet: v.intersect([
      DelegationSetSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that describes the name servers for this hosted zone.'),
      ),
    ]),
    VPC: v.optional(
      v.intersect([
        VPCSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about an Amazon VPC that you associated with this hosted zone.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A complex type containing the response information for the hosted zone.'),
)

export type CreateHostedZoneResponse = v.InferOutput<typeof CreateHostedZoneResponseSchema>

export const InvalidDomainNameSchema = v.any()

export type InvalidDomainName = v.InferOutput<typeof InvalidDomainNameSchema>

export const HostedZoneAlreadyExistsSchema = v.any()

export type HostedZoneAlreadyExists = v.InferOutput<typeof HostedZoneAlreadyExistsSchema>

export const TooManyHostedZonesSchema = v.any()

export type TooManyHostedZones = v.InferOutput<typeof TooManyHostedZonesSchema>

export const DelegationSetNotAvailableSchema = v.any()

export type DelegationSetNotAvailable = v.InferOutput<typeof DelegationSetNotAvailableSchema>

export const NoSuchDelegationSetSchema = v.any()

export type NoSuchDelegationSet = v.InferOutput<typeof NoSuchDelegationSetSchema>

export const DelegationSetNotReusableSchema = v.any()

export type DelegationSetNotReusable = v.InferOutput<typeof DelegationSetNotReusableSchema>

export const SigningKeyNameSchema = v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(128))

export type SigningKeyName = v.InferOutput<typeof SigningKeyNameSchema>

export const SigningKeyStringSchema = v.string()

export type SigningKeyString = v.InferOutput<typeof SigningKeyStringSchema>

export const SigningKeyIntegerSchema = v.pipe(v.number(), v.integer())

export type SigningKeyInteger = v.InferOutput<typeof SigningKeyIntegerSchema>

export const SigningKeyTagSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(65536))

export type SigningKeyTag = v.InferOutput<typeof SigningKeyTagSchema>

export const SigningKeyStatusSchema = v.pipe(v.string(), v.minCodePoints(5), v.maxCodePoints(150))

export type SigningKeyStatus = v.InferOutput<typeof SigningKeyStatusSchema>

export const SigningKeyStatusMessageSchema = v.pipe(
  v.string(),
  v.minCodePoints(0),
  v.maxCodePoints(512),
)

export type SigningKeyStatusMessage = v.InferOutput<typeof SigningKeyStatusMessageSchema>

export const KeySigningKeySchema = v.pipe(
  v.partial(
    v.object({
      Name: v.intersect([
        SigningKeyNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string used to identify a key-signing key (KSK). <code>Name</code> can include numbers, letters, and underscores (_). <code>Name</code> must be unique for each key-signing key in the same hosted zone.',
          ),
        ),
      ]),
      KmsArn: v.intersect([
        SigningKeyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The Amazon resource name (ARN) used to identify the customer managed key in Key Management Service (KMS). The <code>KmsArn</code> must be unique for each key-signing key (KSK) in a single hosted zone.</p> <p>You must configure the customer managed key as follows:</p> <dl> <dt>Status</dt> <dd> <p>Enabled</p> </dd> <dt>Key spec</dt> <dd> <p>ECC_NIST_P256</p> </dd> <dt>Key usage</dt> <dd> <p>Sign and verify</p> </dd> <dt>Key policy</dt> <dd> <p>The key policy must give permission for the following actions:</p> <ul> <li> <p>DescribeKey</p> </li> <li> <p>GetPublicKey</p> </li> <li> <p>Sign</p> </li> </ul> <p>The key policy must also include the Amazon Route 53 service in the principal for your account. Specify the following:</p> <ul> <li> <p> <code>"Service": "dnssec-route53.amazonaws.com"</code> </p> </li> </ul> </dd> </dl> <p>For more information about working with the customer managed key in KMS, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html">Key Management Service concepts</a>.</p>',
          ),
        ),
      ]),
      Flag: v.intersect([
        SigningKeyIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An integer that specifies how the key is used. For key-signing key (KSK), this value is always 257.',
          ),
        ),
      ]),
      SigningAlgorithmMnemonic: v.intersect([
        SigningKeyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string used to represent the signing algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.1">RFC-8624 Section 3.1</a>. ',
          ),
        ),
      ]),
      SigningAlgorithmType: v.intersect([
        SigningKeyIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An integer used to represent the signing algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.1">RFC-8624 Section 3.1</a>. ',
          ),
        ),
      ]),
      DigestAlgorithmMnemonic: v.intersect([
        SigningKeyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A string used to represent the delegation signer digest algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.3">RFC-8624 Section 3.3</a>. ',
          ),
        ),
      ]),
      DigestAlgorithmType: v.intersect([
        SigningKeyIntegerSchema,
        v.pipe(
          v.any(),
          v.description(
            'An integer used to represent the delegation signer digest algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.3">RFC-8624 Section 3.3</a>.',
          ),
        ),
      ]),
      KeyTag: v.intersect([
        SigningKeyTagSchema,
        v.pipe(
          v.any(),
          v.description(
            'An integer used to identify the DNSSEC record for the domain name. The process used to calculate the value is described in <a href="https://tools.ietf.org/rfc/rfc4034.txt">RFC-4034 Appendix B</a>.',
          ),
        ),
      ]),
      DigestValue: v.intersect([
        SigningKeyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'A cryptographic digest of a DNSKEY resource record (RR). DNSKEY records are used to publish the public key that resolvers can use to verify DNSSEC signatures that are used to secure certain kinds of information provided by the DNS system.',
          ),
        ),
      ]),
      PublicKey: v.intersect([
        SigningKeyStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The public key, represented as a Base64 encoding, as required by <a href="https://tools.ietf.org/rfc/rfc4034.txt"> RFC-4034 Page 5</a>.',
          ),
        ),
      ]),
      DSRecord: v.intersect([
        SigningKeyStringSchema,
        v.pipe(v.any(), v.description('A string that represents a delegation signer (DS) record.')),
      ]),
      DNSKEYRecord: v.intersect([
        SigningKeyStringSchema,
        v.pipe(v.any(), v.description('A string that represents a DNSKEY record.')),
      ]),
      Status: v.intersect([
        SigningKeyStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A string that represents the current key-signing key (KSK) status.</p> <p>Status can have one of the following values:</p> <dl> <dt>ACTIVE</dt> <dd> <p>The KSK is being used for signing.</p> </dd> <dt>INACTIVE</dt> <dd> <p>The KSK is not being used for signing.</p> </dd> <dt>DELETING</dt> <dd> <p>The KSK is in the process of being deleted.</p> </dd> <dt>ACTION_NEEDED</dt> <dd> <p>There is a problem with the KSK that requires you to take action to resolve. For example, the customer managed key might have been deleted, or the permissions for the customer managed key might have been changed.</p> </dd> <dt>INTERNAL_FAILURE</dt> <dd> <p>There was an error during a request. Before you can continue to work with DNSSEC signing, including actions that involve this KSK, you must correct the problem. For example, you may need to activate or deactivate the KSK.</p> </dd> </dl>',
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        SigningKeyStatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status message provided for the following key-signing key (KSK) statuses: <code>ACTION_NEEDED</code> or <code>INTERNAL_FAILURE</code>. The status message includes information about what the problem might be and steps that you can take to correct the issue.',
          ),
        ),
      ]),
      CreatedDate: v.intersect([
        TimeStampSchema,
        v.pipe(v.any(), v.description('The date when the key-signing key (KSK) was created.')),
      ]),
      LastModifiedDate: v.intersect([
        TimeStampSchema,
        v.pipe(v.any(), v.description('The last time that the key-signing key (KSK) was changed.')),
      ]),
    }),
  ),
  v.description(
    'A key-signing key (KSK) is a complex type that represents a public/private key pair. The private key is used to generate a digital signature for the zone signing key (ZSK). The public key is stored in the DNS and is used to authenticate the ZSK. A KSK is always associated with a hosted zone; it cannot exist by itself.',
  ),
)

export type KeySigningKey = v.InferOutput<typeof KeySigningKeySchema>

export const CreateKeySigningKeyResponseSchema = v.object({
  ChangeInfo: ChangeInfoSchema,
  KeySigningKey: v.intersect([
    KeySigningKeySchema,
    v.pipe(v.any(), v.description('The key-signing key (KSK) that the request creates.')),
  ]),
})

export type CreateKeySigningKeyResponse = v.InferOutput<typeof CreateKeySigningKeyResponseSchema>

export const InvalidArgumentSchema = v.any()

export type InvalidArgument = v.InferOutput<typeof InvalidArgumentSchema>

export const InvalidKeySigningKeyNameSchema = v.any()

export type InvalidKeySigningKeyName = v.InferOutput<typeof InvalidKeySigningKeyNameSchema>

export const KeySigningKeyAlreadyExistsSchema = v.any()

export type KeySigningKeyAlreadyExists = v.InferOutput<typeof KeySigningKeyAlreadyExistsSchema>

export const TooManyKeySigningKeysSchema = v.any()

export type TooManyKeySigningKeys = v.InferOutput<typeof TooManyKeySigningKeysSchema>

export const QueryLoggingConfigIdSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(36),
)

export type QueryLoggingConfigId = v.InferOutput<typeof QueryLoggingConfigIdSchema>

export const CloudWatchLogsLogGroupArnSchema = v.string()

export type CloudWatchLogsLogGroupArn = v.InferOutput<typeof CloudWatchLogsLogGroupArnSchema>

export const QueryLoggingConfigSchema = v.pipe(
  v.object({
    Id: v.intersect([
      QueryLoggingConfigIdSchema,
      v.pipe(v.any(), v.description('The ID for a configuration for DNS query logging.')),
    ]),
    HostedZoneId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the hosted zone that CloudWatch Logs is logging queries for. '),
      ),
    ]),
    CloudWatchLogsLogGroupArn: v.intersect([
      CloudWatchLogsLogGroupArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the CloudWatch Logs log group that Amazon Route 53 is publishing logs to.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about a configuration for DNS query logging.',
  ),
)

export type QueryLoggingConfig = v.InferOutput<typeof QueryLoggingConfigSchema>

export const CreateQueryLoggingConfigResponseSchema = v.object({
  QueryLoggingConfig: v.intersect([
    QueryLoggingConfigSchema,
    v.pipe(
      v.any(),
      v.description(
        'A complex type that contains the ID for a query logging configuration, the ID of the hosted zone that you want to log queries for, and the ARN for the log group that you want Amazon Route 53 to send query logs to.',
      ),
    ),
  ]),
})

export type CreateQueryLoggingConfigResponse = v.InferOutput<
  typeof CreateQueryLoggingConfigResponseSchema
>

export const NoSuchCloudWatchLogsLogGroupSchema = v.any()

export type NoSuchCloudWatchLogsLogGroup = v.InferOutput<typeof NoSuchCloudWatchLogsLogGroupSchema>

export const QueryLoggingConfigAlreadyExistsSchema = v.any()

export type QueryLoggingConfigAlreadyExists = v.InferOutput<
  typeof QueryLoggingConfigAlreadyExistsSchema
>

export const InsufficientCloudWatchLogsResourcePolicySchema = v.any()

export type InsufficientCloudWatchLogsResourcePolicy = v.InferOutput<
  typeof InsufficientCloudWatchLogsResourcePolicySchema
>

export const CreateReusableDelegationSetResponseSchema = v.object({
  DelegationSet: v.intersect([
    DelegationSetSchema,
    v.pipe(v.any(), v.description('A complex type that contains name server information.')),
  ]),
})

export type CreateReusableDelegationSetResponse = v.InferOutput<
  typeof CreateReusableDelegationSetResponseSchema
>

export const DelegationSetAlreadyCreatedSchema = v.any()

export type DelegationSetAlreadyCreated = v.InferOutput<typeof DelegationSetAlreadyCreatedSchema>

export const HostedZoneNotFoundSchema = v.any()

export type HostedZoneNotFound = v.InferOutput<typeof HostedZoneNotFoundSchema>

export const DelegationSetAlreadyReusableSchema = v.any()

export type DelegationSetAlreadyReusable = v.InferOutput<typeof DelegationSetAlreadyReusableSchema>

export const TrafficPolicyIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36))

export type TrafficPolicyId = v.InferOutput<typeof TrafficPolicyIdSchema>

export const TrafficPolicyVersionSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(1000),
)

export type TrafficPolicyVersion = v.InferOutput<typeof TrafficPolicyVersionSchema>

export const TrafficPolicyNameSchema = v.pipe(v.string(), v.maxCodePoints(512))

export type TrafficPolicyName = v.InferOutput<typeof TrafficPolicyNameSchema>

export const TrafficPolicyDocumentSchema = v.pipe(v.string(), v.maxCodePoints(102400))

export type TrafficPolicyDocument = v.InferOutput<typeof TrafficPolicyDocumentSchema>

export const TrafficPolicyCommentSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type TrafficPolicyComment = v.InferOutput<typeof TrafficPolicyCommentSchema>

export const TrafficPolicySchema = v.pipe(
  v.object({
    Id: v.intersect([
      TrafficPolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID that Amazon Route 53 assigned to a traffic policy when you created it.',
        ),
      ),
    ]),
    Version: v.intersect([
      TrafficPolicyVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version number that Amazon Route 53 assigns to a traffic policy. For a new traffic policy, the value of <code>Version</code> is always 1.',
        ),
      ),
    ]),
    Name: v.intersect([
      TrafficPolicyNameSchema,
      v.pipe(
        v.any(),
        v.description('The name that you specified when you created the traffic policy.'),
      ),
    ]),
    Type: v.intersect([
      RRTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The DNS type of the resource record sets that Amazon Route 53 creates when you use a traffic policy to create a traffic policy instance.',
        ),
      ),
    ]),
    Document: v.intersect([
      TrafficPolicyDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The definition of a traffic policy in JSON format. You specify the JSON document to use for a new traffic policy in the <code>CreateTrafficPolicy</code> request. For more information about the JSON format, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/api-policies-traffic-policy-document-format.html">Traffic Policy Document Format</a>.',
        ),
      ),
    ]),
    Comment: v.optional(
      v.intersect([
        TrafficPolicyCommentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The comment that you specify in the <code>CreateTrafficPolicy</code> request, if any.',
          ),
        ),
      ]),
    ),
  }),
  v.description('A complex type that contains settings for a traffic policy.'),
)

export type TrafficPolicy = v.InferOutput<typeof TrafficPolicySchema>

export const CreateTrafficPolicyResponseSchema = v.pipe(
  v.object({
    TrafficPolicy: v.intersect([
      TrafficPolicySchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains settings for the new traffic policy.'),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response information for the <code>CreateTrafficPolicy</code> request.',
  ),
)

export type CreateTrafficPolicyResponse = v.InferOutput<typeof CreateTrafficPolicyResponseSchema>

export const TooManyTrafficPoliciesSchema = v.any()

export type TooManyTrafficPolicies = v.InferOutput<typeof TooManyTrafficPoliciesSchema>

export const TrafficPolicyAlreadyExistsSchema = v.any()

export type TrafficPolicyAlreadyExists = v.InferOutput<typeof TrafficPolicyAlreadyExistsSchema>

export const InvalidTrafficPolicyDocumentSchema = v.any()

export type InvalidTrafficPolicyDocument = v.InferOutput<typeof InvalidTrafficPolicyDocumentSchema>

export const TrafficPolicyInstanceStateSchema = v.string()

export type TrafficPolicyInstanceState = v.InferOutput<typeof TrafficPolicyInstanceStateSchema>

export const MessageSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type Message = v.InferOutput<typeof MessageSchema>

export const TrafficPolicyInstanceSchema = v.pipe(
  v.object({
    Id: v.intersect([
      TrafficPolicyInstanceIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID that Amazon Route 53 assigned to the new traffic policy instance.'),
      ),
    ]),
    HostedZoneId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the hosted zone that Amazon Route 53 created resource record sets in.',
        ),
      ),
    ]),
    Name: v.intersect([
      DNSNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The DNS name, such as www.example.com, for which Amazon Route 53 responds to queries by using the resource record sets that are associated with this traffic policy instance. ',
        ),
      ),
    ]),
    TTL: v.intersect([
      TTLSchema,
      v.pipe(
        v.any(),
        v.description(
          'The TTL that Amazon Route 53 assigned to all of the resource record sets that it created in the specified hosted zone.',
        ),
      ),
    ]),
    State: v.intersect([
      TrafficPolicyInstanceStateSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The value of <code>State</code> is one of the following values:</p> <dl> <dt>Applied</dt> <dd> <p>Amazon Route 53 has finished creating resource record sets, and changes have propagated to all Route 53 edge locations.</p> </dd> <dt>Creating</dt> <dd> <p>Route 53 is creating the resource record sets. Use <code>GetTrafficPolicyInstance</code> to confirm that the <code>CreateTrafficPolicyInstance</code> request completed successfully.</p> </dd> <dt>Failed</dt> <dd> <p>Route 53 wasn't able to create or update the resource record sets. When the value of <code>State</code> is <code>Failed</code>, see <code>Message</code> for an explanation of what caused the request to fail.</p> </dd> </dl>",
        ),
      ),
    ]),
    Message: v.intersect([
      MessageSchema,
      v.pipe(
        v.any(),
        v.description(
          'If <code>State</code> is <code>Failed</code>, an explanation of the reason for the failure. If <code>State</code> is another value, <code>Message</code> is empty.',
        ),
      ),
    ]),
    TrafficPolicyId: v.intersect([
      TrafficPolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the traffic policy that Amazon Route 53 used to create resource record sets in the specified hosted zone.',
        ),
      ),
    ]),
    TrafficPolicyVersion: v.intersect([
      TrafficPolicyVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the traffic policy that Amazon Route 53 used to create resource record sets in the specified hosted zone.',
        ),
      ),
    ]),
    TrafficPolicyType: v.intersect([
      RRTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The DNS type that Amazon Route 53 assigned to all of the resource record sets that it created for this traffic policy instance. ',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains settings for the new traffic policy instance.'),
)

export type TrafficPolicyInstance = v.InferOutput<typeof TrafficPolicyInstanceSchema>

export const CreateTrafficPolicyInstanceResponseSchema = v.pipe(
  v.object({
    TrafficPolicyInstance: v.intersect([
      TrafficPolicyInstanceSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains settings for the new traffic policy instance.'),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response information for the <code>CreateTrafficPolicyInstance</code> request.',
  ),
)

export type CreateTrafficPolicyInstanceResponse = v.InferOutput<
  typeof CreateTrafficPolicyInstanceResponseSchema
>

export const TooManyTrafficPolicyInstancesSchema = v.any()

export type TooManyTrafficPolicyInstances = v.InferOutput<
  typeof TooManyTrafficPolicyInstancesSchema
>

export const NoSuchTrafficPolicySchema = v.any()

export type NoSuchTrafficPolicy = v.InferOutput<typeof NoSuchTrafficPolicySchema>

export const TrafficPolicyInstanceAlreadyExistsSchema = v.any()

export type TrafficPolicyInstanceAlreadyExists = v.InferOutput<
  typeof TrafficPolicyInstanceAlreadyExistsSchema
>

export const CreateTrafficPolicyVersionResponseSchema = v.pipe(
  v.object({
    TrafficPolicy: v.intersect([
      TrafficPolicySchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains settings for the new version of the traffic policy.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response information for the <code>CreateTrafficPolicyVersion</code> request.',
  ),
)

export type CreateTrafficPolicyVersionResponse = v.InferOutput<
  typeof CreateTrafficPolicyVersionResponseSchema
>

export const TooManyTrafficPolicyVersionsForCurrentPolicySchema = v.any()

export type TooManyTrafficPolicyVersionsForCurrentPolicy = v.InferOutput<
  typeof TooManyTrafficPolicyVersionsForCurrentPolicySchema
>

export const CreateVPCAssociationAuthorizationResponseSchema = v.pipe(
  v.object({
    HostedZoneId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the hosted zone that you authorized associating a VPC with.'),
      ),
    ]),
    VPC: v.intersect([
      VPCSchema,
      v.pipe(v.any(), v.description('The VPC that you authorized associating with a hosted zone.')),
    ]),
  }),
  v.description(
    'A complex type that contains the response information from a <code>CreateVPCAssociationAuthorization</code> request.',
  ),
)

export type CreateVPCAssociationAuthorizationResponse = v.InferOutput<
  typeof CreateVPCAssociationAuthorizationResponseSchema
>

export const TooManyVPCAssociationAuthorizationsSchema = v.any()

export type TooManyVPCAssociationAuthorizations = v.InferOutput<
  typeof TooManyVPCAssociationAuthorizationsSchema
>

export const DeactivateKeySigningKeyResponseSchema = v.object({ ChangeInfo: ChangeInfoSchema })

export type DeactivateKeySigningKeyResponse = v.InferOutput<
  typeof DeactivateKeySigningKeyResponseSchema
>

export const KeySigningKeyInUseSchema = v.any()

export type KeySigningKeyInUse = v.InferOutput<typeof KeySigningKeyInUseSchema>

export const KeySigningKeyInParentDSRecordSchema = v.any()

export type KeySigningKeyInParentDSRecord = v.InferOutput<
  typeof KeySigningKeyInParentDSRecordSchema
>

export const DeleteCidrCollectionResponseSchema = v.partial(v.object({}))

export type DeleteCidrCollectionResponse = v.InferOutput<typeof DeleteCidrCollectionResponseSchema>

export const CidrCollectionInUseExceptionSchema = v.any()

export type CidrCollectionInUseException = v.InferOutput<typeof CidrCollectionInUseExceptionSchema>

export const DeleteHealthCheckResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element.'),
)

export type DeleteHealthCheckResponse = v.InferOutput<typeof DeleteHealthCheckResponseSchema>

export const HealthCheckInUseSchema = v.any()

export type HealthCheckInUse = v.InferOutput<typeof HealthCheckInUseSchema>

export const DeleteHostedZoneResponseSchema = v.pipe(
  v.object({
    ChangeInfo: v.intersect([
      ChangeInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains the ID, the status, and the date and time of a request to delete a hosted zone.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response to a <code>DeleteHostedZone</code> request.',
  ),
)

export type DeleteHostedZoneResponse = v.InferOutput<typeof DeleteHostedZoneResponseSchema>

export const HostedZoneNotEmptySchema = v.any()

export type HostedZoneNotEmpty = v.InferOutput<typeof HostedZoneNotEmptySchema>

export const DeleteKeySigningKeyResponseSchema = v.object({ ChangeInfo: ChangeInfoSchema })

export type DeleteKeySigningKeyResponse = v.InferOutput<typeof DeleteKeySigningKeyResponseSchema>

export const DeleteQueryLoggingConfigResponseSchema = v.partial(v.object({}))

export type DeleteQueryLoggingConfigResponse = v.InferOutput<
  typeof DeleteQueryLoggingConfigResponseSchema
>

export const NoSuchQueryLoggingConfigSchema = v.any()

export type NoSuchQueryLoggingConfig = v.InferOutput<typeof NoSuchQueryLoggingConfigSchema>

export const DeleteReusableDelegationSetResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element.'),
)

export type DeleteReusableDelegationSetResponse = v.InferOutput<
  typeof DeleteReusableDelegationSetResponseSchema
>

export const DelegationSetInUseSchema = v.any()

export type DelegationSetInUse = v.InferOutput<typeof DelegationSetInUseSchema>

export const DeleteTrafficPolicyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element.'),
)

export type DeleteTrafficPolicyResponse = v.InferOutput<typeof DeleteTrafficPolicyResponseSchema>

export const TrafficPolicyInUseSchema = v.any()

export type TrafficPolicyInUse = v.InferOutput<typeof TrafficPolicyInUseSchema>

export const DeleteTrafficPolicyInstanceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('An empty element.'),
)

export type DeleteTrafficPolicyInstanceResponse = v.InferOutput<
  typeof DeleteTrafficPolicyInstanceResponseSchema
>

export const NoSuchTrafficPolicyInstanceSchema = v.any()

export type NoSuchTrafficPolicyInstance = v.InferOutput<typeof NoSuchTrafficPolicyInstanceSchema>

export const DeleteVPCAssociationAuthorizationResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Empty response for the request.'),
)

export type DeleteVPCAssociationAuthorizationResponse = v.InferOutput<
  typeof DeleteVPCAssociationAuthorizationResponseSchema
>

export const VPCAssociationAuthorizationNotFoundSchema = v.any()

export type VPCAssociationAuthorizationNotFound = v.InferOutput<
  typeof VPCAssociationAuthorizationNotFoundSchema
>

export const DisableHostedZoneDNSSECResponseSchema = v.object({ ChangeInfo: ChangeInfoSchema })

export type DisableHostedZoneDNSSECResponse = v.InferOutput<
  typeof DisableHostedZoneDNSSECResponseSchema
>

export const DNSSECNotFoundSchema = v.any()

export type DNSSECNotFound = v.InferOutput<typeof DNSSECNotFoundSchema>

export const DisassociateVPCFromHostedZoneResponseSchema = v.pipe(
  v.object({
    ChangeInfo: v.intersect([
      ChangeInfoSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that describes the changes made to the specified private hosted zone.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response information for the disassociate request.',
  ),
)

export type DisassociateVPCFromHostedZoneResponse = v.InferOutput<
  typeof DisassociateVPCFromHostedZoneResponseSchema
>

export const VPCAssociationNotFoundSchema = v.any()

export type VPCAssociationNotFound = v.InferOutput<typeof VPCAssociationNotFoundSchema>

export const LastVPCAssociationSchema = v.any()

export type LastVPCAssociation = v.InferOutput<typeof LastVPCAssociationSchema>

export const EnableHostedZoneDNSSECResponseSchema = v.object({ ChangeInfo: ChangeInfoSchema })

export type EnableHostedZoneDNSSECResponse = v.InferOutput<
  typeof EnableHostedZoneDNSSECResponseSchema
>

export const KeySigningKeyWithActiveStatusNotFoundSchema = v.any()

export type KeySigningKeyWithActiveStatusNotFound = v.InferOutput<
  typeof KeySigningKeyWithActiveStatusNotFoundSchema
>

export const HostedZonePartiallyDelegatedSchema = v.any()

export type HostedZonePartiallyDelegated = v.InferOutput<typeof HostedZonePartiallyDelegatedSchema>

export const AccountLimitTypeSchema = v.picklist([
  'MAX_HEALTH_CHECKS_BY_OWNER',
  'MAX_HOSTED_ZONES_BY_OWNER',
  'MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER',
  'MAX_REUSABLE_DELEGATION_SETS_BY_OWNER',
  'MAX_TRAFFIC_POLICIES_BY_OWNER',
])

export type AccountLimitType = v.InferOutput<typeof AccountLimitTypeSchema>

export const LimitValueSchema = v.pipe(v.number(), v.integer(), v.minValue(1))

export type LimitValue = v.InferOutput<typeof LimitValueSchema>

export const AccountLimitSchema = v.pipe(
  v.object({
    Type: v.intersect([
      AccountLimitTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The limit that you requested. Valid values include the following:</p> <ul> <li> <p> <b>MAX_HEALTH_CHECKS_BY_OWNER</b>: The maximum number of health checks that you can create using the current account.</p> </li> <li> <p> <b>MAX_HOSTED_ZONES_BY_OWNER</b>: The maximum number of hosted zones that you can create using the current account.</p> </li> <li> <p> <b>MAX_REUSABLE_DELEGATION_SETS_BY_OWNER</b>: The maximum number of reusable delegation sets that you can create using the current account.</p> </li> <li> <p> <b>MAX_TRAFFIC_POLICIES_BY_OWNER</b>: The maximum number of traffic policies that you can create using the current account.</p> </li> <li> <p> <b>MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER</b>: The maximum number of traffic policy instances that you can create using the current account. (Traffic policy instances are referred to as traffic flow policy records in the Amazon Route 53 console.)</p> </li> </ul>',
        ),
      ),
    ]),
    Value: v.intersect([
      LimitValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current value for the limit that is specified by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AccountLimit.html#Route53-Type-AccountLimit-Type">Type</a>.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
  ),
)

export type AccountLimit = v.InferOutput<typeof AccountLimitSchema>

export const UsageCountSchema = v.pipe(v.number(), v.integer(), v.minValue(0))

export type UsageCount = v.InferOutput<typeof UsageCountSchema>

export const GetAccountLimitResponseSchema = v.pipe(
  v.object({
    Limit: v.intersect([
      AccountLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current setting for the specified limit. For example, if you specified <code>MAX_HEALTH_CHECKS_BY_OWNER</code> for the value of <code>Type</code> in the request, the value of <code>Limit</code> is the maximum number of health checks that you can create using the current account.',
        ),
      ),
    ]),
    Count: v.intersect([
      UsageCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current number of entities that you have created of the specified type. For example, if you specified <code>MAX_HEALTH_CHECKS_BY_OWNER</code> for the value of <code>Type</code> in the request, the value of <code>Count</code> is the current number of health checks that you have created using the current account.',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains the requested limit. '),
)

export type GetAccountLimitResponse = v.InferOutput<typeof GetAccountLimitResponseSchema>

export const GetChangeResponseSchema = v.pipe(
  v.object({
    ChangeInfo: v.intersect([
      ChangeInfoSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains information about the specified change batch.'),
      ),
    ]),
  }),
  v.description('A complex type that contains the <code>ChangeInfo</code> element.'),
)

export type GetChangeResponse = v.InferOutput<typeof GetChangeResponseSchema>

export const NoSuchChangeSchema = v.any()

export type NoSuchChange = v.InferOutput<typeof NoSuchChangeSchema>

export const IPAddressCidrSchema = v.string()

export type IPAddressCidr = v.InferOutput<typeof IPAddressCidrSchema>

export const CheckerIpRangesSchema = v.array(IPAddressCidrSchema)

export type CheckerIpRanges = v.InferOutput<typeof CheckerIpRangesSchema>

export const GetCheckerIpRangesResponseSchema = v.pipe(
  v.object({
    CheckerIpRanges: v.intersect([
      CheckerIpRangesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains sorted list of IP ranges in CIDR format for Amazon Route 53 health checkers.',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains the <code>CheckerIpRanges</code> element.'),
)

export type GetCheckerIpRangesResponse = v.InferOutput<typeof GetCheckerIpRangesResponseSchema>

export const ServeSignatureSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1024))

export type ServeSignature = v.InferOutput<typeof ServeSignatureSchema>

export const DNSSECStatusSchema = v.pipe(
  v.partial(
    v.object({
      ServeSignature: v.intersect([
        ServeSignatureSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A string that represents the current hosted zone signing status.</p> <p>Status can have one of the following values:</p> <dl> <dt>SIGNING</dt> <dd> <p>DNSSEC signing is enabled for the hosted zone.</p> </dd> <dt>NOT_SIGNING</dt> <dd> <p>DNSSEC signing is not enabled for the hosted zone.</p> </dd> <dt>DELETING</dt> <dd> <p>DNSSEC signing is in the process of being removed for the hosted zone.</p> </dd> <dt>ACTION_NEEDED</dt> <dd> <p>There is a problem with signing in the hosted zone that requires you to take action to resolve. For example, the customer managed key might have been deleted, or the permissions for the customer managed key might have been changed.</p> </dd> <dt>INTERNAL_FAILURE</dt> <dd> <p>There was an error during a request. Before you can continue to work with DNSSEC signing, including with key-signing keys (KSKs), you must correct the problem by enabling or disabling DNSSEC signing for the hosted zone.</p> </dd> </dl>',
          ),
        ),
      ]),
      StatusMessage: v.intersect([
        SigningKeyStatusMessageSchema,
        v.pipe(
          v.any(),
          v.description(
            'The status message provided for the following DNSSEC signing status: <code>INTERNAL_FAILURE</code>. The status message includes information about what the problem might be and steps that you can take to correct the issue.',
          ),
        ),
      ]),
    }),
  ),
  v.description('A string repesenting the status of DNSSEC signing.'),
)

export type DNSSECStatus = v.InferOutput<typeof DNSSECStatusSchema>

export const KeySigningKeysSchema = v.array(KeySigningKeySchema)

export type KeySigningKeys = v.InferOutput<typeof KeySigningKeysSchema>

export const GetDNSSECResponseSchema = v.object({
  Status: v.intersect([
    DNSSECStatusSchema,
    v.pipe(v.any(), v.description('A string repesenting the status of DNSSEC.')),
  ]),
  KeySigningKeys: v.intersect([
    KeySigningKeysSchema,
    v.pipe(v.any(), v.description('The key-signing keys (KSKs) in your account.')),
  ]),
})

export type GetDNSSECResponse = v.InferOutput<typeof GetDNSSECResponseSchema>

export const GeoLocationContinentNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(32),
)

export type GeoLocationContinentName = v.InferOutput<typeof GeoLocationContinentNameSchema>

export const GeoLocationCountryNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type GeoLocationCountryName = v.InferOutput<typeof GeoLocationCountryNameSchema>

export const GeoLocationSubdivisionNameSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type GeoLocationSubdivisionName = v.InferOutput<typeof GeoLocationSubdivisionNameSchema>

export const GeoLocationDetailsSchema = v.pipe(
  v.partial(
    v.object({
      ContinentCode: v.intersect([
        GeoLocationContinentCodeSchema,
        v.pipe(v.any(), v.description('The two-letter code for the continent.')),
      ]),
      ContinentName: v.intersect([
        GeoLocationContinentNameSchema,
        v.pipe(v.any(), v.description('The full name of the continent.')),
      ]),
      CountryCode: v.intersect([
        GeoLocationCountryCodeSchema,
        v.pipe(v.any(), v.description('The two-letter code for the country.')),
      ]),
      CountryName: v.intersect([
        GeoLocationCountryNameSchema,
        v.pipe(v.any(), v.description('The name of the country.')),
      ]),
      SubdivisionCode: v.intersect([
        GeoLocationSubdivisionCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The code for the subdivision, such as a particular state within the United States. For a list of US state abbreviations, see <a href="https://pe.usps.com/text/pub28/28apb.htm">Appendix B: Two–Letter State and Possession Abbreviations</a> on the United States Postal Service website. For a list of all supported subdivision codes, use the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListGeoLocations.html">ListGeoLocations</a> API.',
          ),
        ),
      ]),
      SubdivisionName: v.intersect([
        GeoLocationSubdivisionNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The full name of the subdivision. Route 53 currently supports only states in the United States.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A complex type that contains the codes and full continent, country, and subdivision names for the specified <code>geolocation</code> code.',
  ),
)

export type GeoLocationDetails = v.InferOutput<typeof GeoLocationDetailsSchema>

export const GetGeoLocationResponseSchema = v.pipe(
  v.object({
    GeoLocationDetails: v.intersect([
      GeoLocationDetailsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains the codes and full continent, country, and subdivision names for the specified geolocation code.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response information for the specified geolocation code.',
  ),
)

export type GetGeoLocationResponse = v.InferOutput<typeof GetGeoLocationResponseSchema>

export const NoSuchGeoLocationSchema = v.any()

export type NoSuchGeoLocation = v.InferOutput<typeof NoSuchGeoLocationSchema>

export const GetHealthCheckResponseSchema = v.pipe(
  v.object({
    HealthCheck: v.intersect([
      HealthCheckSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains information about one health check that is associated with the current Amazon Web Services account.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response to a <code>GetHealthCheck</code> request.',
  ),
)

export type GetHealthCheckResponse = v.InferOutput<typeof GetHealthCheckResponseSchema>

export const IncompatibleVersionSchema = v.any()

export type IncompatibleVersion = v.InferOutput<typeof IncompatibleVersionSchema>

export const HealthCheckCountSchema = v.pipe(v.number(), v.integer())

export type HealthCheckCount = v.InferOutput<typeof HealthCheckCountSchema>

export const GetHealthCheckCountResponseSchema = v.pipe(
  v.object({
    HealthCheckCount: v.intersect([
      HealthCheckCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of health checks associated with the current Amazon Web Services account.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response to a <code>GetHealthCheckCount</code> request.',
  ),
)

export type GetHealthCheckCountResponse = v.InferOutput<typeof GetHealthCheckCountResponseSchema>

export const StatusSchema = v.string()

export type Status = v.InferOutput<typeof StatusSchema>

export const StatusReportSchema = v.pipe(
  v.partial(
    v.object({
      Status: v.intersect([
        StatusSchema,
        v.pipe(
          v.any(),
          v.description(
            'A description of the status of the health check endpoint as reported by one of the Amazon Route 53 health checkers.',
          ),
        ),
      ]),
      CheckedTime: v.intersect([
        TimeStampSchema,
        v.pipe(
          v.any(),
          v.description(
            'The date and time that the health checker performed the health check in <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a> and Coordinated Universal Time (UTC). For example, the value <code>2017-03-27T17:48:16.751Z</code> represents March 27, 2017 at 17:48:16.751 UTC.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A complex type that contains the status that one Amazon Route 53 health checker reports and the time of the health check.',
  ),
)

export type StatusReport = v.InferOutput<typeof StatusReportSchema>

export const HealthCheckObservationSchema = v.pipe(
  v.partial(
    v.object({
      Region: v.intersect([
        HealthCheckRegionSchema,
        v.pipe(
          v.any(),
          v.description(
            'The region of the Amazon Route 53 health checker that provided the status in <code>StatusReport</code>.',
          ),
        ),
      ]),
      IPAddress: v.intersect([
        IPAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address of the Amazon Route 53 health checker that provided the failure reason in <code>StatusReport</code>.',
          ),
        ),
      ]),
      StatusReport: v.intersect([
        StatusReportSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains the last failure reason as reported by one Amazon Route 53 health checker and the time of the failed health check.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A complex type that contains the last failure reason as reported by one Amazon Route 53 health checker.',
  ),
)

export type HealthCheckObservation = v.InferOutput<typeof HealthCheckObservationSchema>

export const HealthCheckObservationsSchema = v.array(
  v.intersect([HealthCheckObservationSchema, v.any()]),
)

export type HealthCheckObservations = v.InferOutput<typeof HealthCheckObservationsSchema>

export const GetHealthCheckLastFailureReasonResponseSchema = v.pipe(
  v.object({
    HealthCheckObservations: v.intersect([
      HealthCheckObservationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that contains one <code>Observation</code> element for each Amazon Route 53 health checker that is reporting a last failure reason. ',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response to a <code>GetHealthCheckLastFailureReason</code> request.',
  ),
)

export type GetHealthCheckLastFailureReasonResponse = v.InferOutput<
  typeof GetHealthCheckLastFailureReasonResponseSchema
>

export const GetHealthCheckStatusResponseSchema = v.pipe(
  v.object({
    HealthCheckObservations: v.intersect([
      HealthCheckObservationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that contains one <code>HealthCheckObservation</code> element for each Amazon Route 53 health checker that is reporting a status about the health check endpoint.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response to a <code>GetHealthCheck</code> request.',
  ),
)

export type GetHealthCheckStatusResponse = v.InferOutput<typeof GetHealthCheckStatusResponseSchema>

export const VPCsSchema = v.pipe(
  v.pipe(v.array(v.intersect([VPCSchema, v.any()])), v.minLength(1)),
  v.description('(Private hosted zones only) A list of <code>VPC</code> elements.'),
)

export type VPCs = v.InferOutput<typeof VPCsSchema>

export const GetHostedZoneResponseSchema = v.pipe(
  v.object({
    HostedZone: v.intersect([
      HostedZoneSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains general information about the specified hosted zone.',
        ),
      ),
    ]),
    DelegationSet: v.optional(
      v.intersect([
        DelegationSetSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that lists the Amazon Route 53 name servers for the specified hosted zone.',
          ),
        ),
      ]),
    ),
    VPCs: v.optional(
      v.intersect([
        VPCsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains information about the VPCs that are associated with the specified hosted zone.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A complex type that contain the response to a <code>GetHostedZone</code> request.',
  ),
  v.metadata({
    examples: [
      {
        DelegationSet: {
          NameServers: [
            'ns-2048.awsdns-64.com',
            'ns-2049.awsdns-65.net',
            'ns-2050.awsdns-66.org',
            'ns-2051.awsdns-67.co.uk',
          ],
        },
        HostedZone: {
          CallerReference: 'C741617D-04E4-F8DE-B9D7-0D150FC61C2E',
          Config: { PrivateZone: false },
          Id: '/hostedzone/Z3M3LMPEXAMPLE',
          Name: 'myawsbucket.com.',
          ResourceRecordSetCount: 8,
        },
      },
    ],
  }),
)

export type GetHostedZoneResponse = v.InferOutput<typeof GetHostedZoneResponseSchema>

export const HostedZoneCountSchema = v.pipe(v.number(), v.integer())

export type HostedZoneCount = v.InferOutput<typeof HostedZoneCountSchema>

export const GetHostedZoneCountResponseSchema = v.pipe(
  v.object({
    HostedZoneCount: v.intersect([
      HostedZoneCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The total number of public and private hosted zones that are associated with the current Amazon Web Services account.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response to a <code>GetHostedZoneCount</code> request.',
  ),
)

export type GetHostedZoneCountResponse = v.InferOutput<typeof GetHostedZoneCountResponseSchema>

export const HostedZoneLimitTypeSchema = v.picklist([
  'MAX_RRSETS_BY_ZONE',
  'MAX_VPCS_ASSOCIATED_BY_ZONE',
])

export type HostedZoneLimitType = v.InferOutput<typeof HostedZoneLimitTypeSchema>

export const HostedZoneLimitSchema = v.pipe(
  v.object({
    Type: v.intersect([
      HostedZoneLimitTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The limit that you requested. Valid values include the following:</p> <ul> <li> <p> <b>MAX_RRSETS_BY_ZONE</b>: The maximum number of records that you can create in the specified hosted zone.</p> </li> <li> <p> <b>MAX_VPCS_ASSOCIATED_BY_ZONE</b>: The maximum number of Amazon VPCs that you can associate with the specified private hosted zone.</p> </li> </ul>',
        ),
      ),
    ]),
    Value: v.intersect([
      LimitValueSchema,
      v.pipe(
        v.any(),
        v.description('The current value for the limit that is specified by <code>Type</code>.'),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
  ),
)

export type HostedZoneLimit = v.InferOutput<typeof HostedZoneLimitSchema>

export const GetHostedZoneLimitResponseSchema = v.pipe(
  v.object({
    Limit: v.intersect([
      HostedZoneLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current setting for the specified limit. For example, if you specified <code>MAX_RRSETS_BY_ZONE</code> for the value of <code>Type</code> in the request, the value of <code>Limit</code> is the maximum number of records that you can create in the specified hosted zone.',
        ),
      ),
    ]),
    Count: v.intersect([
      UsageCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current number of entities that you have created of the specified type. For example, if you specified <code>MAX_RRSETS_BY_ZONE</code> for the value of <code>Type</code> in the request, the value of <code>Count</code> is the current number of records that you have created in the specified hosted zone.',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains the requested limit. '),
)

export type GetHostedZoneLimitResponse = v.InferOutput<typeof GetHostedZoneLimitResponseSchema>

export const HostedZoneNotPrivateSchema = v.any()

export type HostedZoneNotPrivate = v.InferOutput<typeof HostedZoneNotPrivateSchema>

export const GetQueryLoggingConfigResponseSchema = v.object({
  QueryLoggingConfig: v.intersect([
    QueryLoggingConfigSchema,
    v.pipe(
      v.any(),
      v.description(
        'A complex type that contains information about the query logging configuration that you specified in a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetQueryLoggingConfig.html">GetQueryLoggingConfig</a> request.',
      ),
    ),
  ]),
})

export type GetQueryLoggingConfigResponse = v.InferOutput<
  typeof GetQueryLoggingConfigResponseSchema
>

export const GetReusableDelegationSetResponseSchema = v.pipe(
  v.object({
    DelegationSet: v.intersect([
      DelegationSetSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains information about the reusable delegation set.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response to the <code>GetReusableDelegationSet</code> request.',
  ),
)

export type GetReusableDelegationSetResponse = v.InferOutput<
  typeof GetReusableDelegationSetResponseSchema
>

export const ReusableDelegationSetLimitTypeSchema = v.literal(
  'MAX_ZONES_BY_REUSABLE_DELEGATION_SET',
)

export type ReusableDelegationSetLimitType = v.InferOutput<
  typeof ReusableDelegationSetLimitTypeSchema
>

export const ReusableDelegationSetLimitSchema = v.pipe(
  v.object({
    Type: v.intersect([
      ReusableDelegationSetLimitTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The limit that you requested: <code>MAX_ZONES_BY_REUSABLE_DELEGATION_SET</code>, the maximum number of hosted zones that you can associate with the specified reusable delegation set.',
        ),
      ),
    ]),
    Value: v.intersect([
      LimitValueSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current value for the <code>MAX_ZONES_BY_REUSABLE_DELEGATION_SET</code> limit.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
  ),
)

export type ReusableDelegationSetLimit = v.InferOutput<typeof ReusableDelegationSetLimitSchema>

export const GetReusableDelegationSetLimitResponseSchema = v.pipe(
  v.object({
    Limit: v.intersect([
      ReusableDelegationSetLimitSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current setting for the limit on hosted zones that you can associate with the specified reusable delegation set.',
        ),
      ),
    ]),
    Count: v.intersect([
      UsageCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The current number of hosted zones that you can associate with the specified reusable delegation set.',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains the requested limit. '),
)

export type GetReusableDelegationSetLimitResponse = v.InferOutput<
  typeof GetReusableDelegationSetLimitResponseSchema
>

export const GetTrafficPolicyResponseSchema = v.pipe(
  v.object({
    TrafficPolicy: v.intersect([
      TrafficPolicySchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains settings for the specified traffic policy.'),
      ),
    ]),
  }),
  v.description('A complex type that contains the response information for the request.'),
)

export type GetTrafficPolicyResponse = v.InferOutput<typeof GetTrafficPolicyResponseSchema>

export const GetTrafficPolicyInstanceResponseSchema = v.pipe(
  v.object({
    TrafficPolicyInstance: v.intersect([
      TrafficPolicyInstanceSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains settings for the traffic policy instance.'),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
  ),
)

export type GetTrafficPolicyInstanceResponse = v.InferOutput<
  typeof GetTrafficPolicyInstanceResponseSchema
>

export const TrafficPolicyInstanceCountSchema = v.pipe(v.number(), v.integer())

export type TrafficPolicyInstanceCount = v.InferOutput<typeof TrafficPolicyInstanceCountSchema>

export const GetTrafficPolicyInstanceCountResponseSchema = v.pipe(
  v.object({
    TrafficPolicyInstanceCount: v.intersect([
      TrafficPolicyInstanceCountSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of traffic policy instances that are associated with the current Amazon Web Services account.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
  ),
)

export type GetTrafficPolicyInstanceCountResponse = v.InferOutput<
  typeof GetTrafficPolicyInstanceCountResponseSchema
>

export const PaginationTokenSchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type PaginationToken = v.InferOutput<typeof PaginationTokenSchema>

export const CidrBlockSummarySchema = v.pipe(
  v.partial(
    v.object({
      CidrBlock: v.intersect([
        CidrSchema,
        v.pipe(v.any(), v.description('Value for the CIDR block.')),
      ]),
      LocationName: v.intersect([
        CidrLocationNameDefaultNotAllowedSchema,
        v.pipe(v.any(), v.description('The location name of the CIDR block.')),
      ]),
    }),
  ),
  v.description('A complex type that lists the CIDR blocks.'),
)

export type CidrBlockSummary = v.InferOutput<typeof CidrBlockSummarySchema>

export const CidrBlockSummariesSchema = v.array(CidrBlockSummarySchema)

export type CidrBlockSummaries = v.InferOutput<typeof CidrBlockSummariesSchema>

export const ListCidrBlocksResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An opaque pagination token to indicate where the service is to begin enumerating results. </p> <p>If no value is provided, the listing of results starts from the beginning.</p>',
        ),
      ),
    ]),
    CidrBlocks: v.intersect([
      CidrBlockSummariesSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains information about the CIDR blocks.'),
      ),
    ]),
  }),
)

export type ListCidrBlocksResponse = v.InferOutput<typeof ListCidrBlocksResponseSchema>

export const NoSuchCidrLocationExceptionSchema = v.any()

export type NoSuchCidrLocationException = v.InferOutput<typeof NoSuchCidrLocationExceptionSchema>

export const CollectionSummarySchema = v.pipe(
  v.partial(
    v.object({
      Arn: v.intersect([
        ARNSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ARN of the collection summary. Can be used to reference the collection in IAM policy or cross-account.',
          ),
        ),
      ]),
      Id: v.intersect([
        UUIDSchema,
        v.pipe(v.any(), v.description('Unique ID for the CIDR collection.')),
      ]),
      Name: v.intersect([
        CollectionNameSchema,
        v.pipe(v.any(), v.description('The name of a CIDR collection.')),
      ]),
      Version: v.intersect([
        CollectionVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A sequential counter that Route 53 sets to 1 when you create a CIDR collection and increments by 1 each time you update settings for the CIDR collection.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A complex type that is an entry in an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CidrCollection.html">CidrCollection</a> array.',
  ),
)

export type CollectionSummary = v.InferOutput<typeof CollectionSummarySchema>

export const CollectionSummariesSchema = v.array(CollectionSummarySchema)

export type CollectionSummaries = v.InferOutput<typeof CollectionSummariesSchema>

export const ListCidrCollectionsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An opaque pagination token to indicate where the service is to begin enumerating results.</p> <p>If no value is provided, the listing of results starts from the beginning.</p>',
        ),
      ),
    ]),
    CidrCollections: v.intersect([
      CollectionSummariesSchema,
      v.pipe(v.any(), v.description('A complex type with information about the CIDR collection.')),
    ]),
  }),
)

export type ListCidrCollectionsResponse = v.InferOutput<typeof ListCidrCollectionsResponseSchema>

export const LocationSummarySchema = v.pipe(
  v.partial(
    v.object({
      LocationName: v.intersect([
        CidrLocationNameDefaultAllowedSchema,
        v.pipe(v.any(), v.description('A string that specifies a location name.')),
      ]),
    }),
  ),
  v.description('A complex type that contains information about the CIDR location.'),
)

export type LocationSummary = v.InferOutput<typeof LocationSummarySchema>

export const LocationSummariesSchema = v.array(LocationSummarySchema)

export type LocationSummaries = v.InferOutput<typeof LocationSummariesSchema>

export const ListCidrLocationsResponseSchema = v.partial(
  v.object({
    NextToken: v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>An opaque pagination token to indicate where the service is to begin enumerating results.</p> <p>If no value is provided, the listing of results starts from the beginning.</p>',
        ),
      ),
    ]),
    CidrLocations: v.intersect([
      LocationSummariesSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains information about the list of CIDR locations.'),
      ),
    ]),
  }),
)

export type ListCidrLocationsResponse = v.InferOutput<typeof ListCidrLocationsResponseSchema>

export const GeoLocationDetailsListSchema = v.array(
  v.intersect([GeoLocationDetailsSchema, v.any()]),
)

export type GeoLocationDetailsList = v.InferOutput<typeof GeoLocationDetailsListSchema>

export const PageTruncatedSchema = v.boolean()

export type PageTruncated = v.InferOutput<typeof PageTruncatedSchema>

export const PageMaxItemsSchema = v.string()

export type PageMaxItems = v.InferOutput<typeof PageMaxItemsSchema>

export const ListGeoLocationsResponseSchema = v.pipe(
  v.object({
    GeoLocationDetailsList: v.intersect([
      GeoLocationDetailsListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains one <code>GeoLocationDetails</code> element for each location that Amazon Route 53 supports for geolocation.',
        ),
      ),
    ]),
    IsTruncated: v.intersect([
      PageTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'A value that indicates whether more locations remain to be listed after the last location in this response. If so, the value of <code>IsTruncated</code> is <code>true</code>. To get more values, submit another request and include the values of <code>NextContinentCode</code>, <code>NextCountryCode</code>, and <code>NextSubdivisionCode</code> in the <code>startcontinentcode</code>, <code>startcountrycode</code>, and <code>startsubdivisioncode</code>, as applicable.',
        ),
      ),
    ]),
    NextContinentCode: v.optional(
      v.intersect([
        GeoLocationContinentCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is <code>true</code>, you can make a follow-up request to display more locations. Enter the value of <code>NextContinentCode</code> in the <code>startcontinentcode</code> parameter in another <code>ListGeoLocations</code> request.',
          ),
        ),
      ]),
    ),
    NextCountryCode: v.optional(
      v.intersect([
        GeoLocationCountryCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is <code>true</code>, you can make a follow-up request to display more locations. Enter the value of <code>NextCountryCode</code> in the <code>startcountrycode</code> parameter in another <code>ListGeoLocations</code> request.',
          ),
        ),
      ]),
    ),
    NextSubdivisionCode: v.optional(
      v.intersect([
        GeoLocationSubdivisionCodeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is <code>true</code>, you can make a follow-up request to display more locations. Enter the value of <code>NextSubdivisionCode</code> in the <code>startsubdivisioncode</code> parameter in another <code>ListGeoLocations</code> request.',
          ),
        ),
      ]),
    ),
    MaxItems: v.intersect([
      PageMaxItemsSchema,
      v.pipe(
        v.any(),
        v.description('The value that you specified for <code>MaxItems</code> in the request.'),
      ),
    ]),
  }),
  v.description('A complex type containing the response information for the request.'),
)

export type ListGeoLocationsResponse = v.InferOutput<typeof ListGeoLocationsResponseSchema>

export const HealthChecksSchema = v.array(v.intersect([HealthCheckSchema, v.any()]))

export type HealthChecks = v.InferOutput<typeof HealthChecksSchema>

export const PageMarkerSchema = v.pipe(v.string(), v.maxCodePoints(64))

export type PageMarker = v.InferOutput<typeof PageMarkerSchema>

export const ListHealthChecksResponseSchema = v.pipe(
  v.object({
    HealthChecks: v.intersect([
      HealthChecksSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains one <code>HealthCheck</code> element for each health check that is associated with the current Amazon Web Services account.',
        ),
      ),
    ]),
    Marker: v.intersect([
      PageMarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'For the second and subsequent calls to <code>ListHealthChecks</code>, <code>Marker</code> is the value that you specified for the <code>marker</code> parameter in the previous request.',
        ),
      ),
    ]),
    IsTruncated: v.intersect([
      PageTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more health checks to be listed. If the response was truncated, you can get the next group of health checks by submitting another <code>ListHealthChecks</code> request and specifying the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
        ),
      ),
    ]),
    NextMarker: v.optional(
      v.intersect([
        PageMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextMarker</code> identifies the first health check that Amazon Route 53 returns if you submit another <code>ListHealthChecks</code> request and specify the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
          ),
        ),
      ]),
    ),
    MaxItems: v.intersect([
      PageMaxItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListHealthChecks</code> that produced the current response.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response to a <code>ListHealthChecks</code> request.',
  ),
)

export type ListHealthChecksResponse = v.InferOutput<typeof ListHealthChecksResponseSchema>

export const HostedZonesSchema = v.array(v.intersect([HostedZoneSchema, v.any()]))

export type HostedZones = v.InferOutput<typeof HostedZonesSchema>

export const ListHostedZonesResponseSchema = v.object({
  HostedZones: v.intersect([
    HostedZonesSchema,
    v.pipe(
      v.any(),
      v.description('A complex type that contains general information about the hosted zone.'),
    ),
  ]),
  Marker: v.intersect([
    PageMarkerSchema,
    v.pipe(
      v.any(),
      v.description(
        'For the second and subsequent calls to <code>ListHostedZones</code>, <code>Marker</code> is the value that you specified for the <code>marker</code> parameter in the request that produced the current response.',
      ),
    ),
  ]),
  IsTruncated: v.intersect([
    PageTruncatedSchema,
    v.pipe(
      v.any(),
      v.description(
        'A flag indicating whether there are more hosted zones to be listed. If the response was truncated, you can get more hosted zones by submitting another <code>ListHostedZones</code> request and specifying the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
      ),
    ),
  ]),
  NextMarker: v.optional(
    v.intersect([
      PageMarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextMarker</code> identifies the first hosted zone in the next group of hosted zones. Submit another <code>ListHostedZones</code> request, and specify the value of <code>NextMarker</code> from the response in the <code>marker</code> parameter.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
        ),
      ),
    ]),
  ),
  MaxItems: v.intersect([
    PageMaxItemsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListHostedZones</code> that produced the current response.',
      ),
    ),
  ]),
})

export type ListHostedZonesResponse = v.InferOutput<typeof ListHostedZonesResponseSchema>

export const ListHostedZonesByNameResponseSchema = v.pipe(
  v.object({
    HostedZones: v.intersect([
      HostedZonesSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains general information about the hosted zone.'),
      ),
    ]),
    DNSName: v.optional(
      v.intersect([
        DNSNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'For the second and subsequent calls to <code>ListHostedZonesByName</code>, <code>DNSName</code> is the value that you specified for the <code>dnsname</code> parameter in the request that produced the current response.',
          ),
        ),
      ]),
    ),
    HostedZoneId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The ID that Amazon Route 53 assigned to the hosted zone when you created it.',
          ),
        ),
      ]),
    ),
    IsTruncated: v.intersect([
      PageTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more hosted zones to be listed. If the response was truncated, you can get the next group of <code>maxitems</code> hosted zones by calling <code>ListHostedZonesByName</code> again and specifying the values of <code>NextDNSName</code> and <code>NextHostedZoneId</code> elements in the <code>dnsname</code> and <code>hostedzoneid</code> parameters.',
        ),
      ),
    ]),
    NextDNSName: v.optional(
      v.intersect([
        DNSNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>IsTruncated</code> is true, the value of <code>NextDNSName</code> is the name of the first hosted zone in the next group of <code>maxitems</code> hosted zones. Call <code>ListHostedZonesByName</code> again and specify the value of <code>NextDNSName</code> and <code>NextHostedZoneId</code> in the <code>dnsname</code> and <code>hostedzoneid</code> parameters, respectively.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
          ),
        ),
      ]),
    ),
    NextHostedZoneId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextHostedZoneId</code> identifies the first hosted zone in the next group of <code>maxitems</code> hosted zones. Call <code>ListHostedZonesByName</code> again and specify the value of <code>NextDNSName</code> and <code>NextHostedZoneId</code> in the <code>dnsname</code> and <code>hostedzoneid</code> parameters, respectively.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
          ),
        ),
      ]),
    ),
    MaxItems: v.intersect([
      PageMaxItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListHostedZonesByName</code> that produced the current response.',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains the response information for the request.'),
)

export type ListHostedZonesByNameResponse = v.InferOutput<
  typeof ListHostedZonesByNameResponseSchema
>

export const AWSAccountIDSchema = v.string()

export type AWSAccountID = v.InferOutput<typeof AWSAccountIDSchema>

export const HostedZoneOwningServiceSchema = v.pipe(v.string(), v.maxCodePoints(128))

export type HostedZoneOwningService = v.InferOutput<typeof HostedZoneOwningServiceSchema>

export const HostedZoneOwnerSchema = v.pipe(
  v.partial(
    v.object({
      OwningAccount: v.intersect([
        AWSAccountIDSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the hosted zone was created by an Amazon Web Services account, or was created by an Amazon Web Services service that creates hosted zones using the current account, <code>OwningAccount</code> contains the account ID of that account. For example, when you use Cloud Map to create a hosted zone, Cloud Map creates the hosted zone using the current Amazon Web Services account. ',
          ),
        ),
      ]),
      OwningService: v.intersect([
        HostedZoneOwningServiceSchema,
        v.pipe(
          v.any(),
          v.description(
            'If an Amazon Web Services service uses its own account to create a hosted zone and associate the specified VPC with that hosted zone, <code>OwningService</code> contains an abbreviation that identifies the service. For example, if Amazon Elastic File System (Amazon EFS) created a hosted zone and associated a VPC with the hosted zone, the value of <code>OwningService</code> is <code>efs.amazonaws.com</code>.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A complex type that identifies a hosted zone that a specified Amazon VPC is associated with and the owner of the hosted zone. If there is a value for <code>OwningAccount</code>, there is no value for <code>OwningService</code>, and vice versa. ',
  ),
)

export type HostedZoneOwner = v.InferOutput<typeof HostedZoneOwnerSchema>

export const HostedZoneSummarySchema = v.pipe(
  v.object({
    HostedZoneId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Route 53 hosted zone ID of a private hosted zone that the specified VPC is associated with.',
        ),
      ),
    ]),
    Name: v.intersect([
      DNSNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the private hosted zone, such as <code>example.com</code>.'),
      ),
    ]),
    Owner: v.intersect([
      HostedZoneOwnerSchema,
      v.pipe(
        v.any(),
        v.description(
          'The owner of a private hosted zone that the specified VPC is associated with. The owner can be either an Amazon Web Services account or an Amazon Web Services service.',
        ),
      ),
    ]),
  }),
  v.description(
    'In the response to a <code>ListHostedZonesByVPC</code> request, the <code>HostedZoneSummaries</code> element contains one <code>HostedZoneSummary</code> element for each hosted zone that the specified Amazon VPC is associated with. Each <code>HostedZoneSummary</code> element contains the hosted zone name and ID, and information about who owns the hosted zone.',
  ),
)

export type HostedZoneSummary = v.InferOutput<typeof HostedZoneSummarySchema>

export const HostedZoneSummariesSchema = v.array(v.intersect([HostedZoneSummarySchema, v.any()]))

export type HostedZoneSummaries = v.InferOutput<typeof HostedZoneSummariesSchema>

export const ListHostedZonesByVPCResponseSchema = v.object({
  HostedZoneSummaries: v.intersect([
    HostedZoneSummariesSchema,
    v.pipe(
      v.any(),
      v.description(
        'A list that contains one <code>HostedZoneSummary</code> element for each hosted zone that the specified Amazon VPC is associated with. Each <code>HostedZoneSummary</code> element contains the hosted zone name and ID, and information about who owns the hosted zone.',
      ),
    ),
  ]),
  MaxItems: v.intersect([
    PageMaxItemsSchema,
    v.pipe(
      v.any(),
      v.description(
        'The value that you specified for <code>MaxItems</code> in the most recent <code>ListHostedZonesByVPC</code> request.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that you will use for <code>NextToken</code> in the next <code>ListHostedZonesByVPC</code> request.',
        ),
      ),
    ]),
  ),
})

export type ListHostedZonesByVPCResponse = v.InferOutput<typeof ListHostedZonesByVPCResponseSchema>

export const InvalidPaginationTokenSchema = v.any()

export type InvalidPaginationToken = v.InferOutput<typeof InvalidPaginationTokenSchema>

export const QueryLoggingConfigsSchema = v.array(v.intersect([QueryLoggingConfigSchema, v.any()]))

export type QueryLoggingConfigs = v.InferOutput<typeof QueryLoggingConfigsSchema>

export const ListQueryLoggingConfigsResponseSchema = v.object({
  QueryLoggingConfigs: v.intersect([
    QueryLoggingConfigsSchema,
    v.pipe(
      v.any(),
      v.description(
        'An array that contains one <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_QueryLoggingConfig.html">QueryLoggingConfig</a> element for each configuration for DNS query logging that is associated with the current Amazon Web Services account.',
      ),
    ),
  ]),
  NextToken: v.optional(
    v.intersect([
      PaginationTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If a response includes the last of the query logging configurations that are associated with the current Amazon Web Services account, <code>NextToken</code> doesn\'t appear in the response.</p> <p>If a response doesn\'t include the last of the configurations, you can get more configurations by submitting another <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListQueryLoggingConfigs.html">ListQueryLoggingConfigs</a> request. Get the value of <code>NextToken</code> that Amazon Route 53 returned in the previous response and include it in <code>NextToken</code> in the next request.</p>',
        ),
      ),
    ]),
  ),
})

export type ListQueryLoggingConfigsResponse = v.InferOutput<
  typeof ListQueryLoggingConfigsResponseSchema
>

export const ResourceRecordSetsSchema = v.array(v.intersect([ResourceRecordSetSchema, v.any()]))

export type ResourceRecordSets = v.InferOutput<typeof ResourceRecordSetsSchema>

export const ListResourceRecordSetsResponseSchema = v.pipe(
  v.object({
    ResourceRecordSets: v.intersect([
      ResourceRecordSetsSchema,
      v.pipe(v.any(), v.description('Information about multiple resource record sets.')),
    ]),
    IsTruncated: v.intersect([
      PageTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether more resource record sets remain to be listed. If your results were truncated, you can make a follow-up pagination request by using the <code>NextRecordName</code> element.',
        ),
      ),
    ]),
    NextRecordName: v.optional(
      v.intersect([
        DNSNameSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If the results were truncated, the name of the next record in the list.</p> <p>This element is present only if <code>IsTruncated</code> is true. </p>',
          ),
        ),
      ]),
    ),
    NextRecordType: v.optional(
      v.intersect([
        RRTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If the results were truncated, the type of the next record in the list.</p> <p>This element is present only if <code>IsTruncated</code> is true. </p>',
          ),
        ),
      ]),
    ),
    NextRecordIdentifier: v.optional(
      v.intersect([
        ResourceRecordSetIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p> <i>Resource record sets that have a routing policy other than simple:</i> If results were truncated for a given DNS name and type, the value of <code>SetIdentifier</code> for the next resource record set that has the current DNS name and type.</p> <p>For information about routing policies, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html">Choosing a Routing Policy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    MaxItems: v.intersect([
      PageMaxItemsSchema,
      v.pipe(v.any(), v.description('The maximum number of records you requested.')),
    ]),
  }),
  v.description('A complex type that contains list information for the resource record set.'),
)

export type ListResourceRecordSetsResponse = v.InferOutput<
  typeof ListResourceRecordSetsResponseSchema
>

export const DelegationSetsSchema = v.array(v.intersect([DelegationSetSchema, v.any()]))

export type DelegationSets = v.InferOutput<typeof DelegationSetsSchema>

export const ListReusableDelegationSetsResponseSchema = v.pipe(
  v.object({
    DelegationSets: v.intersect([
      DelegationSetsSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains one <code>DelegationSet</code> element for each reusable delegation set that was created by the current Amazon Web Services account.',
        ),
      ),
    ]),
    Marker: v.intersect([
      PageMarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          'For the second and subsequent calls to <code>ListReusableDelegationSets</code>, <code>Marker</code> is the value that you specified for the <code>marker</code> parameter in the request that produced the current response.',
        ),
      ),
    ]),
    IsTruncated: v.intersect([
      PageTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more reusable delegation sets to be listed.',
        ),
      ),
    ]),
    NextMarker: v.optional(
      v.intersect([
        PageMarkerSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextMarker</code> identifies the next reusable delegation set that Amazon Route 53 will return if you submit another <code>ListReusableDelegationSets</code> request and specify the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
          ),
        ),
      ]),
    ),
    MaxItems: v.intersect([
      PageMaxItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListReusableDelegationSets</code> that produced the current response.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about the reusable delegation sets that are associated with the current Amazon Web Services account.',
  ),
)

export type ListReusableDelegationSetsResponse = v.InferOutput<
  typeof ListReusableDelegationSetsResponseSchema
>

export const TagResourceTypeSchema = v.picklist(['healthcheck', 'hostedzone'])

export type TagResourceType = v.InferOutput<typeof TagResourceTypeSchema>

export const TagResourceIdSchema = v.pipe(v.string(), v.maxCodePoints(64))

export type TagResourceId = v.InferOutput<typeof TagResourceIdSchema>

export const TagListSchema = v.pipe(
  v.array(v.intersect([TagSchema, v.any()])),
  v.minLength(1),
  v.maxLength(10),
)

export type TagList = v.InferOutput<typeof TagListSchema>

export const ResourceTagSetSchema = v.pipe(
  v.partial(
    v.object({
      ResourceType: v.intersect([
        TagResourceTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The type of the resource.</p> <ul> <li> <p>The resource type for health checks is <code>healthcheck</code>.</p> </li> <li> <p>The resource type for hosted zones is <code>hostedzone</code>.</p> </li> </ul>',
          ),
        ),
      ]),
      ResourceId: v.intersect([
        TagResourceIdSchema,
        v.pipe(v.any(), v.description('The ID for the specified resource.')),
      ]),
      Tags: v.intersect([
        TagListSchema,
        v.pipe(v.any(), v.description('The tags associated with the specified resource.')),
      ]),
    }),
  ),
  v.description('A complex type containing a resource and its associated tags.'),
)

export type ResourceTagSet = v.InferOutput<typeof ResourceTagSetSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.object({
    ResourceTagSet: v.intersect([
      ResourceTagSetSchema,
      v.pipe(
        v.any(),
        v.description(
          'A <code>ResourceTagSet</code> containing tags associated with the specified resource.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about the health checks or hosted zones for which you want to list tags.',
  ),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ResourceTagSetListSchema = v.array(v.intersect([ResourceTagSetSchema, v.any()]))

export type ResourceTagSetList = v.InferOutput<typeof ResourceTagSetListSchema>

export const ListTagsForResourcesResponseSchema = v.pipe(
  v.object({
    ResourceTagSets: v.intersect([
      ResourceTagSetListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list of <code>ResourceTagSet</code>s containing tags associated with the specified resources.',
        ),
      ),
    ]),
  }),
  v.description('A complex type containing tags for the specified resources.'),
)

export type ListTagsForResourcesResponse = v.InferOutput<typeof ListTagsForResourcesResponseSchema>

export const TrafficPolicySummarySchema = v.pipe(
  v.object({
    Id: v.intersect([
      TrafficPolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID that Amazon Route 53 assigned to the traffic policy when you created it.',
        ),
      ),
    ]),
    Name: v.intersect([
      TrafficPolicyNameSchema,
      v.pipe(
        v.any(),
        v.description('The name that you specified for the traffic policy when you created it.'),
      ),
    ]),
    Type: v.intersect([
      RRTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The DNS type of the resource record sets that Amazon Route 53 creates when you use a traffic policy to create a traffic policy instance.',
        ),
      ),
    ]),
    LatestVersion: v.intersect([
      TrafficPolicyVersionSchema,
      v.pipe(
        v.any(),
        v.description('The version number of the latest version of the traffic policy.'),
      ),
    ]),
    TrafficPolicyCount: v.intersect([
      TrafficPolicyVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The number of traffic policies that are associated with the current Amazon Web Services account.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about the latest version of one traffic policy that is associated with the current Amazon Web Services account.',
  ),
)

export type TrafficPolicySummary = v.InferOutput<typeof TrafficPolicySummarySchema>

export const TrafficPolicySummariesSchema = v.array(
  v.intersect([TrafficPolicySummarySchema, v.any()]),
)

export type TrafficPolicySummaries = v.InferOutput<typeof TrafficPolicySummariesSchema>

export const ListTrafficPoliciesResponseSchema = v.pipe(
  v.object({
    TrafficPolicySummaries: v.intersect([
      TrafficPolicySummariesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that contains one <code>TrafficPolicySummary</code> element for each traffic policy that was created by the current Amazon Web Services account.',
        ),
      ),
    ]),
    IsTruncated: v.intersect([
      PageTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more traffic policies to be listed. If the response was truncated, you can get the next group of traffic policies by submitting another <code>ListTrafficPolicies</code> request and specifying the value of <code>TrafficPolicyIdMarker</code> in the <code>TrafficPolicyIdMarker</code> request parameter.',
        ),
      ),
    ]),
    TrafficPolicyIdMarker: v.intersect([
      TrafficPolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'If the value of <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyIdMarker</code> is the ID of the first traffic policy in the next group of <code>MaxItems</code> traffic policies.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      PageMaxItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that you specified for the <code>MaxItems</code> parameter in the <code>ListTrafficPolicies</code> request that produced the current response.',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains the response information for the request.'),
)

export type ListTrafficPoliciesResponse = v.InferOutput<typeof ListTrafficPoliciesResponseSchema>

export const TrafficPolicyInstancesSchema = v.array(
  v.intersect([TrafficPolicyInstanceSchema, v.any()]),
)

export type TrafficPolicyInstances = v.InferOutput<typeof TrafficPolicyInstancesSchema>

export const ListTrafficPolicyInstancesResponseSchema = v.pipe(
  v.object({
    TrafficPolicyInstances: v.intersect([
      TrafficPolicyInstancesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that contains one <code>TrafficPolicyInstance</code> element for each traffic policy instance that matches the elements in the request.',
        ),
      ),
    ]),
    HostedZoneIdMarker: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is <code>true</code>, <code>HostedZoneIdMarker</code> is the ID of the hosted zone of the first traffic policy instance that Route 53 will return if you submit another <code>ListTrafficPolicyInstances</code> request. ',
          ),
        ),
      ]),
    ),
    TrafficPolicyInstanceNameMarker: v.optional(
      v.intersect([
        DNSNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceNameMarker</code> is the name of the first traffic policy instance that Route 53 will return if you submit another <code>ListTrafficPolicyInstances</code> request. ',
          ),
        ),
      ]),
    ),
    TrafficPolicyInstanceTypeMarker: v.optional(
      v.intersect([
        RRTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceTypeMarker</code> is the DNS type of the resource record sets that are associated with the first traffic policy instance that Amazon Route 53 will return if you submit another <code>ListTrafficPolicyInstances</code> request. ',
          ),
        ),
      ]),
    ),
    IsTruncated: v.intersect([
      PageTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more traffic policy instances to be listed. If the response was truncated, you can get more traffic policy instances by calling <code>ListTrafficPolicyInstances</code> again and specifying the values of the <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> in the corresponding request parameters.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      PageMaxItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that you specified for the <code>MaxItems</code> parameter in the call to <code>ListTrafficPolicyInstances</code> that produced the current response.',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains the response information for the request.'),
)

export type ListTrafficPolicyInstancesResponse = v.InferOutput<
  typeof ListTrafficPolicyInstancesResponseSchema
>

export const ListTrafficPolicyInstancesByHostedZoneResponseSchema = v.pipe(
  v.object({
    TrafficPolicyInstances: v.intersect([
      TrafficPolicyInstancesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that contains one <code>TrafficPolicyInstance</code> element for each traffic policy instance that matches the elements in the request. ',
        ),
      ),
    ]),
    TrafficPolicyInstanceNameMarker: v.optional(
      v.intersect([
        DNSNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceNameMarker</code> is the name of the first traffic policy instance in the next group of traffic policy instances.',
          ),
        ),
      ]),
    ),
    TrafficPolicyInstanceTypeMarker: v.optional(
      v.intersect([
        RRTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is true, <code>TrafficPolicyInstanceTypeMarker</code> is the DNS type of the resource record sets that are associated with the first traffic policy instance in the next group of traffic policy instances.',
          ),
        ),
      ]),
    ),
    IsTruncated: v.intersect([
      PageTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more traffic policy instances to be listed. If the response was truncated, you can get the next group of traffic policy instances by submitting another <code>ListTrafficPolicyInstancesByHostedZone</code> request and specifying the values of <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> in the corresponding request parameters.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      PageMaxItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that you specified for the <code>MaxItems</code> parameter in the <code>ListTrafficPolicyInstancesByHostedZone</code> request that produced the current response.',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains the response information for the request.'),
)

export type ListTrafficPolicyInstancesByHostedZoneResponse = v.InferOutput<
  typeof ListTrafficPolicyInstancesByHostedZoneResponseSchema
>

export const ListTrafficPolicyInstancesByPolicyResponseSchema = v.pipe(
  v.object({
    TrafficPolicyInstances: v.intersect([
      TrafficPolicyInstancesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that contains one <code>TrafficPolicyInstance</code> element for each traffic policy instance that matches the elements in the request.',
        ),
      ),
    ]),
    HostedZoneIdMarker: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is <code>true</code>, <code>HostedZoneIdMarker</code> is the ID of the hosted zone of the first traffic policy instance in the next group of traffic policy instances.',
          ),
        ),
      ]),
    ),
    TrafficPolicyInstanceNameMarker: v.optional(
      v.intersect([
        DNSNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceNameMarker</code> is the name of the first traffic policy instance in the next group of <code>MaxItems</code> traffic policy instances.',
          ),
        ),
      ]),
    ),
    TrafficPolicyInstanceTypeMarker: v.optional(
      v.intersect([
        RRTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceTypeMarker</code> is the DNS type of the resource record sets that are associated with the first traffic policy instance in the next group of <code>MaxItems</code> traffic policy instances.',
          ),
        ),
      ]),
    ),
    IsTruncated: v.intersect([
      PageTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more traffic policy instances to be listed. If the response was truncated, you can get the next group of traffic policy instances by calling <code>ListTrafficPolicyInstancesByPolicy</code> again and specifying the values of the <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> elements in the corresponding request parameters.',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      PageMaxItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that you specified for the <code>MaxItems</code> parameter in the call to <code>ListTrafficPolicyInstancesByPolicy</code> that produced the current response.',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains the response information for the request.'),
)

export type ListTrafficPolicyInstancesByPolicyResponse = v.InferOutput<
  typeof ListTrafficPolicyInstancesByPolicyResponseSchema
>

export const TrafficPoliciesSchema = v.array(v.intersect([TrafficPolicySchema, v.any()]))

export type TrafficPolicies = v.InferOutput<typeof TrafficPoliciesSchema>

export const TrafficPolicyVersionMarkerSchema = v.pipe(v.string(), v.maxCodePoints(4))

export type TrafficPolicyVersionMarker = v.InferOutput<typeof TrafficPolicyVersionMarkerSchema>

export const ListTrafficPolicyVersionsResponseSchema = v.pipe(
  v.object({
    TrafficPolicies: v.intersect([
      TrafficPoliciesSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that contains one <code>TrafficPolicy</code> element for each traffic policy version that is associated with the specified traffic policy.',
        ),
      ),
    ]),
    IsTruncated: v.intersect([
      PageTruncatedSchema,
      v.pipe(
        v.any(),
        v.description(
          'A flag that indicates whether there are more traffic policies to be listed. If the response was truncated, you can get the next group of traffic policies by submitting another <code>ListTrafficPolicyVersions</code> request and specifying the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
        ),
      ),
    ]),
    TrafficPolicyVersionMarker: v.intersect([
      TrafficPolicyVersionMarkerSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>If <code>IsTruncated</code> is <code>true</code>, the value of <code>TrafficPolicyVersionMarker</code> identifies the first traffic policy that Amazon Route 53 will return if you submit another request. Call <code>ListTrafficPolicyVersions</code> again and specify the value of <code>TrafficPolicyVersionMarker</code> in the <code>TrafficPolicyVersionMarker</code> request parameter.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
        ),
      ),
    ]),
    MaxItems: v.intersect([
      PageMaxItemsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The value that you specified for the <code>maxitems</code> parameter in the <code>ListTrafficPolicyVersions</code> request that produced the current response.',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains the response information for the request.'),
)

export type ListTrafficPolicyVersionsResponse = v.InferOutput<
  typeof ListTrafficPolicyVersionsResponseSchema
>

export const ListVPCAssociationAuthorizationsResponseSchema = v.pipe(
  v.object({
    HostedZoneId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description('The ID of the hosted zone that you can associate the listed VPCs with.'),
      ),
    ]),
    NextToken: v.optional(
      v.intersect([
        PaginationTokenSchema,
        v.pipe(
          v.any(),
          v.description(
            'When the response includes a <code>NextToken</code> element, there are more VPCs that can be associated with the specified hosted zone. To get the next page of VPCs, submit another <code>ListVPCAssociationAuthorizations</code> request, and include the value of the <code>NextToken</code> element from the response in the <code>nexttoken</code> request parameter.',
          ),
        ),
      ]),
    ),
    VPCs: v.intersect([
      VPCsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of VPCs that are authorized to be associated with the specified hosted zone.',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains the response information for the request.'),
)

export type ListVPCAssociationAuthorizationsResponse = v.InferOutput<
  typeof ListVPCAssociationAuthorizationsResponseSchema
>

export const NameserverSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(255))

export type Nameserver = v.InferOutput<typeof NameserverSchema>

export const RecordDataEntrySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
  v.description(
    '<p>A value that Amazon Route 53 returned for this resource record set. A <code>RecordDataEntry</code> element is one of the following:</p> <ul> <li> <p>For non-alias resource record sets, a <code>RecordDataEntry</code> element contains one value in the resource record set. If the resource record set contains multiple values, the response includes one <code>RecordDataEntry</code> element for each value.</p> </li> <li> <p>For multiple resource record sets that have the same name and type, which includes weighted, latency, geolocation, and failover, a <code>RecordDataEntry</code> element contains the value from the appropriate resource record set based on the request.</p> </li> <li> <p>For alias resource record sets that refer to Amazon Web Services resources other than another resource record set, the <code>RecordDataEntry</code> element contains an IP address or a domain name for the Amazon Web Services resource, depending on the type of resource.</p> </li> <li> <p>For alias resource record sets that refer to other resource record sets, a <code>RecordDataEntry</code> element contains one value from the referenced resource record set. If the referenced resource record set contains multiple values, the response includes one <code>RecordDataEntry</code> element for each value.</p> </li> </ul>',
  ),
)

export type RecordDataEntry = v.InferOutput<typeof RecordDataEntrySchema>

export const RecordDataSchema = v.array(v.intersect([RecordDataEntrySchema, v.any()]))

export type RecordData = v.InferOutput<typeof RecordDataSchema>

export const DNSRCodeSchema = v.string()

export type DNSRCode = v.InferOutput<typeof DNSRCodeSchema>

export const TransportProtocolSchema = v.string()

export type TransportProtocol = v.InferOutput<typeof TransportProtocolSchema>

export const TestDNSAnswerResponseSchema = v.pipe(
  v.object({
    Nameserver: v.intersect([
      NameserverSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Route 53 name server used to respond to the request.'),
      ),
    ]),
    RecordName: v.intersect([
      DNSNameSchema,
      v.pipe(
        v.any(),
        v.description('The name of the resource record set that you submitted a request for.'),
      ),
    ]),
    RecordType: v.intersect([
      RRTypeSchema,
      v.pipe(
        v.any(),
        v.description('The type of the resource record set that you submitted a request for.'),
      ),
    ]),
    RecordData: v.intersect([
      RecordDataSchema,
      v.pipe(
        v.any(),
        v.description(
          'A list that contains values that Amazon Route 53 returned for this resource record set.',
        ),
      ),
    ]),
    ResponseCode: v.intersect([
      DNSRCodeSchema,
      v.pipe(
        v.any(),
        v.description(
          'A code that indicates whether the request is valid or not. The most common response code is <code>NOERROR</code>, meaning that the request is valid. If the response is not valid, Amazon Route 53 returns a response code that describes the error. For a list of possible response codes, see <a href="http://www.iana.org/assignments/dns-parameters/dns-parameters.xhtml#dns-parameters-6">DNS RCODES</a> on the IANA website. ',
        ),
      ),
    ]),
    Protocol: v.intersect([
      TransportProtocolSchema,
      v.pipe(
        v.any(),
        v.description(
          'The protocol that Amazon Route 53 used to respond to the request, either <code>UDP</code> or <code>TCP</code>. ',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response to a <code>TestDNSAnswer</code> request. ',
  ),
)

export type TestDNSAnswerResponse = v.InferOutput<typeof TestDNSAnswerResponseSchema>

export const UpdateHealthCheckResponseSchema = v.pipe(
  v.object({
    HealthCheck: v.intersect([
      HealthCheckSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains the response to an <code>UpdateHealthCheck</code> request.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response to the <code>UpdateHealthCheck</code> request.',
  ),
)

export type UpdateHealthCheckResponse = v.InferOutput<typeof UpdateHealthCheckResponseSchema>

export const ResettableElementNameSchema = v.picklist([
  'FullyQualifiedDomainName',
  'Regions',
  'ResourcePath',
  'ChildHealthChecks',
])

export type ResettableElementName = v.InferOutput<typeof ResettableElementNameSchema>

export const HealthCheckVersionMismatchSchema = v.any()

export type HealthCheckVersionMismatch = v.InferOutput<typeof HealthCheckVersionMismatchSchema>

export const UpdateHostedZoneCommentResponseSchema = v.pipe(
  v.object({
    HostedZone: v.intersect([
      HostedZoneSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains the response to the <code>UpdateHostedZoneComment</code> request.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains the response to the <code>UpdateHostedZoneComment</code> request.',
  ),
)

export type UpdateHostedZoneCommentResponse = v.InferOutput<
  typeof UpdateHostedZoneCommentResponseSchema
>

export const UpdateTrafficPolicyCommentResponseSchema = v.pipe(
  v.object({
    TrafficPolicy: v.intersect([
      TrafficPolicySchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains settings for the specified traffic policy.'),
      ),
    ]),
  }),
  v.description('A complex type that contains the response information for the traffic policy.'),
)

export type UpdateTrafficPolicyCommentResponse = v.InferOutput<
  typeof UpdateTrafficPolicyCommentResponseSchema
>

export const UpdateTrafficPolicyInstanceResponseSchema = v.pipe(
  v.object({
    TrafficPolicyInstance: v.intersect([
      TrafficPolicyInstanceSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains settings for the updated traffic policy instance.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
  ),
)

export type UpdateTrafficPolicyInstanceResponse = v.InferOutput<
  typeof UpdateTrafficPolicyInstanceResponseSchema
>

export const ConflictingTypesSchema = v.any()

export type ConflictingTypes = v.InferOutput<typeof ConflictingTypesSchema>

export const ActivateKeySigningKeyRequestSchema = v.partial(v.object({}))

export type ActivateKeySigningKeyRequest = v.InferOutput<typeof ActivateKeySigningKeyRequestSchema>

export const AssociateVPCCommentSchema = v.string()

export type AssociateVPCComment = v.InferOutput<typeof AssociateVPCCommentSchema>

export const AssociateVPCWithHostedZoneRequestSchema = v.pipe(
  v.object({
    VPC: v.intersect([
      VPCSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains information about the VPC that you want to associate with a private hosted zone.',
        ),
      ),
    ]),
    Comment: v.optional(
      v.intersect([
        AssociateVPCCommentSchema,
        v.pipe(
          v.any(),
          v.description(' <i>Optional:</i> A comment about the association request.'),
        ),
      ]),
    ),
  }),
  v.description(
    'A complex type that contains information about the request to associate a VPC with a private hosted zone.',
  ),
)

export type AssociateVPCWithHostedZoneRequest = v.InferOutput<
  typeof AssociateVPCWithHostedZoneRequestSchema
>

export const ChangeBatchSchema = v.pipe(
  v.object({
    Comment: v.optional(
      v.intersect([
        ResourceDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            ' <i>Optional:</i> Any comments you want to include about a change batch request.',
          ),
        ),
      ]),
    ),
    Changes: v.intersect([
      ChangesSchema,
      v.pipe(v.any(), v.description('Information about the changes to make to the record sets.')),
    ]),
  }),
  v.description('The information for a change request.'),
)

export type ChangeBatch = v.InferOutput<typeof ChangeBatchSchema>

export const CidrCollectionChangesSchema = v.pipe(
  v.array(CidrCollectionChangeSchema),
  v.minLength(1),
  v.maxLength(1000),
)

export type CidrCollectionChanges = v.InferOutput<typeof CidrCollectionChangesSchema>

export const ChangeCidrCollectionRequestSchema = v.object({
  CollectionVersion: v.optional(
    v.intersect([
      CollectionVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>A sequential counter that Amazon Route 53 sets to 1 when you create a collection and increments it by 1 each time you update the collection.</p> <p>We recommend that you use <code>ListCidrCollection</code> to get the current value of <code>CollectionVersion</code> for the collection that you want to update, and then include that value with the change request. This prevents Route 53 from overwriting an intervening update: </p> <ul> <li> <p>If the value in the request matches the value of <code>CollectionVersion</code> in the collection, Route 53 updates the collection.</p> </li> <li> <p>If the value of <code>CollectionVersion</code> in the collection is greater than the value in the request, the collection was changed after you got the version number. Route 53 does not update the collection, and it returns a <code>CidrCollectionVersionMismatch</code> error. </p> </li> </ul>',
        ),
      ),
    ]),
  ),
  Changes: v.intersect([
    CidrCollectionChangesSchema,
    v.pipe(v.any(), v.description(' Information about changes to a CIDR collection.')),
  ]),
})

export type ChangeCidrCollectionRequest = v.InferOutput<typeof ChangeCidrCollectionRequestSchema>

export const ChangeResourceRecordSetsRequestSchema = v.pipe(
  v.object({
    ChangeBatch: v.intersect([
      ChangeBatchSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains an optional comment and the <code>Changes</code> element.',
        ),
      ),
    ]),
  }),
  v.description('A complex type that contains change information for the resource record set.'),
)

export type ChangeResourceRecordSetsRequest = v.InferOutput<
  typeof ChangeResourceRecordSetsRequestSchema
>

export const TagKeyListSchema = v.pipe(
  v.array(v.intersect([TagKeySchema, v.any()])),
  v.minLength(1),
  v.maxLength(10),
)

export type TagKeyList = v.InferOutput<typeof TagKeyListSchema>

export const ChangeTagsForResourceRequestSchema = v.pipe(
  v.partial(
    v.object({
      AddTags: v.intersect([
        TagListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A complex type that contains a list of the tags that you want to add to the specified health check or hosted zone and/or the tags that you want to edit <code>Value</code> for.</p> <p>You can add a maximum of 10 tags to a health check or a hosted zone.</p>',
          ),
        ),
      ]),
      RemoveTagKeys: v.intersect([
        TagKeyListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains a list of the tags that you want to delete from the specified health check or hosted zone. You can specify up to 10 keys.',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A complex type that contains information about the tags that you want to add, edit, or delete.',
  ),
)

export type ChangeTagsForResourceRequest = v.InferOutput<typeof ChangeTagsForResourceRequestSchema>

export const CidrNonceSchema = v.pipe(
  v.string(),
  v.regex(/\p{ASCII}+/u),
  v.minCodePoints(1),
  v.maxCodePoints(64),
)

export type CidrNonce = v.InferOutput<typeof CidrNonceSchema>

export const CreateCidrCollectionRequestSchema = v.object({
  Name: v.intersect([
    CollectionNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique identifier for the account that can be used to reference the collection from other API calls.',
      ),
    ),
  ]),
  CallerReference: v.intersect([
    CidrNonceSchema,
    v.pipe(
      v.any(),
      v.description(
        'A client-specific token that allows requests to be securely retried so that the intended outcome will only occur once, retries receive a similar response, and there are no additional edge cases to handle.',
      ),
    ),
  ]),
})

export type CreateCidrCollectionRequest = v.InferOutput<typeof CreateCidrCollectionRequestSchema>

export const ResourceURISchema = v.pipe(v.string(), v.maxCodePoints(1024))

export type ResourceURI = v.InferOutput<typeof ResourceURISchema>

export const CreateHealthCheckRequestSchema = v.pipe(
  v.object({
    CallerReference: v.intersect([
      HealthCheckNonceSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>A unique string that identifies the request and that allows you to retry a failed <code>CreateHealthCheck</code> request without the risk of creating two identical health checks:</p> <ul> <li> <p>If you send a <code>CreateHealthCheck</code> request with the same <code>CallerReference</code> and settings as a previous request, and if the health check doesn't exist, Amazon Route 53 creates the health check. If the health check does exist, Route 53 returns the settings for the existing health check.</p> </li> <li> <p>If you send a <code>CreateHealthCheck</code> request with the same <code>CallerReference</code> as a deleted health check, regardless of the settings, Route 53 returns a <code>HealthCheckAlreadyExists</code> error.</p> </li> <li> <p>If you send a <code>CreateHealthCheck</code> request with the same <code>CallerReference</code> as an existing health check but with different settings, Route 53 returns a <code>HealthCheckAlreadyExists</code> error.</p> </li> <li> <p>If you send a <code>CreateHealthCheck</code> request with a unique <code>CallerReference</code> but settings identical to an existing health check, Route 53 creates the health check.</p> </li> </ul>",
        ),
      ),
    ]),
    HealthCheckConfig: v.intersect([
      HealthCheckConfigSchema,
      v.pipe(
        v.any(),
        v.description('A complex type that contains settings for a new health check.'),
      ),
    ]),
  }),
  v.description('A complex type that contains the health check request information.'),
)

export type CreateHealthCheckRequest = v.InferOutput<typeof CreateHealthCheckRequestSchema>

export const CreateHostedZoneRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      DNSNameSchema,
      v.pipe(
        v.any(),
        v.description(
          "<p>The name of the domain. Specify a fully qualified domain name, for example, <i>www.example.com</i>. The trailing dot is optional; Amazon Route 53 assumes that the domain name is fully qualified. This means that Route 53 treats <i>www.example.com</i> (without a trailing dot) and <i>www.example.com.</i> (with a trailing dot) as identical.</p> <p>If you're creating a public hosted zone, this is the name you have registered with your DNS registrar. If your domain name is registered with a registrar other than Route 53, change the name servers for your domain to the set of <code>NameServers</code> that <code>CreateHostedZone</code> returns in <code>DelegationSet</code>.</p>",
        ),
      ),
    ]),
    VPC: v.optional(
      v.intersect([
        VPCSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>(Private hosted zones only) A complex type that contains information about the Amazon VPC that you\'re associating with this hosted zone.</p> <p>You can specify only one Amazon VPC when you create a private hosted zone. If you are associating a VPC with a hosted zone with this request, the paramaters <code>VPCId</code> and <code>VPCRegion</code> are also required.</p> <p>To associate additional Amazon VPCs with the hosted zone, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AssociateVPCWithHostedZone.html">AssociateVPCWithHostedZone</a> after you create a hosted zone.</p>',
          ),
        ),
      ]),
    ),
    CallerReference: v.intersect([
      NonceSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique string that identifies the request and that allows failed <code>CreateHostedZone</code> requests to be retried without the risk of executing the operation twice. You must use a unique <code>CallerReference</code> string every time you submit a <code>CreateHostedZone</code> request. <code>CallerReference</code> can be any unique string, for example, a date/time stamp.',
        ),
      ),
    ]),
    HostedZoneConfig: v.optional(
      v.intersect([
        HostedZoneConfigSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>(Optional) A complex type that contains the following optional values:</p> <ul> <li> <p>For public and private hosted zones, an optional comment</p> </li> <li> <p>For private hosted zones, an optional <code>PrivateZone</code> element</p> </li> </ul> <p>If you don't specify a comment or the <code>PrivateZone</code> element, omit <code>HostedZoneConfig</code> and the other elements.</p>",
          ),
        ),
      ]),
    ),
    DelegationSetId: v.optional(
      v.intersect([
        ResourceIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>If you want to associate a reusable delegation set with this hosted zone, the ID that Amazon Route 53 assigned to the reusable delegation set when you created it. For more information about reusable delegation sets, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateReusableDelegationSet.html">CreateReusableDelegationSet</a>.</p> <p>If you are using a reusable delegation set to create a public hosted zone for a subdomain, make sure that the parent hosted zone doesn\'t use one or more of the same name servers. If you have overlapping nameservers, the operation will cause a <code>ConflictingDomainsExist</code> error.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A complex type that contains information about the request to create a public or private hosted zone.',
  ),
)

export type CreateHostedZoneRequest = v.InferOutput<typeof CreateHostedZoneRequestSchema>

export const CreateKeySigningKeyRequestSchema = v.object({
  CallerReference: v.intersect([
    NonceSchema,
    v.pipe(v.any(), v.description('A unique string that identifies the request.')),
  ]),
  HostedZoneId: v.intersect([
    ResourceIdSchema,
    v.pipe(v.any(), v.description('The unique string (ID) used to identify a hosted zone.')),
  ]),
  KeyManagementServiceArn: v.intersect([
    SigningKeyStringSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon resource name (ARN) for a customer managed key in Key Management Service (KMS). The <code>KeyManagementServiceArn</code> must be unique for each key-signing key (KSK) in a single hosted zone. To see an example of <code>KeyManagementServiceArn</code> that grants the correct permissions for DNSSEC, scroll down to <b>Example</b>. </p> <p>You must configure the customer managed customer managed key as follows:</p> <dl> <dt>Status</dt> <dd> <p>Enabled</p> </dd> <dt>Key spec</dt> <dd> <p>ECC_NIST_P256</p> </dd> <dt>Key usage</dt> <dd> <p>Sign and verify</p> </dd> <dt>Key policy</dt> <dd> <p>The key policy must give permission for the following actions:</p> <ul> <li> <p>DescribeKey</p> </li> <li> <p>GetPublicKey</p> </li> <li> <p>Sign</p> </li> </ul> <p>The key policy must also include the Amazon Route 53 service in the principal for your account. Specify the following:</p> <ul> <li> <p> <code>"Service": "dnssec-route53.amazonaws.com"</code> </p> </li> </ul> </dd> </dl> <p>For more information about working with a customer managed key in KMS, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html">Key Management Service concepts</a>.</p>',
      ),
    ),
  ]),
  Name: v.intersect([
    SigningKeyNameSchema,
    v.pipe(
      v.any(),
      v.description(
        'A string used to identify a key-signing key (KSK). <code>Name</code> can include numbers, letters, and underscores (_). <code>Name</code> must be unique for each key-signing key in the same hosted zone.',
      ),
    ),
  ]),
  Status: v.intersect([
    SigningKeyStatusSchema,
    v.pipe(
      v.any(),
      v.description(
        'A string specifying the initial status of the key-signing key (KSK). You can set the value to <code>ACTIVE</code> or <code>INACTIVE</code>.',
      ),
    ),
  ]),
})

export type CreateKeySigningKeyRequest = v.InferOutput<typeof CreateKeySigningKeyRequestSchema>

export const CreateQueryLoggingConfigRequestSchema = v.object({
  HostedZoneId: v.intersect([
    ResourceIdSchema,
    v.pipe(
      v.any(),
      v.description(
        'The ID of the hosted zone that you want to log queries for. You can log queries only for public hosted zones.',
      ),
    ),
  ]),
  CloudWatchLogsLogGroupArn: v.intersect([
    CloudWatchLogsLogGroupArnSchema,
    v.pipe(
      v.any(),
      v.description(
        '<p>The Amazon Resource Name (ARN) for the log group that you want to Amazon Route 53 to send query logs to. This is the format of the ARN:</p> <p>arn:aws:logs:<i>region</i>:<i>account-id</i>:log-group:<i>log_group_name</i> </p> <p>To get the ARN for a log group, you can use the CloudWatch console, the <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeLogGroups.html">DescribeLogGroups</a> API action, the <a href="https://docs.aws.amazon.com/cli/latest/reference/logs/describe-log-groups.html">describe-log-groups</a> command, or the applicable command in one of the Amazon Web Services SDKs.</p>',
      ),
    ),
  ]),
})

export type CreateQueryLoggingConfigRequest = v.InferOutput<
  typeof CreateQueryLoggingConfigRequestSchema
>

export const CreateReusableDelegationSetRequestSchema = v.object({
  CallerReference: v.intersect([
    NonceSchema,
    v.pipe(
      v.any(),
      v.description(
        'A unique string that identifies the request, and that allows you to retry failed <code>CreateReusableDelegationSet</code> requests without the risk of executing the operation twice. You must use a unique <code>CallerReference</code> string every time you submit a <code>CreateReusableDelegationSet</code> request. <code>CallerReference</code> can be any unique string, for example a date/time stamp.',
      ),
    ),
  ]),
  HostedZoneId: v.optional(
    v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'If you want to mark the delegation set for an existing hosted zone as reusable, the ID for that hosted zone.',
        ),
      ),
    ]),
  ),
})

export type CreateReusableDelegationSetRequest = v.InferOutput<
  typeof CreateReusableDelegationSetRequestSchema
>

export const CreateTrafficPolicyInstanceRequestSchema = v.pipe(
  v.object({
    HostedZoneId: v.intersect([
      ResourceIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the hosted zone that you want Amazon Route 53 to create resource record sets in by using the configuration in a traffic policy.',
        ),
      ),
    ]),
    Name: v.intersect([
      DNSNameSchema,
      v.pipe(
        v.any(),
        v.description(
          'The domain name (such as example.com) or subdomain name (such as www.example.com) for which Amazon Route 53 responds to DNS queries by using the resource record sets that Route 53 creates for this traffic policy instance.',
        ),
      ),
    ]),
    TTL: v.intersect([
      TTLSchema,
      v.pipe(
        v.any(),
        v.description(
          '(Optional) The TTL that you want Amazon Route 53 to assign to all of the resource record sets that it creates in the specified hosted zone.',
        ),
      ),
    ]),
    TrafficPolicyId: v.intersect([
      TrafficPolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the traffic policy that you want to use to create resource record sets in the specified hosted zone.',
        ),
      ),
    ]),
    TrafficPolicyVersion: v.intersect([
      TrafficPolicyVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the traffic policy that you want to use to create resource record sets in the specified hosted zone.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about the resource record sets that you want to create based on a specified traffic policy.',
  ),
)

export type CreateTrafficPolicyInstanceRequest = v.InferOutput<
  typeof CreateTrafficPolicyInstanceRequestSchema
>

export const CreateTrafficPolicyRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      TrafficPolicyNameSchema,
      v.pipe(v.any(), v.description('The name of the traffic policy.')),
    ]),
    Document: v.intersect([
      TrafficPolicyDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The definition of this traffic policy in JSON format. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/api-policies-traffic-policy-document-format.html">Traffic Policy Document Format</a>.',
        ),
      ),
    ]),
    Comment: v.optional(
      v.intersect([
        TrafficPolicyCommentSchema,
        v.pipe(
          v.any(),
          v.description(
            '(Optional) Any comments that you want to include about the traffic policy.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A complex type that contains information about the traffic policy that you want to create.',
  ),
)

export type CreateTrafficPolicyRequest = v.InferOutput<typeof CreateTrafficPolicyRequestSchema>

export const CreateTrafficPolicyVersionRequestSchema = v.pipe(
  v.object({
    Document: v.intersect([
      TrafficPolicyDocumentSchema,
      v.pipe(
        v.any(),
        v.description(
          'The definition of this version of the traffic policy, in JSON format. You specified the JSON in the <code>CreateTrafficPolicyVersion</code> request. For more information about the JSON format, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateTrafficPolicy.html">CreateTrafficPolicy</a>.',
        ),
      ),
    ]),
    Comment: v.optional(
      v.intersect([
        TrafficPolicyCommentSchema,
        v.pipe(
          v.any(),
          v.description(
            'The comment that you specified in the <code>CreateTrafficPolicyVersion</code> request, if any.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'A complex type that contains information about the traffic policy that you want to create a new version for.',
  ),
)

export type CreateTrafficPolicyVersionRequest = v.InferOutput<
  typeof CreateTrafficPolicyVersionRequestSchema
>

export const CreateVPCAssociationAuthorizationRequestSchema = v.pipe(
  v.object({
    VPC: v.intersect([
      VPCSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains the VPC ID and region for the VPC that you want to authorize associating with your hosted zone.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about the request to authorize associating a VPC with your private hosted zone. Authorization is only required when a private hosted zone and a VPC were created by using different accounts.',
  ),
)

export type CreateVPCAssociationAuthorizationRequest = v.InferOutput<
  typeof CreateVPCAssociationAuthorizationRequestSchema
>

export const DeactivateKeySigningKeyRequestSchema = v.partial(v.object({}))

export type DeactivateKeySigningKeyRequest = v.InferOutput<
  typeof DeactivateKeySigningKeyRequestSchema
>

export const DeleteCidrCollectionRequestSchema = v.partial(v.object({}))

export type DeleteCidrCollectionRequest = v.InferOutput<typeof DeleteCidrCollectionRequestSchema>

export const DeleteHealthCheckRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('This action deletes a health check.'),
)

export type DeleteHealthCheckRequest = v.InferOutput<typeof DeleteHealthCheckRequestSchema>

export const DeleteHostedZoneRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete a hosted zone.'),
)

export type DeleteHostedZoneRequest = v.InferOutput<typeof DeleteHostedZoneRequestSchema>

export const DeleteKeySigningKeyRequestSchema = v.partial(v.object({}))

export type DeleteKeySigningKeyRequest = v.InferOutput<typeof DeleteKeySigningKeyRequestSchema>

export const DeleteQueryLoggingConfigRequestSchema = v.partial(v.object({}))

export type DeleteQueryLoggingConfigRequest = v.InferOutput<
  typeof DeleteQueryLoggingConfigRequestSchema
>

export const DeleteReusableDelegationSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete a reusable delegation set.'),
)

export type DeleteReusableDelegationSetRequest = v.InferOutput<
  typeof DeleteReusableDelegationSetRequestSchema
>

export const DeleteTrafficPolicyInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete a specified traffic policy instance.'),
)

export type DeleteTrafficPolicyInstanceRequest = v.InferOutput<
  typeof DeleteTrafficPolicyInstanceRequestSchema
>

export const DeleteTrafficPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to delete a specified traffic policy version.'),
)

export type DeleteTrafficPolicyRequest = v.InferOutput<typeof DeleteTrafficPolicyRequestSchema>

export const DeleteVPCAssociationAuthorizationRequestSchema = v.pipe(
  v.object({
    VPC: v.intersect([
      VPCSchema,
      v.pipe(
        v.any(),
        v.description(
          'When removing authorization to associate a VPC that was created by one Amazon Web Services account with a hosted zone that was created with a different Amazon Web Services account, a complex type that includes the ID and region of the VPC.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about the request to remove authorization to associate a VPC that was created by one Amazon Web Services account with a hosted zone that was created with a different Amazon Web Services account. ',
  ),
)

export type DeleteVPCAssociationAuthorizationRequest = v.InferOutput<
  typeof DeleteVPCAssociationAuthorizationRequestSchema
>

export const DisableHostedZoneDNSSECRequestSchema = v.partial(v.object({}))

export type DisableHostedZoneDNSSECRequest = v.InferOutput<
  typeof DisableHostedZoneDNSSECRequestSchema
>

export const DisassociateVPCCommentSchema = v.string()

export type DisassociateVPCComment = v.InferOutput<typeof DisassociateVPCCommentSchema>

export const DisassociateVPCFromHostedZoneRequestSchema = v.pipe(
  v.object({
    VPC: v.intersect([
      VPCSchema,
      v.pipe(
        v.any(),
        v.description(
          "A complex type that contains information about the VPC that you're disassociating from the specified hosted zone.",
        ),
      ),
    ]),
    Comment: v.optional(
      v.intersect([
        DisassociateVPCCommentSchema,
        v.pipe(
          v.any(),
          v.description(' <i>Optional:</i> A comment about the disassociation request.'),
        ),
      ]),
    ),
  }),
  v.description(
    'A complex type that contains information about the VPC that you want to disassociate from a specified private hosted zone.',
  ),
)

export type DisassociateVPCFromHostedZoneRequest = v.InferOutput<
  typeof DisassociateVPCFromHostedZoneRequestSchema
>

export const EnableHostedZoneDNSSECRequestSchema = v.partial(v.object({}))

export type EnableHostedZoneDNSSECRequest = v.InferOutput<
  typeof EnableHostedZoneDNSSECRequestSchema
>

export const GetAccountLimitRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A complex type that contains information about the request to create a hosted zone.',
  ),
)

export type GetAccountLimitRequest = v.InferOutput<typeof GetAccountLimitRequestSchema>

export const GetChangeRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('The input for a GetChange request.'),
)

export type GetChangeRequest = v.InferOutput<typeof GetChangeRequestSchema>

export const GetCheckerIpRangesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Empty request.'),
)

export type GetCheckerIpRangesRequest = v.InferOutput<typeof GetCheckerIpRangesRequestSchema>

export const GetDNSSECRequestSchema = v.partial(v.object({}))

export type GetDNSSECRequest = v.InferOutput<typeof GetDNSSECRequestSchema>

export const GetGeoLocationRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request for information about whether a specified geographic location is supported for Amazon Route 53 geolocation resource record sets.',
  ),
)

export type GetGeoLocationRequest = v.InferOutput<typeof GetGeoLocationRequestSchema>

export const GetHealthCheckCountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request for the number of health checks that are associated with the current Amazon Web Services account.',
  ),
)

export type GetHealthCheckCountRequest = v.InferOutput<typeof GetHealthCheckCountRequestSchema>

export const GetHealthCheckLastFailureReasonRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request for the reason that a health check failed most recently.'),
)

export type GetHealthCheckLastFailureReasonRequest = v.InferOutput<
  typeof GetHealthCheckLastFailureReasonRequestSchema
>

export const GetHealthCheckRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to get information about a specified health check. '),
)

export type GetHealthCheckRequest = v.InferOutput<typeof GetHealthCheckRequestSchema>

export const GetHealthCheckStatusRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to get the status for a health check.'),
)

export type GetHealthCheckStatusRequest = v.InferOutput<typeof GetHealthCheckStatusRequestSchema>

export const GetHostedZoneCountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to retrieve a count of all the hosted zones that are associated with the current Amazon Web Services account.',
  ),
)

export type GetHostedZoneCountRequest = v.InferOutput<typeof GetHostedZoneCountRequestSchema>

export const GetHostedZoneLimitRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A complex type that contains information about the request to create a hosted zone.',
  ),
)

export type GetHostedZoneLimitRequest = v.InferOutput<typeof GetHostedZoneLimitRequestSchema>

export const GetHostedZoneRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to get information about a specified hosted zone. '),
)

export type GetHostedZoneRequest = v.InferOutput<typeof GetHostedZoneRequestSchema>

export const GetQueryLoggingConfigRequestSchema = v.partial(v.object({}))

export type GetQueryLoggingConfigRequest = v.InferOutput<typeof GetQueryLoggingConfigRequestSchema>

export const GetReusableDelegationSetLimitRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A complex type that contains information about the request to create a hosted zone.',
  ),
)

export type GetReusableDelegationSetLimitRequest = v.InferOutput<
  typeof GetReusableDelegationSetLimitRequestSchema
>

export const GetReusableDelegationSetRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('A request to get information about a specified reusable delegation set.'),
)

export type GetReusableDelegationSetRequest = v.InferOutput<
  typeof GetReusableDelegationSetRequestSchema
>

export const GetTrafficPolicyInstanceCountRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Request to get the number of traffic policy instances that are associated with the current Amazon Web Services account.',
  ),
)

export type GetTrafficPolicyInstanceCountRequest = v.InferOutput<
  typeof GetTrafficPolicyInstanceCountRequestSchema
>

export const GetTrafficPolicyInstanceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Gets information about a specified traffic policy instance.'),
)

export type GetTrafficPolicyInstanceRequest = v.InferOutput<
  typeof GetTrafficPolicyInstanceRequestSchema
>

export const GetTrafficPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description('Gets information about a specific traffic policy version.'),
)

export type GetTrafficPolicyRequest = v.InferOutput<typeof GetTrafficPolicyRequestSchema>

export const MaxResultsSchema = v.string()

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListCidrBlocksRequestSchema = v.partial(v.object({}))

export type ListCidrBlocksRequest = v.InferOutput<typeof ListCidrBlocksRequestSchema>

export const ListCidrCollectionsRequestSchema = v.partial(v.object({}))

export type ListCidrCollectionsRequest = v.InferOutput<typeof ListCidrCollectionsRequestSchema>

export const ListCidrLocationsRequestSchema = v.partial(v.object({}))

export type ListCidrLocationsRequest = v.InferOutput<typeof ListCidrLocationsRequestSchema>

export const ListGeoLocationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to get a list of geographic locations that Amazon Route 53 supports for geolocation resource record sets. ',
  ),
)

export type ListGeoLocationsRequest = v.InferOutput<typeof ListGeoLocationsRequestSchema>

export const ListHealthChecksRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to retrieve a list of the health checks that are associated with the current Amazon Web Services account.',
  ),
)

export type ListHealthChecksRequest = v.InferOutput<typeof ListHealthChecksRequestSchema>

export const ListHostedZonesByNameRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Retrieves a list of the public and private hosted zones that are associated with the current Amazon Web Services account in ASCII order by domain name. ',
  ),
)

export type ListHostedZonesByNameRequest = v.InferOutput<typeof ListHostedZonesByNameRequestSchema>

export const ListHostedZonesByVPCRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Lists all the private hosted zones that a specified VPC is associated with, regardless of which Amazon Web Services account created the hosted zones.',
  ),
)

export type ListHostedZonesByVPCRequest = v.InferOutput<typeof ListHostedZonesByVPCRequestSchema>

export const ListHostedZonesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to retrieve a list of the public and private hosted zones that are associated with the current Amazon Web Services account.',
  ),
)

export type ListHostedZonesRequest = v.InferOutput<typeof ListHostedZonesRequestSchema>

export const ListQueryLoggingConfigsRequestSchema = v.partial(v.object({}))

export type ListQueryLoggingConfigsRequest = v.InferOutput<
  typeof ListQueryLoggingConfigsRequestSchema
>

export const ListResourceRecordSetsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request for the resource record sets that are associated with a specified hosted zone.',
  ),
)

export type ListResourceRecordSetsRequest = v.InferOutput<
  typeof ListResourceRecordSetsRequestSchema
>

export const ListReusableDelegationSetsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to get a list of the reusable delegation sets that are associated with the current Amazon Web Services account.',
  ),
)

export type ListReusableDelegationSetsRequest = v.InferOutput<
  typeof ListReusableDelegationSetsRequestSchema
>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A complex type containing information about a request for a list of the tags that are associated with an individual resource.',
  ),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const TagResourceIdListSchema = v.pipe(
  v.array(v.intersect([TagResourceIdSchema, v.any()])),
  v.minLength(1),
  v.maxLength(10),
)

export type TagResourceIdList = v.InferOutput<typeof TagResourceIdListSchema>

export const ListTagsForResourcesRequestSchema = v.pipe(
  v.object({
    ResourceIds: v.intersect([
      TagResourceIdListSchema,
      v.pipe(
        v.any(),
        v.description(
          'A complex type that contains the ResourceId element for each resource for which you want to get a list of tags.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about the health checks or hosted zones for which you want to list tags.',
  ),
)

export type ListTagsForResourcesRequest = v.InferOutput<typeof ListTagsForResourcesRequestSchema>

export const ListTrafficPoliciesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A complex type that contains the information about the request to list the traffic policies that are associated with the current Amazon Web Services account.',
  ),
)

export type ListTrafficPoliciesRequest = v.InferOutput<typeof ListTrafficPoliciesRequestSchema>

export const ListTrafficPolicyInstancesByHostedZoneRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request for the traffic policy instances that you created in a specified hosted zone.',
  ),
)

export type ListTrafficPolicyInstancesByHostedZoneRequest = v.InferOutput<
  typeof ListTrafficPolicyInstancesByHostedZoneRequestSchema
>

export const ListTrafficPolicyInstancesByPolicyRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A complex type that contains the information about the request to list your traffic policy instances.',
  ),
)

export type ListTrafficPolicyInstancesByPolicyRequest = v.InferOutput<
  typeof ListTrafficPolicyInstancesByPolicyRequestSchema
>

export const ListTrafficPolicyInstancesRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A request to get information about the traffic policy instances that you created by using the current Amazon Web Services account.',
  ),
)

export type ListTrafficPolicyInstancesRequest = v.InferOutput<
  typeof ListTrafficPolicyInstancesRequestSchema
>

export const ListTrafficPolicyVersionsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A complex type that contains the information about the request to list your traffic policies.',
  ),
)

export type ListTrafficPolicyVersionsRequest = v.InferOutput<
  typeof ListTrafficPolicyVersionsRequestSchema
>

export const ListVPCAssociationAuthorizationsRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A complex type that contains information about that can be associated with your hosted zone.',
  ),
)

export type ListVPCAssociationAuthorizationsRequest = v.InferOutput<
  typeof ListVPCAssociationAuthorizationsRequestSchema
>

export const ResettableElementNameListSchema = v.pipe(
  v.array(v.intersect([ResettableElementNameSchema, v.any()])),
  v.maxLength(64),
)

export type ResettableElementNameList = v.InferOutput<typeof ResettableElementNameListSchema>

export const SubnetMaskSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(3))

export type SubnetMask = v.InferOutput<typeof SubnetMaskSchema>

export const TestDNSAnswerRequestSchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'Gets the value that Amazon Route 53 returns in response to a DNS request for a specified record name and type. You can optionally specify the IP address of a DNS resolver, an EDNS0 client subnet IP address, and a subnet mask. ',
  ),
)

export type TestDNSAnswerRequest = v.InferOutput<typeof TestDNSAnswerRequestSchema>

export const UpdateHealthCheckRequestSchema = v.pipe(
  v.partial(
    v.object({
      HealthCheckVersion: v.intersect([
        HealthCheckVersionSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A sequential counter that Amazon Route 53 sets to <code>1</code> when you create a health check and increments by 1 each time you update settings for the health check.</p> <p>We recommend that you use <code>GetHealthCheck</code> or <code>ListHealthChecks</code> to get the current value of <code>HealthCheckVersion</code> for the health check that you want to update, and that you include that value in your <code>UpdateHealthCheck</code> request. This prevents Route 53 from overwriting an intervening update:</p> <ul> <li> <p>If the value in the <code>UpdateHealthCheck</code> request matches the value of <code>HealthCheckVersion</code> in the health check, Route 53 updates the health check with the new settings.</p> </li> <li> <p>If the value of <code>HealthCheckVersion</code> in the health check is greater, the health check was changed after you got the version number. Route 53 does not update the health check, and it returns a <code>HealthCheckVersionMismatch</code> error.</p> </li> </ul>',
          ),
        ),
      ]),
      IPAddress: v.intersect([
        IPAddressSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The IPv4 or IPv6 IP address for the endpoint that you want Amazon Route 53 to perform health checks on. If you don\'t specify a value for <code>IPAddress</code>, Route 53 sends a DNS request to resolve the domain name that you specify in <code>FullyQualifiedDomainName</code> at the interval that you specify in <code>RequestInterval</code>. Using an IP address that is returned by DNS, Route 53 then checks the health of the endpoint.</p> <p>Use one of the following formats for the value of <code>IPAddress</code>: </p> <ul> <li> <p> <b>IPv4 address</b>: four values between 0 and 255, separated by periods (.), for example, <code>192.0.2.44</code>.</p> </li> <li> <p> <b>IPv6 address</b>: eight groups of four hexadecimal values, separated by colons (:), for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>. You can also shorten IPv6 addresses as described in RFC 5952, for example, <code>2001:db8:85a3::abcd:1:2345</code>.</p> </li> </ul> <p>If the endpoint is an EC2 instance, we recommend that you create an Elastic IP address, associate it with your EC2 instance, and specify the Elastic IP address for <code>IPAddress</code>. This ensures that the IP address of your instance never changes. For more information, see the applicable documentation:</p> <ul> <li> <p>Linux: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP Addresses (EIP)</a> in the <i>Amazon EC2 User Guide for Linux Instances</i> </p> </li> <li> <p>Windows: <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/elastic-ip-addresses-eip.html">Elastic IP Addresses (EIP)</a> in the <i>Amazon EC2 User Guide for Windows Instances</i> </p> </li> </ul> <note> <p>If a health check already has a value for <code>IPAddress</code>, you can change the value. However, you can\'t update an existing health check to add or remove the value of <code>IPAddress</code>. </p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-FullyQualifiedDomainName">FullyQualifiedDomainName</a>. </p> <p>Constraints: Route 53 can\'t check the health of endpoints for which the IP address is in local, private, non-routable, or multicast ranges. For more information about IP addresses for which you can\'t create health checks, see the following documents:</p> <ul> <li> <p> <a href="https://tools.ietf.org/html/rfc5735">RFC 5735, Special Use IPv4 Addresses</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc6598">RFC 6598, IANA-Reserved IPv4 Prefix for Shared Address Space</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc5156">RFC 5156, Special-Use IPv6 Addresses</a> </p> </li> </ul>',
          ),
        ),
      ]),
      Port: v.intersect([
        PortSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>The port on the endpoint that you want Amazon Route 53 to perform health checks on.</p> <note> <p>Don't specify a value for <code>Port</code> when you specify a value for <code>Type</code> of <code>CLOUDWATCH_METRIC</code> or <code>CALCULATED</code>.</p> </note>",
          ),
        ),
      ]),
      ResourcePath: v.intersect([
        ResourcePathSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The path that you want Amazon Route 53 to request when performing health checks. The path can be any value for which your endpoint will return an HTTP status code of 2xx or 3xx when the endpoint is healthy, for example the file /docs/route53-health-check.html. You can also include query string parameters, for example, <code>/welcome.html?language=jp&amp;login=y</code>. </p> <p>Specify this value only if you want to change it.</p>',
          ),
        ),
      ]),
      FullyQualifiedDomainName: v.intersect([
        FullyQualifiedDomainNameSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Amazon Route 53 behavior depends on whether you specify a value for <code>IPAddress</code>.</p> <note> <p>If a health check already has a value for <code>IPAddress</code>, you can change the value. However, you can't update an existing health check to add or remove the value of <code>IPAddress</code>. </p> </note> <p> <b>If you specify a value for</b> <code>IPAddress</code>:</p> <p>Route 53 sends health check requests to the specified IPv4 or IPv6 address and passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header for all health checks except TCP health checks. This is typically the fully qualified DNS name of the endpoint on which you want Route 53 to perform health checks.</p> <p>When Route 53 checks the health of an endpoint, here is how it constructs the <code>Host</code> header:</p> <ul> <li> <p>If you specify a value of <code>80</code> for <code>Port</code> and <code>HTTP</code> or <code>HTTP_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>Host</code> header.</p> </li> <li> <p>If you specify a value of <code>443</code> for <code>Port</code> and <code>HTTPS</code> or <code>HTTPS_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>Host</code> header.</p> </li> <li> <p>If you specify another value for <code>Port</code> and any value except <code>TCP</code> for <code>Type</code>, Route 53 passes <i> <code>FullyQualifiedDomainName</code>:<code>Port</code> </i> to the endpoint in the <code>Host</code> header.</p> </li> </ul> <p>If you don't specify a value for <code>FullyQualifiedDomainName</code>, Route 53 substitutes the value of <code>IPAddress</code> in the <code>Host</code> header in each of the above cases.</p> <p> <b>If you don't specify a value for</b> <code>IPAddress</code>:</p> <p>If you don't specify a value for <code>IPAddress</code>, Route 53 sends a DNS request to the domain that you specify in <code>FullyQualifiedDomainName</code> at the interval you specify in <code>RequestInterval</code>. Using an IPv4 address that is returned by DNS, Route 53 then checks the health of the endpoint.</p> <note> <p>If you don't specify a value for <code>IPAddress</code>, Route 53 uses only IPv4 to send health checks to the endpoint. If there's no resource record set with a type of A for the name that you specify for <code>FullyQualifiedDomainName</code>, the health check fails with a \"DNS resolution failed\" error.</p> </note> <p>If you want to check the health of weighted, latency, or failover resource record sets and you choose to specify the endpoint only by <code>FullyQualifiedDomainName</code>, we recommend that you create a separate health check for each endpoint. For example, create a health check for each HTTP server that is serving content for www.example.com. For the value of <code>FullyQualifiedDomainName</code>, specify the domain name of the server (such as <code>us-east-2-www.example.com</code>), not the name of the resource record sets (www.example.com).</p> <important> <p>In this configuration, if the value of <code>FullyQualifiedDomainName</code> matches the name of the resource record sets and you then associate the health check with those resource record sets, health check results will be unpredictable.</p> </important> <p>In addition, if the value of <code>Type</code> is <code>HTTP</code>, <code>HTTPS</code>, <code>HTTP_STR_MATCH</code>, or <code>HTTPS_STR_MATCH</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header, as it does when you specify a value for <code>IPAddress</code>. If the value of <code>Type</code> is <code>TCP</code>, Route 53 doesn't pass a <code>Host</code> header.</p>",
          ),
        ),
      ]),
      SearchString: v.intersect([
        SearchStringSchema,
        v.pipe(
          v.any(),
          v.description(
            "If the value of <code>Type</code> is <code>HTTP_STR_MATCH</code> or <code>HTTPS_STR_MATCH</code>, the string that you want Amazon Route 53 to search for in the response body from the specified resource. If the string appears in the response body, Route 53 considers the resource healthy. (You can't change the value of <code>Type</code> when you update a health check.)",
          ),
        ),
      ]),
      FailureThreshold: v.intersect([
        FailureThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of consecutive health checks that an endpoint must pass or fail for Amazon Route 53 to change the current status of the endpoint from unhealthy to healthy or vice versa. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Amazon Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>If you don\'t specify a value for <code>FailureThreshold</code>, the default value is three health checks.</p>',
          ),
        ),
      ]),
      Inverted: v.intersect([
        InvertedSchema,
        v.pipe(
          v.any(),
          v.description(
            'Specify whether you want Amazon Route 53 to invert the status of a health check, for example, to consider a health check unhealthy when it otherwise would be considered healthy.',
          ),
        ),
      ]),
      Disabled: v.intersect([
        DisabledSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Stops Route 53 from performing health checks. When you disable a health check, here\'s what happens:</p> <ul> <li> <p> <b>Health checks that check the health of endpoints:</b> Route 53 stops submitting requests to your application, server, or other resource.</p> </li> <li> <p> <b>Calculated health checks:</b> Route 53 stops aggregating the status of the referenced health checks.</p> </li> <li> <p> <b>Health checks that monitor CloudWatch alarms:</b> Route 53 stops monitoring the corresponding CloudWatch metrics.</p> </li> </ul> <p>After you disable a health check, Route 53 considers the status of the health check to always be healthy. If you configured DNS failover, Route 53 continues to route traffic to the corresponding resources. If you want to stop routing traffic to a resource, change the value of <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-Inverted">Inverted</a>. </p> <p>Charges for a health check still apply when the health check is disabled. For more information, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p>',
          ),
        ),
      ]),
      HealthThreshold: v.intersect([
        HealthThresholdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The number of child health checks that are associated with a <code>CALCULATED</code> health that Amazon Route 53 must consider healthy for the <code>CALCULATED</code> health check to be considered healthy. To specify the child health checks that you want to associate with a <code>CALCULATED</code> health check, use the <code>ChildHealthChecks</code> and <code>ChildHealthCheck</code> elements.</p> <p>Note the following:</p> <ul> <li> <p>If you specify a number greater than the number of child health checks, Route 53 always considers this health check to be unhealthy.</p> </li> <li> <p>If you specify <code>0</code>, Route 53 always considers this health check to be healthy.</p> </li> </ul>',
          ),
        ),
      ]),
      ChildHealthChecks: v.intersect([
        ChildHealthCheckListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains one <code>ChildHealthCheck</code> element for each health check that you want to associate with a <code>CALCULATED</code> health check.',
          ),
        ),
      ]),
      EnableSNI: v.intersect([
        EnableSNISchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Specify whether you want Amazon Route 53 to send the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>client_hello</code> message during <code>TLS</code> negotiation. This allows the endpoint to respond to <code>HTTPS</code> health check requests with the applicable SSL/TLS certificate.</p> <p>Some endpoints require that HTTPS requests include the host name in the <code>client_hello</code> message. If you don't enable SNI, the status of the health check will be SSL alert <code>handshake_failure</code>. A health check can also have that status for other reasons. If SNI is enabled and you're still getting the error, check the SSL/TLS configuration on your endpoint and confirm that your certificate is valid.</p> <p>The SSL/TLS certificate on your endpoint includes a domain name in the <code>Common Name</code> field and possibly several more in the <code>Subject Alternative Names</code> field. One of the domain names in the certificate should match the value that you specify for <code>FullyQualifiedDomainName</code>. If the endpoint responds to the <code>client_hello</code> message with a certificate that does not include the domain name that you specified in <code>FullyQualifiedDomainName</code>, a health checker will retry the handshake. In the second attempt, the health checker will omit <code>FullyQualifiedDomainName</code> from the <code>client_hello</code> message.</p>",
          ),
        ),
      ]),
      Regions: v.intersect([
        HealthCheckRegionListSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that contains one <code>Region</code> element for each region that you want Amazon Route 53 health checkers to check the specified endpoint from.',
          ),
        ),
      ]),
      AlarmIdentifier: v.intersect([
        AlarmIdentifierSchema,
        v.pipe(
          v.any(),
          v.description(
            'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
          ),
        ),
      ]),
      InsufficientDataHealthStatus: v.intersect([
        InsufficientDataHealthStatusSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>When CloudWatch has insufficient data about the metric to determine the alarm state, the status that you want Amazon Route 53 to assign to the health check:</p> <ul> <li> <p> <code>Healthy</code>: Route 53 considers the health check to be healthy.</p> </li> <li> <p> <code>Unhealthy</code>: Route 53 considers the health check to be unhealthy.</p> </li> <li> <p> <code>LastKnownStatus</code>: By default, Route 53 uses the status of the health check from the last time CloudWatch had sufficient data to determine the alarm state. For new health checks that have no last known status, the status for the health check is healthy.</p> </li> </ul>',
          ),
        ),
      ]),
      ResetElements: v.intersect([
        ResettableElementNameListSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A complex type that contains one <code>ResettableElementName</code> element for each element that you want to reset to the default value. Valid values for <code>ResettableElementName</code> include the following:</p> <ul> <li> <p> <code>ChildHealthChecks</code>: Amazon Route 53 resets <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-ChildHealthChecks">ChildHealthChecks</a> to null.</p> </li> <li> <p> <code>FullyQualifiedDomainName</code>: Route 53 resets <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-FullyQualifiedDomainName">FullyQualifiedDomainName</a>. to null.</p> </li> <li> <p> <code>Regions</code>: Route 53 resets the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-Regions">Regions</a> list to the default set of regions. </p> </li> <li> <p> <code>ResourcePath</code>: Route 53 resets <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-ResourcePath">ResourcePath</a> to null.</p> </li> </ul>',
          ),
        ),
      ]),
    }),
  ),
  v.description(
    'A complex type that contains information about a request to update a health check.',
  ),
)

export type UpdateHealthCheckRequest = v.InferOutput<typeof UpdateHealthCheckRequestSchema>

export const UpdateHostedZoneCommentRequestSchema = v.pipe(
  v.partial(
    v.object({
      Comment: v.intersect([
        ResourceDescriptionSchema,
        v.pipe(
          v.any(),
          v.description(
            "The new comment for the hosted zone. If you don't specify a value for <code>Comment</code>, Amazon Route 53 deletes the existing value of the <code>Comment</code> element, if any.",
          ),
        ),
      ]),
    }),
  ),
  v.description('A request to update the comment for a hosted zone.'),
)

export type UpdateHostedZoneCommentRequest = v.InferOutput<
  typeof UpdateHostedZoneCommentRequestSchema
>

export const UpdateTrafficPolicyCommentRequestSchema = v.pipe(
  v.object({
    Comment: v.intersect([
      TrafficPolicyCommentSchema,
      v.pipe(
        v.any(),
        v.description('The new comment for the specified traffic policy and version.'),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about the traffic policy that you want to update the comment for.',
  ),
)

export type UpdateTrafficPolicyCommentRequest = v.InferOutput<
  typeof UpdateTrafficPolicyCommentRequestSchema
>

export const UpdateTrafficPolicyInstanceRequestSchema = v.pipe(
  v.object({
    TTL: v.intersect([
      TTLSchema,
      v.pipe(
        v.any(),
        v.description(
          'The TTL that you want Amazon Route 53 to assign to all of the updated resource record sets.',
        ),
      ),
    ]),
    TrafficPolicyId: v.intersect([
      TrafficPolicyIdSchema,
      v.pipe(
        v.any(),
        v.description(
          'The ID of the traffic policy that you want Amazon Route 53 to use to update resource record sets for the specified traffic policy instance.',
        ),
      ),
    ]),
    TrafficPolicyVersion: v.intersect([
      TrafficPolicyVersionSchema,
      v.pipe(
        v.any(),
        v.description(
          'The version of the traffic policy that you want Amazon Route 53 to use to update resource record sets for the specified traffic policy instance.',
        ),
      ),
    ]),
  }),
  v.description(
    'A complex type that contains information about the resource record sets that you want to update based on a specified traffic policy instance.',
  ),
)

export type UpdateTrafficPolicyInstanceRequest = v.InferOutput<
  typeof UpdateTrafficPolicyInstanceRequestSchema
>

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

export const post20130401KeysigningkeyHostedZoneIdNameActivateHandler = defineHandler({
  param: v.object({
    HostedZoneId: v.pipe(v.string(), v.maxCodePoints(32)),
    Name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(128)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401HostedzoneIdAssociatevpcHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401CidrcollectionCidrCollectionIdHandler = defineHandler({
  param: v.object({
    CidrCollectionId: v.pipe(v.string(), v.regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/)),
  }),
  query: v.partial(
    v.object({
      nexttoken: v.pipe(v.string(), v.maxCodePoints(1024)),
      maxresults: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401CidrcollectionCidrCollectionIdHandler = defineHandler({
  param: v.object({
    CidrCollectionId: v.pipe(v.string(), v.regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const delete20130401CidrcollectionCidrCollectionIdHandler = defineHandler({
  param: v.object({
    CidrCollectionId: v.pipe(v.string(), v.regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401HostedzoneIdRrsetIndexHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401TagsResourceTypeResourceIdHandler = defineHandler({
  param: v.object({
    ResourceType: v.picklist(['healthcheck', 'hostedzone']),
    ResourceId: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401TagsResourceTypeResourceIdHandler = defineHandler({
  param: v.object({
    ResourceType: v.picklist(['healthcheck', 'hostedzone']),
    ResourceId: v.pipe(v.string(), v.maxCodePoints(64)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401CidrcollectionHandler = defineHandler({
  query: v.partial(
    v.object({
      nexttoken: v.pipe(v.string(), v.maxCodePoints(1024)),
      maxresults: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401CidrcollectionHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HealthcheckHandler = defineHandler({
  query: v.partial(
    v.object({
      marker: v.pipe(v.string(), v.maxCodePoints(64)),
      maxitems: v.string(),
      MaxItems: v.string(),
      Marker: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401HealthcheckHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HostedzoneHandler = defineHandler({
  query: v.partial(
    v.object({
      marker: v.pipe(v.string(), v.maxCodePoints(64)),
      maxitems: v.string(),
      delegationsetid: v.pipe(v.string(), v.maxCodePoints(32)),
      MaxItems: v.string(),
      Marker: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401HostedzoneHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401KeysigningkeyHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401QueryloggingconfigHandler = defineHandler({
  query: v.partial(
    v.object({
      hostedzoneid: v.pipe(v.string(), v.maxCodePoints(32)),
      nexttoken: v.pipe(v.string(), v.maxCodePoints(1024)),
      maxresults: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401QueryloggingconfigHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401DelegationsetHandler = defineHandler({
  query: v.partial(
    v.object({ marker: v.pipe(v.string(), v.maxCodePoints(64)), maxitems: v.string() }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401DelegationsetHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401TrafficpolicyHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401TrafficpolicyinstanceHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401TrafficpolicyIdHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HostedzoneIdAuthorizevpcassociationHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  query: v.partial(
    v.object({ nexttoken: v.pipe(v.string(), v.maxCodePoints(1024)), maxresults: v.string() }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401HostedzoneIdAuthorizevpcassociationHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401KeysigningkeyHostedZoneIdNameDeactivateHandler = defineHandler({
  param: v.object({
    HostedZoneId: v.pipe(v.string(), v.maxCodePoints(32)),
    Name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(128)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HealthcheckHealthCheckIdHandler = defineHandler({
  param: v.object({ HealthCheckId: v.pipe(v.string(), v.maxCodePoints(64)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401HealthcheckHealthCheckIdHandler = defineHandler({
  param: v.object({ HealthCheckId: v.pipe(v.string(), v.maxCodePoints(64)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const delete20130401HealthcheckHealthCheckIdHandler = defineHandler({
  param: v.object({ HealthCheckId: v.pipe(v.string(), v.maxCodePoints(64)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HostedzoneIdHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401HostedzoneIdHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const delete20130401HostedzoneIdHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const delete20130401KeysigningkeyHostedZoneIdNameHandler = defineHandler({
  param: v.object({
    HostedZoneId: v.pipe(v.string(), v.maxCodePoints(32)),
    Name: v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(128)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401QueryloggingconfigIdHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const delete20130401QueryloggingconfigIdHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401DelegationsetIdHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const delete20130401DelegationsetIdHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401TrafficpolicyIdVersionHandler = defineHandler({
  param: v.object({
    Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
    Version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(1000),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401TrafficpolicyIdVersionHandler = defineHandler({
  param: v.object({
    Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
    Version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(1000),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const delete20130401TrafficpolicyIdVersionHandler = defineHandler({
  param: v.object({
    Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
    Version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(1000),
    ),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401TrafficpolicyinstanceIdHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401TrafficpolicyinstanceIdHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const delete20130401TrafficpolicyinstanceIdHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401HostedzoneIdDeauthorizevpcassociationHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401HostedzoneIdDisableDnssecHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401HostedzoneIdDisassociatevpcHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401HostedzoneIdEnableDnssecHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401AccountlimitTypeHandler = defineHandler({
  param: v.object({
    Type: v.picklist([
      'MAX_HEALTH_CHECKS_BY_OWNER',
      'MAX_HOSTED_ZONES_BY_OWNER',
      'MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER',
      'MAX_REUSABLE_DELEGATION_SETS_BY_OWNER',
      'MAX_TRAFFIC_POLICIES_BY_OWNER',
    ]),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401ChangeIdHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(6500)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401CheckeriprangesHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HostedzoneIdDnssecHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401GeolocationHandler = defineHandler({
  query: v.partial(
    v.object({
      continentcode: v.pipe(v.string(), v.codePoints(2)),
      countrycode: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
      subdivisioncode: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HealthcheckcountHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HealthcheckHealthCheckIdLastfailurereasonHandler = defineHandler({
  param: v.object({ HealthCheckId: v.pipe(v.string(), v.maxCodePoints(64)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HealthcheckHealthCheckIdStatusHandler = defineHandler({
  param: v.object({ HealthCheckId: v.pipe(v.string(), v.maxCodePoints(64)) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HostedzonecountHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HostedzonelimitIdTypeHandler = defineHandler({
  param: v.object({
    Type: v.picklist(['MAX_RRSETS_BY_ZONE', 'MAX_VPCS_ASSOCIATED_BY_ZONE']),
    Id: v.pipe(v.string(), v.maxCodePoints(32)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401ReusabledelegationsetlimitIdTypeHandler = defineHandler({
  param: v.object({
    Type: v.literal('MAX_ZONES_BY_REUSABLE_DELEGATION_SET'),
    Id: v.pipe(v.string(), v.maxCodePoints(32)),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401TrafficpolicyinstancecountHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401CidrcollectionCidrCollectionIdCidrblocksHandler = defineHandler({
  param: v.object({
    CidrCollectionId: v.pipe(v.string(), v.regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/)),
  }),
  query: v.partial(
    v.object({
      location: v.pipe(
        v.string(),
        v.regex(/[0-9A-Za-z_\-]+/),
        v.minCodePoints(1),
        v.maxCodePoints(16),
      ),
      nexttoken: v.pipe(v.string(), v.maxCodePoints(1024)),
      maxresults: v.string(),
      MaxResults: v.string(),
      NextToken: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401GeolocationsHandler = defineHandler({
  query: v.partial(
    v.object({
      startcontinentcode: v.pipe(v.string(), v.codePoints(2)),
      startcountrycode: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2)),
      startsubdivisioncode: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(3)),
      maxitems: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HostedzonesbynameHandler = defineHandler({
  query: v.partial(
    v.object({
      dnsname: v.pipe(v.string(), v.maxCodePoints(1024)),
      hostedzoneid: v.pipe(v.string(), v.maxCodePoints(32)),
      maxitems: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HostedzonesbyvpcVpcidVpcregionHandler = defineHandler({
  query: v.object({
    vpcid: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('(Private hosted zones only) The ID of an Amazon VPC. '),
    ),
    vpcregion: v.picklist([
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
    ]),
    maxitems: v.optional(v.string()),
    nexttoken: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401HostedzoneIdRrsetHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.maxCodePoints(32)) }),
  query: v.partial(
    v.object({
      name: v.pipe(v.string(), v.maxCodePoints(1024)),
      type: v.picklist([
        'SOA',
        'A',
        'TXT',
        'NS',
        'CNAME',
        'MX',
        'NAPTR',
        'PTR',
        'SRV',
        'SPF',
        'AAAA',
        'CAA',
        'DS',
      ]),
      identifier: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      maxitems: v.string(),
      MaxItems: v.string(),
      StartRecordName: v.string(),
      StartRecordType: v.string(),
      StartRecordIdentifier: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const post20130401TagsResourceTypeHandler = defineHandler({
  param: v.object({ ResourceType: v.picklist(['healthcheck', 'hostedzone']) }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401TrafficpoliciesHandler = defineHandler({
  query: v.partial(
    v.object({
      trafficpolicyid: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
      maxitems: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401TrafficpolicyinstancesHandler = defineHandler({
  query: v.partial(
    v.object({
      hostedzoneid: v.pipe(v.string(), v.maxCodePoints(32)),
      trafficpolicyinstancename: v.pipe(v.string(), v.maxCodePoints(1024)),
      trafficpolicyinstancetype: v.picklist([
        'SOA',
        'A',
        'TXT',
        'NS',
        'CNAME',
        'MX',
        'NAPTR',
        'PTR',
        'SRV',
        'SPF',
        'AAAA',
        'CAA',
        'DS',
      ]),
      maxitems: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401TrafficpolicyinstancesHostedzoneIdHandler = defineHandler({
  query: v.object({
    id: v.pipe(v.string(), v.maxCodePoints(32)),
    trafficpolicyinstancename: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
    trafficpolicyinstancetype: v.optional(
      v.picklist([
        'SOA',
        'A',
        'TXT',
        'NS',
        'CNAME',
        'MX',
        'NAPTR',
        'PTR',
        'SRV',
        'SPF',
        'AAAA',
        'CAA',
        'DS',
      ]),
    ),
    maxitems: v.optional(v.string()),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401TrafficpolicyinstancesTrafficpolicyIdVersionHandler = defineHandler({
  query: v.object({
    id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)),
    version: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(1000),
    ),
    hostedzoneid: v.optional(v.pipe(v.string(), v.maxCodePoints(32))),
    trafficpolicyinstancename: v.optional(v.pipe(v.string(), v.maxCodePoints(1024))),
    trafficpolicyinstancetype: v.optional(
      v.picklist([
        'SOA',
        'A',
        'TXT',
        'NS',
        'CNAME',
        'MX',
        'NAPTR',
        'PTR',
        'SRV',
        'SPF',
        'AAAA',
        'CAA',
        'DS',
      ]),
    ),
    maxitems: v.optional(v.string()),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401TrafficpoliciesIdVersionsHandler = defineHandler({
  param: v.object({ Id: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(36)) }),
  query: v.partial(
    v.object({
      trafficpolicyversion: v.pipe(v.string(), v.maxCodePoints(4)),
      maxitems: v.string(),
    }),
  ),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})

export const get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeHandler = defineHandler({
  query: v.object({
    hostedzoneid: v.pipe(v.string(), v.maxCodePoints(32)),
    recordname: v.pipe(v.string(), v.maxCodePoints(1024)),
    recordtype: v.picklist([
      'SOA',
      'A',
      'TXT',
      'NS',
      'CNAME',
      'MX',
      'NAPTR',
      'PTR',
      'SRV',
      'SPF',
      'AAAA',
      'CAA',
      'DS',
    ]),
    resolverip: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
        ),
        v.maxCodePoints(45),
      ),
    ),
    edns0clientsubnetip: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
        ),
        v.maxCodePoints(45),
      ),
    ),
    edns0clientsubnetmask: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(3))),
  }),
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
})
