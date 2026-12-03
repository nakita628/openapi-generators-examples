import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const GenericStringSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'GenericString' }),
)

export type GenericString = v.InferOutput<typeof GenericStringSchema>

export const CustomRoutingEndpointDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EndpointId: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A complex type for an endpoint for a custom routing accelerator. Each endpoint group can include one or more endpoints, which are virtual private cloud (VPC) subnets.',
    ),
  ),
  v.metadata({ ref: 'CustomRoutingEndpointDescription' }),
)

export type CustomRoutingEndpointDescription = v.InferOutput<
  typeof CustomRoutingEndpointDescriptionSchema
>

export const CustomRoutingEndpointDescriptionsSchema = v.pipe(
  v.array(CustomRoutingEndpointDescriptionSchema),
  v.metadata({ ref: 'CustomRoutingEndpointDescriptions' }),
)

export type CustomRoutingEndpointDescriptions = v.InferOutput<
  typeof CustomRoutingEndpointDescriptionsSchema
>

export const AddCustomRoutingEndpointsResponseSchema = v.pipe(
  v.partial(
    v.object({
      EndpointDescriptions: v.intersect([
        CustomRoutingEndpointDescriptionsSchema,
        v.pipe(
          v.any(),
          v.description('The endpoint objects added to the custom routing accelerator.'),
        ),
      ]),
      EndpointGroupArn: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the endpoint group for the custom routing endpoint.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddCustomRoutingEndpointsResponse' }),
)

export type AddCustomRoutingEndpointsResponse = v.InferOutput<
  typeof AddCustomRoutingEndpointsResponseSchema
>

export const CustomRoutingEndpointConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EndpointId: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'The list of endpoint objects. For custom routing, this is a list of virtual private cloud (VPC) subnet IDs.',
    ),
  ),
  v.metadata({ ref: 'CustomRoutingEndpointConfiguration' }),
)

export type CustomRoutingEndpointConfiguration = v.InferOutput<
  typeof CustomRoutingEndpointConfigurationSchema
>

export const CustomRoutingEndpointConfigurationsSchema = v.pipe(
  v.pipe(v.array(CustomRoutingEndpointConfigurationSchema), v.minLength(1), v.maxLength(20)),
  v.metadata({ ref: 'CustomRoutingEndpointConfigurations' }),
)

export type CustomRoutingEndpointConfigurations = v.InferOutput<
  typeof CustomRoutingEndpointConfigurationsSchema
>

export const AddCustomRoutingEndpointsRequestSchema = v.pipe(
  v.object({
    EndpointConfigurations: v.intersect([
      CustomRoutingEndpointConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description('The list of endpoint objects to add to a custom routing accelerator.'),
      ),
    ]),
    EndpointGroupArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the endpoint group for the custom routing endpoint.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AddCustomRoutingEndpointsRequest' }),
)

export type AddCustomRoutingEndpointsRequest = v.InferOutput<
  typeof AddCustomRoutingEndpointsRequestSchema
>

export const EndpointAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EndpointAlreadyExistsException' }),
)

export type EndpointAlreadyExistsException = v.InferOutput<
  typeof EndpointAlreadyExistsExceptionSchema
>

export const EndpointGroupNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EndpointGroupNotFoundException' }),
)

export type EndpointGroupNotFoundException = v.InferOutput<
  typeof EndpointGroupNotFoundExceptionSchema
>

export const InternalServiceErrorExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InternalServiceErrorException' }),
)

export type InternalServiceErrorException = v.InferOutput<
  typeof InternalServiceErrorExceptionSchema
>

export const InvalidArgumentExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidArgumentException' }),
)

export type InvalidArgumentException = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const LimitExceededExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'LimitExceededException' }),
)

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AccessDeniedException' }),
)

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.pipe(v.any(), v.metadata({ ref: 'ConflictException' }))

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const EndpointWeightSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255)),
  v.metadata({ ref: 'EndpointWeight' }),
)

export type EndpointWeight = v.InferOutput<typeof EndpointWeightSchema>

export const HealthStateSchema = v.pipe(
  v.picklist(['INITIAL', 'HEALTHY', 'UNHEALTHY']),
  v.metadata({ ref: 'HealthState' }),
)

export type HealthState = v.InferOutput<typeof HealthStateSchema>

export const GenericBooleanSchema = v.pipe(v.boolean(), v.metadata({ ref: 'GenericBoolean' }))

export type GenericBoolean = v.InferOutput<typeof GenericBooleanSchema>

export const EndpointDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EndpointId: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An ID for the endpoint. If the endpoint is a Network Load Balancer or Application Load Balancer, this is the Amazon Resource Name (ARN) of the resource. If the endpoint is an Elastic IP address, this is the Elastic IP address allocation ID. For Amazon EC2 instances, this is the EC2 instance ID. </p> <p>An Application Load Balancer can be either internal or internet-facing.</p>',
            ),
          ),
        ]),
        Weight: v.intersect([
          EndpointWeightSchema,
          v.pipe(
            v.any(),
            v.description(
              'The weight associated with the endpoint. When you add weights to endpoints, you configure Global Accelerator to route traffic based on proportions that you specify. For example, you might specify endpoint weights of 4, 5, 5, and 6 (sum=20). The result is that 4/20 of your traffic, on average, is routed to the first endpoint, 5/20 is routed both to the second and third endpoints, and 6/20 is routed to the last endpoint. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoints-endpoint-weights.html">Endpoint weights</a> in the <i>Global Accelerator Developer Guide</i>. ',
            ),
          ),
        ]),
        HealthState: v.intersect([
          HealthStateSchema,
          v.pipe(v.any(), v.description('The health status of the endpoint.')),
        ]),
        HealthReason: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('Returns a null result.')),
        ]),
        ClientIPPreservationEnabled: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether client IP address preservation is enabled for an endpoint. The value is true or false. The default value is true for new accelerators. </p> <p>If the value is set to true, the client\'s IP address is preserved in the <code>X-Forwarded-For</code> request header as traffic travels to applications on the endpoint fronted by the accelerator.</p> <p>Client IP address preservation is supported, in specific Amazon Web Services Regions, for endpoints that are Application Load Balancers and Amazon EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/preserve-client-ip-address.html"> Preserve client IP addresses in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A complex type for an endpoint. Each endpoint group can include one or more endpoints, such as load balancers.',
    ),
  ),
  v.metadata({ ref: 'EndpointDescription' }),
)

export type EndpointDescription = v.InferOutput<typeof EndpointDescriptionSchema>

export const EndpointDescriptionsSchema = v.pipe(
  v.array(EndpointDescriptionSchema),
  v.metadata({ ref: 'EndpointDescriptions' }),
)

export type EndpointDescriptions = v.InferOutput<typeof EndpointDescriptionsSchema>

export const AddEndpointsResponseSchema = v.pipe(
  v.partial(
    v.object({
      EndpointDescriptions: v.intersect([
        EndpointDescriptionsSchema,
        v.pipe(v.any(), v.description('The list of endpoint objects.')),
      ]),
      EndpointGroupArn: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AddEndpointsResponse' }),
)

export type AddEndpointsResponse = v.InferOutput<typeof AddEndpointsResponseSchema>

export const EndpointConfigurationSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EndpointId: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>An ID for the endpoint. If the endpoint is a Network Load Balancer or Application Load Balancer, this is the Amazon Resource Name (ARN) of the resource. If the endpoint is an Elastic IP address, this is the Elastic IP address allocation ID. For Amazon EC2 instances, this is the EC2 instance ID. A resource must be valid and active when you add it as an endpoint.</p> <p>An Application Load Balancer can be either internal or internet-facing.</p>',
            ),
          ),
        ]),
        Weight: v.intersect([
          EndpointWeightSchema,
          v.pipe(
            v.any(),
            v.description(
              'The weight associated with the endpoint. When you add weights to endpoints, you configure Global Accelerator to route traffic based on proportions that you specify. For example, you might specify endpoint weights of 4, 5, 5, and 6 (sum=20). The result is that 4/20 of your traffic, on average, is routed to the first endpoint, 5/20 is routed both to the second and third endpoints, and 6/20 is routed to the last endpoint. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoints-endpoint-weights.html">Endpoint weights</a> in the <i>Global Accelerator Developer Guide</i>.',
            ),
          ),
        ]),
        ClientIPPreservationEnabled: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether client IP address preservation is enabled for an endpoint. The value is true or false. The default value is true for new accelerators. </p> <p>If the value is set to true, the client\'s IP address is preserved in the <code>X-Forwarded-For</code> request header as traffic travels to applications on the endpoint fronted by the accelerator.</p> <p>Client IP address preservation is supported, in specific Amazon Web Services Regions, for endpoints that are Application Load Balancers and Amazon EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/preserve-client-ip-address.html"> Preserve client IP addresses in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A complex type for endpoints. A resource must be valid and active when you add it as an endpoint.',
    ),
  ),
  v.metadata({ ref: 'EndpointConfiguration' }),
)

export type EndpointConfiguration = v.InferOutput<typeof EndpointConfigurationSchema>

export const EndpointConfigurationsSchema = v.pipe(
  v.pipe(v.array(EndpointConfigurationSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'EndpointConfigurations' }),
)

export type EndpointConfigurations = v.InferOutput<typeof EndpointConfigurationsSchema>

export const AddEndpointsRequestSchema = v.pipe(
  v.object({
    EndpointConfigurations: v.intersect([
      EndpointConfigurationsSchema,
      v.pipe(v.any(), v.description('The list of endpoint objects.')),
    ]),
    EndpointGroupArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint group.')),
    ]),
  }),
  v.metadata({ ref: 'AddEndpointsRequest' }),
)

export type AddEndpointsRequest = v.InferOutput<typeof AddEndpointsRequestSchema>

export const TransactionInProgressExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'TransactionInProgressException' }),
)

export type TransactionInProgressException = v.InferOutput<
  typeof TransactionInProgressExceptionSchema
>

export const ByoipCidrStateSchema = v.pipe(
  v.picklist([
    'PENDING_PROVISIONING',
    'READY',
    'PENDING_ADVERTISING',
    'ADVERTISING',
    'PENDING_WITHDRAWING',
    'PENDING_DEPROVISIONING',
    'DEPROVISIONED',
    'FAILED_PROVISION',
    'FAILED_ADVERTISING',
    'FAILED_WITHDRAW',
    'FAILED_DEPROVISION',
  ]),
  v.metadata({ ref: 'ByoipCidrState' }),
)

export type ByoipCidrState = v.InferOutput<typeof ByoipCidrStateSchema>

export const TimestampSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.metadata({ ref: 'Timestamp' }),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ByoipCidrEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Message: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string that contains an <code>Event</code> message describing changes that you make in the status of an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
            ),
          ),
        ]),
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp for when you make a status change for an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A complex type that contains a <code>Message</code> and a <code>Timestamp</code> value for changes that you make in the status of an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
    ),
  ),
  v.metadata({ ref: 'ByoipCidrEvent' }),
)

export type ByoipCidrEvent = v.InferOutput<typeof ByoipCidrEventSchema>

export const ByoipCidrEventsSchema = v.pipe(
  v.array(ByoipCidrEventSchema),
  v.metadata({ ref: 'ByoipCidrEvents' }),
)

export type ByoipCidrEvents = v.InferOutput<typeof ByoipCidrEventsSchema>

