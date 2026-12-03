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

export const ResourceIdSchema = Type.String({ ref: 'ResourceId', maxLength: 32 })

export type ResourceId = Static<typeof ResourceIdSchema>

export const ChangeStatusSchema = Type.Union([Type.Literal('PENDING'), Type.Literal('INSYNC')], {
  ref: 'ChangeStatus',
})

export type ChangeStatus = Static<typeof ChangeStatusSchema>

export const TimeStampSchema = Type.String({ ref: 'TimeStamp', format: 'date-time' })

export type TimeStamp = Static<typeof TimeStampSchema>

export const ResourceDescriptionSchema = Type.String({ ref: 'ResourceDescription', maxLength: 256 })

export type ResourceDescription = Static<typeof ResourceDescriptionSchema>

export const ChangeInfoSchema = Type.Object(
  {
    Id: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'This element contains an ID that you use when performing a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetChange.html">GetChange</a> action to get detailed information about the change.',
      }),
    ]),
    Status: Type.Intersect([
      ChangeStatusSchema,
      Type.Any({
        description:
          'The current state of the request. <code>PENDING</code> indicates that this request has not yet been applied to all Amazon Route 53 DNS servers.',
      }),
    ]),
    SubmittedAt: Type.Intersect([
      TimeStampSchema,
      Type.Any({
        description:
          'The date and time that the change request was submitted in <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a> and Coordinated Universal Time (UTC). For example, the value <code>2017-03-27T17:48:16.751Z</code> represents March 27, 2017 at 17:48:16.751 UTC.',
      }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'A comment you can provide.' }),
      ]),
    ),
  },
  {
    ref: 'ChangeInfo',
    description:
      'A complex type that describes change information about changes made to your hosted zone.',
  },
)

export type ChangeInfo = Static<typeof ChangeInfoSchema>

export const ActivateKeySigningKeyResponseSchema = Type.Object(
  { ChangeInfo: ChangeInfoSchema },
  { ref: 'ActivateKeySigningKeyResponse' },
)

export type ActivateKeySigningKeyResponse = Static<typeof ActivateKeySigningKeyResponseSchema>

export const ConcurrentModificationSchema = Type.Any({ ref: 'ConcurrentModification' })

export type ConcurrentModification = Static<typeof ConcurrentModificationSchema>

export const NoSuchKeySigningKeySchema = Type.Any({ ref: 'NoSuchKeySigningKey' })

export type NoSuchKeySigningKey = Static<typeof NoSuchKeySigningKeySchema>

export const InvalidKeySigningKeyStatusSchema = Type.Any({ ref: 'InvalidKeySigningKeyStatus' })

export type InvalidKeySigningKeyStatus = Static<typeof InvalidKeySigningKeyStatusSchema>

export const InvalidSigningStatusSchema = Type.Any({ ref: 'InvalidSigningStatus' })

export type InvalidSigningStatus = Static<typeof InvalidSigningStatusSchema>

export const InvalidKMSArnSchema = Type.Any({ ref: 'InvalidKMSArn' })

export type InvalidKMSArn = Static<typeof InvalidKMSArnSchema>

export const InvalidInputSchema = Type.Any({ ref: 'InvalidInput' })

export type InvalidInput = Static<typeof InvalidInputSchema>

export const AssociateVPCWithHostedZoneResponseSchema = Type.Object(
  {
    ChangeInfo: Type.Intersect([
      ChangeInfoSchema,
      Type.Any({
        description: 'A complex type that describes the changes made to your hosted zone.',
      }),
    ]),
  },
  {
    ref: 'AssociateVPCWithHostedZoneResponse',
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
  },
)

export type AssociateVPCWithHostedZoneResponse = Static<
  typeof AssociateVPCWithHostedZoneResponseSchema
>

export const VPCRegionSchema = Type.Union(
  [
    Type.Literal('us-east-1'),
    Type.Literal('us-east-2'),
    Type.Literal('us-west-1'),
    Type.Literal('us-west-2'),
    Type.Literal('eu-west-1'),
    Type.Literal('eu-west-2'),
    Type.Literal('eu-west-3'),
    Type.Literal('eu-central-1'),
    Type.Literal('eu-central-2'),
    Type.Literal('ap-east-1'),
    Type.Literal('me-south-1'),
    Type.Literal('us-gov-west-1'),
    Type.Literal('us-gov-east-1'),
    Type.Literal('us-iso-east-1'),
    Type.Literal('us-iso-west-1'),
    Type.Literal('us-isob-east-1'),
    Type.Literal('me-central-1'),
    Type.Literal('ap-southeast-1'),
    Type.Literal('ap-southeast-2'),
    Type.Literal('ap-southeast-3'),
    Type.Literal('ap-south-1'),
    Type.Literal('ap-south-2'),
    Type.Literal('ap-northeast-1'),
    Type.Literal('ap-northeast-2'),
    Type.Literal('ap-northeast-3'),
    Type.Literal('eu-north-1'),
    Type.Literal('sa-east-1'),
    Type.Literal('ca-central-1'),
    Type.Literal('cn-north-1'),
    Type.Literal('af-south-1'),
    Type.Literal('eu-south-1'),
    Type.Literal('eu-south-2'),
    Type.Literal('ap-southeast-4'),
    Type.Literal('il-central-1'),
  ],
  { ref: 'VPCRegion' },
)

export type VPCRegion = Static<typeof VPCRegionSchema>

export const VPCIdSchema = Type.String({
  ref: 'VPCId',
  maxLength: 1024,
  description: '(Private hosted zones only) The ID of an Amazon VPC. ',
})

export type VPCId = Static<typeof VPCIdSchema>

export const NoSuchHostedZoneSchema = Type.Any({ ref: 'NoSuchHostedZone' })

export type NoSuchHostedZone = Static<typeof NoSuchHostedZoneSchema>

export const NotAuthorizedExceptionSchema = Type.Any({ ref: 'NotAuthorizedException' })

export type NotAuthorizedException = Static<typeof NotAuthorizedExceptionSchema>

export const InvalidVPCIdSchema = Type.Any({ ref: 'InvalidVPCId' })

export type InvalidVPCId = Static<typeof InvalidVPCIdSchema>

export const PublicZoneVPCAssociationSchema = Type.Any({ ref: 'PublicZoneVPCAssociation' })

export type PublicZoneVPCAssociation = Static<typeof PublicZoneVPCAssociationSchema>

export const ConflictingDomainExistsSchema = Type.Any({ ref: 'ConflictingDomainExists' })

export type ConflictingDomainExists = Static<typeof ConflictingDomainExistsSchema>

export const LimitsExceededSchema = Type.Any({ ref: 'LimitsExceeded' })

export type LimitsExceeded = Static<typeof LimitsExceededSchema>

export const PriorRequestNotCompleteSchema = Type.Any({ ref: 'PriorRequestNotComplete' })

export type PriorRequestNotComplete = Static<typeof PriorRequestNotCompleteSchema>

export const ChangeIdSchema = Type.String({ ref: 'ChangeId', minLength: 1, maxLength: 6500 })

export type ChangeId = Static<typeof ChangeIdSchema>

export const ChangeCidrCollectionResponseSchema = Type.Object(
  {
    Id: Type.Intersect([
      ChangeIdSchema,
      Type.Any({
        description:
          'The ID that is returned by <code>ChangeCidrCollection</code>. You can use it as input to <code>GetChange</code> to see if a CIDR collection change has propagated or not.',
      }),
    ]),
  },
  { ref: 'ChangeCidrCollectionResponse' },
)

export type ChangeCidrCollectionResponse = Static<typeof ChangeCidrCollectionResponseSchema>

export const CidrLocationNameDefaultNotAllowedSchema = Type.String({
  ref: 'CidrLocationNameDefaultNotAllowed',
  pattern: '[0-9A-Za-z_\\-]+',
  minLength: 1,
  maxLength: 16,
})

export type CidrLocationNameDefaultNotAllowed = Static<
  typeof CidrLocationNameDefaultNotAllowedSchema
>

export const CidrCollectionChangeActionSchema = Type.Union(
  [Type.Literal('PUT'), Type.Literal('DELETE_IF_EXISTS')],
  { ref: 'CidrCollectionChangeAction' },
)

export type CidrCollectionChangeAction = Static<typeof CidrCollectionChangeActionSchema>

export const CidrSchema = Type.String({
  ref: 'Cidr',
  pattern: '.*\\S.*',
  minLength: 1,
  maxLength: 50,
})

export type Cidr = Static<typeof CidrSchema>

export const CidrListSchema = Type.Array(Type.Intersect([CidrSchema, Type.Any()]), {
  ref: 'CidrList',
  minItems: 1,
  maxItems: 1000,
})

export type CidrList = Static<typeof CidrListSchema>

export const CidrCollectionChangeSchema = Type.Object(
  {
    LocationName: Type.Intersect([
      CidrLocationNameDefaultNotAllowedSchema,
      Type.Any({
        description: 'Name of the location that is associated with the CIDR collection.',
      }),
    ]),
    Action: Type.Intersect([
      CidrCollectionChangeActionSchema,
      Type.Any({ description: 'CIDR collection change action. ' }),
    ]),
    CidrList: Type.Intersect([CidrListSchema, Type.Any({ description: 'List of CIDR blocks.' })]),
  },
  {
    ref: 'CidrCollectionChange',
    description: 'A complex type that contains information about the CIDR collection change.',
  },
)

export type CidrCollectionChange = Static<typeof CidrCollectionChangeSchema>

export const NoSuchCidrCollectionExceptionSchema = Type.Any({
  ref: 'NoSuchCidrCollectionException',
})

export type NoSuchCidrCollectionException = Static<typeof NoSuchCidrCollectionExceptionSchema>

export const CidrCollectionVersionMismatchExceptionSchema = Type.Any({
  ref: 'CidrCollectionVersionMismatchException',
})

export type CidrCollectionVersionMismatchException = Static<
  typeof CidrCollectionVersionMismatchExceptionSchema
>

export const CidrBlockInUseExceptionSchema = Type.Any({ ref: 'CidrBlockInUseException' })

export type CidrBlockInUseException = Static<typeof CidrBlockInUseExceptionSchema>

export const ChangeResourceRecordSetsResponseSchema = Type.Object(
  {
    ChangeInfo: Type.Intersect([
      ChangeInfoSchema,
      Type.Any({
        description:
          '<p>A complex type that contains information about changes made to your hosted zone.</p> <p>This element contains an ID that you use when performing a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetChange.html">GetChange</a> action to get detailed information about the change.</p>',
      }),
    ]),
  },
  {
    ref: 'ChangeResourceRecordSetsResponse',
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
  },
)

export type ChangeResourceRecordSetsResponse = Static<typeof ChangeResourceRecordSetsResponseSchema>

export const ChangeActionSchema = Type.Union(
  [Type.Literal('CREATE'), Type.Literal('DELETE'), Type.Literal('UPSERT')],
  { ref: 'ChangeAction' },
)

export type ChangeAction = Static<typeof ChangeActionSchema>

export const DNSNameSchema = Type.String({ ref: 'DNSName', maxLength: 1024 })

export type DNSName = Static<typeof DNSNameSchema>

export const RRTypeSchema = Type.Union(
  [
    Type.Literal('SOA'),
    Type.Literal('A'),
    Type.Literal('TXT'),
    Type.Literal('NS'),
    Type.Literal('CNAME'),
    Type.Literal('MX'),
    Type.Literal('NAPTR'),
    Type.Literal('PTR'),
    Type.Literal('SRV'),
    Type.Literal('SPF'),
    Type.Literal('AAAA'),
    Type.Literal('CAA'),
    Type.Literal('DS'),
  ],
  { ref: 'RRType' },
)

export type RRType = Static<typeof RRTypeSchema>

export const ResourceRecordSetIdentifierSchema = Type.String({
  ref: 'ResourceRecordSetIdentifier',
  minLength: 1,
  maxLength: 128,
})

export type ResourceRecordSetIdentifier = Static<typeof ResourceRecordSetIdentifierSchema>

export const ResourceRecordSetWeightSchema = Type.Integer({
  ref: 'ResourceRecordSetWeight',
  minimum: 0,
  maximum: 255,
})

export type ResourceRecordSetWeight = Static<typeof ResourceRecordSetWeightSchema>

export const ResourceRecordSetRegionSchema = Type.Union(
  [
    Type.Literal('us-east-1'),
    Type.Literal('us-east-2'),
    Type.Literal('us-west-1'),
    Type.Literal('us-west-2'),
    Type.Literal('ca-central-1'),
    Type.Literal('eu-west-1'),
    Type.Literal('eu-west-2'),
    Type.Literal('eu-west-3'),
    Type.Literal('eu-central-1'),
    Type.Literal('eu-central-2'),
    Type.Literal('ap-southeast-1'),
    Type.Literal('ap-southeast-2'),
    Type.Literal('ap-southeast-3'),
    Type.Literal('ap-northeast-1'),
    Type.Literal('ap-northeast-2'),
    Type.Literal('ap-northeast-3'),
    Type.Literal('eu-north-1'),
    Type.Literal('sa-east-1'),
    Type.Literal('cn-north-1'),
    Type.Literal('cn-northwest-1'),
    Type.Literal('ap-east-1'),
    Type.Literal('me-south-1'),
    Type.Literal('me-central-1'),
    Type.Literal('ap-south-1'),
    Type.Literal('ap-south-2'),
    Type.Literal('af-south-1'),
    Type.Literal('eu-south-1'),
    Type.Literal('eu-south-2'),
    Type.Literal('ap-southeast-4'),
    Type.Literal('il-central-1'),
  ],
  { ref: 'ResourceRecordSetRegion' },
)

export type ResourceRecordSetRegion = Static<typeof ResourceRecordSetRegionSchema>

export const GeoLocationContinentCodeSchema = Type.String({
  ref: 'GeoLocationContinentCode',
  minLength: 2,
  maxLength: 2,
})

export type GeoLocationContinentCode = Static<typeof GeoLocationContinentCodeSchema>

export const GeoLocationCountryCodeSchema = Type.String({
  ref: 'GeoLocationCountryCode',
  minLength: 1,
  maxLength: 2,
})

export type GeoLocationCountryCode = Static<typeof GeoLocationCountryCodeSchema>

export const GeoLocationSubdivisionCodeSchema = Type.String({
  ref: 'GeoLocationSubdivisionCode',
  minLength: 1,
  maxLength: 3,
})

export type GeoLocationSubdivisionCode = Static<typeof GeoLocationSubdivisionCodeSchema>

export const GeoLocationSchema = Type.Object(
  {
    ContinentCode: Type.Optional(
      Type.Intersect([
        GeoLocationContinentCodeSchema,
        Type.Any({
          description:
            '<p>The two-letter code for the continent.</p> <p>Amazon Route 53 supports the following continent codes:</p> <ul> <li> <p> <b>AF</b>: Africa</p> </li> <li> <p> <b>AN</b>: Antarctica</p> </li> <li> <p> <b>AS</b>: Asia</p> </li> <li> <p> <b>EU</b>: Europe</p> </li> <li> <p> <b>OC</b>: Oceania</p> </li> <li> <p> <b>NA</b>: North America</p> </li> <li> <p> <b>SA</b>: South America</p> </li> </ul> <p>Constraint: Specifying <code>ContinentCode</code> with either <code>CountryCode</code> or <code>SubdivisionCode</code> returns an <code>InvalidInput</code> error.</p>',
        }),
      ]),
    ),
    CountryCode: Type.Optional(
      Type.Intersect([
        GeoLocationCountryCodeSchema,
        Type.Any({
          description:
            '<p>For geolocation resource record sets, the two-letter code for a country.</p> <p>Amazon Route 53 uses the two-letter country codes that are specified in <a href="https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2">ISO standard 3166-1 alpha-2</a>.</p>',
        }),
      ]),
    ),
    SubdivisionCode: Type.Optional(
      Type.Intersect([
        GeoLocationSubdivisionCodeSchema,
        Type.Any({
          description:
            '<p>For geolocation resource record sets, the two-letter code for a state of the United States. Route 53 doesn\'t support any other values for <code>SubdivisionCode</code>. For a list of state abbreviations, see <a href="https://pe.usps.com/text/pub28/28apb.htm">Appendix B: Two–Letter State and Possession Abbreviations</a> on the United States Postal Service website. </p> <p>If you specify <code>subdivisioncode</code>, you must also specify <code>US</code> for <code>CountryCode</code>. </p>',
        }),
      ]),
    ),
  },
  {
    ref: 'GeoLocation',
    description: 'A complex type that contains information about a geographic location.',
  },
)

export type GeoLocation = Static<typeof GeoLocationSchema>

export const ResourceRecordSetFailoverSchema = Type.Union(
  [Type.Literal('PRIMARY'), Type.Literal('SECONDARY')],
  { ref: 'ResourceRecordSetFailover' },
)

export type ResourceRecordSetFailover = Static<typeof ResourceRecordSetFailoverSchema>

export const ResourceRecordSetMultiValueAnswerSchema = Type.Boolean({
  ref: 'ResourceRecordSetMultiValueAnswer',
})

export type ResourceRecordSetMultiValueAnswer = Static<
  typeof ResourceRecordSetMultiValueAnswerSchema
>

export const TTLSchema = Type.Integer({ ref: 'TTL', minimum: 0, maximum: 2147483647 })

export type TTL = Static<typeof TTLSchema>

export const RDataSchema = Type.String({ ref: 'RData', maxLength: 4000 })

export type RData = Static<typeof RDataSchema>

export const ResourceRecordSchema = Type.Object(
  {
    Value: Type.Intersect([
      RDataSchema,
      Type.Any({
        description:
          '<p>The current or new DNS record value, not to exceed 4,000 characters. In the case of a <code>DELETE</code> action, if the current value does not match the actual value, an error is returned. For descriptions about how to format <code>Value</code> for different record types, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html">Supported DNS Resource Record Types</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>You can specify more than one value for all record types except <code>CNAME</code> and <code>SOA</code>. </p> <note> <p>If you\'re creating an alias resource record set, omit <code>Value</code>.</p> </note>',
      }),
    ]),
  },
  {
    ref: 'ResourceRecord',
    description:
      "<p>Information specific to the resource record.</p> <note> <p>If you're creating an alias resource record set, omit <code>ResourceRecord</code>.</p> </note>",
  },
)

export type ResourceRecord = Static<typeof ResourceRecordSchema>

export const ResourceRecordsSchema = Type.Array(
  Type.Intersect([ResourceRecordSchema, Type.Any()]),
  { ref: 'ResourceRecords', minItems: 1 },
)

export type ResourceRecords = Static<typeof ResourceRecordsSchema>

export const AliasHealthEnabledSchema = Type.Boolean({ ref: 'AliasHealthEnabled' })

export type AliasHealthEnabled = Static<typeof AliasHealthEnabledSchema>

export const AliasTargetSchema = Type.Object(
  {
    HostedZoneId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          '<p> <i>Alias resource records sets only</i>: The value used depends on where you want to route traffic:</p> <dl> <dt>Amazon API Gateway custom regional APIs and edge-optimized APIs</dt> <dd> <p>Specify the hosted zone ID for your API. You can get the applicable value using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/apigateway/get-domain-names.html">get-domain-names</a>:</p> <ul> <li> <p>For regional APIs, specify the value of <code>regionalHostedZoneId</code>.</p> </li> <li> <p>For edge-optimized APIs, specify the value of <code>distributionHostedZoneId</code>.</p> </li> </ul> </dd> <dt>Amazon Virtual Private Cloud interface VPC endpoint</dt> <dd> <p>Specify the hosted zone ID for your interface endpoint. You can get the value of <code>HostedZoneId</code> using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpc-endpoints.html">describe-vpc-endpoints</a>.</p> </dd> <dt>CloudFront distribution</dt> <dd> <p>Specify <code>Z2FDTNDATAQYW2</code>.</p> <note> <p>Alias resource record sets for CloudFront can\'t be created in a private zone.</p> </note> </dd> <dt>Elastic Beanstalk environment</dt> <dd> <p>Specify the hosted zone ID for the region that you created the environment in. The environment must have a regionalized subdomain. For a list of regions and the corresponding hosted zone IDs, see <a href="https://docs.aws.amazon.com/general/latest/gr/elasticbeanstalk.html">Elastic Beanstalk endpoints and quotas</a> in the the <i>Amazon Web Services General Reference</i>.</p> </dd> <dt>ELB load balancer</dt> <dd> <p>Specify the value of the hosted zone ID for the load balancer. Use the following methods to get the hosted zone ID:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/general/latest/gr/elb.html">Elastic Load Balancing endpoints and quotas</a> topic in the <i>Amazon Web Services General Reference</i>: Use the value that corresponds with the region that you created your load balancer in. Note that there are separate columns for Application and Classic Load Balancers and for Network Load Balancers.</p> </li> <li> <p> <b>Amazon Web Services Management Console</b>: Go to the Amazon EC2 page, choose <b>Load Balancers</b> in the navigation pane, select the load balancer, and get the value of the <b>Hosted zone</b> field on the <b>Description</b> tab.</p> </li> <li> <p> <b>Elastic Load Balancing API</b>: Use <code>DescribeLoadBalancers</code> to get the applicable value. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: Use <a href="https://docs.aws.amazon.com/elasticloadbalancing/2012-06-01/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> to get the value of <code>CanonicalHostedZoneNameId</code>.</p> </li> <li> <p>Application and Network Load Balancers: Use <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> to get the value of <code>CanonicalHostedZoneId</code>.</p> </li> </ul> </li> <li> <p> <b>CLI</b>: Use <code>describe-load-balancers</code> to get the applicable value. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: Use <a href="http://docs.aws.amazon.com/cli/latest/reference/elb/describe-load-balancers.html">describe-load-balancers</a> to get the value of <code>CanonicalHostedZoneNameId</code>.</p> </li> <li> <p>Application and Network Load Balancers: Use <a href="http://docs.aws.amazon.com/cli/latest/reference/elbv2/describe-load-balancers.html">describe-load-balancers</a> to get the value of <code>CanonicalHostedZoneId</code>.</p> </li> </ul> </li> </ul> </dd> <dt>Global Accelerator accelerator</dt> <dd> <p>Specify <code>Z2BJ6XQ5FK7U4H</code>.</p> </dd> <dt>An Amazon S3 bucket configured as a static website</dt> <dd> <p>Specify the hosted zone ID for the region that you created the bucket in. For more information about valid values, see the table <a href="https://docs.aws.amazon.com/general/latest/gr/s3.html#s3_website_region_endpoints">Amazon S3 Website Endpoints</a> in the <i>Amazon Web Services General Reference</i>.</p> </dd> <dt>Another Route 53 resource record set in your hosted zone</dt> <dd> <p>Specify the hosted zone ID of your hosted zone. (An alias resource record set can\'t reference a resource record set in a different hosted zone.)</p> </dd> </dl>',
      }),
    ]),
    DNSName: Type.Intersect([
      DNSNameSchema,
      Type.Any({
        description:
          '<p> <i>Alias resource record sets only:</i> The value that you specify depends on where you want to route queries:</p> <dl> <dt>Amazon API Gateway custom regional APIs and edge-optimized APIs</dt> <dd> <p>Specify the applicable domain name for your API. You can get the applicable value using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/apigateway/get-domain-names.html">get-domain-names</a>:</p> <ul> <li> <p>For regional APIs, specify the value of <code>regionalDomainName</code>.</p> </li> <li> <p>For edge-optimized APIs, specify the value of <code>distributionDomainName</code>. This is the name of the associated CloudFront distribution, such as <code>da1b2c3d4e5.cloudfront.net</code>.</p> </li> </ul> <note> <p>The name of the record that you\'re creating must match a custom domain name for your API, such as <code>api.example.com</code>.</p> </note> </dd> <dt>Amazon Virtual Private Cloud interface VPC endpoint</dt> <dd> <p>Enter the API endpoint for the interface endpoint, such as <code>vpce-123456789abcdef01-example-us-east-1a.elasticloadbalancing.us-east-1.vpce.amazonaws.com</code>. For edge-optimized APIs, this is the domain name for the corresponding CloudFront distribution. You can get the value of <code>DnsName</code> using the CLI command <a href="https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpc-endpoints.html">describe-vpc-endpoints</a>.</p> </dd> <dt>CloudFront distribution</dt> <dd> <p>Specify the domain name that CloudFront assigned when you created your distribution.</p> <p>Your CloudFront distribution must include an alternate domain name that matches the name of the resource record set. For example, if the name of the resource record set is <i>acme.example.com</i>, your CloudFront distribution must include <i>acme.example.com</i> as one of the alternate domain names. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/CNAMEs.html">Using Alternate Domain Names (CNAMEs)</a> in the <i>Amazon CloudFront Developer Guide</i>.</p> <p>You can\'t create a resource record set in a private hosted zone to route traffic to a CloudFront distribution.</p> <note> <p>For failover alias records, you can\'t specify a CloudFront distribution for both the primary and secondary records. A distribution must include an alternate domain name that matches the name of the record. However, the primary and secondary records have the same name, and you can\'t include the same alternate domain name in more than one distribution. </p> </note> </dd> <dt>Elastic Beanstalk environment</dt> <dd> <p>If the domain name for your Elastic Beanstalk environment includes the region that you deployed the environment in, you can create an alias record that routes traffic to the environment. For example, the domain name <code>my-environment.<i>us-west-2</i>.elasticbeanstalk.com</code> is a regionalized domain name. </p> <important> <p>For environments that were created before early 2016, the domain name doesn\'t include the region. To route traffic to these environments, you must create a CNAME record instead of an alias record. Note that you can\'t create a CNAME record for the root domain name. For example, if your domain name is example.com, you can create a record that routes traffic for acme.example.com to your Elastic Beanstalk environment, but you can\'t create a record that routes traffic for example.com to your Elastic Beanstalk environment.</p> </important> <p>For Elastic Beanstalk environments that have regionalized subdomains, specify the <code>CNAME</code> attribute for the environment. You can use the following methods to get the value of the CNAME attribute:</p> <ul> <li> <p> <i>Amazon Web Services Management Console</i>: For information about how to get the value by using the console, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/customdomains.html">Using Custom Domains with Elastic Beanstalk</a> in the <i>Elastic Beanstalk Developer Guide</i>.</p> </li> <li> <p> <i>Elastic Beanstalk API</i>: Use the <code>DescribeEnvironments</code> action to get the value of the <code>CNAME</code> attribute. For more information, see <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/api/API_DescribeEnvironments.html">DescribeEnvironments</a> in the <i>Elastic Beanstalk API Reference</i>.</p> </li> <li> <p> <i>CLI</i>: Use the <code>describe-environments</code> command to get the value of the <code>CNAME</code> attribute. For more information, see <a href="https://docs.aws.amazon.com/cli/latest/reference/elasticbeanstalk/describe-environments.html">describe-environments</a> in the <i>CLI Command Reference</i>.</p> </li> </ul> </dd> <dt>ELB load balancer</dt> <dd> <p>Specify the DNS name that is associated with the load balancer. Get the DNS name by using the Amazon Web Services Management Console, the ELB API, or the CLI. </p> <ul> <li> <p> <b>Amazon Web Services Management Console</b>: Go to the EC2 page, choose <b>Load Balancers</b> in the navigation pane, choose the load balancer, choose the <b>Description</b> tab, and get the value of the <b>DNS name</b> field. </p> <p>If you\'re routing traffic to a Classic Load Balancer, get the value that begins with <b>dualstack</b>. If you\'re routing traffic to another type of load balancer, get the value that applies to the record type, A or AAAA.</p> </li> <li> <p> <b>Elastic Load Balancing API</b>: Use <code>DescribeLoadBalancers</code> to get the value of <code>DNSName</code>. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: <a href="https://docs.aws.amazon.com/elasticloadbalancing/2012-06-01/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> </p> </li> <li> <p>Application and Network Load Balancers: <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/APIReference/API_DescribeLoadBalancers.html">DescribeLoadBalancers</a> </p> </li> </ul> </li> <li> <p> <b>CLI</b>: Use <code>describe-load-balancers</code> to get the value of <code>DNSName</code>. For more information, see the applicable guide:</p> <ul> <li> <p>Classic Load Balancers: <a href="http://docs.aws.amazon.com/cli/latest/reference/elb/describe-load-balancers.html">describe-load-balancers</a> </p> </li> <li> <p>Application and Network Load Balancers: <a href="http://docs.aws.amazon.com/cli/latest/reference/elbv2/describe-load-balancers.html">describe-load-balancers</a> </p> </li> </ul> </li> </ul> </dd> <dt>Global Accelerator accelerator</dt> <dd> <p>Specify the DNS name for your accelerator:</p> <ul> <li> <p> <b>Global Accelerator API:</b> To get the DNS name, use <a href="https://docs.aws.amazon.com/global-accelerator/latest/api/API_DescribeAccelerator.html">DescribeAccelerator</a>.</p> </li> <li> <p> <b>CLI:</b> To get the DNS name, use <a href="https://docs.aws.amazon.com/cli/latest/reference/globalaccelerator/describe-accelerator.html">describe-accelerator</a>.</p> </li> </ul> </dd> <dt>Amazon S3 bucket that is configured as a static website</dt> <dd> <p>Specify the domain name of the Amazon S3 website endpoint that you created the bucket in, for example, <code>s3-website.us-east-2.amazonaws.com</code>. For more information about valid values, see the table <a href="https://docs.aws.amazon.com/general/latest/gr/s3.html#s3_website_region_endpoints">Amazon S3 Website Endpoints</a> in the <i>Amazon Web Services General Reference</i>. For more information about using S3 buckets for websites, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/getting-started.html">Getting Started with Amazon Route 53</a> in the <i>Amazon Route 53 Developer Guide.</i> </p> </dd> <dt>Another Route 53 resource record set</dt> <dd> <p>Specify the value of the <code>Name</code> element for a resource record set in the current hosted zone.</p> <note> <p>If you\'re creating an alias record that has the same name as the hosted zone (known as the zone apex), you can\'t specify the domain name for a record for which the value of <code>Type</code> is <code>CNAME</code>. This is because the alias record must have the same type as the record that you\'re routing traffic to, and creating a CNAME record for the zone apex isn\'t supported even for an alias record.</p> </note> </dd> </dl>',
      }),
    ]),
    EvaluateTargetHealth: Type.Intersect([
      AliasHealthEnabledSchema,
      Type.Any({
        description:
          '<p> <i>Applies only to alias, failover alias, geolocation alias, latency alias, and weighted alias resource record sets:</i> When <code>EvaluateTargetHealth</code> is <code>true</code>, an alias resource record set inherits the health of the referenced Amazon Web Services resource, such as an ELB load balancer or another resource record set in the hosted zone.</p> <p>Note the following:</p> <dl> <dt>CloudFront distributions</dt> <dd> <p>You can\'t set <code>EvaluateTargetHealth</code> to <code>true</code> when the alias target is a CloudFront distribution.</p> </dd> <dt>Elastic Beanstalk environments that have regionalized subdomains</dt> <dd> <p>If you specify an Elastic Beanstalk environment in <code>DNSName</code> and the environment contains an ELB load balancer, Elastic Load Balancing routes queries only to the healthy Amazon EC2 instances that are registered with the load balancer. (An environment automatically contains an ELB load balancer if it includes more than one Amazon EC2 instance.) If you set <code>EvaluateTargetHealth</code> to <code>true</code> and either no Amazon EC2 instances are healthy or the load balancer itself is unhealthy, Route 53 routes queries to other available resources that are healthy, if any. </p> <p>If the environment contains a single Amazon EC2 instance, there are no special requirements.</p> </dd> <dt>ELB load balancers</dt> <dd> <p>Health checking behavior depends on the type of load balancer:</p> <ul> <li> <p> <b>Classic Load Balancers</b>: If you specify an ELB Classic Load Balancer in <code>DNSName</code>, Elastic Load Balancing routes queries only to the healthy Amazon EC2 instances that are registered with the load balancer. If you set <code>EvaluateTargetHealth</code> to <code>true</code> and either no EC2 instances are healthy or the load balancer itself is unhealthy, Route 53 routes queries to other resources.</p> </li> <li> <p> <b>Application and Network Load Balancers</b>: If you specify an ELB Application or Network Load Balancer and you set <code>EvaluateTargetHealth</code> to <code>true</code>, Route 53 routes queries to the load balancer based on the health of the target groups that are associated with the load balancer:</p> <ul> <li> <p>For an Application or Network Load Balancer to be considered healthy, every target group that contains targets must contain at least one healthy target. If any target group contains only unhealthy targets, the load balancer is considered unhealthy, and Route 53 routes queries to other resources.</p> </li> <li> <p>A target group that has no registered targets is considered unhealthy.</p> </li> </ul> </li> </ul> <note> <p>When you create a load balancer, you configure settings for Elastic Load Balancing health checks; they\'re not Route 53 health checks, but they perform a similar function. Do not create Route 53 health checks for the EC2 instances that you register with an ELB load balancer. </p> </note> </dd> <dt>S3 buckets</dt> <dd> <p>There are no special requirements for setting <code>EvaluateTargetHealth</code> to <code>true</code> when the alias target is an S3 bucket.</p> </dd> <dt>Other records in the same hosted zone</dt> <dd> <p>If the Amazon Web Services resource that you specify in <code>DNSName</code> is a record or a group of records (for example, a group of weighted records) but is not another alias record, we recommend that you associate a health check with all of the records in the alias target. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-complex-configs.html#dns-failover-complex-configs-hc-omitting">What Happens When You Omit Health Checks?</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </dd> </dl> <p>For more information and examples, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html">Amazon Route 53 Health Checks and DNS Failover</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
      }),
    ]),
  },
  {
    ref: 'AliasTarget',
    description:
      '<p> <i>Alias resource record sets only:</i> Information about the Amazon Web Services resource, such as a CloudFront distribution or an Amazon S3 bucket, that you want to route traffic to.</p> <p>When creating resource record sets for a private hosted zone, note the following:</p> <ul> <li> <p>For information about creating failover resource record sets in a private hosted zone, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a>.</p> </li> </ul>',
  },
)

