import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        LoadBalancerName: v.string(),
        Listeners: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                Protocol: v.intersect([
                  ProtocolSchema,
                  v.pipe(
                    v.any(),
                    v.description(
                      'The load balancer transport protocol to use for routing: HTTP, HTTPS, TCP, or SSL.',
                    ),
                  ),
                ]),
                LoadBalancerPort: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer' }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                  ),
                  v.pipe(
                    v.any(),
                    v.description(
                      'The port on which the load balancer is listening. On EC2-VPC, you can specify any port from the range 1-65535. On EC2-Classic, you can specify any port from the following list: 25, 80, 443, 465, 587, 1024-65535.',
                    ),
                  ),
                ]),
                InstanceProtocol: v.optional(
                  v.intersect([
                    ProtocolSchema,
                    v.pipe(
                      v.any(),
                      v.description(
                        "<p>The protocol to use for routing traffic to instances: HTTP, HTTPS, TCP, or SSL.</p> <p>If the front-end protocol is TCP or SSL, the back-end protocol must be TCP or SSL. If the front-end protocol is HTTP or HTTPS, the back-end protocol must be HTTP or HTTPS.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is secure, (HTTPS or SSL), the listener's <code>InstanceProtocol</code> must also be secure.</p> <p>If there is another listener with the same <code>InstancePort</code> whose <code>InstanceProtocol</code> is HTTP or TCP, the listener's <code>InstanceProtocol</code> must be HTTP or TCP.</p>",
                      ),
                    ),
                  ]),
                ),
                InstancePort: v.intersect([
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', minimum: 1, maximum: 65535 }),
                    v.transform((input) => Number(input)),
                    v.number(),
                    v.safeInteger(),
                    v.minValue(1),
                    v.maxValue(65535),
                  ),
                  v.pipe(v.any(), v.description('The port on which the instance is listening.')),
                ]),
                SSLCertificateId: v.optional(
                  v.intersect([
                    SSLCertificateIdSchema,
                    v.pipe(
                      v.any(),
                      v.description('The Amazon Resource Name (ARN) of the server certificate.'),
                    ),
                  ]),
                ),
              }),
              v.description(
                '<p>Information about a listener.</p> <p>For information about the protocols and the ports supported by Elastic Load Balancing, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-listener-config.html">Listeners for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
              ),
            ),
          ),
        ),
        AvailabilityZones: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(AvailabilityZoneSchema),
          ),
        ),
        Subnets: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SubnetIdSchema),
          ),
        ),
        SecurityGroups: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(SecurityGroupIdSchema),
          ),
        ),
        Scheme: v.optional(v.string()),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(TagSchema),
            v.minLength(1),
          ),
        ),
        Action: v.literal('CreateLoadBalancer'),
        Version: v.literal('2012-06-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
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
      v.object({ Action: v.literal('CreateLoadBalancer'), Version: v.literal('2012-06-01') }),
    ),
    validator(
      'header',
      v.partial(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