export const ByoipCidrSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Cidr: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The address range, in CIDR notation.')),
        ]),
        State: v.intersect([
          ByoipCidrStateSchema,
          v.pipe(v.any(), v.description('The state of the address pool.')),
        ]),
        Events: v.intersect([
          ByoipCidrEventsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A history of status changes for an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Information about an IP address range that is provisioned for use with your Amazon Web Services resources through bring your own IP address (BYOIP).</p> <p>The following describes each BYOIP <code>State</code> that your IP address range can be in.</p> <ul> <li> <p> <b>PENDING_PROVISIONING</b> — You’ve submitted a request to provision an IP address range but it is not yet provisioned with Global Accelerator.</p> </li> <li> <p> <b>READY</b> — The address range is provisioned with Global Accelerator and can be advertised.</p> </li> <li> <p> <b>PENDING_ADVERTISING</b> — You’ve submitted a request for Global Accelerator to advertise an address range but it is not yet being advertised.</p> </li> <li> <p> <b>ADVERTISING</b> — The address range is being advertised by Global Accelerator.</p> </li> <li> <p> <b>PENDING_WITHDRAWING</b> — You’ve submitted a request to withdraw an address range from being advertised but it is still being advertised by Global Accelerator.</p> </li> <li> <p> <b>PENDING_DEPROVISIONING</b> — You’ve submitted a request to deprovision an address range from Global Accelerator but it is still provisioned.</p> </li> <li> <p> <b>DEPROVISIONED</b> — The address range is deprovisioned from Global Accelerator.</p> </li> <li> <p> <b>FAILED_PROVISION </b> — The request to provision the address range from Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_ADVERTISING</b> — The request for Global Accelerator to advertise the address range was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_WITHDRAW</b> — The request to withdraw the address range from advertising by Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_DEPROVISION </b> — The request to deprovision the address range from Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> </ul>',
    ),
  ),
  v.metadata({ ref: 'ByoipCidr' }),
)

export type ByoipCidr = v.InferOutput<typeof ByoipCidrSchema>

export const AdvertiseByoipCidrResponseSchema = v.pipe(
  v.partial(
    v.object({
      ByoipCidr: v.intersect([
        ByoipCidrSchema,
        v.pipe(v.any(), v.description('Information about the address range.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'AdvertiseByoipCidrResponse' }),
)

export type AdvertiseByoipCidrResponse = v.InferOutput<typeof AdvertiseByoipCidrResponseSchema>

export const AdvertiseByoipCidrRequestSchema = v.pipe(
  v.object({
    Cidr: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The address range, in CIDR notation. This must be the exact range that you provisioned. You can't advertise only a portion of the provisioned range.",
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'AdvertiseByoipCidrRequest' }),
)

export type AdvertiseByoipCidrRequest = v.InferOutput<typeof AdvertiseByoipCidrRequestSchema>

export const ByoipCidrNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ByoipCidrNotFoundException' }),
)

export type ByoipCidrNotFoundException = v.InferOutput<typeof ByoipCidrNotFoundExceptionSchema>

export const IncorrectCidrStateExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'IncorrectCidrStateException' }),
)

export type IncorrectCidrStateException = v.InferOutput<typeof IncorrectCidrStateExceptionSchema>

export const IpAddressSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(45)),
  v.metadata({ ref: 'IpAddress' }),
)

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const DestinationAddressesSchema = v.pipe(
  v.pipe(v.array(IpAddressSchema), v.maxLength(100)),
  v.metadata({ ref: 'DestinationAddresses' }),
)

export type DestinationAddresses = v.InferOutput<typeof DestinationAddressesSchema>

export const PortNumberSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
  v.metadata({ ref: 'PortNumber' }),
)

export type PortNumber = v.InferOutput<typeof PortNumberSchema>

export const DestinationPortsSchema = v.pipe(
  v.pipe(v.array(PortNumberSchema), v.maxLength(100)),
  v.metadata({ ref: 'DestinationPorts' }),
)

export type DestinationPorts = v.InferOutput<typeof DestinationPortsSchema>

export const AllowCustomRoutingTrafficRequestSchema = v.pipe(
  v.object({
    EndpointGroupArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint group.')),
    ]),
    EndpointId: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID.',
        ),
      ),
    ]),
    DestinationAddresses: v.optional(
      v.intersect([
        DestinationAddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>A list of specific Amazon EC2 instance IP addresses (destination addresses) in a subnet that you want to allow to receive traffic. The IP addresses must be a subset of the IP addresses that you specified for the endpoint group.</p> <p> <code>DestinationAddresses</code> is required if <code>AllowAllTrafficToEndpoint</code> is <code>FALSE</code> or is not specified.</p>',
          ),
        ),
      ]),
    ),
    DestinationPorts: v.optional(
      v.intersect([
        DestinationPortsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of specific Amazon EC2 instance ports (destination ports) that you want to allow to receive traffic.',
          ),
        ),
      ]),
    ),
    AllowAllTrafficToEndpoint: v.optional(
      v.intersect([
        GenericBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether all destination IP addresses and ports for a specified VPC subnet endpoint can receive traffic from a custom routing accelerator. The value is TRUE or FALSE. </p> <p>When set to TRUE, <i>all</i> destinations in the custom routing VPC subnet can receive traffic. Note that you cannot specify destination IP addresses and ports when the value is set to TRUE.</p> <p>When set to FALSE (or not specified), you <i>must</i> specify a list of destination IP addresses that are allowed to receive traffic. A list of ports is optional. If you don't specify a list of ports, the ports that can accept traffic is the same as the ports configured for the endpoint group.</p> <p>The default value is FALSE.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'AllowCustomRoutingTrafficRequest' }),
)

export type AllowCustomRoutingTrafficRequest = v.InferOutput<
  typeof AllowCustomRoutingTrafficRequestSchema
>

export const IpAddressTypeSchema = v.pipe(
  v.picklist(['IPV4', 'DUAL_STACK']),
  v.metadata({ ref: 'IpAddressType' }),
)

export type IpAddressType = v.InferOutput<typeof IpAddressTypeSchema>

export const IpAddressesSchema = v.pipe(
  v.pipe(v.array(IpAddressSchema), v.minLength(0), v.maxLength(2)),
  v.metadata({ ref: 'IpAddresses' }),
)

export type IpAddresses = v.InferOutput<typeof IpAddressesSchema>

export const IpAddressFamilySchema = v.pipe(
  v.picklist(['IPv4', 'IPv6']),
  v.metadata({ ref: 'IpAddressFamily' }),
)

export type IpAddressFamily = v.InferOutput<typeof IpAddressFamilySchema>

export const IpSetSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IpFamily: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'IpFamily is deprecated and has been replaced by IpAddressFamily.IpFamily has been replaced by IpAddressFamily',
            ),
            v.metadata({ deprecated: true }),
          ),
        ]),
        IpAddresses: v.intersect([
          IpAddressesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The array of IP addresses in the IP address set. An IP address set can have a maximum of two IP addresses.',
            ),
          ),
        ]),
        IpAddressFamily: v.intersect([
          IpAddressFamilySchema,
          v.pipe(v.any(), v.description('The types of IP addresses included in this IP set. ')),
        ]),
      }),
    ),
    v.description('A complex type for the set of IP addresses for an accelerator.'),
  ),
  v.metadata({ ref: 'IpSet' }),
)

export type IpSet = v.InferOutput<typeof IpSetSchema>

export const IpSetsSchema = v.pipe(v.array(IpSetSchema), v.metadata({ ref: 'IpSets' }))

export type IpSets = v.InferOutput<typeof IpSetsSchema>

export const AcceleratorStatusSchema = v.pipe(
  v.picklist(['DEPLOYED', 'IN_PROGRESS']),
  v.metadata({ ref: 'AcceleratorStatus' }),
)

export type AcceleratorStatus = v.InferOutput<typeof AcceleratorStatusSchema>

export const AcceleratorEventSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Message: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'A string that contains an <code>Event</code> message describing changes or errors when you update an accelerator in Global Accelerator from IPv4 to dual-stack, or dual-stack to IPv4.',
            ),
          ),
        ]),
        Timestamp: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description(
              'A timestamp for when you update an accelerator in Global Accelerator from IPv4 to dual-stack, or dual-stack to IPv4.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A complex type that contains a <code>Timestamp</code> value and <code>Message</code> for changes that you make to an accelerator in Global Accelerator. Messages stored here provide progress or error information when you update an accelerator from IPv4 to dual-stack, or from dual-stack to IPv4. Global Accelerator stores a maximum of ten event messages. ',
    ),
  ),
  v.metadata({ ref: 'AcceleratorEvent' }),
)

export type AcceleratorEvent = v.InferOutput<typeof AcceleratorEventSchema>

export const AcceleratorEventsSchema = v.pipe(
  v.array(AcceleratorEventSchema),
  v.metadata({ ref: 'AcceleratorEvents' }),
)

export type AcceleratorEvents = v.InferOutput<typeof AcceleratorEventsSchema>

export const AcceleratorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AcceleratorArn: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the accelerator.')),
        ]),
        Name: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the accelerator. The name must contain only alphanumeric characters or hyphens (-), and must not begin or end with a hyphen.',
            ),
          ),
        ]),
        IpAddressType: v.intersect([
          IpAddressTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address type that an accelerator supports. For a standard accelerator, the value can be IPV4 or DUAL_STACK.',
            ),
          ),
        ]),
        Enabled: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether the accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, accelerator can be deleted.</p>',
            ),
          ),
        ]),
        IpSets: v.intersect([
          IpSetsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The static IP addresses that Global Accelerator associates with the accelerator.',
            ),
          ),
        ]),
        DnsName: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Domain Name System (DNS) name that Global Accelerator creates that points to an accelerator\'s static IPv4 addresses.</p> <p>The naming convention for the DNS name for an accelerator is the following: A lowercase letter a, followed by a 16-bit random hex string, followed by .awsglobalaccelerator.com. For example: a1234567890abcdef.awsglobalaccelerator.com.</p> <p>If you have a dual-stack accelerator, you also have a second DNS name, <code>DualStackDnsName</code>, that points to both the A record and the AAAA record for all four static addresses for the accelerator: two IPv4 addresses and two IPv6 addresses.</p> <p>For more information about the default DNS name, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/dns-addressing-custom-domains.dns-addressing.html"> Support for DNS addressing in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
            ),
          ),
        ]),
        Status: v.intersect([
          AcceleratorStatusSchema,
          v.pipe(v.any(), v.description('Describes the deployment status of the accelerator.')),
        ]),
        CreatedTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the accelerator was created.')),
        ]),
        LastModifiedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The date and time that the accelerator was last modified.'),
          ),
        ]),
        DualStackDnsName: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Domain Name System (DNS) name that Global Accelerator creates that points to a dual-stack accelerator\'s four static IP addresses: two IPv4 addresses and two IPv6 addresses.</p> <p>The naming convention for the dual-stack DNS name is the following: A lowercase letter a, followed by a 16-bit random hex string, followed by .dualstack.awsglobalaccelerator.com. For example: a1234567890abcdef.dualstack.awsglobalaccelerator.com.</p> <p>Note: Global Accelerator also assigns a default DNS name, <code>DnsName</code>, to your accelerator that points just to the static IPv4 addresses. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-accelerators.html#about-accelerators.dns-addressing"> Support for DNS addressing in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
            ),
          ),
        ]),
        Events: v.intersect([
          AcceleratorEventsSchema,
          v.pipe(
            v.any(),
            v.description(
              'A history of changes that you make to an accelerator in Global Accelerator.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'An accelerator is a complex type that includes one or more listeners that process inbound connections and then direct traffic to one or more endpoint groups, each of which includes endpoints, such as load balancers.',
    ),
  ),
  v.metadata({ ref: 'Accelerator' }),
)

export type Accelerator = v.InferOutput<typeof AcceleratorSchema>

export const CreateAcceleratorResponseSchema = v.pipe(
  v.partial(
    v.object({
      Accelerator: v.intersect([
        AcceleratorSchema,
        v.pipe(
          v.any(),
          v.description(
            'The accelerator that is created by specifying a listener and the supported IP address types.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateAcceleratorResponse' }),
)

export type CreateAcceleratorResponse = v.InferOutput<typeof CreateAcceleratorResponseSchema>

export const IdempotencyTokenSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(255)),
  v.metadata({ ref: 'IdempotencyToken' }),
)

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const TagKeySchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
  v.metadata({ ref: 'TagKey' }),
)

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256)),
  v.metadata({ ref: 'TagValue' }),
)

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
  v.pipe(
    v.object({
      Key: v.intersect([
        TagKeySchema,
        v.pipe(v.any(), v.description('A string that contains a <code>Tag</code> key.')),
      ]),
      Value: v.intersect([
        TagValueSchema,
        v.pipe(v.any(), v.description('A string that contains a <code>Tag</code> value.')),
      ]),
    }),
    v.description(
      'A complex type that contains a <code>Tag</code> key and <code>Tag</code> value.',
    ),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.pipe(v.array(TagSchema), v.metadata({ ref: 'Tags' }))

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateAcceleratorRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of the accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters, periods (.), or hyphens (-), and must not begin or end with a hyphen or period.',
        ),
      ),
    ]),
    IpAddressType: v.optional(
      v.intersect([
        IpAddressTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address type that an accelerator supports. For a standard accelerator, the value can be IPV4 or DUAL_STACK.',
          ),
        ),
      ]),
    ),
    IpAddresses: v.optional(
      v.intersect([
        IpAddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Optionally, if you've added your own IP address pool to Global Accelerator (BYOIP), you can choose an IPv4 address from your own pool to use for the accelerator's static IPv4 address when you create an accelerator. </p> <p>After you bring an address range to Amazon Web Services, it appears in your account as an address pool. When you create an accelerator, you can assign one IPv4 address from your range to it. Global Accelerator assigns you a second static IPv4 address from an Amazon IP address range. If you bring two IPv4 address ranges to Amazon Web Services, you can assign one IPv4 address from each range to your accelerator. This restriction is because Global Accelerator assigns each address range to a different network zone, for high availability.</p> <p>You can specify one or two addresses, separated by a space. Do not include the /32 suffix.</p> <p>Note that you can't update IP addresses for an existing accelerator. To change them, you must create a new accelerator with the new addresses.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html\">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>",
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        GenericBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, an accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
          ),
        ),
      ]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of an accelerator.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Create tags for an accelerator.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/tagging-in-global-accelerator.html">Tagging in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateAcceleratorRequest' }),
)