export type AliasTarget = Static<typeof AliasTargetSchema>

export const HealthCheckIdSchema = Type.String({ ref: 'HealthCheckId', maxLength: 64 })

export type HealthCheckId = Static<typeof HealthCheckIdSchema>

export const TrafficPolicyInstanceIdSchema = Type.String({
  ref: 'TrafficPolicyInstanceId',
  minLength: 1,
  maxLength: 36,
})

export type TrafficPolicyInstanceId = Static<typeof TrafficPolicyInstanceIdSchema>

export const UUIDSchema = Type.String({
  ref: 'UUID',
  pattern: '[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}',
})

export type UUID = Static<typeof UUIDSchema>

export const CidrLocationNameDefaultAllowedSchema = Type.String({
  ref: 'CidrLocationNameDefaultAllowed',
  pattern: '[0-9A-Za-z_\\-\\*]+',
  minLength: 1,
  maxLength: 16,
})

export type CidrLocationNameDefaultAllowed = Static<typeof CidrLocationNameDefaultAllowedSchema>

export const CidrRoutingConfigSchema = Type.Object(
  {
    CollectionId: Type.Intersect([
      UUIDSchema,
      Type.Any({ description: 'The CIDR collection ID.' }),
    ]),
    LocationName: Type.Intersect([
      CidrLocationNameDefaultAllowedSchema,
      Type.Any({ description: 'The CIDR collection location name.' }),
    ]),
  },
  {
    ref: 'CidrRoutingConfig',
    description:
      '<p>The object that is specified in resource record set object when you are linking a resource record set to a CIDR location.</p> <p>A <code>LocationName</code> with an asterisk “*” can be used to create a default CIDR record. <code>CollectionId</code> is still required for default record.</p>',
  },
)

export type CidrRoutingConfig = Static<typeof CidrRoutingConfigSchema>

