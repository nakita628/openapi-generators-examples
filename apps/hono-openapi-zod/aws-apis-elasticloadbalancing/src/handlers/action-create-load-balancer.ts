import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  TagSchema,
  TooManyTagsExceptionSchema,
  DuplicateTagKeysExceptionSchema,
  SecurityGroupIdSchema,
  InvalidConfigurationRequestExceptionSchema,
  InvalidSecurityGroupExceptionSchema,
  SubnetIdSchema,
  SubnetNotFoundExceptionSchema,
  InvalidSubnetExceptionSchema,
  CreateAccessPointOutputSchema,
  AvailabilityZoneSchema,
  DuplicateAccessPointNameExceptionSchema,
  TooManyAccessPointsExceptionSchema,
  CertificateNotFoundExceptionSchema,
  InvalidSchemeExceptionSchema,
  UnsupportedProtocolExceptionSchema,
  OperationNotPermittedExceptionSchema,
  ProtocolSchema,
  SSLCertificateIdSchema,
} from '../components'

export const actionCreateLoadBalancerHandler = new Hono()
  .get(
    '/#Action=CreateLoadBalancer',
    describeRoute({
      operationId: 'GET_CreateLoadBalancer',
      description:
        '<p>Creates a Classic Load Balancer.</p> <p>You can add listeners, security groups, subnets, and tags when you create your load balancer, or you can add them later using <a>CreateLoadBalancerListeners</a>, <a>ApplySecurityGroupsToLoadBalancer</a>, <a>AttachLoadBalancerToSubnets</a>, and <a>AddTags</a>.</p> <p>To describe your current load balancers, see <a>DescribeLoadBalancers</a>. When you are finished with a load balancer, you can delete it using <a>DeleteLoadBalancer</a>.</p> <p>You can create up to 20 load balancers per region per account. You can request an increase for the number of load balancers for your account. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateAccessPointOutputSchema) } },
        },
        '480': {
          description: 'DuplicateAccessPointNameException',
          content: { 'text/xml': { schema: resolver(DuplicateAccessPointNameExceptionSchema) } },
        },
        '481': {
          description: 'TooManyAccessPointsException',
          content: { 'text/xml': { schema: resolver(TooManyAccessPointsExceptionSchema) } },
        },
        '482': {
          description: 'CertificateNotFoundException',
          content: { 'text/xml': { schema: resolver(CertificateNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '484': {
          description: 'SubnetNotFoundException',
          content: { 'text/xml': { schema: resolver(SubnetNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'InvalidSubnetException',
          content: { 'text/xml': { schema: resolver(InvalidSubnetExceptionSchema) } },
        },
        '486': {
          description: 'InvalidSecurityGroupException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityGroupExceptionSchema) } },
        },
        '487': {
          description: 'InvalidSchemeException',
          content: { 'text/xml': { schema: resolver(InvalidSchemeExceptionSchema) } },
        },
        '488': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
        '489': {
          description: 'DuplicateTagKeysException',
          content: { 'text/xml': { schema: resolver(DuplicateTagKeysExceptionSchema) } },
        },
        '490': {
          description: 'UnsupportedProtocolException',
          content: { 'text/xml': { schema: resolver(UnsupportedProtocolExceptionSchema) } },
        },
        '491': {
          description: 'OperationNotPermittedException',
          content: { 'text/xml': { schema: resolver(OperationNotPermittedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        LoadBalancerName: z.string(),
        Listeners: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                Protocol: z.intersection(
                  ProtocolSchema,
                  z
                    .any()
                    .meta({
                      description:
                        'The load balancer transport protocol to use for routing: HTTP, HTTPS, TCP, or SSL.',
                    }),
                ),
                LoadBalancerPort: z.intersection(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  ),
                  z
                    .any()
                    .meta({
                      description:
                        'The port on which the load balancer is listening. On EC2-VPC, you can specify any port from the range 1-65535. On EC2-Classic, you can specify any port from the following list: 25, 80, 443, 465, 587, 1024-65535.',
                    }),
                ),
                InstanceProtocol: z
                  .intersection(
                    ProtocolSchema,
                    z
                      .any()
                      .meta({
                        description:
                          "<p>The protocol to use for routing traffic to instances: HTTP, HTTPS, TCP, or SSL.</p> <p>If the front-end protocol is TCP or SSL, the back-end protocol must be TCP or SSL. If the front-end protocol is HTTP or HTTPS, the back-end protocol must be HTTP or HTTPS.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is secure, (HTTPS or SSL), the listener's <code>InstanceProtocol</code> must also be secure.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is HTTP or TCP, the listener's <code>InstanceProtocol</code> must be HTTP or TCP.</p>",
                      }),
                  )
                  .exactOptional(),
                InstancePort: z.intersection(
                  z.preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int().min(1).max(65535),
                  ),
                  z.any().meta({ description: 'The port on which the instance is listening.' }),
                ),
                SSLCertificateId: z
                  .intersection(
                    SSLCertificateIdSchema,
                    z
                      .any()
                      .meta({
                        description: 'The Amazon Resource Name (ARN) of the server certificate.',
                      }),
                  )
                  .exactOptional(),
              })
              .meta({
                description:
                  '<p>Information about a listener.</p> <p>For information about the protocols and the ports supported by Elastic Load Balancing, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
              }),
          ),
        ),
        AvailabilityZones: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AvailabilityZoneSchema),
          )
          .exactOptional(),
        Subnets: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SubnetIdSchema),
          )
          .exactOptional(),
        SecurityGroups: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SecurityGroupIdSchema),
          )
          .exactOptional(),
        Scheme: z.string().exactOptional(),
        Tags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(TagSchema).min(1),
          )
          .exactOptional(),
        Action: z.literal('CreateLoadBalancer'),
        Version: z.literal('2012-06-01'),
      }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=CreateLoadBalancer',
    describeRoute({
      operationId: 'POST_CreateLoadBalancer',
      description:
        '<p>Creates a Classic Load Balancer.</p> <p>You can add listeners, security groups, subnets, and tags when you create your load balancer, or you can add them later using <a>CreateLoadBalancerListeners</a>, <a>ApplySecurityGroupsToLoadBalancer</a>, <a>AttachLoadBalancerToSubnets</a>, and <a>AddTags</a>.</p> <p>To describe your current load balancers, see <a>DescribeLoadBalancers</a>. When you are finished with a load balancer, you can delete it using <a>DeleteLoadBalancer</a>.</p> <p>You can create up to 20 load balancers per region per account. You can request an increase for the number of load balancers for your account. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateAccessPointOutputSchema) } },
        },
        '480': {
          description: 'DuplicateAccessPointNameException',
          content: { 'text/xml': { schema: resolver(DuplicateAccessPointNameExceptionSchema) } },
        },
        '481': {
          description: 'TooManyAccessPointsException',
          content: { 'text/xml': { schema: resolver(TooManyAccessPointsExceptionSchema) } },
        },
        '482': {
          description: 'CertificateNotFoundException',
          content: { 'text/xml': { schema: resolver(CertificateNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'InvalidConfigurationRequestException',
          content: { 'text/xml': { schema: resolver(InvalidConfigurationRequestExceptionSchema) } },
        },
        '484': {
          description: 'SubnetNotFoundException',
          content: { 'text/xml': { schema: resolver(SubnetNotFoundExceptionSchema) } },
        },
        '485': {
          description: 'InvalidSubnetException',
          content: { 'text/xml': { schema: resolver(InvalidSubnetExceptionSchema) } },
        },
        '486': {
          description: 'InvalidSecurityGroupException',
          content: { 'text/xml': { schema: resolver(InvalidSecurityGroupExceptionSchema) } },
        },
        '487': {
          description: 'InvalidSchemeException',
          content: { 'text/xml': { schema: resolver(InvalidSchemeExceptionSchema) } },
        },
        '488': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
        '489': {
          description: 'DuplicateTagKeysException',
          content: { 'text/xml': { schema: resolver(DuplicateTagKeysExceptionSchema) } },
        },
        '490': {
          description: 'UnsupportedProtocolException',
          content: { 'text/xml': { schema: resolver(UnsupportedProtocolExceptionSchema) } },
        },
        '491': {
          description: 'OperationNotPermittedException',
          content: { 'text/xml': { schema: resolver(OperationNotPermittedExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('CreateLoadBalancer'), Version: z.literal('2012-06-01') }),
    ),
    validator(
      'header',
      z.object({
        'x-amz-content-sha256': z.string().exactOptional(),
        'x-amz-date': z.string().exactOptional(),
        'x-amz-algorithm': z.string().exactOptional(),
        'x-amz-credential': z.string().exactOptional(),
        'x-amz-security-token': z.string().exactOptional(),
        'x-amz-signature': z.string().exactOptional(),
        'x-amz-signedheaders': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
