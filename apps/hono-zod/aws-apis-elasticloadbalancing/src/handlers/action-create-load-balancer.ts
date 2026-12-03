import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  TagSchema,
  SecurityGroupIdSchema,
  SubnetIdSchema,
  AvailabilityZoneSchema,
  ProtocolSchema,
  SSLCertificateIdSchema,
} from '../components'

export const actionCreateLoadBalancerHandler = new Hono()
  .get(
    '/#Action=CreateLoadBalancer',
    sValidator(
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
    sValidator(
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
    sValidator(
      'query',
      z.object({ Action: z.literal('CreateLoadBalancer'), Version: z.literal('2012-06-01') }),
    ),
    sValidator(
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