export const ResourceRecordSetSchema = Type.Object(
  {
    Name: Type.Intersect([
      DNSNameSchema,
      Type.Any({
        description:
          "<p>For <code>ChangeResourceRecordSets</code> requests, the name of the record that you want to create, update, or delete. For <code>ListResourceRecordSets</code> responses, the name of a record in the specified hosted zone.</p> <p> <b>ChangeResourceRecordSets Only</b> </p> <p>Enter a fully qualified domain name, for example, <code>www.example.com</code>. You can optionally include a trailing dot. If you omit the trailing dot, Amazon Route 53 assumes that the domain name that you specify is fully qualified. This means that Route 53 treats <code>www.example.com</code> (without a trailing dot) and <code>www.example.com.</code> (with a trailing dot) as identical.</p> <p>For information about how to specify characters other than <code>a-z</code>, <code>0-9</code>, and <code>-</code> (hyphen) and how to specify internationalized domain names, see <a href=\"https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DomainNameFormat.html\">DNS Domain Name Format</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>You can use the asterisk (*) wildcard to replace the leftmost label in a domain name, for example, <code>*.example.com</code>. Note the following:</p> <ul> <li> <p>The * must replace the entire label. For example, you can't specify <code>*prod.example.com</code> or <code>prod*.example.com</code>.</p> </li> <li> <p>The * can't replace any of the middle labels, for example, marketing.*.example.com.</p> </li> <li> <p>If you include * in any position other than the leftmost label in a domain name, DNS treats it as an * character (ASCII 42), not as a wildcard.</p> <important> <p>You can't use the * wildcard for resource records sets that have a type of NS.</p> </important> </li> </ul> <p>You can use the * wildcard as the leftmost label in a domain name, for example, <code>*.example.com</code>. You can't use an * for one of the middle labels, for example, <code>marketing.*.example.com</code>. In addition, the * must replace the entire label; for example, you can't specify <code>prod*.example.com</code>.</p>",
      }),
    ]),
    Type: Type.Intersect([
      RRTypeSchema,
      Type.Any({
        description:
          '<p>The DNS record type. For information about different record types and how data is encoded for them, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/ResourceRecordTypes.html">Supported DNS Resource Record Types</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>Valid values for basic resource record sets: <code>A</code> | <code>AAAA</code> | <code>CAA</code> | <code>CNAME</code> | <code>DS</code> |<code>MX</code> | <code>NAPTR</code> | <code>NS</code> | <code>PTR</code> | <code>SOA</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code> </p> <p>Values for weighted, latency, geolocation, and failover resource record sets: <code>A</code> | <code>AAAA</code> | <code>CAA</code> | <code>CNAME</code> | <code>MX</code> | <code>NAPTR</code> | <code>PTR</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code>. When creating a group of weighted, latency, geolocation, or failover resource record sets, specify the same value for all of the resource record sets in the group.</p> <p>Valid values for multivalue answer resource record sets: <code>A</code> | <code>AAAA</code> | <code>MX</code> | <code>NAPTR</code> | <code>PTR</code> | <code>SPF</code> | <code>SRV</code> | <code>TXT</code> </p> <note> <p>SPF records were formerly used to verify the identity of the sender of email messages. However, we no longer recommend that you create resource record sets for which the value of <code>Type</code> is <code>SPF</code>. RFC 7208, <i>Sender Policy Framework (SPF) for Authorizing Use of Domains in Email, Version 1</i>, has been updated to say, "...[I]ts existence and mechanism defined in [RFC4408] have led to some interoperability issues. Accordingly, its use is no longer appropriate for SPF version 1; implementations are not to use it." In RFC 7208, see section 14.1, <a href="http://tools.ietf.org/html/rfc7208#section-14.1">The SPF DNS Record Type</a>.</p> </note> <p>Values for alias resource record sets:</p> <ul> <li> <p> <b>Amazon API Gateway custom regional APIs and edge-optimized APIs:</b> <code>A</code> </p> </li> <li> <p> <b>CloudFront distributions:</b> <code>A</code> </p> <p>If IPv6 is enabled for the distribution, create two resource record sets to route traffic to your distribution, one with a value of <code>A</code> and one with a value of <code>AAAA</code>. </p> </li> <li> <p> <b>Amazon API Gateway environment that has a regionalized subdomain</b>: <code>A</code> </p> </li> <li> <p> <b>ELB load balancers:</b> <code>A</code> | <code>AAAA</code> </p> </li> <li> <p> <b>Amazon S3 buckets:</b> <code>A</code> </p> </li> <li> <p> <b>Amazon Virtual Private Cloud interface VPC endpoints</b> <code>A</code> </p> </li> <li> <p> <b>Another resource record set in this hosted zone:</b> Specify the type of the resource record set that you\'re creating the alias for. All values are supported except <code>NS</code> and <code>SOA</code>.</p> <note> <p>If you\'re creating an alias record that has the same name as the hosted zone (known as the zone apex), you can\'t route traffic to a record for which the value of <code>Type</code> is <code>CNAME</code>. This is because the alias record must have the same type as the record you\'re routing traffic to, and creating a CNAME record for the zone apex isn\'t supported even for an alias record.</p> </note> </li> </ul>',
      }),
    ]),
    SetIdentifier: Type.Optional(
      Type.Intersect([
        ResourceRecordSetIdentifierSchema,
        Type.Any({
          description:
            '<p> <i>Resource record sets that have a routing policy other than simple:</i> An identifier that differentiates among multiple resource record sets that have the same combination of name and type, such as multiple weighted resource record sets named acme.example.com that have a type of A. In a group of resource record sets that have the same name and type, the value of <code>SetIdentifier</code> must be unique for each resource record set. </p> <p>For information about routing policies, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html">Choosing a Routing Policy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Weight: Type.Optional(
      Type.Intersect([
        ResourceRecordSetWeightSchema,
        Type.Any({
          description:
            '<p> <i>Weighted resource record sets only:</i> Among resource record sets that have the same combination of DNS name and type, a value that determines the proportion of DNS queries that Amazon Route 53 responds to using the current resource record set. Route 53 calculates the sum of the weights for the resource record sets that have the same combination of DNS name and type. Route 53 then responds to queries based on the ratio of a resource\'s weight to the total. Note the following:</p> <ul> <li> <p>You must specify a value for the <code>Weight</code> element for every weighted resource record set.</p> </li> <li> <p>You can only specify one <code>ResourceRecord</code> per weighted resource record set.</p> </li> <li> <p>You can\'t create latency, failover, or geolocation resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as weighted resource record sets.</p> </li> <li> <p>You can create a maximum of 100 weighted resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements.</p> </li> <li> <p>For weighted (but not weighted alias) resource record sets, if you set <code>Weight</code> to <code>0</code> for a resource record set, Route 53 never responds to queries with the applicable value for that resource record set. However, if you set <code>Weight</code> to <code>0</code> for all resource record sets that have the same combination of DNS name and type, traffic is routed to all resources with equal probability.</p> <p>The effect of setting <code>Weight</code> to <code>0</code> is different when you associate health checks with weighted resource record sets. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-configuring-options.html">Options for Configuring Route 53 Active-Active and Active-Passive Failover</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
    Region: Type.Optional(
      Type.Intersect([
        ResourceRecordSetRegionSchema,
        Type.Any({
          description:
            "<p> <i>Latency-based resource record sets only:</i> The Amazon EC2 Region where you created the resource that this resource record set refers to. The resource typically is an Amazon Web Services resource, such as an EC2 instance or an ELB load balancer, and is referred to by an IP address or a DNS domain name, depending on the record type.</p> <p>When Amazon Route 53 receives a DNS query for a domain name and type for which you have created latency resource record sets, Route 53 selects the latency resource record set that has the lowest latency between the end user and the associated Amazon EC2 Region. Route 53 then returns the value that is associated with the selected resource record set.</p> <p>Note the following:</p> <ul> <li> <p>You can only specify one <code>ResourceRecord</code> per latency resource record set.</p> </li> <li> <p>You can only create one latency resource record set for each Amazon EC2 Region.</p> </li> <li> <p>You aren't required to create latency resource record sets for all Amazon EC2 Regions. Route 53 will choose the region with the best latency from among the regions that you create latency resource record sets for.</p> </li> <li> <p>You can't create non-latency resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as latency resource record sets.</p> </li> </ul>",
        }),
      ]),
    ),
    GeoLocation: Type.Optional(
      Type.Intersect([
        GeoLocationSchema,
        Type.Any({
          description:
            "<p> <i>Geolocation resource record sets only:</i> A complex type that lets you control how Amazon Route 53 responds to DNS queries based on the geographic origin of the query. For example, if you want all queries from Africa to be routed to a web server with an IP address of <code>192.0.2.111</code>, create a resource record set with a <code>Type</code> of <code>A</code> and a <code>ContinentCode</code> of <code>AF</code>.</p> <note> <p>Although creating geolocation and geolocation alias resource record sets in a private hosted zone is allowed, it's not supported.</p> </note> <p>If you create separate resource record sets for overlapping geographic regions (for example, one resource record set for a continent and one for a country on the same continent), priority goes to the smallest geographic region. This allows you to route most queries for a continent to one resource and to route queries for a country on that continent to a different resource.</p> <p>You can't create two geolocation resource record sets that specify the same geographic location.</p> <p>The value <code>*</code> in the <code>CountryCode</code> element matches all geographic locations that aren't specified in other geolocation resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements.</p> <important> <p>Geolocation works by mapping IP addresses to locations. However, some IP addresses aren't mapped to geographic locations, so even if you create geolocation resource record sets that cover all seven continents, Route 53 will receive some DNS queries from locations that it can't identify. We recommend that you create a resource record set for which the value of <code>CountryCode</code> is <code>*</code>. Two groups of queries are routed to the resource that you specify in this record: queries that come from locations for which you haven't created geolocation resource record sets and queries from IP addresses that aren't mapped to a location. If you don't create a <code>*</code> resource record set, Route 53 returns a \"no answer\" response for queries from those locations.</p> </important> <p>You can't create non-geolocation resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as geolocation resource record sets.</p>",
        }),
      ]),
    ),
    Failover: Type.Optional(
      Type.Intersect([
        ResourceRecordSetFailoverSchema,
        Type.Any({
          description:
            '<p> <i>Failover resource record sets only:</i> To configure failover, you add the <code>Failover</code> element to two resource record sets. For one resource record set, you specify <code>PRIMARY</code> as the value for <code>Failover</code>; for the other resource record set, you specify <code>SECONDARY</code>. In addition, you include the <code>HealthCheckId</code> element and specify the health check that you want Amazon Route 53 to perform for each resource record set.</p> <p>Except where noted, the following failover behaviors assume that you have included the <code>HealthCheckId</code> element in both resource record sets:</p> <ul> <li> <p>When the primary resource record set is healthy, Route 53 responds to DNS queries with the applicable value from the primary resource record set regardless of the health of the secondary resource record set.</p> </li> <li> <p>When the primary resource record set is unhealthy and the secondary resource record set is healthy, Route 53 responds to DNS queries with the applicable value from the secondary resource record set.</p> </li> <li> <p>When the secondary resource record set is unhealthy, Route 53 responds to DNS queries with the applicable value from the primary resource record set regardless of the health of the primary resource record set.</p> </li> <li> <p>If you omit the <code>HealthCheckId</code> element for the secondary resource record set, and if the primary resource record set is unhealthy, Route 53 always responds to DNS queries with the applicable value from the secondary resource record set. This is true regardless of the health of the associated endpoint.</p> </li> </ul> <p>You can\'t create non-failover resource record sets that have the same values for the <code>Name</code> and <code>Type</code> elements as failover resource record sets.</p> <p>For failover alias resource record sets, you must also include the <code>EvaluateTargetHealth</code> element and set the value to true.</p> <p>For more information about configuring failover for Route 53, see the following topics in the <i>Amazon Route 53 Developer Guide</i>: </p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html">Route 53 Health Checks and DNS Failover</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a> </p> </li> </ul>',
        }),
      ]),
    ),
    MultiValueAnswer: Type.Optional(
      Type.Intersect([
        ResourceRecordSetMultiValueAnswerSchema,
        Type.Any({
          description:
            "<p> <i>Multivalue answer resource record sets only</i>: To route traffic approximately randomly to multiple resources, such as web servers, create one multivalue answer record for each resource and specify <code>true</code> for <code>MultiValueAnswer</code>. Note the following:</p> <ul> <li> <p>If you associate a health check with a multivalue answer resource record set, Amazon Route 53 responds to DNS queries with the corresponding IP address only when the health check is healthy.</p> </li> <li> <p>If you don't associate a health check with a multivalue answer record, Route 53 always considers the record to be healthy.</p> </li> <li> <p>Route 53 responds to DNS queries with up to eight healthy records; if you have eight or fewer healthy records, Route 53 responds to all DNS queries with all the healthy records.</p> </li> <li> <p>If you have more than eight healthy records, Route 53 responds to different DNS resolvers with different combinations of healthy records.</p> </li> <li> <p>When all records are unhealthy, Route 53 responds to DNS queries with up to eight unhealthy records.</p> </li> <li> <p>If a resource becomes unavailable after a resolver caches a response, client software typically tries another of the IP addresses in the response.</p> </li> </ul> <p>You can't create multivalue answer alias records.</p>",
        }),
      ]),
    ),
    TTL: Type.Optional(
      Type.Intersect([
        TTLSchema,
        Type.Any({
          description:
            "<p>The resource record cache time to live (TTL), in seconds. Note the following:</p> <ul> <li> <p>If you're creating or updating an alias resource record set, omit <code>TTL</code>. Amazon Route 53 uses the value of <code>TTL</code> for the alias target. </p> </li> <li> <p>If you're associating this resource record set with a health check (if you're adding a <code>HealthCheckId</code> element), we recommend that you specify a <code>TTL</code> of 60 seconds or less so clients respond quickly to changes in health status.</p> </li> <li> <p>All of the resource record sets in a group of weighted resource record sets must have the same value for <code>TTL</code>.</p> </li> <li> <p>If a group of weighted resource record sets includes one or more weighted alias resource record sets for which the alias target is an ELB load balancer, we recommend that you specify a <code>TTL</code> of 60 seconds for all of the non-alias weighted resource record sets that have the same name and type. Values other than 60 seconds (the TTL for load balancers) will change the effect of the values that you specify for <code>Weight</code>.</p> </li> </ul>",
        }),
      ]),
    ),
    ResourceRecords: Type.Optional(
      Type.Intersect([
        ResourceRecordsSchema,
        Type.Any({
          description:
            "<p>Information about the resource records to act upon.</p> <note> <p>If you're creating an alias resource record set, omit <code>ResourceRecords</code>.</p> </note>",
        }),
      ]),
    ),
    AliasTarget: Type.Optional(
      Type.Intersect([
        AliasTargetSchema,
        Type.Any({
          description:
            '<p> <i>Alias resource record sets only:</i> Information about the Amazon Web Services resource, such as a CloudFront distribution or an Amazon S3 bucket, that you want to route traffic to. </p> <p>If you\'re creating resource records sets for a private hosted zone, note the following:</p> <ul> <li> <p>You can\'t create an alias resource record set in a private hosted zone to route traffic to a CloudFront distribution.</p> </li> <li> <p>For information about creating failover resource record sets in a private hosted zone, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> </li> </ul>',
        }),
      ]),
    ),
    HealthCheckId: Type.Optional(
      Type.Intersect([
        HealthCheckIdSchema,
        Type.Any({
          description:
            '<p>If you want Amazon Route 53 to return this resource record set in response to a DNS query only when the status of a health check is healthy, include the <code>HealthCheckId</code> element and specify the ID of the applicable health check.</p> <p>Route 53 determines whether a resource record set is healthy based on one of the following:</p> <ul> <li> <p>By periodically sending a request to the endpoint that is specified in the health check</p> </li> <li> <p>By aggregating the status of a specified group of health checks (calculated health checks)</p> </li> <li> <p>By determining the current state of a CloudWatch alarm (CloudWatch metric health checks)</p> </li> </ul> <important> <p>Route 53 doesn\'t check the health of the endpoint that is specified in the resource record set, for example, the endpoint specified by the IP address in the <code>Value</code> element. When you add a <code>HealthCheckId</code> element to a resource record set, Route 53 checks the health of the endpoint that you specified in the health check. </p> </important> <p>For more information, see the following topics in the <i>Amazon Route 53 Developer Guide</i>:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Amazon Route 53 Determines Whether an Endpoint Is Healthy</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover.html">Route 53 Health Checks and DNS Failover</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-private-hosted-zones.html">Configuring Failover in a Private Hosted Zone</a> </p> </li> </ul> <p> <b>When to Specify HealthCheckId</b> </p> <p>Specifying a value for <code>HealthCheckId</code> is useful only when Route 53 is choosing between two or more resource record sets to respond to a DNS query, and you want Route 53 to base the choice in part on the status of a health check. Configuring health checks makes sense only in the following configurations:</p> <ul> <li> <p> <b>Non-alias resource record sets</b>: You\'re checking the health of a group of non-alias resource record sets that have the same routing policy, name, and type (such as multiple weighted records named www.example.com with a type of A) and you specify health check IDs for all the resource record sets. </p> <p>If the health check status for a resource record set is healthy, Route 53 includes the record among the records that it responds to DNS queries with.</p> <p>If the health check status for a resource record set is unhealthy, Route 53 stops responding to DNS queries using the value for that resource record set.</p> <p>If the health check status for all resource record sets in the group is unhealthy, Route 53 considers all resource record sets in the group healthy and responds to DNS queries accordingly. </p> </li> <li> <p> <b>Alias resource record sets</b>: You specify the following settings:</p> <ul> <li> <p>You set <code>EvaluateTargetHealth</code> to true for an alias resource record set in a group of resource record sets that have the same routing policy, name, and type (such as multiple weighted records named www.example.com with a type of A). </p> </li> <li> <p>You configure the alias resource record set to route traffic to a non-alias resource record set in the same hosted zone.</p> </li> <li> <p>You specify a health check ID for the non-alias resource record set. </p> </li> </ul> <p>If the health check status is healthy, Route 53 considers the alias resource record set to be healthy and includes the alias record among the records that it responds to DNS queries with.</p> <p>If the health check status is unhealthy, Route 53 stops responding to DNS queries using the alias resource record set.</p> <note> <p>The alias resource record set can also route traffic to a <i>group</i> of non-alias resource record sets that have the same routing policy, name, and type. In that configuration, associate health checks with all of the resource record sets in the group of non-alias resource record sets.</p> </note> </li> </ul> <p> <b>Geolocation Routing</b> </p> <p>For geolocation resource record sets, if an endpoint is unhealthy, Route 53 looks for a resource record set for the larger, associated geographic region. For example, suppose you have resource record sets for a state in the United States, for the entire United States, for North America, and a resource record set that has <code>*</code> for <code>CountryCode</code> is <code>*</code>, which applies to all locations. If the endpoint for the state resource record set is unhealthy, Route 53 checks for healthy resource record sets in the following order until it finds a resource record set for which the endpoint is healthy:</p> <ul> <li> <p>The United States</p> </li> <li> <p>North America</p> </li> <li> <p>The default resource record set</p> </li> </ul> <p> <b>Specifying the Health Check Endpoint by Domain Name</b> </p> <p>If your health checks specify the endpoint only by domain name, we recommend that you create a separate health check for each endpoint. For example, create a health check for each <code>HTTP</code> server that is serving content for <code>www.example.com</code>. For the value of <code>FullyQualifiedDomainName</code>, specify the domain name of the server (such as <code>us-east-2-www.example.com</code>), not the name of the resource record sets (<code>www.example.com</code>).</p> <important> <p>Health check results will be unpredictable if you do the following:</p> <ul> <li> <p>Create a health check that has the same value for <code>FullyQualifiedDomainName</code> as the name of a resource record set.</p> </li> <li> <p>Associate that health check with the resource record set.</p> </li> </ul> </important>',
        }),
      ]),
    ),
    TrafficPolicyInstanceId: Type.Optional(
      Type.Intersect([
        TrafficPolicyInstanceIdSchema,
        Type.Any({
          description:
            "<p>When you create a traffic policy instance, Amazon Route 53 automatically creates a resource record set. <code>TrafficPolicyInstanceId</code> is the ID of the traffic policy instance that Route 53 created this resource record set for.</p> <important> <p>To delete the resource record set that is associated with a traffic policy instance, use <code>DeleteTrafficPolicyInstance</code>. Route 53 will delete the resource record set automatically. If you delete the resource record set by using <code>ChangeResourceRecordSets</code>, Route 53 doesn't automatically delete the traffic policy instance, and you'll continue to be charged for it even though it's no longer in use. </p> </important>",
        }),
      ]),
    ),
    CidrRoutingConfig: Type.Optional(CidrRoutingConfigSchema),
  },
  {
    ref: 'ResourceRecordSet',
    description: 'Information about the resource record set to create or delete.',
  },
)

export type ResourceRecordSet = Static<typeof ResourceRecordSetSchema>

export const ChangeSchema = Type.Object(
  {
    Action: Type.Intersect([
      ChangeActionSchema,
      Type.Any({
        description:
          "<p>The action to perform:</p> <ul> <li> <p> <code>CREATE</code>: Creates a resource record set that has the specified values.</p> </li> <li> <p> <code>DELETE</code>: Deletes a existing resource record set.</p> <important> <p>To delete the resource record set that is associated with a traffic policy instance, use <a href=\"https://docs.aws.amazon.com/Route53/latest/APIReference/API_DeleteTrafficPolicyInstance.html\">DeleteTrafficPolicyInstance</a>. Amazon Route 53 will delete the resource record set automatically. If you delete the resource record set by using <code>ChangeResourceRecordSets</code>, Route 53 doesn't automatically delete the traffic policy instance, and you'll continue to be charged for it even though it's no longer in use. </p> </important> </li> <li> <p> <code>UPSERT</code>: If a resource record set doesn't already exist, Route 53 creates it. If a resource record set does exist, Route 53 updates it with the values in the request.</p> </li> </ul>",
      }),
    ]),
    ResourceRecordSet: Type.Intersect([
      ResourceRecordSetSchema,
      Type.Any({
        description: 'Information about the resource record set to create, delete, or update.',
      }),
    ]),
  },
  {
    ref: 'Change',
    description: 'The information for each resource record set that you want to change.',
  },
)

export type Change = Static<typeof ChangeSchema>

export const ChangesSchema = Type.Array(Type.Intersect([ChangeSchema, Type.Any()]), {
  ref: 'Changes',
  minItems: 1,
})

export type Changes = Static<typeof ChangesSchema>

export const NoSuchHealthCheckSchema = Type.Any({ ref: 'NoSuchHealthCheck' })

export type NoSuchHealthCheck = Static<typeof NoSuchHealthCheckSchema>

export const InvalidChangeBatchSchema = Type.Any({ ref: 'InvalidChangeBatch' })

export type InvalidChangeBatch = Static<typeof InvalidChangeBatchSchema>

export const ChangeTagsForResourceResponseSchema = Type.Object(
  {},
  {
    ref: 'ChangeTagsForResourceResponse',
    description: 'Empty response for the request.',
    examples: [{}],
  },
)

export type ChangeTagsForResourceResponse = Static<typeof ChangeTagsForResourceResponseSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Optional(
      Type.Intersect([
        TagKeySchema,
        Type.Any({
          description:
            "<p>The value of <code>Key</code> depends on the operation that you want to perform:</p> <ul> <li> <p> <b>Add a tag to a health check or hosted zone</b>: <code>Key</code> is the name that you want to give the new tag.</p> </li> <li> <p> <b>Edit a tag</b>: <code>Key</code> is the name of the tag that you want to change the <code>Value</code> for.</p> </li> <li> <p> <b> Delete a key</b>: <code>Key</code> is the name of the tag you want to remove.</p> </li> <li> <p> <b>Give a name to a health check</b>: Edit the default <code>Name</code> tag. In the Amazon Route 53 console, the list of your health checks includes a <b>Name</b> column that lets you see the name that you've given to each health check.</p> </li> </ul>",
        }),
      ]),
    ),
    Value: Type.Optional(
      Type.Intersect([
        TagValueSchema,
        Type.Any({
          description:
            '<p>The value of <code>Value</code> depends on the operation that you want to perform:</p> <ul> <li> <p> <b>Add a tag to a health check or hosted zone</b>: <code>Value</code> is the value that you want to give the new tag.</p> </li> <li> <p> <b>Edit a tag</b>: <code>Value</code> is the new value that you want to assign the tag.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'Tag',
    description:
      'A complex type that contains information about a tag that you want to add or edit for the specified health check or hosted zone.',
  },
)

export type Tag = Static<typeof TagSchema>

export const ThrottlingExceptionSchema = Type.Any({ ref: 'ThrottlingException' })

export type ThrottlingException = Static<typeof ThrottlingExceptionSchema>

export const ARNSchema = Type.String({
  ref: 'ARN',
  pattern: '.*\\S.*',
  minLength: 20,
  maxLength: 2048,
})

export type ARN = Static<typeof ARNSchema>

export const CollectionNameSchema = Type.String({
  ref: 'CollectionName',
  pattern: '[0-9A-Za-z_\\-]+',
  minLength: 1,
  maxLength: 64,
})

export type CollectionName = Static<typeof CollectionNameSchema>

export const CollectionVersionSchema = Type.Integer({ ref: 'CollectionVersion', minimum: 1 })

export type CollectionVersion = Static<typeof CollectionVersionSchema>

export const CidrCollectionSchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The ARN of the collection. Can be used to reference the collection in IAM policy or in another Amazon Web Services account.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([
        UUIDSchema,
        Type.Any({ description: 'The unique ID of the CIDR collection.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        CollectionNameSchema,
        Type.Any({ description: 'The name of a CIDR collection.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        CollectionVersionSchema,
        Type.Any({
          description:
            'A sequential counter that Route 53 sets to 1 when you create a CIDR collection and increments by 1 each time you update settings for the CIDR collection.',
        }),
      ]),
    ),
  },
  { ref: 'CidrCollection', description: 'A complex type that identifies a CIDR collection.' },
)

export type CidrCollection = Static<typeof CidrCollectionSchema>

export const CreateCidrCollectionResponseSchema = Type.Object(
  {
    Collection: Type.Optional(
      Type.Intersect([
        CidrCollectionSchema,
        Type.Any({
          description: 'A complex type that contains information about the CIDR collection.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCidrCollectionResponse' },
)

export type CreateCidrCollectionResponse = Static<typeof CreateCidrCollectionResponseSchema>

export const CidrCollectionAlreadyExistsExceptionSchema = Type.Any({
  ref: 'CidrCollectionAlreadyExistsException',
})

export type CidrCollectionAlreadyExistsException = Static<
  typeof CidrCollectionAlreadyExistsExceptionSchema
>

export const HealthCheckNonceSchema = Type.String({
  ref: 'HealthCheckNonce',
  minLength: 1,
  maxLength: 64,
})

export type HealthCheckNonce = Static<typeof HealthCheckNonceSchema>

export const ServicePrincipalSchema = Type.String({ ref: 'ServicePrincipal', maxLength: 128 })

export type ServicePrincipal = Static<typeof ServicePrincipalSchema>

export const LinkedServiceSchema = Type.Object(
  {
    ServicePrincipal: Type.Optional(
      Type.Intersect([
        ServicePrincipalSchema,
        Type.Any({
          description:
            "If the health check or hosted zone was created by another service, the service that created the resource. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
        }),
      ]),
    ),
    Description: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({
          description:
            "If the health check or hosted zone was created by another service, an optional description that can be provided by the other service. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
        }),
      ]),
    ),
  },
  {
    ref: 'LinkedService',
    description:
      "If a health check or hosted zone was created by another service, <code>LinkedService</code> is a complex type that describes the service that created the resource. When a resource is created by another service, you can't edit or delete it using Amazon Route 53. ",
  },
)

export type LinkedService = Static<typeof LinkedServiceSchema>

export const IPAddressSchema = Type.String({
  ref: 'IPAddress',
  pattern:
    '(^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$)',
  maxLength: 45,
})

export type IPAddress = Static<typeof IPAddressSchema>

export const PortSchema = Type.Integer({ ref: 'Port', minimum: 1, maximum: 65535 })

export type Port = Static<typeof PortSchema>

export const HealthCheckTypeSchema = Type.Union(
  [
    Type.Literal('HTTP'),
    Type.Literal('HTTPS'),
    Type.Literal('HTTP_STR_MATCH'),
    Type.Literal('HTTPS_STR_MATCH'),
    Type.Literal('TCP'),
    Type.Literal('CALCULATED'),
    Type.Literal('CLOUDWATCH_METRIC'),
    Type.Literal('RECOVERY_CONTROL'),
  ],
  { ref: 'HealthCheckType' },
)

export type HealthCheckType = Static<typeof HealthCheckTypeSchema>

export const ResourcePathSchema = Type.String({ ref: 'ResourcePath', maxLength: 255 })

export type ResourcePath = Static<typeof ResourcePathSchema>

export const FullyQualifiedDomainNameSchema = Type.String({
  ref: 'FullyQualifiedDomainName',
  maxLength: 255,
})

export type FullyQualifiedDomainName = Static<typeof FullyQualifiedDomainNameSchema>

export const SearchStringSchema = Type.String({ ref: 'SearchString', maxLength: 255 })

export type SearchString = Static<typeof SearchStringSchema>

export const RequestIntervalSchema = Type.Integer({
  ref: 'RequestInterval',
  minimum: 10,
  maximum: 30,
})

export type RequestInterval = Static<typeof RequestIntervalSchema>

export const FailureThresholdSchema = Type.Integer({
  ref: 'FailureThreshold',
  minimum: 1,
  maximum: 10,
})

export type FailureThreshold = Static<typeof FailureThresholdSchema>

export const MeasureLatencySchema = Type.Boolean({ ref: 'MeasureLatency' })

export type MeasureLatency = Static<typeof MeasureLatencySchema>

export const InvertedSchema = Type.Boolean({ ref: 'Inverted' })

export type Inverted = Static<typeof InvertedSchema>

export const DisabledSchema = Type.Boolean({ ref: 'Disabled' })

export type Disabled = Static<typeof DisabledSchema>

export const HealthThresholdSchema = Type.Integer({
  ref: 'HealthThreshold',
  minimum: 0,
  maximum: 256,
})

export type HealthThreshold = Static<typeof HealthThresholdSchema>

export const ChildHealthCheckListSchema = Type.Array(
  Type.Intersect([HealthCheckIdSchema, Type.Any()]),
  { ref: 'ChildHealthCheckList', maxItems: 256 },
)

export type ChildHealthCheckList = Static<typeof ChildHealthCheckListSchema>

export const EnableSNISchema = Type.Boolean({ ref: 'EnableSNI' })

export type EnableSNI = Static<typeof EnableSNISchema>

export const HealthCheckRegionSchema = Type.Union(
  [
    Type.Literal('us-east-1'),
    Type.Literal('us-west-1'),
    Type.Literal('us-west-2'),
    Type.Literal('eu-west-1'),
    Type.Literal('ap-southeast-1'),
    Type.Literal('ap-southeast-2'),
    Type.Literal('ap-northeast-1'),
    Type.Literal('sa-east-1'),
  ],
  { ref: 'HealthCheckRegion' },
)

export type HealthCheckRegion = Static<typeof HealthCheckRegionSchema>

export const HealthCheckRegionListSchema = Type.Array(
  Type.Intersect([HealthCheckRegionSchema, Type.Any()]),
  { ref: 'HealthCheckRegionList', minItems: 3, maxItems: 64 },
)

export type HealthCheckRegionList = Static<typeof HealthCheckRegionListSchema>

export const CloudWatchRegionSchema = Type.Union(
  [
    Type.Literal('us-east-1'),
    Type.Literal('us-east-2'),
    Type.Literal('us-west-1'),
    Type.Literal('us-west-2'),
    Type.Literal('ca-central-1'),
    Type.Literal('eu-central-1'),
    Type.Literal('eu-central-2'),
    Type.Literal('eu-west-1'),
    Type.Literal('eu-west-2'),
    Type.Literal('eu-west-3'),
    Type.Literal('ap-east-1'),
    Type.Literal('me-south-1'),
    Type.Literal('me-central-1'),
    Type.Literal('ap-south-1'),
    Type.Literal('ap-south-2'),
    Type.Literal('ap-southeast-1'),
    Type.Literal('ap-southeast-2'),
    Type.Literal('ap-southeast-3'),
    Type.Literal('ap-northeast-1'),
    Type.Literal('ap-northeast-2'),
    Type.Literal('ap-northeast-3'),
    Type.Literal('eu-north-1'),
    Type.Literal('sa-east-1'),
    Type.Literal('cn-northwest-1'),
    Type.Literal('cn-north-1'),
    Type.Literal('af-south-1'),
    Type.Literal('eu-south-1'),
    Type.Literal('eu-south-2'),
    Type.Literal('us-gov-west-1'),
    Type.Literal('us-gov-east-1'),
    Type.Literal('us-iso-east-1'),
    Type.Literal('us-iso-west-1'),
    Type.Literal('us-isob-east-1'),
    Type.Literal('ap-southeast-4'),
    Type.Literal('il-central-1'),
  ],
  { ref: 'CloudWatchRegion' },
)

export type CloudWatchRegion = Static<typeof CloudWatchRegionSchema>

export const AlarmNameSchema = Type.String({ ref: 'AlarmName', minLength: 1, maxLength: 256 })

export type AlarmName = Static<typeof AlarmNameSchema>

export const AlarmIdentifierSchema = Type.Object(
  {
    Region: Type.Intersect([
      CloudWatchRegionSchema,
      Type.Any({
        description:
          '<p>For the CloudWatch alarm that you want Route 53 health checkers to use to determine whether this health check is healthy, the region that the alarm was created in.</p> <p>For the current list of CloudWatch regions, see <a href="https://docs.aws.amazon.com/general/latest/gr/cw_region.html">Amazon CloudWatch endpoints and quotas</a> in the <i>Amazon Web Services General Reference</i>.</p>',
      }),
    ]),
    Name: Type.Intersect([
      AlarmNameSchema,
      Type.Any({
        description:
          '<p>The name of the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether this health check is healthy.</p> <note> <p>Route 53 supports CloudWatch alarms with the following features:</p> <ul> <li> <p>Standard-resolution metrics. High-resolution metrics aren\'t supported. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/publishingMetrics.html#high-resolution-metrics">High-Resolution Metrics</a> in the <i>Amazon CloudWatch User Guide</i>.</p> </li> <li> <p>Statistics: Average, Minimum, Maximum, Sum, and SampleCount. Extended statistics aren\'t supported.</p> </li> </ul> </note>',
      }),
    ]),
  },
  {
    ref: 'AlarmIdentifier',
    description:
      'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
  },
)

export type AlarmIdentifier = Static<typeof AlarmIdentifierSchema>

export const InsufficientDataHealthStatusSchema = Type.Union(
  [Type.Literal('Healthy'), Type.Literal('Unhealthy'), Type.Literal('LastKnownStatus')],
  { ref: 'InsufficientDataHealthStatus' },
)

export type InsufficientDataHealthStatus = Static<typeof InsufficientDataHealthStatusSchema>

export const RoutingControlArnSchema = Type.String({
  ref: 'RoutingControlArn',
  minLength: 1,
  maxLength: 255,
})

export type RoutingControlArn = Static<typeof RoutingControlArnSchema>

export const HealthCheckConfigSchema = Type.Object(
  {
    IPAddress: Type.Optional(
      Type.Intersect([
        IPAddressSchema,
        Type.Any({
          description:
            '<p>The IPv4 or IPv6 IP address of the endpoint that you want Amazon Route 53 to perform health checks on. If you don\'t specify a value for <code>IPAddress</code>, Route 53 sends a DNS request to resolve the domain name that you specify in <code>FullyQualifiedDomainName</code> at the interval that you specify in <code>RequestInterval</code>. Using an IP address returned by DNS, Route 53 then checks the health of the endpoint.</p> <p>Use one of the following formats for the value of <code>IPAddress</code>: </p> <ul> <li> <p> <b>IPv4 address</b>: four values between 0 and 255, separated by periods (.), for example, <code>192.0.2.44</code>.</p> </li> <li> <p> <b>IPv6 address</b>: eight groups of four hexadecimal values, separated by colons (:), for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>. You can also shorten IPv6 addresses as described in RFC 5952, for example, <code>2001:db8:85a3::abcd:1:2345</code>.</p> </li> </ul> <p>If the endpoint is an EC2 instance, we recommend that you create an Elastic IP address, associate it with your EC2 instance, and specify the Elastic IP address for <code>IPAddress</code>. This ensures that the IP address of your instance will never change.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-FullyQualifiedDomainName">FullyQualifiedDomainName</a>. </p> <p>Constraints: Route 53 can\'t check the health of endpoints for which the IP address is in local, private, non-routable, or multicast ranges. For more information about IP addresses for which you can\'t create health checks, see the following documents:</p> <ul> <li> <p> <a href="https://tools.ietf.org/html/rfc5735">RFC 5735, Special Use IPv4 Addresses</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc6598">RFC 6598, IANA-Reserved IPv4 Prefix for Shared Address Space</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc5156">RFC 5156, Special-Use IPv6 Addresses</a> </p> </li> </ul> <p>When the value of <code>Type</code> is <code>CALCULATED</code> or <code>CLOUDWATCH_METRIC</code>, omit <code>IPAddress</code>.</p>',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            "<p>The port on the endpoint that you want Amazon Route 53 to perform health checks on.</p> <note> <p>Don't specify a value for <code>Port</code> when you specify a value for <code>Type</code> of <code>CLOUDWATCH_METRIC</code> or <code>CALCULATED</code>.</p> </note>",
        }),
      ]),
    ),
    Type: Type.Intersect([
      HealthCheckTypeSchema,
      Type.Any({
        description:
          '<p>The type of health check that you want to create, which indicates how Amazon Route 53 determines whether an endpoint is healthy.</p> <important> <p>You can\'t change the value of <code>Type</code> after you create a health check.</p> </important> <p>You can create the following types of health checks:</p> <ul> <li> <p> <b>HTTP</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTP request and waits for an HTTP status code of 200 or greater and less than 400.</p> </li> <li> <p> <b>HTTPS</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTPS request and waits for an HTTP status code of 200 or greater and less than 400.</p> <important> <p>If you specify <code>HTTPS</code> for the value of <code>Type</code>, the endpoint must support TLS v1.0 or later.</p> </important> </li> <li> <p> <b>HTTP_STR_MATCH</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an HTTP request and searches the first 5,120 bytes of the response body for the string that you specify in <code>SearchString</code>.</p> </li> <li> <p> <b>HTTPS_STR_MATCH</b>: Route 53 tries to establish a TCP connection. If successful, Route 53 submits an <code>HTTPS</code> request and searches the first 5,120 bytes of the response body for the string that you specify in <code>SearchString</code>.</p> </li> <li> <p> <b>TCP</b>: Route 53 tries to establish a TCP connection.</p> </li> <li> <p> <b>CLOUDWATCH_METRIC</b>: The health check is associated with a CloudWatch alarm. If the state of the alarm is <code>OK</code>, the health check is considered healthy. If the state is <code>ALARM</code>, the health check is considered unhealthy. If CloudWatch doesn\'t have sufficient data to determine whether the state is <code>OK</code> or <code>ALARM</code>, the health check status depends on the setting for <code>InsufficientDataHealthStatus</code>: <code>Healthy</code>, <code>Unhealthy</code>, or <code>LastKnownStatus</code>. </p> </li> <li> <p> <b>CALCULATED</b>: For health checks that monitor the status of other health checks, Route 53 adds up the number of health checks that Route 53 health checkers consider to be healthy and compares that number with the value of <code>HealthThreshold</code>. </p> </li> <li> <p> <b>RECOVERY_CONTROL</b>: The health check is assocated with a Route53 Application Recovery Controller routing control. If the routing control state is <code>ON</code>, the health check is considered healthy. If the state is <code>OFF</code>, the health check is considered unhealthy. </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
      }),
    ]),
    ResourcePath: Type.Optional(
      Type.Intersect([
        ResourcePathSchema,
        Type.Any({
          description:
            'The path, if any, that you want Amazon Route 53 to request when performing health checks. The path can be any value for which your endpoint will return an HTTP status code of 2xx or 3xx when the endpoint is healthy, for example, the file /docs/route53-health-check.html. You can also include query string parameters, for example, <code>/welcome.html?language=jp&amp;login=y</code>. ',
        }),
      ]),
    ),
    FullyQualifiedDomainName: Type.Optional(
      Type.Intersect([
        FullyQualifiedDomainNameSchema,
        Type.Any({
          description:
            "<p>Amazon Route 53 behavior depends on whether you specify a value for <code>IPAddress</code>.</p> <p> <b>If you specify a value for</b> <code>IPAddress</code>:</p> <p>Amazon Route 53 sends health check requests to the specified IPv4 or IPv6 address and passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header for all health checks except TCP health checks. This is typically the fully qualified DNS name of the endpoint on which you want Route 53 to perform health checks.</p> <p>When Route 53 checks the health of an endpoint, here is how it constructs the <code>Host</code> header:</p> <ul> <li> <p>If you specify a value of <code>80</code> for <code>Port</code> and <code>HTTP</code> or <code>HTTP_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the Host header. </p> </li> <li> <p>If you specify a value of <code>443</code> for <code>Port</code> and <code>HTTPS</code> or <code>HTTPS_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>Host</code> header.</p> </li> <li> <p>If you specify another value for <code>Port</code> and any value except <code>TCP</code> for <code>Type</code>, Route 53 passes <code>FullyQualifiedDomainName:Port</code> to the endpoint in the <code>Host</code> header.</p> </li> </ul> <p>If you don't specify a value for <code>FullyQualifiedDomainName</code>, Route 53 substitutes the value of <code>IPAddress</code> in the <code>Host</code> header in each of the preceding cases.</p> <p> <b>If you don't specify a value for</b> <code>IPAddress</code>:</p> <p>Route 53 sends a DNS request to the domain that you specify for <code>FullyQualifiedDomainName</code> at the interval that you specify for <code>RequestInterval</code>. Using an IPv4 address that DNS returns, Route 53 then checks the health of the endpoint.</p> <note> <p>If you don't specify a value for <code>IPAddress</code>, Route 53 uses only IPv4 to send health checks to the endpoint. If there's no resource record set with a type of A for the name that you specify for <code>FullyQualifiedDomainName</code>, the health check fails with a \"DNS resolution failed\" error.</p> </note> <p>If you want to check the health of weighted, latency, or failover resource record sets and you choose to specify the endpoint only by <code>FullyQualifiedDomainName</code>, we recommend that you create a separate health check for each endpoint. For example, create a health check for each HTTP server that is serving content for www.example.com. For the value of <code>FullyQualifiedDomainName</code>, specify the domain name of the server (such as us-east-2-www.example.com), not the name of the resource record sets (www.example.com).</p> <important> <p>In this configuration, if you create a health check for which the value of <code>FullyQualifiedDomainName</code> matches the name of the resource record sets and you then associate the health check with those resource record sets, health check results will be unpredictable.</p> </important> <p>In addition, if the value that you specify for <code>Type</code> is <code>HTTP</code>, <code>HTTPS</code>, <code>HTTP_STR_MATCH</code>, or <code>HTTPS_STR_MATCH</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header, as it does when you specify a value for <code>IPAddress</code>. If the value of <code>Type</code> is <code>TCP</code>, Route 53 doesn't pass a <code>Host</code> header.</p>",
        }),
      ]),
    ),
    SearchString: Type.Optional(
      Type.Intersect([
        SearchStringSchema,
        Type.Any({
          description:
            '<p>If the value of Type is <code>HTTP_STR_MATCH</code> or <code>HTTPS_STR_MATCH</code>, the string that you want Amazon Route 53 to search for in the response body from the specified resource. If the string appears in the response body, Route 53 considers the resource healthy.</p> <p>Route 53 considers case when searching for <code>SearchString</code> in the response body. </p>',
        }),
      ]),
    ),
    RequestInterval: Type.Optional(
      Type.Intersect([
        RequestIntervalSchema,
        Type.Any({
          description:
            "<p>The number of seconds between the time that Amazon Route 53 gets a response from your endpoint and the time that it sends the next health check request. Each Route 53 health checker makes requests at this interval.</p> <important> <p>You can't change the value of <code>RequestInterval</code> after you create a health check.</p> </important> <p>If you don't specify a value for <code>RequestInterval</code>, the default value is <code>30</code> seconds.</p>",
        }),
      ]),
    ),
    FailureThreshold: Type.Optional(
      Type.Intersect([
        FailureThresholdSchema,
        Type.Any({
          description:
            '<p>The number of consecutive health checks that an endpoint must pass or fail for Amazon Route 53 to change the current status of the endpoint from unhealthy to healthy or vice versa. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Amazon Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>If you don\'t specify a value for <code>FailureThreshold</code>, the default value is three health checks.</p>',
        }),
      ]),
    ),
    MeasureLatency: Type.Optional(
      Type.Intersect([
        MeasureLatencySchema,
        Type.Any({
          description:
            "<p>Specify whether you want Amazon Route 53 to measure the latency between health checkers in multiple Amazon Web Services regions and your endpoint, and to display CloudWatch latency graphs on the <b>Health Checks</b> page in the Route 53 console.</p> <important> <p>You can't change the value of <code>MeasureLatency</code> after you create a health check.</p> </important>",
        }),
      ]),
    ),
    Inverted: Type.Optional(
      Type.Intersect([
        InvertedSchema,
        Type.Any({
          description:
            'Specify whether you want Amazon Route 53 to invert the status of a health check, for example, to consider a health check unhealthy when it otherwise would be considered healthy.',
        }),
      ]),
    ),
    Disabled: Type.Optional(
      Type.Intersect([
        DisabledSchema,
        Type.Any({
          description:
            '<p>Stops Route 53 from performing health checks. When you disable a health check, here\'s what happens:</p> <ul> <li> <p> <b>Health checks that check the health of endpoints:</b> Route 53 stops submitting requests to your application, server, or other resource.</p> </li> <li> <p> <b>Calculated health checks:</b> Route 53 stops aggregating the status of the referenced health checks.</p> </li> <li> <p> <b>Health checks that monitor CloudWatch alarms:</b> Route 53 stops monitoring the corresponding CloudWatch metrics.</p> </li> </ul> <p>After you disable a health check, Route 53 considers the status of the health check to always be healthy. If you configured DNS failover, Route 53 continues to route traffic to the corresponding resources. If you want to stop routing traffic to a resource, change the value of <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-Inverted">Inverted</a>. </p> <p>Charges for a health check still apply when the health check is disabled. For more information, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p>',
        }),
      ]),
    ),
    HealthThreshold: Type.Optional(
      Type.Intersect([
        HealthThresholdSchema,
        Type.Any({
          description:
            '<p>The number of child health checks that are associated with a <code>CALCULATED</code> health check that Amazon Route 53 must consider healthy for the <code>CALCULATED</code> health check to be considered healthy. To specify the child health checks that you want to associate with a <code>CALCULATED</code> health check, use the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-ChildHealthChecks">ChildHealthChecks</a> element.</p> <p>Note the following:</p> <ul> <li> <p>If you specify a number greater than the number of child health checks, Route 53 always considers this health check to be unhealthy.</p> </li> <li> <p>If you specify <code>0</code>, Route 53 always considers this health check to be healthy.</p> </li> </ul>',
        }),
      ]),
    ),
    ChildHealthChecks: Type.Optional(
      Type.Intersect([
        ChildHealthCheckListSchema,
        Type.Any({
          description:
            '(CALCULATED Health Checks Only) A complex type that contains one <code>ChildHealthCheck</code> element for each health check that you want to associate with a <code>CALCULATED</code> health check.',
        }),
      ]),
    ),
    EnableSNI: Type.Optional(
      Type.Intersect([
        EnableSNISchema,
        Type.Any({
          description:
            "<p>Specify whether you want Amazon Route 53 to send the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>client_hello</code> message during TLS negotiation. This allows the endpoint to respond to <code>HTTPS</code> health check requests with the applicable SSL/TLS certificate.</p> <p>Some endpoints require that <code>HTTPS</code> requests include the host name in the <code>client_hello</code> message. If you don't enable SNI, the status of the health check will be <code>SSL alert handshake_failure</code>. A health check can also have that status for other reasons. If SNI is enabled and you're still getting the error, check the SSL/TLS configuration on your endpoint and confirm that your certificate is valid.</p> <p>The SSL/TLS certificate on your endpoint includes a domain name in the <code>Common Name</code> field and possibly several more in the <code>Subject Alternative Names</code> field. One of the domain names in the certificate should match the value that you specify for <code>FullyQualifiedDomainName</code>. If the endpoint responds to the <code>client_hello</code> message with a certificate that does not include the domain name that you specified in <code>FullyQualifiedDomainName</code>, a health checker will retry the handshake. In the second attempt, the health checker will omit <code>FullyQualifiedDomainName</code> from the <code>client_hello</code> message.</p>",
        }),
      ]),
    ),
    Regions: Type.Optional(
      Type.Intersect([
        HealthCheckRegionListSchema,
        Type.Any({
          description:
            "<p>A complex type that contains one <code>Region</code> element for each region from which you want Amazon Route 53 health checkers to check the specified endpoint.</p> <p>If you don't specify any regions, Route 53 health checkers automatically performs checks from all of the regions that are listed under <b>Valid Values</b>.</p> <p>If you update a health check to remove a region that has been performing health checks, Route 53 will briefly continue to perform checks from that region to ensure that some health checkers are always checking the endpoint (for example, if you replace three regions with four different regions). </p>",
        }),
      ]),
    ),
    AlarmIdentifier: Type.Optional(
      Type.Intersect([
        AlarmIdentifierSchema,
        Type.Any({
          description:
            'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
        }),
      ]),
    ),
    InsufficientDataHealthStatus: Type.Optional(
      Type.Intersect([
        InsufficientDataHealthStatusSchema,
        Type.Any({
          description:
            '<p>When CloudWatch has insufficient data about the metric to determine the alarm state, the status that you want Amazon Route 53 to assign to the health check:</p> <ul> <li> <p> <code>Healthy</code>: Route 53 considers the health check to be healthy.</p> </li> <li> <p> <code>Unhealthy</code>: Route 53 considers the health check to be unhealthy.</p> </li> <li> <p> <code>LastKnownStatus</code>: Route 53 uses the status of the health check from the last time that CloudWatch had sufficient data to determine the alarm state. For new health checks that have no last known status, the default status for the health check is healthy.</p> </li> </ul>',
        }),
      ]),
    ),
    RoutingControlArn: Type.Optional(
      Type.Intersect([
        RoutingControlArnSchema,
        Type.Any({
          description:
            '<p>The Amazon Resource Name (ARN) for the Route 53 Application Recovery Controller routing control.</p> <p>For more information about Route 53 Application Recovery Controller, see <a href="https://docs.aws.amazon.com/r53recovery/latest/dg/what-is-route-53-recovery.html">Route 53 Application Recovery Controller Developer Guide.</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'HealthCheckConfig',
    description: 'A complex type that contains information about the health check.',
  },
)

export type HealthCheckConfig = Static<typeof HealthCheckConfigSchema>

export const HealthCheckVersionSchema = Type.Integer({ ref: 'HealthCheckVersion', minimum: 1 })

export type HealthCheckVersion = Static<typeof HealthCheckVersionSchema>

export const EvaluationPeriodsSchema = Type.Integer({ ref: 'EvaluationPeriods', minimum: 1 })

export type EvaluationPeriods = Static<typeof EvaluationPeriodsSchema>

export const ThresholdSchema = Type.Number({ ref: 'Threshold' })

export type Threshold = Static<typeof ThresholdSchema>

export const ComparisonOperatorSchema = Type.Union(
  [
    Type.Literal('GreaterThanOrEqualToThreshold'),
    Type.Literal('GreaterThanThreshold'),
    Type.Literal('LessThanThreshold'),
    Type.Literal('LessThanOrEqualToThreshold'),
  ],
  { ref: 'ComparisonOperator' },
)

export type ComparisonOperator = Static<typeof ComparisonOperatorSchema>

export const PeriodSchema = Type.Integer({ ref: 'Period', minimum: 60 })

export type Period = Static<typeof PeriodSchema>

export const MetricNameSchema = Type.String({ ref: 'MetricName', minLength: 1, maxLength: 255 })

export type MetricName = Static<typeof MetricNameSchema>

export const NamespaceSchema = Type.String({ ref: 'Namespace', minLength: 1, maxLength: 255 })

export type Namespace = Static<typeof NamespaceSchema>

export const StatisticSchema = Type.Union(
  [
    Type.Literal('Average'),
    Type.Literal('Sum'),
    Type.Literal('SampleCount'),
    Type.Literal('Maximum'),
    Type.Literal('Minimum'),
  ],
  { ref: 'Statistic' },
)

export type Statistic = Static<typeof StatisticSchema>

export const DimensionFieldSchema = Type.String({
  ref: 'DimensionField',
  minLength: 1,
  maxLength: 255,
})

export type DimensionField = Static<typeof DimensionFieldSchema>

export const DimensionSchema = Type.Object(
  {
    Name: Type.Intersect([
      DimensionFieldSchema,
      Type.Any({
        description:
          'For the metric that the CloudWatch alarm is associated with, the name of one dimension.',
      }),
    ]),
    Value: Type.Intersect([
      DimensionFieldSchema,
      Type.Any({
        description:
          'For the metric that the CloudWatch alarm is associated with, the value of one dimension.',
      }),
    ]),
  },
  {
    ref: 'Dimension',
    description:
      'For the metric that the CloudWatch alarm is associated with, a complex type that contains information about one dimension.',
  },
)

export type Dimension = Static<typeof DimensionSchema>

export const DimensionListSchema = Type.Array(Type.Intersect([DimensionSchema, Type.Any()]), {
  ref: 'DimensionList',
  maxItems: 10,
})

export type DimensionList = Static<typeof DimensionListSchema>

export const CloudWatchAlarmConfigurationSchema = Type.Object(
  {
    EvaluationPeriods: Type.Intersect([
      EvaluationPeriodsSchema,
      Type.Any({
        description:
          'For the metric that the CloudWatch alarm is associated with, the number of periods that the metric is compared to the threshold.',
      }),
    ]),
    Threshold: Type.Intersect([
      ThresholdSchema,
      Type.Any({
        description:
          'For the metric that the CloudWatch alarm is associated with, the value the metric is compared with.',
      }),
    ]),
    ComparisonOperator: Type.Intersect([
      ComparisonOperatorSchema,
      Type.Any({
        description:
          'For the metric that the CloudWatch alarm is associated with, the arithmetic operation that is used for the comparison.',
      }),
    ]),
    Period: Type.Intersect([
      PeriodSchema,
      Type.Any({
        description:
          'For the metric that the CloudWatch alarm is associated with, the duration of one evaluation period in seconds.',
      }),
    ]),
    MetricName: Type.Intersect([
      MetricNameSchema,
      Type.Any({
        description: 'The name of the CloudWatch metric that the alarm is associated with.',
      }),
    ]),
    Namespace: Type.Intersect([
      NamespaceSchema,
      Type.Any({
        description:
          'The namespace of the metric that the alarm is associated with. For more information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/CW_Support_For_AWS.html">Amazon CloudWatch Namespaces, Dimensions, and Metrics Reference</a> in the <i>Amazon CloudWatch User Guide</i>.',
      }),
    ]),
    Statistic: Type.Intersect([
      StatisticSchema,
      Type.Any({
        description:
          'For the metric that the CloudWatch alarm is associated with, the statistic that is applied to the metric.',
      }),
    ]),
    Dimensions: Type.Optional(
      Type.Intersect([
        DimensionListSchema,
        Type.Any({
          description:
            'For the metric that the CloudWatch alarm is associated with, a complex type that contains information about the dimensions for the metric. For information, see <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/DeveloperGuide/CW_Support_For_AWS.html">Amazon CloudWatch Namespaces, Dimensions, and Metrics Reference</a> in the <i>Amazon CloudWatch User Guide</i>.',
        }),
      ]),
    ),
  },
  {
    ref: 'CloudWatchAlarmConfiguration',
    description:
      'A complex type that contains information about the CloudWatch alarm that Amazon Route 53 is monitoring for this health check.',
  },
)

export type CloudWatchAlarmConfiguration = Static<typeof CloudWatchAlarmConfigurationSchema>

export const HealthCheckSchema = Type.Object(
  {
    Id: Type.Intersect([
      HealthCheckIdSchema,
      Type.Any({
        description:
          'The identifier that Amazon Route 53 assigned to the health check when you created it. When you add or update a resource record set, you use this value to specify which health check to use. The value can be up to 64 characters long. ',
      }),
    ]),
    CallerReference: Type.Intersect([
      HealthCheckNonceSchema,
      Type.Any({
        description: 'A unique string that you specified when you created the health check.',
      }),
    ]),
    LinkedService: Type.Optional(
      Type.Intersect([
        LinkedServiceSchema,
        Type.Any({
          description:
            "If the health check was created by another service, the service that created the health check. When a health check is created by another service, you can't edit or delete it using Amazon Route 53. ",
        }),
      ]),
    ),
    HealthCheckConfig: Type.Intersect([
      HealthCheckConfigSchema,
      Type.Any({
        description: 'A complex type that contains detailed information about one health check.',
      }),
    ]),
    HealthCheckVersion: Type.Intersect([
      HealthCheckVersionSchema,
      Type.Any({
        description:
          'The version of the health check. You can optionally pass this value in a call to <code>UpdateHealthCheck</code> to prevent overwriting another change to the health check.',
      }),
    ]),
    CloudWatchAlarmConfiguration: Type.Optional(
      Type.Intersect([
        CloudWatchAlarmConfigurationSchema,
        Type.Any({
          description:
            'A complex type that contains information about the CloudWatch alarm that Amazon Route 53 is monitoring for this health check.',
        }),
      ]),
    ),
  },
  {
    ref: 'HealthCheck',
    description:
      'A complex type that contains information about one health check that is associated with the current Amazon Web Services account.',
  },
)

export type HealthCheck = Static<typeof HealthCheckSchema>

export const CreateHealthCheckResponseSchema = Type.Object(
  {
    HealthCheck: Type.Intersect([
      HealthCheckSchema,
      Type.Any({
        description: 'A complex type that contains identifying information about the health check.',
      }),
    ]),
  },
  {
    ref: 'CreateHealthCheckResponse',
    description: 'A complex type containing the response information for the new health check.',
  },
)

export type CreateHealthCheckResponse = Static<typeof CreateHealthCheckResponseSchema>

export const TooManyHealthChecksSchema = Type.Any({ ref: 'TooManyHealthChecks' })

export type TooManyHealthChecks = Static<typeof TooManyHealthChecksSchema>

export const HealthCheckAlreadyExistsSchema = Type.Any({ ref: 'HealthCheckAlreadyExists' })

export type HealthCheckAlreadyExists = Static<typeof HealthCheckAlreadyExistsSchema>

export const NonceSchema = Type.String({ ref: 'Nonce', minLength: 1, maxLength: 128 })

export type Nonce = Static<typeof NonceSchema>

export const IsPrivateZoneSchema = Type.Boolean({ ref: 'IsPrivateZone' })

export type IsPrivateZone = Static<typeof IsPrivateZoneSchema>

export const HostedZoneConfigSchema = Type.Object(
  {
    Comment: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({ description: 'Any comments that you want to include about the hosted zone.' }),
      ]),
    ),
    PrivateZone: Type.Optional(
      Type.Intersect([
        IsPrivateZoneSchema,
        Type.Any({ description: 'A value that indicates whether this is a private hosted zone.' }),
      ]),
    ),
  },
  {
    ref: 'HostedZoneConfig',
    description:
      "A complex type that contains an optional comment about your hosted zone. If you don't want to specify a comment, omit both the <code>HostedZoneConfig</code> and <code>Comment</code> elements.",
  },
)

export type HostedZoneConfig = Static<typeof HostedZoneConfigSchema>

export const HostedZoneRRSetCountSchema = Type.Integer({ ref: 'HostedZoneRRSetCount' })

export type HostedZoneRRSetCount = Static<typeof HostedZoneRRSetCountSchema>

export const HostedZoneSchema = Type.Object(
  {
    Id: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID that Amazon Route 53 assigned to the hosted zone when you created it.',
      }),
    ]),
    Name: Type.Intersect([
      DNSNameSchema,
      Type.Any({
        description:
          '<p>The name of the domain. For public hosted zones, this is the name that you have registered with your DNS registrar.</p> <p>For information about how to specify characters other than <code>a-z</code>, <code>0-9</code>, and <code>-</code> (hyphen) and how to specify internationalized domain names, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateHostedZone.html">CreateHostedZone</a>.</p>',
      }),
    ]),
    CallerReference: Type.Intersect([
      NonceSchema,
      Type.Any({
        description:
          'The value that you specified for <code>CallerReference</code> when you created the hosted zone.',
      }),
    ]),
    Config: Type.Optional(
      Type.Intersect([
        HostedZoneConfigSchema,
        Type.Any({
          description:
            "A complex type that includes the <code>Comment</code> and <code>PrivateZone</code> elements. If you omitted the <code>HostedZoneConfig</code> and <code>Comment</code> elements from the request, the <code>Config</code> and <code>Comment</code> elements don't appear in the response.",
        }),
      ]),
    ),
    ResourceRecordSetCount: Type.Optional(
      Type.Intersect([
        HostedZoneRRSetCountSchema,
        Type.Any({ description: 'The number of resource record sets in the hosted zone.' }),
      ]),
    ),
    LinkedService: Type.Optional(
      Type.Intersect([
        LinkedServiceSchema,
        Type.Any({
          description:
            "If the hosted zone was created by another service, the service that created the hosted zone. When a hosted zone is created by another service, you can't edit or delete it using Route 53. ",
        }),
      ]),
    ),
  },
  {
    ref: 'HostedZone',
    description: 'A complex type that contains general information about the hosted zone.',
  },
)

export type HostedZone = Static<typeof HostedZoneSchema>

export const DelegationSetNameServersSchema = Type.Array(
  Type.Intersect([DNSNameSchema, Type.Any()]),
  { ref: 'DelegationSetNameServers', minItems: 1 },
)

export type DelegationSetNameServers = Static<typeof DelegationSetNameServersSchema>

export const DelegationSetSchema = Type.Object(
  {
    Id: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description: 'The ID that Amazon Route 53 assigns to a reusable delegation set.',
        }),
      ]),
    ),
    CallerReference: Type.Optional(
      Type.Intersect([
        NonceSchema,
        Type.Any({
          description:
            'The value that you specified for <code>CallerReference</code> when you created the reusable delegation set.',
        }),
      ]),
    ),
    NameServers: Type.Intersect([
      DelegationSetNameServersSchema,
      Type.Any({
        description:
          'A complex type that contains a list of the authoritative name servers for a hosted zone or for a reusable delegation set.',
      }),
    ]),
  },
  {
    ref: 'DelegationSet',
    description:
      'A complex type that lists the name servers in a delegation set, as well as the <code>CallerReference</code> and the <code>ID</code> for the delegation set.',
  },
)

export type DelegationSet = Static<typeof DelegationSetSchema>

export const VPCSchema = Type.Object(
  {
    VPCRegion: Type.Optional(
      Type.Intersect([
        VPCRegionSchema,
        Type.Any({
          description: '(Private hosted zones only) The region that an Amazon VPC was created in.',
        }),
      ]),
    ),
    VPCId: Type.Optional(VPCIdSchema),
  },
  {
    ref: 'VPC',
    description:
      '<p>(Private hosted zones only) A complex type that contains information about an Amazon VPC.</p> <p>If you associate a private hosted zone with an Amazon VPC when you make a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateHostedZone.html">CreateHostedZone</a> request, the following parameters are also required.</p>',
  },
)

export type VPC = Static<typeof VPCSchema>

export const CreateHostedZoneResponseSchema = Type.Object(
  {
    HostedZone: Type.Intersect([
      HostedZoneSchema,
      Type.Any({
        description: 'A complex type that contains general information about the hosted zone.',
      }),
    ]),
    ChangeInfo: Type.Intersect([
      ChangeInfoSchema,
      Type.Any({
        description:
          'A complex type that contains information about the <code>CreateHostedZone</code> request.',
      }),
    ]),
    DelegationSet: Type.Intersect([
      DelegationSetSchema,
      Type.Any({
        description: 'A complex type that describes the name servers for this hosted zone.',
      }),
    ]),
    VPC: Type.Optional(
      Type.Intersect([
        VPCSchema,
        Type.Any({
          description:
            'A complex type that contains information about an Amazon VPC that you associated with this hosted zone.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateHostedZoneResponse',
    description: 'A complex type containing the response information for the hosted zone.',
  },
)

export type CreateHostedZoneResponse = Static<typeof CreateHostedZoneResponseSchema>

export const InvalidDomainNameSchema = Type.Any({ ref: 'InvalidDomainName' })

export type InvalidDomainName = Static<typeof InvalidDomainNameSchema>

export const HostedZoneAlreadyExistsSchema = Type.Any({ ref: 'HostedZoneAlreadyExists' })

export type HostedZoneAlreadyExists = Static<typeof HostedZoneAlreadyExistsSchema>

export const TooManyHostedZonesSchema = Type.Any({ ref: 'TooManyHostedZones' })

export type TooManyHostedZones = Static<typeof TooManyHostedZonesSchema>

export const DelegationSetNotAvailableSchema = Type.Any({ ref: 'DelegationSetNotAvailable' })

export type DelegationSetNotAvailable = Static<typeof DelegationSetNotAvailableSchema>

export const NoSuchDelegationSetSchema = Type.Any({ ref: 'NoSuchDelegationSet' })

export type NoSuchDelegationSet = Static<typeof NoSuchDelegationSetSchema>

export const DelegationSetNotReusableSchema = Type.Any({ ref: 'DelegationSetNotReusable' })

export type DelegationSetNotReusable = Static<typeof DelegationSetNotReusableSchema>

export const SigningKeyNameSchema = Type.String({
  ref: 'SigningKeyName',
  minLength: 3,
  maxLength: 128,
})

export type SigningKeyName = Static<typeof SigningKeyNameSchema>

export const SigningKeyStringSchema = Type.String({ ref: 'SigningKeyString' })

export type SigningKeyString = Static<typeof SigningKeyStringSchema>

export const SigningKeyIntegerSchema = Type.Integer({ ref: 'SigningKeyInteger' })

export type SigningKeyInteger = Static<typeof SigningKeyIntegerSchema>

export const SigningKeyTagSchema = Type.Integer({
  ref: 'SigningKeyTag',
  minimum: 0,
  maximum: 65536,
})

export type SigningKeyTag = Static<typeof SigningKeyTagSchema>

export const SigningKeyStatusSchema = Type.String({
  ref: 'SigningKeyStatus',
  minLength: 5,
  maxLength: 150,
})

export type SigningKeyStatus = Static<typeof SigningKeyStatusSchema>

export const SigningKeyStatusMessageSchema = Type.String({
  ref: 'SigningKeyStatusMessage',
  minLength: 0,
  maxLength: 512,
})

export type SigningKeyStatusMessage = Static<typeof SigningKeyStatusMessageSchema>

export const KeySigningKeySchema = Type.Object(
  {
    Name: Type.Optional(
      Type.Intersect([
        SigningKeyNameSchema,
        Type.Any({
          description:
            'A string used to identify a key-signing key (KSK). <code>Name</code> can include numbers, letters, and underscores (_). <code>Name</code> must be unique for each key-signing key in the same hosted zone.',
        }),
      ]),
    ),
    KmsArn: Type.Optional(
      Type.Intersect([
        SigningKeyStringSchema,
        Type.Any({
          description:
            '<p>The Amazon resource name (ARN) used to identify the customer managed key in Key Management Service (KMS). The <code>KmsArn</code> must be unique for each key-signing key (KSK) in a single hosted zone.</p> <p>You must configure the customer managed key as follows:</p> <dl> <dt>Status</dt> <dd> <p>Enabled</p> </dd> <dt>Key spec</dt> <dd> <p>ECC_NIST_P256</p> </dd> <dt>Key usage</dt> <dd> <p>Sign and verify</p> </dd> <dt>Key policy</dt> <dd> <p>The key policy must give permission for the following actions:</p> <ul> <li> <p>DescribeKey</p> </li> <li> <p>GetPublicKey</p> </li> <li> <p>Sign</p> </li> </ul> <p>The key policy must also include the Amazon Route 53 service in the principal for your account. Specify the following:</p> <ul> <li> <p> <code>"Service": "dnssec-route53.amazonaws.com"</code> </p> </li> </ul> </dd> </dl> <p>For more information about working with the customer managed key in KMS, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html">Key Management Service concepts</a>.</p>',
        }),
      ]),
    ),
    Flag: Type.Optional(
      Type.Intersect([
        SigningKeyIntegerSchema,
        Type.Any({
          description:
            'An integer that specifies how the key is used. For key-signing key (KSK), this value is always 257.',
        }),
      ]),
    ),
    SigningAlgorithmMnemonic: Type.Optional(
      Type.Intersect([
        SigningKeyStringSchema,
        Type.Any({
          description:
            'A string used to represent the signing algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.1">RFC-8624 Section 3.1</a>. ',
        }),
      ]),
    ),
    SigningAlgorithmType: Type.Optional(
      Type.Intersect([
        SigningKeyIntegerSchema,
        Type.Any({
          description:
            'An integer used to represent the signing algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.1">RFC-8624 Section 3.1</a>. ',
        }),
      ]),
    ),
    DigestAlgorithmMnemonic: Type.Optional(
      Type.Intersect([
        SigningKeyStringSchema,
        Type.Any({
          description:
            'A string used to represent the delegation signer digest algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.3">RFC-8624 Section 3.3</a>. ',
        }),
      ]),
    ),
    DigestAlgorithmType: Type.Optional(
      Type.Intersect([
        SigningKeyIntegerSchema,
        Type.Any({
          description:
            'An integer used to represent the delegation signer digest algorithm. This value must follow the guidelines provided by <a href="https://tools.ietf.org/html/rfc8624#section-3.3">RFC-8624 Section 3.3</a>.',
        }),
      ]),
    ),
    KeyTag: Type.Optional(
      Type.Intersect([
        SigningKeyTagSchema,
        Type.Any({
          description:
            'An integer used to identify the DNSSEC record for the domain name. The process used to calculate the value is described in <a href="https://tools.ietf.org/rfc/rfc4034.txt">RFC-4034 Appendix B</a>.',
        }),
      ]),
    ),
    DigestValue: Type.Optional(
      Type.Intersect([
        SigningKeyStringSchema,
        Type.Any({
          description:
            'A cryptographic digest of a DNSKEY resource record (RR). DNSKEY records are used to publish the public key that resolvers can use to verify DNSSEC signatures that are used to secure certain kinds of information provided by the DNS system.',
        }),
      ]),
    ),
    PublicKey: Type.Optional(
      Type.Intersect([
        SigningKeyStringSchema,
        Type.Any({
          description:
            'The public key, represented as a Base64 encoding, as required by <a href="https://tools.ietf.org/rfc/rfc4034.txt"> RFC-4034 Page 5</a>.',
        }),
      ]),
    ),
    DSRecord: Type.Optional(
      Type.Intersect([
        SigningKeyStringSchema,
        Type.Any({ description: 'A string that represents a delegation signer (DS) record.' }),
      ]),
    ),
    DNSKEYRecord: Type.Optional(
      Type.Intersect([
        SigningKeyStringSchema,
        Type.Any({ description: 'A string that represents a DNSKEY record.' }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        SigningKeyStatusSchema,
        Type.Any({
          description:
            '<p>A string that represents the current key-signing key (KSK) status.</p> <p>Status can have one of the following values:</p> <dl> <dt>ACTIVE</dt> <dd> <p>The KSK is being used for signing.</p> </dd> <dt>INACTIVE</dt> <dd> <p>The KSK is not being used for signing.</p> </dd> <dt>DELETING</dt> <dd> <p>The KSK is in the process of being deleted.</p> </dd> <dt>ACTION_NEEDED</dt> <dd> <p>There is a problem with the KSK that requires you to take action to resolve. For example, the customer managed key might have been deleted, or the permissions for the customer managed key might have been changed.</p> </dd> <dt>INTERNAL_FAILURE</dt> <dd> <p>There was an error during a request. Before you can continue to work with DNSSEC signing, including actions that involve this KSK, you must correct the problem. For example, you may need to activate or deactivate the KSK.</p> </dd> </dl>',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        SigningKeyStatusMessageSchema,
        Type.Any({
          description:
            'The status message provided for the following key-signing key (KSK) statuses: <code>ACTION_NEEDED</code> or <code>INTERNAL_FAILURE</code>. The status message includes information about what the problem might be and steps that you can take to correct the issue.',
        }),
      ]),
    ),
    CreatedDate: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({ description: 'The date when the key-signing key (KSK) was created.' }),
      ]),
    ),
    LastModifiedDate: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({ description: 'The last time that the key-signing key (KSK) was changed.' }),
      ]),
    ),
  },
  {
    ref: 'KeySigningKey',
    description:
      'A key-signing key (KSK) is a complex type that represents a public/private key pair. The private key is used to generate a digital signature for the zone signing key (ZSK). The public key is stored in the DNS and is used to authenticate the ZSK. A KSK is always associated with a hosted zone; it cannot exist by itself.',
  },
)

export type KeySigningKey = Static<typeof KeySigningKeySchema>

export const CreateKeySigningKeyResponseSchema = Type.Object(
  {
    ChangeInfo: ChangeInfoSchema,
    KeySigningKey: Type.Intersect([
      KeySigningKeySchema,
      Type.Any({ description: 'The key-signing key (KSK) that the request creates.' }),
    ]),
  },
  { ref: 'CreateKeySigningKeyResponse' },
)

export type CreateKeySigningKeyResponse = Static<typeof CreateKeySigningKeyResponseSchema>

export const InvalidArgumentSchema = Type.Any({ ref: 'InvalidArgument' })

export type InvalidArgument = Static<typeof InvalidArgumentSchema>

export const InvalidKeySigningKeyNameSchema = Type.Any({ ref: 'InvalidKeySigningKeyName' })

export type InvalidKeySigningKeyName = Static<typeof InvalidKeySigningKeyNameSchema>

export const KeySigningKeyAlreadyExistsSchema = Type.Any({ ref: 'KeySigningKeyAlreadyExists' })

export type KeySigningKeyAlreadyExists = Static<typeof KeySigningKeyAlreadyExistsSchema>

export const TooManyKeySigningKeysSchema = Type.Any({ ref: 'TooManyKeySigningKeys' })

export type TooManyKeySigningKeys = Static<typeof TooManyKeySigningKeysSchema>

export const QueryLoggingConfigIdSchema = Type.String({
  ref: 'QueryLoggingConfigId',
  minLength: 1,
  maxLength: 36,
})

export type QueryLoggingConfigId = Static<typeof QueryLoggingConfigIdSchema>

export const CloudWatchLogsLogGroupArnSchema = Type.String({ ref: 'CloudWatchLogsLogGroupArn' })

export type CloudWatchLogsLogGroupArn = Static<typeof CloudWatchLogsLogGroupArnSchema>

export const QueryLoggingConfigSchema = Type.Object(
  {
    Id: Type.Intersect([
      QueryLoggingConfigIdSchema,
      Type.Any({ description: 'The ID for a configuration for DNS query logging.' }),
    ]),
    HostedZoneId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the hosted zone that CloudWatch Logs is logging queries for. ',
      }),
    ]),
    CloudWatchLogsLogGroupArn: Type.Intersect([
      CloudWatchLogsLogGroupArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the CloudWatch Logs log group that Amazon Route 53 is publishing logs to.',
      }),
    ]),
  },
  {
    ref: 'QueryLoggingConfig',
    description:
      'A complex type that contains information about a configuration for DNS query logging.',
  },
)

export type QueryLoggingConfig = Static<typeof QueryLoggingConfigSchema>

export const CreateQueryLoggingConfigResponseSchema = Type.Object(
  {
    QueryLoggingConfig: Type.Intersect([
      QueryLoggingConfigSchema,
      Type.Any({
        description:
          'A complex type that contains the ID for a query logging configuration, the ID of the hosted zone that you want to log queries for, and the ARN for the log group that you want Amazon Route 53 to send query logs to.',
      }),
    ]),
  },
  { ref: 'CreateQueryLoggingConfigResponse' },
)

export type CreateQueryLoggingConfigResponse = Static<typeof CreateQueryLoggingConfigResponseSchema>

export const NoSuchCloudWatchLogsLogGroupSchema = Type.Any({ ref: 'NoSuchCloudWatchLogsLogGroup' })

export type NoSuchCloudWatchLogsLogGroup = Static<typeof NoSuchCloudWatchLogsLogGroupSchema>

export const QueryLoggingConfigAlreadyExistsSchema = Type.Any({
  ref: 'QueryLoggingConfigAlreadyExists',
})

export type QueryLoggingConfigAlreadyExists = Static<typeof QueryLoggingConfigAlreadyExistsSchema>

export const InsufficientCloudWatchLogsResourcePolicySchema = Type.Any({
  ref: 'InsufficientCloudWatchLogsResourcePolicy',
})

export type InsufficientCloudWatchLogsResourcePolicy = Static<
  typeof InsufficientCloudWatchLogsResourcePolicySchema
>

export const CreateReusableDelegationSetResponseSchema = Type.Object(
  {
    DelegationSet: Type.Intersect([
      DelegationSetSchema,
      Type.Any({ description: 'A complex type that contains name server information.' }),
    ]),
  },
  { ref: 'CreateReusableDelegationSetResponse' },
)

export type CreateReusableDelegationSetResponse = Static<
  typeof CreateReusableDelegationSetResponseSchema
>

export const DelegationSetAlreadyCreatedSchema = Type.Any({ ref: 'DelegationSetAlreadyCreated' })

export type DelegationSetAlreadyCreated = Static<typeof DelegationSetAlreadyCreatedSchema>

export const HostedZoneNotFoundSchema = Type.Any({ ref: 'HostedZoneNotFound' })

export type HostedZoneNotFound = Static<typeof HostedZoneNotFoundSchema>

export const DelegationSetAlreadyReusableSchema = Type.Any({ ref: 'DelegationSetAlreadyReusable' })

export type DelegationSetAlreadyReusable = Static<typeof DelegationSetAlreadyReusableSchema>

export const TrafficPolicyIdSchema = Type.String({
  ref: 'TrafficPolicyId',
  minLength: 1,
  maxLength: 36,
})

export type TrafficPolicyId = Static<typeof TrafficPolicyIdSchema>

export const TrafficPolicyVersionSchema = Type.Integer({
  ref: 'TrafficPolicyVersion',
  minimum: 1,
  maximum: 1000,
})

export type TrafficPolicyVersion = Static<typeof TrafficPolicyVersionSchema>

export const TrafficPolicyNameSchema = Type.String({ ref: 'TrafficPolicyName', maxLength: 512 })

export type TrafficPolicyName = Static<typeof TrafficPolicyNameSchema>

export const TrafficPolicyDocumentSchema = Type.String({
  ref: 'TrafficPolicyDocument',
  maxLength: 102400,
})

export type TrafficPolicyDocument = Static<typeof TrafficPolicyDocumentSchema>

export const TrafficPolicyCommentSchema = Type.String({
  ref: 'TrafficPolicyComment',
  maxLength: 1024,
})

export type TrafficPolicyComment = Static<typeof TrafficPolicyCommentSchema>

export const TrafficPolicySchema = Type.Object(
  {
    Id: Type.Intersect([
      TrafficPolicyIdSchema,
      Type.Any({
        description:
          'The ID that Amazon Route 53 assigned to a traffic policy when you created it.',
      }),
    ]),
    Version: Type.Intersect([
      TrafficPolicyVersionSchema,
      Type.Any({
        description:
          'The version number that Amazon Route 53 assigns to a traffic policy. For a new traffic policy, the value of <code>Version</code> is always 1.',
      }),
    ]),
    Name: Type.Intersect([
      TrafficPolicyNameSchema,
      Type.Any({ description: 'The name that you specified when you created the traffic policy.' }),
    ]),
    Type: Type.Intersect([
      RRTypeSchema,
      Type.Any({
        description:
          'The DNS type of the resource record sets that Amazon Route 53 creates when you use a traffic policy to create a traffic policy instance.',
      }),
    ]),
    Document: Type.Intersect([
      TrafficPolicyDocumentSchema,
      Type.Any({
        description:
          'The definition of a traffic policy in JSON format. You specify the JSON document to use for a new traffic policy in the <code>CreateTrafficPolicy</code> request. For more information about the JSON format, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/api-policies-traffic-policy-document-format.html">Traffic Policy Document Format</a>.',
      }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        TrafficPolicyCommentSchema,
        Type.Any({
          description:
            'The comment that you specify in the <code>CreateTrafficPolicy</code> request, if any.',
        }),
      ]),
    ),
  },
  {
    ref: 'TrafficPolicy',
    description: 'A complex type that contains settings for a traffic policy.',
  },
)

export type TrafficPolicy = Static<typeof TrafficPolicySchema>

export const CreateTrafficPolicyResponseSchema = Type.Object(
  {
    TrafficPolicy: Type.Intersect([
      TrafficPolicySchema,
      Type.Any({
        description: 'A complex type that contains settings for the new traffic policy.',
      }),
    ]),
  },
  {
    ref: 'CreateTrafficPolicyResponse',
    description:
      'A complex type that contains the response information for the <code>CreateTrafficPolicy</code> request.',
  },
)

export type CreateTrafficPolicyResponse = Static<typeof CreateTrafficPolicyResponseSchema>

export const TooManyTrafficPoliciesSchema = Type.Any({ ref: 'TooManyTrafficPolicies' })

export type TooManyTrafficPolicies = Static<typeof TooManyTrafficPoliciesSchema>

export const TrafficPolicyAlreadyExistsSchema = Type.Any({ ref: 'TrafficPolicyAlreadyExists' })

export type TrafficPolicyAlreadyExists = Static<typeof TrafficPolicyAlreadyExistsSchema>

export const InvalidTrafficPolicyDocumentSchema = Type.Any({ ref: 'InvalidTrafficPolicyDocument' })

export type InvalidTrafficPolicyDocument = Static<typeof InvalidTrafficPolicyDocumentSchema>

export const TrafficPolicyInstanceStateSchema = Type.String({ ref: 'TrafficPolicyInstanceState' })

export type TrafficPolicyInstanceState = Static<typeof TrafficPolicyInstanceStateSchema>

export const MessageSchema = Type.String({ ref: 'Message', maxLength: 1024 })

export type Message = Static<typeof MessageSchema>

export const TrafficPolicyInstanceSchema = Type.Object(
  {
    Id: Type.Intersect([
      TrafficPolicyInstanceIdSchema,
      Type.Any({
        description: 'The ID that Amazon Route 53 assigned to the new traffic policy instance.',
      }),
    ]),
    HostedZoneId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the hosted zone that Amazon Route 53 created resource record sets in.',
      }),
    ]),
    Name: Type.Intersect([
      DNSNameSchema,
      Type.Any({
        description:
          'The DNS name, such as www.example.com, for which Amazon Route 53 responds to queries by using the resource record sets that are associated with this traffic policy instance. ',
      }),
    ]),
    TTL: Type.Intersect([
      TTLSchema,
      Type.Any({
        description:
          'The TTL that Amazon Route 53 assigned to all of the resource record sets that it created in the specified hosted zone.',
      }),
    ]),
    State: Type.Intersect([
      TrafficPolicyInstanceStateSchema,
      Type.Any({
        description:
          "<p>The value of <code>State</code> is one of the following values:</p> <dl> <dt>Applied</dt> <dd> <p>Amazon Route 53 has finished creating resource record sets, and changes have propagated to all Route 53 edge locations.</p> </dd> <dt>Creating</dt> <dd> <p>Route 53 is creating the resource record sets. Use <code>GetTrafficPolicyInstance</code> to confirm that the <code>CreateTrafficPolicyInstance</code> request completed successfully.</p> </dd> <dt>Failed</dt> <dd> <p>Route 53 wasn't able to create or update the resource record sets. When the value of <code>State</code> is <code>Failed</code>, see <code>Message</code> for an explanation of what caused the request to fail.</p> </dd> </dl>",
      }),
    ]),
    Message: Type.Intersect([
      MessageSchema,
      Type.Any({
        description:
          'If <code>State</code> is <code>Failed</code>, an explanation of the reason for the failure. If <code>State</code> is another value, <code>Message</code> is empty.',
      }),
    ]),
    TrafficPolicyId: Type.Intersect([
      TrafficPolicyIdSchema,
      Type.Any({
        description:
          'The ID of the traffic policy that Amazon Route 53 used to create resource record sets in the specified hosted zone.',
      }),
    ]),
    TrafficPolicyVersion: Type.Intersect([
      TrafficPolicyVersionSchema,
      Type.Any({
        description:
          'The version of the traffic policy that Amazon Route 53 used to create resource record sets in the specified hosted zone.',
      }),
    ]),
    TrafficPolicyType: Type.Intersect([
      RRTypeSchema,
      Type.Any({
        description:
          'The DNS type that Amazon Route 53 assigned to all of the resource record sets that it created for this traffic policy instance. ',
      }),
    ]),
  },
  {
    ref: 'TrafficPolicyInstance',
    description: 'A complex type that contains settings for the new traffic policy instance.',
  },
)

