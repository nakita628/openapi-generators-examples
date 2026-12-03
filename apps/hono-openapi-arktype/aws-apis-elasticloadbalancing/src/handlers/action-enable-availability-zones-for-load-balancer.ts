import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AccessPointNotFoundExceptionSchema,
  AvailabilityZoneSchema,
  AddAvailabilityZonesOutputSchema,
} from '../components'

export const actionEnableAvailabilityZonesForLoadBalancerHandler = new Hono()
  .get(
    '/#Action=EnableAvailabilityZonesForLoadBalancer',
    describeRoute({
      operationId: 'GET_EnableAvailabilityZonesForLoadBalancer',
      description:
        '<p>Adds the specified Availability Zones to the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC.</p> <p>For load balancers in a non-default VPC, use <a>AttachLoadBalancerToSubnets</a>.</p> <p>The load balancer evenly distributes requests across all its registered Availability Zones that contain instances. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-az.html">Add or Remove Availability Zones</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AddAvailabilityZonesOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        LoadBalancerName: 'string',
        AvailabilityZones: type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(AvailabilityZoneSchema).array(),
        ),
        Action: "'EnableAvailabilityZonesForLoadBalancer'",
        Version: "'2012-06-01'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=EnableAvailabilityZonesForLoadBalancer',
    describeRoute({
      operationId: 'POST_EnableAvailabilityZonesForLoadBalancer',
      description:
        '<p>Adds the specified Availability Zones to the set of Availability Zones for the specified load balancer in EC2-Classic or a default VPC.</p> <p>For load balancers in a non-default VPC, use <a>AttachLoadBalancerToSubnets</a>.</p> <p>The load balancer evenly distributes requests across all its registered Availability Zones that contain instances. For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/enable-disable-az.html">Add or Remove Availability Zones</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AddAvailabilityZonesOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({ Action: "'EnableAvailabilityZonesForLoadBalancer'", Version: "'2012-06-01'" }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