export type CreateAcceleratorRequest = v.InferOutput<typeof CreateAcceleratorRequestSchema>

export const CustomRoutingAcceleratorStatusSchema = v.pipe(
  v.picklist(['DEPLOYED', 'IN_PROGRESS']),
  v.metadata({ ref: 'CustomRoutingAcceleratorStatus' }),
)

export type CustomRoutingAcceleratorStatus = v.InferOutput<
  typeof CustomRoutingAcceleratorStatusSchema
>

export const CustomRoutingAcceleratorSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AcceleratorArn: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Resource Name (ARN) of the custom routing accelerator.'),
          ),
        ]),
        Name: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the accelerator. The name must contain only alphanumeric characters or hyphens (-), and must not begin or end with a hyphen.',
            ),
          ),
        ]),
        IpAddressType: v.intersect([
          IpAddressTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
            ),
          ),
        ]),
        Enabled: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether the accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, accelerator can be deleted.</p>',
            ),
          ),
        ]),
        IpSets: v.intersect([
          IpSetsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The static IP addresses that Global Accelerator associates with the accelerator.',
            ),
          ),
        ]),
        DnsName: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The Domain Name System (DNS) name that Global Accelerator creates that points to an accelerator\'s static IPv4 addresses. </p> <p>The naming convention for the DNS name is the following: A lowercase letter a, followed by a 16-bit random hex string, followed by .awsglobalaccelerator.com. For example: a1234567890abcdef.awsglobalaccelerator.com.</p> <p>If you have a dual-stack accelerator, you also have a second DNS name, <code>DualStackDnsName</code>, that points to both the A record and the AAAA record for all four static addresses for the accelerator: two IPv4 addresses and two IPv6 addresses.</p> <p>For more information about the default DNS name, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/dns-addressing-custom-domains.dns-addressing.html"> Support for DNS addressing in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
            ),
          ),
        ]),
        Status: v.intersect([
          CustomRoutingAcceleratorStatusSchema,
          v.pipe(v.any(), v.description('Describes the deployment status of the accelerator.')),
        ]),
        CreatedTime: v.intersect([
          TimestampSchema,
          v.pipe(v.any(), v.description('The date and time that the accelerator was created.')),
        ]),
        LastModifiedTime: v.intersect([
          TimestampSchema,
          v.pipe(
            v.any(),
            v.description('The date and time that the accelerator was last modified.'),
          ),
        ]),
      }),
    ),
    v.description('Attributes of a custom routing accelerator.'),
  ),
  v.metadata({ ref: 'CustomRoutingAccelerator' }),
)

export type CustomRoutingAccelerator = v.InferOutput<typeof CustomRoutingAcceleratorSchema>

export const CreateCustomRoutingAcceleratorResponseSchema = v.pipe(
  v.partial(
    v.object({
      Accelerator: v.intersect([
        CustomRoutingAcceleratorSchema,
        v.pipe(v.any(), v.description('The accelerator that is created.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCustomRoutingAcceleratorResponse' }),
)

export type CreateCustomRoutingAcceleratorResponse = v.InferOutput<
  typeof CreateCustomRoutingAcceleratorResponseSchema
>

export const CreateCustomRoutingAcceleratorRequestSchema = v.pipe(
  v.object({
    Name: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The name of a custom routing accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters or hyphens (-), and must not begin or end with a hyphen.',
        ),
      ),
    ]),
    IpAddressType: v.optional(
      v.intersect([
        IpAddressTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
          ),
        ),
      ]),
    ),
    IpAddresses: v.optional(
      v.intersect([
        IpAddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Optionally, if you've added your own IP address pool to Global Accelerator (BYOIP), you can choose an IPv4 address from your own pool to use for the accelerator's static IPv4 address when you create an accelerator. </p> <p>After you bring an address range to Amazon Web Services, it appears in your account as an address pool. When you create an accelerator, you can assign one IPv4 address from your range to it. Global Accelerator assigns you a second static IPv4 address from an Amazon IP address range. If you bring two IPv4 address ranges to Amazon Web Services, you can assign one IPv4 address from each range to your accelerator. This restriction is because Global Accelerator assigns each address range to a different network zone, for high availability.</p> <p>You can specify one or two addresses, separated by a space. Do not include the /32 suffix.</p> <p>Note that you can't update IP addresses for an existing accelerator. To change them, you must create a new accelerator with the new addresses.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html\">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>",
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        GenericBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, an accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
          ),
        ),
      ]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
        ),
      ),
    ]),
    Tags: v.optional(
      v.intersect([
        TagsSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Create tags for an accelerator.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/tagging-in-global-accelerator.html">Tagging in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateCustomRoutingAcceleratorRequest' }),
)

export type CreateCustomRoutingAcceleratorRequest = v.InferOutput<
  typeof CreateCustomRoutingAcceleratorRequestSchema
>

export const ProtocolSchema = v.pipe(v.picklist(['TCP', 'UDP']), v.metadata({ ref: 'Protocol' }))

export type Protocol = v.InferOutput<typeof ProtocolSchema>

export const ProtocolsSchema = v.pipe(v.array(ProtocolSchema), v.metadata({ ref: 'Protocols' }))

export type Protocols = v.InferOutput<typeof ProtocolsSchema>

export const CustomRoutingDestinationDescriptionSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FromPort: v.intersect([
          PortNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'The first port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
            ),
          ),
        ]),
        ToPort: v.intersect([
          PortNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'The last port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
            ),
          ),
        ]),
        Protocols: v.intersect([
          ProtocolsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The protocol for the endpoint group that is associated with a custom routing accelerator. The protocol can be either TCP or UDP.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'For a custom routing accelerator, describes the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
    ),
  ),
  v.metadata({ ref: 'CustomRoutingDestinationDescription' }),
)

export type CustomRoutingDestinationDescription = v.InferOutput<
  typeof CustomRoutingDestinationDescriptionSchema
>

export const CustomRoutingDestinationDescriptionsSchema = v.pipe(
  v.array(CustomRoutingDestinationDescriptionSchema),
  v.metadata({ ref: 'CustomRoutingDestinationDescriptions' }),
)

export type CustomRoutingDestinationDescriptions = v.InferOutput<
  typeof CustomRoutingDestinationDescriptionsSchema
>

export const CustomRoutingEndpointGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EndpointGroupArn: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint group.')),
        ]),
        EndpointGroupRegion: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services Region where the endpoint group is located.'),
          ),
        ]),
        DestinationDescriptions: v.intersect([
          CustomRoutingDestinationDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'For a custom routing accelerator, describes the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
            ),
          ),
        ]),
        EndpointDescriptions: v.intersect([
          CustomRoutingEndpointDescriptionsSchema,
          v.pipe(
            v.any(),
            v.description(
              'For a custom routing accelerator, describes the endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A complex type for the endpoint group for a custom routing accelerator. An Amazon Web Services Region can have only one endpoint group for a specific listener. ',
    ),
  ),
  v.metadata({ ref: 'CustomRoutingEndpointGroup' }),
)

export type CustomRoutingEndpointGroup = v.InferOutput<typeof CustomRoutingEndpointGroupSchema>

export const CreateCustomRoutingEndpointGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      EndpointGroup: v.intersect([
        CustomRoutingEndpointGroupSchema,
        v.pipe(
          v.any(),
          v.description(
            'The information about the endpoint group created for a custom routing accelerator.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCustomRoutingEndpointGroupResponse' }),
)

export type CreateCustomRoutingEndpointGroupResponse = v.InferOutput<
  typeof CreateCustomRoutingEndpointGroupResponseSchema
>

export const CustomRoutingProtocolSchema = v.pipe(
  v.picklist(['TCP', 'UDP']),
  v.metadata({ ref: 'CustomRoutingProtocol' }),
)

export type CustomRoutingProtocol = v.InferOutput<typeof CustomRoutingProtocolSchema>

export const CustomRoutingProtocolsSchema = v.pipe(
  v.pipe(v.array(CustomRoutingProtocolSchema), v.minLength(1), v.maxLength(2)),
  v.metadata({ ref: 'CustomRoutingProtocols' }),
)

export type CustomRoutingProtocols = v.InferOutput<typeof CustomRoutingProtocolsSchema>

export const CustomRoutingDestinationConfigurationSchema = v.pipe(
  v.pipe(
    v.object({
      FromPort: v.intersect([
        PortNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The first port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
          ),
        ),
      ]),
      ToPort: v.intersect([
        PortNumberSchema,
        v.pipe(
          v.any(),
          v.description(
            'The last port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
          ),
        ),
      ]),
      Protocols: v.intersect([
        CustomRoutingProtocolsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The protocol for the endpoint group that is associated with a custom routing accelerator. The protocol can be either TCP or UDP.',
          ),
        ),
      ]),
    }),
    v.description(
      'For a custom routing accelerator, sets the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
    ),
  ),
  v.metadata({ ref: 'CustomRoutingDestinationConfiguration' }),
)

export type CustomRoutingDestinationConfiguration = v.InferOutput<
  typeof CustomRoutingDestinationConfigurationSchema
>

export const CustomRoutingDestinationConfigurationsSchema = v.pipe(
  v.pipe(v.array(CustomRoutingDestinationConfigurationSchema), v.minLength(1), v.maxLength(100)),
  v.metadata({ ref: 'CustomRoutingDestinationConfigurations' }),
)

export type CustomRoutingDestinationConfigurations = v.InferOutput<
  typeof CustomRoutingDestinationConfigurationsSchema
>

export const CreateCustomRoutingEndpointGroupRequestSchema = v.pipe(
  v.object({
    ListenerArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the listener for a custom routing endpoint.',
        ),
      ),
    ]),
    EndpointGroupRegion: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services Region where the endpoint group is located. A listener can have only one endpoint group in a specific Region.',
        ),
      ),
    ]),
    DestinationConfigurations: v.intersect([
      CustomRoutingDestinationConfigurationsSchema,
      v.pipe(
        v.any(),
        v.description(
          'Sets the port range and protocol for all endpoints (virtual private cloud subnets) in a custom routing endpoint group to accept client traffic on.',
        ),
      ),
    ]),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateCustomRoutingEndpointGroupRequest' }),
)