export type TrafficPolicyInstance = Static<typeof TrafficPolicyInstanceSchema>

export const CreateTrafficPolicyInstanceResponseSchema = Type.Object(
  {
    TrafficPolicyInstance: Type.Intersect([
      TrafficPolicyInstanceSchema,
      Type.Any({
        description: 'A complex type that contains settings for the new traffic policy instance.',
      }),
    ]),
  },
  {
    ref: 'CreateTrafficPolicyInstanceResponse',
    description:
      'A complex type that contains the response information for the <code>CreateTrafficPolicyInstance</code> request.',
  },
)

export type CreateTrafficPolicyInstanceResponse = Static<
  typeof CreateTrafficPolicyInstanceResponseSchema
>

export const TooManyTrafficPolicyInstancesSchema = Type.Any({
  ref: 'TooManyTrafficPolicyInstances',
})

export type TooManyTrafficPolicyInstances = Static<typeof TooManyTrafficPolicyInstancesSchema>

export const NoSuchTrafficPolicySchema = Type.Any({ ref: 'NoSuchTrafficPolicy' })

export type NoSuchTrafficPolicy = Static<typeof NoSuchTrafficPolicySchema>

export const TrafficPolicyInstanceAlreadyExistsSchema = Type.Any({
  ref: 'TrafficPolicyInstanceAlreadyExists',
})

export type TrafficPolicyInstanceAlreadyExists = Static<
  typeof TrafficPolicyInstanceAlreadyExistsSchema
>

export const CreateTrafficPolicyVersionResponseSchema = Type.Object(
  {
    TrafficPolicy: Type.Intersect([
      TrafficPolicySchema,
      Type.Any({
        description:
          'A complex type that contains settings for the new version of the traffic policy.',
      }),
    ]),
  },
  {
    ref: 'CreateTrafficPolicyVersionResponse',
    description:
      'A complex type that contains the response information for the <code>CreateTrafficPolicyVersion</code> request.',
  },
)

export type CreateTrafficPolicyVersionResponse = Static<
  typeof CreateTrafficPolicyVersionResponseSchema
>

export const TooManyTrafficPolicyVersionsForCurrentPolicySchema = Type.Any({
  ref: 'TooManyTrafficPolicyVersionsForCurrentPolicy',
})

export type TooManyTrafficPolicyVersionsForCurrentPolicy = Static<
  typeof TooManyTrafficPolicyVersionsForCurrentPolicySchema
>

export const CreateVPCAssociationAuthorizationResponseSchema = Type.Object(
  {
    HostedZoneId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the hosted zone that you authorized associating a VPC with.',
      }),
    ]),
    VPC: Type.Intersect([
      VPCSchema,
      Type.Any({ description: 'The VPC that you authorized associating with a hosted zone.' }),
    ]),
  },
  {
    ref: 'CreateVPCAssociationAuthorizationResponse',
    description:
      'A complex type that contains the response information from a <code>CreateVPCAssociationAuthorization</code> request.',
  },
)

export type CreateVPCAssociationAuthorizationResponse = Static<
  typeof CreateVPCAssociationAuthorizationResponseSchema
>

export const TooManyVPCAssociationAuthorizationsSchema = Type.Any({
  ref: 'TooManyVPCAssociationAuthorizations',
})

export type TooManyVPCAssociationAuthorizations = Static<
  typeof TooManyVPCAssociationAuthorizationsSchema
>

export const DeactivateKeySigningKeyResponseSchema = Type.Object(
  { ChangeInfo: ChangeInfoSchema },
  { ref: 'DeactivateKeySigningKeyResponse' },
)

export type DeactivateKeySigningKeyResponse = Static<typeof DeactivateKeySigningKeyResponseSchema>

export const KeySigningKeyInUseSchema = Type.Any({ ref: 'KeySigningKeyInUse' })

export type KeySigningKeyInUse = Static<typeof KeySigningKeyInUseSchema>

export const KeySigningKeyInParentDSRecordSchema = Type.Any({
  ref: 'KeySigningKeyInParentDSRecord',
})

export type KeySigningKeyInParentDSRecord = Static<typeof KeySigningKeyInParentDSRecordSchema>

export const DeleteCidrCollectionResponseSchema = Type.Object(
  {},
  { ref: 'DeleteCidrCollectionResponse' },
)

export type DeleteCidrCollectionResponse = Static<typeof DeleteCidrCollectionResponseSchema>

export const CidrCollectionInUseExceptionSchema = Type.Any({ ref: 'CidrCollectionInUseException' })

export type CidrCollectionInUseException = Static<typeof CidrCollectionInUseExceptionSchema>

export const DeleteHealthCheckResponseSchema = Type.Object(
  {},
  { ref: 'DeleteHealthCheckResponse', description: 'An empty element.' },
)

export type DeleteHealthCheckResponse = Static<typeof DeleteHealthCheckResponseSchema>

export const HealthCheckInUseSchema = Type.Any({ ref: 'HealthCheckInUse' })

export type HealthCheckInUse = Static<typeof HealthCheckInUseSchema>

export const DeleteHostedZoneResponseSchema = Type.Object(
  {
    ChangeInfo: Type.Intersect([
      ChangeInfoSchema,
      Type.Any({
        description:
          'A complex type that contains the ID, the status, and the date and time of a request to delete a hosted zone.',
      }),
    ]),
  },
  {
    ref: 'DeleteHostedZoneResponse',
    description:
      'A complex type that contains the response to a <code>DeleteHostedZone</code> request.',
  },
)

export type DeleteHostedZoneResponse = Static<typeof DeleteHostedZoneResponseSchema>

export const HostedZoneNotEmptySchema = Type.Any({ ref: 'HostedZoneNotEmpty' })

export type HostedZoneNotEmpty = Static<typeof HostedZoneNotEmptySchema>

export const DeleteKeySigningKeyResponseSchema = Type.Object(
  { ChangeInfo: ChangeInfoSchema },
  { ref: 'DeleteKeySigningKeyResponse' },
)

export type DeleteKeySigningKeyResponse = Static<typeof DeleteKeySigningKeyResponseSchema>

export const DeleteQueryLoggingConfigResponseSchema = Type.Object(
  {},
  { ref: 'DeleteQueryLoggingConfigResponse' },
)

export type DeleteQueryLoggingConfigResponse = Static<typeof DeleteQueryLoggingConfigResponseSchema>

export const NoSuchQueryLoggingConfigSchema = Type.Any({ ref: 'NoSuchQueryLoggingConfig' })

export type NoSuchQueryLoggingConfig = Static<typeof NoSuchQueryLoggingConfigSchema>

export const DeleteReusableDelegationSetResponseSchema = Type.Object(
  {},
  { ref: 'DeleteReusableDelegationSetResponse', description: 'An empty element.' },
)

export type DeleteReusableDelegationSetResponse = Static<
  typeof DeleteReusableDelegationSetResponseSchema
>

