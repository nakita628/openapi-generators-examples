import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ResourceIdSchema = z.string().max(32)

export type ResourceId = z.infer<typeof ResourceIdSchema>

export const ChangeStatusSchema = z.enum(['PENDING', 'INSYNC'])

export type ChangeStatus = z.infer<typeof ChangeStatusSchema>

export const TimeStampSchema = z.iso.datetime({ offset: true })

export type TimeStamp = z.infer<typeof TimeStampSchema>

export const ResourceDescriptionSchema = z.string().max(256)

export type ResourceDescription = z.infer<typeof ResourceDescriptionSchema>

export const ChangeInfoSchema = z
  .object({
    Id: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'This element contains an ID that you use when performing a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetChange.html">GetChange</a> action to get detailed information about the change.',
        }),
    ),
    Status: z.intersection(
      ChangeStatusSchema,
      z
        .any()
        .meta({
          description:
            'The current state of the request. <code>PENDING</code> indicates that this request has not yet been applied to all Amazon Route 53 DNS servers.',
        }),
    ),
    SubmittedAt: z.intersection(
      TimeStampSchema,
      z
        .any()
        .meta({
          description:
            'The date and time that the change request was submitted in <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a> and Coordinated Universal Time (UTC). For example, the value <code>2017-03-27T17:48:16.751Z</code> represents March 27, 2017 at 17:48:16.751 UTC.',
        }),
    ),
    Comment: z
      .intersection(
        ResourceDescriptionSchema,
        z.any().meta({ description: 'A comment you can provide.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that describes change information about changes made to your hosted zone.',
  })

export type ChangeInfo = z.infer<typeof ChangeInfoSchema>

export const ActivateKeySigningKeyResponseSchema = z.object({ ChangeInfo: ChangeInfoSchema })

export type ActivateKeySigningKeyResponse = z.infer<typeof ActivateKeySigningKeyResponseSchema>

export const ConcurrentModificationSchema = z.any()

export type ConcurrentModification = z.infer<typeof ConcurrentModificationSchema>

export const NoSuchKeySigningKeySchema = z.any()

export type NoSuchKeySigningKey = z.infer<typeof NoSuchKeySigningKeySchema>

export const InvalidKeySigningKeyStatusSchema = z.any()

export type InvalidKeySigningKeyStatus = z.infer<typeof InvalidKeySigningKeyStatusSchema>

export const InvalidSigningStatusSchema = z.any()

export type InvalidSigningStatus = z.infer<typeof InvalidSigningStatusSchema>

export const InvalidKMSArnSchema = z.any()

export type InvalidKMSArn = z.infer<typeof InvalidKMSArnSchema>

export const InvalidInputSchema = z.any()

export type InvalidInput = z.infer<typeof InvalidInputSchema>

export const AssociateVPCWithHostedZoneResponseSchema = z
  .object({
    ChangeInfo: z.intersection(
      ChangeInfoSchema,
      z
        .any()
        .meta({
          description: 'A complex type that describes the changes made to your hosted zone.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response information for the <code>AssociateVPCWithHostedZone</code> request.',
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
  })

export type AssociateVPCWithHostedZoneResponse = z.infer<
  typeof AssociateVPCWithHostedZoneResponseSchema
>

export const VPCRegionSchema = z.enum([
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

export type VPCRegion = z.infer<typeof VPCRegionSchema>

export const VPCIdSchema = z
  .string()
  .max(1024)
  .meta({ description: '(Private hosted zones only) The ID of an Amazon VPC. ' })

export type VPCId = z.infer<typeof VPCIdSchema>

export const NoSuchHostedZoneSchema = z.any()

export type NoSuchHostedZone = z.infer<typeof NoSuchHostedZoneSchema>

export const NotAuthorizedExceptionSchema = z.any()

export type NotAuthorizedException = z.infer<typeof NotAuthorizedExceptionSchema>

export const InvalidVPCIdSchema = z.any()

export type InvalidVPCId = z.infer<typeof InvalidVPCIdSchema>

export const PublicZoneVPCAssociationSchema = z.any()

export type PublicZoneVPCAssociation = z.infer<typeof PublicZoneVPCAssociationSchema>

export const ConflictingDomainExistsSchema = z.any()

export type ConflictingDomainExists = z.infer<typeof ConflictingDomainExistsSchema>

export const LimitsExceededSchema = z.any()

export type LimitsExceeded = z.infer<typeof LimitsExceededSchema>

export const PriorRequestNotCompleteSchema = z.any()

export type PriorRequestNotComplete = z.infer<typeof PriorRequestNotCompleteSchema>

export const ChangeIdSchema = z.string().min(1).max(6500)

export type ChangeId = z.infer<typeof ChangeIdSchema>

export const ChangeCidrCollectionResponseSchema = z.object({
  Id: z.intersection(
    ChangeIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID that is returned by <code>ChangeCidrCollection</code>. You can use it as input to <code>GetChange</code> to see if a CIDR collection change has propagated or not.',
      }),
  ),
})

export type ChangeCidrCollectionResponse = z.infer<typeof ChangeCidrCollectionResponseSchema>

export const CidrLocationNameDefaultNotAllowedSchema = z
  .string()
  .regex(/[0-9A-Za-z_\-]+/)
  .min(1)
  .max(16)

export type CidrLocationNameDefaultNotAllowed = z.infer<
  typeof CidrLocationNameDefaultNotAllowedSchema
>

export const CidrCollectionChangeActionSchema = z.enum(['PUT', 'DELETE_IF_EXISTS'])

export type CidrCollectionChangeAction = z.infer<typeof CidrCollectionChangeActionSchema>

export const CidrSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(1)
  .max(50)

export type Cidr = z.infer<typeof CidrSchema>

export const CidrListSchema = z.array(z.intersection(CidrSchema, z.any())).min(1).max(1000)

export type CidrList = z.infer<typeof CidrListSchema>

export const CidrCollectionChangeSchema = z
  .object({
    LocationName: z.intersection(
      CidrLocationNameDefaultNotAllowedSchema,
      z
        .any()
        .meta({ description: 'Name of the location that is associated with the CIDR collection.' }),
    ),
    Action: z.intersection(
      CidrCollectionChangeActionSchema,
      z.any().meta({ description: 'CIDR collection change action. ' }),
    ),
    CidrList: z.intersection(CidrListSchema, z.any().meta({ description: 'List of CIDR blocks.' })),
  })
  .meta({
    description: 'A complex type that contains information about the CIDR collection change.',
  })

export type CidrCollectionChange = z.infer<typeof CidrCollectionChangeSchema>

export const NoSuchCidrCollectionExceptionSchema = z.any()

export type NoSuchCidrCollectionException = z.infer<typeof NoSuchCidrCollectionExceptionSchema>

export const CidrCollectionVersionMismatchExceptionSchema = z.any()

export type CidrCollectionVersionMismatchException = z.infer<
  typeof CidrCollectionVersionMismatchExceptionSchema
>

export const CidrBlockInUseExceptionSchema = z.any()

export type CidrBlockInUseException = z.infer<typeof CidrBlockInUseExceptionSchema>

export const ChangeResourceRecordSetsResponseSchema = z
  .object({
    ChangeInfo: z.intersection(
      ChangeInfoSchema,
      z
        .any()
        .meta({
          description:
            '<p>A complex type that contains information about changes made to your hosted zone.</p> <p>This element contains an ID that you use when performing a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetChange.html">GetChange</a> action to get detailed information about the change.</p>',
        }),
    ),
  })
  .meta({
    description: 'A complex type containing the response for the request.',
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
  })

export type ChangeResourceRecordSetsResponse = z.infer<
  typeof ChangeResourceRecordSetsResponseSchema
>

export const ChangeActionSchema = z.enum(['CREATE', 'DELETE', 'UPSERT'])

export type ChangeAction = z.infer<typeof ChangeActionSchema>

export const DNSNameSchema = z.string().max(1024)

export type DNSName = z.infer<typeof DNSNameSchema>

export const RRTypeSchema = z.enum([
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

export type RRType = z.infer<typeof RRTypeSchema>

export const ResourceRecordSetIdentifierSchema = z.string().min(1).max(128)

export type ResourceRecordSetIdentifier = z.infer<typeof ResourceRecordSetIdentifierSchema>

export const ResourceRecordSetWeightSchema = z.int().min(0).max(255)

export type ResourceRecordSetWeight = z.infer<typeof ResourceRecordSetWeightSchema>

export const ResourceRecordSetRegionSchema = z.enum([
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

export type ResourceRecordSetRegion = z.infer<typeof ResourceRecordSetRegionSchema>

export const GeoLocationContinentCodeSchema = z.string().length(2)

export type GeoLocationContinentCode = z.infer<typeof GeoLocationContinentCodeSchema>

export const GeoLocationCountryCodeSchema = z.string().min(1).max(2)

export type GeoLocationCountryCode = z.infer<typeof GeoLocationCountryCodeSchema>

export const GeoLocationSubdivisionCodeSchema = z.string().min(1).max(3)

export type GeoLocationSubdivisionCode = z.infer<typeof GeoLocationSubdivisionCodeSchema>

export const GeoLocationSchema = z
  .object({
    ContinentCode: z
      .intersection(
        GeoLocationContinentCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The two-letter code for the continent.</p> <p>Amazon Route 53 supports the following continent codes:</p> <ul> <li> <p> <b>AF</b>: Africa</p> </li> <li> <p> <b>AN</b>: Antarctica</p> </li> <li> <p> <b>AS</b>: Asia</p> </li> <li> <p> <b>EU</b>: Europe</p> </li> <li> <p> <b>OC</b>: Oceania</p> </li> <li> <p> <b>NA</b>: North America</p> </li> <li> <p> <b>SA</b>: South America</p> </li> </ul> <p>Constraint: Specifying <code>ContinentCode</code> with either <code>CountryCode</code> or <code>SubdivisionCode</code> returns an <code>InvalidInput</code> error.</p>',
          }),
      )
      .exactOptional(),
    CountryCode: z
      .intersection(
        GeoLocationCountryCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>For geolocation resource record sets, the two-letter code for a country.</p> <p>Amazon Route 53 uses the two-letter country codes that are specified in <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO standard 3166-1 alpha-2</a>.</p>',
          }),
      )
      .exactOptional(),
    SubdivisionCode: z
      .intersection(
        GeoLocationSubdivisionCodeSchema,
        z
          .any()
          .meta({
            description:
              '<p>For geolocation resource record sets, the two-letter code for a state of the United States. Route 53 doesn\'t support any other values for <code>SubdivisionCode</code>. For a list of state abbreviations, see <a href="https://pe.usps.com/text/pub28/28apb.htm">Appendix B: Two–Letter State and Possession Abbreviations</a> on the United States Postal Service website. </p> <p>If you specify <code>subdivisioncode</code>, you must also specify <code>US</code> for <code>CountryCode</code>. </p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains information about a geographic location.' })

export type GeoLocation = z.infer<typeof GeoLocationSchema>

export const ResourceRecordSetFailoverSchema = z.enum(['PRIMARY', 'SECONDARY'])

export type ResourceRecordSetFailover = z.infer<typeof ResourceRecordSetFailoverSchema>

export const ResourceRecordSetMultiValueAnswerSchema = z.boolean()

export type ResourceRecordSetMultiValueAnswer = z.infer<
  typeof ResourceRecordSetMultiValueAnswerSchema
>

export const TTLSchema = z.int().min(0).max(2147483647)

export type TTL = z.infer<typeof TTLSchema>

export const RDataSchema = z.string().max(4000)

export type RData = z.infer<typeof RDataSchema>

export const ResourceRecordSchema = z
  .object({
    Value: z.intersection(
      RDataSchema,
      z
        .any()
        .meta({
          description:
            '<p>The current or new DNS record value, not to exceed 4,000 characters. In the case of a <code>DELETE</code> action, if the current value does not match the actual value, an error is returned. For descriptions about how to format <code>Value</code> for different record types, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html">Supported DNS Resource Record Types</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>You can specify more than one value for all record types except <code>CNAME</code> and <code>SOA</code>. </p> <note> <p>If you\'re creating an alias resource record set, omit <code>Value</code>.</p> </note>',
        }),
    ),
  })
  .meta({
    description:
      "<p>Information specific to the resource record.</p> <note> <p>If you're creating an alias resource record set, omit <code>ResourceRecord</code>.</p> </note>",
  })

export type ResourceRecord = z.infer<typeof ResourceRecordSchema>

export const ResourceRecordsSchema = z.array(z.intersection(ResourceRecordSchema, z.any())).min(1)

export type ResourceRecords = z.infer<typeof ResourceRecordsSchema>

export const AliasHealthEnabledSchema = z.boolean()

export type AliasHealthEnabled = z.infer<typeof AliasHealthEnabledSchema>

export const AliasTargetSchema = z
  .object({
    HostedZoneId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            '<p> <i>Alias resource records sets only</i>: The value used depends on where you want to route traffic:</p> <dl> <dt>Amazon API Gateway custom regional APIs and edge-optimized APIs</dt> <dd> <p>Specify the hosted zone ID for your API. You can get the applicable value using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/apigateway/get-domain-names.html">get-domain-names</a>:</p> <ul> <li> <p>For regional APIs, specify the value of <code>regionalHostedZoneId</code>.</p> </li> <li> <p>For edge-optimized APIs, specify the value of <code>distributionHostedZoneId</code>.</p> </li> </ul> </dd> <dt>Amazon Virtual Private Cloud interface VPC endpoint</dt> <dd> <p>Specify the hosted zone ID for your interface endpoint. You can get the value of <code>HostedZoneId</code> using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpc-endpoints.html">describe-vpc-endpoints</a>.</p> </dd> <dt>CloudFront distribution</dt> <dd> <p>Specify <code>Z2FDTNDATAQYW2</code>.</p> <note> <p>Alias resource record sets for CloudFront can\'t be created in a private zone.</p> </note> </dd> <dt>Elastic Beanstalk environment</dt> <dd> <p>Specify the hosted zone ID for the region that you created the environment in. The environment must have a regionalized subdomain. For a list of regions and the corresponding hosted zone IDs, see <a href="https://docs.aws.amazon.com/general/latest/gr/elasticbeanstalk.html">Elastic Beanstalk endpoints and quotas</a> in the the <i>Amazon Web Services General Reference</i>.</p> </dd> <dt>ELB load balancer</dt> <dd> <p>Specify the value of the hosted zone ID for the load balancer. Use the following methods to get the hosted zone ID:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/general/latest/gr/elb.html">Elastic Load Balancing endpoints and quotas</a> topic in the <i>Amazon Web Services General Reference</i>: Use the value that corresponds with the region that you created your load balancer in. Note that there are separate columns for Application and Classic Load Balancers and for Network Load Balancers.</p> </li> <li> <p> <b>Amazon Web Services Management Console</b>: Go to the Amazon EC2 page, choose <b>Load Balancers</b> in the navigation pane, select the load balancer, and get the value of the <b>Hosted zone</b> field on the <b>Description</b> tab.</p> </li> <li> <p> <b>Elastic Load Balancing API</b>: Use <code>DescribeLoadBalancers</code> to get the applicable value. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: Use <a href="https://docs.aws.amazon.com/elasticloadbalancing/2012-06-01/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> to get the value of <code>CanonicalHostedZoneNameId</code>.</p> </li> <li> <p>Application and Network Load Balancers: Use <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> to get the value of <code>CanonicalHostedZoneId</code>.</p> </li> </ul> </li> <li> <p> <b>CLI</b>: Use <code>describe-load-balancers</code> to get the applicable value. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: Use <a href="http://docs.aws.amazon.com/cli/latest/reference/elb/describe-load-balancers.html">describe-load-balancers</a> to get the value of <code>CanonicalHostedZoneNameId</code>.</p> </li> <li> <p>Application and Network Load Balancers: Use <a href="http://docs.aws.amazon.com/cli/latest/reference/elbv2/describe-load-balancers.html">describe-load-balancers</a> to get the value of <code>CanonicalHostedZoneId</code>.</p> </li> </ul> </li> </ul> </dd> <dt>Global Accelerator accelerator</dt> <dd> <p>Specify <code>Z2BJ6XQ5FK7U4H</code>.</p> </dd> <dt>An Amazon S3 bucket configured as a static website</dt> <dd> <p>Specify the hosted zone ID for the region that you created the bucket in. For more information about valid values, see the table <a href="https://docs.aws.amazon.com/general/latest/gr/s3.html#s3_website_region_endpoints">Amazon S3 Website Endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p> </dd> <dt>Another Route 53 resource record set in your hosted zone</dt> <dd> <p>Specify the hosted zone ID of your hosted zone. (An alias resource record set can\'t reference a resource record set in a different hosted zone.)</p> </dd> </dl>',
        }),
    ),
    DNSName: z.intersection(
      DNSNameSchema,
      z
        .any()
        .meta({
          description:
            '<p> <i>Alias resource record sets only:</i> The value that you specify depends on where you want to route queries:</p> <dl> <dt>Amazon API Gateway custom regional APIs and edge-optimized APIs</dt> <dd> <p>Specify the applicable domain name for your API. You can get the applicable value using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/apigateway/get-domain-names.html">get-domain-names</a>:</p> <ul> <li> <p>For regional APIs, specify the value of <code>regionalDomainName</code>.</p> </li> <li> <p>For edge-optimized APIs, specify the value of <code>distributionDomainName</code>. This is the name of the associated CloudFront distribution, such as <code>da1b2c3d4e5.cloudfront.net</code>.</p> </li> </ul> <note> <p>The name of the record that you\'re creating must match a custom domain name for your API, such as <code>api.example.com</code>.</p> </note> </dd> <dt>Amazon Virtual Private Cloud interface VPC endpoint</dt> <dd> <p>Enter the API endpoint for the interface endpoint, such as <code>vpce-123456789abcdef01-example-us-east-1a.elasticloadbalancing.us-east-1.vpce.amazonaws.com</code>. For edge-optimized APIs, this is the domain name for the corresponding CloudFront distribution. You can get the value of <code>DnsName</code> using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpc-endpoints.html">describe-vpc-endpoints</a>.</p> </dd> <dt>CloudFront distribution</dt> <dd> <p>Specify the domain name that CloudFront assigned when you created your distribution.</p> <p>Your CloudFront distribution must include an alternate domain name that matches the name of the resource record set. For example, if the name of the resource record set is <i>acme.example.com</i>, your CloudFront distribution must include <i>acme.example.com</i> as one of the alternate domain names. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/CNAMEs.html">Using Alternate Domain Names (CNAMEs)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>You can\'t create a resource record set in a private hosted zone to route traffic to a CloudFront distribution.</p> <note> <p>For failover alias records, you can\'t specify a CloudFront distribution for both the primary and secondary records. A distribution must include an alternate domain name that matches the name of the record. However, the primary and secondary records have the same name, and you can\'t include the same alternate domain name in more than one distribution. </p> </note> </dd> <dt>Elastic Beanstalk environment</dt> <dd> <p>If the domain name for your Elastic Beanstalk environment includes the region that you deployed the environment in, you can create an alias record that routes traffic to the environment. For example, the domain name <code>my-environment.<i>us-west-2</i>.elasticbeanstalk.com</code> is a regionalized domain name. </p> <important> <p>For environments that were created before early 2016, the domain name doesn\'t include the region. To route traffic to these environments, you must create a CNAME record instead of an alias record. Note that you can\'t create a CNAME record for the root domain name. For example, if your domain name is example.com, you can create a record that routes traffic for acme.example.com to your Elastic Beanstalk environment, but you can\'t create a record that routes traffic for example.com to your Elastic Beanstalk environment.</p> </important> <p>For Elastic Beanstalk environments that have regionalized subdomains, specify the <code>CNAME</code> attribute for the environment. You can use the following methods to get the value of the CNAME attribute:</p> <ul> <li> <p> <i>Amazon Web Services Management Console</i>: For information about how to get the value by using the console, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/customdomains.html">Using Custom Domains with Elastic Beanstalk</a> in the <i>Elastic Beanstalk Developer Guide</i>.</p> </li> <li> <p> <i>Elastic Beanstalk API</i>: Use the <code>DescribeEnvironments</code> action to get the value of the <code>CNAME</code> attribute. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/api/API_DescribeEnvironments.html">DescribeEnvironments</a> in the <i>Elastic Beanstalk API Reference</i>.</p> </li> <li> <p> <i>CLI</i>: Use the <code>describe-environments</code> command to get the value of the <code>CNAME</code> attribute. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/reference/elasticbeanstalk/describe-environments.html">describe-environments</a> in the <i>CLI Command Reference</i>.</p> </li> </ul> </dd> <dt>ELB load balancer</dt> <dd> <p>Specify the DNS name that is associated with the load balancer. Get the DNS name by using the Amazon Web Services Management Console, the ELB API, or the CLI. </p> <ul> <li> <p> <b>Amazon Web Services Management Console</b>: Go to the EC2 page, choose <b>Load Balancers</b> in the navigation pane, choose the load balancer, choose the <b>Description</b> tab, and get the value of the <b>DNS name</b> field. </p> <p>If you\'re routing traffic to a Classic Load Balancer, get the value that begins with <b>dualstack</b>. If you\'re routing traffic to another type of load balancer, get the value that applies to the record type, A or AAAA.</p> </li> <li> <p> <b>Elastic Load Balancing API</b>: Use <code>DescribeLoadBalancers</code> to get the value of <code>DNSName</code>. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: <a href="https://docs.aws.amazon.com/elasticloadbalancing/2012-06-01/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> </p> </li> <li> <p>Application and Network Load Balancers: <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> </p> </li> </ul> </li> <li> <p> <b>CLI</b>: Use <code>describe-load-balancers</code> to get the value of <code>DNSName</code>. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: <a href="http://docs.aws.amazon.com/cli/latest/reference/elb/describe-load-balancers.html">describe-load-balancers</a> </p> </li> <li> <p>Application and Network Load Balancers: <a href="http://docs.aws.amazon.com/cli/latest/reference/elbv2/describe-load-balancers.html">describe-load-balancers</a> </p> </li> </ul> </li> </ul> </dd> <dt>Global Accelerator accelerator</dt> <dd> <p>Specify the DNS name for your accelerator:</p> <ul> <li> <p> <b>Global Accelerator API:</b> To get the DNS name, use <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_DescribeAccelerator.html">DescribeAccelerator</a>.</p> </li> <li> <p> <b>CLI:</b> To get the DNS name, use <a href="https://docs.aws.amazon.com/cli/latest/reference/globalaccelerator/describe-accelerator.html">describe-accelerator</a>.</p> </li> </ul> </dd> <dt>Amazon S3 bucket that is configured as a static website</dt> <dd> <p>Specify the domain name of the Amazon S3 website endpoint that you created the bucket in, for example, <code>s3-website.us-east-2.amazonaws.com</code>. For more information about valid values, see the table <a href="https://docs.aws.amazon.com/general/latest/gr/s3.html#s3_website_region_endpoints">Amazon S3 Website Endpoints</a> in the <i>Amazon Web Services General Reference</i>. For more information about using S3 buckets for websites, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/getting-started.html">Getting Started with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide.</i> </p> </dd> <dt>Another Route 53 resource record set</dt> <dd> <p>Specify the value of the <code>Name</code> element for a resource record set in the current hosted zone.</p> <note> <p>If you\'re creating an alias record that has the same name as the hosted zone (known as the zone apex), you can\'t specify the domain name for a record for which the value of <code>Type</code> is <code>CNAME</code>. This is because the alias record must have the same type as the record that you\'re routing traffic to, and creating a CNAME record for the zone apex isn\'t supported even for an alias record.</p> </note> </dd> </dl>',
        }),
    ),
    EvaluateTargetHealth: z.intersection(
      AliasHealthEnabledSchema,
      z
        .any()
        .meta({
          description:
            '<p> <i>Applies only to alias, failover alias, geolocation alias, latency alias, and weighted alias resource record sets:</i> When <code>EvaluateTargetHealth</code> is <code>true</code>, an alias resource record set inherits the health of the referenced Amazon Web Services resource, such as an ELB load balancer or another resource record set in the hosted zone.</p> <p>Note the following:</p> <dl> <dt>CloudFront distributions</dt> <dd> <p>You can\'t set <code>EvaluateTargetHealth</code> to <code>true</code> when the alias target is a CloudFront distribution.</p> </dd> <dt>Elastic Beanstalk environments that have regionalized subdomains</dt> <dd> <p>If you specify an Elastic Beanstalk environment in <code>DNSName</code> and the environment contains an ELB load balancer, Elastic Load Balancing routes queries only to the healthy Amazon EC2 instances that are registered with the load balancer. (An environment automatically contains an ELB load balancer if it includes more than one Amazon EC2 instance.) If you set <code>EvaluateTargetHealth</code> to <code>true</code> and either no Amazon EC2 instances are healthy or the load balancer itself is unhealthy, Route 53 routes queries to other available resources that are healthy, if any. </p> <p>If the environment contains a single Amazon EC2 instance, there are no special requirements.</p> </dd> <dt>ELB load balancers</dt> <dd> <p>Health checking behavior depends on the type of load balancer:</p> <ul> <li> <p> <b>Classic Load Balancers</b>: If you specify an ELB Classic Load Balancer in <code>DNSName</code>, Elastic Load Balancing routes queries only to the healthy Amazon EC2 instances that are registered with the load balancer. If you set <code>EvaluateTargetHealth</code> to <code>true</code> and either no EC2 instances are healthy or the load balancer itself is unhealthy, Route 53 routes queries to other resources.</p> </li> <li> <p> <b>Application and Network Load Balancers</b>: If you specify an ELB Application or Network Load Balancer and you set <code>EvaluateTargetHealth</code> to <code>true</code>, Route 53 routes queries to the load balancer based on the health of the target groups that are associated with the load balancer:</p> <ul> <li> <p>For an Application or Network Load Balancer to be considered healthy, every target group that contains targets must contain at least one healthy target. If any target group contains only unhealthy targets, the load balancer is considered unhealthy, and Route 53 routes queries to other resources.</p> </li> <li> <p>A target group that has no registered targets is considered unhealthy.</p> </li> </ul> </li> </ul> <note> <p>When you create a load balancer, you configure settings for Elastic Load Balancing health checks; they\'re not Route 53 health checks, but they perform a similar function. Do not create Route 53 health checks for the EC2 instances that you register with an ELB load balancer. </p> </note> </dd> <dt>S3 buckets</dt> <dd> <p>There are no special requirements for setting <code>EvaluateTargetHealth</code> to <code>true</code> when the alias target is an S3 bucket.</p> </dd> <dt>Other records in the same hosted zone</dt> <dd> <p>If the Amazon Web Services resource that you specify in <code>DNSName</code> is a record or a group of records (for example, a group of weighted records) but is not another alias record, we recommend that you associate a health check with all of the records in the alias target. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-complex-configs.html#dns-failover-complex-configs-hc-omitting">What Happens When You Omit Health Checks?</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </dd> </dl> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html">Amazon Route 53 Health Checks and DNS Failover</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
        }),
    ),
  })
  .meta({
    description:
      '<p> <i>Alias resource record sets only:</i> Information about the Amazon Web Services resource, such as a CloudFront distribution or an Amazon S3 bucket, that you want to route traffic to.</p> <p>When creating resource record sets for a private hosted zone, note the following:</p> <ul> <li> <p>For information about creating failover resource record sets in a private hosted zone, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a>.</p> </li> </ul>',
  })

export type AliasTarget = z.infer<typeof AliasTargetSchema>

export const HealthCheckIdSchema = z.string().max(64)

export type HealthCheckId = z.infer<typeof HealthCheckIdSchema>

export const TrafficPolicyInstanceIdSchema = z.string().min(1).max(36)

export type TrafficPolicyInstanceId = z.infer<typeof TrafficPolicyInstanceIdSchema>

export const UUIDSchema = z.string().regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/)

export type UUID = z.infer<typeof UUIDSchema>

export const CidrLocationNameDefaultAllowedSchema = z
  .string()
  .regex(/[0-9A-Za-z_\-\*]+/)
  .min(1)
  .max(16)

export type CidrLocationNameDefaultAllowed = z.infer<typeof CidrLocationNameDefaultAllowedSchema>

export const CidrRoutingConfigSchema = z
  .object({
    CollectionId: z.intersection(
      UUIDSchema,
      z.any().meta({ description: 'The CIDR collection ID.' }),
    ),
    LocationName: z.intersection(
      CidrLocationNameDefaultAllowedSchema,
      z.any().meta({ description: 'The CIDR collection location name.' }),
    ),
  })
  .meta({
    description:
      '<p>The object that is specified in resource record set object when you are linking a resource record set to a CIDR location.</p> <p>A <code>LocationName</code> with an asterisk “*” can be used to create a default CIDR record. <code>CollectionId</code> is still required for default record.</p>',
  })

export type CidrRoutingConfig = z.infer<typeof CidrRoutingConfigSchema>

export const ResourceRecordSetSchema = z
  .object({
    Name: z.intersection(
      DNSNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>For <code>ChangeResourceRecordSets</code> requests, the name of the record that you want to create, update, or delete. For <code>ListResourceRecordSets</code> responses, the name of a record in the specified hosted zone.</p> <p> <b>ChangeResourceRecordSets Only</b> </p> <p>Enter a fully qualified domain name, for example, <code>www.example.com</code>. You can optionally include a trailing dot. If you omit the trailing dot, Amazon Route 53 assumes that the domain name that you specify is fully qualified. This means that Route 53 treats <code>www.example.com</code> (without a trailing dot) and <code>www.example.com.</code> (with a trailing dot) as identical.</p> <p>For information about how to specify characters other than <code>a-z</code>, <code>0-9</code>, and <code>-</code> (hyphen) and how to specify internationalized domain names, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html\">DNS Domain Name Format</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>You can use the asterisk (*) wildcard to replace the leftmost label in a domain name, for example, <code>*.example.com</code>. Note the following:</p> <ul> <li> <p>The * must replace the entire label. For example, you can't specify <code>*prod.example.com</code> or <code>prod*.example.com</code>.</p> </li> <li> <p>The * can't replace any of the middle labels, for example, marketing.*.example.com.</p> </li> <li> <p>If you include * in any position other than the leftmost label in a domain name, DNS treats it as an * character (ASCII 42), not as a wildcard.</p> <important> <p>You can't use the * wildcard for resource records sets that have a type of NS.</p> </important> </li> </ul> <p>You can use the * wildcard as the leftmost label in a domain name, for example, <code>*.example.com</code>. You can't use an * for one of the middle labels, for example, <code>marketing.*.example.com</code>. In addition, the * must replace the entire label; for example, you can't specify <code>prod*.example.com</code>.</p>",
        }),
    ),
    Type: z.intersection(
      RRTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The DNS record type. For information about different record types and how data is encoded for them, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html">Supported DNS Resource Record Types</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Valid values for basic resource record sets: <code>A</code> | <code>AAAA</code> | <code>CAA</code> | <code>CNAME</code> | <code>DS</code> |<code>MX</code> | <code>NAPTR</code> | <code>NS</code> | <code>PTR</code> | <code>SOA</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code> </p> <p>Values for weighted, latency, geolocation, and failover resource record sets: <code>A</code> | <code>AAAA</code> | <code>CAA</code> | <code>CNAME</code> | <code>MX</code> | <code>NAPTR</code> | <code>PTR</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code>. When creating a group of weighted, latency, geolocation, or failover resource record sets, specify the same value for all of the resource record sets in the group.</p> <p>Valid values for multivalue answer resource record sets: <code>A</code> | <code>AAAA</code> | <code>MX</code> | <code>NAPTR</code> | <code>PTR</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code> </p> <note> <p>SPF records were formerly used to verify the identity of the sender of email messages. However, we no longer recommend that you create resource record sets for which the value of <code>Type</code> is <code>SPF</code>. RFC 7208, <i>Sender Policy Framework (SPF) for Authorizing Use of Domains in Email, Version 1</i>, has been updated to say, "...[I]ts existence and mechanism defined in [RFC4408] have led to some interoperability issues. Accordingly, its use is no longer appropriate for SPF version 1; implementations are not to use it." In RFC 7208, see section 14.1, <a href="http://tools.ietf.org/html/rfc7208#section-14.1">The SPF DNS Record Type</a>.</p> </note> <p>Values for alias resource record sets:</p> <ul> <li> <p> <b>Amazon API Gateway custom regional APIs and edge-optimized APIs:</b> <code>A</code> </p> </li> <li> <p> <b>CloudFront distributions:</b> <code>A</code> </p> <p>If IPv6 is enabled for the distribution, create two resource record sets to route traffic to your distribution, one with a value of <code>A</code> and one with a value of <code>AAAA</code>. </p> </li> <li> <p> <b>Amazon API Gateway environment that has a regionalized subdomain</b>: <code>A</code> </p> </li> <li> <p> <b>ELB load balancers:</b> <code>A</code> | <code>AAAA</code> </p> </li> <li> <p> <b>Amazon S3 buckets:</b> <code>A</code> </p> </li> <li> <p> <b>Amazon Virtual Private Cloud interface VPC endpoints</b> <code>A</code> </p> </li> <li> <p> <b>Another resource record set in this hosted zone:</b> Specify the type of the resource record set that you\'re creating the alias for. All values are supported except <code>NS</code> and <code>SOA</code>.</p> <note> <p>If you\'re creating an alias record that has the same name as the hosted zone (known as the zone apex), you can\'t route traffic to a record for which the value of <code>Type</code> is <code>CNAME</code>. This is because the alias record must have the same type as the record you\'re routing traffic to, and creating a CNAME record for the zone apex isn\'t supported even for an alias record.</p> </note> </li> </ul>',
        }),
    ),
    SetIdentifier: z
      .intersection(
        ResourceRecordSetIdentifierSchema,
        z
          .any()
          .meta({
            description:
              '<p> <i>Resource record sets that have a routing policy other than simple:</i> An identifier that differentiates among multiple resource record sets that have the same combination of name and type, such as multiple weighted resource record sets named acme.example.com that have a type of A. In a group of resource record sets that have the same name and type, the value of <code>SetIdentifier</code> must be unique for each resource record set. </p> <p>For information about routing policies, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html">Choosing a Routing Policy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Weight: z
      .intersection(
        ResourceRecordSetWeightSchema,
        z
          .any()
          .meta({
            description:
              '<p> <i>Weighted resource record sets only:</i> Among resource record sets that have the same combination of DNS name and type, a value that determines the proportion of DNS queries that Amazon Route 53 responds to using the current resource record set. Route 53 calculates the sum of the weights for the resource record sets that have the same combination of DNS name and type. Route 53 then responds to queries based on the ratio of a resource\'s weight to the total. Note the following:</p> <ul> <li> <p>You must specify a value for the <code>Weight</code> element for every weighted resource record set.</p> </li> <li> <p>You can only specify one <code>ResourceRecord</code> per weighted resource record set.</p> </li> <li> <p>You can\'t create latency, failover, or geolocation resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as weighted resource record sets.</p> </li> <li> <p>You can create a maximum of 100 weighted resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements.</p> </li> <li> <p>For weighted (but not weighted alias) resource record sets, if you set <code>Weight</code> to <code>0</code> for a resource record set, Route 53 never responds to queries with the applicable value for that resource record set. However, if you set <code>Weight</code> to <code>0</code> for all resource record sets that have the same combination of DNS name and type, traffic is routed to all resources with equal probability.</p> <p>The effect of setting <code>Weight</code> to <code>0</code> is different when you associate health checks with weighted resource record sets. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-configuring-options.html">Options for Configuring Route 53 Active-Active and Active-Passive Failover</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Region: z
      .intersection(
        ResourceRecordSetRegionSchema,
        z
          .any()
          .meta({
            description:
              "<p> <i>Latency-based resource record sets only:</i> The Amazon EC2 Region where you created the resource that this resource record set refers to. The resource typically is an Amazon Web Services resource, such as an EC2 instance or an ELB load balancer, and is referred to by an IP address or a DNS domain name, depending on the record type.</p> <p>When Amazon Route 53 receives a DNS query for a domain name and type for which you have created latency resource record sets, Route 53 selects the latency resource record set that has the lowest latency between the end user and the associated Amazon EC2 Region. Route 53 then returns the value that is associated with the selected resource record set.</p> <p>Note the following:</p> <ul> <li> <p>You can only specify one <code>ResourceRecord</code> per latency resource record set.</p> </li> <li> <p>You can only create one latency resource record set for each Amazon EC2 Region.</p> </li> <li> <p>You aren't required to create latency resource record sets for all Amazon EC2 Regions. Route 53 will choose the region with the best latency from among the regions that you create latency resource record sets for.</p> </li> <li> <p>You can't create non-latency resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as latency resource record sets.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    GeoLocation: z
      .intersection(
        GeoLocationSchema,
        z
          .any()
          .meta({
            description:
              "<p> <i>Geolocation resource record sets only:</i> A complex type that lets you control how Amazon Route 53 responds to DNS queries based on the geographic origin of the query. For example, if you want all queries from Africa to be routed to a web server with an IP address of <code>192.0.2.111</code>, create a resource record set with a <code>Type</code> of <code>A</code> and a <code>ContinentCode</code> of <code>AF</code>.</p> <note> <p>Although creating geolocation and geolocation alias resource record sets in a private hosted zone is allowed, it's not supported.</p> </note> <p>If you create separate resource record sets for overlapping geographic regions (for example, one resource record set for a continent and one for a country on the same continent), priority goes to the smallest geographic region. This allows you to route most queries for a continent to one resource and to route queries for a country on that continent to a different resource.</p> <p>You can't create two geolocation resource record sets that specify the same geographic location.</p> <p>The value <code>*</code> in the <code>CountryCode</code> element matches all geographic locations that aren't specified in other geolocation resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements.</p> <important> <p>Geolocation works by mapping IP addresses to locations. However, some IP addresses aren't mapped to geographic locations, so even if you create geolocation resource record sets that cover all seven continents, Route 53 will receive some DNS queries from locations that it can't identify. We recommend that you create a resource record set for which the value of <code>CountryCode</code> is <code>*</code>. Two groups of queries are routed to the resource that you specify in this record: queries that come from locations for which you haven't created geolocation resource record sets and queries from IP addresses that aren't mapped to a location. If you don't create a <code>*</code> resource record set, Route 53 returns a \"no answer\" response for queries from those locations.</p> </important> <p>You can't create non-geolocation resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as geolocation resource record sets.</p>",
          }),
      )
      .exactOptional(),
    Failover: z
      .intersection(
        ResourceRecordSetFailoverSchema,
        z
          .any()
          .meta({
            description:
              '<p> <i>Failover resource record sets only:</i> To configure failover, you add the <code>Failover</code> element to two resource record sets. For one resource record set, you specify <code>PRIMARY</code> as the value for <code>Failover</code>; for the other resource record set, you specify <code>SECONDARY</code>. In addition, you include the <code>HealthCheckId</code> element and specify the health check that you want Amazon Route 53 to perform for each resource record set.</p> <p>Except where noted, the following failover behaviors assume that you have included the <code>HealthCheckId</code> element in both resource record sets:</p> <ul> <li> <p>When the primary resource record set is healthy, Route 53 responds to DNS queries with the applicable value from the primary resource record set regardless of the health of the secondary resource record set.</p> </li> <li> <p>When the primary resource record set is unhealthy and the secondary resource record set is healthy, Route 53 responds to DNS queries with the applicable value from the secondary resource record set.</p> </li> <li> <p>When the secondary resource record set is unhealthy, Route 53 responds to DNS queries with the applicable value from the primary resource record set regardless of the health of the primary resource record set.</p> </li> <li> <p>If you omit the <code>HealthCheckId</code> element for the secondary resource record set, and if the primary resource record set is unhealthy, Route 53 always responds to DNS queries with the applicable value from the secondary resource record set. This is true regardless of the health of the associated endpoint.</p> </li> </ul> <p>You can\'t create non-failover resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as failover resource record sets.</p> <p>For failover alias resource record sets, you must also include the <code>EvaluateTargetHealth</code> element and set the value to true.</p> <p>For more information about configuring failover for Route 53, see the following topics in the <i>Amazon Route 53 Developer Guide</i>: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html">Route 53 Health Checks and DNS Failover</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    MultiValueAnswer: z
      .intersection(
        ResourceRecordSetMultiValueAnswerSchema,
        z
          .any()
          .meta({
            description:
              "<p> <i>Multivalue answer resource record sets only</i>: To route traffic approximately randomly to multiple resources, such as web servers, create one multivalue answer record for each resource and specify <code>true</code> for <code>MultiValueAnswer</code>. Note the following:</p> <ul> <li> <p>If you associate a health check with a multivalue answer resource record set, Amazon Route 53 responds to DNS queries with the corresponding IP address only when the health check is healthy.</p> </li> <li> <p>If you don't associate a health check with a multivalue answer record, Route 53 always considers the record to be healthy.</p> </li> <li> <p>Route 53 responds to DNS queries with up to eight healthy records; if you have eight or fewer healthy records, Route 53 responds to all DNS queries with all the healthy records.</p> </li> <li> <p>If you have more than eight healthy records, Route 53 responds to different DNS resolvers with different combinations of healthy records.</p> </li> <li> <p>When all records are unhealthy, Route 53 responds to DNS queries with up to eight unhealthy records.</p> </li> <li> <p>If a resource becomes unavailable after a resolver caches a response, client software typically tries another of the IP addresses in the response.</p> </li> </ul> <p>You can't create multivalue answer alias records.</p>",
          }),
      )
      .exactOptional(),
    TTL: z
      .intersection(
        TTLSchema,
        z
          .any()
          .meta({
            description:
              "<p>The resource record cache time to live (TTL), in seconds. Note the following:</p> <ul> <li> <p>If you're creating or updating an alias resource record set, omit <code>TTL</code>. Amazon Route 53 uses the value of <code>TTL</code> for the alias target. </p> </li> <li> <p>If you're associating this resource record set with a health check (if you're adding a <code>HealthCheckId</code> element), we recommend that you specify a <code>TTL</code> of 60 seconds or less so clients respond quickly to changes in health status.</p> </li> <li> <p>All of the resource record sets in a group of weighted resource record sets must have the same value for <code>TTL</code>.</p> </li> <li> <p>If a group of weighted resource record sets includes one or more weighted alias resource record sets for which the alias target is an ELB load balancer, we recommend that you specify a <code>TTL</code> of 60 seconds for all of the non-alias weighted resource record sets that have the same name and type. Values other than 60 seconds (the TTL for load balancers) will change the effect of the values that you specify for <code>Weight</code>.</p> </li> </ul>",
          }),
      )
      .exactOptional(),
    ResourceRecords: z
      .intersection(
        ResourceRecordsSchema,
        z
          .any()
          .meta({
            description:
              "<p>Information about the resource records to act upon.</p> <note> <p>If you're creating an alias resource record set, omit <code>ResourceRecords</code>.</p> </note>",
          }),
      )
      .exactOptional(),
    AliasTarget: z
      .intersection(
        AliasTargetSchema,
        z
          .any()
          .meta({
            description:
              '<p> <i>Alias resource record sets only:</i> Information about the Amazon Web Services resource, such as a CloudFront distribution or an Amazon S3 bucket, that you want to route traffic to. </p> <p>If you\'re creating resource records sets for a private hosted zone, note the following:</p> <ul> <li> <p>You can\'t create an alias resource record set in a private hosted zone to route traffic to a CloudFront distribution.</p> </li> <li> <p>For information about creating failover resource record sets in a private hosted zone, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    HealthCheckId: z
      .intersection(
        HealthCheckIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you want Amazon Route 53 to return this resource record set in response to a DNS query only when the status of a health check is healthy, include the <code>HealthCheckId</code> element and specify the ID of the applicable health check.</p> <p>Route 53 determines whether a resource record set is healthy based on one of the following:</p> <ul> <li> <p>By periodically sending a request to the endpoint that is specified in the health check</p> </li> <li> <p>By aggregating the status of a specified group of health checks (calculated health checks)</p> </li> <li> <p>By determining the current state of a CloudWatch alarm (CloudWatch metric health checks)</p> </li> </ul> <important> <p>Route 53 doesn\'t check the health of the endpoint that is specified in the resource record set, for example, the endpoint specified by the IP address in the <code>Value</code> element. When you add a <code>HealthCheckId</code> element to a resource record set, Route 53 checks the health of the endpoint that you specified in the health check. </p> </important> <p>For more information, see the following topics in the <i>Amazon Route 53 Developer Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Amazon Route 53 Determines Whether an Endpoint Is Healthy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html">Route 53 Health Checks and DNS Failover</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a> </p> </li> </ul> <p> <b>When to Specify HealthCheckId</b> </p> <p>Specifying a value for <code>HealthCheckId</code> is useful only when Route 53 is choosing between two or more resource record sets to respond to a DNS query, and you want Route 53 to base the choice in part on the status of a health check. Configuring health checks makes sense only in the following configurations:</p> <ul> <li> <p> <b>Non-alias resource record sets</b>: You\'re checking the health of a group of non-alias resource record sets that have the same routing policy, name, and type (such as multiple weighted records named www.example.com with a type of A) and you specify health check IDs for all the resource record sets. </p> <p>If the health check status for a resource record set is healthy, Route 53 includes the record among the records that it responds to DNS queries with.</p> <p>If the health check status for a resource record set is unhealthy, Route 53 stops responding to DNS queries using the value for that resource record set.</p> <p>If the health check status for all resource record sets in the group is unhealthy, Route 53 considers all resource record sets in the group healthy and responds to DNS queries accordingly. </p> </li> <li> <p> <b>Alias resource record sets</b>: You specify the following settings:</p> <ul> <li> <p>You set <code>EvaluateTargetHealth</code> to true for an alias resource record set in a group of resource record sets that have the same routing policy, name, and type (such as multiple weighted records named www.example.com with a type of A). </p> </li> <li> <p>You configure the alias resource record set to route traffic to a non-alias resource record set in the same hosted zone.</p> </li> <li> <p>You specify a health check ID for the non-alias resource record set. </p> </li> </ul> <p>If the health check status is healthy, Route 53 considers the alias resource record set to be healthy and includes the alias record among the records that it responds to DNS queries with.</p> <p>If the health check status is unhealthy, Route 53 stops responding to DNS queries using the alias resource record set.</p> <note> <p>The alias resource record set can also route traffic to a <i>group</i> of non-alias resource record sets that have the same routing policy, name, and type. In that configuration, associate health checks with all of the resource record sets in the group of non-alias resource record sets.</p> </note> </li> </ul> <p> <b>Geolocation Routing</b> </p> <p>For geolocation resource record sets, if an endpoint is unhealthy, Route 53 looks for a resource record set for the larger, associated geographic region. For example, suppose you have resource record sets for a state in the United States, for the entire United States, for North America, and a resource record set that has <code>*</code> for <code>CountryCode</code> is <code>*</code>, which applies to all locations. If the endpoint for the state resource record set is unhealthy, Route 53 checks for healthy resource record sets in the following order until it finds a resource record set for which the endpoint is healthy:</p> <ul> <li> <p>The United States</p> </li> <li> <p>North America</p> </li> <li> <p>The default resource record set</p> </li> </ul> <p> <b>Specifying the Health Check Endpoint by Domain Name</b> </p> <p>If your health checks specify the endpoint only by domain name, we recommend that you create a separate health check for each endpoint. For example, create a health check for each <code>HTTP</code> server that is serving content for <code>www.example.com</code>. For the value of <code>FullyQualifiedDomainName</code>, specify the domain name of the server (such as <code>us-east-2-www.example.com</code>), not the name of the resource record sets (<code>www.example.com</code>).</p> <important> <p>Health check results will be unpredictable if you do the following:</p> <ul> <li> <p>Create a health check that has the same value for <code>FullyQualifiedDomainName</code> as the name of a resource record set.</p> </li> <li> <p>Associate that health check with the resource record set.</p> </li> </ul> </important>',
          }),
      )
      .exactOptional(),
    TrafficPolicyInstanceId: z
      .intersection(
        TrafficPolicyInstanceIdSchema,
        z
          .any()
          .meta({
            description:
              "<p>When you create a traffic policy instance, Amazon Route 53 automatically creates a resource record set. <code>TrafficPolicyInstanceId</code> is the ID of the traffic policy instance that Route 53 created this resource record set for.</p> <important> <p>To delete the resource record set that is associated with a traffic policy instance, use <code>DeleteTrafficPolicyInstance</code>. Route 53 will delete the resource record set automatically. If you delete the resource record set by using <code>ChangeResourceRecordSets</code>, Route 53 doesn't automatically delete the traffic policy instance, and you'll continue to be charged for it even though it's no longer in use. </p> </important>",
          }),
      )
      .exactOptional(),
    CidrRoutingConfig: CidrRoutingConfigSchema.exactOptional(),
  })
  .meta({ description: 'Information about the resource record set to create or delete.' })

export type ResourceRecordSet = z.infer<typeof ResourceRecordSetSchema>

export const ChangeSchema = z
  .object({
    Action: z.intersection(
      ChangeActionSchema,
      z
        .any()
        .meta({
          description:
            "<p>The action to perform:</p> <ul> <li> <p> <code>CREATE</code>: Creates a resource record set that has the specified values.</p> </li> <li> <p> <code>DELETE</code>: Deletes a existing resource record set.</p> <important> <p>To delete the resource record set that is associated with a traffic policy instance, use <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_DeleteTrafficPolicyInstance.html\">DeleteTrafficPolicyInstance</a>. Amazon Route 53 will delete the resource record set automatically. If you delete the resource record set by using <code>ChangeResourceRecordSets</code>, Route 53 doesn't automatically delete the traffic policy instance, and you'll continue to be charged for it even though it's no longer in use. </p> </important> </li> <li> <p> <code>UPSERT</code>: If a resource record set doesn't already exist, Route 53 creates it. If a resource record set does exist, Route 53 updates it with the values in the request.</p> </li> </ul>",
        }),
    ),
    ResourceRecordSet: z.intersection(
      ResourceRecordSetSchema,
      z
        .any()
        .meta({
          description: 'Information about the resource record set to create, delete, or update.',
        }),
    ),
  })
  .meta({ description: 'The information for each resource record set that you want to change.' })

export type Change = z.infer<typeof ChangeSchema>

export const ChangesSchema = z.array(z.intersection(ChangeSchema, z.any())).min(1)

export type Changes = z.infer<typeof ChangesSchema>

export const NoSuchHealthCheckSchema = z.any()

export type NoSuchHealthCheck = z.infer<typeof NoSuchHealthCheckSchema>

export const InvalidChangeBatchSchema = z.any()

export type InvalidChangeBatch = z.infer<typeof InvalidChangeBatchSchema>

export const ChangeTagsForResourceResponseSchema = z
  .object({})
  .meta({ description: 'Empty response for the request.', examples: [{}] })

export type ChangeTagsForResourceResponse = z.infer<typeof ChangeTagsForResourceResponseSchema>

export const TagKeySchema = z.string().max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().max(256)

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
              "<p>The value of <code>Key</code> depends on the operation that you want to perform:</p> <ul> <li> <p> <b>Add a tag to a health check or hosted zone</b>: <code>Key</code> is the name that you want to give the new tag.</p> </li> <li> <p> <b>Edit a tag</b>: <code>Key</code> is the name of the tag that you want to change the <code>Value</code> for.</p> </li> <li> <p> <b> Delete a key</b>: <code>Key</code> is the name of the tag you want to remove.</p> </li> <li> <p> <b>Give a name to a health check</b>: Edit the default <code>Name</code> tag. In the Amazon Route 53 console, the list of your health checks includes a <b>Name</b> column that lets you see the name that you've given to each health check.</p> </li> </ul>",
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
              '<p>The value of <code>Value</code> depends on the operation that you want to perform:</p> <ul> <li> <p> <b>Add a tag to a health check or hosted zone</b>: <code>Value</code> is the value that you want to give the new tag.</p> </li> <li> <p> <b>Edit a tag</b>: <code>Value</code> is the new value that you want to assign the tag.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about a tag that you want to add or edit for the specified health check or hosted zone.',
  })

export type Tag = z.infer<typeof TagSchema>

export const ThrottlingExceptionSchema = z.any()

export type ThrottlingException = z.infer<typeof ThrottlingExceptionSchema>

export const ARNSchema = z
  .string()
  .regex(/.*\S.*/)
  .min(20)
  .max(2048)

export type ARN = z.infer<typeof ARNSchema>

export const CollectionNameSchema = z
  .string()
  .regex(/[0-9A-Za-z_\-]+/)
  .min(1)
  .max(64)

export type CollectionName = z.infer<typeof CollectionNameSchema>

export const CollectionVersionSchema = z.int().min(1)

export type CollectionVersion = z.infer<typeof CollectionVersionSchema>

export const CidrCollectionSchema = z
  .object({
    Arn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the collection. Can be used to reference the collection in IAM policy or in another Amazon Web Services account.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(
        UUIDSchema,
        z.any().meta({ description: 'The unique ID of the CIDR collection.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        CollectionNameSchema,
        z.any().meta({ description: 'The name of a CIDR collection.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        CollectionVersionSchema,
        z
          .any()
          .meta({
            description:
              'A sequential counter that Route 53 sets to 1 when you create a CIDR collection and increments by 1 each time you update settings for the CIDR collection.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that identifies a CIDR collection.' })

export type CidrCollection = z.infer<typeof CidrCollectionSchema>

export const CreateCidrCollectionResponseSchema = z.object({
  Collection: z
    .intersection(
      CidrCollectionSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains information about the CIDR collection.',
        }),
    )
    .exactOptional(),
})

export type CreateCidrCollectionResponse = z.infer<typeof CreateCidrCollectionResponseSchema>

export const CidrCollectionAlreadyExistsExceptionSchema = z.any()

export type CidrCollectionAlreadyExistsException = z.infer<
  typeof CidrCollectionAlreadyExistsExceptionSchema
>

export const HealthCheckNonceSchema = z.string().min(1).max(64)

export type HealthCheckNonce = z.infer<typeof HealthCheckNonceSchema>

export const ServicePrincipalSchema = z.string().max(128)

export type ServicePrincipal = z.infer<typeof ServicePrincipalSchema>

export const LinkedServiceSchema = z
  .object({
    ServicePrincipal: z
      .intersection(
        ServicePrincipalSchema,
        z
          .any()
          .meta({
            description:
              "If the health check or hosted zone was created by another service, the service that created the resource. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
          }),
      )
      .exactOptional(),
    Description: z
      .intersection(
        ResourceDescriptionSchema,
        z
          .any()
          .meta({
            description:
              "If the health check or hosted zone was created by another service, an optional description that can be provided by the other service. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "If a health check or hosted zone was created by another service, <code>LinkedService</code> is a complex type that describes the service that created the resource. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
  })

export type LinkedService = z.infer<typeof LinkedServiceSchema>

export const IPAddressSchema = z
  .string()
  .regex(
    /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
  )
  .max(45)

export type IPAddress = z.infer<typeof IPAddressSchema>

export const PortSchema = z.int().min(1).max(65535)

export type Port = z.infer<typeof PortSchema>

export const HealthCheckTypeSchema = z.enum([
  'HTTP',
  'HTTPS',
  'HTTP_STR_MATCH',
  'HTTPS_STR_MATCH',
  'TCP',
  'CALCULATED',
  'CLOUDWATCH_METRIC',
  'RECOVERY_CONTROL',
])

export type HealthCheckType = z.infer<typeof HealthCheckTypeSchema>

export const ResourcePathSchema = z.string().max(255)

export type ResourcePath = z.infer<typeof ResourcePathSchema>

export const FullyQualifiedDomainNameSchema = z.string().max(255)

export type FullyQualifiedDomainName = z.infer<typeof FullyQualifiedDomainNameSchema>

export const SearchStringSchema = z.string().max(255)

export type SearchString = z.infer<typeof SearchStringSchema>

export const RequestIntervalSchema = z.int().min(10).max(30)

export type RequestInterval = z.infer<typeof RequestIntervalSchema>

export const FailureThresholdSchema = z.int().min(1).max(10)

export type FailureThreshold = z.infer<typeof FailureThresholdSchema>

export const MeasureLatencySchema = z.boolean()

export type MeasureLatency = z.infer<typeof MeasureLatencySchema>

export const InvertedSchema = z.boolean()

export type Inverted = z.infer<typeof InvertedSchema>

export const DisabledSchema = z.boolean()

export type Disabled = z.infer<typeof DisabledSchema>

export const HealthThresholdSchema = z.int().min(0).max(256)

export type HealthThreshold = z.infer<typeof HealthThresholdSchema>

export const ChildHealthCheckListSchema = z
  .array(z.intersection(HealthCheckIdSchema, z.any()))
  .max(256)

export type ChildHealthCheckList = z.infer<typeof ChildHealthCheckListSchema>

export const EnableSNISchema = z.boolean()

export type EnableSNI = z.infer<typeof EnableSNISchema>

export const HealthCheckRegionSchema = z.enum([
  'us-east-1',
  'us-west-1',
  'us-west-2',
  'eu-west-1',
  'ap-southeast-1',
  'ap-southeast-2',
  'ap-northeast-1',
  'sa-east-1',
])

export type HealthCheckRegion = z.infer<typeof HealthCheckRegionSchema>

export const HealthCheckRegionListSchema = z
  .array(z.intersection(HealthCheckRegionSchema, z.any()))
  .min(3)
  .max(64)

export type HealthCheckRegionList = z.infer<typeof HealthCheckRegionListSchema>

export const CloudWatchRegionSchema = z.enum([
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

export type CloudWatchRegion = z.infer<typeof CloudWatchRegionSchema>

export const AlarmNameSchema = z.string().min(1).max(256)

export type AlarmName = z.infer<typeof AlarmNameSchema>

export const AlarmIdentifierSchema = z
  .object({
    Region: z.intersection(
      CloudWatchRegionSchema,
      z
        .any()
        .meta({
          description:
            '<p>For the CloudWatch alarm that you want Route 53 health checkers to use to determine whether this health check is healthy, the region that the alarm was created in.</p> <p>For the current list of CloudWatch regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/cw_region.html">Amazon CloudWatch endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p>',
        }),
    ),
    Name: z.intersection(
      AlarmNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether this health check is healthy.</p> <note> <p>Route 53 supports CloudWatch alarms with the following features:</p> <ul> <li> <p>Standard-resolution metrics. High-resolution metrics aren\'t supported. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/publishingMetrics.html#high-resolution-metrics">High-Resolution Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Statistics: Average, Minimum, Maximum, Sum, and SampleCount. Extended statistics aren\'t supported.</p> </li> </ul> </note>',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
  })

export type AlarmIdentifier = z.infer<typeof AlarmIdentifierSchema>

export const InsufficientDataHealthStatusSchema = z.enum([
  'Healthy',
  'Unhealthy',
  'LastKnownStatus',
])

export type InsufficientDataHealthStatus = z.infer<typeof InsufficientDataHealthStatusSchema>

export const RoutingControlArnSchema = z.string().min(1).max(255)

export type RoutingControlArn = z.infer<typeof RoutingControlArnSchema>

export const HealthCheckConfigSchema = z
  .object({
    IPAddress: z
      .intersection(
        IPAddressSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IPv4 or IPv6 IP address of the endpoint that you want Amazon Route 53 to perform health checks on. If you don\'t specify a value for <code>IPAddress</code>, Route 53 sends a DNS request to resolve the domain name that you specify in <code>FullyQualifiedDomainName</code> at the interval that you specify in <code>RequestInterval</code>. Using an IP address returned by DNS, Route 53 then checks the health of the endpoint.</p> <p>Use one of the following formats for the value of <code>IPAddress</code>: </p> <ul> <li> <p> <b>IPv4 address</b>: four values between 0 and 255, separated by periods (.), for example, <code>192.0.2.44</code>.</p> </li> <li> <p> <b>IPv6 address</b>: eight groups of four hexadecimal values, separated by colons (:), for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>. You can also shorten IPv6 addresses as described in RFC 5952, for example, <code>2001:db8:85a3::abcd:1:2345</code>.</p> </li> </ul> <p>If the endpoint is an EC2 instance, we recommend that you create an Elastic IP address, associate it with your EC2 instance, and specify the Elastic IP address for <code>IPAddress</code>. This ensures that the IP address of your instance will never change.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-FullyQualifiedDomainName">FullyQualifiedDomainName</a>. </p> <p>Constraints: Route 53 can\'t check the health of endpoints for which the IP address is in local, private, non-routable, or multicast ranges. For more information about IP addresses for which you can\'t create health checks, see the following documents:</p> <ul> <li> <p> <a href="https://tools.ietf.org/html/rfc5735">RFC 5735, Special Use IPv4 Addresses</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc6598">RFC 6598, IANA-Reserved IPv4 Prefix for Shared Address Space</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc5156">RFC 5156, Special-Use IPv6 Addresses</a> </p> </li> </ul> <p>When the value of <code>Type</code> is <code>CALCULATED</code> or <code>CLOUDWATCH_METRIC</code>, omit <code>IPAddress</code>.</p>',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              "<p>The port on the endpoint that you want Amazon Route 53 to perform health checks on.</p> <note> <p>Don't specify a value for <code>Port</code> when you specify a value for <code>Type</code> of <code>CLOUDWATCH_METRIC</code> or <code>CALCULATED</code>.</p> </note>",
          }),
      )
      .exactOptional(),
    Type: z.intersection(
      HealthCheckTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The type of health check that you want to create, which indicates how Amazon Route 53 determines whether an endpoint is healthy.</p> <important> <p>You can\'t change the value of <code>Type</code> after you create a health check.</p> </important> <p>You can create the following types of health checks:</p> <ul> <li> <p> <b>HTTP</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTP request and waits for an HTTP status code of 200 or greater and less than 400.</p> </li> <li> <p> <b>HTTPS</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTPS request and waits for an HTTP status code of 200 or greater and less than 400.</p> <important> <p>If you specify <code>HTTPS</code> for the value of <code>Type</code>, the endpoint must support TLS v1.0 or later.</p> </important> </li> <li> <p> <b>HTTP_STR_MATCH</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTP request and searches the first 5,120 bytes of the response body for the string that you specify in <code>SearchString</code>.</p> </li> <li> <p> <b>HTTPS_STR_MATCH</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an <code>HTTPS</code> request and searches the first 5,120 bytes of the response body for the string that you specify in <code>SearchString</code>.</p> </li> <li> <p> <b>TCP</b>: Route 53 tries to establish a TCP connection.</p> </li> <li> <p> <b>CLOUDWATCH_METRIC</b>: The health check is associated with a CloudWatch alarm. If the state of the alarm is <code>OK</code>, the health check is considered healthy. If the state is <code>ALARM</code>, the health check is considered unhealthy. If CloudWatch doesn\'t have sufficient data to determine whether the state is <code>OK</code> or <code>ALARM</code>, the health check status depends on the setting for <code>InsufficientDataHealthStatus</code>: <code>Healthy</code>, <code>Unhealthy</code>, or <code>LastKnownStatus</code>. </p> </li> <li> <p> <b>CALCULATED</b>: For health checks that monitor the status of other health checks, Route 53 adds up the number of health checks that Route 53 health checkers consider to be healthy and compares that number with the value of <code>HealthThreshold</code>. </p> </li> <li> <p> <b>RECOVERY_CONTROL</b>: The health check is assocated with a Route53 Application Recovery Controller routing control. If the routing control state is <code>ON</code>, the health check is considered healthy. If the state is <code>OFF</code>, the health check is considered unhealthy. </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
        }),
    ),
    ResourcePath: z
      .intersection(
        ResourcePathSchema,
        z
          .any()
          .meta({
            description:
              'The path, if any, that you want Amazon Route 53 to request when performing health checks. The path can be any value for which your endpoint will return an HTTP status code of 2xx or 3xx when the endpoint is healthy, for example, the file /docs/route53-health-check.html. You can also include query string parameters, for example, <code>/welcome.html?language=jp&amp;login=y</code>. ',
          }),
      )
      .exactOptional(),
    FullyQualifiedDomainName: z
      .intersection(
        FullyQualifiedDomainNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>Amazon Route 53 behavior depends on whether you specify a value for <code>IPAddress</code>.</p> <p> <b>If you specify a value for</b> <code>IPAddress</code>:</p> <p>Amazon Route 53 sends health check requests to the specified IPv4 or IPv6 address and passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header for all health checks except TCP health checks. This is typically the fully qualified DNS name of the endpoint on which you want Route 53 to perform health checks.</p> <p>When Route 53 checks the health of an endpoint, here is how it constructs the <code>Host</code> header:</p> <ul> <li> <p>If you specify a value of <code>80</code> for <code>Port</code> and <code>HTTP</code> or <code>HTTP_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the Host header. </p> </li> <li> <p>If you specify a value of <code>443</code> for <code>Port</code> and <code>HTTPS</code> or <code>HTTPS_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>Host</code> header.</p> </li> <li> <p>If you specify another value for <code>Port</code> and any value except <code>TCP</code> for <code>Type</code>, Route 53 passes <code>FullyQualifiedDomainName:Port</code> to the endpoint in the <code>Host</code> header.</p> </li> </ul> <p>If you don't specify a value for <code>FullyQualifiedDomainName</code>, Route 53 substitutes the value of <code>IPAddress</code> in the <code>Host</code> header in each of the preceding cases.</p> <p> <b>If you don't specify a value for</b> <code>IPAddress</code>:</p> <p>Route 53 sends a DNS request to the domain that you specify for <code>FullyQualifiedDomainName</code> at the interval that you specify for <code>RequestInterval</code>. Using an IPv4 address that DNS returns, Route 53 then checks the health of the endpoint.</p> <note> <p>If you don't specify a value for <code>IPAddress</code>, Route 53 uses only IPv4 to send health checks to the endpoint. If there's no resource record set with a type of A for the name that you specify for <code>FullyQualifiedDomainName</code>, the health check fails with a \"DNS resolution failed\" error.</p> </note> <p>If you want to check the health of weighted, latency, or failover resource record sets and you choose to specify the endpoint only by <code>FullyQualifiedDomainName</code>, we recommend that you create a separate health check for each endpoint. For example, create a health check for each HTTP server that is serving content for www.example.com. For the value of <code>FullyQualifiedDomainName</code>, specify the domain name of the server (such as us-east-2-www.example.com), not the name of the resource record sets (www.example.com).</p> <important> <p>In this configuration, if you create a health check for which the value of <code>FullyQualifiedDomainName</code> matches the name of the resource record sets and you then associate the health check with those resource record sets, health check results will be unpredictable.</p> </important> <p>In addition, if the value that you specify for <code>Type</code> is <code>HTTP</code>, <code>HTTPS</code>, <code>HTTP_STR_MATCH</code>, or <code>HTTPS_STR_MATCH</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header, as it does when you specify a value for <code>IPAddress</code>. If the value of <code>Type</code> is <code>TCP</code>, Route 53 doesn't pass a <code>Host</code> header.</p>",
          }),
      )
      .exactOptional(),
    SearchString: z
      .intersection(
        SearchStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the value of Type is <code>HTTP_STR_MATCH</code> or <code>HTTPS_STR_MATCH</code>, the string that you want Amazon Route 53 to search for in the response body from the specified resource. If the string appears in the response body, Route 53 considers the resource healthy.</p> <p>Route 53 considers case when searching for <code>SearchString</code> in the response body. </p>',
          }),
      )
      .exactOptional(),
    RequestInterval: z
      .intersection(
        RequestIntervalSchema,
        z
          .any()
          .meta({
            description:
              "<p>The number of seconds between the time that Amazon Route 53 gets a response from your endpoint and the time that it sends the next health check request. Each Route 53 health checker makes requests at this interval.</p> <important> <p>You can't change the value of <code>RequestInterval</code> after you create a health check.</p> </important> <p>If you don't specify a value for <code>RequestInterval</code>, the default value is <code>30</code> seconds.</p>",
          }),
      )
      .exactOptional(),
    FailureThreshold: z
      .intersection(
        FailureThresholdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of consecutive health checks that an endpoint must pass or fail for Amazon Route 53 to change the current status of the endpoint from unhealthy to healthy or vice versa. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Amazon Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>If you don\'t specify a value for <code>FailureThreshold</code>, the default value is three health checks.</p>',
          }),
      )
      .exactOptional(),
    MeasureLatency: z
      .intersection(
        MeasureLatencySchema,
        z
          .any()
          .meta({
            description:
              "<p>Specify whether you want Amazon Route 53 to measure the latency between health checkers in multiple Amazon Web Services regions and your endpoint, and to display CloudWatch latency graphs on the <b>Health Checks</b> page in the Route 53 console.</p> <important> <p>You can't change the value of <code>MeasureLatency</code> after you create a health check.</p> </important>",
          }),
      )
      .exactOptional(),
    Inverted: z
      .intersection(
        InvertedSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether you want Amazon Route 53 to invert the status of a health check, for example, to consider a health check unhealthy when it otherwise would be considered healthy.',
          }),
      )
      .exactOptional(),
    Disabled: z
      .intersection(
        DisabledSchema,
        z
          .any()
          .meta({
            description:
              '<p>Stops Route 53 from performing health checks. When you disable a health check, here\'s what happens:</p> <ul> <li> <p> <b>Health checks that check the health of endpoints:</b> Route 53 stops submitting requests to your application, server, or other resource.</p> </li> <li> <p> <b>Calculated health checks:</b> Route 53 stops aggregating the status of the referenced health checks.</p> </li> <li> <p> <b>Health checks that monitor CloudWatch alarms:</b> Route 53 stops monitoring the corresponding CloudWatch metrics.</p> </li> </ul> <p>After you disable a health check, Route 53 considers the status of the health check to always be healthy. If you configured DNS failover, Route 53 continues to route traffic to the corresponding resources. If you want to stop routing traffic to a resource, change the value of <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-Inverted">Inverted</a>. </p> <p>Charges for a health check still apply when the health check is disabled. For more information, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p>',
          }),
      )
      .exactOptional(),
    HealthThreshold: z
      .intersection(
        HealthThresholdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of child health checks that are associated with a <code>CALCULATED</code> health check that Amazon Route 53 must consider healthy for the <code>CALCULATED</code> health check to be considered healthy. To specify the child health checks that you want to associate with a <code>CALCULATED</code> health check, use the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-ChildHealthChecks">ChildHealthChecks</a> element.</p> <p>Note the following:</p> <ul> <li> <p>If you specify a number greater than the number of child health checks, Route 53 always considers this health check to be unhealthy.</p> </li> <li> <p>If you specify <code>0</code>, Route 53 always considers this health check to be healthy.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ChildHealthChecks: z
      .intersection(
        ChildHealthCheckListSchema,
        z
          .any()
          .meta({
            description:
              '(CALCULATED Health Checks Only) A complex type that contains one <code>ChildHealthCheck</code> element for each health check that you want to associate with a <code>CALCULATED</code> health check.',
          }),
      )
      .exactOptional(),
    EnableSNI: z
      .intersection(
        EnableSNISchema,
        z
          .any()
          .meta({
            description:
              "<p>Specify whether you want Amazon Route 53 to send the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>client_hello</code> message during TLS negotiation. This allows the endpoint to respond to <code>HTTPS</code> health check requests with the applicable SSL/TLS certificate.</p> <p>Some endpoints require that <code>HTTPS</code> requests include the host name in the <code>client_hello</code> message. If you don't enable SNI, the status of the health check will be <code>SSL alert handshake_failure</code>. A health check can also have that status for other reasons. If SNI is enabled and you're still getting the error, check the SSL/TLS configuration on your endpoint and confirm that your certificate is valid.</p> <p>The SSL/TLS certificate on your endpoint includes a domain name in the <code>Common Name</code> field and possibly several more in the <code>Subject Alternative Names</code> field. One of the domain names in the certificate should match the value that you specify for <code>FullyQualifiedDomainName</code>. If the endpoint responds to the <code>client_hello</code> message with a certificate that does not include the domain name that you specified in <code>FullyQualifiedDomainName</code>, a health checker will retry the handshake. In the second attempt, the health checker will omit <code>FullyQualifiedDomainName</code> from the <code>client_hello</code> message.</p>",
          }),
      )
      .exactOptional(),
    Regions: z
      .intersection(
        HealthCheckRegionListSchema,
        z
          .any()
          .meta({
            description:
              "<p>A complex type that contains one <code>Region</code> element for each region from which you want Amazon Route 53 health checkers to check the specified endpoint.</p> <p>If you don't specify any regions, Route 53 health checkers automatically performs checks from all of the regions that are listed under <b>Valid Values</b>.</p> <p>If you update a health check to remove a region that has been performing health checks, Route 53 will briefly continue to perform checks from that region to ensure that some health checkers are always checking the endpoint (for example, if you replace three regions with four different regions). </p>",
          }),
      )
      .exactOptional(),
    AlarmIdentifier: z
      .intersection(
        AlarmIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
          }),
      )
      .exactOptional(),
    InsufficientDataHealthStatus: z
      .intersection(
        InsufficientDataHealthStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>When CloudWatch has insufficient data about the metric to determine the alarm state, the status that you want Amazon Route 53 to assign to the health check:</p> <ul> <li> <p> <code>Healthy</code>: Route 53 considers the health check to be healthy.</p> </li> <li> <p> <code>Unhealthy</code>: Route 53 considers the health check to be unhealthy.</p> </li> <li> <p> <code>LastKnownStatus</code>: Route 53 uses the status of the health check from the last time that CloudWatch had sufficient data to determine the alarm state. For new health checks that have no last known status, the default status for the health check is healthy.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    RoutingControlArn: z
      .intersection(
        RoutingControlArnSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon Resource Name (ARN) for the Route 53 Application Recovery Controller routing control.</p> <p>For more information about Route 53 Application Recovery Controller, see <a href="https://docs.aws.amazon.com/r53recovery/latest/dg/what-is-route-53-recovery.html">Route 53 Application Recovery Controller Developer Guide.</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains information about the health check.' })

export type HealthCheckConfig = z.infer<typeof HealthCheckConfigSchema>

export const HealthCheckVersionSchema = z.int().min(1)

export type HealthCheckVersion = z.infer<typeof HealthCheckVersionSchema>

export const EvaluationPeriodsSchema = z.int().min(1)

export type EvaluationPeriods = z.infer<typeof EvaluationPeriodsSchema>

export const ThresholdSchema = z.number()

export type Threshold = z.infer<typeof ThresholdSchema>

export const ComparisonOperatorSchema = z.enum([
  'GreaterThanOrEqualToThreshold',
  'GreaterThanThreshold',
  'LessThanThreshold',
  'LessThanOrEqualToThreshold',
])

export type ComparisonOperator = z.infer<typeof ComparisonOperatorSchema>

export const PeriodSchema = z.int().min(60)

export type Period = z.infer<typeof PeriodSchema>

export const MetricNameSchema = z.string().min(1).max(255)

export type MetricName = z.infer<typeof MetricNameSchema>

export const NamespaceSchema = z.string().min(1).max(255)

export type Namespace = z.infer<typeof NamespaceSchema>

export const StatisticSchema = z.enum(['Average', 'Sum', 'SampleCount', 'Maximum', 'Minimum'])

export type Statistic = z.infer<typeof StatisticSchema>

export const DimensionFieldSchema = z.string().min(1).max(255)

export type DimensionField = z.infer<typeof DimensionFieldSchema>

export const DimensionSchema = z
  .object({
    Name: z.intersection(
      DimensionFieldSchema,
      z
        .any()
        .meta({
          description:
            'For the metric that the CloudWatch alarm is associated with, the name of one dimension.',
        }),
    ),
    Value: z.intersection(
      DimensionFieldSchema,
      z
        .any()
        .meta({
          description:
            'For the metric that the CloudWatch alarm is associated with, the value of one dimension.',
        }),
    ),
  })
  .meta({
    description:
      'For the metric that the CloudWatch alarm is associated with, a complex type that contains information about one dimension.',
  })

export type Dimension = z.infer<typeof DimensionSchema>

export const DimensionListSchema = z.array(z.intersection(DimensionSchema, z.any())).max(10)

export type DimensionList = z.infer<typeof DimensionListSchema>

export const CloudWatchAlarmConfigurationSchema = z
  .object({
    EvaluationPeriods: z.intersection(
      EvaluationPeriodsSchema,
      z
        .any()
        .meta({
          description:
            'For the metric that the CloudWatch alarm is associated with, the number of periods that the metric is compared to the threshold.',
        }),
    ),
    Threshold: z.intersection(
      ThresholdSchema,
      z
        .any()
        .meta({
          description:
            'For the metric that the CloudWatch alarm is associated with, the value the metric is compared with.',
        }),
    ),
    ComparisonOperator: z.intersection(
      ComparisonOperatorSchema,
      z
        .any()
        .meta({
          description:
            'For the metric that the CloudWatch alarm is associated with, the arithmetic operation that is used for the comparison.',
        }),
    ),
    Period: z.intersection(
      PeriodSchema,
      z
        .any()
        .meta({
          description:
            'For the metric that the CloudWatch alarm is associated with, the duration of one evaluation period in seconds.',
        }),
    ),
    MetricName: z.intersection(
      MetricNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the CloudWatch metric that the alarm is associated with.',
        }),
    ),
    Namespace: z.intersection(
      NamespaceSchema,
      z
        .any()
        .meta({
          description:
            'The namespace of the metric that the alarm is associated with. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/CW_Support_For_AWS.html">Amazon CloudWatch Namespaces, Dimensions, and Metrics Reference</a> in the <i>Amazon CloudWatch User Guide</i>.',
        }),
    ),
    Statistic: z.intersection(
      StatisticSchema,
      z
        .any()
        .meta({
          description:
            'For the metric that the CloudWatch alarm is associated with, the statistic that is applied to the metric.',
        }),
    ),
    Dimensions: z
      .intersection(
        DimensionListSchema,
        z
          .any()
          .meta({
            description:
              'For the metric that the CloudWatch alarm is associated with, a complex type that contains information about the dimensions for the metric. For information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/CW_Support_For_AWS.html">Amazon CloudWatch Namespaces, Dimensions, and Metrics Reference</a> in the <i>Amazon CloudWatch User Guide</i>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about the CloudWatch alarm that Amazon Route 53 is monitoring for this health check.',
  })

export type CloudWatchAlarmConfiguration = z.infer<typeof CloudWatchAlarmConfigurationSchema>

export const HealthCheckSchema = z
  .object({
    Id: z.intersection(
      HealthCheckIdSchema,
      z
        .any()
        .meta({
          description:
            'The identifier that Amazon Route 53 assigned to the health check when you created it. When you add or update a resource record set, you use this value to specify which health check to use. The value can be up to 64 characters long. ',
        }),
    ),
    CallerReference: z.intersection(
      HealthCheckNonceSchema,
      z
        .any()
        .meta({
          description: 'A unique string that you specified when you created the health check.',
        }),
    ),
    LinkedService: z
      .intersection(
        LinkedServiceSchema,
        z
          .any()
          .meta({
            description:
              "If the health check was created by another service, the service that created the health check. When a health check is created by another service, you can't edit or delete it using Amazon Route 53. ",
          }),
      )
      .exactOptional(),
    HealthCheckConfig: z.intersection(
      HealthCheckConfigSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains detailed information about one health check.',
        }),
    ),
    HealthCheckVersion: z.intersection(
      HealthCheckVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the health check. You can optionally pass this value in a call to <code>UpdateHealthCheck</code> to prevent overwriting another change to the health check.',
        }),
    ),
    CloudWatchAlarmConfiguration: z
      .intersection(
        CloudWatchAlarmConfigurationSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains information about the CloudWatch alarm that Amazon Route 53 is monitoring for this health check.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about one health check that is associated with the current Amazon Web Services account.',
  })

export type HealthCheck = z.infer<typeof HealthCheckSchema>

export const CreateHealthCheckResponseSchema = z
  .object({
    HealthCheck: z.intersection(
      HealthCheckSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains identifying information about the health check.',
        }),
    ),
  })
  .meta({
    description: 'A complex type containing the response information for the new health check.',
  })

export type CreateHealthCheckResponse = z.infer<typeof CreateHealthCheckResponseSchema>

export const TooManyHealthChecksSchema = z.any()

export type TooManyHealthChecks = z.infer<typeof TooManyHealthChecksSchema>

export const HealthCheckAlreadyExistsSchema = z.any()

export type HealthCheckAlreadyExists = z.infer<typeof HealthCheckAlreadyExistsSchema>

export const NonceSchema = z.string().min(1).max(128)

export type Nonce = z.infer<typeof NonceSchema>

export const IsPrivateZoneSchema = z.boolean()

export type IsPrivateZone = z.infer<typeof IsPrivateZoneSchema>

export const HostedZoneConfigSchema = z
  .object({
    Comment: z
      .intersection(
        ResourceDescriptionSchema,
        z
          .any()
          .meta({ description: 'Any comments that you want to include about the hosted zone.' }),
      )
      .exactOptional(),
    PrivateZone: z
      .intersection(
        IsPrivateZoneSchema,
        z
          .any()
          .meta({ description: 'A value that indicates whether this is a private hosted zone.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      "A complex type that contains an optional comment about your hosted zone. If you don't want to specify a comment, omit both the <code>HostedZoneConfig</code> and <code>Comment</code> elements.",
  })

export type HostedZoneConfig = z.infer<typeof HostedZoneConfigSchema>

export const HostedZoneRRSetCountSchema = z.int()

export type HostedZoneRRSetCount = z.infer<typeof HostedZoneRRSetCountSchema>

export const HostedZoneSchema = z
  .object({
    Id: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID that Amazon Route 53 assigned to the hosted zone when you created it.',
        }),
    ),
    Name: z.intersection(
      DNSNameSchema,
      z
        .any()
        .meta({
          description:
            '<p>The name of the domain. For public hosted zones, this is the name that you have registered with your DNS registrar.</p> <p>For information about how to specify characters other than <code>a-z</code>, <code>0-9</code>, and <code>-</code> (hyphen) and how to specify internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateHostedZone.html">CreateHostedZone</a>.</p>',
        }),
    ),
    CallerReference: z.intersection(
      NonceSchema,
      z
        .any()
        .meta({
          description:
            'The value that you specified for <code>CallerReference</code> when you created the hosted zone.',
        }),
    ),
    Config: z
      .intersection(
        HostedZoneConfigSchema,
        z
          .any()
          .meta({
            description:
              "A complex type that includes the <code>Comment</code> and <code>PrivateZone</code> elements. If you omitted the <code>HostedZoneConfig</code> and <code>Comment</code> elements from the request, the <code>Config</code> and <code>Comment</code> elements don't appear in the response.",
          }),
      )
      .exactOptional(),
    ResourceRecordSetCount: z
      .intersection(
        HostedZoneRRSetCountSchema,
        z.any().meta({ description: 'The number of resource record sets in the hosted zone.' }),
      )
      .exactOptional(),
    LinkedService: z
      .intersection(
        LinkedServiceSchema,
        z
          .any()
          .meta({
            description:
              "If the hosted zone was created by another service, the service that created the hosted zone. When a hosted zone is created by another service, you can't edit or delete it using Route 53. ",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains general information about the hosted zone.' })

export type HostedZone = z.infer<typeof HostedZoneSchema>

export const DelegationSetNameServersSchema = z.array(z.intersection(DNSNameSchema, z.any())).min(1)

export type DelegationSetNameServers = z.infer<typeof DelegationSetNameServersSchema>

export const DelegationSetSchema = z
  .object({
    Id: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description: 'The ID that Amazon Route 53 assigns to a reusable delegation set.',
          }),
      )
      .exactOptional(),
    CallerReference: z
      .intersection(
        NonceSchema,
        z
          .any()
          .meta({
            description:
              'The value that you specified for <code>CallerReference</code> when you created the reusable delegation set.',
          }),
      )
      .exactOptional(),
    NameServers: z.intersection(
      DelegationSetNameServersSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains a list of the authoritative name servers for a hosted zone or for a reusable delegation set.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that lists the name servers in a delegation set, as well as the <code>CallerReference</code> and the <code>ID</code> for the delegation set.',
  })

export type DelegationSet = z.infer<typeof DelegationSetSchema>

export const VPCSchema = z
  .object({
    VPCRegion: z
      .intersection(
        VPCRegionSchema,
        z
          .any()
          .meta({
            description:
              '(Private hosted zones only) The region that an Amazon VPC was created in.',
          }),
      )
      .exactOptional(),
    VPCId: VPCIdSchema.exactOptional(),
  })
  .meta({
    description:
      '<p>(Private hosted zones only) A complex type that contains information about an Amazon VPC.</p> <p>If you associate a private hosted zone with an Amazon VPC when you make a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateHostedZone.html">CreateHostedZone</a> request, the following parameters are also required.</p>',
  })

export type VPC = z.infer<typeof VPCSchema>

export const CreateHostedZoneResponseSchema = z
  .object({
    HostedZone: z.intersection(
      HostedZoneSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains general information about the hosted zone.',
        }),
    ),
    ChangeInfo: z.intersection(
      ChangeInfoSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about the <code>CreateHostedZone</code> request.',
        }),
    ),
    DelegationSet: z.intersection(
      DelegationSetSchema,
      z
        .any()
        .meta({
          description: 'A complex type that describes the name servers for this hosted zone.',
        }),
    ),
    VPC: z
      .intersection(
        VPCSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains information about an Amazon VPC that you associated with this hosted zone.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type containing the response information for the hosted zone.' })

export type CreateHostedZoneResponse = z.infer<typeof CreateHostedZoneResponseSchema>

export const InvalidDomainNameSchema = z.any()

export type InvalidDomainName = z.infer<typeof InvalidDomainNameSchema>

export const HostedZoneAlreadyExistsSchema = z.any()

export type HostedZoneAlreadyExists = z.infer<typeof HostedZoneAlreadyExistsSchema>

export const TooManyHostedZonesSchema = z.any()

export type TooManyHostedZones = z.infer<typeof TooManyHostedZonesSchema>

export const DelegationSetNotAvailableSchema = z.any()

export type DelegationSetNotAvailable = z.infer<typeof DelegationSetNotAvailableSchema>

export const NoSuchDelegationSetSchema = z.any()

export type NoSuchDelegationSet = z.infer<typeof NoSuchDelegationSetSchema>

export const DelegationSetNotReusableSchema = z.any()

export type DelegationSetNotReusable = z.infer<typeof DelegationSetNotReusableSchema>

export const SigningKeyNameSchema = z.string().min(3).max(128)

export type SigningKeyName = z.infer<typeof SigningKeyNameSchema>

export const SigningKeyStringSchema = z.string()

export type SigningKeyString = z.infer<typeof SigningKeyStringSchema>

export const SigningKeyIntegerSchema = z.int()

export type SigningKeyInteger = z.infer<typeof SigningKeyIntegerSchema>

export const SigningKeyTagSchema = z.int().min(0).max(65536)

export type SigningKeyTag = z.infer<typeof SigningKeyTagSchema>

export const SigningKeyStatusSchema = z.string().min(5).max(150)

export type SigningKeyStatus = z.infer<typeof SigningKeyStatusSchema>

export const SigningKeyStatusMessageSchema = z.string().min(0).max(512)

export type SigningKeyStatusMessage = z.infer<typeof SigningKeyStatusMessageSchema>

export const KeySigningKeySchema = z
  .object({
    Name: z
      .intersection(
        SigningKeyNameSchema,
        z
          .any()
          .meta({
            description:
              'A string used to identify a key-signing key (KSK). <code>Name</code> can include numbers, letters, and underscores (_). <code>Name</code> must be unique for each key-signing key in the same hosted zone.',
          }),
      )
      .exactOptional(),
    KmsArn: z
      .intersection(
        SigningKeyStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Amazon resource name (ARN) used to identify the customer managed key in Key Management Service (KMS). The <code>KmsArn</code> must be unique for each key-signing key (KSK) in a single hosted zone.</p> <p>You must configure the customer managed key as follows:</p> <dl> <dt>Status</dt> <dd> <p>Enabled</p> </dd> <dt>Key spec</dt> <dd> <p>ECC_NIST_P256</p> </dd> <dt>Key usage</dt> <dd> <p>Sign and verify</p> </dd> <dt>Key policy</dt> <dd> <p>The key policy must give permission for the following actions:</p> <ul> <li> <p>DescribeKey</p> </li> <li> <p>GetPublicKey</p> </li> <li> <p>Sign</p> </li> </ul> <p>The key policy must also include the Amazon Route 53 service in the principal for your account. Specify the following:</p> <ul> <li> <p> <code>"Service": "dnssec-route53.amazonaws.com"</code> </p> </li> </ul> </dd> </dl> <p>For more information about working with the customer managed key in KMS, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html">Key Management Service concepts</a>.</p>',
          }),
      )
      .exactOptional(),
    Flag: z
      .intersection(
        SigningKeyIntegerSchema,
        z
          .any()
          .meta({
            description:
              'An integer that specifies how the key is used. For key-signing key (KSK), this value is always 257.',
          }),
      )
      .exactOptional(),
    SigningAlgorithmMnemonic: z
      .intersection(
        SigningKeyStringSchema,
        z
          .any()
          .meta({
            description:
              'A string used to represent the signing algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.1">RFC-8624 Section 3.1</a>. ',
          }),
      )
      .exactOptional(),
    SigningAlgorithmType: z
      .intersection(
        SigningKeyIntegerSchema,
        z
          .any()
          .meta({
            description:
              'An integer used to represent the signing algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.1">RFC-8624 Section 3.1</a>. ',
          }),
      )
      .exactOptional(),
    DigestAlgorithmMnemonic: z
      .intersection(
        SigningKeyStringSchema,
        z
          .any()
          .meta({
            description:
              'A string used to represent the delegation signer digest algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.3">RFC-8624 Section 3.3</a>. ',
          }),
      )
      .exactOptional(),
    DigestAlgorithmType: z
      .intersection(
        SigningKeyIntegerSchema,
        z
          .any()
          .meta({
            description:
              'An integer used to represent the delegation signer digest algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.3">RFC-8624 Section 3.3</a>.',
          }),
      )
      .exactOptional(),
    KeyTag: z
      .intersection(
        SigningKeyTagSchema,
        z
          .any()
          .meta({
            description:
              'An integer used to identify the DNSSEC record for the domain name. The process used to calculate the value is described in <a href="https://tools.ietf.org/rfc/rfc4034.txt">RFC-4034 Appendix B</a>.',
          }),
      )
      .exactOptional(),
    DigestValue: z
      .intersection(
        SigningKeyStringSchema,
        z
          .any()
          .meta({
            description:
              'A cryptographic digest of a DNSKEY resource record (RR). DNSKEY records are used to publish the public key that resolvers can use to verify DNSSEC signatures that are used to secure certain kinds of information provided by the DNS system.',
          }),
      )
      .exactOptional(),
    PublicKey: z
      .intersection(
        SigningKeyStringSchema,
        z
          .any()
          .meta({
            description:
              'The public key, represented as a Base64 encoding, as required by <a href="https://tools.ietf.org/rfc/rfc4034.txt"> RFC-4034 Page 5</a>.',
          }),
      )
      .exactOptional(),
    DSRecord: z
      .intersection(
        SigningKeyStringSchema,
        z.any().meta({ description: 'A string that represents a delegation signer (DS) record.' }),
      )
      .exactOptional(),
    DNSKEYRecord: z
      .intersection(
        SigningKeyStringSchema,
        z.any().meta({ description: 'A string that represents a DNSKEY record.' }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        SigningKeyStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that represents the current key-signing key (KSK) status.</p> <p>Status can have one of the following values:</p> <dl> <dt>ACTIVE</dt> <dd> <p>The KSK is being used for signing.</p> </dd> <dt>INACTIVE</dt> <dd> <p>The KSK is not being used for signing.</p> </dd> <dt>DELETING</dt> <dd> <p>The KSK is in the process of being deleted.</p> </dd> <dt>ACTION_NEEDED</dt> <dd> <p>There is a problem with the KSK that requires you to take action to resolve. For example, the customer managed key might have been deleted, or the permissions for the customer managed key might have been changed.</p> </dd> <dt>INTERNAL_FAILURE</dt> <dd> <p>There was an error during a request. Before you can continue to work with DNSSEC signing, including actions that involve this KSK, you must correct the problem. For example, you may need to activate or deactivate the KSK.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        SigningKeyStatusMessageSchema,
        z
          .any()
          .meta({
            description:
              'The status message provided for the following key-signing key (KSK) statuses: <code>ACTION_NEEDED</code> or <code>INTERNAL_FAILURE</code>. The status message includes information about what the problem might be and steps that you can take to correct the issue.',
          }),
      )
      .exactOptional(),
    CreatedDate: z
      .intersection(
        TimeStampSchema,
        z.any().meta({ description: 'The date when the key-signing key (KSK) was created.' }),
      )
      .exactOptional(),
    LastModifiedDate: z
      .intersection(
        TimeStampSchema,
        z.any().meta({ description: 'The last time that the key-signing key (KSK) was changed.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A key-signing key (KSK) is a complex type that represents a public/private key pair. The private key is used to generate a digital signature for the zone signing key (ZSK). The public key is stored in the DNS and is used to authenticate the ZSK. A KSK is always associated with a hosted zone; it cannot exist by itself.',
  })

export type KeySigningKey = z.infer<typeof KeySigningKeySchema>

export const CreateKeySigningKeyResponseSchema = z.object({
  ChangeInfo: ChangeInfoSchema,
  KeySigningKey: z.intersection(
    KeySigningKeySchema,
    z.any().meta({ description: 'The key-signing key (KSK) that the request creates.' }),
  ),
})

export type CreateKeySigningKeyResponse = z.infer<typeof CreateKeySigningKeyResponseSchema>

export const InvalidArgumentSchema = z.any()

export type InvalidArgument = z.infer<typeof InvalidArgumentSchema>

export const InvalidKeySigningKeyNameSchema = z.any()

export type InvalidKeySigningKeyName = z.infer<typeof InvalidKeySigningKeyNameSchema>

export const KeySigningKeyAlreadyExistsSchema = z.any()

export type KeySigningKeyAlreadyExists = z.infer<typeof KeySigningKeyAlreadyExistsSchema>

export const TooManyKeySigningKeysSchema = z.any()

export type TooManyKeySigningKeys = z.infer<typeof TooManyKeySigningKeysSchema>

export const QueryLoggingConfigIdSchema = z.string().min(1).max(36)

export type QueryLoggingConfigId = z.infer<typeof QueryLoggingConfigIdSchema>

export const CloudWatchLogsLogGroupArnSchema = z.string()

export type CloudWatchLogsLogGroupArn = z.infer<typeof CloudWatchLogsLogGroupArnSchema>

export const QueryLoggingConfigSchema = z
  .object({
    Id: z.intersection(
      QueryLoggingConfigIdSchema,
      z.any().meta({ description: 'The ID for a configuration for DNS query logging.' }),
    ),
    HostedZoneId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the hosted zone that CloudWatch Logs is logging queries for. ',
        }),
    ),
    CloudWatchLogsLogGroupArn: z.intersection(
      CloudWatchLogsLogGroupArnSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the CloudWatch Logs log group that Amazon Route 53 is publishing logs to.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about a configuration for DNS query logging.',
  })

export type QueryLoggingConfig = z.infer<typeof QueryLoggingConfigSchema>

export const CreateQueryLoggingConfigResponseSchema = z.object({
  QueryLoggingConfig: z.intersection(
    QueryLoggingConfigSchema,
    z
      .any()
      .meta({
        description:
          'A complex type that contains the ID for a query logging configuration, the ID of the hosted zone that you want to log queries for, and the ARN for the log group that you want Amazon Route 53 to send query logs to.',
      }),
  ),
})

export type CreateQueryLoggingConfigResponse = z.infer<
  typeof CreateQueryLoggingConfigResponseSchema
>

export const NoSuchCloudWatchLogsLogGroupSchema = z.any()

export type NoSuchCloudWatchLogsLogGroup = z.infer<typeof NoSuchCloudWatchLogsLogGroupSchema>

export const QueryLoggingConfigAlreadyExistsSchema = z.any()

export type QueryLoggingConfigAlreadyExists = z.infer<typeof QueryLoggingConfigAlreadyExistsSchema>

export const InsufficientCloudWatchLogsResourcePolicySchema = z.any()

export type InsufficientCloudWatchLogsResourcePolicy = z.infer<
  typeof InsufficientCloudWatchLogsResourcePolicySchema
>

export const CreateReusableDelegationSetResponseSchema = z.object({
  DelegationSet: z.intersection(
    DelegationSetSchema,
    z.any().meta({ description: 'A complex type that contains name server information.' }),
  ),
})

export type CreateReusableDelegationSetResponse = z.infer<
  typeof CreateReusableDelegationSetResponseSchema
>

export const DelegationSetAlreadyCreatedSchema = z.any()

export type DelegationSetAlreadyCreated = z.infer<typeof DelegationSetAlreadyCreatedSchema>

export const HostedZoneNotFoundSchema = z.any()

export type HostedZoneNotFound = z.infer<typeof HostedZoneNotFoundSchema>

export const DelegationSetAlreadyReusableSchema = z.any()

export type DelegationSetAlreadyReusable = z.infer<typeof DelegationSetAlreadyReusableSchema>

export const TrafficPolicyIdSchema = z.string().min(1).max(36)

export type TrafficPolicyId = z.infer<typeof TrafficPolicyIdSchema>

export const TrafficPolicyVersionSchema = z.int().min(1).max(1000)

export type TrafficPolicyVersion = z.infer<typeof TrafficPolicyVersionSchema>

export const TrafficPolicyNameSchema = z.string().max(512)

export type TrafficPolicyName = z.infer<typeof TrafficPolicyNameSchema>

export const TrafficPolicyDocumentSchema = z.string().max(102400)

export type TrafficPolicyDocument = z.infer<typeof TrafficPolicyDocumentSchema>

export const TrafficPolicyCommentSchema = z.string().max(1024)

export type TrafficPolicyComment = z.infer<typeof TrafficPolicyCommentSchema>

export const TrafficPolicySchema = z
  .object({
    Id: z.intersection(
      TrafficPolicyIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID that Amazon Route 53 assigned to a traffic policy when you created it.',
        }),
    ),
    Version: z.intersection(
      TrafficPolicyVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version number that Amazon Route 53 assigns to a traffic policy. For a new traffic policy, the value of <code>Version</code> is always 1.',
        }),
    ),
    Name: z.intersection(
      TrafficPolicyNameSchema,
      z
        .any()
        .meta({ description: 'The name that you specified when you created the traffic policy.' }),
    ),
    Type: z.intersection(
      RRTypeSchema,
      z
        .any()
        .meta({
          description:
            'The DNS type of the resource record sets that Amazon Route 53 creates when you use a traffic policy to create a traffic policy instance.',
        }),
    ),
    Document: z.intersection(
      TrafficPolicyDocumentSchema,
      z
        .any()
        .meta({
          description:
            'The definition of a traffic policy in JSON format. You specify the JSON document to use for a new traffic policy in the <code>CreateTrafficPolicy</code> request. For more information about the JSON format, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/api-policies-traffic-policy-document-format.html">Traffic Policy Document Format</a>.',
        }),
    ),
    Comment: z
      .intersection(
        TrafficPolicyCommentSchema,
        z
          .any()
          .meta({
            description:
              'The comment that you specify in the <code>CreateTrafficPolicy</code> request, if any.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains settings for a traffic policy.' })

export type TrafficPolicy = z.infer<typeof TrafficPolicySchema>

export const CreateTrafficPolicyResponseSchema = z
  .object({
    TrafficPolicy: z.intersection(
      TrafficPolicySchema,
      z
        .any()
        .meta({ description: 'A complex type that contains settings for the new traffic policy.' }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response information for the <code>CreateTrafficPolicy</code> request.',
  })

export type CreateTrafficPolicyResponse = z.infer<typeof CreateTrafficPolicyResponseSchema>

export const TooManyTrafficPoliciesSchema = z.any()

export type TooManyTrafficPolicies = z.infer<typeof TooManyTrafficPoliciesSchema>

export const TrafficPolicyAlreadyExistsSchema = z.any()

export type TrafficPolicyAlreadyExists = z.infer<typeof TrafficPolicyAlreadyExistsSchema>

export const InvalidTrafficPolicyDocumentSchema = z.any()

export type InvalidTrafficPolicyDocument = z.infer<typeof InvalidTrafficPolicyDocumentSchema>

export const TrafficPolicyInstanceStateSchema = z.string()

export type TrafficPolicyInstanceState = z.infer<typeof TrafficPolicyInstanceStateSchema>

export const MessageSchema = z.string().max(1024)

export type Message = z.infer<typeof MessageSchema>

export const TrafficPolicyInstanceSchema = z
  .object({
    Id: z.intersection(
      TrafficPolicyInstanceIdSchema,
      z
        .any()
        .meta({
          description: 'The ID that Amazon Route 53 assigned to the new traffic policy instance.',
        }),
    ),
    HostedZoneId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the hosted zone that Amazon Route 53 created resource record sets in.',
        }),
    ),
    Name: z.intersection(
      DNSNameSchema,
      z
        .any()
        .meta({
          description:
            'The DNS name, such as www.example.com, for which Amazon Route 53 responds to queries by using the resource record sets that are associated with this traffic policy instance. ',
        }),
    ),
    TTL: z.intersection(
      TTLSchema,
      z
        .any()
        .meta({
          description:
            'The TTL that Amazon Route 53 assigned to all of the resource record sets that it created in the specified hosted zone.',
        }),
    ),
    State: z.intersection(
      TrafficPolicyInstanceStateSchema,
      z
        .any()
        .meta({
          description:
            "<p>The value of <code>State</code> is one of the following values:</p> <dl> <dt>Applied</dt> <dd> <p>Amazon Route 53 has finished creating resource record sets, and changes have propagated to all Route 53 edge locations.</p> </dd> <dt>Creating</dt> <dd> <p>Route 53 is creating the resource record sets. Use <code>GetTrafficPolicyInstance</code> to confirm that the <code>CreateTrafficPolicyInstance</code> request completed successfully.</p> </dd> <dt>Failed</dt> <dd> <p>Route 53 wasn't able to create or update the resource record sets. When the value of <code>State</code> is <code>Failed</code>, see <code>Message</code> for an explanation of what caused the request to fail.</p> </dd> </dl>",
        }),
    ),
    Message: z.intersection(
      MessageSchema,
      z
        .any()
        .meta({
          description:
            'If <code>State</code> is <code>Failed</code>, an explanation of the reason for the failure. If <code>State</code> is another value, <code>Message</code> is empty.',
        }),
    ),
    TrafficPolicyId: z.intersection(
      TrafficPolicyIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the traffic policy that Amazon Route 53 used to create resource record sets in the specified hosted zone.',
        }),
    ),
    TrafficPolicyVersion: z.intersection(
      TrafficPolicyVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the traffic policy that Amazon Route 53 used to create resource record sets in the specified hosted zone.',
        }),
    ),
    TrafficPolicyType: z.intersection(
      RRTypeSchema,
      z
        .any()
        .meta({
          description:
            'The DNS type that Amazon Route 53 assigned to all of the resource record sets that it created for this traffic policy instance. ',
        }),
    ),
  })
  .meta({
    description: 'A complex type that contains settings for the new traffic policy instance.',
  })

export type TrafficPolicyInstance = z.infer<typeof TrafficPolicyInstanceSchema>

export const CreateTrafficPolicyInstanceResponseSchema = z
  .object({
    TrafficPolicyInstance: z.intersection(
      TrafficPolicyInstanceSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains settings for the new traffic policy instance.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response information for the <code>CreateTrafficPolicyInstance</code> request.',
  })

export type CreateTrafficPolicyInstanceResponse = z.infer<
  typeof CreateTrafficPolicyInstanceResponseSchema
>

export const TooManyTrafficPolicyInstancesSchema = z.any()

export type TooManyTrafficPolicyInstances = z.infer<typeof TooManyTrafficPolicyInstancesSchema>

export const NoSuchTrafficPolicySchema = z.any()

export type NoSuchTrafficPolicy = z.infer<typeof NoSuchTrafficPolicySchema>

export const TrafficPolicyInstanceAlreadyExistsSchema = z.any()

export type TrafficPolicyInstanceAlreadyExists = z.infer<
  typeof TrafficPolicyInstanceAlreadyExistsSchema
>

export const CreateTrafficPolicyVersionResponseSchema = z
  .object({
    TrafficPolicy: z.intersection(
      TrafficPolicySchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains settings for the new version of the traffic policy.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response information for the <code>CreateTrafficPolicyVersion</code> request.',
  })

export type CreateTrafficPolicyVersionResponse = z.infer<
  typeof CreateTrafficPolicyVersionResponseSchema
>

export const TooManyTrafficPolicyVersionsForCurrentPolicySchema = z.any()

export type TooManyTrafficPolicyVersionsForCurrentPolicy = z.infer<
  typeof TooManyTrafficPolicyVersionsForCurrentPolicySchema
>

export const CreateVPCAssociationAuthorizationResponseSchema = z
  .object({
    HostedZoneId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the hosted zone that you authorized associating a VPC with.',
        }),
    ),
    VPC: z.intersection(
      VPCSchema,
      z.any().meta({ description: 'The VPC that you authorized associating with a hosted zone.' }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response information from a <code>CreateVPCAssociationAuthorization</code> request.',
  })

export type CreateVPCAssociationAuthorizationResponse = z.infer<
  typeof CreateVPCAssociationAuthorizationResponseSchema
>

export const TooManyVPCAssociationAuthorizationsSchema = z.any()

export type TooManyVPCAssociationAuthorizations = z.infer<
  typeof TooManyVPCAssociationAuthorizationsSchema
>

export const DeactivateKeySigningKeyResponseSchema = z.object({ ChangeInfo: ChangeInfoSchema })

export type DeactivateKeySigningKeyResponse = z.infer<typeof DeactivateKeySigningKeyResponseSchema>

export const KeySigningKeyInUseSchema = z.any()

export type KeySigningKeyInUse = z.infer<typeof KeySigningKeyInUseSchema>

export const KeySigningKeyInParentDSRecordSchema = z.any()

export type KeySigningKeyInParentDSRecord = z.infer<typeof KeySigningKeyInParentDSRecordSchema>

export const DeleteCidrCollectionResponseSchema = z.object({})

export type DeleteCidrCollectionResponse = z.infer<typeof DeleteCidrCollectionResponseSchema>

export const CidrCollectionInUseExceptionSchema = z.any()

export type CidrCollectionInUseException = z.infer<typeof CidrCollectionInUseExceptionSchema>

export const DeleteHealthCheckResponseSchema = z
  .object({})
  .meta({ description: 'An empty element.' })

export type DeleteHealthCheckResponse = z.infer<typeof DeleteHealthCheckResponseSchema>

export const HealthCheckInUseSchema = z.any()

export type HealthCheckInUse = z.infer<typeof HealthCheckInUseSchema>

export const DeleteHostedZoneResponseSchema = z
  .object({
    ChangeInfo: z.intersection(
      ChangeInfoSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains the ID, the status, and the date and time of a request to delete a hosted zone.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response to a <code>DeleteHostedZone</code> request.',
  })

export type DeleteHostedZoneResponse = z.infer<typeof DeleteHostedZoneResponseSchema>

export const HostedZoneNotEmptySchema = z.any()

export type HostedZoneNotEmpty = z.infer<typeof HostedZoneNotEmptySchema>

export const DeleteKeySigningKeyResponseSchema = z.object({ ChangeInfo: ChangeInfoSchema })

export type DeleteKeySigningKeyResponse = z.infer<typeof DeleteKeySigningKeyResponseSchema>

export const DeleteQueryLoggingConfigResponseSchema = z.object({})

export type DeleteQueryLoggingConfigResponse = z.infer<
  typeof DeleteQueryLoggingConfigResponseSchema
>

export const NoSuchQueryLoggingConfigSchema = z.any()

export type NoSuchQueryLoggingConfig = z.infer<typeof NoSuchQueryLoggingConfigSchema>

export const DeleteReusableDelegationSetResponseSchema = z
  .object({})
  .meta({ description: 'An empty element.' })

export type DeleteReusableDelegationSetResponse = z.infer<
  typeof DeleteReusableDelegationSetResponseSchema
>

export const DelegationSetInUseSchema = z.any()

export type DelegationSetInUse = z.infer<typeof DelegationSetInUseSchema>

export const DeleteTrafficPolicyResponseSchema = z
  .object({})
  .meta({ description: 'An empty element.' })

export type DeleteTrafficPolicyResponse = z.infer<typeof DeleteTrafficPolicyResponseSchema>

export const TrafficPolicyInUseSchema = z.any()

export type TrafficPolicyInUse = z.infer<typeof TrafficPolicyInUseSchema>

export const DeleteTrafficPolicyInstanceResponseSchema = z
  .object({})
  .meta({ description: 'An empty element.' })

export type DeleteTrafficPolicyInstanceResponse = z.infer<
  typeof DeleteTrafficPolicyInstanceResponseSchema
>

export const NoSuchTrafficPolicyInstanceSchema = z.any()

export type NoSuchTrafficPolicyInstance = z.infer<typeof NoSuchTrafficPolicyInstanceSchema>

export const DeleteVPCAssociationAuthorizationResponseSchema = z
  .object({})
  .meta({ description: 'Empty response for the request.' })

export type DeleteVPCAssociationAuthorizationResponse = z.infer<
  typeof DeleteVPCAssociationAuthorizationResponseSchema
>

export const VPCAssociationAuthorizationNotFoundSchema = z.any()

export type VPCAssociationAuthorizationNotFound = z.infer<
  typeof VPCAssociationAuthorizationNotFoundSchema
>

export const DisableHostedZoneDNSSECResponseSchema = z.object({ ChangeInfo: ChangeInfoSchema })

export type DisableHostedZoneDNSSECResponse = z.infer<typeof DisableHostedZoneDNSSECResponseSchema>

export const DNSSECNotFoundSchema = z.any()

export type DNSSECNotFound = z.infer<typeof DNSSECNotFoundSchema>

export const DisassociateVPCFromHostedZoneResponseSchema = z
  .object({
    ChangeInfo: z.intersection(
      ChangeInfoSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that describes the changes made to the specified private hosted zone.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response information for the disassociate request.',
  })

export type DisassociateVPCFromHostedZoneResponse = z.infer<
  typeof DisassociateVPCFromHostedZoneResponseSchema
>

export const VPCAssociationNotFoundSchema = z.any()

export type VPCAssociationNotFound = z.infer<typeof VPCAssociationNotFoundSchema>

export const LastVPCAssociationSchema = z.any()

export type LastVPCAssociation = z.infer<typeof LastVPCAssociationSchema>

export const EnableHostedZoneDNSSECResponseSchema = z.object({ ChangeInfo: ChangeInfoSchema })

export type EnableHostedZoneDNSSECResponse = z.infer<typeof EnableHostedZoneDNSSECResponseSchema>

export const KeySigningKeyWithActiveStatusNotFoundSchema = z.any()

export type KeySigningKeyWithActiveStatusNotFound = z.infer<
  typeof KeySigningKeyWithActiveStatusNotFoundSchema
>

export const HostedZonePartiallyDelegatedSchema = z.any()

export type HostedZonePartiallyDelegated = z.infer<typeof HostedZonePartiallyDelegatedSchema>

export const AccountLimitTypeSchema = z.enum([
  'MAX_HEALTH_CHECKS_BY_OWNER',
  'MAX_HOSTED_ZONES_BY_OWNER',
  'MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER',
  'MAX_REUSABLE_DELEGATION_SETS_BY_OWNER',
  'MAX_TRAFFIC_POLICIES_BY_OWNER',
])

export type AccountLimitType = z.infer<typeof AccountLimitTypeSchema>

export const LimitValueSchema = z.int().min(1)

export type LimitValue = z.infer<typeof LimitValueSchema>

export const AccountLimitSchema = z
  .object({
    Type: z.intersection(
      AccountLimitTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The limit that you requested. Valid values include the following:</p> <ul> <li> <p> <b>MAX_HEALTH_CHECKS_BY_OWNER</b>: The maximum number of health checks that you can create using the current account.</p> </li> <li> <p> <b>MAX_HOSTED_ZONES_BY_OWNER</b>: The maximum number of hosted zones that you can create using the current account.</p> </li> <li> <p> <b>MAX_REUSABLE_DELEGATION_SETS_BY_OWNER</b>: The maximum number of reusable delegation sets that you can create using the current account.</p> </li> <li> <p> <b>MAX_TRAFFIC_POLICIES_BY_OWNER</b>: The maximum number of traffic policies that you can create using the current account.</p> </li> <li> <p> <b>MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER</b>: The maximum number of traffic policy instances that you can create using the current account. (Traffic policy instances are referred to as traffic flow policy records in the Amazon Route 53 console.)</p> </li> </ul>',
        }),
    ),
    Value: z.intersection(
      LimitValueSchema,
      z
        .any()
        .meta({
          description:
            'The current value for the limit that is specified by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AccountLimit.html#Route53-Type-AccountLimit-Type">Type</a>.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
  })

export type AccountLimit = z.infer<typeof AccountLimitSchema>

export const UsageCountSchema = z.int().min(0)

export type UsageCount = z.infer<typeof UsageCountSchema>

export const GetAccountLimitResponseSchema = z
  .object({
    Limit: z.intersection(
      AccountLimitSchema,
      z
        .any()
        .meta({
          description:
            'The current setting for the specified limit. For example, if you specified <code>MAX_HEALTH_CHECKS_BY_OWNER</code> for the value of <code>Type</code> in the request, the value of <code>Limit</code> is the maximum number of health checks that you can create using the current account.',
        }),
    ),
    Count: z.intersection(
      UsageCountSchema,
      z
        .any()
        .meta({
          description:
            'The current number of entities that you have created of the specified type. For example, if you specified <code>MAX_HEALTH_CHECKS_BY_OWNER</code> for the value of <code>Type</code> in the request, the value of <code>Count</code> is the current number of health checks that you have created using the current account.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the requested limit. ' })

export type GetAccountLimitResponse = z.infer<typeof GetAccountLimitResponseSchema>

export const GetChangeResponseSchema = z
  .object({
    ChangeInfo: z.intersection(
      ChangeInfoSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains information about the specified change batch.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the <code>ChangeInfo</code> element.' })

export type GetChangeResponse = z.infer<typeof GetChangeResponseSchema>

export const NoSuchChangeSchema = z.any()

export type NoSuchChange = z.infer<typeof NoSuchChangeSchema>

export const IPAddressCidrSchema = z.string()

export type IPAddressCidr = z.infer<typeof IPAddressCidrSchema>

export const CheckerIpRangesSchema = z.array(IPAddressCidrSchema)

export type CheckerIpRanges = z.infer<typeof CheckerIpRangesSchema>

export const GetCheckerIpRangesResponseSchema = z
  .object({
    CheckerIpRanges: z.intersection(
      CheckerIpRangesSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains sorted list of IP ranges in CIDR format for Amazon Route 53 health checkers.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the <code>CheckerIpRanges</code> element.' })

export type GetCheckerIpRangesResponse = z.infer<typeof GetCheckerIpRangesResponseSchema>

export const ServeSignatureSchema = z.string().min(1).max(1024)

export type ServeSignature = z.infer<typeof ServeSignatureSchema>

export const DNSSECStatusSchema = z
  .object({
    ServeSignature: z
      .intersection(
        ServeSignatureSchema,
        z
          .any()
          .meta({
            description:
              '<p>A string that represents the current hosted zone signing status.</p> <p>Status can have one of the following values:</p> <dl> <dt>SIGNING</dt> <dd> <p>DNSSEC signing is enabled for the hosted zone.</p> </dd> <dt>NOT_SIGNING</dt> <dd> <p>DNSSEC signing is not enabled for the hosted zone.</p> </dd> <dt>DELETING</dt> <dd> <p>DNSSEC signing is in the process of being removed for the hosted zone.</p> </dd> <dt>ACTION_NEEDED</dt> <dd> <p>There is a problem with signing in the hosted zone that requires you to take action to resolve. For example, the customer managed key might have been deleted, or the permissions for the customer managed key might have been changed.</p> </dd> <dt>INTERNAL_FAILURE</dt> <dd> <p>There was an error during a request. Before you can continue to work with DNSSEC signing, including with key-signing keys (KSKs), you must correct the problem by enabling or disabling DNSSEC signing for the hosted zone.</p> </dd> </dl>',
          }),
      )
      .exactOptional(),
    StatusMessage: z
      .intersection(
        SigningKeyStatusMessageSchema,
        z
          .any()
          .meta({
            description:
              'The status message provided for the following DNSSEC signing status: <code>INTERNAL_FAILURE</code>. The status message includes information about what the problem might be and steps that you can take to correct the issue.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A string repesenting the status of DNSSEC signing.' })

export type DNSSECStatus = z.infer<typeof DNSSECStatusSchema>

export const KeySigningKeysSchema = z.array(KeySigningKeySchema)

export type KeySigningKeys = z.infer<typeof KeySigningKeysSchema>

export const GetDNSSECResponseSchema = z.object({
  Status: z.intersection(
    DNSSECStatusSchema,
    z.any().meta({ description: 'A string repesenting the status of DNSSEC.' }),
  ),
  KeySigningKeys: z.intersection(
    KeySigningKeysSchema,
    z.any().meta({ description: 'The key-signing keys (KSKs) in your account.' }),
  ),
})

export type GetDNSSECResponse = z.infer<typeof GetDNSSECResponseSchema>

export const GeoLocationContinentNameSchema = z.string().min(1).max(32)

export type GeoLocationContinentName = z.infer<typeof GeoLocationContinentNameSchema>

export const GeoLocationCountryNameSchema = z.string().min(1).max(64)

export type GeoLocationCountryName = z.infer<typeof GeoLocationCountryNameSchema>

export const GeoLocationSubdivisionNameSchema = z.string().min(1).max(64)

export type GeoLocationSubdivisionName = z.infer<typeof GeoLocationSubdivisionNameSchema>

export const GeoLocationDetailsSchema = z
  .object({
    ContinentCode: z
      .intersection(
        GeoLocationContinentCodeSchema,
        z.any().meta({ description: 'The two-letter code for the continent.' }),
      )
      .exactOptional(),
    ContinentName: z
      .intersection(
        GeoLocationContinentNameSchema,
        z.any().meta({ description: 'The full name of the continent.' }),
      )
      .exactOptional(),
    CountryCode: z
      .intersection(
        GeoLocationCountryCodeSchema,
        z.any().meta({ description: 'The two-letter code for the country.' }),
      )
      .exactOptional(),
    CountryName: z
      .intersection(
        GeoLocationCountryNameSchema,
        z.any().meta({ description: 'The name of the country.' }),
      )
      .exactOptional(),
    SubdivisionCode: z
      .intersection(
        GeoLocationSubdivisionCodeSchema,
        z
          .any()
          .meta({
            description:
              'The code for the subdivision, such as a particular state within the United States. For a list of US state abbreviations, see <a href="https://pe.usps.com/text/pub28/28apb.htm">Appendix B: Two–Letter State and Possession Abbreviations</a> on the United States Postal Service website. For a list of all supported subdivision codes, use the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListGeoLocations.html">ListGeoLocations</a> API.',
          }),
      )
      .exactOptional(),
    SubdivisionName: z
      .intersection(
        GeoLocationSubdivisionNameSchema,
        z
          .any()
          .meta({
            description:
              'The full name of the subdivision. Route 53 currently supports only states in the United States.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains the codes and full continent, country, and subdivision names for the specified <code>geolocation</code> code.',
  })

export type GeoLocationDetails = z.infer<typeof GeoLocationDetailsSchema>

export const GetGeoLocationResponseSchema = z
  .object({
    GeoLocationDetails: z.intersection(
      GeoLocationDetailsSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains the codes and full continent, country, and subdivision names for the specified geolocation code.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response information for the specified geolocation code.',
  })

export type GetGeoLocationResponse = z.infer<typeof GetGeoLocationResponseSchema>

export const NoSuchGeoLocationSchema = z.any()

export type NoSuchGeoLocation = z.infer<typeof NoSuchGeoLocationSchema>

export const GetHealthCheckResponseSchema = z
  .object({
    HealthCheck: z.intersection(
      HealthCheckSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about one health check that is associated with the current Amazon Web Services account.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response to a <code>GetHealthCheck</code> request.',
  })

export type GetHealthCheckResponse = z.infer<typeof GetHealthCheckResponseSchema>

export const IncompatibleVersionSchema = z.any()

export type IncompatibleVersion = z.infer<typeof IncompatibleVersionSchema>

export const HealthCheckCountSchema = z.int()

export type HealthCheckCount = z.infer<typeof HealthCheckCountSchema>

export const GetHealthCheckCountResponseSchema = z
  .object({
    HealthCheckCount: z.intersection(
      HealthCheckCountSchema,
      z
        .any()
        .meta({
          description:
            'The number of health checks associated with the current Amazon Web Services account.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response to a <code>GetHealthCheckCount</code> request.',
  })

export type GetHealthCheckCountResponse = z.infer<typeof GetHealthCheckCountResponseSchema>

export const StatusSchema = z.string()

export type Status = z.infer<typeof StatusSchema>

export const StatusReportSchema = z
  .object({
    Status: z
      .intersection(
        StatusSchema,
        z
          .any()
          .meta({
            description:
              'A description of the status of the health check endpoint as reported by one of the Amazon Route 53 health checkers.',
          }),
      )
      .exactOptional(),
    CheckedTime: z
      .intersection(
        TimeStampSchema,
        z
          .any()
          .meta({
            description:
              'The date and time that the health checker performed the health check in <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a> and Coordinated Universal Time (UTC). For example, the value <code>2017-03-27T17:48:16.751Z</code> represents March 27, 2017 at 17:48:16.751 UTC.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains the status that one Amazon Route 53 health checker reports and the time of the health check.',
  })

export type StatusReport = z.infer<typeof StatusReportSchema>

export const HealthCheckObservationSchema = z
  .object({
    Region: z
      .intersection(
        HealthCheckRegionSchema,
        z
          .any()
          .meta({
            description:
              'The region of the Amazon Route 53 health checker that provided the status in <code>StatusReport</code>.',
          }),
      )
      .exactOptional(),
    IPAddress: z
      .intersection(
        IPAddressSchema,
        z
          .any()
          .meta({
            description:
              'The IP address of the Amazon Route 53 health checker that provided the failure reason in <code>StatusReport</code>.',
          }),
      )
      .exactOptional(),
    StatusReport: z
      .intersection(
        StatusReportSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains the last failure reason as reported by one Amazon Route 53 health checker and the time of the failed health check.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains the last failure reason as reported by one Amazon Route 53 health checker.',
  })

export type HealthCheckObservation = z.infer<typeof HealthCheckObservationSchema>

export const HealthCheckObservationsSchema = z.array(
  z.intersection(HealthCheckObservationSchema, z.any()),
)

export type HealthCheckObservations = z.infer<typeof HealthCheckObservationsSchema>

export const GetHealthCheckLastFailureReasonResponseSchema = z
  .object({
    HealthCheckObservations: z.intersection(
      HealthCheckObservationsSchema,
      z
        .any()
        .meta({
          description:
            'A list that contains one <code>Observation</code> element for each Amazon Route 53 health checker that is reporting a last failure reason. ',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response to a <code>GetHealthCheckLastFailureReason</code> request.',
  })

export type GetHealthCheckLastFailureReasonResponse = z.infer<
  typeof GetHealthCheckLastFailureReasonResponseSchema
>

export const GetHealthCheckStatusResponseSchema = z
  .object({
    HealthCheckObservations: z.intersection(
      HealthCheckObservationsSchema,
      z
        .any()
        .meta({
          description:
            'A list that contains one <code>HealthCheckObservation</code> element for each Amazon Route 53 health checker that is reporting a status about the health check endpoint.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response to a <code>GetHealthCheck</code> request.',
  })

export type GetHealthCheckStatusResponse = z.infer<typeof GetHealthCheckStatusResponseSchema>

export const VPCsSchema = z
  .array(z.intersection(VPCSchema, z.any()))
  .min(1)
  .meta({ description: '(Private hosted zones only) A list of <code>VPC</code> elements.' })

export type VPCs = z.infer<typeof VPCsSchema>

export const GetHostedZoneResponseSchema = z
  .object({
    HostedZone: z.intersection(
      HostedZoneSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains general information about the specified hosted zone.',
        }),
    ),
    DelegationSet: z
      .intersection(
        DelegationSetSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that lists the Amazon Route 53 name servers for the specified hosted zone.',
          }),
      )
      .exactOptional(),
    VPCs: z
      .intersection(
        VPCsSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains information about the VPCs that are associated with the specified hosted zone.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contain the response to a <code>GetHostedZone</code> request.',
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
  })

export type GetHostedZoneResponse = z.infer<typeof GetHostedZoneResponseSchema>

export const HostedZoneCountSchema = z.int()

export type HostedZoneCount = z.infer<typeof HostedZoneCountSchema>

export const GetHostedZoneCountResponseSchema = z
  .object({
    HostedZoneCount: z.intersection(
      HostedZoneCountSchema,
      z
        .any()
        .meta({
          description:
            'The total number of public and private hosted zones that are associated with the current Amazon Web Services account.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response to a <code>GetHostedZoneCount</code> request.',
  })

export type GetHostedZoneCountResponse = z.infer<typeof GetHostedZoneCountResponseSchema>

export const HostedZoneLimitTypeSchema = z.enum([
  'MAX_RRSETS_BY_ZONE',
  'MAX_VPCS_ASSOCIATED_BY_ZONE',
])

export type HostedZoneLimitType = z.infer<typeof HostedZoneLimitTypeSchema>

export const HostedZoneLimitSchema = z
  .object({
    Type: z.intersection(
      HostedZoneLimitTypeSchema,
      z
        .any()
        .meta({
          description:
            '<p>The limit that you requested. Valid values include the following:</p> <ul> <li> <p> <b>MAX_RRSETS_BY_ZONE</b>: The maximum number of records that you can create in the specified hosted zone.</p> </li> <li> <p> <b>MAX_VPCS_ASSOCIATED_BY_ZONE</b>: The maximum number of Amazon VPCs that you can associate with the specified private hosted zone.</p> </li> </ul>',
        }),
    ),
    Value: z.intersection(
      LimitValueSchema,
      z
        .any()
        .meta({
          description: 'The current value for the limit that is specified by <code>Type</code>.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
  })

export type HostedZoneLimit = z.infer<typeof HostedZoneLimitSchema>

export const GetHostedZoneLimitResponseSchema = z
  .object({
    Limit: z.intersection(
      HostedZoneLimitSchema,
      z
        .any()
        .meta({
          description:
            'The current setting for the specified limit. For example, if you specified <code>MAX_RRSETS_BY_ZONE</code> for the value of <code>Type</code> in the request, the value of <code>Limit</code> is the maximum number of records that you can create in the specified hosted zone.',
        }),
    ),
    Count: z.intersection(
      UsageCountSchema,
      z
        .any()
        .meta({
          description:
            'The current number of entities that you have created of the specified type. For example, if you specified <code>MAX_RRSETS_BY_ZONE</code> for the value of <code>Type</code> in the request, the value of <code>Count</code> is the current number of records that you have created in the specified hosted zone.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the requested limit. ' })

export type GetHostedZoneLimitResponse = z.infer<typeof GetHostedZoneLimitResponseSchema>

export const HostedZoneNotPrivateSchema = z.any()

export type HostedZoneNotPrivate = z.infer<typeof HostedZoneNotPrivateSchema>

export const GetQueryLoggingConfigResponseSchema = z.object({
  QueryLoggingConfig: z.intersection(
    QueryLoggingConfigSchema,
    z
      .any()
      .meta({
        description:
          'A complex type that contains information about the query logging configuration that you specified in a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetQueryLoggingConfig.html">GetQueryLoggingConfig</a> request.',
      }),
  ),
})

export type GetQueryLoggingConfigResponse = z.infer<typeof GetQueryLoggingConfigResponseSchema>

export const GetReusableDelegationSetResponseSchema = z
  .object({
    DelegationSet: z.intersection(
      DelegationSetSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about the reusable delegation set.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response to the <code>GetReusableDelegationSet</code> request.',
  })

export type GetReusableDelegationSetResponse = z.infer<
  typeof GetReusableDelegationSetResponseSchema
>

export const ReusableDelegationSetLimitTypeSchema = z.literal(
  'MAX_ZONES_BY_REUSABLE_DELEGATION_SET',
)

export type ReusableDelegationSetLimitType = z.infer<typeof ReusableDelegationSetLimitTypeSchema>

export const ReusableDelegationSetLimitSchema = z
  .object({
    Type: z.intersection(
      ReusableDelegationSetLimitTypeSchema,
      z
        .any()
        .meta({
          description:
            'The limit that you requested: <code>MAX_ZONES_BY_REUSABLE_DELEGATION_SET</code>, the maximum number of hosted zones that you can associate with the specified reusable delegation set.',
        }),
    ),
    Value: z.intersection(
      LimitValueSchema,
      z
        .any()
        .meta({
          description:
            'The current value for the <code>MAX_ZONES_BY_REUSABLE_DELEGATION_SET</code> limit.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
  })

export type ReusableDelegationSetLimit = z.infer<typeof ReusableDelegationSetLimitSchema>

export const GetReusableDelegationSetLimitResponseSchema = z
  .object({
    Limit: z.intersection(
      ReusableDelegationSetLimitSchema,
      z
        .any()
        .meta({
          description:
            'The current setting for the limit on hosted zones that you can associate with the specified reusable delegation set.',
        }),
    ),
    Count: z.intersection(
      UsageCountSchema,
      z
        .any()
        .meta({
          description:
            'The current number of hosted zones that you can associate with the specified reusable delegation set.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the requested limit. ' })

export type GetReusableDelegationSetLimitResponse = z.infer<
  typeof GetReusableDelegationSetLimitResponseSchema
>

export const GetTrafficPolicyResponseSchema = z
  .object({
    TrafficPolicy: z.intersection(
      TrafficPolicySchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains settings for the specified traffic policy.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the response information for the request.' })

export type GetTrafficPolicyResponse = z.infer<typeof GetTrafficPolicyResponseSchema>

export const GetTrafficPolicyInstanceResponseSchema = z
  .object({
    TrafficPolicyInstance: z.intersection(
      TrafficPolicyInstanceSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains settings for the traffic policy instance.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
  })

export type GetTrafficPolicyInstanceResponse = z.infer<
  typeof GetTrafficPolicyInstanceResponseSchema
>

export const TrafficPolicyInstanceCountSchema = z.int()

export type TrafficPolicyInstanceCount = z.infer<typeof TrafficPolicyInstanceCountSchema>

export const GetTrafficPolicyInstanceCountResponseSchema = z
  .object({
    TrafficPolicyInstanceCount: z.intersection(
      TrafficPolicyInstanceCountSchema,
      z
        .any()
        .meta({
          description:
            'The number of traffic policy instances that are associated with the current Amazon Web Services account.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
  })

export type GetTrafficPolicyInstanceCountResponse = z.infer<
  typeof GetTrafficPolicyInstanceCountResponseSchema
>

export const PaginationTokenSchema = z.string().max(1024)

export type PaginationToken = z.infer<typeof PaginationTokenSchema>

export const CidrBlockSummarySchema = z
  .object({
    CidrBlock: z
      .intersection(CidrSchema, z.any().meta({ description: 'Value for the CIDR block.' }))
      .exactOptional(),
    LocationName: z
      .intersection(
        CidrLocationNameDefaultNotAllowedSchema,
        z.any().meta({ description: 'The location name of the CIDR block.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that lists the CIDR blocks.' })

export type CidrBlockSummary = z.infer<typeof CidrBlockSummarySchema>

export const CidrBlockSummariesSchema = z.array(CidrBlockSummarySchema)

export type CidrBlockSummaries = z.infer<typeof CidrBlockSummariesSchema>

export const ListCidrBlocksResponseSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>An opaque pagination token to indicate where the service is to begin enumerating results. </p> <p>If no value is provided, the listing of results starts from the beginning.</p>',
        }),
    )
    .exactOptional(),
  CidrBlocks: z
    .intersection(
      CidrBlockSummariesSchema,
      z
        .any()
        .meta({ description: 'A complex type that contains information about the CIDR blocks.' }),
    )
    .exactOptional(),
})

export type ListCidrBlocksResponse = z.infer<typeof ListCidrBlocksResponseSchema>

export const NoSuchCidrLocationExceptionSchema = z.any()

export type NoSuchCidrLocationException = z.infer<typeof NoSuchCidrLocationExceptionSchema>

export const CollectionSummarySchema = z
  .object({
    Arn: z
      .intersection(
        ARNSchema,
        z
          .any()
          .meta({
            description:
              'The ARN of the collection summary. Can be used to reference the collection in IAM policy or cross-account.',
          }),
      )
      .exactOptional(),
    Id: z
      .intersection(UUIDSchema, z.any().meta({ description: 'Unique ID for the CIDR collection.' }))
      .exactOptional(),
    Name: z
      .intersection(
        CollectionNameSchema,
        z.any().meta({ description: 'The name of a CIDR collection.' }),
      )
      .exactOptional(),
    Version: z
      .intersection(
        CollectionVersionSchema,
        z
          .any()
          .meta({
            description:
              'A sequential counter that Route 53 sets to 1 when you create a CIDR collection and increments by 1 each time you update settings for the CIDR collection.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that is an entry in an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CidrCollection.html">CidrCollection</a> array.',
  })

export type CollectionSummary = z.infer<typeof CollectionSummarySchema>

export const CollectionSummariesSchema = z.array(CollectionSummarySchema)

export type CollectionSummaries = z.infer<typeof CollectionSummariesSchema>

export const ListCidrCollectionsResponseSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>An opaque pagination token to indicate where the service is to begin enumerating results.</p> <p>If no value is provided, the listing of results starts from the beginning.</p>',
        }),
    )
    .exactOptional(),
  CidrCollections: z
    .intersection(
      CollectionSummariesSchema,
      z.any().meta({ description: 'A complex type with information about the CIDR collection.' }),
    )
    .exactOptional(),
})

export type ListCidrCollectionsResponse = z.infer<typeof ListCidrCollectionsResponseSchema>

export const LocationSummarySchema = z
  .object({
    LocationName: z
      .intersection(
        CidrLocationNameDefaultAllowedSchema,
        z.any().meta({ description: 'A string that specifies a location name.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type that contains information about the CIDR location.' })

export type LocationSummary = z.infer<typeof LocationSummarySchema>

export const LocationSummariesSchema = z.array(LocationSummarySchema)

export type LocationSummaries = z.infer<typeof LocationSummariesSchema>

export const ListCidrLocationsResponseSchema = z.object({
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>An opaque pagination token to indicate where the service is to begin enumerating results.</p> <p>If no value is provided, the listing of results starts from the beginning.</p>',
        }),
    )
    .exactOptional(),
  CidrLocations: z
    .intersection(
      LocationSummariesSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains information about the list of CIDR locations.',
        }),
    )
    .exactOptional(),
})

export type ListCidrLocationsResponse = z.infer<typeof ListCidrLocationsResponseSchema>

export const GeoLocationDetailsListSchema = z.array(
  z.intersection(GeoLocationDetailsSchema, z.any()),
)

export type GeoLocationDetailsList = z.infer<typeof GeoLocationDetailsListSchema>

export const PageTruncatedSchema = z.boolean()

export type PageTruncated = z.infer<typeof PageTruncatedSchema>

export const PageMaxItemsSchema = z.string()

export type PageMaxItems = z.infer<typeof PageMaxItemsSchema>

export const ListGeoLocationsResponseSchema = z
  .object({
    GeoLocationDetailsList: z.intersection(
      GeoLocationDetailsListSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains one <code>GeoLocationDetails</code> element for each location that Amazon Route 53 supports for geolocation.',
        }),
    ),
    IsTruncated: z.intersection(
      PageTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'A value that indicates whether more locations remain to be listed after the last location in this response. If so, the value of <code>IsTruncated</code> is <code>true</code>. To get more values, submit another request and include the values of <code>NextContinentCode</code>, <code>NextCountryCode</code>, and <code>NextSubdivisionCode</code> in the <code>startcontinentcode</code>, <code>startcountrycode</code>, and <code>startsubdivisioncode</code>, as applicable.',
        }),
    ),
    NextContinentCode: z
      .intersection(
        GeoLocationContinentCodeSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, you can make a follow-up request to display more locations. Enter the value of <code>NextContinentCode</code> in the <code>startcontinentcode</code> parameter in another <code>ListGeoLocations</code> request.',
          }),
      )
      .exactOptional(),
    NextCountryCode: z
      .intersection(
        GeoLocationCountryCodeSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, you can make a follow-up request to display more locations. Enter the value of <code>NextCountryCode</code> in the <code>startcountrycode</code> parameter in another <code>ListGeoLocations</code> request.',
          }),
      )
      .exactOptional(),
    NextSubdivisionCode: z
      .intersection(
        GeoLocationSubdivisionCodeSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, you can make a follow-up request to display more locations. Enter the value of <code>NextSubdivisionCode</code> in the <code>startsubdivisioncode</code> parameter in another <code>ListGeoLocations</code> request.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      PageMaxItemsSchema,
      z
        .any()
        .meta({
          description: 'The value that you specified for <code>MaxItems</code> in the request.',
        }),
    ),
  })
  .meta({ description: 'A complex type containing the response information for the request.' })

export type ListGeoLocationsResponse = z.infer<typeof ListGeoLocationsResponseSchema>

export const HealthChecksSchema = z.array(z.intersection(HealthCheckSchema, z.any()))

export type HealthChecks = z.infer<typeof HealthChecksSchema>

export const PageMarkerSchema = z.string().max(64)

export type PageMarker = z.infer<typeof PageMarkerSchema>

export const ListHealthChecksResponseSchema = z
  .object({
    HealthChecks: z.intersection(
      HealthChecksSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains one <code>HealthCheck</code> element for each health check that is associated with the current Amazon Web Services account.',
        }),
    ),
    Marker: z.intersection(
      PageMarkerSchema,
      z
        .any()
        .meta({
          description:
            'For the second and subsequent calls to <code>ListHealthChecks</code>, <code>Marker</code> is the value that you specified for the <code>marker</code> parameter in the previous request.',
        }),
    ),
    IsTruncated: z.intersection(
      PageTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more health checks to be listed. If the response was truncated, you can get the next group of health checks by submitting another <code>ListHealthChecks</code> request and specifying the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
        }),
    ),
    NextMarker: z
      .intersection(
        PageMarkerSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextMarker</code> identifies the first health check that Amazon Route 53 returns if you submit another <code>ListHealthChecks</code> request and specify the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      PageMaxItemsSchema,
      z
        .any()
        .meta({
          description:
            'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListHealthChecks</code> that produced the current response.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response to a <code>ListHealthChecks</code> request.',
  })

export type ListHealthChecksResponse = z.infer<typeof ListHealthChecksResponseSchema>

export const HostedZonesSchema = z.array(z.intersection(HostedZoneSchema, z.any()))

export type HostedZones = z.infer<typeof HostedZonesSchema>

export const ListHostedZonesResponseSchema = z.object({
  HostedZones: z.intersection(
    HostedZonesSchema,
    z
      .any()
      .meta({
        description: 'A complex type that contains general information about the hosted zone.',
      }),
  ),
  Marker: z.intersection(
    PageMarkerSchema,
    z
      .any()
      .meta({
        description:
          'For the second and subsequent calls to <code>ListHostedZones</code>, <code>Marker</code> is the value that you specified for the <code>marker</code> parameter in the request that produced the current response.',
      }),
  ),
  IsTruncated: z.intersection(
    PageTruncatedSchema,
    z
      .any()
      .meta({
        description:
          'A flag indicating whether there are more hosted zones to be listed. If the response was truncated, you can get more hosted zones by submitting another <code>ListHostedZones</code> request and specifying the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
      }),
  ),
  NextMarker: z
    .intersection(
      PageMarkerSchema,
      z
        .any()
        .meta({
          description:
            '<p>If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextMarker</code> identifies the first hosted zone in the next group of hosted zones. Submit another <code>ListHostedZones</code> request, and specify the value of <code>NextMarker</code> from the response in the <code>marker</code> parameter.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
        }),
    )
    .exactOptional(),
  MaxItems: z.intersection(
    PageMaxItemsSchema,
    z
      .any()
      .meta({
        description:
          'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListHostedZones</code> that produced the current response.',
      }),
  ),
})

export type ListHostedZonesResponse = z.infer<typeof ListHostedZonesResponseSchema>

export const ListHostedZonesByNameResponseSchema = z
  .object({
    HostedZones: z.intersection(
      HostedZonesSchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains general information about the hosted zone.',
        }),
    ),
    DNSName: z
      .intersection(
        DNSNameSchema,
        z
          .any()
          .meta({
            description:
              'For the second and subsequent calls to <code>ListHostedZonesByName</code>, <code>DNSName</code> is the value that you specified for the <code>dnsname</code> parameter in the request that produced the current response.',
          }),
      )
      .exactOptional(),
    HostedZoneId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'The ID that Amazon Route 53 assigned to the hosted zone when you created it.',
          }),
      )
      .exactOptional(),
    IsTruncated: z.intersection(
      PageTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more hosted zones to be listed. If the response was truncated, you can get the next group of <code>maxitems</code> hosted zones by calling <code>ListHostedZonesByName</code> again and specifying the values of <code>NextDNSName</code> and <code>NextHostedZoneId</code> elements in the <code>dnsname</code> and <code>hostedzoneid</code> parameters.',
        }),
    ),
    NextDNSName: z
      .intersection(
        DNSNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>IsTruncated</code> is true, the value of <code>NextDNSName</code> is the name of the first hosted zone in the next group of <code>maxitems</code> hosted zones. Call <code>ListHostedZonesByName</code> again and specify the value of <code>NextDNSName</code> and <code>NextHostedZoneId</code> in the <code>dnsname</code> and <code>hostedzoneid</code> parameters, respectively.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    NextHostedZoneId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextHostedZoneId</code> identifies the first hosted zone in the next group of <code>maxitems</code> hosted zones. Call <code>ListHostedZonesByName</code> again and specify the value of <code>NextDNSName</code> and <code>NextHostedZoneId</code> in the <code>dnsname</code> and <code>hostedzoneid</code> parameters, respectively.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      PageMaxItemsSchema,
      z
        .any()
        .meta({
          description:
            'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListHostedZonesByName</code> that produced the current response.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the response information for the request.' })

export type ListHostedZonesByNameResponse = z.infer<typeof ListHostedZonesByNameResponseSchema>

export const AWSAccountIDSchema = z.string()

export type AWSAccountID = z.infer<typeof AWSAccountIDSchema>

export const HostedZoneOwningServiceSchema = z.string().max(128)

export type HostedZoneOwningService = z.infer<typeof HostedZoneOwningServiceSchema>

export const HostedZoneOwnerSchema = z
  .object({
    OwningAccount: z
      .intersection(
        AWSAccountIDSchema,
        z
          .any()
          .meta({
            description:
              'If the hosted zone was created by an Amazon Web Services account, or was created by an Amazon Web Services service that creates hosted zones using the current account, <code>OwningAccount</code> contains the account ID of that account. For example, when you use Cloud Map to create a hosted zone, Cloud Map creates the hosted zone using the current Amazon Web Services account. ',
          }),
      )
      .exactOptional(),
    OwningService: z
      .intersection(
        HostedZoneOwningServiceSchema,
        z
          .any()
          .meta({
            description:
              'If an Amazon Web Services service uses its own account to create a hosted zone and associate the specified VPC with that hosted zone, <code>OwningService</code> contains an abbreviation that identifies the service. For example, if Amazon Elastic File System (Amazon EFS) created a hosted zone and associated a VPC with the hosted zone, the value of <code>OwningService</code> is <code>efs.amazonaws.com</code>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that identifies a hosted zone that a specified Amazon VPC is associated with and the owner of the hosted zone. If there is a value for <code>OwningAccount</code>, there is no value for <code>OwningService</code>, and vice versa. ',
  })

export type HostedZoneOwner = z.infer<typeof HostedZoneOwnerSchema>

export const HostedZoneSummarySchema = z
  .object({
    HostedZoneId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The Route 53 hosted zone ID of a private hosted zone that the specified VPC is associated with.',
        }),
    ),
    Name: z.intersection(
      DNSNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the private hosted zone, such as <code>example.com</code>.',
        }),
    ),
    Owner: z.intersection(
      HostedZoneOwnerSchema,
      z
        .any()
        .meta({
          description:
            'The owner of a private hosted zone that the specified VPC is associated with. The owner can be either an Amazon Web Services account or an Amazon Web Services service.',
        }),
    ),
  })
  .meta({
    description:
      'In the response to a <code>ListHostedZonesByVPC</code> request, the <code>HostedZoneSummaries</code> element contains one <code>HostedZoneSummary</code> element for each hosted zone that the specified Amazon VPC is associated with. Each <code>HostedZoneSummary</code> element contains the hosted zone name and ID, and information about who owns the hosted zone.',
  })

export type HostedZoneSummary = z.infer<typeof HostedZoneSummarySchema>

export const HostedZoneSummariesSchema = z.array(z.intersection(HostedZoneSummarySchema, z.any()))

export type HostedZoneSummaries = z.infer<typeof HostedZoneSummariesSchema>

export const ListHostedZonesByVPCResponseSchema = z.object({
  HostedZoneSummaries: z.intersection(
    HostedZoneSummariesSchema,
    z
      .any()
      .meta({
        description:
          'A list that contains one <code>HostedZoneSummary</code> element for each hosted zone that the specified Amazon VPC is associated with. Each <code>HostedZoneSummary</code> element contains the hosted zone name and ID, and information about who owns the hosted zone.',
      }),
  ),
  MaxItems: z.intersection(
    PageMaxItemsSchema,
    z
      .any()
      .meta({
        description:
          'The value that you specified for <code>MaxItems</code> in the most recent <code>ListHostedZonesByVPC</code> request.',
      }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            'The value that you will use for <code>NextToken</code> in the next <code>ListHostedZonesByVPC</code> request.',
        }),
    )
    .exactOptional(),
})

export type ListHostedZonesByVPCResponse = z.infer<typeof ListHostedZonesByVPCResponseSchema>

export const InvalidPaginationTokenSchema = z.any()

export type InvalidPaginationToken = z.infer<typeof InvalidPaginationTokenSchema>

export const QueryLoggingConfigsSchema = z.array(z.intersection(QueryLoggingConfigSchema, z.any()))

export type QueryLoggingConfigs = z.infer<typeof QueryLoggingConfigsSchema>

export const ListQueryLoggingConfigsResponseSchema = z.object({
  QueryLoggingConfigs: z.intersection(
    QueryLoggingConfigsSchema,
    z
      .any()
      .meta({
        description:
          'An array that contains one <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_QueryLoggingConfig.html">QueryLoggingConfig</a> element for each configuration for DNS query logging that is associated with the current Amazon Web Services account.',
      }),
  ),
  NextToken: z
    .intersection(
      PaginationTokenSchema,
      z
        .any()
        .meta({
          description:
            '<p>If a response includes the last of the query logging configurations that are associated with the current Amazon Web Services account, <code>NextToken</code> doesn\'t appear in the response.</p> <p>If a response doesn\'t include the last of the configurations, you can get more configurations by submitting another <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListQueryLoggingConfigs.html">ListQueryLoggingConfigs</a> request. Get the value of <code>NextToken</code> that Amazon Route 53 returned in the previous response and include it in <code>NextToken</code> in the next request.</p>',
        }),
    )
    .exactOptional(),
})

export type ListQueryLoggingConfigsResponse = z.infer<typeof ListQueryLoggingConfigsResponseSchema>

export const ResourceRecordSetsSchema = z.array(z.intersection(ResourceRecordSetSchema, z.any()))

export type ResourceRecordSets = z.infer<typeof ResourceRecordSetsSchema>

export const ListResourceRecordSetsResponseSchema = z
  .object({
    ResourceRecordSets: z.intersection(
      ResourceRecordSetsSchema,
      z.any().meta({ description: 'Information about multiple resource record sets.' }),
    ),
    IsTruncated: z.intersection(
      PageTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether more resource record sets remain to be listed. If your results were truncated, you can make a follow-up pagination request by using the <code>NextRecordName</code> element.',
        }),
    ),
    NextRecordName: z
      .intersection(
        DNSNameSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the results were truncated, the name of the next record in the list.</p> <p>This element is present only if <code>IsTruncated</code> is true. </p>',
          }),
      )
      .exactOptional(),
    NextRecordType: z
      .intersection(
        RRTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>If the results were truncated, the type of the next record in the list.</p> <p>This element is present only if <code>IsTruncated</code> is true. </p>',
          }),
      )
      .exactOptional(),
    NextRecordIdentifier: z
      .intersection(
        ResourceRecordSetIdentifierSchema,
        z
          .any()
          .meta({
            description:
              '<p> <i>Resource record sets that have a routing policy other than simple:</i> If results were truncated for a given DNS name and type, the value of <code>SetIdentifier</code> for the next resource record set that has the current DNS name and type.</p> <p>For information about routing policies, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html">Choosing a Routing Policy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      PageMaxItemsSchema,
      z.any().meta({ description: 'The maximum number of records you requested.' }),
    ),
  })
  .meta({
    description: 'A complex type that contains list information for the resource record set.',
  })

export type ListResourceRecordSetsResponse = z.infer<typeof ListResourceRecordSetsResponseSchema>

export const DelegationSetsSchema = z.array(z.intersection(DelegationSetSchema, z.any()))

export type DelegationSets = z.infer<typeof DelegationSetsSchema>

export const ListReusableDelegationSetsResponseSchema = z
  .object({
    DelegationSets: z.intersection(
      DelegationSetsSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains one <code>DelegationSet</code> element for each reusable delegation set that was created by the current Amazon Web Services account.',
        }),
    ),
    Marker: z.intersection(
      PageMarkerSchema,
      z
        .any()
        .meta({
          description:
            'For the second and subsequent calls to <code>ListReusableDelegationSets</code>, <code>Marker</code> is the value that you specified for the <code>marker</code> parameter in the request that produced the current response.',
        }),
    ),
    IsTruncated: z.intersection(
      PageTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more reusable delegation sets to be listed.',
        }),
    ),
    NextMarker: z
      .intersection(
        PageMarkerSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextMarker</code> identifies the next reusable delegation set that Amazon Route 53 will return if you submit another <code>ListReusableDelegationSets</code> request and specify the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
          }),
      )
      .exactOptional(),
    MaxItems: z.intersection(
      PageMaxItemsSchema,
      z
        .any()
        .meta({
          description:
            'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListReusableDelegationSets</code> that produced the current response.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the reusable delegation sets that are associated with the current Amazon Web Services account.',
  })

export type ListReusableDelegationSetsResponse = z.infer<
  typeof ListReusableDelegationSetsResponseSchema
>

export const TagResourceTypeSchema = z.enum(['healthcheck', 'hostedzone'])

export type TagResourceType = z.infer<typeof TagResourceTypeSchema>

export const TagResourceIdSchema = z.string().max(64)

export type TagResourceId = z.infer<typeof TagResourceIdSchema>

export const TagListSchema = z.array(z.intersection(TagSchema, z.any())).min(1).max(10)

export type TagList = z.infer<typeof TagListSchema>

export const ResourceTagSetSchema = z
  .object({
    ResourceType: z
      .intersection(
        TagResourceTypeSchema,
        z
          .any()
          .meta({
            description:
              '<p>The type of the resource.</p> <ul> <li> <p>The resource type for health checks is <code>healthcheck</code>.</p> </li> <li> <p>The resource type for hosted zones is <code>hostedzone</code>.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ResourceId: z
      .intersection(
        TagResourceIdSchema,
        z.any().meta({ description: 'The ID for the specified resource.' }),
      )
      .exactOptional(),
    Tags: z
      .intersection(
        TagListSchema,
        z.any().meta({ description: 'The tags associated with the specified resource.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type containing a resource and its associated tags.' })

export type ResourceTagSet = z.infer<typeof ResourceTagSetSchema>

export const ListTagsForResourceResponseSchema = z
  .object({
    ResourceTagSet: z.intersection(
      ResourceTagSetSchema,
      z
        .any()
        .meta({
          description:
            'A <code>ResourceTagSet</code> containing tags associated with the specified resource.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the health checks or hosted zones for which you want to list tags.',
  })

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ResourceTagSetListSchema = z.array(z.intersection(ResourceTagSetSchema, z.any()))

export type ResourceTagSetList = z.infer<typeof ResourceTagSetListSchema>

export const ListTagsForResourcesResponseSchema = z
  .object({
    ResourceTagSets: z.intersection(
      ResourceTagSetListSchema,
      z
        .any()
        .meta({
          description:
            'A list of <code>ResourceTagSet</code>s containing tags associated with the specified resources.',
        }),
    ),
  })
  .meta({ description: 'A complex type containing tags for the specified resources.' })

export type ListTagsForResourcesResponse = z.infer<typeof ListTagsForResourcesResponseSchema>

export const TrafficPolicySummarySchema = z
  .object({
    Id: z.intersection(
      TrafficPolicyIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID that Amazon Route 53 assigned to the traffic policy when you created it.',
        }),
    ),
    Name: z.intersection(
      TrafficPolicyNameSchema,
      z
        .any()
        .meta({
          description: 'The name that you specified for the traffic policy when you created it.',
        }),
    ),
    Type: z.intersection(
      RRTypeSchema,
      z
        .any()
        .meta({
          description:
            'The DNS type of the resource record sets that Amazon Route 53 creates when you use a traffic policy to create a traffic policy instance.',
        }),
    ),
    LatestVersion: z.intersection(
      TrafficPolicyVersionSchema,
      z
        .any()
        .meta({ description: 'The version number of the latest version of the traffic policy.' }),
    ),
    TrafficPolicyCount: z.intersection(
      TrafficPolicyVersionSchema,
      z
        .any()
        .meta({
          description:
            'The number of traffic policies that are associated with the current Amazon Web Services account.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the latest version of one traffic policy that is associated with the current Amazon Web Services account.',
  })

export type TrafficPolicySummary = z.infer<typeof TrafficPolicySummarySchema>

export const TrafficPolicySummariesSchema = z.array(
  z.intersection(TrafficPolicySummarySchema, z.any()),
)

export type TrafficPolicySummaries = z.infer<typeof TrafficPolicySummariesSchema>

export const ListTrafficPoliciesResponseSchema = z
  .object({
    TrafficPolicySummaries: z.intersection(
      TrafficPolicySummariesSchema,
      z
        .any()
        .meta({
          description:
            'A list that contains one <code>TrafficPolicySummary</code> element for each traffic policy that was created by the current Amazon Web Services account.',
        }),
    ),
    IsTruncated: z.intersection(
      PageTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more traffic policies to be listed. If the response was truncated, you can get the next group of traffic policies by submitting another <code>ListTrafficPolicies</code> request and specifying the value of <code>TrafficPolicyIdMarker</code> in the <code>TrafficPolicyIdMarker</code> request parameter.',
        }),
    ),
    TrafficPolicyIdMarker: z.intersection(
      TrafficPolicyIdSchema,
      z
        .any()
        .meta({
          description:
            'If the value of <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyIdMarker</code> is the ID of the first traffic policy in the next group of <code>MaxItems</code> traffic policies.',
        }),
    ),
    MaxItems: z.intersection(
      PageMaxItemsSchema,
      z
        .any()
        .meta({
          description:
            'The value that you specified for the <code>MaxItems</code> parameter in the <code>ListTrafficPolicies</code> request that produced the current response.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the response information for the request.' })

export type ListTrafficPoliciesResponse = z.infer<typeof ListTrafficPoliciesResponseSchema>

export const TrafficPolicyInstancesSchema = z.array(
  z.intersection(TrafficPolicyInstanceSchema, z.any()),
)

export type TrafficPolicyInstances = z.infer<typeof TrafficPolicyInstancesSchema>

export const ListTrafficPolicyInstancesResponseSchema = z
  .object({
    TrafficPolicyInstances: z.intersection(
      TrafficPolicyInstancesSchema,
      z
        .any()
        .meta({
          description:
            'A list that contains one <code>TrafficPolicyInstance</code> element for each traffic policy instance that matches the elements in the request.',
        }),
    ),
    HostedZoneIdMarker: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, <code>HostedZoneIdMarker</code> is the ID of the hosted zone of the first traffic policy instance that Route 53 will return if you submit another <code>ListTrafficPolicyInstances</code> request. ',
          }),
      )
      .exactOptional(),
    TrafficPolicyInstanceNameMarker: z
      .intersection(
        DNSNameSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceNameMarker</code> is the name of the first traffic policy instance that Route 53 will return if you submit another <code>ListTrafficPolicyInstances</code> request. ',
          }),
      )
      .exactOptional(),
    TrafficPolicyInstanceTypeMarker: z
      .intersection(
        RRTypeSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceTypeMarker</code> is the DNS type of the resource record sets that are associated with the first traffic policy instance that Amazon Route 53 will return if you submit another <code>ListTrafficPolicyInstances</code> request. ',
          }),
      )
      .exactOptional(),
    IsTruncated: z.intersection(
      PageTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more traffic policy instances to be listed. If the response was truncated, you can get more traffic policy instances by calling <code>ListTrafficPolicyInstances</code> again and specifying the values of the <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> in the corresponding request parameters.',
        }),
    ),
    MaxItems: z.intersection(
      PageMaxItemsSchema,
      z
        .any()
        .meta({
          description:
            'The value that you specified for the <code>MaxItems</code> parameter in the call to <code>ListTrafficPolicyInstances</code> that produced the current response.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the response information for the request.' })

export type ListTrafficPolicyInstancesResponse = z.infer<
  typeof ListTrafficPolicyInstancesResponseSchema
>

export const ListTrafficPolicyInstancesByHostedZoneResponseSchema = z
  .object({
    TrafficPolicyInstances: z.intersection(
      TrafficPolicyInstancesSchema,
      z
        .any()
        .meta({
          description:
            'A list that contains one <code>TrafficPolicyInstance</code> element for each traffic policy instance that matches the elements in the request. ',
        }),
    ),
    TrafficPolicyInstanceNameMarker: z
      .intersection(
        DNSNameSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceNameMarker</code> is the name of the first traffic policy instance in the next group of traffic policy instances.',
          }),
      )
      .exactOptional(),
    TrafficPolicyInstanceTypeMarker: z
      .intersection(
        RRTypeSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is true, <code>TrafficPolicyInstanceTypeMarker</code> is the DNS type of the resource record sets that are associated with the first traffic policy instance in the next group of traffic policy instances.',
          }),
      )
      .exactOptional(),
    IsTruncated: z.intersection(
      PageTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more traffic policy instances to be listed. If the response was truncated, you can get the next group of traffic policy instances by submitting another <code>ListTrafficPolicyInstancesByHostedZone</code> request and specifying the values of <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> in the corresponding request parameters.',
        }),
    ),
    MaxItems: z.intersection(
      PageMaxItemsSchema,
      z
        .any()
        .meta({
          description:
            'The value that you specified for the <code>MaxItems</code> parameter in the <code>ListTrafficPolicyInstancesByHostedZone</code> request that produced the current response.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the response information for the request.' })

export type ListTrafficPolicyInstancesByHostedZoneResponse = z.infer<
  typeof ListTrafficPolicyInstancesByHostedZoneResponseSchema
>

export const ListTrafficPolicyInstancesByPolicyResponseSchema = z
  .object({
    TrafficPolicyInstances: z.intersection(
      TrafficPolicyInstancesSchema,
      z
        .any()
        .meta({
          description:
            'A list that contains one <code>TrafficPolicyInstance</code> element for each traffic policy instance that matches the elements in the request.',
        }),
    ),
    HostedZoneIdMarker: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, <code>HostedZoneIdMarker</code> is the ID of the hosted zone of the first traffic policy instance in the next group of traffic policy instances.',
          }),
      )
      .exactOptional(),
    TrafficPolicyInstanceNameMarker: z
      .intersection(
        DNSNameSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceNameMarker</code> is the name of the first traffic policy instance in the next group of <code>MaxItems</code> traffic policy instances.',
          }),
      )
      .exactOptional(),
    TrafficPolicyInstanceTypeMarker: z
      .intersection(
        RRTypeSchema,
        z
          .any()
          .meta({
            description:
              'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceTypeMarker</code> is the DNS type of the resource record sets that are associated with the first traffic policy instance in the next group of <code>MaxItems</code> traffic policy instances.',
          }),
      )
      .exactOptional(),
    IsTruncated: z.intersection(
      PageTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more traffic policy instances to be listed. If the response was truncated, you can get the next group of traffic policy instances by calling <code>ListTrafficPolicyInstancesByPolicy</code> again and specifying the values of the <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> elements in the corresponding request parameters.',
        }),
    ),
    MaxItems: z.intersection(
      PageMaxItemsSchema,
      z
        .any()
        .meta({
          description:
            'The value that you specified for the <code>MaxItems</code> parameter in the call to <code>ListTrafficPolicyInstancesByPolicy</code> that produced the current response.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the response information for the request.' })

export type ListTrafficPolicyInstancesByPolicyResponse = z.infer<
  typeof ListTrafficPolicyInstancesByPolicyResponseSchema
>

export const TrafficPoliciesSchema = z.array(z.intersection(TrafficPolicySchema, z.any()))

export type TrafficPolicies = z.infer<typeof TrafficPoliciesSchema>

export const TrafficPolicyVersionMarkerSchema = z.string().max(4)

export type TrafficPolicyVersionMarker = z.infer<typeof TrafficPolicyVersionMarkerSchema>

export const ListTrafficPolicyVersionsResponseSchema = z
  .object({
    TrafficPolicies: z.intersection(
      TrafficPoliciesSchema,
      z
        .any()
        .meta({
          description:
            'A list that contains one <code>TrafficPolicy</code> element for each traffic policy version that is associated with the specified traffic policy.',
        }),
    ),
    IsTruncated: z.intersection(
      PageTruncatedSchema,
      z
        .any()
        .meta({
          description:
            'A flag that indicates whether there are more traffic policies to be listed. If the response was truncated, you can get the next group of traffic policies by submitting another <code>ListTrafficPolicyVersions</code> request and specifying the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
        }),
    ),
    TrafficPolicyVersionMarker: z.intersection(
      TrafficPolicyVersionMarkerSchema,
      z
        .any()
        .meta({
          description:
            '<p>If <code>IsTruncated</code> is <code>true</code>, the value of <code>TrafficPolicyVersionMarker</code> identifies the first traffic policy that Amazon Route 53 will return if you submit another request. Call <code>ListTrafficPolicyVersions</code> again and specify the value of <code>TrafficPolicyVersionMarker</code> in the <code>TrafficPolicyVersionMarker</code> request parameter.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
        }),
    ),
    MaxItems: z.intersection(
      PageMaxItemsSchema,
      z
        .any()
        .meta({
          description:
            'The value that you specified for the <code>maxitems</code> parameter in the <code>ListTrafficPolicyVersions</code> request that produced the current response.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the response information for the request.' })

export type ListTrafficPolicyVersionsResponse = z.infer<
  typeof ListTrafficPolicyVersionsResponseSchema
>

export const ListVPCAssociationAuthorizationsResponseSchema = z
  .object({
    HostedZoneId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description: 'The ID of the hosted zone that you can associate the listed VPCs with.',
        }),
    ),
    NextToken: z
      .intersection(
        PaginationTokenSchema,
        z
          .any()
          .meta({
            description:
              'When the response includes a <code>NextToken</code> element, there are more VPCs that can be associated with the specified hosted zone. To get the next page of VPCs, submit another <code>ListVPCAssociationAuthorizations</code> request, and include the value of the <code>NextToken</code> element from the response in the <code>nexttoken</code> request parameter.',
          }),
      )
      .exactOptional(),
    VPCs: z.intersection(
      VPCsSchema,
      z
        .any()
        .meta({
          description:
            'The list of VPCs that are authorized to be associated with the specified hosted zone.',
        }),
    ),
  })
  .meta({ description: 'A complex type that contains the response information for the request.' })

export type ListVPCAssociationAuthorizationsResponse = z.infer<
  typeof ListVPCAssociationAuthorizationsResponseSchema
>

export const NameserverSchema = z.string().min(0).max(255)

export type Nameserver = z.infer<typeof NameserverSchema>

export const RecordDataEntrySchema = z
  .string()
  .min(0)
  .max(512)
  .meta({
    description:
      '<p>A value that Amazon Route 53 returned for this resource record set. A <code>RecordDataEntry</code> element is one of the following:</p> <ul> <li> <p>For non-alias resource record sets, a <code>RecordDataEntry</code> element contains one value in the resource record set. If the resource record set contains multiple values, the response includes one <code>RecordDataEntry</code> element for each value.</p> </li> <li> <p>For multiple resource record sets that have the same name and type, which includes weighted, latency, geolocation, and failover, a <code>RecordDataEntry</code> element contains the value from the appropriate resource record set based on the request.</p> </li> <li> <p>For alias resource record sets that refer to Amazon Web Services resources other than another resource record set, the <code>RecordDataEntry</code> element contains an IP address or a domain name for the Amazon Web Services resource, depending on the type of resource.</p> </li> <li> <p>For alias resource record sets that refer to other resource record sets, a <code>RecordDataEntry</code> element contains one value from the referenced resource record set. If the referenced resource record set contains multiple values, the response includes one <code>RecordDataEntry</code> element for each value.</p> </li> </ul>',
  })

export type RecordDataEntry = z.infer<typeof RecordDataEntrySchema>

export const RecordDataSchema = z.array(z.intersection(RecordDataEntrySchema, z.any()))

export type RecordData = z.infer<typeof RecordDataSchema>

export const DNSRCodeSchema = z.string()

export type DNSRCode = z.infer<typeof DNSRCodeSchema>

export const TransportProtocolSchema = z.string()

export type TransportProtocol = z.infer<typeof TransportProtocolSchema>

export const TestDNSAnswerResponseSchema = z
  .object({
    Nameserver: z.intersection(
      NameserverSchema,
      z
        .any()
        .meta({ description: 'The Amazon Route 53 name server used to respond to the request.' }),
    ),
    RecordName: z.intersection(
      DNSNameSchema,
      z
        .any()
        .meta({
          description: 'The name of the resource record set that you submitted a request for.',
        }),
    ),
    RecordType: z.intersection(
      RRTypeSchema,
      z
        .any()
        .meta({
          description: 'The type of the resource record set that you submitted a request for.',
        }),
    ),
    RecordData: z.intersection(
      RecordDataSchema,
      z
        .any()
        .meta({
          description:
            'A list that contains values that Amazon Route 53 returned for this resource record set.',
        }),
    ),
    ResponseCode: z.intersection(
      DNSRCodeSchema,
      z
        .any()
        .meta({
          description:
            'A code that indicates whether the request is valid or not. The most common response code is <code>NOERROR</code>, meaning that the request is valid. If the response is not valid, Amazon Route 53 returns a response code that describes the error. For a list of possible response codes, see <a href="http://www.iana.org/assignments/dns-parameters/dns-parameters.xhtml#dns-parameters-6">DNS RCODES</a> on the IANA website. ',
        }),
    ),
    Protocol: z.intersection(
      TransportProtocolSchema,
      z
        .any()
        .meta({
          description:
            'The protocol that Amazon Route 53 used to respond to the request, either <code>UDP</code> or <code>TCP</code>. ',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response to a <code>TestDNSAnswer</code> request. ',
  })

export type TestDNSAnswerResponse = z.infer<typeof TestDNSAnswerResponseSchema>

export const UpdateHealthCheckResponseSchema = z
  .object({
    HealthCheck: z.intersection(
      HealthCheckSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains the response to an <code>UpdateHealthCheck</code> request.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response to the <code>UpdateHealthCheck</code> request.',
  })

export type UpdateHealthCheckResponse = z.infer<typeof UpdateHealthCheckResponseSchema>

export const ResettableElementNameSchema = z.enum([
  'FullyQualifiedDomainName',
  'Regions',
  'ResourcePath',
  'ChildHealthChecks',
])

export type ResettableElementName = z.infer<typeof ResettableElementNameSchema>

export const HealthCheckVersionMismatchSchema = z.any()

export type HealthCheckVersionMismatch = z.infer<typeof HealthCheckVersionMismatchSchema>

export const UpdateHostedZoneCommentResponseSchema = z
  .object({
    HostedZone: z.intersection(
      HostedZoneSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains the response to the <code>UpdateHostedZoneComment</code> request.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains the response to the <code>UpdateHostedZoneComment</code> request.',
  })

export type UpdateHostedZoneCommentResponse = z.infer<typeof UpdateHostedZoneCommentResponseSchema>

export const UpdateTrafficPolicyCommentResponseSchema = z
  .object({
    TrafficPolicy: z.intersection(
      TrafficPolicySchema,
      z
        .any()
        .meta({
          description: 'A complex type that contains settings for the specified traffic policy.',
        }),
    ),
  })
  .meta({
    description: 'A complex type that contains the response information for the traffic policy.',
  })

export type UpdateTrafficPolicyCommentResponse = z.infer<
  typeof UpdateTrafficPolicyCommentResponseSchema
>

export const UpdateTrafficPolicyInstanceResponseSchema = z
  .object({
    TrafficPolicyInstance: z.intersection(
      TrafficPolicyInstanceSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains settings for the updated traffic policy instance.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
  })

export type UpdateTrafficPolicyInstanceResponse = z.infer<
  typeof UpdateTrafficPolicyInstanceResponseSchema
>

export const ConflictingTypesSchema = z.any()

export type ConflictingTypes = z.infer<typeof ConflictingTypesSchema>

export const ActivateKeySigningKeyRequestSchema = z.object({})

export type ActivateKeySigningKeyRequest = z.infer<typeof ActivateKeySigningKeyRequestSchema>

export const AssociateVPCCommentSchema = z.string()

export type AssociateVPCComment = z.infer<typeof AssociateVPCCommentSchema>

export const AssociateVPCWithHostedZoneRequestSchema = z
  .object({
    VPC: z.intersection(
      VPCSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains information about the VPC that you want to associate with a private hosted zone.',
        }),
    ),
    Comment: z
      .intersection(
        AssociateVPCCommentSchema,
        z.any().meta({ description: ' <i>Optional:</i> A comment about the association request.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about the request to associate a VPC with a private hosted zone.',
  })

export type AssociateVPCWithHostedZoneRequest = z.infer<
  typeof AssociateVPCWithHostedZoneRequestSchema
>

export const ChangeBatchSchema = z
  .object({
    Comment: z
      .intersection(
        ResourceDescriptionSchema,
        z
          .any()
          .meta({
            description:
              ' <i>Optional:</i> Any comments you want to include about a change batch request.',
          }),
      )
      .exactOptional(),
    Changes: z.intersection(
      ChangesSchema,
      z.any().meta({ description: 'Information about the changes to make to the record sets.' }),
    ),
  })
  .meta({ description: 'The information for a change request.' })

export type ChangeBatch = z.infer<typeof ChangeBatchSchema>

export const CidrCollectionChangesSchema = z.array(CidrCollectionChangeSchema).min(1).max(1000)

export type CidrCollectionChanges = z.infer<typeof CidrCollectionChangesSchema>

export const ChangeCidrCollectionRequestSchema = z.object({
  CollectionVersion: z
    .intersection(
      CollectionVersionSchema,
      z
        .any()
        .meta({
          description:
            '<p>A sequential counter that Amazon Route 53 sets to 1 when you create a collection and increments it by 1 each time you update the collection.</p> <p>We recommend that you use <code>ListCidrCollection</code> to get the current value of <code>CollectionVersion</code> for the collection that you want to update, and then include that value with the change request. This prevents Route 53 from overwriting an intervening update: </p> <ul> <li> <p>If the value in the request matches the value of <code>CollectionVersion</code> in the collection, Route 53 updates the collection.</p> </li> <li> <p>If the value of <code>CollectionVersion</code> in the collection is greater than the value in the request, the collection was changed after you got the version number. Route 53 does not update the collection, and it returns a <code>CidrCollectionVersionMismatch</code> error. </p> </li> </ul>',
        }),
    )
    .exactOptional(),
  Changes: z.intersection(
    CidrCollectionChangesSchema,
    z.any().meta({ description: ' Information about changes to a CIDR collection.' }),
  ),
})

export type ChangeCidrCollectionRequest = z.infer<typeof ChangeCidrCollectionRequestSchema>

export const ChangeResourceRecordSetsRequestSchema = z
  .object({
    ChangeBatch: z.intersection(
      ChangeBatchSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains an optional comment and the <code>Changes</code> element.',
        }),
    ),
  })
  .meta({
    description: 'A complex type that contains change information for the resource record set.',
  })

export type ChangeResourceRecordSetsRequest = z.infer<typeof ChangeResourceRecordSetsRequestSchema>

export const TagKeyListSchema = z.array(z.intersection(TagKeySchema, z.any())).min(1).max(10)

export type TagKeyList = z.infer<typeof TagKeyListSchema>

export const ChangeTagsForResourceRequestSchema = z
  .object({
    AddTags: z
      .intersection(
        TagListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A complex type that contains a list of the tags that you want to add to the specified health check or hosted zone and/or the tags that you want to edit <code>Value</code> for.</p> <p>You can add a maximum of 10 tags to a health check or a hosted zone.</p>',
          }),
      )
      .exactOptional(),
    RemoveTagKeys: z
      .intersection(
        TagKeyListSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains a list of the tags that you want to delete from the specified health check or hosted zone. You can specify up to 10 keys.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about the tags that you want to add, edit, or delete.',
  })

export type ChangeTagsForResourceRequest = z.infer<typeof ChangeTagsForResourceRequestSchema>

export const CidrNonceSchema = z
  .string()
  .regex(/\p{ASCII}+/u)
  .min(1)
  .max(64)

export type CidrNonce = z.infer<typeof CidrNonceSchema>

export const CreateCidrCollectionRequestSchema = z.object({
  Name: z.intersection(
    CollectionNameSchema,
    z
      .any()
      .meta({
        description:
          'A unique identifier for the account that can be used to reference the collection from other API calls.',
      }),
  ),
  CallerReference: z.intersection(
    CidrNonceSchema,
    z
      .any()
      .meta({
        description:
          'A client-specific token that allows requests to be securely retried so that the intended outcome will only occur once, retries receive a similar response, and there are no additional edge cases to handle.',
      }),
  ),
})

export type CreateCidrCollectionRequest = z.infer<typeof CreateCidrCollectionRequestSchema>

export const ResourceURISchema = z.string().max(1024)

export type ResourceURI = z.infer<typeof ResourceURISchema>

export const CreateHealthCheckRequestSchema = z
  .object({
    CallerReference: z.intersection(
      HealthCheckNonceSchema,
      z
        .any()
        .meta({
          description:
            "<p>A unique string that identifies the request and that allows you to retry a failed <code>CreateHealthCheck</code> request without the risk of creating two identical health checks:</p> <ul> <li> <p>If you send a <code>CreateHealthCheck</code> request with the same <code>CallerReference</code> and settings as a previous request, and if the health check doesn't exist, Amazon Route 53 creates the health check. If the health check does exist, Route 53 returns the settings for the existing health check.</p> </li> <li> <p>If you send a <code>CreateHealthCheck</code> request with the same <code>CallerReference</code> as a deleted health check, regardless of the settings, Route 53 returns a <code>HealthCheckAlreadyExists</code> error.</p> </li> <li> <p>If you send a <code>CreateHealthCheck</code> request with the same <code>CallerReference</code> as an existing health check but with different settings, Route 53 returns a <code>HealthCheckAlreadyExists</code> error.</p> </li> <li> <p>If you send a <code>CreateHealthCheck</code> request with a unique <code>CallerReference</code> but settings identical to an existing health check, Route 53 creates the health check.</p> </li> </ul>",
        }),
    ),
    HealthCheckConfig: z.intersection(
      HealthCheckConfigSchema,
      z
        .any()
        .meta({ description: 'A complex type that contains settings for a new health check.' }),
    ),
  })
  .meta({ description: 'A complex type that contains the health check request information.' })

export type CreateHealthCheckRequest = z.infer<typeof CreateHealthCheckRequestSchema>

export const CreateHostedZoneRequestSchema = z
  .object({
    Name: z.intersection(
      DNSNameSchema,
      z
        .any()
        .meta({
          description:
            "<p>The name of the domain. Specify a fully qualified domain name, for example, <i>www.example.com</i>. The trailing dot is optional; Amazon Route 53 assumes that the domain name is fully qualified. This means that Route 53 treats <i>www.example.com</i> (without a trailing dot) and <i>www.example.com.</i> (with a trailing dot) as identical.</p> <p>If you're creating a public hosted zone, this is the name you have registered with your DNS registrar. If your domain name is registered with a registrar other than Route 53, change the name servers for your domain to the set of <code>NameServers</code> that <code>CreateHostedZone</code> returns in <code>DelegationSet</code>.</p>",
        }),
    ),
    VPC: z
      .intersection(
        VPCSchema,
        z
          .any()
          .meta({
            description:
              '<p>(Private hosted zones only) A complex type that contains information about the Amazon VPC that you\'re associating with this hosted zone.</p> <p>You can specify only one Amazon VPC when you create a private hosted zone. If you are associating a VPC with a hosted zone with this request, the paramaters <code>VPCId</code> and <code>VPCRegion</code> are also required.</p> <p>To associate additional Amazon VPCs with the hosted zone, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AssociateVPCWithHostedZone.html">AssociateVPCWithHostedZone</a> after you create a hosted zone.</p>',
          }),
      )
      .exactOptional(),
    CallerReference: z.intersection(
      NonceSchema,
      z
        .any()
        .meta({
          description:
            'A unique string that identifies the request and that allows failed <code>CreateHostedZone</code> requests to be retried without the risk of executing the operation twice. You must use a unique <code>CallerReference</code> string every time you submit a <code>CreateHostedZone</code> request. <code>CallerReference</code> can be any unique string, for example, a date/time stamp.',
        }),
    ),
    HostedZoneConfig: z
      .intersection(
        HostedZoneConfigSchema,
        z
          .any()
          .meta({
            description:
              "<p>(Optional) A complex type that contains the following optional values:</p> <ul> <li> <p>For public and private hosted zones, an optional comment</p> </li> <li> <p>For private hosted zones, an optional <code>PrivateZone</code> element</p> </li> </ul> <p>If you don't specify a comment or the <code>PrivateZone</code> element, omit <code>HostedZoneConfig</code> and the other elements.</p>",
          }),
      )
      .exactOptional(),
    DelegationSetId: z
      .intersection(
        ResourceIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>If you want to associate a reusable delegation set with this hosted zone, the ID that Amazon Route 53 assigned to the reusable delegation set when you created it. For more information about reusable delegation sets, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateReusableDelegationSet.html">CreateReusableDelegationSet</a>.</p> <p>If you are using a reusable delegation set to create a public hosted zone for a subdomain, make sure that the parent hosted zone doesn\'t use one or more of the same name servers. If you have overlapping nameservers, the operation will cause a <code>ConflictingDomainsExist</code> error.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about the request to create a public or private hosted zone.',
  })

export type CreateHostedZoneRequest = z.infer<typeof CreateHostedZoneRequestSchema>

export const CreateKeySigningKeyRequestSchema = z.object({
  CallerReference: z.intersection(
    NonceSchema,
    z.any().meta({ description: 'A unique string that identifies the request.' }),
  ),
  HostedZoneId: z.intersection(
    ResourceIdSchema,
    z.any().meta({ description: 'The unique string (ID) used to identify a hosted zone.' }),
  ),
  KeyManagementServiceArn: z.intersection(
    SigningKeyStringSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon resource name (ARN) for a customer managed key in Key Management Service (KMS). The <code>KeyManagementServiceArn</code> must be unique for each key-signing key (KSK) in a single hosted zone. To see an example of <code>KeyManagementServiceArn</code> that grants the correct permissions for DNSSEC, scroll down to <b>Example</b>. </p> <p>You must configure the customer managed customer managed key as follows:</p> <dl> <dt>Status</dt> <dd> <p>Enabled</p> </dd> <dt>Key spec</dt> <dd> <p>ECC_NIST_P256</p> </dd> <dt>Key usage</dt> <dd> <p>Sign and verify</p> </dd> <dt>Key policy</dt> <dd> <p>The key policy must give permission for the following actions:</p> <ul> <li> <p>DescribeKey</p> </li> <li> <p>GetPublicKey</p> </li> <li> <p>Sign</p> </li> </ul> <p>The key policy must also include the Amazon Route 53 service in the principal for your account. Specify the following:</p> <ul> <li> <p> <code>"Service": "dnssec-route53.amazonaws.com"</code> </p> </li> </ul> </dd> </dl> <p>For more information about working with a customer managed key in KMS, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html">Key Management Service concepts</a>.</p>',
      }),
  ),
  Name: z.intersection(
    SigningKeyNameSchema,
    z
      .any()
      .meta({
        description:
          'A string used to identify a key-signing key (KSK). <code>Name</code> can include numbers, letters, and underscores (_). <code>Name</code> must be unique for each key-signing key in the same hosted zone.',
      }),
  ),
  Status: z.intersection(
    SigningKeyStatusSchema,
    z
      .any()
      .meta({
        description:
          'A string specifying the initial status of the key-signing key (KSK). You can set the value to <code>ACTIVE</code> or <code>INACTIVE</code>.',
      }),
  ),
})

export type CreateKeySigningKeyRequest = z.infer<typeof CreateKeySigningKeyRequestSchema>

export const CreateQueryLoggingConfigRequestSchema = z.object({
  HostedZoneId: z.intersection(
    ResourceIdSchema,
    z
      .any()
      .meta({
        description:
          'The ID of the hosted zone that you want to log queries for. You can log queries only for public hosted zones.',
      }),
  ),
  CloudWatchLogsLogGroupArn: z.intersection(
    CloudWatchLogsLogGroupArnSchema,
    z
      .any()
      .meta({
        description:
          '<p>The Amazon Resource Name (ARN) for the log group that you want to Amazon Route 53 to send query logs to. This is the format of the ARN:</p> <p>arn:aws:logs:<i>region</i>:<i>account-id</i>:log-group:<i>log_group_name</i> </p> <p>To get the ARN for a log group, you can use the CloudWatch console, the <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeLogGroups.html">DescribeLogGroups</a> API action, the <a href="https://docs.aws.amazon.com/cli/latest/reference/logs/describe-log-groups.html">describe-log-groups</a> command, or the applicable command in one of the Amazon Web Services SDKs.</p>',
      }),
  ),
})

export type CreateQueryLoggingConfigRequest = z.infer<typeof CreateQueryLoggingConfigRequestSchema>

export const CreateReusableDelegationSetRequestSchema = z.object({
  CallerReference: z.intersection(
    NonceSchema,
    z
      .any()
      .meta({
        description:
          'A unique string that identifies the request, and that allows you to retry failed <code>CreateReusableDelegationSet</code> requests without the risk of executing the operation twice. You must use a unique <code>CallerReference</code> string every time you submit a <code>CreateReusableDelegationSet</code> request. <code>CallerReference</code> can be any unique string, for example a date/time stamp.',
      }),
  ),
  HostedZoneId: z
    .intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'If you want to mark the delegation set for an existing hosted zone as reusable, the ID for that hosted zone.',
        }),
    )
    .exactOptional(),
})

export type CreateReusableDelegationSetRequest = z.infer<
  typeof CreateReusableDelegationSetRequestSchema
>

export const CreateTrafficPolicyInstanceRequestSchema = z
  .object({
    HostedZoneId: z.intersection(
      ResourceIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the hosted zone that you want Amazon Route 53 to create resource record sets in by using the configuration in a traffic policy.',
        }),
    ),
    Name: z.intersection(
      DNSNameSchema,
      z
        .any()
        .meta({
          description:
            'The domain name (such as example.com) or subdomain name (such as www.example.com) for which Amazon Route 53 responds to DNS queries by using the resource record sets that Route 53 creates for this traffic policy instance.',
        }),
    ),
    TTL: z.intersection(
      TTLSchema,
      z
        .any()
        .meta({
          description:
            '(Optional) The TTL that you want Amazon Route 53 to assign to all of the resource record sets that it creates in the specified hosted zone.',
        }),
    ),
    TrafficPolicyId: z.intersection(
      TrafficPolicyIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the traffic policy that you want to use to create resource record sets in the specified hosted zone.',
        }),
    ),
    TrafficPolicyVersion: z.intersection(
      TrafficPolicyVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the traffic policy that you want to use to create resource record sets in the specified hosted zone.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the resource record sets that you want to create based on a specified traffic policy.',
  })

export type CreateTrafficPolicyInstanceRequest = z.infer<
  typeof CreateTrafficPolicyInstanceRequestSchema
>

export const CreateTrafficPolicyRequestSchema = z
  .object({
    Name: z.intersection(
      TrafficPolicyNameSchema,
      z.any().meta({ description: 'The name of the traffic policy.' }),
    ),
    Document: z.intersection(
      TrafficPolicyDocumentSchema,
      z
        .any()
        .meta({
          description:
            'The definition of this traffic policy in JSON format. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/api-policies-traffic-policy-document-format.html">Traffic Policy Document Format</a>.',
        }),
    ),
    Comment: z
      .intersection(
        TrafficPolicyCommentSchema,
        z
          .any()
          .meta({
            description:
              '(Optional) Any comments that you want to include about the traffic policy.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about the traffic policy that you want to create.',
  })

export type CreateTrafficPolicyRequest = z.infer<typeof CreateTrafficPolicyRequestSchema>

export const CreateTrafficPolicyVersionRequestSchema = z
  .object({
    Document: z.intersection(
      TrafficPolicyDocumentSchema,
      z
        .any()
        .meta({
          description:
            'The definition of this version of the traffic policy, in JSON format. You specified the JSON in the <code>CreateTrafficPolicyVersion</code> request. For more information about the JSON format, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateTrafficPolicy.html">CreateTrafficPolicy</a>.',
        }),
    ),
    Comment: z
      .intersection(
        TrafficPolicyCommentSchema,
        z
          .any()
          .meta({
            description:
              'The comment that you specified in the <code>CreateTrafficPolicyVersion</code> request, if any.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about the traffic policy that you want to create a new version for.',
  })

export type CreateTrafficPolicyVersionRequest = z.infer<
  typeof CreateTrafficPolicyVersionRequestSchema
>

export const CreateVPCAssociationAuthorizationRequestSchema = z
  .object({
    VPC: z.intersection(
      VPCSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains the VPC ID and region for the VPC that you want to authorize associating with your hosted zone.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the request to authorize associating a VPC with your private hosted zone. Authorization is only required when a private hosted zone and a VPC were created by using different accounts.',
  })

export type CreateVPCAssociationAuthorizationRequest = z.infer<
  typeof CreateVPCAssociationAuthorizationRequestSchema
>

export const DeactivateKeySigningKeyRequestSchema = z.object({})

export type DeactivateKeySigningKeyRequest = z.infer<typeof DeactivateKeySigningKeyRequestSchema>

export const DeleteCidrCollectionRequestSchema = z.object({})

export type DeleteCidrCollectionRequest = z.infer<typeof DeleteCidrCollectionRequestSchema>

export const DeleteHealthCheckRequestSchema = z
  .object({})
  .meta({ description: 'This action deletes a health check.' })

export type DeleteHealthCheckRequest = z.infer<typeof DeleteHealthCheckRequestSchema>

export const DeleteHostedZoneRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete a hosted zone.' })

export type DeleteHostedZoneRequest = z.infer<typeof DeleteHostedZoneRequestSchema>

export const DeleteKeySigningKeyRequestSchema = z.object({})

export type DeleteKeySigningKeyRequest = z.infer<typeof DeleteKeySigningKeyRequestSchema>

export const DeleteQueryLoggingConfigRequestSchema = z.object({})

export type DeleteQueryLoggingConfigRequest = z.infer<typeof DeleteQueryLoggingConfigRequestSchema>

export const DeleteReusableDelegationSetRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete a reusable delegation set.' })

export type DeleteReusableDelegationSetRequest = z.infer<
  typeof DeleteReusableDelegationSetRequestSchema
>

export const DeleteTrafficPolicyInstanceRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete a specified traffic policy instance.' })

export type DeleteTrafficPolicyInstanceRequest = z.infer<
  typeof DeleteTrafficPolicyInstanceRequestSchema
>

export const DeleteTrafficPolicyRequestSchema = z
  .object({})
  .meta({ description: 'A request to delete a specified traffic policy version.' })

export type DeleteTrafficPolicyRequest = z.infer<typeof DeleteTrafficPolicyRequestSchema>

export const DeleteVPCAssociationAuthorizationRequestSchema = z
  .object({
    VPC: z.intersection(
      VPCSchema,
      z
        .any()
        .meta({
          description:
            'When removing authorization to associate a VPC that was created by one Amazon Web Services account with a hosted zone that was created with a different Amazon Web Services account, a complex type that includes the ID and region of the VPC.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the request to remove authorization to associate a VPC that was created by one Amazon Web Services account with a hosted zone that was created with a different Amazon Web Services account. ',
  })

export type DeleteVPCAssociationAuthorizationRequest = z.infer<
  typeof DeleteVPCAssociationAuthorizationRequestSchema
>

export const DisableHostedZoneDNSSECRequestSchema = z.object({})

export type DisableHostedZoneDNSSECRequest = z.infer<typeof DisableHostedZoneDNSSECRequestSchema>

export const DisassociateVPCCommentSchema = z.string()

export type DisassociateVPCComment = z.infer<typeof DisassociateVPCCommentSchema>

export const DisassociateVPCFromHostedZoneRequestSchema = z
  .object({
    VPC: z.intersection(
      VPCSchema,
      z
        .any()
        .meta({
          description:
            "A complex type that contains information about the VPC that you're disassociating from the specified hosted zone.",
        }),
    ),
    Comment: z
      .intersection(
        DisassociateVPCCommentSchema,
        z
          .any()
          .meta({ description: ' <i>Optional:</i> A comment about the disassociation request.' }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about the VPC that you want to disassociate from a specified private hosted zone.',
  })

export type DisassociateVPCFromHostedZoneRequest = z.infer<
  typeof DisassociateVPCFromHostedZoneRequestSchema
>

export const EnableHostedZoneDNSSECRequestSchema = z.object({})

export type EnableHostedZoneDNSSECRequest = z.infer<typeof EnableHostedZoneDNSSECRequestSchema>

export const GetAccountLimitRequestSchema = z
  .object({})
  .meta({
    description:
      'A complex type that contains information about the request to create a hosted zone.',
  })

export type GetAccountLimitRequest = z.infer<typeof GetAccountLimitRequestSchema>

export const GetChangeRequestSchema = z
  .object({})
  .meta({ description: 'The input for a GetChange request.' })

export type GetChangeRequest = z.infer<typeof GetChangeRequestSchema>

export const GetCheckerIpRangesRequestSchema = z.object({}).meta({ description: 'Empty request.' })

export type GetCheckerIpRangesRequest = z.infer<typeof GetCheckerIpRangesRequestSchema>

export const GetDNSSECRequestSchema = z.object({})

export type GetDNSSECRequest = z.infer<typeof GetDNSSECRequestSchema>

export const GetGeoLocationRequestSchema = z
  .object({})
  .meta({
    description:
      'A request for information about whether a specified geographic location is supported for Amazon Route 53 geolocation resource record sets.',
  })

export type GetGeoLocationRequest = z.infer<typeof GetGeoLocationRequestSchema>

export const GetHealthCheckCountRequestSchema = z
  .object({})
  .meta({
    description:
      'A request for the number of health checks that are associated with the current Amazon Web Services account.',
  })

export type GetHealthCheckCountRequest = z.infer<typeof GetHealthCheckCountRequestSchema>

export const GetHealthCheckLastFailureReasonRequestSchema = z
  .object({})
  .meta({ description: 'A request for the reason that a health check failed most recently.' })

export type GetHealthCheckLastFailureReasonRequest = z.infer<
  typeof GetHealthCheckLastFailureReasonRequestSchema
>

export const GetHealthCheckRequestSchema = z
  .object({})
  .meta({ description: 'A request to get information about a specified health check. ' })

export type GetHealthCheckRequest = z.infer<typeof GetHealthCheckRequestSchema>

export const GetHealthCheckStatusRequestSchema = z
  .object({})
  .meta({ description: 'A request to get the status for a health check.' })

export type GetHealthCheckStatusRequest = z.infer<typeof GetHealthCheckStatusRequestSchema>

export const GetHostedZoneCountRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to retrieve a count of all the hosted zones that are associated with the current Amazon Web Services account.',
  })

export type GetHostedZoneCountRequest = z.infer<typeof GetHostedZoneCountRequestSchema>

export const GetHostedZoneLimitRequestSchema = z
  .object({})
  .meta({
    description:
      'A complex type that contains information about the request to create a hosted zone.',
  })

export type GetHostedZoneLimitRequest = z.infer<typeof GetHostedZoneLimitRequestSchema>

export const GetHostedZoneRequestSchema = z
  .object({})
  .meta({ description: 'A request to get information about a specified hosted zone. ' })

export type GetHostedZoneRequest = z.infer<typeof GetHostedZoneRequestSchema>

export const GetQueryLoggingConfigRequestSchema = z.object({})

export type GetQueryLoggingConfigRequest = z.infer<typeof GetQueryLoggingConfigRequestSchema>

export const GetReusableDelegationSetLimitRequestSchema = z
  .object({})
  .meta({
    description:
      'A complex type that contains information about the request to create a hosted zone.',
  })

export type GetReusableDelegationSetLimitRequest = z.infer<
  typeof GetReusableDelegationSetLimitRequestSchema
>

export const GetReusableDelegationSetRequestSchema = z
  .object({})
  .meta({ description: 'A request to get information about a specified reusable delegation set.' })

export type GetReusableDelegationSetRequest = z.infer<typeof GetReusableDelegationSetRequestSchema>

export const GetTrafficPolicyInstanceCountRequestSchema = z
  .object({})
  .meta({
    description:
      'Request to get the number of traffic policy instances that are associated with the current Amazon Web Services account.',
  })

export type GetTrafficPolicyInstanceCountRequest = z.infer<
  typeof GetTrafficPolicyInstanceCountRequestSchema
>

export const GetTrafficPolicyInstanceRequestSchema = z
  .object({})
  .meta({ description: 'Gets information about a specified traffic policy instance.' })

export type GetTrafficPolicyInstanceRequest = z.infer<typeof GetTrafficPolicyInstanceRequestSchema>

export const GetTrafficPolicyRequestSchema = z
  .object({})
  .meta({ description: 'Gets information about a specific traffic policy version.' })

export type GetTrafficPolicyRequest = z.infer<typeof GetTrafficPolicyRequestSchema>

export const MaxResultsSchema = z.string()

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListCidrBlocksRequestSchema = z.object({})

export type ListCidrBlocksRequest = z.infer<typeof ListCidrBlocksRequestSchema>

export const ListCidrCollectionsRequestSchema = z.object({})

export type ListCidrCollectionsRequest = z.infer<typeof ListCidrCollectionsRequestSchema>

export const ListCidrLocationsRequestSchema = z.object({})

export type ListCidrLocationsRequest = z.infer<typeof ListCidrLocationsRequestSchema>

export const ListGeoLocationsRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to get a list of geographic locations that Amazon Route 53 supports for geolocation resource record sets. ',
  })

export type ListGeoLocationsRequest = z.infer<typeof ListGeoLocationsRequestSchema>

export const ListHealthChecksRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to retrieve a list of the health checks that are associated with the current Amazon Web Services account.',
  })

export type ListHealthChecksRequest = z.infer<typeof ListHealthChecksRequestSchema>

export const ListHostedZonesByNameRequestSchema = z
  .object({})
  .meta({
    description:
      'Retrieves a list of the public and private hosted zones that are associated with the current Amazon Web Services account in ASCII order by domain name. ',
  })

export type ListHostedZonesByNameRequest = z.infer<typeof ListHostedZonesByNameRequestSchema>

export const ListHostedZonesByVPCRequestSchema = z
  .object({})
  .meta({
    description:
      'Lists all the private hosted zones that a specified VPC is associated with, regardless of which Amazon Web Services account created the hosted zones.',
  })

export type ListHostedZonesByVPCRequest = z.infer<typeof ListHostedZonesByVPCRequestSchema>

export const ListHostedZonesRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to retrieve a list of the public and private hosted zones that are associated with the current Amazon Web Services account.',
  })

export type ListHostedZonesRequest = z.infer<typeof ListHostedZonesRequestSchema>

export const ListQueryLoggingConfigsRequestSchema = z.object({})

export type ListQueryLoggingConfigsRequest = z.infer<typeof ListQueryLoggingConfigsRequestSchema>

export const ListResourceRecordSetsRequestSchema = z
  .object({})
  .meta({
    description:
      'A request for the resource record sets that are associated with a specified hosted zone.',
  })

export type ListResourceRecordSetsRequest = z.infer<typeof ListResourceRecordSetsRequestSchema>

export const ListReusableDelegationSetsRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to get a list of the reusable delegation sets that are associated with the current Amazon Web Services account.',
  })

export type ListReusableDelegationSetsRequest = z.infer<
  typeof ListReusableDelegationSetsRequestSchema
>

export const ListTagsForResourceRequestSchema = z
  .object({})
  .meta({
    description:
      'A complex type containing information about a request for a list of the tags that are associated with an individual resource.',
  })

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const TagResourceIdListSchema = z
  .array(z.intersection(TagResourceIdSchema, z.any()))
  .min(1)
  .max(10)

export type TagResourceIdList = z.infer<typeof TagResourceIdListSchema>

export const ListTagsForResourcesRequestSchema = z
  .object({
    ResourceIds: z.intersection(
      TagResourceIdListSchema,
      z
        .any()
        .meta({
          description:
            'A complex type that contains the ResourceId element for each resource for which you want to get a list of tags.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the health checks or hosted zones for which you want to list tags.',
  })

export type ListTagsForResourcesRequest = z.infer<typeof ListTagsForResourcesRequestSchema>

export const ListTrafficPoliciesRequestSchema = z
  .object({})
  .meta({
    description:
      'A complex type that contains the information about the request to list the traffic policies that are associated with the current Amazon Web Services account.',
  })

export type ListTrafficPoliciesRequest = z.infer<typeof ListTrafficPoliciesRequestSchema>

export const ListTrafficPolicyInstancesByHostedZoneRequestSchema = z
  .object({})
  .meta({
    description:
      'A request for the traffic policy instances that you created in a specified hosted zone.',
  })

export type ListTrafficPolicyInstancesByHostedZoneRequest = z.infer<
  typeof ListTrafficPolicyInstancesByHostedZoneRequestSchema
>

export const ListTrafficPolicyInstancesByPolicyRequestSchema = z
  .object({})
  .meta({
    description:
      'A complex type that contains the information about the request to list your traffic policy instances.',
  })

export type ListTrafficPolicyInstancesByPolicyRequest = z.infer<
  typeof ListTrafficPolicyInstancesByPolicyRequestSchema
>

export const ListTrafficPolicyInstancesRequestSchema = z
  .object({})
  .meta({
    description:
      'A request to get information about the traffic policy instances that you created by using the current Amazon Web Services account.',
  })

export type ListTrafficPolicyInstancesRequest = z.infer<
  typeof ListTrafficPolicyInstancesRequestSchema
>

export const ListTrafficPolicyVersionsRequestSchema = z
  .object({})
  .meta({
    description:
      'A complex type that contains the information about the request to list your traffic policies.',
  })

export type ListTrafficPolicyVersionsRequest = z.infer<
  typeof ListTrafficPolicyVersionsRequestSchema
>

export const ListVPCAssociationAuthorizationsRequestSchema = z
  .object({})
  .meta({
    description:
      'A complex type that contains information about that can be associated with your hosted zone.',
  })

export type ListVPCAssociationAuthorizationsRequest = z.infer<
  typeof ListVPCAssociationAuthorizationsRequestSchema
>

export const ResettableElementNameListSchema = z
  .array(z.intersection(ResettableElementNameSchema, z.any()))
  .max(64)

export type ResettableElementNameList = z.infer<typeof ResettableElementNameListSchema>

export const SubnetMaskSchema = z.string().min(0).max(3)

export type SubnetMask = z.infer<typeof SubnetMaskSchema>

export const TestDNSAnswerRequestSchema = z
  .object({})
  .meta({
    description:
      'Gets the value that Amazon Route 53 returns in response to a DNS request for a specified record name and type. You can optionally specify the IP address of a DNS resolver, an EDNS0 client subnet IP address, and a subnet mask. ',
  })

export type TestDNSAnswerRequest = z.infer<typeof TestDNSAnswerRequestSchema>

export const UpdateHealthCheckRequestSchema = z
  .object({
    HealthCheckVersion: z
      .intersection(
        HealthCheckVersionSchema,
        z
          .any()
          .meta({
            description:
              '<p>A sequential counter that Amazon Route 53 sets to <code>1</code> when you create a health check and increments by 1 each time you update settings for the health check.</p> <p>We recommend that you use <code>GetHealthCheck</code> or <code>ListHealthChecks</code> to get the current value of <code>HealthCheckVersion</code> for the health check that you want to update, and that you include that value in your <code>UpdateHealthCheck</code> request. This prevents Route 53 from overwriting an intervening update:</p> <ul> <li> <p>If the value in the <code>UpdateHealthCheck</code> request matches the value of <code>HealthCheckVersion</code> in the health check, Route 53 updates the health check with the new settings.</p> </li> <li> <p>If the value of <code>HealthCheckVersion</code> in the health check is greater, the health check was changed after you got the version number. Route 53 does not update the health check, and it returns a <code>HealthCheckVersionMismatch</code> error.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    IPAddress: z
      .intersection(
        IPAddressSchema,
        z
          .any()
          .meta({
            description:
              '<p>The IPv4 or IPv6 IP address for the endpoint that you want Amazon Route 53 to perform health checks on. If you don\'t specify a value for <code>IPAddress</code>, Route 53 sends a DNS request to resolve the domain name that you specify in <code>FullyQualifiedDomainName</code> at the interval that you specify in <code>RequestInterval</code>. Using an IP address that is returned by DNS, Route 53 then checks the health of the endpoint.</p> <p>Use one of the following formats for the value of <code>IPAddress</code>: </p> <ul> <li> <p> <b>IPv4 address</b>: four values between 0 and 255, separated by periods (.), for example, <code>192.0.2.44</code>.</p> </li> <li> <p> <b>IPv6 address</b>: eight groups of four hexadecimal values, separated by colons (:), for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>. You can also shorten IPv6 addresses as described in RFC 5952, for example, <code>2001:db8:85a3::abcd:1:2345</code>.</p> </li> </ul> <p>If the endpoint is an EC2 instance, we recommend that you create an Elastic IP address, associate it with your EC2 instance, and specify the Elastic IP address for <code>IPAddress</code>. This ensures that the IP address of your instance never changes. For more information, see the applicable documentation:</p> <ul> <li> <p>Linux: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP Addresses (EIP)</a> in the <i>Amazon EC2 User Guide for Linux Instances</i> </p> </li> <li> <p>Windows: <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/elastic-ip-addresses-eip.html">Elastic IP Addresses (EIP)</a> in the <i>Amazon EC2 User Guide for Windows Instances</i> </p> </li> </ul> <note> <p>If a health check already has a value for <code>IPAddress</code>, you can change the value. However, you can\'t update an existing health check to add or remove the value of <code>IPAddress</code>. </p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-FullyQualifiedDomainName">FullyQualifiedDomainName</a>. </p> <p>Constraints: Route 53 can\'t check the health of endpoints for which the IP address is in local, private, non-routable, or multicast ranges. For more information about IP addresses for which you can\'t create health checks, see the following documents:</p> <ul> <li> <p> <a href="https://tools.ietf.org/html/rfc5735">RFC 5735, Special Use IPv4 Addresses</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc6598">RFC 6598, IANA-Reserved IPv4 Prefix for Shared Address Space</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc5156">RFC 5156, Special-Use IPv6 Addresses</a> </p> </li> </ul>',
          }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PortSchema,
        z
          .any()
          .meta({
            description:
              "<p>The port on the endpoint that you want Amazon Route 53 to perform health checks on.</p> <note> <p>Don't specify a value for <code>Port</code> when you specify a value for <code>Type</code> of <code>CLOUDWATCH_METRIC</code> or <code>CALCULATED</code>.</p> </note>",
          }),
      )
      .exactOptional(),
    ResourcePath: z
      .intersection(
        ResourcePathSchema,
        z
          .any()
          .meta({
            description:
              '<p>The path that you want Amazon Route 53 to request when performing health checks. The path can be any value for which your endpoint will return an HTTP status code of 2xx or 3xx when the endpoint is healthy, for example the file /docs/route53-health-check.html. You can also include query string parameters, for example, <code>/welcome.html?language=jp&amp;login=y</code>. </p> <p>Specify this value only if you want to change it.</p>',
          }),
      )
      .exactOptional(),
    FullyQualifiedDomainName: z
      .intersection(
        FullyQualifiedDomainNameSchema,
        z
          .any()
          .meta({
            description:
              "<p>Amazon Route 53 behavior depends on whether you specify a value for <code>IPAddress</code>.</p> <note> <p>If a health check already has a value for <code>IPAddress</code>, you can change the value. However, you can't update an existing health check to add or remove the value of <code>IPAddress</code>. </p> </note> <p> <b>If you specify a value for</b> <code>IPAddress</code>:</p> <p>Route 53 sends health check requests to the specified IPv4 or IPv6 address and passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header for all health checks except TCP health checks. This is typically the fully qualified DNS name of the endpoint on which you want Route 53 to perform health checks.</p> <p>When Route 53 checks the health of an endpoint, here is how it constructs the <code>Host</code> header:</p> <ul> <li> <p>If you specify a value of <code>80</code> for <code>Port</code> and <code>HTTP</code> or <code>HTTP_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>Host</code> header.</p> </li> <li> <p>If you specify a value of <code>443</code> for <code>Port</code> and <code>HTTPS</code> or <code>HTTPS_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>Host</code> header.</p> </li> <li> <p>If you specify another value for <code>Port</code> and any value except <code>TCP</code> for <code>Type</code>, Route 53 passes <i> <code>FullyQualifiedDomainName</code>:<code>Port</code> </i> to the endpoint in the <code>Host</code> header.</p> </li> </ul> <p>If you don't specify a value for <code>FullyQualifiedDomainName</code>, Route 53 substitutes the value of <code>IPAddress</code> in the <code>Host</code> header in each of the above cases.</p> <p> <b>If you don't specify a value for</b> <code>IPAddress</code>:</p> <p>If you don't specify a value for <code>IPAddress</code>, Route 53 sends a DNS request to the domain that you specify in <code>FullyQualifiedDomainName</code> at the interval you specify in <code>RequestInterval</code>. Using an IPv4 address that is returned by DNS, Route 53 then checks the health of the endpoint.</p> <note> <p>If you don't specify a value for <code>IPAddress</code>, Route 53 uses only IPv4 to send health checks to the endpoint. If there's no resource record set with a type of A for the name that you specify for <code>FullyQualifiedDomainName</code>, the health check fails with a \"DNS resolution failed\" error.</p> </note> <p>If you want to check the health of weighted, latency, or failover resource record sets and you choose to specify the endpoint only by <code>FullyQualifiedDomainName</code>, we recommend that you create a separate health check for each endpoint. For example, create a health check for each HTTP server that is serving content for www.example.com. For the value of <code>FullyQualifiedDomainName</code>, specify the domain name of the server (such as <code>us-east-2-www.example.com</code>), not the name of the resource record sets (www.example.com).</p> <important> <p>In this configuration, if the value of <code>FullyQualifiedDomainName</code> matches the name of the resource record sets and you then associate the health check with those resource record sets, health check results will be unpredictable.</p> </important> <p>In addition, if the value of <code>Type</code> is <code>HTTP</code>, <code>HTTPS</code>, <code>HTTP_STR_MATCH</code>, or <code>HTTPS_STR_MATCH</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header, as it does when you specify a value for <code>IPAddress</code>. If the value of <code>Type</code> is <code>TCP</code>, Route 53 doesn't pass a <code>Host</code> header.</p>",
          }),
      )
      .exactOptional(),
    SearchString: z
      .intersection(
        SearchStringSchema,
        z
          .any()
          .meta({
            description:
              "If the value of <code>Type</code> is <code>HTTP_STR_MATCH</code> or <code>HTTPS_STR_MATCH</code>, the string that you want Amazon Route 53 to search for in the response body from the specified resource. If the string appears in the response body, Route 53 considers the resource healthy. (You can't change the value of <code>Type</code> when you update a health check.)",
          }),
      )
      .exactOptional(),
    FailureThreshold: z
      .intersection(
        FailureThresholdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of consecutive health checks that an endpoint must pass or fail for Amazon Route 53 to change the current status of the endpoint from unhealthy to healthy or vice versa. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Amazon Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>If you don\'t specify a value for <code>FailureThreshold</code>, the default value is three health checks.</p>',
          }),
      )
      .exactOptional(),
    Inverted: z
      .intersection(
        InvertedSchema,
        z
          .any()
          .meta({
            description:
              'Specify whether you want Amazon Route 53 to invert the status of a health check, for example, to consider a health check unhealthy when it otherwise would be considered healthy.',
          }),
      )
      .exactOptional(),
    Disabled: z
      .intersection(
        DisabledSchema,
        z
          .any()
          .meta({
            description:
              '<p>Stops Route 53 from performing health checks. When you disable a health check, here\'s what happens:</p> <ul> <li> <p> <b>Health checks that check the health of endpoints:</b> Route 53 stops submitting requests to your application, server, or other resource.</p> </li> <li> <p> <b>Calculated health checks:</b> Route 53 stops aggregating the status of the referenced health checks.</p> </li> <li> <p> <b>Health checks that monitor CloudWatch alarms:</b> Route 53 stops monitoring the corresponding CloudWatch metrics.</p> </li> </ul> <p>After you disable a health check, Route 53 considers the status of the health check to always be healthy. If you configured DNS failover, Route 53 continues to route traffic to the corresponding resources. If you want to stop routing traffic to a resource, change the value of <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-Inverted">Inverted</a>. </p> <p>Charges for a health check still apply when the health check is disabled. For more information, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p>',
          }),
      )
      .exactOptional(),
    HealthThreshold: z
      .intersection(
        HealthThresholdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The number of child health checks that are associated with a <code>CALCULATED</code> health that Amazon Route 53 must consider healthy for the <code>CALCULATED</code> health check to be considered healthy. To specify the child health checks that you want to associate with a <code>CALCULATED</code> health check, use the <code>ChildHealthChecks</code> and <code>ChildHealthCheck</code> elements.</p> <p>Note the following:</p> <ul> <li> <p>If you specify a number greater than the number of child health checks, Route 53 always considers this health check to be unhealthy.</p> </li> <li> <p>If you specify <code>0</code>, Route 53 always considers this health check to be healthy.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ChildHealthChecks: z
      .intersection(
        ChildHealthCheckListSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains one <code>ChildHealthCheck</code> element for each health check that you want to associate with a <code>CALCULATED</code> health check.',
          }),
      )
      .exactOptional(),
    EnableSNI: z
      .intersection(
        EnableSNISchema,
        z
          .any()
          .meta({
            description:
              "<p>Specify whether you want Amazon Route 53 to send the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>client_hello</code> message during <code>TLS</code> negotiation. This allows the endpoint to respond to <code>HTTPS</code> health check requests with the applicable SSL/TLS certificate.</p> <p>Some endpoints require that HTTPS requests include the host name in the <code>client_hello</code> message. If you don't enable SNI, the status of the health check will be SSL alert <code>handshake_failure</code>. A health check can also have that status for other reasons. If SNI is enabled and you're still getting the error, check the SSL/TLS configuration on your endpoint and confirm that your certificate is valid.</p> <p>The SSL/TLS certificate on your endpoint includes a domain name in the <code>Common Name</code> field and possibly several more in the <code>Subject Alternative Names</code> field. One of the domain names in the certificate should match the value that you specify for <code>FullyQualifiedDomainName</code>. If the endpoint responds to the <code>client_hello</code> message with a certificate that does not include the domain name that you specified in <code>FullyQualifiedDomainName</code>, a health checker will retry the handshake. In the second attempt, the health checker will omit <code>FullyQualifiedDomainName</code> from the <code>client_hello</code> message.</p>",
          }),
      )
      .exactOptional(),
    Regions: z
      .intersection(
        HealthCheckRegionListSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that contains one <code>Region</code> element for each region that you want Amazon Route 53 health checkers to check the specified endpoint from.',
          }),
      )
      .exactOptional(),
    AlarmIdentifier: z
      .intersection(
        AlarmIdentifierSchema,
        z
          .any()
          .meta({
            description:
              'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
          }),
      )
      .exactOptional(),
    InsufficientDataHealthStatus: z
      .intersection(
        InsufficientDataHealthStatusSchema,
        z
          .any()
          .meta({
            description:
              '<p>When CloudWatch has insufficient data about the metric to determine the alarm state, the status that you want Amazon Route 53 to assign to the health check:</p> <ul> <li> <p> <code>Healthy</code>: Route 53 considers the health check to be healthy.</p> </li> <li> <p> <code>Unhealthy</code>: Route 53 considers the health check to be unhealthy.</p> </li> <li> <p> <code>LastKnownStatus</code>: By default, Route 53 uses the status of the health check from the last time CloudWatch had sufficient data to determine the alarm state. For new health checks that have no last known status, the status for the health check is healthy.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
    ResetElements: z
      .intersection(
        ResettableElementNameListSchema,
        z
          .any()
          .meta({
            description:
              '<p>A complex type that contains one <code>ResettableElementName</code> element for each element that you want to reset to the default value. Valid values for <code>ResettableElementName</code> include the following:</p> <ul> <li> <p> <code>ChildHealthChecks</code>: Amazon Route 53 resets <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-ChildHealthChecks">ChildHealthChecks</a> to null.</p> </li> <li> <p> <code>FullyQualifiedDomainName</code>: Route 53 resets <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-FullyQualifiedDomainName">FullyQualifiedDomainName</a>. to null.</p> </li> <li> <p> <code>Regions</code>: Route 53 resets the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-Regions">Regions</a> list to the default set of regions. </p> </li> <li> <p> <code>ResourcePath</code>: Route 53 resets <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-ResourcePath">ResourcePath</a> to null.</p> </li> </ul>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains information about a request to update a health check.',
  })

export type UpdateHealthCheckRequest = z.infer<typeof UpdateHealthCheckRequestSchema>

export const UpdateHostedZoneCommentRequestSchema = z
  .object({
    Comment: z
      .intersection(
        ResourceDescriptionSchema,
        z
          .any()
          .meta({
            description:
              "The new comment for the hosted zone. If you don't specify a value for <code>Comment</code>, Amazon Route 53 deletes the existing value of the <code>Comment</code> element, if any.",
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A request to update the comment for a hosted zone.' })

export type UpdateHostedZoneCommentRequest = z.infer<typeof UpdateHostedZoneCommentRequestSchema>

export const UpdateTrafficPolicyCommentRequestSchema = z
  .object({
    Comment: z.intersection(
      TrafficPolicyCommentSchema,
      z
        .any()
        .meta({ description: 'The new comment for the specified traffic policy and version.' }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the traffic policy that you want to update the comment for.',
  })

export type UpdateTrafficPolicyCommentRequest = z.infer<
  typeof UpdateTrafficPolicyCommentRequestSchema
>

export const UpdateTrafficPolicyInstanceRequestSchema = z
  .object({
    TTL: z.intersection(
      TTLSchema,
      z
        .any()
        .meta({
          description:
            'The TTL that you want Amazon Route 53 to assign to all of the updated resource record sets.',
        }),
    ),
    TrafficPolicyId: z.intersection(
      TrafficPolicyIdSchema,
      z
        .any()
        .meta({
          description:
            'The ID of the traffic policy that you want Amazon Route 53 to use to update resource record sets for the specified traffic policy instance.',
        }),
    ),
    TrafficPolicyVersion: z.intersection(
      TrafficPolicyVersionSchema,
      z
        .any()
        .meta({
          description:
            'The version of the traffic policy that you want Amazon Route 53 to use to update resource record sets for the specified traffic policy instance.',
        }),
    ),
  })
  .meta({
    description:
      'A complex type that contains information about the resource record sets that you want to update based on a specified traffic policy instance.',
  })

export type UpdateTrafficPolicyInstanceRequest = z.infer<
  typeof UpdateTrafficPolicyInstanceRequestSchema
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

export const post20130401KeysigningkeyHostedZoneIdNameActivateHandler = defineHandler({
  param: z.object({ HostedZoneId: z.string().max(32), Name: z.string().min(3).max(128) }),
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

export const post20130401HostedzoneIdAssociatevpcHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const get20130401CidrcollectionCidrCollectionIdHandler = defineHandler({
  param: z.object({
    CidrCollectionId: z.string().regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
  }),
  query: z.object({
    nexttoken: z.string().max(1024).exactOptional(),
    maxresults: z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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

export const post20130401CidrcollectionCidrCollectionIdHandler = defineHandler({
  param: z.object({
    CidrCollectionId: z.string().regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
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

export const delete20130401CidrcollectionCidrCollectionIdHandler = defineHandler({
  param: z.object({
    CidrCollectionId: z.string().regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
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

export const post20130401HostedzoneIdRrsetIndexHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const get20130401TagsResourceTypeResourceIdHandler = defineHandler({
  param: z.object({
    ResourceType: z.enum(['healthcheck', 'hostedzone']),
    ResourceId: z.string().max(64),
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

export const post20130401TagsResourceTypeResourceIdHandler = defineHandler({
  param: z.object({
    ResourceType: z.enum(['healthcheck', 'hostedzone']),
    ResourceId: z.string().max(64),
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

export const get20130401CidrcollectionHandler = defineHandler({
  query: z.object({
    nexttoken: z.string().max(1024).exactOptional(),
    maxresults: z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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

export const post20130401CidrcollectionHandler = defineHandler({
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

export const get20130401HealthcheckHandler = defineHandler({
  query: z.object({
    marker: z.string().max(64).exactOptional(),
    maxitems: z.string().exactOptional(),
    MaxItems: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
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

export const post20130401HealthcheckHandler = defineHandler({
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

export const get20130401HostedzoneHandler = defineHandler({
  query: z.object({
    marker: z.string().max(64).exactOptional(),
    maxitems: z.string().exactOptional(),
    delegationsetid: z.string().max(32).exactOptional(),
    MaxItems: z.string().exactOptional(),
    Marker: z.string().exactOptional(),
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

export const post20130401HostedzoneHandler = defineHandler({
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

export const post20130401KeysigningkeyHandler = defineHandler({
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

export const get20130401QueryloggingconfigHandler = defineHandler({
  query: z.object({
    hostedzoneid: z.string().max(32).exactOptional(),
    nexttoken: z.string().max(1024).exactOptional(),
    maxresults: z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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

export const post20130401QueryloggingconfigHandler = defineHandler({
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

export const get20130401DelegationsetHandler = defineHandler({
  query: z.object({
    marker: z.string().max(64).exactOptional(),
    maxitems: z.string().exactOptional(),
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

export const post20130401DelegationsetHandler = defineHandler({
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

export const post20130401TrafficpolicyHandler = defineHandler({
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

export const post20130401TrafficpolicyinstanceHandler = defineHandler({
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

export const post20130401TrafficpolicyIdHandler = defineHandler({
  param: z.object({ Id: z.string().min(1).max(36) }),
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

export const get20130401HostedzoneIdAuthorizevpcassociationHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
  query: z.object({
    nexttoken: z.string().max(1024).exactOptional(),
    maxresults: z.string().exactOptional(),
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

export const post20130401HostedzoneIdAuthorizevpcassociationHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const post20130401KeysigningkeyHostedZoneIdNameDeactivateHandler = defineHandler({
  param: z.object({ HostedZoneId: z.string().max(32), Name: z.string().min(3).max(128) }),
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

export const get20130401HealthcheckHealthCheckIdHandler = defineHandler({
  param: z.object({ HealthCheckId: z.string().max(64) }),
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

export const post20130401HealthcheckHealthCheckIdHandler = defineHandler({
  param: z.object({ HealthCheckId: z.string().max(64) }),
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

export const delete20130401HealthcheckHealthCheckIdHandler = defineHandler({
  param: z.object({ HealthCheckId: z.string().max(64) }),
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

export const get20130401HostedzoneIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const post20130401HostedzoneIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const delete20130401HostedzoneIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const delete20130401KeysigningkeyHostedZoneIdNameHandler = defineHandler({
  param: z.object({ HostedZoneId: z.string().max(32), Name: z.string().min(3).max(128) }),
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

export const get20130401QueryloggingconfigIdHandler = defineHandler({
  param: z.object({ Id: z.string().min(1).max(36) }),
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

export const delete20130401QueryloggingconfigIdHandler = defineHandler({
  param: z.object({ Id: z.string().min(1).max(36) }),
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

export const get20130401DelegationsetIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const delete20130401DelegationsetIdHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const get20130401TrafficpolicyIdVersionHandler = defineHandler({
  param: z.object({
    Id: z.string().min(1).max(36),
    Version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(1000),
    ),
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

export const post20130401TrafficpolicyIdVersionHandler = defineHandler({
  param: z.object({
    Id: z.string().min(1).max(36),
    Version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(1000),
    ),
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

export const delete20130401TrafficpolicyIdVersionHandler = defineHandler({
  param: z.object({
    Id: z.string().min(1).max(36),
    Version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(1000),
    ),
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

export const get20130401TrafficpolicyinstanceIdHandler = defineHandler({
  param: z.object({ Id: z.string().min(1).max(36) }),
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

export const post20130401TrafficpolicyinstanceIdHandler = defineHandler({
  param: z.object({ Id: z.string().min(1).max(36) }),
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

export const delete20130401TrafficpolicyinstanceIdHandler = defineHandler({
  param: z.object({ Id: z.string().min(1).max(36) }),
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

export const post20130401HostedzoneIdDeauthorizevpcassociationHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const post20130401HostedzoneIdDisableDnssecHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const post20130401HostedzoneIdDisassociatevpcHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const post20130401HostedzoneIdEnableDnssecHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const get20130401AccountlimitTypeHandler = defineHandler({
  param: z.object({
    Type: z.enum([
      'MAX_HEALTH_CHECKS_BY_OWNER',
      'MAX_HOSTED_ZONES_BY_OWNER',
      'MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER',
      'MAX_REUSABLE_DELEGATION_SETS_BY_OWNER',
      'MAX_TRAFFIC_POLICIES_BY_OWNER',
    ]),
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

export const get20130401ChangeIdHandler = defineHandler({
  param: z.object({ Id: z.string().min(1).max(6500) }),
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

export const get20130401CheckeriprangesHandler = defineHandler({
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

export const get20130401HostedzoneIdDnssecHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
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

export const get20130401GeolocationHandler = defineHandler({
  query: z.object({
    continentcode: z.string().length(2).exactOptional(),
    countrycode: z.string().min(1).max(2).exactOptional(),
    subdivisioncode: z.string().min(1).max(3).exactOptional(),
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

export const get20130401HealthcheckcountHandler = defineHandler({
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

export const get20130401HealthcheckHealthCheckIdLastfailurereasonHandler = defineHandler({
  param: z.object({ HealthCheckId: z.string().max(64) }),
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

export const get20130401HealthcheckHealthCheckIdStatusHandler = defineHandler({
  param: z.object({ HealthCheckId: z.string().max(64) }),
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

export const get20130401HostedzonecountHandler = defineHandler({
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

export const get20130401HostedzonelimitIdTypeHandler = defineHandler({
  param: z.object({
    Type: z.enum(['MAX_RRSETS_BY_ZONE', 'MAX_VPCS_ASSOCIATED_BY_ZONE']),
    Id: z.string().max(32),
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

export const get20130401ReusabledelegationsetlimitIdTypeHandler = defineHandler({
  param: z.object({
    Type: z.literal('MAX_ZONES_BY_REUSABLE_DELEGATION_SET'),
    Id: z.string().max(32),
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

export const get20130401TrafficpolicyinstancecountHandler = defineHandler({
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

export const get20130401CidrcollectionCidrCollectionIdCidrblocksHandler = defineHandler({
  param: z.object({
    CidrCollectionId: z.string().regex(/[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}/),
  }),
  query: z.object({
    location: z
      .string()
      .regex(/[0-9A-Za-z_\-]+/)
      .min(1)
      .max(16)
      .exactOptional(),
    nexttoken: z.string().max(1024).exactOptional(),
    maxresults: z.string().exactOptional(),
    MaxResults: z.string().exactOptional(),
    NextToken: z.string().exactOptional(),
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

export const get20130401GeolocationsHandler = defineHandler({
  query: z.object({
    startcontinentcode: z.string().length(2).exactOptional(),
    startcountrycode: z.string().min(1).max(2).exactOptional(),
    startsubdivisioncode: z.string().min(1).max(3).exactOptional(),
    maxitems: z.string().exactOptional(),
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

export const get20130401HostedzonesbynameHandler = defineHandler({
  query: z.object({
    dnsname: z.string().max(1024).exactOptional(),
    hostedzoneid: z.string().max(32).exactOptional(),
    maxitems: z.string().exactOptional(),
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

export const get20130401HostedzonesbyvpcVpcidVpcregionHandler = defineHandler({
  query: z.object({
    vpcid: z
      .string()
      .max(1024)
      .meta({ description: '(Private hosted zones only) The ID of an Amazon VPC. ' }),
    vpcregion: z.enum([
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
    maxitems: z.string().exactOptional(),
    nexttoken: z.string().max(1024).exactOptional(),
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

export const get20130401HostedzoneIdRrsetHandler = defineHandler({
  param: z.object({ Id: z.string().max(32) }),
  query: z.object({
    name: z.string().max(1024).exactOptional(),
    type: z
      .enum([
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
      .exactOptional(),
    identifier: z.string().min(1).max(128).exactOptional(),
    maxitems: z.string().exactOptional(),
    MaxItems: z.string().exactOptional(),
    StartRecordName: z.string().exactOptional(),
    StartRecordType: z.string().exactOptional(),
    StartRecordIdentifier: z.string().exactOptional(),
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

export const post20130401TagsResourceTypeHandler = defineHandler({
  param: z.object({ ResourceType: z.enum(['healthcheck', 'hostedzone']) }),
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

export const get20130401TrafficpoliciesHandler = defineHandler({
  query: z.object({
    trafficpolicyid: z.string().min(1).max(36).exactOptional(),
    maxitems: z.string().exactOptional(),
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

export const get20130401TrafficpolicyinstancesHandler = defineHandler({
  query: z.object({
    hostedzoneid: z.string().max(32).exactOptional(),
    trafficpolicyinstancename: z.string().max(1024).exactOptional(),
    trafficpolicyinstancetype: z
      .enum([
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
      .exactOptional(),
    maxitems: z.string().exactOptional(),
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

export const get20130401TrafficpolicyinstancesHostedzoneIdHandler = defineHandler({
  query: z.object({
    id: z.string().max(32),
    trafficpolicyinstancename: z.string().max(1024).exactOptional(),
    trafficpolicyinstancetype: z
      .enum([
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
      .exactOptional(),
    maxitems: z.string().exactOptional(),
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

export const get20130401TrafficpolicyinstancesTrafficpolicyIdVersionHandler = defineHandler({
  query: z.object({
    id: z.string().min(1).max(36),
    version: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(1000),
    ),
    hostedzoneid: z.string().max(32).exactOptional(),
    trafficpolicyinstancename: z.string().max(1024).exactOptional(),
    trafficpolicyinstancetype: z
      .enum([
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
      .exactOptional(),
    maxitems: z.string().exactOptional(),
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

export const get20130401TrafficpoliciesIdVersionsHandler = defineHandler({
  param: z.object({ Id: z.string().min(1).max(36) }),
  query: z.object({
    trafficpolicyversion: z.string().max(4).exactOptional(),
    maxitems: z.string().exactOptional(),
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

export const get20130401TestdnsanswerHostedzoneidRecordnameRecordtypeHandler = defineHandler({
  query: z.object({
    hostedzoneid: z.string().max(32),
    recordname: z.string().max(1024),
    recordtype: z.enum([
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
    resolverip: z
      .string()
      .regex(
        /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
      )
      .max(45)
      .exactOptional(),
    edns0clientsubnetip: z
      .string()
      .regex(
        /(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)/,
      )
      .max(45)
      .exactOptional(),
    edns0clientsubnetmask: z.string().min(0).max(3).exactOptional(),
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