export type CreateCustomRoutingEndpointGroupRequest = v.InferOutput<
  typeof CreateCustomRoutingEndpointGroupRequestSchema
>

export const AcceleratorNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AcceleratorNotFoundException' }),
)

export type AcceleratorNotFoundException = v.InferOutput<typeof AcceleratorNotFoundExceptionSchema>

export const EndpointGroupAlreadyExistsExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EndpointGroupAlreadyExistsException' }),
)

export type EndpointGroupAlreadyExistsException = v.InferOutput<
  typeof EndpointGroupAlreadyExistsExceptionSchema
>

export const ListenerNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'ListenerNotFoundException' }),
)

export type ListenerNotFoundException = v.InferOutput<typeof ListenerNotFoundExceptionSchema>

export const InvalidPortRangeExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidPortRangeException' }),
)

export type InvalidPortRangeException = v.InferOutput<typeof InvalidPortRangeExceptionSchema>

export const PortRangeSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FromPort: v.intersect([
          PortNumberSchema,
          v.pipe(v.any(), v.description('The first port in the range of ports, inclusive.')),
        ]),
        ToPort: v.intersect([
          PortNumberSchema,
          v.pipe(v.any(), v.description('The last port in the range of ports, inclusive.')),
        ]),
      }),
    ),
    v.description('A complex type for a range of ports for a listener.'),
  ),
  v.metadata({ ref: 'PortRange' }),
)

export type PortRange = v.InferOutput<typeof PortRangeSchema>

export const PortRangesSchema = v.pipe(
  v.pipe(v.array(PortRangeSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'PortRanges' }),
)

export type PortRanges = v.InferOutput<typeof PortRangesSchema>

export const CustomRoutingListenerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ListenerArn: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
        ]),
        PortRanges: v.intersect([
          PortRangesSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The port range to support for connections from clients to your accelerator.</p> <p>Separately, you set port ranges for endpoints. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-custom-routing-endpoints.html">About endpoints for custom routing accelerators</a>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('A complex type for a listener for a custom routing accelerator.'),
  ),
  v.metadata({ ref: 'CustomRoutingListener' }),
)

export type CustomRoutingListener = v.InferOutput<typeof CustomRoutingListenerSchema>

export const CreateCustomRoutingListenerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Listener: v.intersect([
        CustomRoutingListenerSchema,
        v.pipe(
          v.any(),
          v.description("The listener that you've created for a custom routing accelerator."),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateCustomRoutingListenerResponse' }),
)

export type CreateCustomRoutingListenerResponse = v.InferOutput<
  typeof CreateCustomRoutingListenerResponseSchema
>

export const CreateCustomRoutingListenerRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the accelerator for a custom routing listener.',
        ),
      ),
    ]),
    PortRanges: v.intersect([
      PortRangesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The port range to support for connections from clients to your accelerator.</p> <p>Separately, you set port ranges for endpoints. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-custom-routing-endpoints.html">About endpoints for custom routing accelerators</a>.</p>',
        ),
      ),
    ]),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateCustomRoutingListenerRequest' }),
)

export type CreateCustomRoutingListenerRequest = v.InferOutput<
  typeof CreateCustomRoutingListenerRequestSchema
>

export const TrafficDialPercentageSchema = v.pipe(
  v.pipe(
    v.number(),
    v.minValue(-3.4028234663852886e38),
    v.maxValue(3.4028234663852886e38),
    v.minValue(0),
    v.maxValue(100),
  ),
  v.metadata({ ref: 'TrafficDialPercentage' }),
)

export type TrafficDialPercentage = v.InferOutput<typeof TrafficDialPercentageSchema>

export const HealthCheckPortSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535)),
  v.metadata({ ref: 'HealthCheckPort' }),
)

export type HealthCheckPort = v.InferOutput<typeof HealthCheckPortSchema>

export const HealthCheckProtocolSchema = v.pipe(
  v.picklist(['TCP', 'HTTP', 'HTTPS']),
  v.metadata({ ref: 'HealthCheckProtocol' }),
)

export type HealthCheckProtocol = v.InferOutput<typeof HealthCheckProtocolSchema>

export const HealthCheckPathSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\/[-a-zA-Z0-9@:%_\\+.~#?&\/=]*$/), v.maxCodePoints(255)),
  v.metadata({ ref: 'HealthCheckPath' }),
)

export type HealthCheckPath = v.InferOutput<typeof HealthCheckPathSchema>

export const HealthCheckIntervalSecondsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(30)),
  v.metadata({ ref: 'HealthCheckIntervalSeconds' }),
)

export type HealthCheckIntervalSeconds = v.InferOutput<typeof HealthCheckIntervalSecondsSchema>

export const ThresholdCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10)),
  v.metadata({ ref: 'ThresholdCount' }),
)

export type ThresholdCount = v.InferOutput<typeof ThresholdCountSchema>

export const PortOverrideSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ListenerPort: v.intersect([
          PortNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'The listener port that you want to map to a specific endpoint port. This is the port that user traffic arrives to the Global Accelerator on.',
            ),
          ),
        ]),
        EndpointPort: v.intersect([
          PortNumberSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint port that you want a listener port to be mapped to. This is the port on the endpoint, such as the Application Load Balancer or Amazon EC2 instance.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      '<p>Override specific listener ports used to route traffic to endpoints that are part of an endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'PortOverride' }),
)

export type PortOverride = v.InferOutput<typeof PortOverrideSchema>

export const PortOverridesSchema = v.pipe(
  v.pipe(v.array(PortOverrideSchema), v.minLength(0), v.maxLength(10)),
  v.metadata({ ref: 'PortOverrides' }),
)

export type PortOverrides = v.InferOutput<typeof PortOverridesSchema>

export const EndpointGroupSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        EndpointGroupArn: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint group.')),
        ]),
        EndpointGroupRegion: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description('The Amazon Web Services Region where the endpoint group is located.'),
          ),
        ]),
        EndpointDescriptions: v.intersect([
          EndpointDescriptionsSchema,
          v.pipe(v.any(), v.description('The list of endpoint objects.')),
        ]),
        TrafficDialPercentage: v.intersect([
          TrafficDialPercentageSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The percentage of traffic to send to an Amazon Web Services Region. Additional traffic is distributed to other endpoint groups for this listener. </p> <p>Use this action to increase (dial up) or decrease (dial down) traffic to a specific Region. The percentage is applied to the traffic that would otherwise have been routed to the Region based on optimal routing.</p> <p>The default value is 100.</p>',
            ),
          ),
        ]),
        HealthCheckPort: v.intersect([
          HealthCheckPortSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The port that Global Accelerator uses to perform health checks on endpoints that are part of this endpoint group. </p> <p>The default port is the port for the listener that this endpoint group is associated with. If the listener port is a list, Global Accelerator uses the first specified port in the list of ports.</p>',
            ),
          ),
        ]),
        HealthCheckProtocol: v.intersect([
          HealthCheckProtocolSchema,
          v.pipe(
            v.any(),
            v.description(
              'The protocol that Global Accelerator uses to perform health checks on endpoints that are part of this endpoint group. The default value is TCP.',
            ),
          ),
        ]),
        HealthCheckPath: v.intersect([
          HealthCheckPathSchema,
          v.pipe(
            v.any(),
            v.description(
              'If the protocol is HTTP/S, then this value provides the ping path that Global Accelerator uses for the destination on the endpoints for health checks. The default is slash (/).',
            ),
          ),
        ]),
        HealthCheckIntervalSeconds: v.intersect([
          HealthCheckIntervalSecondsSchema,
          v.pipe(
            v.any(),
            v.description(
              'The time—10 seconds or 30 seconds—between health checks for each endpoint. The default value is 30.',
            ),
          ),
        ]),
        ThresholdCount: v.intersect([
          ThresholdCountSchema,
          v.pipe(
            v.any(),
            v.description(
              'The number of consecutive health checks required to set the state of a healthy endpoint to unhealthy, or to set an unhealthy endpoint to healthy. The default value is 3.',
            ),
          ),
        ]),
        PortOverrides: v.intersect([
          PortOverridesSchema,
          v.pipe(
            v.any(),
            v.description(
              'Allows you to override the destination ports used to route traffic to an endpoint. Using a port override lets you map a list of external destination ports (that your users send traffic to) to a list of internal destination ports that you want an application endpoint to receive traffic on. ',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'A complex type for the endpoint group. An Amazon Web Services Region can have only one endpoint group for a specific listener. ',
    ),
  ),
  v.metadata({ ref: 'EndpointGroup' }),
)

export type EndpointGroup = v.InferOutput<typeof EndpointGroupSchema>

export const CreateEndpointGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      EndpointGroup: v.intersect([
        EndpointGroupSchema,
        v.pipe(
          v.any(),
          v.description('The information about the endpoint group that was created.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateEndpointGroupResponse' }),
)

export type CreateEndpointGroupResponse = v.InferOutput<typeof CreateEndpointGroupResponseSchema>

export const CreateEndpointGroupRequestSchema = v.pipe(
  v.object({
    ListenerArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
    ]),
    EndpointGroupRegion: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Web Services Region where the endpoint group is located. A listener can have only one endpoint group in a specific Region.',
        ),
      ),
    ]),
    EndpointConfigurations: v.optional(
      v.intersect([
        EndpointConfigurationsSchema,
        v.pipe(v.any(), v.description('The list of endpoint objects.')),
      ]),
    ),
    TrafficDialPercentage: v.optional(
      v.intersect([
        TrafficDialPercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The percentage of traffic to send to an Amazon Web Services Region. Additional traffic is distributed to other endpoint groups for this listener. </p> <p>Use this action to increase (dial up) or decrease (dial down) traffic to a specific Region. The percentage is applied to the traffic that would otherwise have been routed to the Region based on optimal routing.</p> <p>The default value is 100.</p>',
          ),
        ),
      ]),
    ),
    HealthCheckPort: v.optional(
      v.intersect([
        HealthCheckPortSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default port is the listener port that this endpoint group is associated with. If listener port is a list of ports, Global Accelerator uses the first port in the list.',
          ),
        ),
      ]),
    ),
    HealthCheckProtocol: v.optional(
      v.intersect([
        HealthCheckProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            'The protocol that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default value is TCP.',
          ),
        ),
      ]),
    ),
    HealthCheckPath: v.optional(
      v.intersect([
        HealthCheckPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the protocol is HTTP/S, then this specifies the path that is the destination for health check targets. The default value is slash (/).',
          ),
        ),
      ]),
    ),
    HealthCheckIntervalSeconds: v.optional(
      v.intersect([
        HealthCheckIntervalSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time—10 seconds or 30 seconds—between each health check for an endpoint. The default value is 30.',
          ),
        ),
      ]),
    ),
    ThresholdCount: v.optional(
      v.intersect([
        ThresholdCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of consecutive health checks required to set the state of a healthy endpoint to unhealthy, or to set an unhealthy endpoint to healthy. The default value is 3.',
          ),
        ),
      ]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
        ),
      ),
    ]),
    PortOverrides: v.optional(
      v.intersect([
        PortOverridesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Override specific listener ports used to route traffic to endpoints that are part of this endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'CreateEndpointGroupRequest' }),
)

export type CreateEndpointGroupRequest = v.InferOutput<typeof CreateEndpointGroupRequestSchema>

export const ClientAffinitySchema = v.pipe(
  v.picklist(['NONE', 'SOURCE_IP']),
  v.metadata({ ref: 'ClientAffinity' }),
)

export type ClientAffinity = v.InferOutput<typeof ClientAffinitySchema>