export const DelegationSetInUseSchema = Type.Any({ ref: 'DelegationSetInUse' })

export type DelegationSetInUse = Static<typeof DelegationSetInUseSchema>

export const DeleteTrafficPolicyResponseSchema = Type.Object(
  {},
  { ref: 'DeleteTrafficPolicyResponse', description: 'An empty element.' },
)

export type DeleteTrafficPolicyResponse = Static<typeof DeleteTrafficPolicyResponseSchema>

export const TrafficPolicyInUseSchema = Type.Any({ ref: 'TrafficPolicyInUse' })

export type TrafficPolicyInUse = Static<typeof TrafficPolicyInUseSchema>

export const DeleteTrafficPolicyInstanceResponseSchema = Type.Object(
  {},
  { ref: 'DeleteTrafficPolicyInstanceResponse', description: 'An empty element.' },
)

export type DeleteTrafficPolicyInstanceResponse = Static<
  typeof DeleteTrafficPolicyInstanceResponseSchema
>

export const NoSuchTrafficPolicyInstanceSchema = Type.Any({ ref: 'NoSuchTrafficPolicyInstance' })

export type NoSuchTrafficPolicyInstance = Static<typeof NoSuchTrafficPolicyInstanceSchema>

export const DeleteVPCAssociationAuthorizationResponseSchema = Type.Object(
  {},
  {
    ref: 'DeleteVPCAssociationAuthorizationResponse',
    description: 'Empty response for the request.',
  },
)

export type DeleteVPCAssociationAuthorizationResponse = Static<
  typeof DeleteVPCAssociationAuthorizationResponseSchema
>

export const VPCAssociationAuthorizationNotFoundSchema = Type.Any({
  ref: 'VPCAssociationAuthorizationNotFound',
})

export type VPCAssociationAuthorizationNotFound = Static<
  typeof VPCAssociationAuthorizationNotFoundSchema
>

export const DisableHostedZoneDNSSECResponseSchema = Type.Object(
  { ChangeInfo: ChangeInfoSchema },
  { ref: 'DisableHostedZoneDNSSECResponse' },
)

export type DisableHostedZoneDNSSECResponse = Static<typeof DisableHostedZoneDNSSECResponseSchema>

export const DNSSECNotFoundSchema = Type.Any({ ref: 'DNSSECNotFound' })

export type DNSSECNotFound = Static<typeof DNSSECNotFoundSchema>

export const DisassociateVPCFromHostedZoneResponseSchema = Type.Object(
  {
    ChangeInfo: Type.Intersect([
      ChangeInfoSchema,
      Type.Any({
        description:
          'A complex type that describes the changes made to the specified private hosted zone.',
      }),
    ]),
  },
  {
    ref: 'DisassociateVPCFromHostedZoneResponse',
    description:
      'A complex type that contains the response information for the disassociate request.',
  },
)

export type DisassociateVPCFromHostedZoneResponse = Static<
  typeof DisassociateVPCFromHostedZoneResponseSchema
>

export const VPCAssociationNotFoundSchema = Type.Any({ ref: 'VPCAssociationNotFound' })

export type VPCAssociationNotFound = Static<typeof VPCAssociationNotFoundSchema>

export const LastVPCAssociationSchema = Type.Any({ ref: 'LastVPCAssociation' })

export type LastVPCAssociation = Static<typeof LastVPCAssociationSchema>

export const EnableHostedZoneDNSSECResponseSchema = Type.Object(
  { ChangeInfo: ChangeInfoSchema },
  { ref: 'EnableHostedZoneDNSSECResponse' },
)

export type EnableHostedZoneDNSSECResponse = Static<typeof EnableHostedZoneDNSSECResponseSchema>

export const KeySigningKeyWithActiveStatusNotFoundSchema = Type.Any({
  ref: 'KeySigningKeyWithActiveStatusNotFound',
})

export type KeySigningKeyWithActiveStatusNotFound = Static<
  typeof KeySigningKeyWithActiveStatusNotFoundSchema
>

export const HostedZonePartiallyDelegatedSchema = Type.Any({ ref: 'HostedZonePartiallyDelegated' })

export type HostedZonePartiallyDelegated = Static<typeof HostedZonePartiallyDelegatedSchema>

export const AccountLimitTypeSchema = Type.Union(
  [
    Type.Literal('MAX_HEALTH_CHECKS_BY_OWNER'),
    Type.Literal('MAX_HOSTED_ZONES_BY_OWNER'),
    Type.Literal('MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER'),
    Type.Literal('MAX_REUSABLE_DELEGATION_SETS_BY_OWNER'),
    Type.Literal('MAX_TRAFFIC_POLICIES_BY_OWNER'),
  ],
  { ref: 'AccountLimitType' },
)

export type AccountLimitType = Static<typeof AccountLimitTypeSchema>

export const LimitValueSchema = Type.Integer({ ref: 'LimitValue', minimum: 1 })

export type LimitValue = Static<typeof LimitValueSchema>

export const AccountLimitSchema = Type.Object(
  {
    Type: Type.Intersect([
      AccountLimitTypeSchema,
      Type.Any({
        description:
          '<p>The limit that you requested. Valid values include the following:</p> <ul> <li> <p> <b>MAX_HEALTH_CHECKS_BY_OWNER</b>: The maximum number of health checks that you can create using the current account.</p> </li> <li> <p> <b>MAX_HOSTED_ZONES_BY_OWNER</b>: The maximum number of hosted zones that you can create using the current account.</p> </li> <li> <p> <b>MAX_REUSABLE_DELEGATION_SETS_BY_OWNER</b>: The maximum number of reusable delegation sets that you can create using the current account.</p> </li> <li> <p> <b>MAX_TRAFFIC_POLICIES_BY_OWNER</b>: The maximum number of traffic policies that you can create using the current account.</p> </li> <li> <p> <b>MAX_TRAFFIC_POLICY_INSTANCES_BY_OWNER</b>: The maximum number of traffic policy instances that you can create using the current account. (Traffic policy instances are referred to as traffic flow policy records in the Amazon Route 53 console.)</p> </li> </ul>',
      }),
    ]),
    Value: Type.Intersect([
      LimitValueSchema,
      Type.Any({
        description:
          'The current value for the limit that is specified by <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AccountLimit.html#Route53-Type-AccountLimit-Type">Type</a>.',
      }),
    ]),
  },
  {
    ref: 'AccountLimit',
    description:
      'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
  },
)

export type AccountLimit = Static<typeof AccountLimitSchema>

export const UsageCountSchema = Type.Integer({ ref: 'UsageCount', minimum: 0 })

export type UsageCount = Static<typeof UsageCountSchema>

export const GetAccountLimitResponseSchema = Type.Object(
  {
    Limit: Type.Intersect([
      AccountLimitSchema,
      Type.Any({
        description:
          'The current setting for the specified limit. For example, if you specified <code>MAX_HEALTH_CHECKS_BY_OWNER</code> for the value of <code>Type</code> in the request, the value of <code>Limit</code> is the maximum number of health checks that you can create using the current account.',
      }),
    ]),
    Count: Type.Intersect([
      UsageCountSchema,
      Type.Any({
        description:
          'The current number of entities that you have created of the specified type. For example, if you specified <code>MAX_HEALTH_CHECKS_BY_OWNER</code> for the value of <code>Type</code> in the request, the value of <code>Count</code> is the current number of health checks that you have created using the current account.',
      }),
    ]),
  },
  {
    ref: 'GetAccountLimitResponse',
    description: 'A complex type that contains the requested limit. ',
  },
)

export type GetAccountLimitResponse = Static<typeof GetAccountLimitResponseSchema>

export const GetChangeResponseSchema = Type.Object(
  {
    ChangeInfo: Type.Intersect([
      ChangeInfoSchema,
      Type.Any({
        description: 'A complex type that contains information about the specified change batch.',
      }),
    ]),
  },
  {
    ref: 'GetChangeResponse',
    description: 'A complex type that contains the <code>ChangeInfo</code> element.',
  },
)

export type GetChangeResponse = Static<typeof GetChangeResponseSchema>

export const NoSuchChangeSchema = Type.Any({ ref: 'NoSuchChange' })

export type NoSuchChange = Static<typeof NoSuchChangeSchema>

export const IPAddressCidrSchema = Type.String({ ref: 'IPAddressCidr' })

export type IPAddressCidr = Static<typeof IPAddressCidrSchema>

export const CheckerIpRangesSchema = Type.Array(IPAddressCidrSchema, { ref: 'CheckerIpRanges' })

export type CheckerIpRanges = Static<typeof CheckerIpRangesSchema>

export const GetCheckerIpRangesResponseSchema = Type.Object(
  {
    CheckerIpRanges: Type.Intersect([
      CheckerIpRangesSchema,
      Type.Any({
        description:
          'A complex type that contains sorted list of IP ranges in CIDR format for Amazon Route 53 health checkers.',
      }),
    ]),
  },
  {
    ref: 'GetCheckerIpRangesResponse',
    description: 'A complex type that contains the <code>CheckerIpRanges</code> element.',
  },
)

export type GetCheckerIpRangesResponse = Static<typeof GetCheckerIpRangesResponseSchema>

export const ServeSignatureSchema = Type.String({
  ref: 'ServeSignature',
  minLength: 1,
  maxLength: 1024,
})

export type ServeSignature = Static<typeof ServeSignatureSchema>

export const DNSSECStatusSchema = Type.Object(
  {
    ServeSignature: Type.Optional(
      Type.Intersect([
        ServeSignatureSchema,
        Type.Any({
          description:
            '<p>A string that represents the current hosted zone signing status.</p> <p>Status can have one of the following values:</p> <dl> <dt>SIGNING</dt> <dd> <p>DNSSEC signing is enabled for the hosted zone.</p> </dd> <dt>NOT_SIGNING</dt> <dd> <p>DNSSEC signing is not enabled for the hosted zone.</p> </dd> <dt>DELETING</dt> <dd> <p>DNSSEC signing is in the process of being removed for the hosted zone.</p> </dd> <dt>ACTION_NEEDED</dt> <dd> <p>There is a problem with signing in the hosted zone that requires you to take action to resolve. For example, the customer managed key might have been deleted, or the permissions for the customer managed key might have been changed.</p> </dd> <dt>INTERNAL_FAILURE</dt> <dd> <p>There was an error during a request. Before you can continue to work with DNSSEC signing, including with key-signing keys (KSKs), you must correct the problem by enabling or disabling DNSSEC signing for the hosted zone.</p> </dd> </dl>',
        }),
      ]),
    ),
    StatusMessage: Type.Optional(
      Type.Intersect([
        SigningKeyStatusMessageSchema,
        Type.Any({
          description:
            'The status message provided for the following DNSSEC signing status: <code>INTERNAL_FAILURE</code>. The status message includes information about what the problem might be and steps that you can take to correct the issue.',
        }),
      ]),
    ),
  },
  { ref: 'DNSSECStatus', description: 'A string repesenting the status of DNSSEC signing.' },
)

export type DNSSECStatus = Static<typeof DNSSECStatusSchema>

export const KeySigningKeysSchema = Type.Array(KeySigningKeySchema, { ref: 'KeySigningKeys' })

export type KeySigningKeys = Static<typeof KeySigningKeysSchema>

export const GetDNSSECResponseSchema = Type.Object(
  {
    Status: Type.Intersect([
      DNSSECStatusSchema,
      Type.Any({ description: 'A string repesenting the status of DNSSEC.' }),
    ]),
    KeySigningKeys: Type.Intersect([
      KeySigningKeysSchema,
      Type.Any({ description: 'The key-signing keys (KSKs) in your account.' }),
    ]),
  },
  { ref: 'GetDNSSECResponse' },
)

export type GetDNSSECResponse = Static<typeof GetDNSSECResponseSchema>

export const GeoLocationContinentNameSchema = Type.String({
  ref: 'GeoLocationContinentName',
  minLength: 1,
  maxLength: 32,
})

export type GeoLocationContinentName = Static<typeof GeoLocationContinentNameSchema>

export const GeoLocationCountryNameSchema = Type.String({
  ref: 'GeoLocationCountryName',
  minLength: 1,
  maxLength: 64,
})

export type GeoLocationCountryName = Static<typeof GeoLocationCountryNameSchema>

export const GeoLocationSubdivisionNameSchema = Type.String({
  ref: 'GeoLocationSubdivisionName',
  minLength: 1,
  maxLength: 64,
})

export type GeoLocationSubdivisionName = Static<typeof GeoLocationSubdivisionNameSchema>

export const GeoLocationDetailsSchema = Type.Object(
  {
    ContinentCode: Type.Optional(
      Type.Intersect([
        GeoLocationContinentCodeSchema,
        Type.Any({ description: 'The two-letter code for the continent.' }),
      ]),
    ),
    ContinentName: Type.Optional(
      Type.Intersect([
        GeoLocationContinentNameSchema,
        Type.Any({ description: 'The full name of the continent.' }),
      ]),
    ),
    CountryCode: Type.Optional(
      Type.Intersect([
        GeoLocationCountryCodeSchema,
        Type.Any({ description: 'The two-letter code for the country.' }),
      ]),
    ),
    CountryName: Type.Optional(
      Type.Intersect([
        GeoLocationCountryNameSchema,
        Type.Any({ description: 'The name of the country.' }),
      ]),
    ),
    SubdivisionCode: Type.Optional(
      Type.Intersect([
        GeoLocationSubdivisionCodeSchema,
        Type.Any({
          description:
            'The code for the subdivision, such as a particular state within the United States. For a list of US state abbreviations, see <a href="https://pe.usps.com/text/pub28/28apb.htm">Appendix B: Two–Letter State and Possession Abbreviations</a> on the United States Postal Service website. For a list of all supported subdivision codes, use the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListGeoLocations.html">ListGeoLocations</a> API.',
        }),
      ]),
    ),
    SubdivisionName: Type.Optional(
      Type.Intersect([
        GeoLocationSubdivisionNameSchema,
        Type.Any({
          description:
            'The full name of the subdivision. Route 53 currently supports only states in the United States.',
        }),
      ]),
    ),
  },
  {
    ref: 'GeoLocationDetails',
    description:
      'A complex type that contains the codes and full continent, country, and subdivision names for the specified <code>geolocation</code> code.',
  },
)

export type GeoLocationDetails = Static<typeof GeoLocationDetailsSchema>

export const GetGeoLocationResponseSchema = Type.Object(
  {
    GeoLocationDetails: Type.Intersect([
      GeoLocationDetailsSchema,
      Type.Any({
        description:
          'A complex type that contains the codes and full continent, country, and subdivision names for the specified geolocation code.',
      }),
    ]),
  },
  {
    ref: 'GetGeoLocationResponse',
    description:
      'A complex type that contains the response information for the specified geolocation code.',
  },
)

export type GetGeoLocationResponse = Static<typeof GetGeoLocationResponseSchema>

export const NoSuchGeoLocationSchema = Type.Any({ ref: 'NoSuchGeoLocation' })

export type NoSuchGeoLocation = Static<typeof NoSuchGeoLocationSchema>

export const GetHealthCheckResponseSchema = Type.Object(
  {
    HealthCheck: Type.Intersect([
      HealthCheckSchema,
      Type.Any({
        description:
          'A complex type that contains information about one health check that is associated with the current Amazon Web Services account.',
      }),
    ]),
  },
  {
    ref: 'GetHealthCheckResponse',
    description:
      'A complex type that contains the response to a <code>GetHealthCheck</code> request.',
  },
)

export type GetHealthCheckResponse = Static<typeof GetHealthCheckResponseSchema>

export const IncompatibleVersionSchema = Type.Any({ ref: 'IncompatibleVersion' })

export type IncompatibleVersion = Static<typeof IncompatibleVersionSchema>

export const HealthCheckCountSchema = Type.Integer({ ref: 'HealthCheckCount' })

export type HealthCheckCount = Static<typeof HealthCheckCountSchema>

export const GetHealthCheckCountResponseSchema = Type.Object(
  {
    HealthCheckCount: Type.Intersect([
      HealthCheckCountSchema,
      Type.Any({
        description:
          'The number of health checks associated with the current Amazon Web Services account.',
      }),
    ]),
  },
  {
    ref: 'GetHealthCheckCountResponse',
    description:
      'A complex type that contains the response to a <code>GetHealthCheckCount</code> request.',
  },
)

export type GetHealthCheckCountResponse = Static<typeof GetHealthCheckCountResponseSchema>

export const StatusSchema = Type.String({ ref: 'Status' })

export type Status = Static<typeof StatusSchema>

export const StatusReportSchema = Type.Object(
  {
    Status: Type.Optional(
      Type.Intersect([
        StatusSchema,
        Type.Any({
          description:
            'A description of the status of the health check endpoint as reported by one of the Amazon Route 53 health checkers.',
        }),
      ]),
    ),
    CheckedTime: Type.Optional(
      Type.Intersect([
        TimeStampSchema,
        Type.Any({
          description:
            'The date and time that the health checker performed the health check in <a href="https://en.wikipedia.org/wiki/ISO_8601">ISO 8601 format</a> and Coordinated Universal Time (UTC). For example, the value <code>2017-03-27T17:48:16.751Z</code> represents March 27, 2017 at 17:48:16.751 UTC.',
        }),
      ]),
    ),
  },
  {
    ref: 'StatusReport',
    description:
      'A complex type that contains the status that one Amazon Route 53 health checker reports and the time of the health check.',
  },
)

export type StatusReport = Static<typeof StatusReportSchema>

export const HealthCheckObservationSchema = Type.Object(
  {
    Region: Type.Optional(
      Type.Intersect([
        HealthCheckRegionSchema,
        Type.Any({
          description:
            'The region of the Amazon Route 53 health checker that provided the status in <code>StatusReport</code>.',
        }),
      ]),
    ),
    IPAddress: Type.Optional(
      Type.Intersect([
        IPAddressSchema,
        Type.Any({
          description:
            'The IP address of the Amazon Route 53 health checker that provided the failure reason in <code>StatusReport</code>.',
        }),
      ]),
    ),
    StatusReport: Type.Optional(
      Type.Intersect([
        StatusReportSchema,
        Type.Any({
          description:
            'A complex type that contains the last failure reason as reported by one Amazon Route 53 health checker and the time of the failed health check.',
        }),
      ]),
    ),
  },
  {
    ref: 'HealthCheckObservation',
    description:
      'A complex type that contains the last failure reason as reported by one Amazon Route 53 health checker.',
  },
)

export type HealthCheckObservation = Static<typeof HealthCheckObservationSchema>

export const HealthCheckObservationsSchema = Type.Array(
  Type.Intersect([HealthCheckObservationSchema, Type.Any()]),
  { ref: 'HealthCheckObservations' },
)

export type HealthCheckObservations = Static<typeof HealthCheckObservationsSchema>

export const GetHealthCheckLastFailureReasonResponseSchema = Type.Object(
  {
    HealthCheckObservations: Type.Intersect([
      HealthCheckObservationsSchema,
      Type.Any({
        description:
          'A list that contains one <code>Observation</code> element for each Amazon Route 53 health checker that is reporting a last failure reason. ',
      }),
    ]),
  },
  {
    ref: 'GetHealthCheckLastFailureReasonResponse',
    description:
      'A complex type that contains the response to a <code>GetHealthCheckLastFailureReason</code> request.',
  },
)

export type GetHealthCheckLastFailureReasonResponse = Static<
  typeof GetHealthCheckLastFailureReasonResponseSchema
>

export const GetHealthCheckStatusResponseSchema = Type.Object(
  {
    HealthCheckObservations: Type.Intersect([
      HealthCheckObservationsSchema,
      Type.Any({
        description:
          'A list that contains one <code>HealthCheckObservation</code> element for each Amazon Route 53 health checker that is reporting a status about the health check endpoint.',
      }),
    ]),
  },
  {
    ref: 'GetHealthCheckStatusResponse',
    description:
      'A complex type that contains the response to a <code>GetHealthCheck</code> request.',
  },
)

export type GetHealthCheckStatusResponse = Static<typeof GetHealthCheckStatusResponseSchema>

export const VPCsSchema = Type.Array(Type.Intersect([VPCSchema, Type.Any()]), {
  ref: 'VPCs',
  minItems: 1,
  description: '(Private hosted zones only) A list of <code>VPC</code> elements.',
})

export type VPCs = Static<typeof VPCsSchema>

export const GetHostedZoneResponseSchema = Type.Object(
  {
    HostedZone: Type.Intersect([
      HostedZoneSchema,
      Type.Any({
        description:
          'A complex type that contains general information about the specified hosted zone.',
      }),
    ]),
    DelegationSet: Type.Optional(
      Type.Intersect([
        DelegationSetSchema,
        Type.Any({
          description:
            'A complex type that lists the Amazon Route 53 name servers for the specified hosted zone.',
        }),
      ]),
    ),
    VPCs: Type.Optional(
      Type.Intersect([
        VPCsSchema,
        Type.Any({
          description:
            'A complex type that contains information about the VPCs that are associated with the specified hosted zone.',
        }),
      ]),
    ),
  },
  {
    ref: 'GetHostedZoneResponse',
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
  },
)

export type GetHostedZoneResponse = Static<typeof GetHostedZoneResponseSchema>

export const HostedZoneCountSchema = Type.Integer({ ref: 'HostedZoneCount' })

export type HostedZoneCount = Static<typeof HostedZoneCountSchema>

export const GetHostedZoneCountResponseSchema = Type.Object(
  {
    HostedZoneCount: Type.Intersect([
      HostedZoneCountSchema,
      Type.Any({
        description:
          'The total number of public and private hosted zones that are associated with the current Amazon Web Services account.',
      }),
    ]),
  },
  {
    ref: 'GetHostedZoneCountResponse',
    description:
      'A complex type that contains the response to a <code>GetHostedZoneCount</code> request.',
  },
)

export type GetHostedZoneCountResponse = Static<typeof GetHostedZoneCountResponseSchema>

export const HostedZoneLimitTypeSchema = Type.Union(
  [Type.Literal('MAX_RRSETS_BY_ZONE'), Type.Literal('MAX_VPCS_ASSOCIATED_BY_ZONE')],
  { ref: 'HostedZoneLimitType' },
)

export type HostedZoneLimitType = Static<typeof HostedZoneLimitTypeSchema>

export const HostedZoneLimitSchema = Type.Object(
  {
    Type: Type.Intersect([
      HostedZoneLimitTypeSchema,
      Type.Any({
        description:
          '<p>The limit that you requested. Valid values include the following:</p> <ul> <li> <p> <b>MAX_RRSETS_BY_ZONE</b>: The maximum number of records that you can create in the specified hosted zone.</p> </li> <li> <p> <b>MAX_VPCS_ASSOCIATED_BY_ZONE</b>: The maximum number of Amazon VPCs that you can associate with the specified private hosted zone.</p> </li> </ul>',
      }),
    ]),
    Value: Type.Intersect([
      LimitValueSchema,
      Type.Any({
        description: 'The current value for the limit that is specified by <code>Type</code>.',
      }),
    ]),
  },
  {
    ref: 'HostedZoneLimit',
    description:
      'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
  },
)

export type HostedZoneLimit = Static<typeof HostedZoneLimitSchema>

export const GetHostedZoneLimitResponseSchema = Type.Object(
  {
    Limit: Type.Intersect([
      HostedZoneLimitSchema,
      Type.Any({
        description:
          'The current setting for the specified limit. For example, if you specified <code>MAX_RRSETS_BY_ZONE</code> for the value of <code>Type</code> in the request, the value of <code>Limit</code> is the maximum number of records that you can create in the specified hosted zone.',
      }),
    ]),
    Count: Type.Intersect([
      UsageCountSchema,
      Type.Any({
        description:
          'The current number of entities that you have created of the specified type. For example, if you specified <code>MAX_RRSETS_BY_ZONE</code> for the value of <code>Type</code> in the request, the value of <code>Count</code> is the current number of records that you have created in the specified hosted zone.',
      }),
    ]),
  },
  {
    ref: 'GetHostedZoneLimitResponse',
    description: 'A complex type that contains the requested limit. ',
  },
)

export type GetHostedZoneLimitResponse = Static<typeof GetHostedZoneLimitResponseSchema>

export const HostedZoneNotPrivateSchema = Type.Any({ ref: 'HostedZoneNotPrivate' })

export type HostedZoneNotPrivate = Static<typeof HostedZoneNotPrivateSchema>

export const GetQueryLoggingConfigResponseSchema = Type.Object(
  {
    QueryLoggingConfig: Type.Intersect([
      QueryLoggingConfigSchema,
      Type.Any({
        description:
          'A complex type that contains information about the query logging configuration that you specified in a <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetQueryLoggingConfig.html">GetQueryLoggingConfig</a> request.',
      }),
    ]),
  },
  { ref: 'GetQueryLoggingConfigResponse' },
)

export type GetQueryLoggingConfigResponse = Static<typeof GetQueryLoggingConfigResponseSchema>

export const GetReusableDelegationSetResponseSchema = Type.Object(
  {
    DelegationSet: Type.Intersect([
      DelegationSetSchema,
      Type.Any({
        description: 'A complex type that contains information about the reusable delegation set.',
      }),
    ]),
  },
  {
    ref: 'GetReusableDelegationSetResponse',
    description:
      'A complex type that contains the response to the <code>GetReusableDelegationSet</code> request.',
  },
)

export type GetReusableDelegationSetResponse = Static<typeof GetReusableDelegationSetResponseSchema>

export const ReusableDelegationSetLimitTypeSchema = Type.Literal(
  'MAX_ZONES_BY_REUSABLE_DELEGATION_SET',
  { ref: 'ReusableDelegationSetLimitType' },
)

export type ReusableDelegationSetLimitType = Static<typeof ReusableDelegationSetLimitTypeSchema>

export const ReusableDelegationSetLimitSchema = Type.Object(
  {
    Type: Type.Intersect([
      ReusableDelegationSetLimitTypeSchema,
      Type.Any({
        description:
          'The limit that you requested: <code>MAX_ZONES_BY_REUSABLE_DELEGATION_SET</code>, the maximum number of hosted zones that you can associate with the specified reusable delegation set.',
      }),
    ]),
    Value: Type.Intersect([
      LimitValueSchema,
      Type.Any({
        description:
          'The current value for the <code>MAX_ZONES_BY_REUSABLE_DELEGATION_SET</code> limit.',
      }),
    ]),
  },
  {
    ref: 'ReusableDelegationSetLimit',
    description:
      'A complex type that contains the type of limit that you specified in the request and the current value for that limit.',
  },
)

export type ReusableDelegationSetLimit = Static<typeof ReusableDelegationSetLimitSchema>

export const GetReusableDelegationSetLimitResponseSchema = Type.Object(
  {
    Limit: Type.Intersect([
      ReusableDelegationSetLimitSchema,
      Type.Any({
        description:
          'The current setting for the limit on hosted zones that you can associate with the specified reusable delegation set.',
      }),
    ]),
    Count: Type.Intersect([
      UsageCountSchema,
      Type.Any({
        description:
          'The current number of hosted zones that you can associate with the specified reusable delegation set.',
      }),
    ]),
  },
  {
    ref: 'GetReusableDelegationSetLimitResponse',
    description: 'A complex type that contains the requested limit. ',
  },
)

export type GetReusableDelegationSetLimitResponse = Static<
  typeof GetReusableDelegationSetLimitResponseSchema
>

export const GetTrafficPolicyResponseSchema = Type.Object(
  {
    TrafficPolicy: Type.Intersect([
      TrafficPolicySchema,
      Type.Any({
        description: 'A complex type that contains settings for the specified traffic policy.',
      }),
    ]),
  },
  {
    ref: 'GetTrafficPolicyResponse',
    description: 'A complex type that contains the response information for the request.',
  },
)

export type GetTrafficPolicyResponse = Static<typeof GetTrafficPolicyResponseSchema>

export const GetTrafficPolicyInstanceResponseSchema = Type.Object(
  {
    TrafficPolicyInstance: Type.Intersect([
      TrafficPolicyInstanceSchema,
      Type.Any({
        description: 'A complex type that contains settings for the traffic policy instance.',
      }),
    ]),
  },
  {
    ref: 'GetTrafficPolicyInstanceResponse',
    description:
      'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
  },
)

export type GetTrafficPolicyInstanceResponse = Static<typeof GetTrafficPolicyInstanceResponseSchema>

export const TrafficPolicyInstanceCountSchema = Type.Integer({ ref: 'TrafficPolicyInstanceCount' })

export type TrafficPolicyInstanceCount = Static<typeof TrafficPolicyInstanceCountSchema>

export const GetTrafficPolicyInstanceCountResponseSchema = Type.Object(
  {
    TrafficPolicyInstanceCount: Type.Intersect([
      TrafficPolicyInstanceCountSchema,
      Type.Any({
        description:
          'The number of traffic policy instances that are associated with the current Amazon Web Services account.',
      }),
    ]),
  },
  {
    ref: 'GetTrafficPolicyInstanceCountResponse',
    description:
      'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
  },
)

export type GetTrafficPolicyInstanceCountResponse = Static<
  typeof GetTrafficPolicyInstanceCountResponseSchema
>

export const PaginationTokenSchema = Type.String({ ref: 'PaginationToken', maxLength: 1024 })

export type PaginationToken = Static<typeof PaginationTokenSchema>

export const CidrBlockSummarySchema = Type.Object(
  {
    CidrBlock: Type.Optional(
      Type.Intersect([CidrSchema, Type.Any({ description: 'Value for the CIDR block.' })]),
    ),
    LocationName: Type.Optional(
      Type.Intersect([
        CidrLocationNameDefaultNotAllowedSchema,
        Type.Any({ description: 'The location name of the CIDR block.' }),
      ]),
    ),
  },
  { ref: 'CidrBlockSummary', description: 'A complex type that lists the CIDR blocks.' },
)

export type CidrBlockSummary = Static<typeof CidrBlockSummarySchema>

export const CidrBlockSummariesSchema = Type.Array(CidrBlockSummarySchema, {
  ref: 'CidrBlockSummaries',
})

export type CidrBlockSummaries = Static<typeof CidrBlockSummariesSchema>

export const ListCidrBlocksResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            '<p>An opaque pagination token to indicate where the service is to begin enumerating results. </p> <p>If no value is provided, the listing of results starts from the beginning.</p>',
        }),
      ]),
    ),
    CidrBlocks: Type.Optional(
      Type.Intersect([
        CidrBlockSummariesSchema,
        Type.Any({
          description: 'A complex type that contains information about the CIDR blocks.',
        }),
      ]),
    ),
  },
  { ref: 'ListCidrBlocksResponse' },
)

export type ListCidrBlocksResponse = Static<typeof ListCidrBlocksResponseSchema>

export const NoSuchCidrLocationExceptionSchema = Type.Any({ ref: 'NoSuchCidrLocationException' })

export type NoSuchCidrLocationException = Static<typeof NoSuchCidrLocationExceptionSchema>

export const CollectionSummarySchema = Type.Object(
  {
    Arn: Type.Optional(
      Type.Intersect([
        ARNSchema,
        Type.Any({
          description:
            'The ARN of the collection summary. Can be used to reference the collection in IAM policy or cross-account.',
        }),
      ]),
    ),
    Id: Type.Optional(
      Type.Intersect([UUIDSchema, Type.Any({ description: 'Unique ID for the CIDR collection.' })]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        CollectionNameSchema,
        Type.Any({ description: 'The name of a CIDR collection.' }),
      ]),
    ),
    Version: Type.Optional(
      Type.Intersect([
        CollectionVersionSchema,
        Type.Any({
          description:
            'A sequential counter that Route 53 sets to 1 when you create a CIDR collection and increments by 1 each time you update settings for the CIDR collection.',
        }),
      ]),
    ),
  },
  {
    ref: 'CollectionSummary',
    description:
      'A complex type that is an entry in an <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CidrCollection.html">CidrCollection</a> array.',
  },
)

export type CollectionSummary = Static<typeof CollectionSummarySchema>

export const CollectionSummariesSchema = Type.Array(CollectionSummarySchema, {
  ref: 'CollectionSummaries',
})

export type CollectionSummaries = Static<typeof CollectionSummariesSchema>

export const ListCidrCollectionsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            '<p>An opaque pagination token to indicate where the service is to begin enumerating results.</p> <p>If no value is provided, the listing of results starts from the beginning.</p>',
        }),
      ]),
    ),
    CidrCollections: Type.Optional(
      Type.Intersect([
        CollectionSummariesSchema,
        Type.Any({ description: 'A complex type with information about the CIDR collection.' }),
      ]),
    ),
  },
  { ref: 'ListCidrCollectionsResponse' },
)

export type ListCidrCollectionsResponse = Static<typeof ListCidrCollectionsResponseSchema>

export const LocationSummarySchema = Type.Object(
  {
    LocationName: Type.Optional(
      Type.Intersect([
        CidrLocationNameDefaultAllowedSchema,
        Type.Any({ description: 'A string that specifies a location name.' }),
      ]),
    ),
  },
  {
    ref: 'LocationSummary',
    description: 'A complex type that contains information about the CIDR location.',
  },
)

export type LocationSummary = Static<typeof LocationSummarySchema>

export const LocationSummariesSchema = Type.Array(LocationSummarySchema, {
  ref: 'LocationSummaries',
})

export type LocationSummaries = Static<typeof LocationSummariesSchema>

export const ListCidrLocationsResponseSchema = Type.Object(
  {
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            '<p>An opaque pagination token to indicate where the service is to begin enumerating results.</p> <p>If no value is provided, the listing of results starts from the beginning.</p>',
        }),
      ]),
    ),
    CidrLocations: Type.Optional(
      Type.Intersect([
        LocationSummariesSchema,
        Type.Any({
          description: 'A complex type that contains information about the list of CIDR locations.',
        }),
      ]),
    ),
  },
  { ref: 'ListCidrLocationsResponse' },
)

export type ListCidrLocationsResponse = Static<typeof ListCidrLocationsResponseSchema>

export const GeoLocationDetailsListSchema = Type.Array(
  Type.Intersect([GeoLocationDetailsSchema, Type.Any()]),
  { ref: 'GeoLocationDetailsList' },
)

export type GeoLocationDetailsList = Static<typeof GeoLocationDetailsListSchema>

export const PageTruncatedSchema = Type.Boolean({ ref: 'PageTruncated' })

export type PageTruncated = Static<typeof PageTruncatedSchema>

export const PageMaxItemsSchema = Type.String({ ref: 'PageMaxItems' })

export type PageMaxItems = Static<typeof PageMaxItemsSchema>

export const ListGeoLocationsResponseSchema = Type.Object(
  {
    GeoLocationDetailsList: Type.Intersect([
      GeoLocationDetailsListSchema,
      Type.Any({
        description:
          'A complex type that contains one <code>GeoLocationDetails</code> element for each location that Amazon Route 53 supports for geolocation.',
      }),
    ]),
    IsTruncated: Type.Intersect([
      PageTruncatedSchema,
      Type.Any({
        description:
          'A value that indicates whether more locations remain to be listed after the last location in this response. If so, the value of <code>IsTruncated</code> is <code>true</code>. To get more values, submit another request and include the values of <code>NextContinentCode</code>, <code>NextCountryCode</code>, and <code>NextSubdivisionCode</code> in the <code>startcontinentcode</code>, <code>startcountrycode</code>, and <code>startsubdivisioncode</code>, as applicable.',
      }),
    ]),
    NextContinentCode: Type.Optional(
      Type.Intersect([
        GeoLocationContinentCodeSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, you can make a follow-up request to display more locations. Enter the value of <code>NextContinentCode</code> in the <code>startcontinentcode</code> parameter in another <code>ListGeoLocations</code> request.',
        }),
      ]),
    ),
    NextCountryCode: Type.Optional(
      Type.Intersect([
        GeoLocationCountryCodeSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, you can make a follow-up request to display more locations. Enter the value of <code>NextCountryCode</code> in the <code>startcountrycode</code> parameter in another <code>ListGeoLocations</code> request.',
        }),
      ]),
    ),
    NextSubdivisionCode: Type.Optional(
      Type.Intersect([
        GeoLocationSubdivisionCodeSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, you can make a follow-up request to display more locations. Enter the value of <code>NextSubdivisionCode</code> in the <code>startsubdivisioncode</code> parameter in another <code>ListGeoLocations</code> request.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      PageMaxItemsSchema,
      Type.Any({
        description: 'The value that you specified for <code>MaxItems</code> in the request.',
      }),
    ]),
  },
  {
    ref: 'ListGeoLocationsResponse',
    description: 'A complex type containing the response information for the request.',
  },
)

export type ListGeoLocationsResponse = Static<typeof ListGeoLocationsResponseSchema>

export const HealthChecksSchema = Type.Array(Type.Intersect([HealthCheckSchema, Type.Any()]), {
  ref: 'HealthChecks',
})

export type HealthChecks = Static<typeof HealthChecksSchema>

export const PageMarkerSchema = Type.String({ ref: 'PageMarker', maxLength: 64 })

export type PageMarker = Static<typeof PageMarkerSchema>

export const ListHealthChecksResponseSchema = Type.Object(
  {
    HealthChecks: Type.Intersect([
      HealthChecksSchema,
      Type.Any({
        description:
          'A complex type that contains one <code>HealthCheck</code> element for each health check that is associated with the current Amazon Web Services account.',
      }),
    ]),
    Marker: Type.Intersect([
      PageMarkerSchema,
      Type.Any({
        description:
          'For the second and subsequent calls to <code>ListHealthChecks</code>, <code>Marker</code> is the value that you specified for the <code>marker</code> parameter in the previous request.',
      }),
    ]),
    IsTruncated: Type.Intersect([
      PageTruncatedSchema,
      Type.Any({
        description:
          'A flag that indicates whether there are more health checks to be listed. If the response was truncated, you can get the next group of health checks by submitting another <code>ListHealthChecks</code> request and specifying the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        PageMarkerSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextMarker</code> identifies the first health check that Amazon Route 53 returns if you submit another <code>ListHealthChecks</code> request and specify the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      PageMaxItemsSchema,
      Type.Any({
        description:
          'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListHealthChecks</code> that produced the current response.',
      }),
    ]),
  },
  {
    ref: 'ListHealthChecksResponse',
    description:
      'A complex type that contains the response to a <code>ListHealthChecks</code> request.',
  },
)

export type ListHealthChecksResponse = Static<typeof ListHealthChecksResponseSchema>

export const HostedZonesSchema = Type.Array(Type.Intersect([HostedZoneSchema, Type.Any()]), {
  ref: 'HostedZones',
})

export type HostedZones = Static<typeof HostedZonesSchema>

export const ListHostedZonesResponseSchema = Type.Object(
  {
    HostedZones: Type.Intersect([
      HostedZonesSchema,
      Type.Any({
        description: 'A complex type that contains general information about the hosted zone.',
      }),
    ]),
    Marker: Type.Intersect([
      PageMarkerSchema,
      Type.Any({
        description:
          'For the second and subsequent calls to <code>ListHostedZones</code>, <code>Marker</code> is the value that you specified for the <code>marker</code> parameter in the request that produced the current response.',
      }),
    ]),
    IsTruncated: Type.Intersect([
      PageTruncatedSchema,
      Type.Any({
        description:
          'A flag indicating whether there are more hosted zones to be listed. If the response was truncated, you can get more hosted zones by submitting another <code>ListHostedZones</code> request and specifying the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        PageMarkerSchema,
        Type.Any({
          description:
            '<p>If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextMarker</code> identifies the first hosted zone in the next group of hosted zones. Submit another <code>ListHostedZones</code> request, and specify the value of <code>NextMarker</code> from the response in the <code>marker</code> parameter.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      PageMaxItemsSchema,
      Type.Any({
        description:
          'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListHostedZones</code> that produced the current response.',
      }),
    ]),
  },
  { ref: 'ListHostedZonesResponse' },
)

export type ListHostedZonesResponse = Static<typeof ListHostedZonesResponseSchema>

export const ListHostedZonesByNameResponseSchema = Type.Object(
  {
    HostedZones: Type.Intersect([
      HostedZonesSchema,
      Type.Any({
        description: 'A complex type that contains general information about the hosted zone.',
      }),
    ]),
    DNSName: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({
          description:
            'For the second and subsequent calls to <code>ListHostedZonesByName</code>, <code>DNSName</code> is the value that you specified for the <code>dnsname</code> parameter in the request that produced the current response.',
        }),
      ]),
    ),
    HostedZoneId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'The ID that Amazon Route 53 assigned to the hosted zone when you created it.',
        }),
      ]),
    ),
    IsTruncated: Type.Intersect([
      PageTruncatedSchema,
      Type.Any({
        description:
          'A flag that indicates whether there are more hosted zones to be listed. If the response was truncated, you can get the next group of <code>maxitems</code> hosted zones by calling <code>ListHostedZonesByName</code> again and specifying the values of <code>NextDNSName</code> and <code>NextHostedZoneId</code> elements in the <code>dnsname</code> and <code>hostedzoneid</code> parameters.',
      }),
    ]),
    NextDNSName: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({
          description:
            '<p>If <code>IsTruncated</code> is true, the value of <code>NextDNSName</code> is the name of the first hosted zone in the next group of <code>maxitems</code> hosted zones. Call <code>ListHostedZonesByName</code> again and specify the value of <code>NextDNSName</code> and <code>NextHostedZoneId</code> in the <code>dnsname</code> and <code>hostedzoneid</code> parameters, respectively.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
        }),
      ]),
    ),
    NextHostedZoneId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            '<p>If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextHostedZoneId</code> identifies the first hosted zone in the next group of <code>maxitems</code> hosted zones. Call <code>ListHostedZonesByName</code> again and specify the value of <code>NextDNSName</code> and <code>NextHostedZoneId</code> in the <code>dnsname</code> and <code>hostedzoneid</code> parameters, respectively.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      PageMaxItemsSchema,
      Type.Any({
        description:
          'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListHostedZonesByName</code> that produced the current response.',
      }),
    ]),
  },
  {
    ref: 'ListHostedZonesByNameResponse',
    description: 'A complex type that contains the response information for the request.',
  },
)

export type ListHostedZonesByNameResponse = Static<typeof ListHostedZonesByNameResponseSchema>

export const AWSAccountIDSchema = Type.String({ ref: 'AWSAccountID' })

export type AWSAccountID = Static<typeof AWSAccountIDSchema>

export const HostedZoneOwningServiceSchema = Type.String({
  ref: 'HostedZoneOwningService',
  maxLength: 128,
})

export type HostedZoneOwningService = Static<typeof HostedZoneOwningServiceSchema>

export const HostedZoneOwnerSchema = Type.Object(
  {
    OwningAccount: Type.Optional(
      Type.Intersect([
        AWSAccountIDSchema,
        Type.Any({
          description:
            'If the hosted zone was created by an Amazon Web Services account, or was created by an Amazon Web Services service that creates hosted zones using the current account, <code>OwningAccount</code> contains the account ID of that account. For example, when you use Cloud Map to create a hosted zone, Cloud Map creates the hosted zone using the current Amazon Web Services account. ',
        }),
      ]),
    ),
    OwningService: Type.Optional(
      Type.Intersect([
        HostedZoneOwningServiceSchema,
        Type.Any({
          description:
            'If an Amazon Web Services service uses its own account to create a hosted zone and associate the specified VPC with that hosted zone, <code>OwningService</code> contains an abbreviation that identifies the service. For example, if Amazon Elastic File System (Amazon EFS) created a hosted zone and associated a VPC with the hosted zone, the value of <code>OwningService</code> is <code>efs.amazonaws.com</code>.',
        }),
      ]),
    ),
  },
  {
    ref: 'HostedZoneOwner',
    description:
      'A complex type that identifies a hosted zone that a specified Amazon VPC is associated with and the owner of the hosted zone. If there is a value for <code>OwningAccount</code>, there is no value for <code>OwningService</code>, and vice versa. ',
  },
)

export type HostedZoneOwner = Static<typeof HostedZoneOwnerSchema>

export const HostedZoneSummarySchema = Type.Object(
  {
    HostedZoneId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The Route 53 hosted zone ID of a private hosted zone that the specified VPC is associated with.',
      }),
    ]),
    Name: Type.Intersect([
      DNSNameSchema,
      Type.Any({
        description: 'The name of the private hosted zone, such as <code>example.com</code>.',
      }),
    ]),
    Owner: Type.Intersect([
      HostedZoneOwnerSchema,
      Type.Any({
        description:
          'The owner of a private hosted zone that the specified VPC is associated with. The owner can be either an Amazon Web Services account or an Amazon Web Services service.',
      }),
    ]),
  },
  {
    ref: 'HostedZoneSummary',
    description:
      'In the response to a <code>ListHostedZonesByVPC</code> request, the <code>HostedZoneSummaries</code> element contains one <code>HostedZoneSummary</code> element for each hosted zone that the specified Amazon VPC is associated with. Each <code>HostedZoneSummary</code> element contains the hosted zone name and ID, and information about who owns the hosted zone.',
  },
)

export type HostedZoneSummary = Static<typeof HostedZoneSummarySchema>

export const HostedZoneSummariesSchema = Type.Array(
  Type.Intersect([HostedZoneSummarySchema, Type.Any()]),
  { ref: 'HostedZoneSummaries' },
)

export type HostedZoneSummaries = Static<typeof HostedZoneSummariesSchema>

export const ListHostedZonesByVPCResponseSchema = Type.Object(
  {
    HostedZoneSummaries: Type.Intersect([
      HostedZoneSummariesSchema,
      Type.Any({
        description:
          'A list that contains one <code>HostedZoneSummary</code> element for each hosted zone that the specified Amazon VPC is associated with. Each <code>HostedZoneSummary</code> element contains the hosted zone name and ID, and information about who owns the hosted zone.',
      }),
    ]),
    MaxItems: Type.Intersect([
      PageMaxItemsSchema,
      Type.Any({
        description:
          'The value that you specified for <code>MaxItems</code> in the most recent <code>ListHostedZonesByVPC</code> request.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'The value that you will use for <code>NextToken</code> in the next <code>ListHostedZonesByVPC</code> request.',
        }),
      ]),
    ),
  },
  { ref: 'ListHostedZonesByVPCResponse' },
)

export type ListHostedZonesByVPCResponse = Static<typeof ListHostedZonesByVPCResponseSchema>

export const InvalidPaginationTokenSchema = Type.Any({ ref: 'InvalidPaginationToken' })

export type InvalidPaginationToken = Static<typeof InvalidPaginationTokenSchema>

export const QueryLoggingConfigsSchema = Type.Array(
  Type.Intersect([QueryLoggingConfigSchema, Type.Any()]),
  { ref: 'QueryLoggingConfigs' },
)

export type QueryLoggingConfigs = Static<typeof QueryLoggingConfigsSchema>

export const ListQueryLoggingConfigsResponseSchema = Type.Object(
  {
    QueryLoggingConfigs: Type.Intersect([
      QueryLoggingConfigsSchema,
      Type.Any({
        description:
          'An array that contains one <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_QueryLoggingConfig.html">QueryLoggingConfig</a> element for each configuration for DNS query logging that is associated with the current Amazon Web Services account.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            '<p>If a response includes the last of the query logging configurations that are associated with the current Amazon Web Services account, <code>NextToken</code> doesn\'t appear in the response.</p> <p>If a response doesn\'t include the last of the configurations, you can get more configurations by submitting another <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_ListQueryLoggingConfigs.html">ListQueryLoggingConfigs</a> request. Get the value of <code>NextToken</code> that Amazon Route 53 returned in the previous response and include it in <code>NextToken</code> in the next request.</p>',
        }),
      ]),
    ),
  },
  { ref: 'ListQueryLoggingConfigsResponse' },
)

export type ListQueryLoggingConfigsResponse = Static<typeof ListQueryLoggingConfigsResponseSchema>

export const ResourceRecordSetsSchema = Type.Array(
  Type.Intersect([ResourceRecordSetSchema, Type.Any()]),
  { ref: 'ResourceRecordSets' },
)

export type ResourceRecordSets = Static<typeof ResourceRecordSetsSchema>

export const ListResourceRecordSetsResponseSchema = Type.Object(
  {
    ResourceRecordSets: Type.Intersect([
      ResourceRecordSetsSchema,
      Type.Any({ description: 'Information about multiple resource record sets.' }),
    ]),
    IsTruncated: Type.Intersect([
      PageTruncatedSchema,
      Type.Any({
        description:
          'A flag that indicates whether more resource record sets remain to be listed. If your results were truncated, you can make a follow-up pagination request by using the <code>NextRecordName</code> element.',
      }),
    ]),
    NextRecordName: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({
          description:
            '<p>If the results were truncated, the name of the next record in the list.</p> <p>This element is present only if <code>IsTruncated</code> is true. </p>',
        }),
      ]),
    ),
    NextRecordType: Type.Optional(
      Type.Intersect([
        RRTypeSchema,
        Type.Any({
          description:
            '<p>If the results were truncated, the type of the next record in the list.</p> <p>This element is present only if <code>IsTruncated</code> is true. </p>',
        }),
      ]),
    ),
    NextRecordIdentifier: Type.Optional(
      Type.Intersect([
        ResourceRecordSetIdentifierSchema,
        Type.Any({
          description:
            '<p> <i>Resource record sets that have a routing policy other than simple:</i> If results were truncated for a given DNS name and type, the value of <code>SetIdentifier</code> for the next resource record set that has the current DNS name and type.</p> <p>For information about routing policies, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html">Choosing a Routing Policy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p>',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      PageMaxItemsSchema,
      Type.Any({ description: 'The maximum number of records you requested.' }),
    ]),
  },
  {
    ref: 'ListResourceRecordSetsResponse',
    description: 'A complex type that contains list information for the resource record set.',
  },
)

export type ListResourceRecordSetsResponse = Static<typeof ListResourceRecordSetsResponseSchema>

export const DelegationSetsSchema = Type.Array(Type.Intersect([DelegationSetSchema, Type.Any()]), {
  ref: 'DelegationSets',
})

export type DelegationSets = Static<typeof DelegationSetsSchema>

export const ListReusableDelegationSetsResponseSchema = Type.Object(
  {
    DelegationSets: Type.Intersect([
      DelegationSetsSchema,
      Type.Any({
        description:
          'A complex type that contains one <code>DelegationSet</code> element for each reusable delegation set that was created by the current Amazon Web Services account.',
      }),
    ]),
    Marker: Type.Intersect([
      PageMarkerSchema,
      Type.Any({
        description:
          'For the second and subsequent calls to <code>ListReusableDelegationSets</code>, <code>Marker</code> is the value that you specified for the <code>marker</code> parameter in the request that produced the current response.',
      }),
    ]),
    IsTruncated: Type.Intersect([
      PageTruncatedSchema,
      Type.Any({
        description:
          'A flag that indicates whether there are more reusable delegation sets to be listed.',
      }),
    ]),
    NextMarker: Type.Optional(
      Type.Intersect([
        PageMarkerSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, the value of <code>NextMarker</code> identifies the next reusable delegation set that Amazon Route 53 will return if you submit another <code>ListReusableDelegationSets</code> request and specify the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
        }),
      ]),
    ),
    MaxItems: Type.Intersect([
      PageMaxItemsSchema,
      Type.Any({
        description:
          'The value that you specified for the <code>maxitems</code> parameter in the call to <code>ListReusableDelegationSets</code> that produced the current response.',
      }),
    ]),
  },
  {
    ref: 'ListReusableDelegationSetsResponse',
    description:
      'A complex type that contains information about the reusable delegation sets that are associated with the current Amazon Web Services account.',
  },
)

export type ListReusableDelegationSetsResponse = Static<
  typeof ListReusableDelegationSetsResponseSchema
>

export const TagResourceTypeSchema = Type.Union(
  [Type.Literal('healthcheck'), Type.Literal('hostedzone')],
  { ref: 'TagResourceType' },
)

export type TagResourceType = Static<typeof TagResourceTypeSchema>

export const TagResourceIdSchema = Type.String({ ref: 'TagResourceId', maxLength: 64 })

export type TagResourceId = Static<typeof TagResourceIdSchema>

export const TagListSchema = Type.Array(Type.Intersect([TagSchema, Type.Any()]), {
  ref: 'TagList',
  minItems: 1,
  maxItems: 10,
})

export type TagList = Static<typeof TagListSchema>

export const ResourceTagSetSchema = Type.Object(
  {
    ResourceType: Type.Optional(
      Type.Intersect([
        TagResourceTypeSchema,
        Type.Any({
          description:
            '<p>The type of the resource.</p> <ul> <li> <p>The resource type for health checks is <code>healthcheck</code>.</p> </li> <li> <p>The resource type for hosted zones is <code>hostedzone</code>.</p> </li> </ul>',
        }),
      ]),
    ),
    ResourceId: Type.Optional(
      Type.Intersect([
        TagResourceIdSchema,
        Type.Any({ description: 'The ID for the specified resource.' }),
      ]),
    ),
    Tags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({ description: 'The tags associated with the specified resource.' }),
      ]),
    ),
  },
  {
    ref: 'ResourceTagSet',
    description: 'A complex type containing a resource and its associated tags.',
  },
)

export type ResourceTagSet = Static<typeof ResourceTagSetSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    ResourceTagSet: Type.Intersect([
      ResourceTagSetSchema,
      Type.Any({
        description:
          'A <code>ResourceTagSet</code> containing tags associated with the specified resource.',
      }),
    ]),
  },
  {
    ref: 'ListTagsForResourceResponse',
    description:
      'A complex type that contains information about the health checks or hosted zones for which you want to list tags.',
  },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ResourceTagSetListSchema = Type.Array(
  Type.Intersect([ResourceTagSetSchema, Type.Any()]),
  { ref: 'ResourceTagSetList' },
)

export type ResourceTagSetList = Static<typeof ResourceTagSetListSchema>

export const ListTagsForResourcesResponseSchema = Type.Object(
  {
    ResourceTagSets: Type.Intersect([
      ResourceTagSetListSchema,
      Type.Any({
        description:
          'A list of <code>ResourceTagSet</code>s containing tags associated with the specified resources.',
      }),
    ]),
  },
  {
    ref: 'ListTagsForResourcesResponse',
    description: 'A complex type containing tags for the specified resources.',
  },
)

export type ListTagsForResourcesResponse = Static<typeof ListTagsForResourcesResponseSchema>

export const TrafficPolicySummarySchema = Type.Object(
  {
    Id: Type.Intersect([
      TrafficPolicyIdSchema,
      Type.Any({
        description:
          'The ID that Amazon Route 53 assigned to the traffic policy when you created it.',
      }),
    ]),
    Name: Type.Intersect([
      TrafficPolicyNameSchema,
      Type.Any({
        description: 'The name that you specified for the traffic policy when you created it.',
      }),
    ]),
    Type: Type.Intersect([
      RRTypeSchema,
      Type.Any({
        description:
          'The DNS type of the resource record sets that Amazon Route 53 creates when you use a traffic policy to create a traffic policy instance.',
      }),
    ]),
    LatestVersion: Type.Intersect([
      TrafficPolicyVersionSchema,
      Type.Any({ description: 'The version number of the latest version of the traffic policy.' }),
    ]),
    TrafficPolicyCount: Type.Intersect([
      TrafficPolicyVersionSchema,
      Type.Any({
        description:
          'The number of traffic policies that are associated with the current Amazon Web Services account.',
      }),
    ]),
  },
  {
    ref: 'TrafficPolicySummary',
    description:
      'A complex type that contains information about the latest version of one traffic policy that is associated with the current Amazon Web Services account.',
  },
)

export type TrafficPolicySummary = Static<typeof TrafficPolicySummarySchema>

export const TrafficPolicySummariesSchema = Type.Array(
  Type.Intersect([TrafficPolicySummarySchema, Type.Any()]),
  { ref: 'TrafficPolicySummaries' },
)

export type TrafficPolicySummaries = Static<typeof TrafficPolicySummariesSchema>

export const ListTrafficPoliciesResponseSchema = Type.Object(
  {
    TrafficPolicySummaries: Type.Intersect([
      TrafficPolicySummariesSchema,
      Type.Any({
        description:
          'A list that contains one <code>TrafficPolicySummary</code> element for each traffic policy that was created by the current Amazon Web Services account.',
      }),
    ]),
    IsTruncated: Type.Intersect([
      PageTruncatedSchema,
      Type.Any({
        description:
          'A flag that indicates whether there are more traffic policies to be listed. If the response was truncated, you can get the next group of traffic policies by submitting another <code>ListTrafficPolicies</code> request and specifying the value of <code>TrafficPolicyIdMarker</code> in the <code>TrafficPolicyIdMarker</code> request parameter.',
      }),
    ]),
    TrafficPolicyIdMarker: Type.Intersect([
      TrafficPolicyIdSchema,
      Type.Any({
        description:
          'If the value of <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyIdMarker</code> is the ID of the first traffic policy in the next group of <code>MaxItems</code> traffic policies.',
      }),
    ]),
    MaxItems: Type.Intersect([
      PageMaxItemsSchema,
      Type.Any({
        description:
          'The value that you specified for the <code>MaxItems</code> parameter in the <code>ListTrafficPolicies</code> request that produced the current response.',
      }),
    ]),
  },
  {
    ref: 'ListTrafficPoliciesResponse',
    description: 'A complex type that contains the response information for the request.',
  },
)

export type ListTrafficPoliciesResponse = Static<typeof ListTrafficPoliciesResponseSchema>

export const TrafficPolicyInstancesSchema = Type.Array(
  Type.Intersect([TrafficPolicyInstanceSchema, Type.Any()]),
  { ref: 'TrafficPolicyInstances' },
)

export type TrafficPolicyInstances = Static<typeof TrafficPolicyInstancesSchema>

export const ListTrafficPolicyInstancesResponseSchema = Type.Object(
  {
    TrafficPolicyInstances: Type.Intersect([
      TrafficPolicyInstancesSchema,
      Type.Any({
        description:
          'A list that contains one <code>TrafficPolicyInstance</code> element for each traffic policy instance that matches the elements in the request.',
      }),
    ]),
    HostedZoneIdMarker: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, <code>HostedZoneIdMarker</code> is the ID of the hosted zone of the first traffic policy instance that Route 53 will return if you submit another <code>ListTrafficPolicyInstances</code> request. ',
        }),
      ]),
    ),
    TrafficPolicyInstanceNameMarker: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceNameMarker</code> is the name of the first traffic policy instance that Route 53 will return if you submit another <code>ListTrafficPolicyInstances</code> request. ',
        }),
      ]),
    ),
    TrafficPolicyInstanceTypeMarker: Type.Optional(
      Type.Intersect([
        RRTypeSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceTypeMarker</code> is the DNS type of the resource record sets that are associated with the first traffic policy instance that Amazon Route 53 will return if you submit another <code>ListTrafficPolicyInstances</code> request. ',
        }),
      ]),
    ),
    IsTruncated: Type.Intersect([
      PageTruncatedSchema,
      Type.Any({
        description:
          'A flag that indicates whether there are more traffic policy instances to be listed. If the response was truncated, you can get more traffic policy instances by calling <code>ListTrafficPolicyInstances</code> again and specifying the values of the <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> in the corresponding request parameters.',
      }),
    ]),
    MaxItems: Type.Intersect([
      PageMaxItemsSchema,
      Type.Any({
        description:
          'The value that you specified for the <code>MaxItems</code> parameter in the call to <code>ListTrafficPolicyInstances</code> that produced the current response.',
      }),
    ]),
  },
  {
    ref: 'ListTrafficPolicyInstancesResponse',
    description: 'A complex type that contains the response information for the request.',
  },
)

export type ListTrafficPolicyInstancesResponse = Static<
  typeof ListTrafficPolicyInstancesResponseSchema
>

export const ListTrafficPolicyInstancesByHostedZoneResponseSchema = Type.Object(
  {
    TrafficPolicyInstances: Type.Intersect([
      TrafficPolicyInstancesSchema,
      Type.Any({
        description:
          'A list that contains one <code>TrafficPolicyInstance</code> element for each traffic policy instance that matches the elements in the request. ',
      }),
    ]),
    TrafficPolicyInstanceNameMarker: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceNameMarker</code> is the name of the first traffic policy instance in the next group of traffic policy instances.',
        }),
      ]),
    ),
    TrafficPolicyInstanceTypeMarker: Type.Optional(
      Type.Intersect([
        RRTypeSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is true, <code>TrafficPolicyInstanceTypeMarker</code> is the DNS type of the resource record sets that are associated with the first traffic policy instance in the next group of traffic policy instances.',
        }),
      ]),
    ),
    IsTruncated: Type.Intersect([
      PageTruncatedSchema,
      Type.Any({
        description:
          'A flag that indicates whether there are more traffic policy instances to be listed. If the response was truncated, you can get the next group of traffic policy instances by submitting another <code>ListTrafficPolicyInstancesByHostedZone</code> request and specifying the values of <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> in the corresponding request parameters.',
      }),
    ]),
    MaxItems: Type.Intersect([
      PageMaxItemsSchema,
      Type.Any({
        description:
          'The value that you specified for the <code>MaxItems</code> parameter in the <code>ListTrafficPolicyInstancesByHostedZone</code> request that produced the current response.',
      }),
    ]),
  },
  {
    ref: 'ListTrafficPolicyInstancesByHostedZoneResponse',
    description: 'A complex type that contains the response information for the request.',
  },
)

export type ListTrafficPolicyInstancesByHostedZoneResponse = Static<
  typeof ListTrafficPolicyInstancesByHostedZoneResponseSchema
>

export const ListTrafficPolicyInstancesByPolicyResponseSchema = Type.Object(
  {
    TrafficPolicyInstances: Type.Intersect([
      TrafficPolicyInstancesSchema,
      Type.Any({
        description:
          'A list that contains one <code>TrafficPolicyInstance</code> element for each traffic policy instance that matches the elements in the request.',
      }),
    ]),
    HostedZoneIdMarker: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, <code>HostedZoneIdMarker</code> is the ID of the hosted zone of the first traffic policy instance in the next group of traffic policy instances.',
        }),
      ]),
    ),
    TrafficPolicyInstanceNameMarker: Type.Optional(
      Type.Intersect([
        DNSNameSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceNameMarker</code> is the name of the first traffic policy instance in the next group of <code>MaxItems</code> traffic policy instances.',
        }),
      ]),
    ),
    TrafficPolicyInstanceTypeMarker: Type.Optional(
      Type.Intersect([
        RRTypeSchema,
        Type.Any({
          description:
            'If <code>IsTruncated</code> is <code>true</code>, <code>TrafficPolicyInstanceTypeMarker</code> is the DNS type of the resource record sets that are associated with the first traffic policy instance in the next group of <code>MaxItems</code> traffic policy instances.',
        }),
      ]),
    ),
    IsTruncated: Type.Intersect([
      PageTruncatedSchema,
      Type.Any({
        description:
          'A flag that indicates whether there are more traffic policy instances to be listed. If the response was truncated, you can get the next group of traffic policy instances by calling <code>ListTrafficPolicyInstancesByPolicy</code> again and specifying the values of the <code>HostedZoneIdMarker</code>, <code>TrafficPolicyInstanceNameMarker</code>, and <code>TrafficPolicyInstanceTypeMarker</code> elements in the corresponding request parameters.',
      }),
    ]),
    MaxItems: Type.Intersect([
      PageMaxItemsSchema,
      Type.Any({
        description:
          'The value that you specified for the <code>MaxItems</code> parameter in the call to <code>ListTrafficPolicyInstancesByPolicy</code> that produced the current response.',
      }),
    ]),
  },
  {
    ref: 'ListTrafficPolicyInstancesByPolicyResponse',
    description: 'A complex type that contains the response information for the request.',
  },
)

export type ListTrafficPolicyInstancesByPolicyResponse = Static<
  typeof ListTrafficPolicyInstancesByPolicyResponseSchema
>

export const TrafficPoliciesSchema = Type.Array(Type.Intersect([TrafficPolicySchema, Type.Any()]), {
  ref: 'TrafficPolicies',
})

export type TrafficPolicies = Static<typeof TrafficPoliciesSchema>