export const ListenerSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        ListenerArn: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
        ]),
        PortRanges: v.intersect([
          PortRangesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The list of port ranges for the connections from clients to the accelerator.',
            ),
          ),
        ]),
        Protocol: v.intersect([
          ProtocolSchema,
          v.pipe(
            v.any(),
            v.description('The protocol for the connections from clients to the accelerator.'),
          ),
        ]),
        ClientAffinity: v.intersect([
          ClientAffinitySchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Client affinity lets you direct all requests from a user to the same endpoint, if you have stateful applications, regardless of the port and protocol of the client request. Client affinity gives you control over whether to always route each client to the same specific endpoint.</p> <p>Global Accelerator uses a consistent-flow hashing algorithm to choose the optimal endpoint for a connection. If client affinity is <code>NONE</code>, Global Accelerator uses the "five-tuple" (5-tuple) properties—source IP address, source port, destination IP address, destination port, and protocol—to select the hash value, and then chooses the best endpoint. However, with this setting, if someone uses different ports to connect to Global Accelerator, their connections might not be always routed to the same endpoint because the hash value changes. </p> <p>If you want a given client to always be routed to the same endpoint, set client affinity to <code>SOURCE_IP</code> instead. When you use the <code>SOURCE_IP</code> setting, Global Accelerator uses the "two-tuple" (2-tuple) properties— source (client) IP address and destination IP address—to select the hash value.</p> <p>The default value is <code>NONE</code>.</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('A complex type for a listener.'),
  ),
  v.metadata({ ref: 'Listener' }),
)

export type Listener = v.InferOutput<typeof ListenerSchema>

export const CreateListenerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Listener: v.intersect([
        ListenerSchema,
        v.pipe(v.any(), v.description("The listener that you've created.")),
      ]),
    }),
  ),
  v.metadata({ ref: 'CreateListenerResponse' }),
)

export type CreateListenerResponse = v.InferOutput<typeof CreateListenerResponseSchema>

export const CreateListenerRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of your accelerator.')),
    ]),
    PortRanges: v.intersect([
      PortRangesSchema,
      v.pipe(
        v.any(),
        v.description(
          'The list of port ranges to support for connections from clients to your accelerator.',
        ),
      ),
    ]),
    Protocol: v.intersect([
      ProtocolSchema,
      v.pipe(
        v.any(),
        v.description('The protocol for connections from clients to your accelerator.'),
      ),
    ]),
    ClientAffinity: v.optional(
      v.intersect([
        ClientAffinitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Client affinity lets you direct all requests from a user to the same endpoint, if you have stateful applications, regardless of the port and protocol of the client request. Client affinity gives you control over whether to always route each client to the same specific endpoint.</p> <p>Global Accelerator uses a consistent-flow hashing algorithm to choose the optimal endpoint for a connection. If client affinity is <code>NONE</code>, Global Accelerator uses the "five-tuple" (5-tuple) properties—source IP address, source port, destination IP address, destination port, and protocol—to select the hash value, and then chooses the best endpoint. However, with this setting, if someone uses different ports to connect to Global Accelerator, their connections might not be always routed to the same endpoint because the hash value changes. </p> <p>If you want a given client to always be routed to the same endpoint, set client affinity to <code>SOURCE_IP</code> instead. When you use the <code>SOURCE_IP</code> setting, Global Accelerator uses the "two-tuple" (2-tuple) properties— source (client) IP address and destination IP address—to select the hash value.</p> <p>The default value is <code>NONE</code>.</p>',
          ),
        ),
      ]),
    ),
    IdempotencyToken: v.intersect([
      IdempotencyTokenSchema,
      v.pipe(
        v.any(),
        v.description(
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'CreateListenerRequest' }),
)

export type CreateListenerRequest = v.InferOutput<typeof CreateListenerRequestSchema>

export const DeleteAcceleratorRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of an accelerator.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteAcceleratorRequest' }),
)

export type DeleteAcceleratorRequest = v.InferOutput<typeof DeleteAcceleratorRequestSchema>

export const AcceleratorNotDisabledExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AcceleratorNotDisabledException' }),
)

export type AcceleratorNotDisabledException = v.InferOutput<
  typeof AcceleratorNotDisabledExceptionSchema
>

export const AssociatedListenerFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AssociatedListenerFoundException' }),
)

export type AssociatedListenerFoundException = v.InferOutput<
  typeof AssociatedListenerFoundExceptionSchema
>

export const DeleteCustomRoutingAcceleratorRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the custom routing accelerator to delete.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteCustomRoutingAcceleratorRequest' }),
)

export type DeleteCustomRoutingAcceleratorRequest = v.InferOutput<
  typeof DeleteCustomRoutingAcceleratorRequestSchema
>

export const DeleteCustomRoutingEndpointGroupRequestSchema = v.pipe(
  v.object({
    EndpointGroupArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the endpoint group to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteCustomRoutingEndpointGroupRequest' }),
)

export type DeleteCustomRoutingEndpointGroupRequest = v.InferOutput<
  typeof DeleteCustomRoutingEndpointGroupRequestSchema
>

export const DeleteCustomRoutingListenerRequestSchema = v.pipe(
  v.object({
    ListenerArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener to delete.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteCustomRoutingListenerRequest' }),
)

export type DeleteCustomRoutingListenerRequest = v.InferOutput<
  typeof DeleteCustomRoutingListenerRequestSchema
>

export const AssociatedEndpointGroupFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'AssociatedEndpointGroupFoundException' }),
)

export type AssociatedEndpointGroupFoundException = v.InferOutput<
  typeof AssociatedEndpointGroupFoundExceptionSchema
>

export const DeleteEndpointGroupRequestSchema = v.pipe(
  v.object({
    EndpointGroupArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the endpoint group to delete.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeleteEndpointGroupRequest' }),
)

export type DeleteEndpointGroupRequest = v.InferOutput<typeof DeleteEndpointGroupRequestSchema>

export const DeleteListenerRequestSchema = v.pipe(
  v.object({
    ListenerArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
    ]),
  }),
  v.metadata({ ref: 'DeleteListenerRequest' }),
)

export type DeleteListenerRequest = v.InferOutput<typeof DeleteListenerRequestSchema>

export const DenyCustomRoutingTrafficRequestSchema = v.pipe(
  v.object({
    EndpointGroupArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint group.')),
    ]),
    EndpointId: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID.',
        ),
      ),
    ]),
    DestinationAddresses: v.optional(
      v.intersect([
        DestinationAddressesSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of specific Amazon EC2 instance IP addresses (destination addresses) in a subnet that you want to prevent from receiving traffic. The IP addresses must be a subset of the IP addresses allowed for the VPC subnet associated with the endpoint group.',
          ),
        ),
      ]),
    ),
    DestinationPorts: v.optional(
      v.intersect([
        DestinationPortsSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of specific Amazon EC2 instance ports (destination ports) in a subnet endpoint that you want to prevent from receiving traffic.',
          ),
        ),
      ]),
    ),
    DenyAllTrafficToEndpoint: v.optional(
      v.intersect([
        GenericBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            "<p>Indicates whether all destination IP addresses and ports for a specified VPC subnet endpoint <i>cannot</i> receive traffic from a custom routing accelerator. The value is TRUE or FALSE. </p> <p>When set to TRUE, <i>no</i> destinations in the custom routing VPC subnet can receive traffic. Note that you cannot specify destination IP addresses and ports when the value is set to TRUE.</p> <p>When set to FALSE (or not specified), you <i>must</i> specify a list of destination IP addresses that cannot receive traffic. A list of ports is optional. If you don't specify a list of ports, the ports that can accept traffic is the same as the ports configured for the endpoint group.</p> <p>The default value is FALSE.</p>",
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'DenyCustomRoutingTrafficRequest' }),
)

export type DenyCustomRoutingTrafficRequest = v.InferOutput<
  typeof DenyCustomRoutingTrafficRequestSchema
>

export const DeprovisionByoipCidrResponseSchema = v.pipe(
  v.partial(
    v.object({
      ByoipCidr: v.intersect([
        ByoipCidrSchema,
        v.pipe(v.any(), v.description('Information about the address range.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DeprovisionByoipCidrResponse' }),
)

export type DeprovisionByoipCidrResponse = v.InferOutput<typeof DeprovisionByoipCidrResponseSchema>

export const DeprovisionByoipCidrRequestSchema = v.pipe(
  v.object({
    Cidr: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The address range, in CIDR notation. The prefix must be the same prefix that you specified when you provisioned the address range.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DeprovisionByoipCidrRequest' }),
)

export type DeprovisionByoipCidrRequest = v.InferOutput<typeof DeprovisionByoipCidrRequestSchema>

export const DescribeAcceleratorResponseSchema = v.pipe(
  v.partial(
    v.object({
      Accelerator: v.intersect([
        AcceleratorSchema,
        v.pipe(v.any(), v.description('The description of the accelerator.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAcceleratorResponse' }),
)

export type DescribeAcceleratorResponse = v.InferOutput<typeof DescribeAcceleratorResponseSchema>

export const DescribeAcceleratorRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the accelerator to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeAcceleratorRequest' }),
)

export type DescribeAcceleratorRequest = v.InferOutput<typeof DescribeAcceleratorRequestSchema>

export const AcceleratorAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FlowLogsEnabled: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
            ),
          ),
        ]),
        FlowLogsS3Bucket: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
            ),
          ),
        ]),
        FlowLogsS3Prefix: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>.</p> <p>If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>s3-bucket_name//AWSLogs/aws_account_id</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Attributes of an accelerator.'),
  ),
  v.metadata({ ref: 'AcceleratorAttributes' }),
)

export type AcceleratorAttributes = v.InferOutput<typeof AcceleratorAttributesSchema>

export const DescribeAcceleratorAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AcceleratorAttributes: v.intersect([
        AcceleratorAttributesSchema,
        v.pipe(v.any(), v.description('The attributes of the accelerator.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeAcceleratorAttributesResponse' }),
)

export type DescribeAcceleratorAttributesResponse = v.InferOutput<
  typeof DescribeAcceleratorAttributesResponseSchema
>

export const DescribeAcceleratorAttributesRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the accelerator with the attributes that you want to describe.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeAcceleratorAttributesRequest' }),
)

export type DescribeAcceleratorAttributesRequest = v.InferOutput<
  typeof DescribeAcceleratorAttributesRequestSchema
>

export const DescribeCustomRoutingAcceleratorResponseSchema = v.pipe(
  v.partial(
    v.object({
      Accelerator: v.intersect([
        CustomRoutingAcceleratorSchema,
        v.pipe(v.any(), v.description('The description of the custom routing accelerator.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCustomRoutingAcceleratorResponse' }),
)

export type DescribeCustomRoutingAcceleratorResponse = v.InferOutput<
  typeof DescribeCustomRoutingAcceleratorResponseSchema
>

export const DescribeCustomRoutingAcceleratorRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the accelerator to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeCustomRoutingAcceleratorRequest' }),
)

export type DescribeCustomRoutingAcceleratorRequest = v.InferOutput<
  typeof DescribeCustomRoutingAcceleratorRequestSchema
>

export const CustomRoutingAcceleratorAttributesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        FlowLogsEnabled: v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>Indicates whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
            ),
          ),
        ]),
        FlowLogsS3Bucket: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
            ),
          ),
        ]),
        FlowLogsS3Prefix: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              '<p>The prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>.</p> <p>If you don’t specify a prefix, the flow logs are stored in the root of the bucket. If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>DOC-EXAMPLE-BUCKET//AWSLogs/aws_account_id</p>',
            ),
          ),
        ]),
      }),
    ),
    v.description('Attributes of a custom routing accelerator.'),
  ),
  v.metadata({ ref: 'CustomRoutingAcceleratorAttributes' }),
)

export type CustomRoutingAcceleratorAttributes = v.InferOutput<
  typeof CustomRoutingAcceleratorAttributesSchema
>

export const DescribeCustomRoutingAcceleratorAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AcceleratorAttributes: v.intersect([
        CustomRoutingAcceleratorAttributesSchema,
        v.pipe(v.any(), v.description('The attributes of the custom routing accelerator.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCustomRoutingAcceleratorAttributesResponse' }),
)

export type DescribeCustomRoutingAcceleratorAttributesResponse = v.InferOutput<
  typeof DescribeCustomRoutingAcceleratorAttributesResponseSchema
>

export const DescribeCustomRoutingAcceleratorAttributesRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the custom routing accelerator to describe the attributes for.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeCustomRoutingAcceleratorAttributesRequest' }),
)

export type DescribeCustomRoutingAcceleratorAttributesRequest = v.InferOutput<
  typeof DescribeCustomRoutingAcceleratorAttributesRequestSchema
>

export const DescribeCustomRoutingEndpointGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      EndpointGroup: v.intersect([
        CustomRoutingEndpointGroupSchema,
        v.pipe(
          v.any(),
          v.description('The description of an endpoint group for a custom routing accelerator.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCustomRoutingEndpointGroupResponse' }),
)

export type DescribeCustomRoutingEndpointGroupResponse = v.InferOutput<
  typeof DescribeCustomRoutingEndpointGroupResponseSchema
>

export const DescribeCustomRoutingEndpointGroupRequestSchema = v.pipe(
  v.object({
    EndpointGroupArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the endpoint group to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeCustomRoutingEndpointGroupRequest' }),
)

export type DescribeCustomRoutingEndpointGroupRequest = v.InferOutput<
  typeof DescribeCustomRoutingEndpointGroupRequestSchema
>

export const DescribeCustomRoutingListenerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Listener: v.intersect([
        CustomRoutingListenerSchema,
        v.pipe(
          v.any(),
          v.description('The description of a listener for a custom routing accelerator.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeCustomRoutingListenerResponse' }),
)

export type DescribeCustomRoutingListenerResponse = v.InferOutput<
  typeof DescribeCustomRoutingListenerResponseSchema
>

export const DescribeCustomRoutingListenerRequestSchema = v.pipe(
  v.object({
    ListenerArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeCustomRoutingListenerRequest' }),
)

export type DescribeCustomRoutingListenerRequest = v.InferOutput<
  typeof DescribeCustomRoutingListenerRequestSchema
>

export const DescribeEndpointGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      EndpointGroup: v.intersect([
        EndpointGroupSchema,
        v.pipe(v.any(), v.description('The description of an endpoint group.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeEndpointGroupResponse' }),
)

export type DescribeEndpointGroupResponse = v.InferOutput<
  typeof DescribeEndpointGroupResponseSchema
>

export const DescribeEndpointGroupRequestSchema = v.pipe(
  v.object({
    EndpointGroupArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the endpoint group to describe.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'DescribeEndpointGroupRequest' }),
)

export type DescribeEndpointGroupRequest = v.InferOutput<typeof DescribeEndpointGroupRequestSchema>

export const DescribeListenerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Listener: v.intersect([
        ListenerSchema,
        v.pipe(v.any(), v.description('The description of a listener.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'DescribeListenerResponse' }),
)

export type DescribeListenerResponse = v.InferOutput<typeof DescribeListenerResponseSchema>

export const DescribeListenerRequestSchema = v.pipe(
  v.object({
    ListenerArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener to describe.')),
    ]),
  }),
  v.metadata({ ref: 'DescribeListenerRequest' }),
)

export type DescribeListenerRequest = v.InferOutput<typeof DescribeListenerRequestSchema>

export const AcceleratorsSchema = v.pipe(
  v.array(AcceleratorSchema),
  v.metadata({ ref: 'Accelerators' }),
)

export type Accelerators = v.InferOutput<typeof AcceleratorsSchema>

export const ListAcceleratorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Accelerators: v.intersect([
        AcceleratorsSchema,
        v.pipe(v.any(), v.description('The list of accelerators for a customer account.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAcceleratorsResponse' }),
)

export type ListAcceleratorsResponse = v.InferOutput<typeof ListAcceleratorsResponseSchema>

export const MaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)),
  v.metadata({ ref: 'MaxResults' }),
)

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAcceleratorsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of Global Accelerator objects that you want to return with this call. The default value is 10.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListAcceleratorsRequest' }),
)

export type ListAcceleratorsRequest = v.InferOutput<typeof ListAcceleratorsRequestSchema>

export const InvalidNextTokenExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'InvalidNextTokenException' }),
)

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ByoipCidrsSchema = v.pipe(v.array(ByoipCidrSchema), v.metadata({ ref: 'ByoipCidrs' }))

export type ByoipCidrs = v.InferOutput<typeof ByoipCidrsSchema>

export const ListByoipCidrsResponseSchema = v.pipe(
  v.partial(
    v.object({
      ByoipCidrs: v.intersect([
        ByoipCidrsSchema,
        v.pipe(v.any(), v.description('Information about your address ranges.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListByoipCidrsResponse' }),
)

export type ListByoipCidrsResponse = v.InferOutput<typeof ListByoipCidrsResponseSchema>

export const ListByoipCidrsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(v.any(), v.description('The token for the next page of results.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListByoipCidrsRequest' }),
)

export type ListByoipCidrsRequest = v.InferOutput<typeof ListByoipCidrsRequestSchema>

export const CustomRoutingAcceleratorsSchema = v.pipe(
  v.array(CustomRoutingAcceleratorSchema),
  v.metadata({ ref: 'CustomRoutingAccelerators' }),
)

export type CustomRoutingAccelerators = v.InferOutput<typeof CustomRoutingAcceleratorsSchema>

export const ListCustomRoutingAcceleratorsResponseSchema = v.pipe(
  v.partial(
    v.object({
      Accelerators: v.intersect([
        CustomRoutingAcceleratorsSchema,
        v.pipe(
          v.any(),
          v.description('The list of custom routing accelerators for a customer account.'),
        ),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCustomRoutingAcceleratorsResponse' }),
)

export type ListCustomRoutingAcceleratorsResponse = v.InferOutput<
  typeof ListCustomRoutingAcceleratorsResponseSchema
>

export const ListCustomRoutingAcceleratorsRequestSchema = v.pipe(
  v.partial(
    v.object({
      MaxResults: v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of custom routing Global Accelerator objects that you want to return with this call. The default value is 10.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCustomRoutingAcceleratorsRequest' }),
)

export type ListCustomRoutingAcceleratorsRequest = v.InferOutput<
  typeof ListCustomRoutingAcceleratorsRequestSchema
>

export const CustomRoutingEndpointGroupsSchema = v.pipe(
  v.array(CustomRoutingEndpointGroupSchema),
  v.metadata({ ref: 'CustomRoutingEndpointGroups' }),
)

export type CustomRoutingEndpointGroups = v.InferOutput<typeof CustomRoutingEndpointGroupsSchema>

export const ListCustomRoutingEndpointGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      EndpointGroups: v.intersect([
        CustomRoutingEndpointGroupsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of the endpoint groups associated with a listener for a custom routing accelerator.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCustomRoutingEndpointGroupsResponse' }),
)

export type ListCustomRoutingEndpointGroupsResponse = v.InferOutput<
  typeof ListCustomRoutingEndpointGroupsResponseSchema
>

export const ListCustomRoutingEndpointGroupsRequestSchema = v.pipe(
  v.object({
    ListenerArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the listener to list endpoint groups for.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of endpoint group objects that you want to return with this call. The default value is 10.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListCustomRoutingEndpointGroupsRequest' }),
)

export type ListCustomRoutingEndpointGroupsRequest = v.InferOutput<
  typeof ListCustomRoutingEndpointGroupsRequestSchema
>

export const CustomRoutingListenersSchema = v.pipe(
  v.array(CustomRoutingListenerSchema),
  v.metadata({ ref: 'CustomRoutingListeners' }),
)

export type CustomRoutingListeners = v.InferOutput<typeof CustomRoutingListenersSchema>

export const ListCustomRoutingListenersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Listeners: v.intersect([
        CustomRoutingListenersSchema,
        v.pipe(v.any(), v.description('The list of listeners for a custom routing accelerator.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCustomRoutingListenersResponse' }),
)

export type ListCustomRoutingListenersResponse = v.InferOutput<
  typeof ListCustomRoutingListenersResponseSchema
>

export const ListCustomRoutingListenersRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the accelerator to list listeners for.'),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of listener objects that you want to return with this call. The default value is 10.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListCustomRoutingListenersRequest' }),
)

export type ListCustomRoutingListenersRequest = v.InferOutput<
  typeof ListCustomRoutingListenersRequestSchema
>

export const SocketAddressSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        IpAddress: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The IP address for the socket address.')),
        ]),
        Port: v.intersect([
          PortNumberSchema,
          v.pipe(v.any(), v.description('The port for the socket address.')),
        ]),
      }),
    ),
    v.description('An IP address/port combination.'),
  ),
  v.metadata({ ref: 'SocketAddress' }),
)

export type SocketAddress = v.InferOutput<typeof SocketAddressSchema>

export const CustomRoutingDestinationTrafficStateSchema = v.pipe(
  v.picklist(['ALLOW', 'DENY']),
  v.metadata({ ref: 'CustomRoutingDestinationTrafficState' }),
)

export type CustomRoutingDestinationTrafficState = v.InferOutput<
  typeof CustomRoutingDestinationTrafficStateSchema
>

export const PortMappingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AcceleratorPort: v.intersect([
          PortNumberSchema,
          v.pipe(v.any(), v.description('The accelerator port.')),
        ]),
        EndpointGroupArn: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint group.')),
        ]),
        EndpointId: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The IP address of the VPC subnet (the subnet ID).')),
        ]),
        DestinationSocketAddress: v.intersect([
          SocketAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              'The EC2 instance IP address and port number in the virtual private cloud (VPC) subnet.',
            ),
          ),
        ]),
        Protocols: v.intersect([
          CustomRoutingProtocolsSchema,
          v.pipe(v.any(), v.description('The protocols supported by the endpoint group.')),
        ]),
        DestinationTrafficState: v.intersect([
          CustomRoutingDestinationTrafficStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether or not a port mapping destination can receive traffic. The value is either ALLOW, if traffic is allowed to the destination, or DENY, if traffic is not allowed to the destination.',
            ),
          ),
        ]),
      }),
    ),
    v.description(
      'Returns the ports and associated IP addresses and ports of Amazon EC2 instances in your virtual private cloud (VPC) subnets. Custom routing is a port mapping protocol in Global Accelerator that statically associates port ranges with VPC subnets, which allows Global Accelerator to route to specific instances and ports within one or more subnets. ',
    ),
  ),
  v.metadata({ ref: 'PortMapping' }),
)

export type PortMapping = v.InferOutput<typeof PortMappingSchema>

export const PortMappingsSchema = v.pipe(
  v.array(PortMappingSchema),
  v.metadata({ ref: 'PortMappings' }),
)

export type PortMappings = v.InferOutput<typeof PortMappingsSchema>

export const ListCustomRoutingPortMappingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      PortMappings: v.intersect([
        PortMappingsSchema,
        v.pipe(v.any(), v.description('The port mappings for a custom routing accelerator.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCustomRoutingPortMappingsResponse' }),
)

export type ListCustomRoutingPortMappingsResponse = v.InferOutput<
  typeof ListCustomRoutingPortMappingsResponseSchema
>

export const PortMappingsMaxResultsSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(20000)),
  v.metadata({ ref: 'PortMappingsMaxResults' }),
)

export type PortMappingsMaxResults = v.InferOutput<typeof PortMappingsMaxResultsSchema>

export const ListCustomRoutingPortMappingsRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the accelerator to list the custom routing port mappings for.',
        ),
      ),
    ]),
    EndpointGroupArn: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The Amazon Resource Name (ARN) of the endpoint group to list the custom routing port mappings for.',
          ),
        ),
      ]),
    ),
    MaxResults: v.optional(
      v.intersect([
        PortMappingsMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of destination port mappings that you want to return with this call. The default value is 10.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListCustomRoutingPortMappingsRequest' }),
)

export type ListCustomRoutingPortMappingsRequest = v.InferOutput<
  typeof ListCustomRoutingPortMappingsRequestSchema
>

export const SocketAddressesSchema = v.pipe(
  v.array(SocketAddressSchema),
  v.metadata({ ref: 'SocketAddresses' }),
)

export type SocketAddresses = v.InferOutput<typeof SocketAddressesSchema>

export const DestinationPortMappingSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AcceleratorArn: v.intersect([
          GenericStringSchema,
          v.pipe(
            v.any(),
            v.description(
              'The Amazon Resource Name (ARN) of the custom routing accelerator that you have port mappings for.',
            ),
          ),
        ]),
        AcceleratorSocketAddresses: v.intersect([
          SocketAddressesSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address/port combinations (sockets) that map to a given destination socket address.',
            ),
          ),
        ]),
        EndpointGroupArn: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint group.')),
        ]),
        EndpointId: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The ID for the virtual private cloud (VPC) subnet.')),
        ]),
        EndpointGroupRegion: v.intersect([
          GenericStringSchema,
          v.pipe(v.any(), v.description('The Amazon Web Services Region for the endpoint group.')),
        ]),
        DestinationSocketAddress: v.intersect([
          SocketAddressSchema,
          v.pipe(
            v.any(),
            v.description(
              'The endpoint IP address/port combination for traffic received on the accelerator socket address.',
            ),
          ),
        ]),
        IpAddressType: v.intersect([
          IpAddressTypeSchema,
          v.pipe(
            v.any(),
            v.description(
              'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
            ),
          ),
        ]),
        DestinationTrafficState: v.intersect([
          CustomRoutingDestinationTrafficStateSchema,
          v.pipe(
            v.any(),
            v.description(
              'Indicates whether or not a port mapping destination can receive traffic. The value is either ALLOW, if traffic is allowed to the destination, or DENY, if traffic is not allowed to the destination.',
            ),
          ),
        ]),
      }),
    ),
    v.description('The port mappings for a specified endpoint IP address (destination).'),
  ),
  v.metadata({ ref: 'DestinationPortMapping' }),
)

export type DestinationPortMapping = v.InferOutput<typeof DestinationPortMappingSchema>

export const DestinationPortMappingsSchema = v.pipe(
  v.array(DestinationPortMappingSchema),
  v.metadata({ ref: 'DestinationPortMappings' }),
)

export type DestinationPortMappings = v.InferOutput<typeof DestinationPortMappingsSchema>

export const ListCustomRoutingPortMappingsByDestinationResponseSchema = v.pipe(
  v.partial(
    v.object({
      DestinationPortMappings: v.intersect([
        DestinationPortMappingsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port mappings for the endpoint IP address that you specified in the request.',
          ),
        ),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListCustomRoutingPortMappingsByDestinationResponse' }),
)

export type ListCustomRoutingPortMappingsByDestinationResponse = v.InferOutput<
  typeof ListCustomRoutingPortMappingsByDestinationResponseSchema
>

export const ListCustomRoutingPortMappingsByDestinationRequestSchema = v.pipe(
  v.object({
    EndpointId: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The ID for the virtual private cloud (VPC) subnet.')),
    ]),
    DestinationAddress: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The endpoint IP address in a virtual private cloud (VPC) subnet for which you want to receive back port mappings.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        PortMappingsMaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of destination port mappings that you want to return with this call. The default value is 10.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListCustomRoutingPortMappingsByDestinationRequest' }),
)

export type ListCustomRoutingPortMappingsByDestinationRequest = v.InferOutput<
  typeof ListCustomRoutingPortMappingsByDestinationRequestSchema
>

export const EndpointNotFoundExceptionSchema = v.pipe(
  v.any(),
  v.metadata({ ref: 'EndpointNotFoundException' }),
)

export type EndpointNotFoundException = v.InferOutput<typeof EndpointNotFoundExceptionSchema>

export const EndpointGroupsSchema = v.pipe(
  v.array(EndpointGroupSchema),
  v.metadata({ ref: 'EndpointGroups' }),
)

export type EndpointGroups = v.InferOutput<typeof EndpointGroupsSchema>

export const ListEndpointGroupsResponseSchema = v.pipe(
  v.partial(
    v.object({
      EndpointGroups: v.intersect([
        EndpointGroupsSchema,
        v.pipe(
          v.any(),
          v.description('The list of the endpoint groups associated with a listener.'),
        ),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListEndpointGroupsResponse' }),
)

export type ListEndpointGroupsResponse = v.InferOutput<typeof ListEndpointGroupsResponseSchema>

export const ListEndpointGroupsRequestSchema = v.pipe(
  v.object({
    ListenerArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of endpoint group objects that you want to return with this call. The default value is 10.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListEndpointGroupsRequest' }),
)

export type ListEndpointGroupsRequest = v.InferOutput<typeof ListEndpointGroupsRequestSchema>

export const ListenersSchema = v.pipe(v.array(ListenerSchema), v.metadata({ ref: 'Listeners' }))

export type Listeners = v.InferOutput<typeof ListenersSchema>

export const ListListenersResponseSchema = v.pipe(
  v.partial(
    v.object({
      Listeners: v.intersect([
        ListenersSchema,
        v.pipe(v.any(), v.description('The list of listeners for an accelerator.')),
      ]),
      NextToken: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListListenersResponse' }),
)

export type ListListenersResponse = v.InferOutput<typeof ListListenersResponseSchema>

export const ListListenersRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the accelerator for which you want to list listener objects.',
        ),
      ),
    ]),
    MaxResults: v.optional(
      v.intersect([
        MaxResultsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of listener objects that you want to return with this call. The default value is 10.',
          ),
        ),
      ]),
    ),
    NextToken: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The token for the next set of results. You receive this token from a previous call.',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'ListListenersRequest' }),
)

export type ListListenersRequest = v.InferOutput<typeof ListListenersRequestSchema>

export const ListTagsForResourceResponseSchema = v.pipe(
  v.partial(
    v.object({
      Tags: v.intersect([
        TagsSchema,
        v.pipe(v.any(), v.description('Root level tag for the Tags parameters.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ListTagsForResourceResponse' }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011)),
  v.metadata({ ref: 'ResourceArn' }),
)

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the accelerator to list tags for. An ARN uniquely identifies an accelerator.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ListTagsForResourceRequest' }),
)

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ProvisionByoipCidrResponseSchema = v.pipe(
  v.partial(
    v.object({
      ByoipCidr: v.intersect([
        ByoipCidrSchema,
        v.pipe(v.any(), v.description('Information about the address range.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'ProvisionByoipCidrResponse' }),
)

export type ProvisionByoipCidrResponse = v.InferOutput<typeof ProvisionByoipCidrResponseSchema>

export const CidrAuthorizationContextSchema = v.pipe(
  v.pipe(
    v.object({
      Message: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('The plain-text authorization message for the prefix and account.'),
        ),
      ]),
      Signature: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description('The signed authorization message for the prefix and account.'),
        ),
      ]),
    }),
    v.description(
      '<p>Provides authorization for Amazon to bring a specific IP address range to a specific Amazon Web Services account using bring your own IP addresses (BYOIP). </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
    ),
  ),
  v.metadata({ ref: 'CidrAuthorizationContext' }),
)

export type CidrAuthorizationContext = v.InferOutput<typeof CidrAuthorizationContextSchema>

export const ProvisionByoipCidrRequestSchema = v.pipe(
  v.object({
    Cidr: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          "The public IPv4 address range, in CIDR notation. The most specific IP prefix that you can specify is /24. The address range cannot overlap with another address range that you've brought to this or another Region.",
        ),
      ),
    ]),
    CidrAuthorizationContext: v.intersect([
      CidrAuthorizationContextSchema,
      v.pipe(
        v.any(),
        v.description(
          'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP. ',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'ProvisionByoipCidrRequest' }),
)

export type ProvisionByoipCidrRequest = v.InferOutput<typeof ProvisionByoipCidrRequestSchema>

export const EndpointIdsSchema = v.pipe(
  v.array(GenericStringSchema),
  v.metadata({ ref: 'EndpointIds' }),
)

export type EndpointIds = v.InferOutput<typeof EndpointIdsSchema>

export const RemoveCustomRoutingEndpointsRequestSchema = v.pipe(
  v.object({
    EndpointIds: v.intersect([
      EndpointIdsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The IDs for the endpoints. For custom routing accelerators, endpoint IDs are the virtual private cloud (VPC) subnet IDs. ',
        ),
      ),
    ]),
    EndpointGroupArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the endpoint group to remove endpoints from.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'RemoveCustomRoutingEndpointsRequest' }),
)

export type RemoveCustomRoutingEndpointsRequest = v.InferOutput<
  typeof RemoveCustomRoutingEndpointsRequestSchema
>

export const EndpointIdentifierSchema = v.pipe(
  v.pipe(
    v.object({
      EndpointId: v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>An ID for the endpoint. If the endpoint is a Network Load Balancer or Application Load Balancer, this is the Amazon Resource Name (ARN) of the resource. If the endpoint is an Elastic IP address, this is the Elastic IP address allocation ID. For Amazon EC2 instances, this is the EC2 instance ID. </p> <p>An Application Load Balancer can be either internal or internet-facing.</p>',
          ),
        ),
      ]),
      ClientIPPreservationEnabled: v.optional(
        v.intersect([
          GenericBooleanSchema,
          v.pipe(
            v.any(),
            v.description(
              "<p>Indicates whether client IP address preservation is enabled for an endpoint. The value is true or false. </p> <p>If the value is set to true, the client's IP address is preserved in the <code>X-Forwarded-For</code> request header as traffic travels to applications on the endpoint fronted by the accelerator.</p>",
            ),
          ),
        ]),
      ),
    }),
    v.description(
      'A complex type for an endpoint. Specifies information about the endpoint to remove from the endpoint group.',
    ),
  ),
  v.metadata({ ref: 'EndpointIdentifier' }),
)

export type EndpointIdentifier = v.InferOutput<typeof EndpointIdentifierSchema>

export const EndpointIdentifiersSchema = v.pipe(
  v.pipe(v.array(EndpointIdentifierSchema), v.minLength(1), v.maxLength(10)),
  v.metadata({ ref: 'EndpointIdentifiers' }),
)

export type EndpointIdentifiers = v.InferOutput<typeof EndpointIdentifiersSchema>

export const RemoveEndpointsRequestSchema = v.pipe(
  v.object({
    EndpointIdentifiers: v.intersect([
      EndpointIdentifiersSchema,
      v.pipe(v.any(), v.description('The identifiers of the endpoints that you want to remove.')),
    ]),
    EndpointGroupArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint group.')),
    ]),
  }),
  v.metadata({ ref: 'RemoveEndpointsRequest' }),
)

export type RemoveEndpointsRequest = v.InferOutput<typeof RemoveEndpointsRequestSchema>

export const TagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'TagResourceResponse' }),
)

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Global Accelerator resource to add tags to. An ARN uniquely identifies a resource.',
        ),
      ),
    ]),
    Tags: v.intersect([
      TagsSchema,
      v.pipe(
        v.any(),
        v.description(
          'The tags to add to a resource. A tag consists of a key and a value that you define.',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'TagResourceRequest' }),
)

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'UntagResourceResponse' }),
)

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeysSchema = v.pipe(
  v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200)),
  v.metadata({ ref: 'TagKeys' }),
)

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const UntagResourceRequestSchema = v.pipe(
  v.object({
    ResourceArn: v.intersect([
      ResourceArnSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the Global Accelerator resource to remove tags from. An ARN uniquely identifies a resource.',
        ),
      ),
    ]),
    TagKeys: v.intersect([
      TagKeysSchema,
      v.pipe(
        v.any(),
        v.description('The tag key pairs that you want to remove from the specified resources.'),
      ),
    ]),
  }),
  v.metadata({ ref: 'UntagResourceRequest' }),
)

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAcceleratorResponseSchema = v.pipe(
  v.partial(
    v.object({
      Accelerator: v.intersect([
        AcceleratorSchema,
        v.pipe(v.any(), v.description('Information about the updated accelerator.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAcceleratorResponse' }),
)

export type UpdateAcceleratorResponse = v.InferOutput<typeof UpdateAcceleratorResponseSchema>

export const UpdateAcceleratorRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the accelerator to update.'),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters, periods (.), or hyphens (-), and must not begin or end with a hyphen or period.',
          ),
        ),
      ]),
    ),
    IpAddressType: v.optional(
      v.intersect([
        IpAddressTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address type that an accelerator supports. For a standard accelerator, the value can be IPV4 or DUAL_STACK.',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        GenericBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateAcceleratorRequest' }),
)