export const TrafficPolicyVersionMarkerSchema = Type.String({
  ref: 'TrafficPolicyVersionMarker',
  maxLength: 4,
})

export type TrafficPolicyVersionMarker = Static<typeof TrafficPolicyVersionMarkerSchema>

export const ListTrafficPolicyVersionsResponseSchema = Type.Object(
  {
    TrafficPolicies: Type.Intersect([
      TrafficPoliciesSchema,
      Type.Any({
        description:
          'A list that contains one <code>TrafficPolicy</code> element for each traffic policy version that is associated with the specified traffic policy.',
      }),
    ]),
    IsTruncated: Type.Intersect([
      PageTruncatedSchema,
      Type.Any({
        description:
          'A flag that indicates whether there are more traffic policies to be listed. If the response was truncated, you can get the next group of traffic policies by submitting another <code>ListTrafficPolicyVersions</code> request and specifying the value of <code>NextMarker</code> in the <code>marker</code> parameter.',
      }),
    ]),
    TrafficPolicyVersionMarker: Type.Intersect([
      TrafficPolicyVersionMarkerSchema,
      Type.Any({
        description:
          '<p>If <code>IsTruncated</code> is <code>true</code>, the value of <code>TrafficPolicyVersionMarker</code> identifies the first traffic policy that Amazon Route 53 will return if you submit another request. Call <code>ListTrafficPolicyVersions</code> again and specify the value of <code>TrafficPolicyVersionMarker</code> in the <code>TrafficPolicyVersionMarker</code> request parameter.</p> <p>This element is present only if <code>IsTruncated</code> is <code>true</code>.</p>',
      }),
    ]),
    MaxItems: Type.Intersect([
      PageMaxItemsSchema,
      Type.Any({
        description:
          'The value that you specified for the <code>maxitems</code> parameter in the <code>ListTrafficPolicyVersions</code> request that produced the current response.',
      }),
    ]),
  },
  {
    ref: 'ListTrafficPolicyVersionsResponse',
    description: 'A complex type that contains the response information for the request.',
  },
)

export type ListTrafficPolicyVersionsResponse = Static<
  typeof ListTrafficPolicyVersionsResponseSchema
>

export const ListVPCAssociationAuthorizationsResponseSchema = Type.Object(
  {
    HostedZoneId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description: 'The ID of the hosted zone that you can associate the listed VPCs with.',
      }),
    ]),
    NextToken: Type.Optional(
      Type.Intersect([
        PaginationTokenSchema,
        Type.Any({
          description:
            'When the response includes a <code>NextToken</code> element, there are more VPCs that can be associated with the specified hosted zone. To get the next page of VPCs, submit another <code>ListVPCAssociationAuthorizations</code> request, and include the value of the <code>NextToken</code> element from the response in the <code>nexttoken</code> request parameter.',
        }),
      ]),
    ),
    VPCs: Type.Intersect([
      VPCsSchema,
      Type.Any({
        description:
          'The list of VPCs that are authorized to be associated with the specified hosted zone.',
      }),
    ]),
  },
  {
    ref: 'ListVPCAssociationAuthorizationsResponse',
    description: 'A complex type that contains the response information for the request.',
  },
)

export type ListVPCAssociationAuthorizationsResponse = Static<
  typeof ListVPCAssociationAuthorizationsResponseSchema
>

export const NameserverSchema = Type.String({ ref: 'Nameserver', minLength: 0, maxLength: 255 })

export type Nameserver = Static<typeof NameserverSchema>

export const RecordDataEntrySchema = Type.String({
  ref: 'RecordDataEntry',
  minLength: 0,
  maxLength: 512,
  description:
    '<p>A value that Amazon Route 53 returned for this resource record set. A <code>RecordDataEntry</code> element is one of the following:</p> <ul> <li> <p>For non-alias resource record sets, a <code>RecordDataEntry</code> element contains one value in the resource record set. If the resource record set contains multiple values, the response includes one <code>RecordDataEntry</code> element for each value.</p> </li> <li> <p>For multiple resource record sets that have the same name and type, which includes weighted, latency, geolocation, and failover, a <code>RecordDataEntry</code> element contains the value from the appropriate resource record set based on the request.</p> </li> <li> <p>For alias resource record sets that refer to Amazon Web Services resources other than another resource record set, the <code>RecordDataEntry</code> element contains an IP address or a domain name for the Amazon Web Services resource, depending on the type of resource.</p> </li> <li> <p>For alias resource record sets that refer to other resource record sets, a <code>RecordDataEntry</code> element contains one value from the referenced resource record set. If the referenced resource record set contains multiple values, the response includes one <code>RecordDataEntry</code> element for each value.</p> </li> </ul>',
})

export type RecordDataEntry = Static<typeof RecordDataEntrySchema>

export const RecordDataSchema = Type.Array(Type.Intersect([RecordDataEntrySchema, Type.Any()]), {
  ref: 'RecordData',
})

export type RecordData = Static<typeof RecordDataSchema>

export const DNSRCodeSchema = Type.String({ ref: 'DNSRCode' })

export type DNSRCode = Static<typeof DNSRCodeSchema>

export const TransportProtocolSchema = Type.String({ ref: 'TransportProtocol' })

export type TransportProtocol = Static<typeof TransportProtocolSchema>

export const TestDNSAnswerResponseSchema = Type.Object(
  {
    Nameserver: Type.Intersect([
      NameserverSchema,
      Type.Any({ description: 'The Amazon Route 53 name server used to respond to the request.' }),
    ]),
    RecordName: Type.Intersect([
      DNSNameSchema,
      Type.Any({
        description: 'The name of the resource record set that you submitted a request for.',
      }),
    ]),
    RecordType: Type.Intersect([
      RRTypeSchema,
      Type.Any({
        description: 'The type of the resource record set that you submitted a request for.',
      }),
    ]),
    RecordData: Type.Intersect([
      RecordDataSchema,
      Type.Any({
        description:
          'A list that contains values that Amazon Route 53 returned for this resource record set.',
      }),
    ]),
    ResponseCode: Type.Intersect([
      DNSRCodeSchema,
      Type.Any({
        description:
          'A code that indicates whether the request is valid or not. The most common response code is <code>NOERROR</code>, meaning that the request is valid. If the response is not valid, Amazon Route 53 returns a response code that describes the error. For a list of possible response codes, see <a href="http://www.iana.org/assignments/dns-parameters/dns-parameters.xhtml#dns-parameters-6">DNS RCODES</a> on the IANA website. ',
      }),
    ]),
    Protocol: Type.Intersect([
      TransportProtocolSchema,
      Type.Any({
        description:
          'The protocol that Amazon Route 53 used to respond to the request, either <code>UDP</code> or <code>TCP</code>. ',
      }),
    ]),
  },
  {
    ref: 'TestDNSAnswerResponse',
    description:
      'A complex type that contains the response to a <code>TestDNSAnswer</code> request. ',
  },
)

export type TestDNSAnswerResponse = Static<typeof TestDNSAnswerResponseSchema>

export const UpdateHealthCheckResponseSchema = Type.Object(
  {
    HealthCheck: Type.Intersect([
      HealthCheckSchema,
      Type.Any({
        description:
          'A complex type that contains the response to an <code>UpdateHealthCheck</code> request.',
      }),
    ]),
  },
  {
    ref: 'UpdateHealthCheckResponse',
    description:
      'A complex type that contains the response to the <code>UpdateHealthCheck</code> request.',
  },
)

export type UpdateHealthCheckResponse = Static<typeof UpdateHealthCheckResponseSchema>

export const ResettableElementNameSchema = Type.Union(
  [
    Type.Literal('FullyQualifiedDomainName'),
    Type.Literal('Regions'),
    Type.Literal('ResourcePath'),
    Type.Literal('ChildHealthChecks'),
  ],
  { ref: 'ResettableElementName' },
)

export type ResettableElementName = Static<typeof ResettableElementNameSchema>

export const HealthCheckVersionMismatchSchema = Type.Any({ ref: 'HealthCheckVersionMismatch' })

export type HealthCheckVersionMismatch = Static<typeof HealthCheckVersionMismatchSchema>

export const UpdateHostedZoneCommentResponseSchema = Type.Object(
  {
    HostedZone: Type.Intersect([
      HostedZoneSchema,
      Type.Any({
        description:
          'A complex type that contains the response to the <code>UpdateHostedZoneComment</code> request.',
      }),
    ]),
  },
  {
    ref: 'UpdateHostedZoneCommentResponse',
    description:
      'A complex type that contains the response to the <code>UpdateHostedZoneComment</code> request.',
  },
)

export type UpdateHostedZoneCommentResponse = Static<typeof UpdateHostedZoneCommentResponseSchema>

export const UpdateTrafficPolicyCommentResponseSchema = Type.Object(
  {
    TrafficPolicy: Type.Intersect([
      TrafficPolicySchema,
      Type.Any({
        description: 'A complex type that contains settings for the specified traffic policy.',
      }),
    ]),
  },
  {
    ref: 'UpdateTrafficPolicyCommentResponse',
    description: 'A complex type that contains the response information for the traffic policy.',
  },
)

export type UpdateTrafficPolicyCommentResponse = Static<
  typeof UpdateTrafficPolicyCommentResponseSchema
>

export const UpdateTrafficPolicyInstanceResponseSchema = Type.Object(
  {
    TrafficPolicyInstance: Type.Intersect([
      TrafficPolicyInstanceSchema,
      Type.Any({
        description:
          'A complex type that contains settings for the updated traffic policy instance.',
      }),
    ]),
  },
  {
    ref: 'UpdateTrafficPolicyInstanceResponse',
    description:
      'A complex type that contains information about the resource record sets that Amazon Route 53 created based on a specified traffic policy.',
  },
)

export type UpdateTrafficPolicyInstanceResponse = Static<
  typeof UpdateTrafficPolicyInstanceResponseSchema
>

export const ConflictingTypesSchema = Type.Any({ ref: 'ConflictingTypes' })

export type ConflictingTypes = Static<typeof ConflictingTypesSchema>

export const ActivateKeySigningKeyRequestSchema = Type.Object(
  {},
  { ref: 'ActivateKeySigningKeyRequest' },
)

export type ActivateKeySigningKeyRequest = Static<typeof ActivateKeySigningKeyRequestSchema>

export const AssociateVPCCommentSchema = Type.String({ ref: 'AssociateVPCComment' })

export type AssociateVPCComment = Static<typeof AssociateVPCCommentSchema>

export const AssociateVPCWithHostedZoneRequestSchema = Type.Object(
  {
    VPC: Type.Intersect([
      VPCSchema,
      Type.Any({
        description:
          'A complex type that contains information about the VPC that you want to associate with a private hosted zone.',
      }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        AssociateVPCCommentSchema,
        Type.Any({ description: ' <i>Optional:</i> A comment about the association request.' }),
      ]),
    ),
  },
  {
    ref: 'AssociateVPCWithHostedZoneRequest',
    description:
      'A complex type that contains information about the request to associate a VPC with a private hosted zone.',
  },
)

export type AssociateVPCWithHostedZoneRequest = Static<
  typeof AssociateVPCWithHostedZoneRequestSchema
>

export const ChangeBatchSchema = Type.Object(
  {
    Comment: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({
          description:
            ' <i>Optional:</i> Any comments you want to include about a change batch request.',
        }),
      ]),
    ),
    Changes: Type.Intersect([
      ChangesSchema,
      Type.Any({ description: 'Information about the changes to make to the record sets.' }),
    ]),
  },
  { ref: 'ChangeBatch', description: 'The information for a change request.' },
)

export type ChangeBatch = Static<typeof ChangeBatchSchema>

export const CidrCollectionChangesSchema = Type.Array(CidrCollectionChangeSchema, {
  ref: 'CidrCollectionChanges',
  minItems: 1,
  maxItems: 1000,
})

export type CidrCollectionChanges = Static<typeof CidrCollectionChangesSchema>

export const ChangeCidrCollectionRequestSchema = Type.Object(
  {
    CollectionVersion: Type.Optional(
      Type.Intersect([
        CollectionVersionSchema,
        Type.Any({
          description:
            '<p>A sequential counter that Amazon Route 53 sets to 1 when you create a collection and increments it by 1 each time you update the collection.</p> <p>We recommend that you use <code>ListCidrCollection</code> to get the current value of <code>CollectionVersion</code> for the collection that you want to update, and then include that value with the change request. This prevents Route 53 from overwriting an intervening update: </p> <ul> <li> <p>If the value in the request matches the value of <code>CollectionVersion</code> in the collection, Route 53 updates the collection.</p> </li> <li> <p>If the value of <code>CollectionVersion</code> in the collection is greater than the value in the request, the collection was changed after you got the version number. Route 53 does not update the collection, and it returns a <code>CidrCollectionVersionMismatch</code> error. </p> </li> </ul>',
        }),
      ]),
    ),
    Changes: Type.Intersect([
      CidrCollectionChangesSchema,
      Type.Any({ description: ' Information about changes to a CIDR collection.' }),
    ]),
  },
  { ref: 'ChangeCidrCollectionRequest' },
)

export type ChangeCidrCollectionRequest = Static<typeof ChangeCidrCollectionRequestSchema>

export const ChangeResourceRecordSetsRequestSchema = Type.Object(
  {
    ChangeBatch: Type.Intersect([
      ChangeBatchSchema,
      Type.Any({
        description:
          'A complex type that contains an optional comment and the <code>Changes</code> element.',
      }),
    ]),
  },
  {
    ref: 'ChangeResourceRecordSetsRequest',
    description: 'A complex type that contains change information for the resource record set.',
  },
)

export type ChangeResourceRecordSetsRequest = Static<typeof ChangeResourceRecordSetsRequestSchema>

export const TagKeyListSchema = Type.Array(Type.Intersect([TagKeySchema, Type.Any()]), {
  ref: 'TagKeyList',
  minItems: 1,
  maxItems: 10,
})

export type TagKeyList = Static<typeof TagKeyListSchema>

export const ChangeTagsForResourceRequestSchema = Type.Object(
  {
    AddTags: Type.Optional(
      Type.Intersect([
        TagListSchema,
        Type.Any({
          description:
            '<p>A complex type that contains a list of the tags that you want to add to the specified health check or hosted zone and/or the tags that you want to edit <code>Value</code> for.</p> <p>You can add a maximum of 10 tags to a health check or a hosted zone.</p>',
        }),
      ]),
    ),
    RemoveTagKeys: Type.Optional(
      Type.Intersect([
        TagKeyListSchema,
        Type.Any({
          description:
            'A complex type that contains a list of the tags that you want to delete from the specified health check or hosted zone. You can specify up to 10 keys.',
        }),
      ]),
    ),
  },
  {
    ref: 'ChangeTagsForResourceRequest',
    description:
      'A complex type that contains information about the tags that you want to add, edit, or delete.',
  },
)

export type ChangeTagsForResourceRequest = Static<typeof ChangeTagsForResourceRequestSchema>

export const CidrNonceSchema = Type.String({
  ref: 'CidrNonce',
  pattern: '\\p{ASCII}+',
  minLength: 1,
  maxLength: 64,
})

export type CidrNonce = Static<typeof CidrNonceSchema>

export const CreateCidrCollectionRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      CollectionNameSchema,
      Type.Any({
        description:
          'A unique identifier for the account that can be used to reference the collection from other API calls.',
      }),
    ]),
    CallerReference: Type.Intersect([
      CidrNonceSchema,
      Type.Any({
        description:
          'A client-specific token that allows requests to be securely retried so that the intended outcome will only occur once, retries receive a similar response, and there are no additional edge cases to handle.',
      }),
    ]),
  },
  { ref: 'CreateCidrCollectionRequest' },
)

export type CreateCidrCollectionRequest = Static<typeof CreateCidrCollectionRequestSchema>

export const ResourceURISchema = Type.String({ ref: 'ResourceURI', maxLength: 1024 })

export type ResourceURI = Static<typeof ResourceURISchema>

export const CreateHealthCheckRequestSchema = Type.Object(
  {
    CallerReference: Type.Intersect([
      HealthCheckNonceSchema,
      Type.Any({
        description:
          "<p>A unique string that identifies the request and that allows you to retry a failed <code>CreateHealthCheck</code> request without the risk of creating two identical health checks:</p> <ul> <li> <p>If you send a <code>CreateHealthCheck</code> request with the same <code>CallerReference</code> and settings as a previous request, and if the health check doesn't exist, Amazon Route 53 creates the health check. If the health check does exist, Route 53 returns the settings for the existing health check.</p> </li> <li> <p>If you send a <code>CreateHealthCheck</code> request with the same <code>CallerReference</code> as a deleted health check, regardless of the settings, Route 53 returns a <code>HealthCheckAlreadyExists</code> error.</p> </li> <li> <p>If you send a <code>CreateHealthCheck</code> request with the same <code>CallerReference</code> as an existing health check but with different settings, Route 53 returns a <code>HealthCheckAlreadyExists</code> error.</p> </li> <li> <p>If you send a <code>CreateHealthCheck</code> request with a unique <code>CallerReference</code> but settings identical to an existing health check, Route 53 creates the health check.</p> </li> </ul>",
      }),
    ]),
    HealthCheckConfig: Type.Intersect([
      HealthCheckConfigSchema,
      Type.Any({ description: 'A complex type that contains settings for a new health check.' }),
    ]),
  },
  {
    ref: 'CreateHealthCheckRequest',
    description: 'A complex type that contains the health check request information.',
  },
)

export type CreateHealthCheckRequest = Static<typeof CreateHealthCheckRequestSchema>

export const CreateHostedZoneRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      DNSNameSchema,
      Type.Any({
        description:
          "<p>The name of the domain. Specify a fully qualified domain name, for example, <i>www.example.com</i>. The trailing dot is optional; Amazon Route 53 assumes that the domain name is fully qualified. This means that Route 53 treats <i>www.example.com</i> (without a trailing dot) and <i>www.example.com.</i> (with a trailing dot) as identical.</p> <p>If you're creating a public hosted zone, this is the name you have registered with your DNS registrar. If your domain name is registered with a registrar other than Route 53, change the name servers for your domain to the set of <code>NameServers</code> that <code>CreateHostedZone</code> returns in <code>DelegationSet</code>.</p>",
      }),
    ]),
    VPC: Type.Optional(
      Type.Intersect([
        VPCSchema,
        Type.Any({
          description:
            '<p>(Private hosted zones only) A complex type that contains information about the Amazon VPC that you\'re associating with this hosted zone.</p> <p>You can specify only one Amazon VPC when you create a private hosted zone. If you are associating a VPC with a hosted zone with this request, the paramaters <code>VPCId</code> and <code>VPCRegion</code> are also required.</p> <p>To associate additional Amazon VPCs with the hosted zone, use <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_AssociateVPCWithHostedZone.html">AssociateVPCWithHostedZone</a> after you create a hosted zone.</p>',
        }),
      ]),
    ),
    CallerReference: Type.Intersect([
      NonceSchema,
      Type.Any({
        description:
          'A unique string that identifies the request and that allows failed <code>CreateHostedZone</code> requests to be retried without the risk of executing the operation twice. You must use a unique <code>CallerReference</code> string every time you submit a <code>CreateHostedZone</code> request. <code>CallerReference</code> can be any unique string, for example, a date/time stamp.',
      }),
    ]),
    HostedZoneConfig: Type.Optional(
      Type.Intersect([
        HostedZoneConfigSchema,
        Type.Any({
          description:
            "<p>(Optional) A complex type that contains the following optional values:</p> <ul> <li> <p>For public and private hosted zones, an optional comment</p> </li> <li> <p>For private hosted zones, an optional <code>PrivateZone</code> element</p> </li> </ul> <p>If you don't specify a comment or the <code>PrivateZone</code> element, omit <code>HostedZoneConfig</code> and the other elements.</p>",
        }),
      ]),
    ),
    DelegationSetId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            '<p>If you want to associate a reusable delegation set with this hosted zone, the ID that Amazon Route 53 assigned to the reusable delegation set when you created it. For more information about reusable delegation sets, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateReusableDelegationSet.html">CreateReusableDelegationSet</a>.</p> <p>If you are using a reusable delegation set to create a public hosted zone for a subdomain, make sure that the parent hosted zone doesn\'t use one or more of the same name servers. If you have overlapping nameservers, the operation will cause a <code>ConflictingDomainsExist</code> error.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateHostedZoneRequest',
    description:
      'A complex type that contains information about the request to create a public or private hosted zone.',
  },
)

export type CreateHostedZoneRequest = Static<typeof CreateHostedZoneRequestSchema>

export const CreateKeySigningKeyRequestSchema = Type.Object(
  {
    CallerReference: Type.Intersect([
      NonceSchema,
      Type.Any({ description: 'A unique string that identifies the request.' }),
    ]),
    HostedZoneId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({ description: 'The unique string (ID) used to identify a hosted zone.' }),
    ]),
    KeyManagementServiceArn: Type.Intersect([
      SigningKeyStringSchema,
      Type.Any({
        description:
          '<p>The Amazon resource name (ARN) for a customer managed key in Key Management Service (KMS). The <code>KeyManagementServiceArn</code> must be unique for each key-signing key (KSK) in a single hosted zone. To see an example of <code>KeyManagementServiceArn</code> that grants the correct permissions for DNSSEC, scroll down to <b>Example</b>. </p> <p>You must configure the customer managed customer managed key as follows:</p> <dl> <dt>Status</dt> <dd> <p>Enabled</p> </dd> <dt>Key spec</dt> <dd> <p>ECC_NIST_P256</p> </dd> <dt>Key usage</dt> <dd> <p>Sign and verify</p> </dd> <dt>Key policy</dt> <dd> <p>The key policy must give permission for the following actions:</p> <ul> <li> <p>DescribeKey</p> </li> <li> <p>GetPublicKey</p> </li> <li> <p>Sign</p> </li> </ul> <p>The key policy must also include the Amazon Route 53 service in the principal for your account. Specify the following:</p> <ul> <li> <p> <code>"Service": "dnssec-route53.amazonaws.com"</code> </p> </li> </ul> </dd> </dl> <p>For more information about working with a customer managed key in KMS, see <a href="https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html">Key Management Service concepts</a>.</p>',
      }),
    ]),
    Name: Type.Intersect([
      SigningKeyNameSchema,
      Type.Any({
        description:
          'A string used to identify a key-signing key (KSK). <code>Name</code> can include numbers, letters, and underscores (_). <code>Name</code> must be unique for each key-signing key in the same hosted zone.',
      }),
    ]),
    Status: Type.Intersect([
      SigningKeyStatusSchema,
      Type.Any({
        description:
          'A string specifying the initial status of the key-signing key (KSK). You can set the value to <code>ACTIVE</code> or <code>INACTIVE</code>.',
      }),
    ]),
  },
  { ref: 'CreateKeySigningKeyRequest' },
)

export type CreateKeySigningKeyRequest = Static<typeof CreateKeySigningKeyRequestSchema>

export const CreateQueryLoggingConfigRequestSchema = Type.Object(
  {
    HostedZoneId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the hosted zone that you want to log queries for. You can log queries only for public hosted zones.',
      }),
    ]),
    CloudWatchLogsLogGroupArn: Type.Intersect([
      CloudWatchLogsLogGroupArnSchema,
      Type.Any({
        description:
          '<p>The Amazon Resource Name (ARN) for the log group that you want to Amazon Route 53 to send query logs to. This is the format of the ARN:</p> <p>arn:aws:logs:<i>region</i>:<i>account-id</i>:log-group:<i>log_group_name</i> </p> <p>To get the ARN for a log group, you can use the CloudWatch console, the <a href="https://docs.aws.amazon.com/AmazonCloudWatchLogs/latest/APIReference/API_DescribeLogGroups.html">DescribeLogGroups</a> API action, the <a href="https://docs.aws.amazon.com/cli/latest/reference/logs/describe-log-groups.html">describe-log-groups</a> command, or the applicable command in one of the Amazon Web Services SDKs.</p>',
      }),
    ]),
  },
  { ref: 'CreateQueryLoggingConfigRequest' },
)

export type CreateQueryLoggingConfigRequest = Static<typeof CreateQueryLoggingConfigRequestSchema>

export const CreateReusableDelegationSetRequestSchema = Type.Object(
  {
    CallerReference: Type.Intersect([
      NonceSchema,
      Type.Any({
        description:
          'A unique string that identifies the request, and that allows you to retry failed <code>CreateReusableDelegationSet</code> requests without the risk of executing the operation twice. You must use a unique <code>CallerReference</code> string every time you submit a <code>CreateReusableDelegationSet</code> request. <code>CallerReference</code> can be any unique string, for example a date/time stamp.',
      }),
    ]),
    HostedZoneId: Type.Optional(
      Type.Intersect([
        ResourceIdSchema,
        Type.Any({
          description:
            'If you want to mark the delegation set for an existing hosted zone as reusable, the ID for that hosted zone.',
        }),
      ]),
    ),
  },
  { ref: 'CreateReusableDelegationSetRequest' },
)

export type CreateReusableDelegationSetRequest = Static<
  typeof CreateReusableDelegationSetRequestSchema
>

export const CreateTrafficPolicyInstanceRequestSchema = Type.Object(
  {
    HostedZoneId: Type.Intersect([
      ResourceIdSchema,
      Type.Any({
        description:
          'The ID of the hosted zone that you want Amazon Route 53 to create resource record sets in by using the configuration in a traffic policy.',
      }),
    ]),
    Name: Type.Intersect([
      DNSNameSchema,
      Type.Any({
        description:
          'The domain name (such as example.com) or subdomain name (such as www.example.com) for which Amazon Route 53 responds to DNS queries by using the resource record sets that Route 53 creates for this traffic policy instance.',
      }),
    ]),
    TTL: Type.Intersect([
      TTLSchema,
      Type.Any({
        description:
          '(Optional) The TTL that you want Amazon Route 53 to assign to all of the resource record sets that it creates in the specified hosted zone.',
      }),
    ]),
    TrafficPolicyId: Type.Intersect([
      TrafficPolicyIdSchema,
      Type.Any({
        description:
          'The ID of the traffic policy that you want to use to create resource record sets in the specified hosted zone.',
      }),
    ]),
    TrafficPolicyVersion: Type.Intersect([
      TrafficPolicyVersionSchema,
      Type.Any({
        description:
          'The version of the traffic policy that you want to use to create resource record sets in the specified hosted zone.',
      }),
    ]),
  },
  {
    ref: 'CreateTrafficPolicyInstanceRequest',
    description:
      'A complex type that contains information about the resource record sets that you want to create based on a specified traffic policy.',
  },
)

export type CreateTrafficPolicyInstanceRequest = Static<
  typeof CreateTrafficPolicyInstanceRequestSchema
>

export const CreateTrafficPolicyRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      TrafficPolicyNameSchema,
      Type.Any({ description: 'The name of the traffic policy.' }),
    ]),
    Document: Type.Intersect([
      TrafficPolicyDocumentSchema,
      Type.Any({
        description:
          'The definition of this traffic policy in JSON format. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/api-policies-traffic-policy-document-format.html">Traffic Policy Document Format</a>.',
      }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        TrafficPolicyCommentSchema,
        Type.Any({
          description: '(Optional) Any comments that you want to include about the traffic policy.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateTrafficPolicyRequest',
    description:
      'A complex type that contains information about the traffic policy that you want to create.',
  },
)

export type CreateTrafficPolicyRequest = Static<typeof CreateTrafficPolicyRequestSchema>

export const CreateTrafficPolicyVersionRequestSchema = Type.Object(
  {
    Document: Type.Intersect([
      TrafficPolicyDocumentSchema,
      Type.Any({
        description:
          'The definition of this version of the traffic policy, in JSON format. You specified the JSON in the <code>CreateTrafficPolicyVersion</code> request. For more information about the JSON format, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_CreateTrafficPolicy.html">CreateTrafficPolicy</a>.',
      }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        TrafficPolicyCommentSchema,
        Type.Any({
          description:
            'The comment that you specified in the <code>CreateTrafficPolicyVersion</code> request, if any.',
        }),
      ]),
    ),
  },
  {
    ref: 'CreateTrafficPolicyVersionRequest',
    description:
      'A complex type that contains information about the traffic policy that you want to create a new version for.',
  },
)

export type CreateTrafficPolicyVersionRequest = Static<
  typeof CreateTrafficPolicyVersionRequestSchema
>

export const CreateVPCAssociationAuthorizationRequestSchema = Type.Object(
  {
    VPC: Type.Intersect([
      VPCSchema,
      Type.Any({
        description:
          'A complex type that contains the VPC ID and region for the VPC that you want to authorize associating with your hosted zone.',
      }),
    ]),
  },
  {
    ref: 'CreateVPCAssociationAuthorizationRequest',
    description:
      'A complex type that contains information about the request to authorize associating a VPC with your private hosted zone. Authorization is only required when a private hosted zone and a VPC were created by using different accounts.',
  },
)

export type CreateVPCAssociationAuthorizationRequest = Static<
  typeof CreateVPCAssociationAuthorizationRequestSchema
>

export const DeactivateKeySigningKeyRequestSchema = Type.Object(
  {},
  { ref: 'DeactivateKeySigningKeyRequest' },
)

export type DeactivateKeySigningKeyRequest = Static<typeof DeactivateKeySigningKeyRequestSchema>

export const DeleteCidrCollectionRequestSchema = Type.Object(
  {},
  { ref: 'DeleteCidrCollectionRequest' },
)

export type DeleteCidrCollectionRequest = Static<typeof DeleteCidrCollectionRequestSchema>

export const DeleteHealthCheckRequestSchema = Type.Object(
  {},
  { ref: 'DeleteHealthCheckRequest', description: 'This action deletes a health check.' },
)

export type DeleteHealthCheckRequest = Static<typeof DeleteHealthCheckRequestSchema>

export const DeleteHostedZoneRequestSchema = Type.Object(
  {},
  { ref: 'DeleteHostedZoneRequest', description: 'A request to delete a hosted zone.' },
)

export type DeleteHostedZoneRequest = Static<typeof DeleteHostedZoneRequestSchema>

export const DeleteKeySigningKeyRequestSchema = Type.Object(
  {},
  { ref: 'DeleteKeySigningKeyRequest' },
)

export type DeleteKeySigningKeyRequest = Static<typeof DeleteKeySigningKeyRequestSchema>

export const DeleteQueryLoggingConfigRequestSchema = Type.Object(
  {},
  { ref: 'DeleteQueryLoggingConfigRequest' },
)

export type DeleteQueryLoggingConfigRequest = Static<typeof DeleteQueryLoggingConfigRequestSchema>

export const DeleteReusableDelegationSetRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteReusableDelegationSetRequest',
    description: 'A request to delete a reusable delegation set.',
  },
)

export type DeleteReusableDelegationSetRequest = Static<
  typeof DeleteReusableDelegationSetRequestSchema
>

export const DeleteTrafficPolicyInstanceRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteTrafficPolicyInstanceRequest',
    description: 'A request to delete a specified traffic policy instance.',
  },
)

export type DeleteTrafficPolicyInstanceRequest = Static<
  typeof DeleteTrafficPolicyInstanceRequestSchema
>

export const DeleteTrafficPolicyRequestSchema = Type.Object(
  {},
  {
    ref: 'DeleteTrafficPolicyRequest',
    description: 'A request to delete a specified traffic policy version.',
  },
)

export type DeleteTrafficPolicyRequest = Static<typeof DeleteTrafficPolicyRequestSchema>

export const DeleteVPCAssociationAuthorizationRequestSchema = Type.Object(
  {
    VPC: Type.Intersect([
      VPCSchema,
      Type.Any({
        description:
          'When removing authorization to associate a VPC that was created by one Amazon Web Services account with a hosted zone that was created with a different Amazon Web Services account, a complex type that includes the ID and region of the VPC.',
      }),
    ]),
  },
  {
    ref: 'DeleteVPCAssociationAuthorizationRequest',
    description:
      'A complex type that contains information about the request to remove authorization to associate a VPC that was created by one Amazon Web Services account with a hosted zone that was created with a different Amazon Web Services account. ',
  },
)

export type DeleteVPCAssociationAuthorizationRequest = Static<
  typeof DeleteVPCAssociationAuthorizationRequestSchema