export type UpdateAcceleratorRequest = v.InferOutput<typeof UpdateAcceleratorRequestSchema>

export const UpdateAcceleratorAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AcceleratorAttributes: v.intersect([
        AcceleratorAttributesSchema,
        v.pipe(v.any(), v.description('Updated attributes for the accelerator.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateAcceleratorAttributesResponse' }),
)

export type UpdateAcceleratorAttributesResponse = v.InferOutput<
  typeof UpdateAcceleratorAttributesResponseSchema
>

export const UpdateAcceleratorAttributesRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the accelerator that you want to update.'),
      ),
    ]),
    FlowLogsEnabled: v.optional(
      v.intersect([
        GenericBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Update whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow Logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    FlowLogsS3Bucket: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
          ),
        ),
      ]),
    ),
    FlowLogsS3Prefix: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Update the prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. </p> <p>If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>s3-bucket_name//AWSLogs/aws_account_id</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateAcceleratorAttributesRequest' }),
)

export type UpdateAcceleratorAttributesRequest = v.InferOutput<
  typeof UpdateAcceleratorAttributesRequestSchema
>

export const UpdateCustomRoutingAcceleratorResponseSchema = v.pipe(
  v.partial(
    v.object({
      Accelerator: v.intersect([
        CustomRoutingAcceleratorSchema,
        v.pipe(v.any(), v.description('Information about the updated custom routing accelerator.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCustomRoutingAcceleratorResponse' }),
)

export type UpdateCustomRoutingAcceleratorResponse = v.InferOutput<
  typeof UpdateCustomRoutingAcceleratorResponseSchema
>

export const UpdateCustomRoutingAcceleratorRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description('The Amazon Resource Name (ARN) of the accelerator to update.'),
      ),
    ]),
    Name: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters, periods (.), or hyphens (-), and must not begin or end with a hyphen or period.',
          ),
        ),
      ]),
    ),
    IpAddressType: v.optional(
      v.intersect([
        IpAddressTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
          ),
        ),
      ]),
    ),
    Enabled: v.optional(
      v.intersect([
        GenericBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateCustomRoutingAcceleratorRequest' }),
)

export type UpdateCustomRoutingAcceleratorRequest = v.InferOutput<
  typeof UpdateCustomRoutingAcceleratorRequestSchema
>

export const UpdateCustomRoutingAcceleratorAttributesResponseSchema = v.pipe(
  v.partial(
    v.object({
      AcceleratorAttributes: v.intersect([
        CustomRoutingAcceleratorAttributesSchema,
        v.pipe(v.any(), v.description('Updated custom routing accelerator.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCustomRoutingAcceleratorAttributesResponse' }),
)

export type UpdateCustomRoutingAcceleratorAttributesResponse = v.InferOutput<
  typeof UpdateCustomRoutingAcceleratorAttributesResponseSchema
>

export const UpdateCustomRoutingAcceleratorAttributesRequestSchema = v.pipe(
  v.object({
    AcceleratorArn: v.intersect([
      GenericStringSchema,
      v.pipe(
        v.any(),
        v.description(
          'The Amazon Resource Name (ARN) of the custom routing accelerator to update attributes for.',
        ),
      ),
    ]),
    FlowLogsEnabled: v.optional(
      v.intersect([
        GenericBooleanSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Update whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
    FlowLogsS3Bucket: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
          ),
        ),
      ]),
    ),
    FlowLogsS3Prefix: v.optional(
      v.intersect([
        GenericStringSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Update the prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. </p> <p>If you don’t specify a prefix, the flow logs are stored in the root of the bucket. If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>DOC-EXAMPLE-BUCKET//AWSLogs/aws_account_id</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateCustomRoutingAcceleratorAttributesRequest' }),
)

export type UpdateCustomRoutingAcceleratorAttributesRequest = v.InferOutput<
  typeof UpdateCustomRoutingAcceleratorAttributesRequestSchema
>

export const UpdateCustomRoutingListenerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Listener: v.intersect([
        CustomRoutingListenerSchema,
        v.pipe(
          v.any(),
          v.description('Information for the updated listener for a custom routing accelerator.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateCustomRoutingListenerResponse' }),
)

export type UpdateCustomRoutingListenerResponse = v.InferOutput<
  typeof UpdateCustomRoutingListenerResponseSchema
>

export const UpdateCustomRoutingListenerRequestSchema = v.pipe(
  v.object({
    ListenerArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener to update.')),
    ]),
    PortRanges: v.intersect([
      PortRangesSchema,
      v.pipe(
        v.any(),
        v.description(
          '<p>The updated port range to support for connections from clients to your accelerator. If you remove ports that are currently being used by a subnet endpoint, the call fails.</p> <p>Separately, you set port ranges for endpoints. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-custom-routing-endpoints.html">About endpoints for custom routing accelerators</a>.</p>',
        ),
      ),
    ]),
  }),
  v.metadata({ ref: 'UpdateCustomRoutingListenerRequest' }),
)

export type UpdateCustomRoutingListenerRequest = v.InferOutput<
  typeof UpdateCustomRoutingListenerRequestSchema
>

export const UpdateEndpointGroupResponseSchema = v.pipe(
  v.partial(
    v.object({
      EndpointGroup: v.intersect([
        EndpointGroupSchema,
        v.pipe(
          v.any(),
          v.description('The information about the endpoint group that was updated.'),
        ),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateEndpointGroupResponse' }),
)

export type UpdateEndpointGroupResponse = v.InferOutput<typeof UpdateEndpointGroupResponseSchema>

export const UpdateEndpointGroupRequestSchema = v.pipe(
  v.object({
    EndpointGroupArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint group.')),
    ]),
    EndpointConfigurations: v.optional(
      v.intersect([
        EndpointConfigurationsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The list of endpoint objects. A resource must be valid and active when you add it as an endpoint.',
          ),
        ),
      ]),
    ),
    TrafficDialPercentage: v.optional(
      v.intersect([
        TrafficDialPercentageSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The percentage of traffic to send to an Amazon Web Services Region. Additional traffic is distributed to other endpoint groups for this listener. </p> <p>Use this action to increase (dial up) or decrease (dial down) traffic to a specific Region. The percentage is applied to the traffic that would otherwise have been routed to the Region based on optimal routing.</p> <p>The default value is 100.</p>',
          ),
        ),
      ]),
    ),
    HealthCheckPort: v.optional(
      v.intersect([
        HealthCheckPortSchema,
        v.pipe(
          v.any(),
          v.description(
            'The port that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default port is the listener port that this endpoint group is associated with. If the listener port is a list of ports, Global Accelerator uses the first port in the list.',
          ),
        ),
      ]),
    ),
    HealthCheckProtocol: v.optional(
      v.intersect([
        HealthCheckProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            'The protocol that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default value is TCP.',
          ),
        ),
      ]),
    ),
    HealthCheckPath: v.optional(
      v.intersect([
        HealthCheckPathSchema,
        v.pipe(
          v.any(),
          v.description(
            'If the protocol is HTTP/S, then this specifies the path that is the destination for health check targets. The default value is slash (/).',
          ),
        ),
      ]),
    ),
    HealthCheckIntervalSeconds: v.optional(
      v.intersect([
        HealthCheckIntervalSecondsSchema,
        v.pipe(
          v.any(),
          v.description(
            'The time—10 seconds or 30 seconds—between each health check for an endpoint. The default value is 30.',
          ),
        ),
      ]),
    ),
    ThresholdCount: v.optional(
      v.intersect([
        ThresholdCountSchema,
        v.pipe(
          v.any(),
          v.description(
            'The number of consecutive health checks required to set the state of a healthy endpoint to unhealthy, or to set an unhealthy endpoint to healthy. The default value is 3.',
          ),
        ),
      ]),
    ),
    PortOverrides: v.optional(
      v.intersect([
        PortOverridesSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Override specific listener ports used to route traffic to endpoints that are part of this endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateEndpointGroupRequest' }),
)

export type UpdateEndpointGroupRequest = v.InferOutput<typeof UpdateEndpointGroupRequestSchema>

export const UpdateListenerResponseSchema = v.pipe(
  v.partial(
    v.object({
      Listener: v.intersect([
        ListenerSchema,
        v.pipe(v.any(), v.description('Information for the updated listener.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'UpdateListenerResponse' }),
)

export type UpdateListenerResponse = v.InferOutput<typeof UpdateListenerResponseSchema>

export const UpdateListenerRequestSchema = v.pipe(
  v.object({
    ListenerArn: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener to update.')),
    ]),
    PortRanges: v.optional(
      v.intersect([
        PortRangesSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated list of port ranges for the connections from clients to the accelerator.',
          ),
        ),
      ]),
    ),
    Protocol: v.optional(
      v.intersect([
        ProtocolSchema,
        v.pipe(
          v.any(),
          v.description(
            'The updated protocol for the connections from clients to the accelerator.',
          ),
        ),
      ]),
    ),
    ClientAffinity: v.optional(
      v.intersect([
        ClientAffinitySchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>Client affinity lets you direct all requests from a user to the same endpoint, if you have stateful applications, regardless of the port and protocol of the client request. Client affinity gives you control over whether to always route each client to the same specific endpoint.</p> <p>Global Accelerator uses a consistent-flow hashing algorithm to choose the optimal endpoint for a connection. If client affinity is <code>NONE</code>, Global Accelerator uses the "five-tuple" (5-tuple) properties—source IP address, source port, destination IP address, destination port, and protocol—to select the hash value, and then chooses the best endpoint. However, with this setting, if someone uses different ports to connect to Global Accelerator, their connections might not be always routed to the same endpoint because the hash value changes. </p> <p>If you want a given client to always be routed to the same endpoint, set client affinity to <code>SOURCE_IP</code> instead. When you use the <code>SOURCE_IP</code> setting, Global Accelerator uses the "two-tuple" (2-tuple) properties— source (client) IP address and destination IP address—to select the hash value.</p> <p>The default value is <code>NONE</code>.</p>',
          ),
        ),
      ]),
    ),
  }),
  v.metadata({ ref: 'UpdateListenerRequest' }),
)

export type UpdateListenerRequest = v.InferOutput<typeof UpdateListenerRequestSchema>

export const WithdrawByoipCidrResponseSchema = v.pipe(
  v.partial(
    v.object({
      ByoipCidr: v.intersect([
        ByoipCidrSchema,
        v.pipe(v.any(), v.description('Information about the address pool.')),
      ]),
    }),
  ),
  v.metadata({ ref: 'WithdrawByoipCidrResponse' }),
)

export type WithdrawByoipCidrResponse = v.InferOutput<typeof WithdrawByoipCidrResponseSchema>

export const WithdrawByoipCidrRequestSchema = v.pipe(
  v.object({
    Cidr: v.intersect([
      GenericStringSchema,
      v.pipe(v.any(), v.description('The address range, in CIDR notation.')),
    ]),
  }),
  v.metadata({ ref: 'WithdrawByoipCidrRequest' }),
)

export type WithdrawByoipCidrRequest = v.InferOutput<typeof WithdrawByoipCidrRequestSchema>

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