>

export const DisableHostedZoneDNSSECRequestSchema = Type.Object(
  {},
  { ref: 'DisableHostedZoneDNSSECRequest' },
)

export type DisableHostedZoneDNSSECRequest = Static<typeof DisableHostedZoneDNSSECRequestSchema>

export const DisassociateVPCCommentSchema = Type.String({ ref: 'DisassociateVPCComment' })

export type DisassociateVPCComment = Static<typeof DisassociateVPCCommentSchema>

export const DisassociateVPCFromHostedZoneRequestSchema = Type.Object(
  {
    VPC: Type.Intersect([
      VPCSchema,
      Type.Any({
        description:
          "A complex type that contains information about the VPC that you're disassociating from the specified hosted zone.",
      }),
    ]),
    Comment: Type.Optional(
      Type.Intersect([
        DisassociateVPCCommentSchema,
        Type.Any({ description: ' <i>Optional:</i> A comment about the disassociation request.' }),
      ]),
    ),
  },
  {
    ref: 'DisassociateVPCFromHostedZoneRequest',
    description:
      'A complex type that contains information about the VPC that you want to disassociate from a specified private hosted zone.',
  },
)

export type DisassociateVPCFromHostedZoneRequest = Static<
  typeof DisassociateVPCFromHostedZoneRequestSchema
>

export const EnableHostedZoneDNSSECRequestSchema = Type.Object(
  {},
  { ref: 'EnableHostedZoneDNSSECRequest' },
)

export type EnableHostedZoneDNSSECRequest = Static<typeof EnableHostedZoneDNSSECRequestSchema>

export const GetAccountLimitRequestSchema = Type.Object(
  {},
  {
    ref: 'GetAccountLimitRequest',
    description:
      'A complex type that contains information about the request to create a hosted zone.',
  },
)

export type GetAccountLimitRequest = Static<typeof GetAccountLimitRequestSchema>

export const GetChangeRequestSchema = Type.Object(
  {},
  { ref: 'GetChangeRequest', description: 'The input for a GetChange request.' },
)

export type GetChangeRequest = Static<typeof GetChangeRequestSchema>

export const GetCheckerIpRangesRequestSchema = Type.Object(
  {},
  { ref: 'GetCheckerIpRangesRequest', description: 'Empty request.' },
)

export type GetCheckerIpRangesRequest = Static<typeof GetCheckerIpRangesRequestSchema>

export const GetDNSSECRequestSchema = Type.Object({}, { ref: 'GetDNSSECRequest' })

export type GetDNSSECRequest = Static<typeof GetDNSSECRequestSchema>

export const GetGeoLocationRequestSchema = Type.Object(
  {},
  {
    ref: 'GetGeoLocationRequest',
    description:
      'A request for information about whether a specified geographic location is supported for Amazon Route 53 geolocation resource record sets.',
  },
)

export type GetGeoLocationRequest = Static<typeof GetGeoLocationRequestSchema>

export const GetHealthCheckCountRequestSchema = Type.Object(
  {},
  {
    ref: 'GetHealthCheckCountRequest',
    description:
      'A request for the number of health checks that are associated with the current Amazon Web Services account.',
  },
)

export type GetHealthCheckCountRequest = Static<typeof GetHealthCheckCountRequestSchema>

export const GetHealthCheckLastFailureReasonRequestSchema = Type.Object(
  {},
  {
    ref: 'GetHealthCheckLastFailureReasonRequest',
    description: 'A request for the reason that a health check failed most recently.',
  },
)

export type GetHealthCheckLastFailureReasonRequest = Static<
  typeof GetHealthCheckLastFailureReasonRequestSchema
>

export const GetHealthCheckRequestSchema = Type.Object(
  {},
  {
    ref: 'GetHealthCheckRequest',
    description: 'A request to get information about a specified health check. ',
  },
)

export type GetHealthCheckRequest = Static<typeof GetHealthCheckRequestSchema>

export const GetHealthCheckStatusRequestSchema = Type.Object(
  {},
  {
    ref: 'GetHealthCheckStatusRequest',
    description: 'A request to get the status for a health check.',
  },
)

export type GetHealthCheckStatusRequest = Static<typeof GetHealthCheckStatusRequestSchema>

export const GetHostedZoneCountRequestSchema = Type.Object(
  {},
  {
    ref: 'GetHostedZoneCountRequest',
    description:
      'A request to retrieve a count of all the hosted zones that are associated with the current Amazon Web Services account.',
  },
)

export type GetHostedZoneCountRequest = Static<typeof GetHostedZoneCountRequestSchema>

export const GetHostedZoneLimitRequestSchema = Type.Object(
  {},
  {
    ref: 'GetHostedZoneLimitRequest',
    description:
      'A complex type that contains information about the request to create a hosted zone.',
  },
)

export type GetHostedZoneLimitRequest = Static<typeof GetHostedZoneLimitRequestSchema>

export const GetHostedZoneRequestSchema = Type.Object(
  {},
  {
    ref: 'GetHostedZoneRequest',
    description: 'A request to get information about a specified hosted zone. ',
  },
)

export type GetHostedZoneRequest = Static<typeof GetHostedZoneRequestSchema>

export const GetQueryLoggingConfigRequestSchema = Type.Object(
  {},
  { ref: 'GetQueryLoggingConfigRequest' },
)

export type GetQueryLoggingConfigRequest = Static<typeof GetQueryLoggingConfigRequestSchema>

export const GetReusableDelegationSetLimitRequestSchema = Type.Object(
  {},
  {
    ref: 'GetReusableDelegationSetLimitRequest',
    description:
      'A complex type that contains information about the request to create a hosted zone.',
  },
)

export type GetReusableDelegationSetLimitRequest = Static<
  typeof GetReusableDelegationSetLimitRequestSchema
>

export const GetReusableDelegationSetRequestSchema = Type.Object(
  {},
  {
    ref: 'GetReusableDelegationSetRequest',
    description: 'A request to get information about a specified reusable delegation set.',
  },
)

export type GetReusableDelegationSetRequest = Static<typeof GetReusableDelegationSetRequestSchema>

export const GetTrafficPolicyInstanceCountRequestSchema = Type.Object(
  {},
  {
    ref: 'GetTrafficPolicyInstanceCountRequest',
    description:
      'Request to get the number of traffic policy instances that are associated with the current Amazon Web Services account.',
  },
)

export type GetTrafficPolicyInstanceCountRequest = Static<
  typeof GetTrafficPolicyInstanceCountRequestSchema
>

export const GetTrafficPolicyInstanceRequestSchema = Type.Object(
  {},
  {
    ref: 'GetTrafficPolicyInstanceRequest',
    description: 'Gets information about a specified traffic policy instance.',
  },
)

export type GetTrafficPolicyInstanceRequest = Static<typeof GetTrafficPolicyInstanceRequestSchema>

export const GetTrafficPolicyRequestSchema = Type.Object(
  {},
  {
    ref: 'GetTrafficPolicyRequest',
    description: 'Gets information about a specific traffic policy version.',
  },
)

export type GetTrafficPolicyRequest = Static<typeof GetTrafficPolicyRequestSchema>

export const MaxResultsSchema = Type.String({ ref: 'MaxResults' })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListCidrBlocksRequestSchema = Type.Object({}, { ref: 'ListCidrBlocksRequest' })

export type ListCidrBlocksRequest = Static<typeof ListCidrBlocksRequestSchema>

export const ListCidrCollectionsRequestSchema = Type.Object(
  {},
  { ref: 'ListCidrCollectionsRequest' },
)

export type ListCidrCollectionsRequest = Static<typeof ListCidrCollectionsRequestSchema>

export const ListCidrLocationsRequestSchema = Type.Object({}, { ref: 'ListCidrLocationsRequest' })

export type ListCidrLocationsRequest = Static<typeof ListCidrLocationsRequestSchema>

export const ListGeoLocationsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListGeoLocationsRequest',
    description:
      'A request to get a list of geographic locations that Amazon Route 53 supports for geolocation resource record sets. ',
  },
)

export type ListGeoLocationsRequest = Static<typeof ListGeoLocationsRequestSchema>

export const ListHealthChecksRequestSchema = Type.Object(
  {},
  {
    ref: 'ListHealthChecksRequest',
    description:
      'A request to retrieve a list of the health checks that are associated with the current Amazon Web Services account.',
  },
)

export type ListHealthChecksRequest = Static<typeof ListHealthChecksRequestSchema>

export const ListHostedZonesByNameRequestSchema = Type.Object(
  {},
  {
    ref: 'ListHostedZonesByNameRequest',
    description:
      'Retrieves a list of the public and private hosted zones that are associated with the current Amazon Web Services account in ASCII order by domain name. ',
  },
)

export type ListHostedZonesByNameRequest = Static<typeof ListHostedZonesByNameRequestSchema>

export const ListHostedZonesByVPCRequestSchema = Type.Object(
  {},
  {
    ref: 'ListHostedZonesByVPCRequest',
    description:
      'Lists all the private hosted zones that a specified VPC is associated with, regardless of which Amazon Web Services account created the hosted zones.',
  },
)

export type ListHostedZonesByVPCRequest = Static<typeof ListHostedZonesByVPCRequestSchema>

export const ListHostedZonesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListHostedZonesRequest',
    description:
      'A request to retrieve a list of the public and private hosted zones that are associated with the current Amazon Web Services account.',
  },
)

export type ListHostedZonesRequest = Static<typeof ListHostedZonesRequestSchema>

export const ListQueryLoggingConfigsRequestSchema = Type.Object(
  {},
  { ref: 'ListQueryLoggingConfigsRequest' },
)

export type ListQueryLoggingConfigsRequest = Static<typeof ListQueryLoggingConfigsRequestSchema>

export const ListResourceRecordSetsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListResourceRecordSetsRequest',
    description:
      'A request for the resource record sets that are associated with a specified hosted zone.',
  },
)

export type ListResourceRecordSetsRequest = Static<typeof ListResourceRecordSetsRequestSchema>

export const ListReusableDelegationSetsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListReusableDelegationSetsRequest',
    description:
      'A request to get a list of the reusable delegation sets that are associated with the current Amazon Web Services account.',
  },
)

export type ListReusableDelegationSetsRequest = Static<
  typeof ListReusableDelegationSetsRequestSchema
>

export const ListTagsForResourceRequestSchema = Type.Object(
  {},
  {
    ref: 'ListTagsForResourceRequest',
    description:
      'A complex type containing information about a request for a list of the tags that are associated with an individual resource.',
  },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const TagResourceIdListSchema = Type.Array(
  Type.Intersect([TagResourceIdSchema, Type.Any()]),
  { ref: 'TagResourceIdList', minItems: 1, maxItems: 10 },
)

export type TagResourceIdList = Static<typeof TagResourceIdListSchema>

export const ListTagsForResourcesRequestSchema = Type.Object(
  {
    ResourceIds: Type.Intersect([
      TagResourceIdListSchema,
      Type.Any({
        description:
          'A complex type that contains the ResourceId element for each resource for which you want to get a list of tags.',
      }),
    ]),
  },
  {
    ref: 'ListTagsForResourcesRequest',
    description:
      'A complex type that contains information about the health checks or hosted zones for which you want to list tags.',
  },
)

export type ListTagsForResourcesRequest = Static<typeof ListTagsForResourcesRequestSchema>

export const ListTrafficPoliciesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListTrafficPoliciesRequest',
    description:
      'A complex type that contains the information about the request to list the traffic policies that are associated with the current Amazon Web Services account.',
  },
)

export type ListTrafficPoliciesRequest = Static<typeof ListTrafficPoliciesRequestSchema>

export const ListTrafficPolicyInstancesByHostedZoneRequestSchema = Type.Object(
  {},
  {
    ref: 'ListTrafficPolicyInstancesByHostedZoneRequest',
    description:
      'A request for the traffic policy instances that you created in a specified hosted zone.',
  },
)

export type ListTrafficPolicyInstancesByHostedZoneRequest = Static<
  typeof ListTrafficPolicyInstancesByHostedZoneRequestSchema
>

export const ListTrafficPolicyInstancesByPolicyRequestSchema = Type.Object(
  {},
  {
    ref: 'ListTrafficPolicyInstancesByPolicyRequest',
    description:
      'A complex type that contains the information about the request to list your traffic policy instances.',
  },
)

export type ListTrafficPolicyInstancesByPolicyRequest = Static<
  typeof ListTrafficPolicyInstancesByPolicyRequestSchema
>

export const ListTrafficPolicyInstancesRequestSchema = Type.Object(
  {},
  {
    ref: 'ListTrafficPolicyInstancesRequest',
    description:
      'A request to get information about the traffic policy instances that you created by using the current Amazon Web Services account.',
  },
)

export type ListTrafficPolicyInstancesRequest = Static<
  typeof ListTrafficPolicyInstancesRequestSchema
>

export const ListTrafficPolicyVersionsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListTrafficPolicyVersionsRequest',
    description:
      'A complex type that contains the information about the request to list your traffic policies.',
  },
)

export type ListTrafficPolicyVersionsRequest = Static<typeof ListTrafficPolicyVersionsRequestSchema>

export const ListVPCAssociationAuthorizationsRequestSchema = Type.Object(
  {},
  {
    ref: 'ListVPCAssociationAuthorizationsRequest',
    description:
      'A complex type that contains information about that can be associated with your hosted zone.',
  },
)

export type ListVPCAssociationAuthorizationsRequest = Static<
  typeof ListVPCAssociationAuthorizationsRequestSchema
>

export const ResettableElementNameListSchema = Type.Array(
  Type.Intersect([ResettableElementNameSchema, Type.Any()]),
  { ref: 'ResettableElementNameList', maxItems: 64 },
)

export type ResettableElementNameList = Static<typeof ResettableElementNameListSchema>

export const SubnetMaskSchema = Type.String({ ref: 'SubnetMask', minLength: 0, maxLength: 3 })

export type SubnetMask = Static<typeof SubnetMaskSchema>

export const TestDNSAnswerRequestSchema = Type.Object(
  {},
  {
    ref: 'TestDNSAnswerRequest',
    description:
      'Gets the value that Amazon Route 53 returns in response to a DNS request for a specified record name and type. You can optionally specify the IP address of a DNS resolver, an EDNS0 client subnet IP address, and a subnet mask. ',
  },
)

export type TestDNSAnswerRequest = Static<typeof TestDNSAnswerRequestSchema>

export const UpdateHealthCheckRequestSchema = Type.Object(
  {
    HealthCheckVersion: Type.Optional(
      Type.Intersect([
        HealthCheckVersionSchema,
        Type.Any({
          description:
            '<p>A sequential counter that Amazon Route 53 sets to <code>1</code> when you create a health check and increments by 1 each time you update settings for the health check.</p> <p>We recommend that you use <code>GetHealthCheck</code> or <code>ListHealthChecks</code> to get the current value of <code>HealthCheckVersion</code> for the health check that you want to update, and that you include that value in your <code>UpdateHealthCheck</code> request. This prevents Route 53 from overwriting an intervening update:</p> <ul> <li> <p>If the value in the <code>UpdateHealthCheck</code> request matches the value of <code>HealthCheckVersion</code> in the health check, Route 53 updates the health check with the new settings.</p> </li> <li> <p>If the value of <code>HealthCheckVersion</code> in the health check is greater, the health check was changed after you got the version number. Route 53 does not update the health check, and it returns a <code>HealthCheckVersionMismatch</code> error.</p> </li> </ul>',
        }),
      ]),
    ),
    IPAddress: Type.Optional(
      Type.Intersect([
        IPAddressSchema,
        Type.Any({
          description:
            '<p>The IPv4 or IPv6 IP address for the endpoint that you want Amazon Route 53 to perform health checks on. If you don\'t specify a value for <code>IPAddress</code>, Route 53 sends a DNS request to resolve the domain name that you specify in <code>FullyQualifiedDomainName</code> at the interval that you specify in <code>RequestInterval</code>. Using an IP address that is returned by DNS, Route 53 then checks the health of the endpoint.</p> <p>Use one of the following formats for the value of <code>IPAddress</code>: </p> <ul> <li> <p> <b>IPv4 address</b>: four values between 0 and 255, separated by periods (.), for example, <code>192.0.2.44</code>.</p> </li> <li> <p> <b>IPv6 address</b>: eight groups of four hexadecimal values, separated by colons (:), for example, <code>2001:0db8:85a3:0000:0000:abcd:0001:2345</code>. You can also shorten IPv6 addresses as described in RFC 5952, for example, <code>2001:db8:85a3::abcd:1:2345</code>.</p> </li> </ul> <p>If the endpoint is an EC2 instance, we recommend that you create an Elastic IP address, associate it with your EC2 instance, and specify the Elastic IP address for <code>IPAddress</code>. This ensures that the IP address of your instance never changes. For more information, see the applicable documentation:</p> <ul> <li> <p>Linux: <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html">Elastic IP Addresses (EIP)</a> in the <i>Amazon EC2 User Guide for Linux Instances</i> </p> </li> <li> <p>Windows: <a href="https://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/elastic-ip-addresses-eip.html">Elastic IP Addresses (EIP)</a> in the <i>Amazon EC2 User Guide for Windows Instances</i> </p> </li> </ul> <note> <p>If a health check already has a value for <code>IPAddress</code>, you can change the value. However, you can\'t update an existing health check to add or remove the value of <code>IPAddress</code>. </p> </note> <p>For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-FullyQualifiedDomainName">FullyQualifiedDomainName</a>. </p> <p>Constraints: Route 53 can\'t check the health of endpoints for which the IP address is in local, private, non-routable, or multicast ranges. For more information about IP addresses for which you can\'t create health checks, see the following documents:</p> <ul> <li> <p> <a href="https://tools.ietf.org/html/rfc5735">RFC 5735, Special Use IPv4 Addresses</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc6598">RFC 6598, IANA-Reserved IPv4 Prefix for Shared Address Space</a> </p> </li> <li> <p> <a href="https://tools.ietf.org/html/rfc5156">RFC 5156, Special-Use IPv6 Addresses</a> </p> </li> </ul>',
        }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PortSchema,
        Type.Any({
          description:
            "<p>The port on the endpoint that you want Amazon Route 53 to perform health checks on.</p> <note> <p>Don't specify a value for <code>Port</code> when you specify a value for <code>Type</code> of <code>CLOUDWATCH_METRIC</code> or <code>CALCULATED</code>.</p> </note>",
        }),
      ]),
    ),
    ResourcePath: Type.Optional(
      Type.Intersect([
        ResourcePathSchema,
        Type.Any({
          description:
            '<p>The path that you want Amazon Route 53 to request when performing health checks. The path can be any value for which your endpoint will return an HTTP status code of 2xx or 3xx when the endpoint is healthy, for example the file /docs/route53-health-check.html. You can also include query string parameters, for example, <code>/welcome.html?language=jp&amp;login=y</code>. </p> <p>Specify this value only if you want to change it.</p>',
        }),
      ]),
    ),
    FullyQualifiedDomainName: Type.Optional(
      Type.Intersect([
        FullyQualifiedDomainNameSchema,
        Type.Any({
          description:
            "<p>Amazon Route 53 behavior depends on whether you specify a value for <code>IPAddress</code>.</p> <note> <p>If a health check already has a value for <code>IPAddress</code>, you can change the value. However, you can't update an existing health check to add or remove the value of <code>IPAddress</code>. </p> </note> <p> <b>If you specify a value for</b> <code>IPAddress</code>:</p> <p>Route 53 sends health check requests to the specified IPv4 or IPv6 address and passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header for all health checks except TCP health checks. This is typically the fully qualified DNS name of the endpoint on which you want Route 53 to perform health checks.</p> <p>When Route 53 checks the health of an endpoint, here is how it constructs the <code>Host</code> header:</p> <ul> <li> <p>If you specify a value of <code>80</code> for <code>Port</code> and <code>HTTP</code> or <code>HTTP_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>Host</code> header.</p> </li> <li> <p>If you specify a value of <code>443</code> for <code>Port</code> and <code>HTTPS</code> or <code>HTTPS_STR_MATCH</code> for <code>Type</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>Host</code> header.</p> </li> <li> <p>If you specify another value for <code>Port</code> and any value except <code>TCP</code> for <code>Type</code>, Route 53 passes <i> <code>FullyQualifiedDomainName</code>:<code>Port</code> </i> to the endpoint in the <code>Host</code> header.</p> </li> </ul> <p>If you don't specify a value for <code>FullyQualifiedDomainName</code>, Route 53 substitutes the value of <code>IPAddress</code> in the <code>Host</code> header in each of the above cases.</p> <p> <b>If you don't specify a value for</b> <code>IPAddress</code>:</p> <p>If you don't specify a value for <code>IPAddress</code>, Route 53 sends a DNS request to the domain that you specify in <code>FullyQualifiedDomainName</code> at the interval you specify in <code>RequestInterval</code>. Using an IPv4 address that is returned by DNS, Route 53 then checks the health of the endpoint.</p> <note> <p>If you don't specify a value for <code>IPAddress</code>, Route 53 uses only IPv4 to send health checks to the endpoint. If there's no resource record set with a type of A for the name that you specify for <code>FullyQualifiedDomainName</code>, the health check fails with a \"DNS resolution failed\" error.</p> </note> <p>If you want to check the health of weighted, latency, or failover resource record sets and you choose to specify the endpoint only by <code>FullyQualifiedDomainName</code>, we recommend that you create a separate health check for each endpoint. For example, create a health check for each HTTP server that is serving content for www.example.com. For the value of <code>FullyQualifiedDomainName</code>, specify the domain name of the server (such as <code>us-east-2-www.example.com</code>), not the name of the resource record sets (www.example.com).</p> <important> <p>In this configuration, if the value of <code>FullyQualifiedDomainName</code> matches the name of the resource record sets and you then associate the health check with those resource record sets, health check results will be unpredictable.</p> </important> <p>In addition, if the value of <code>Type</code> is <code>HTTP</code>, <code>HTTPS</code>, <code>HTTP_STR_MATCH</code>, or <code>HTTPS_STR_MATCH</code>, Route 53 passes the value of <code>FullyQualifiedDomainName</code> in the <code>Host</code> header, as it does when you specify a value for <code>IPAddress</code>. If the value of <code>Type</code> is <code>TCP</code>, Route 53 doesn't pass a <code>Host</code> header.</p>",
        }),
      ]),
    ),
    SearchString: Type.Optional(
      Type.Intersect([
        SearchStringSchema,
        Type.Any({
          description:
            "If the value of <code>Type</code> is <code>HTTP_STR_MATCH</code> or <code>HTTPS_STR_MATCH</code>, the string that you want Amazon Route 53 to search for in the response body from the specified resource. If the string appears in the response body, Route 53 considers the resource healthy. (You can't change the value of <code>Type</code> when you update a health check.)",
        }),
      ]),
    ),
    FailureThreshold: Type.Optional(
      Type.Intersect([
        FailureThresholdSchema,
        Type.Any({
          description:
            '<p>The number of consecutive health checks that an endpoint must pass or fail for Amazon Route 53 to change the current status of the endpoint from unhealthy to healthy or vice versa. For more information, see <a href="https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html">How Amazon Route 53 Determines Whether an Endpoint Is Healthy</a> in the <i>Amazon Route 53 Developer Guide</i>.</p> <p>If you don\'t specify a value for <code>FailureThreshold</code>, the default value is three health checks.</p>',
        }),
      ]),
    ),
    Inverted: Type.Optional(
      Type.Intersect([
        InvertedSchema,
        Type.Any({
          description:
            'Specify whether you want Amazon Route 53 to invert the status of a health check, for example, to consider a health check unhealthy when it otherwise would be considered healthy.',
        }),
      ]),
    ),
    Disabled: Type.Optional(
      Type.Intersect([
        DisabledSchema,
        Type.Any({
          description:
            '<p>Stops Route 53 from performing health checks. When you disable a health check, here\'s what happens:</p> <ul> <li> <p> <b>Health checks that check the health of endpoints:</b> Route 53 stops submitting requests to your application, server, or other resource.</p> </li> <li> <p> <b>Calculated health checks:</b> Route 53 stops aggregating the status of the referenced health checks.</p> </li> <li> <p> <b>Health checks that monitor CloudWatch alarms:</b> Route 53 stops monitoring the corresponding CloudWatch metrics.</p> </li> </ul> <p>After you disable a health check, Route 53 considers the status of the health check to always be healthy. If you configured DNS failover, Route 53 continues to route traffic to the corresponding resources. If you want to stop routing traffic to a resource, change the value of <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-Inverted">Inverted</a>. </p> <p>Charges for a health check still apply when the health check is disabled. For more information, see <a href="http://aws.amazon.com/route53/pricing/">Amazon Route 53 Pricing</a>.</p>',
        }),
      ]),
    ),
    HealthThreshold: Type.Optional(
      Type.Intersect([
        HealthThresholdSchema,
        Type.Any({
          description:
            '<p>The number of child health checks that are associated with a <code>CALCULATED</code> health that Amazon Route 53 must consider healthy for the <code>CALCULATED</code> health check to be considered healthy. To specify the child health checks that you want to associate with a <code>CALCULATED</code> health check, use the <code>ChildHealthChecks</code> and <code>ChildHealthCheck</code> elements.</p> <p>Note the following:</p> <ul> <li> <p>If you specify a number greater than the number of child health checks, Route 53 always considers this health check to be unhealthy.</p> </li> <li> <p>If you specify <code>0</code>, Route 53 always considers this health check to be healthy.</p> </li> </ul>',
        }),
      ]),
    ),
    ChildHealthChecks: Type.Optional(
      Type.Intersect([
        ChildHealthCheckListSchema,
        Type.Any({
          description:
            'A complex type that contains one <code>ChildHealthCheck</code> element for each health check that you want to associate with a <code>CALCULATED</code> health check.',
        }),
      ]),
    ),
    EnableSNI: Type.Optional(
      Type.Intersect([
        EnableSNISchema,
        Type.Any({
          description:
            "<p>Specify whether you want Amazon Route 53 to send the value of <code>FullyQualifiedDomainName</code> to the endpoint in the <code>client_hello</code> message during <code>TLS</code> negotiation. This allows the endpoint to respond to <code>HTTPS</code> health check requests with the applicable SSL/TLS certificate.</p> <p>Some endpoints require that HTTPS requests include the host name in the <code>client_hello</code> message. If you don't enable SNI, the status of the health check will be SSL alert <code>handshake_failure</code>. A health check can also have that status for other reasons. If SNI is enabled and you're still getting the error, check the SSL/TLS configuration on your endpoint and confirm that your certificate is valid.</p> <p>The SSL/TLS certificate on your endpoint includes a domain name in the <code>Common Name</code> field and possibly several more in the <code>Subject Alternative Names</code> field. One of the domain names in the certificate should match the value that you specify for <code>FullyQualifiedDomainName</code>. If the endpoint responds to the <code>client_hello</code> message with a certificate that does not include the domain name that you specified in <code>FullyQualifiedDomainName</code>, a health checker will retry the handshake. In the second attempt, the health checker will omit <code>FullyQualifiedDomainName</code> from the <code>client_hello</code> message.</p>",
        }),
      ]),
    ),
    Regions: Type.Optional(
      Type.Intersect([
        HealthCheckRegionListSchema,
        Type.Any({
          description:
            'A complex type that contains one <code>Region</code> element for each region that you want Amazon Route 53 health checkers to check the specified endpoint from.',
        }),
      ]),
    ),
    AlarmIdentifier: Type.Optional(
      Type.Intersect([
        AlarmIdentifierSchema,
        Type.Any({
          description:
            'A complex type that identifies the CloudWatch alarm that you want Amazon Route 53 health checkers to use to determine whether the specified health check is healthy.',
        }),
      ]),
    ),
    InsufficientDataHealthStatus: Type.Optional(
      Type.Intersect([
        InsufficientDataHealthStatusSchema,
        Type.Any({
          description:
            '<p>When CloudWatch has insufficient data about the metric to determine the alarm state, the status that you want Amazon Route 53 to assign to the health check:</p> <ul> <li> <p> <code>Healthy</code>: Route 53 considers the health check to be healthy.</p> </li> <li> <p> <code>Unhealthy</code>: Route 53 considers the health check to be unhealthy.</p> </li> <li> <p> <code>LastKnownStatus</code>: By default, Route 53 uses the status of the health check from the last time CloudWatch had sufficient data to determine the alarm state. For new health checks that have no last known status, the status for the health check is healthy.</p> </li> </ul>',
        }),
      ]),
    ),
    ResetElements: Type.Optional(
      Type.Intersect([
        ResettableElementNameListSchema,
        Type.Any({
          description:
            '<p>A complex type that contains one <code>ResettableElementName</code> element for each element that you want to reset to the default value. Valid values for <code>ResettableElementName</code> include the following:</p> <ul> <li> <p> <code>ChildHealthChecks</code>: Amazon Route 53 resets <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-ChildHealthChecks">ChildHealthChecks</a> to null.</p> </li> <li> <p> <code>FullyQualifiedDomainName</code>: Route 53 resets <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_UpdateHealthCheck.html#Route53-UpdateHealthCheck-request-FullyQualifiedDomainName">FullyQualifiedDomainName</a>. to null.</p> </li> <li> <p> <code>Regions</code>: Route 53 resets the <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-Regions">Regions</a> list to the default set of regions. </p> </li> <li> <p> <code>ResourcePath</code>: Route 53 resets <a href="https://docs.aws.amazon.com/Route53/latest/APIReference/API_HealthCheckConfig.html#Route53-Type-HealthCheckConfig-ResourcePath">ResourcePath</a> to null.</p> </li> </ul>',
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateHealthCheckRequest',
    description:
      'A complex type that contains information about a request to update a health check.',
  },
)

export type UpdateHealthCheckRequest = Static<typeof UpdateHealthCheckRequestSchema>

export const UpdateHostedZoneCommentRequestSchema = Type.Object(
  {
    Comment: Type.Optional(
      Type.Intersect([
        ResourceDescriptionSchema,
        Type.Any({
          description:
            "The new comment for the hosted zone. If you don't specify a value for <code>Comment</code>, Amazon Route 53 deletes the existing value of the <code>Comment</code> element, if any.",
        }),
      ]),
    ),
  },
  {
    ref: 'UpdateHostedZoneCommentRequest',
    description: 'A request to update the comment for a hosted zone.',
  },
)

export type UpdateHostedZoneCommentRequest = Static<typeof UpdateHostedZoneCommentRequestSchema>

export const UpdateTrafficPolicyCommentRequestSchema = Type.Object(
  {
    Comment: Type.Intersect([
      TrafficPolicyCommentSchema,
      Type.Any({ description: 'The new comment for the specified traffic policy and version.' }),
    ]),
  },
  {
    ref: 'UpdateTrafficPolicyCommentRequest',
    description:
      'A complex type that contains information about the traffic policy that you want to update the comment for.',
  },
)

export type UpdateTrafficPolicyCommentRequest = Static<
  typeof UpdateTrafficPolicyCommentRequestSchema
>

export const UpdateTrafficPolicyInstanceRequestSchema = Type.Object(
  {
    TTL: Type.Intersect([
      TTLSchema,
      Type.Any({
        description:
          'The TTL that you want Amazon Route 53 to assign to all of the updated resource record sets.',
      }),
    ]),
    TrafficPolicyId: Type.Intersect([
      TrafficPolicyIdSchema,
      Type.Any({
        description:
          'The ID of the traffic policy that you want Amazon Route 53 to use to update resource record sets for the specified traffic policy instance.',
      }),
    ]),
    TrafficPolicyVersion: Type.Intersect([
      TrafficPolicyVersionSchema,
      Type.Any({
        description:
          'The version of the traffic policy that you want Amazon Route 53 to use to update resource record sets for the specified traffic policy instance.',
      }),
    ]),
  },
  {
    ref: 'UpdateTrafficPolicyInstanceRequest',
    description:
      'A complex type that contains information about the resource record sets that you want to update based on a specified traffic policy instance.',
  },
)

export type UpdateTrafficPolicyInstanceRequest = Static<
  typeof UpdateTrafficPolicyInstanceRequestSchema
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
