import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const GenericStringSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type GenericString = v.InferOutput<typeof GenericStringSchema>

export const CustomRoutingEndpointDescriptionSchema = v.pipe(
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
)

export type CustomRoutingEndpointDescription = v.InferOutput<
  typeof CustomRoutingEndpointDescriptionSchema
>

export const CustomRoutingEndpointDescriptionsSchema = v.array(
  CustomRoutingEndpointDescriptionSchema,
)

export type CustomRoutingEndpointDescriptions = v.InferOutput<
  typeof CustomRoutingEndpointDescriptionsSchema
>

export const AddCustomRoutingEndpointsResponseSchema = v.partial(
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
)

export type AddCustomRoutingEndpointsResponse = v.InferOutput<
  typeof AddCustomRoutingEndpointsResponseSchema
>

export const CustomRoutingEndpointConfigurationSchema = v.pipe(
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
)

export type CustomRoutingEndpointConfiguration = v.InferOutput<
  typeof CustomRoutingEndpointConfigurationSchema
>

export const CustomRoutingEndpointConfigurationsSchema = v.pipe(
  v.array(CustomRoutingEndpointConfigurationSchema),
  v.minLength(1),
  v.maxLength(20),
)

export type CustomRoutingEndpointConfigurations = v.InferOutput<
  typeof CustomRoutingEndpointConfigurationsSchema
>

export const AddCustomRoutingEndpointsRequestSchema = v.object({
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
})

export type AddCustomRoutingEndpointsRequest = v.InferOutput<
  typeof AddCustomRoutingEndpointsRequestSchema
>

export const EndpointAlreadyExistsExceptionSchema = v.any()

export type EndpointAlreadyExistsException = v.InferOutput<
  typeof EndpointAlreadyExistsExceptionSchema
>

export const EndpointGroupNotFoundExceptionSchema = v.any()

export type EndpointGroupNotFoundException = v.InferOutput<
  typeof EndpointGroupNotFoundExceptionSchema
>

export const InternalServiceErrorExceptionSchema = v.any()

export type InternalServiceErrorException = v.InferOutput<
  typeof InternalServiceErrorExceptionSchema
>

export const InvalidArgumentExceptionSchema = v.any()

export type InvalidArgumentException = v.InferOutput<typeof InvalidArgumentExceptionSchema>

export const LimitExceededExceptionSchema = v.any()

export type LimitExceededException = v.InferOutput<typeof LimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = v.any()

export type AccessDeniedException = v.InferOutput<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = v.any()

export type ConflictException = v.InferOutput<typeof ConflictExceptionSchema>

export const EndpointWeightSchema = v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(255))

export type EndpointWeight = v.InferOutput<typeof EndpointWeightSchema>

export const HealthStateSchema = v.picklist(['INITIAL', 'HEALTHY', 'UNHEALTHY'])

export type HealthState = v.InferOutput<typeof HealthStateSchema>

export const GenericBooleanSchema = v.boolean()

export type GenericBoolean = v.InferOutput<typeof GenericBooleanSchema>

export const EndpointDescriptionSchema = v.pipe(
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
)

export type EndpointDescription = v.InferOutput<typeof EndpointDescriptionSchema>

export const EndpointDescriptionsSchema = v.array(EndpointDescriptionSchema)

export type EndpointDescriptions = v.InferOutput<typeof EndpointDescriptionsSchema>

export const AddEndpointsResponseSchema = v.partial(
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
)

export type AddEndpointsResponse = v.InferOutput<typeof AddEndpointsResponseSchema>

export const EndpointConfigurationSchema = v.pipe(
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
)

export type EndpointConfiguration = v.InferOutput<typeof EndpointConfigurationSchema>

export const EndpointConfigurationsSchema = v.pipe(
  v.array(EndpointConfigurationSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type EndpointConfigurations = v.InferOutput<typeof EndpointConfigurationsSchema>

export const AddEndpointsRequestSchema = v.object({
  EndpointConfigurations: v.intersect([
    EndpointConfigurationsSchema,
    v.pipe(v.any(), v.description('The list of endpoint objects.')),
  ]),
  EndpointGroupArn: v.intersect([
    GenericStringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint group.')),
  ]),
})

export type AddEndpointsRequest = v.InferOutput<typeof AddEndpointsRequestSchema>

export const TransactionInProgressExceptionSchema = v.any()

export type TransactionInProgressException = v.InferOutput<
  typeof TransactionInProgressExceptionSchema
>

export const ByoipCidrStateSchema = v.picklist([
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
])

export type ByoipCidrState = v.InferOutput<typeof ByoipCidrStateSchema>

export const TimestampSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Timestamp = v.InferOutput<typeof TimestampSchema>

export const ByoipCidrEventSchema = v.pipe(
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
)

export type ByoipCidrEvent = v.InferOutput<typeof ByoipCidrEventSchema>

export const ByoipCidrEventsSchema = v.array(ByoipCidrEventSchema)

export type ByoipCidrEvents = v.InferOutput<typeof ByoipCidrEventsSchema>

export const ByoipCidrSchema = v.pipe(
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
)

export type ByoipCidr = v.InferOutput<typeof ByoipCidrSchema>

export const AdvertiseByoipCidrResponseSchema = v.partial(
  v.object({
    ByoipCidr: v.intersect([
      ByoipCidrSchema,
      v.pipe(v.any(), v.description('Information about the address range.')),
    ]),
  }),
)

export type AdvertiseByoipCidrResponse = v.InferOutput<typeof AdvertiseByoipCidrResponseSchema>

export const AdvertiseByoipCidrRequestSchema = v.object({
  Cidr: v.intersect([
    GenericStringSchema,
    v.pipe(
      v.any(),
      v.description(
        "The address range, in CIDR notation. This must be the exact range that you provisioned. You can't advertise only a portion of the provisioned range.",
      ),
    ),
  ]),
})

export type AdvertiseByoipCidrRequest = v.InferOutput<typeof AdvertiseByoipCidrRequestSchema>

export const ByoipCidrNotFoundExceptionSchema = v.any()

export type ByoipCidrNotFoundException = v.InferOutput<typeof ByoipCidrNotFoundExceptionSchema>

export const IncorrectCidrStateExceptionSchema = v.any()

export type IncorrectCidrStateException = v.InferOutput<typeof IncorrectCidrStateExceptionSchema>

export const IpAddressSchema = v.pipe(v.string(), v.maxCodePoints(45))

export type IpAddress = v.InferOutput<typeof IpAddressSchema>

export const DestinationAddressesSchema = v.pipe(v.array(IpAddressSchema), v.maxLength(100))

export type DestinationAddresses = v.InferOutput<typeof DestinationAddressesSchema>

export const PortNumberSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(65535))

export type PortNumber = v.InferOutput<typeof PortNumberSchema>

export const DestinationPortsSchema = v.pipe(v.array(PortNumberSchema), v.maxLength(100))

export type DestinationPorts = v.InferOutput<typeof DestinationPortsSchema>

export const AllowCustomRoutingTrafficRequestSchema = v.object({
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
})

export type AllowCustomRoutingTrafficRequest = v.InferOutput<
  typeof AllowCustomRoutingTrafficRequestSchema
>

export const IpAddressTypeSchema = v.picklist(['IPV4', 'DUAL_STACK'])

export type IpAddressType = v.InferOutput<typeof IpAddressTypeSchema>

export const IpAddressesSchema = v.pipe(v.array(IpAddressSchema), v.minLength(0), v.maxLength(2))

export type IpAddresses = v.InferOutput<typeof IpAddressesSchema>

export const IpAddressFamilySchema = v.picklist(['IPv4', 'IPv6'])

export type IpAddressFamily = v.InferOutput<typeof IpAddressFamilySchema>

export const IpSetSchema = v.pipe(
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
)

export type IpSet = v.InferOutput<typeof IpSetSchema>

export const IpSetsSchema = v.array(IpSetSchema)

export type IpSets = v.InferOutput<typeof IpSetsSchema>

export const AcceleratorStatusSchema = v.picklist(['DEPLOYED', 'IN_PROGRESS'])

export type AcceleratorStatus = v.InferOutput<typeof AcceleratorStatusSchema>

export const AcceleratorEventSchema = v.pipe(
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
)

export type AcceleratorEvent = v.InferOutput<typeof AcceleratorEventSchema>

export const AcceleratorEventsSchema = v.array(AcceleratorEventSchema)

export type AcceleratorEvents = v.InferOutput<typeof AcceleratorEventsSchema>

export const AcceleratorSchema = v.pipe(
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
        v.pipe(v.any(), v.description('The date and time that the accelerator was last modified.')),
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
)

export type Accelerator = v.InferOutput<typeof AcceleratorSchema>

export const CreateAcceleratorResponseSchema = v.partial(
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
)

export type CreateAcceleratorResponse = v.InferOutput<typeof CreateAcceleratorResponseSchema>

export const IdempotencyTokenSchema = v.pipe(v.string(), v.maxCodePoints(255))

export type IdempotencyToken = v.InferOutput<typeof IdempotencyTokenSchema>

export const TagKeySchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))

export type TagKey = v.InferOutput<typeof TagKeySchema>

export const TagValueSchema = v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(256))

export type TagValue = v.InferOutput<typeof TagValueSchema>

export const TagSchema = v.pipe(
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
  v.description('A complex type that contains a <code>Tag</code> key and <code>Tag</code> value.'),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TagsSchema = v.array(TagSchema)

export type Tags = v.InferOutput<typeof TagsSchema>

export const CreateAcceleratorRequestSchema = v.object({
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
})

export type CreateAcceleratorRequest = v.InferOutput<typeof CreateAcceleratorRequestSchema>

export const CustomRoutingAcceleratorStatusSchema = v.picklist(['DEPLOYED', 'IN_PROGRESS'])

export type CustomRoutingAcceleratorStatus = v.InferOutput<
  typeof CustomRoutingAcceleratorStatusSchema
>

export const CustomRoutingAcceleratorSchema = v.pipe(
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
        v.pipe(v.any(), v.description('The date and time that the accelerator was last modified.')),
      ]),
    }),
  ),
  v.description('Attributes of a custom routing accelerator.'),
)

export type CustomRoutingAccelerator = v.InferOutput<typeof CustomRoutingAcceleratorSchema>

export const CreateCustomRoutingAcceleratorResponseSchema = v.partial(
  v.object({
    Accelerator: v.intersect([
      CustomRoutingAcceleratorSchema,
      v.pipe(v.any(), v.description('The accelerator that is created.')),
    ]),
  }),
)

export type CreateCustomRoutingAcceleratorResponse = v.InferOutput<
  typeof CreateCustomRoutingAcceleratorResponseSchema
>

export const CreateCustomRoutingAcceleratorRequestSchema = v.object({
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
})

export type CreateCustomRoutingAcceleratorRequest = v.InferOutput<
  typeof CreateCustomRoutingAcceleratorRequestSchema
>

export const ProtocolSchema = v.picklist(['TCP', 'UDP'])

export type Protocol = v.InferOutput<typeof ProtocolSchema>

export const ProtocolsSchema = v.array(ProtocolSchema)

export type Protocols = v.InferOutput<typeof ProtocolsSchema>

export const CustomRoutingDestinationDescriptionSchema = v.pipe(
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
)

export type CustomRoutingDestinationDescription = v.InferOutput<
  typeof CustomRoutingDestinationDescriptionSchema
>

export const CustomRoutingDestinationDescriptionsSchema = v.array(
  CustomRoutingDestinationDescriptionSchema,
)

export type CustomRoutingDestinationDescriptions = v.InferOutput<
  typeof CustomRoutingDestinationDescriptionsSchema
>

export const CustomRoutingEndpointGroupSchema = v.pipe(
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
)

export type CustomRoutingEndpointGroup = v.InferOutput<typeof CustomRoutingEndpointGroupSchema>

export const CreateCustomRoutingEndpointGroupResponseSchema = v.partial(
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
)

export type CreateCustomRoutingEndpointGroupResponse = v.InferOutput<
  typeof CreateCustomRoutingEndpointGroupResponseSchema
>

export const CustomRoutingProtocolSchema = v.picklist(['TCP', 'UDP'])

export type CustomRoutingProtocol = v.InferOutput<typeof CustomRoutingProtocolSchema>

export const CustomRoutingProtocolsSchema = v.pipe(
  v.array(CustomRoutingProtocolSchema),
  v.minLength(1),
  v.maxLength(2),
)

export type CustomRoutingProtocols = v.InferOutput<typeof CustomRoutingProtocolsSchema>

export const CustomRoutingDestinationConfigurationSchema = v.pipe(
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
)

export type CustomRoutingDestinationConfiguration = v.InferOutput<
  typeof CustomRoutingDestinationConfigurationSchema
>

export const CustomRoutingDestinationConfigurationsSchema = v.pipe(
  v.array(CustomRoutingDestinationConfigurationSchema),
  v.minLength(1),
  v.maxLength(100),
)

export type CustomRoutingDestinationConfigurations = v.InferOutput<
  typeof CustomRoutingDestinationConfigurationsSchema
>

export const CreateCustomRoutingEndpointGroupRequestSchema = v.object({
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
})

export type CreateCustomRoutingEndpointGroupRequest = v.InferOutput<
  typeof CreateCustomRoutingEndpointGroupRequestSchema
>

export const AcceleratorNotFoundExceptionSchema = v.any()

export type AcceleratorNotFoundException = v.InferOutput<typeof AcceleratorNotFoundExceptionSchema>

export const EndpointGroupAlreadyExistsExceptionSchema = v.any()

export type EndpointGroupAlreadyExistsException = v.InferOutput<
  typeof EndpointGroupAlreadyExistsExceptionSchema
>

export const ListenerNotFoundExceptionSchema = v.any()

export type ListenerNotFoundException = v.InferOutput<typeof ListenerNotFoundExceptionSchema>

export const InvalidPortRangeExceptionSchema = v.any()

export type InvalidPortRangeException = v.InferOutput<typeof InvalidPortRangeExceptionSchema>

export const PortRangeSchema = v.pipe(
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
)

export type PortRange = v.InferOutput<typeof PortRangeSchema>

export const PortRangesSchema = v.pipe(v.array(PortRangeSchema), v.minLength(1), v.maxLength(10))

export type PortRanges = v.InferOutput<typeof PortRangesSchema>

export const CustomRoutingListenerSchema = v.pipe(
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
)

export type CustomRoutingListener = v.InferOutput<typeof CustomRoutingListenerSchema>

export const CreateCustomRoutingListenerResponseSchema = v.partial(
  v.object({
    Listener: v.intersect([
      CustomRoutingListenerSchema,
      v.pipe(
        v.any(),
        v.description("The listener that you've created for a custom routing accelerator."),
      ),
    ]),
  }),
)

export type CreateCustomRoutingListenerResponse = v.InferOutput<
  typeof CreateCustomRoutingListenerResponseSchema
>

export const CreateCustomRoutingListenerRequestSchema = v.object({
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
})

export type CreateCustomRoutingListenerRequest = v.InferOutput<
  typeof CreateCustomRoutingListenerRequestSchema
>

export const TrafficDialPercentageSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
  v.minValue(0),
  v.maxValue(100),
)

export type TrafficDialPercentage = v.InferOutput<typeof TrafficDialPercentageSchema>

export const HealthCheckPortSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(65535),
)

export type HealthCheckPort = v.InferOutput<typeof HealthCheckPortSchema>

export const HealthCheckProtocolSchema = v.picklist(['TCP', 'HTTP', 'HTTPS'])

export type HealthCheckProtocol = v.InferOutput<typeof HealthCheckProtocolSchema>

export const HealthCheckPathSchema = v.pipe(
  v.string(),
  v.regex(/^\/[-a-zA-Z0-9@:%_\\+.~#?&\/=]*$/),
  v.maxCodePoints(255),
)

export type HealthCheckPath = v.InferOutput<typeof HealthCheckPathSchema>

export const HealthCheckIntervalSecondsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(10),
  v.maxValue(30),
)

export type HealthCheckIntervalSeconds = v.InferOutput<typeof HealthCheckIntervalSecondsSchema>

export const ThresholdCountSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10))

export type ThresholdCount = v.InferOutput<typeof ThresholdCountSchema>

export const PortOverrideSchema = v.pipe(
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
)

export type PortOverride = v.InferOutput<typeof PortOverrideSchema>

export const PortOverridesSchema = v.pipe(
  v.array(PortOverrideSchema),
  v.minLength(0),
  v.maxLength(10),
)

export type PortOverrides = v.InferOutput<typeof PortOverridesSchema>

export const EndpointGroupSchema = v.pipe(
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
)

export type EndpointGroup = v.InferOutput<typeof EndpointGroupSchema>

export const CreateEndpointGroupResponseSchema = v.partial(
  v.object({
    EndpointGroup: v.intersect([
      EndpointGroupSchema,
      v.pipe(v.any(), v.description('The information about the endpoint group that was created.')),
    ]),
  }),
)

export type CreateEndpointGroupResponse = v.InferOutput<typeof CreateEndpointGroupResponseSchema>

export const CreateEndpointGroupRequestSchema = v.object({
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
})

export type CreateEndpointGroupRequest = v.InferOutput<typeof CreateEndpointGroupRequestSchema>

export const ClientAffinitySchema = v.picklist(['NONE', 'SOURCE_IP'])

export type ClientAffinity = v.InferOutput<typeof ClientAffinitySchema>

export const ListenerSchema = v.pipe(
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
)

export type Listener = v.InferOutput<typeof ListenerSchema>

export const CreateListenerResponseSchema = v.partial(
  v.object({
    Listener: v.intersect([
      ListenerSchema,
      v.pipe(v.any(), v.description("The listener that you've created.")),
    ]),
  }),
)

export type CreateListenerResponse = v.InferOutput<typeof CreateListenerResponseSchema>

export const CreateListenerRequestSchema = v.object({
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
})

export type CreateListenerRequest = v.InferOutput<typeof CreateListenerRequestSchema>

export const DeleteAcceleratorRequestSchema = v.object({
  AcceleratorArn: v.intersect([
    GenericStringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of an accelerator.')),
  ]),
})

export type DeleteAcceleratorRequest = v.InferOutput<typeof DeleteAcceleratorRequestSchema>

export const AcceleratorNotDisabledExceptionSchema = v.any()

export type AcceleratorNotDisabledException = v.InferOutput<
  typeof AcceleratorNotDisabledExceptionSchema
>

export const AssociatedListenerFoundExceptionSchema = v.any()

export type AssociatedListenerFoundException = v.InferOutput<
  typeof AssociatedListenerFoundExceptionSchema
>

export const DeleteCustomRoutingAcceleratorRequestSchema = v.object({
  AcceleratorArn: v.intersect([
    GenericStringSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the custom routing accelerator to delete.'),
    ),
  ]),
})

export type DeleteCustomRoutingAcceleratorRequest = v.InferOutput<
  typeof DeleteCustomRoutingAcceleratorRequestSchema
>

export const DeleteCustomRoutingEndpointGroupRequestSchema = v.object({
  EndpointGroupArn: v.intersect([
    GenericStringSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the endpoint group to delete.'),
    ),
  ]),
})

export type DeleteCustomRoutingEndpointGroupRequest = v.InferOutput<
  typeof DeleteCustomRoutingEndpointGroupRequestSchema
>

export const DeleteCustomRoutingListenerRequestSchema = v.object({
  ListenerArn: v.intersect([
    GenericStringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener to delete.')),
  ]),
})

export type DeleteCustomRoutingListenerRequest = v.InferOutput<
  typeof DeleteCustomRoutingListenerRequestSchema
>

export const AssociatedEndpointGroupFoundExceptionSchema = v.any()

export type AssociatedEndpointGroupFoundException = v.InferOutput<
  typeof AssociatedEndpointGroupFoundExceptionSchema
>

export const DeleteEndpointGroupRequestSchema = v.object({
  EndpointGroupArn: v.intersect([
    GenericStringSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the endpoint group to delete.'),
    ),
  ]),
})

export type DeleteEndpointGroupRequest = v.InferOutput<typeof DeleteEndpointGroupRequestSchema>

export const DeleteListenerRequestSchema = v.object({
  ListenerArn: v.intersect([
    GenericStringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener.')),
  ]),
})

export type DeleteListenerRequest = v.InferOutput<typeof DeleteListenerRequestSchema>

export const DenyCustomRoutingTrafficRequestSchema = v.object({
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
})

export type DenyCustomRoutingTrafficRequest = v.InferOutput<
  typeof DenyCustomRoutingTrafficRequestSchema
>

export const DeprovisionByoipCidrResponseSchema = v.partial(
  v.object({
    ByoipCidr: v.intersect([
      ByoipCidrSchema,
      v.pipe(v.any(), v.description('Information about the address range.')),
    ]),
  }),
)

export type DeprovisionByoipCidrResponse = v.InferOutput<typeof DeprovisionByoipCidrResponseSchema>

export const DeprovisionByoipCidrRequestSchema = v.object({
  Cidr: v.intersect([
    GenericStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The address range, in CIDR notation. The prefix must be the same prefix that you specified when you provisioned the address range.',
      ),
    ),
  ]),
})

export type DeprovisionByoipCidrRequest = v.InferOutput<typeof DeprovisionByoipCidrRequestSchema>

export const DescribeAcceleratorResponseSchema = v.partial(
  v.object({
    Accelerator: v.intersect([
      AcceleratorSchema,
      v.pipe(v.any(), v.description('The description of the accelerator.')),
    ]),
  }),
)

export type DescribeAcceleratorResponse = v.InferOutput<typeof DescribeAcceleratorResponseSchema>

export const DescribeAcceleratorRequestSchema = v.object({
  AcceleratorArn: v.intersect([
    GenericStringSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the accelerator to describe.'),
    ),
  ]),
})

export type DescribeAcceleratorRequest = v.InferOutput<typeof DescribeAcceleratorRequestSchema>

export const AcceleratorAttributesSchema = v.pipe(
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
)

export type AcceleratorAttributes = v.InferOutput<typeof AcceleratorAttributesSchema>

export const DescribeAcceleratorAttributesResponseSchema = v.partial(
  v.object({
    AcceleratorAttributes: v.intersect([
      AcceleratorAttributesSchema,
      v.pipe(v.any(), v.description('The attributes of the accelerator.')),
    ]),
  }),
)

export type DescribeAcceleratorAttributesResponse = v.InferOutput<
  typeof DescribeAcceleratorAttributesResponseSchema
>

export const DescribeAcceleratorAttributesRequestSchema = v.object({
  AcceleratorArn: v.intersect([
    GenericStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the accelerator with the attributes that you want to describe.',
      ),
    ),
  ]),
})

export type DescribeAcceleratorAttributesRequest = v.InferOutput<
  typeof DescribeAcceleratorAttributesRequestSchema
>

export const DescribeCustomRoutingAcceleratorResponseSchema = v.partial(
  v.object({
    Accelerator: v.intersect([
      CustomRoutingAcceleratorSchema,
      v.pipe(v.any(), v.description('The description of the custom routing accelerator.')),
    ]),
  }),
)

export type DescribeCustomRoutingAcceleratorResponse = v.InferOutput<
  typeof DescribeCustomRoutingAcceleratorResponseSchema
>

export const DescribeCustomRoutingAcceleratorRequestSchema = v.object({
  AcceleratorArn: v.intersect([
    GenericStringSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the accelerator to describe.'),
    ),
  ]),
})

export type DescribeCustomRoutingAcceleratorRequest = v.InferOutput<
  typeof DescribeCustomRoutingAcceleratorRequestSchema
>

export const CustomRoutingAcceleratorAttributesSchema = v.pipe(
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
)

export type CustomRoutingAcceleratorAttributes = v.InferOutput<
  typeof CustomRoutingAcceleratorAttributesSchema
>

export const DescribeCustomRoutingAcceleratorAttributesResponseSchema = v.partial(
  v.object({
    AcceleratorAttributes: v.intersect([
      CustomRoutingAcceleratorAttributesSchema,
      v.pipe(v.any(), v.description('The attributes of the custom routing accelerator.')),
    ]),
  }),
)

export type DescribeCustomRoutingAcceleratorAttributesResponse = v.InferOutput<
  typeof DescribeCustomRoutingAcceleratorAttributesResponseSchema
>

export const DescribeCustomRoutingAcceleratorAttributesRequestSchema = v.object({
  AcceleratorArn: v.intersect([
    GenericStringSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the custom routing accelerator to describe the attributes for.',
      ),
    ),
  ]),
})

export type DescribeCustomRoutingAcceleratorAttributesRequest = v.InferOutput<
  typeof DescribeCustomRoutingAcceleratorAttributesRequestSchema
>

export const DescribeCustomRoutingEndpointGroupResponseSchema = v.partial(
  v.object({
    EndpointGroup: v.intersect([
      CustomRoutingEndpointGroupSchema,
      v.pipe(
        v.any(),
        v.description('The description of an endpoint group for a custom routing accelerator.'),
      ),
    ]),
  }),
)

export type DescribeCustomRoutingEndpointGroupResponse = v.InferOutput<
  typeof DescribeCustomRoutingEndpointGroupResponseSchema
>

export const DescribeCustomRoutingEndpointGroupRequestSchema = v.object({
  EndpointGroupArn: v.intersect([
    GenericStringSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the endpoint group to describe.'),
    ),
  ]),
})

export type DescribeCustomRoutingEndpointGroupRequest = v.InferOutput<
  typeof DescribeCustomRoutingEndpointGroupRequestSchema
>

export const DescribeCustomRoutingListenerResponseSchema = v.partial(
  v.object({
    Listener: v.intersect([
      CustomRoutingListenerSchema,
      v.pipe(
        v.any(),
        v.description('The description of a listener for a custom routing accelerator.'),
      ),
    ]),
  }),
)

export type DescribeCustomRoutingListenerResponse = v.InferOutput<
  typeof DescribeCustomRoutingListenerResponseSchema
>

export const DescribeCustomRoutingListenerRequestSchema = v.object({
  ListenerArn: v.intersect([
    GenericStringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener to describe.')),
  ]),
})

export type DescribeCustomRoutingListenerRequest = v.InferOutput<
  typeof DescribeCustomRoutingListenerRequestSchema
>

export const DescribeEndpointGroupResponseSchema = v.partial(
  v.object({
    EndpointGroup: v.intersect([
      EndpointGroupSchema,
      v.pipe(v.any(), v.description('The description of an endpoint group.')),
    ]),
  }),
)

export type DescribeEndpointGroupResponse = v.InferOutput<
  typeof DescribeEndpointGroupResponseSchema
>

export const DescribeEndpointGroupRequestSchema = v.object({
  EndpointGroupArn: v.intersect([
    GenericStringSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the endpoint group to describe.'),
    ),
  ]),
})

export type DescribeEndpointGroupRequest = v.InferOutput<typeof DescribeEndpointGroupRequestSchema>

export const DescribeListenerResponseSchema = v.partial(
  v.object({
    Listener: v.intersect([
      ListenerSchema,
      v.pipe(v.any(), v.description('The description of a listener.')),
    ]),
  }),
)

export type DescribeListenerResponse = v.InferOutput<typeof DescribeListenerResponseSchema>

export const DescribeListenerRequestSchema = v.object({
  ListenerArn: v.intersect([
    GenericStringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the listener to describe.')),
  ]),
})

export type DescribeListenerRequest = v.InferOutput<typeof DescribeListenerRequestSchema>

export const AcceleratorsSchema = v.array(AcceleratorSchema)

export type Accelerators = v.InferOutput<typeof AcceleratorsSchema>

export const ListAcceleratorsResponseSchema = v.partial(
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
)

export type ListAcceleratorsResponse = v.InferOutput<typeof ListAcceleratorsResponseSchema>

export const MaxResultsSchema = v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))

export type MaxResults = v.InferOutput<typeof MaxResultsSchema>

export const ListAcceleratorsRequestSchema = v.partial(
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
)

export type ListAcceleratorsRequest = v.InferOutput<typeof ListAcceleratorsRequestSchema>

export const InvalidNextTokenExceptionSchema = v.any()

export type InvalidNextTokenException = v.InferOutput<typeof InvalidNextTokenExceptionSchema>

export const ByoipCidrsSchema = v.array(ByoipCidrSchema)

export type ByoipCidrs = v.InferOutput<typeof ByoipCidrsSchema>

export const ListByoipCidrsResponseSchema = v.partial(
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
)

export type ListByoipCidrsResponse = v.InferOutput<typeof ListByoipCidrsResponseSchema>

export const ListByoipCidrsRequestSchema = v.partial(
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
)

export type ListByoipCidrsRequest = v.InferOutput<typeof ListByoipCidrsRequestSchema>

export const CustomRoutingAcceleratorsSchema = v.array(CustomRoutingAcceleratorSchema)

export type CustomRoutingAccelerators = v.InferOutput<typeof CustomRoutingAcceleratorsSchema>

export const ListCustomRoutingAcceleratorsResponseSchema = v.partial(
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
)

export type ListCustomRoutingAcceleratorsResponse = v.InferOutput<
  typeof ListCustomRoutingAcceleratorsResponseSchema
>

export const ListCustomRoutingAcceleratorsRequestSchema = v.partial(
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
)

export type ListCustomRoutingAcceleratorsRequest = v.InferOutput<
  typeof ListCustomRoutingAcceleratorsRequestSchema
>

export const CustomRoutingEndpointGroupsSchema = v.array(CustomRoutingEndpointGroupSchema)

export type CustomRoutingEndpointGroups = v.InferOutput<typeof CustomRoutingEndpointGroupsSchema>

export const ListCustomRoutingEndpointGroupsResponseSchema = v.partial(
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
)

export type ListCustomRoutingEndpointGroupsResponse = v.InferOutput<
  typeof ListCustomRoutingEndpointGroupsResponseSchema
>

export const ListCustomRoutingEndpointGroupsRequestSchema = v.object({
  ListenerArn: v.intersect([
    GenericStringSchema,
    v.pipe(
      v.any(),
      v.description('The Amazon Resource Name (ARN) of the listener to list endpoint groups for.'),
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
})

export type ListCustomRoutingEndpointGroupsRequest = v.InferOutput<
  typeof ListCustomRoutingEndpointGroupsRequestSchema
>

export const CustomRoutingListenersSchema = v.array(CustomRoutingListenerSchema)

export type CustomRoutingListeners = v.InferOutput<typeof CustomRoutingListenersSchema>

export const ListCustomRoutingListenersResponseSchema = v.partial(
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
)

export type ListCustomRoutingListenersResponse = v.InferOutput<
  typeof ListCustomRoutingListenersResponseSchema
>

export const ListCustomRoutingListenersRequestSchema = v.object({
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
})

export type ListCustomRoutingListenersRequest = v.InferOutput<
  typeof ListCustomRoutingListenersRequestSchema
>

export const SocketAddressSchema = v.pipe(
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
)

export type SocketAddress = v.InferOutput<typeof SocketAddressSchema>

export const CustomRoutingDestinationTrafficStateSchema = v.picklist(['ALLOW', 'DENY'])

export type CustomRoutingDestinationTrafficState = v.InferOutput<
  typeof CustomRoutingDestinationTrafficStateSchema
>

export const PortMappingSchema = v.pipe(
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
)

export type PortMapping = v.InferOutput<typeof PortMappingSchema>

export const PortMappingsSchema = v.array(PortMappingSchema)

export type PortMappings = v.InferOutput<typeof PortMappingsSchema>

export const ListCustomRoutingPortMappingsResponseSchema = v.partial(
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
)

export type ListCustomRoutingPortMappingsResponse = v.InferOutput<
  typeof ListCustomRoutingPortMappingsResponseSchema
>

export const PortMappingsMaxResultsSchema = v.pipe(
  v.number(),
  v.integer(),
  v.minValue(1),
  v.maxValue(20000),
)

export type PortMappingsMaxResults = v.InferOutput<typeof PortMappingsMaxResultsSchema>

export const ListCustomRoutingPortMappingsRequestSchema = v.object({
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
})

export type ListCustomRoutingPortMappingsRequest = v.InferOutput<
  typeof ListCustomRoutingPortMappingsRequestSchema
>

export const SocketAddressesSchema = v.array(SocketAddressSchema)

export type SocketAddresses = v.InferOutput<typeof SocketAddressesSchema>

export const DestinationPortMappingSchema = v.pipe(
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
)

export type DestinationPortMapping = v.InferOutput<typeof DestinationPortMappingSchema>

export const DestinationPortMappingsSchema = v.array(DestinationPortMappingSchema)

export type DestinationPortMappings = v.InferOutput<typeof DestinationPortMappingsSchema>

export const ListCustomRoutingPortMappingsByDestinationResponseSchema = v.partial(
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
)

export type ListCustomRoutingPortMappingsByDestinationResponse = v.InferOutput<
  typeof ListCustomRoutingPortMappingsByDestinationResponseSchema
>

export const ListCustomRoutingPortMappingsByDestinationRequestSchema = v.object({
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
})

export type ListCustomRoutingPortMappingsByDestinationRequest = v.InferOutput<
  typeof ListCustomRoutingPortMappingsByDestinationRequestSchema
>

export const EndpointNotFoundExceptionSchema = v.any()

export type EndpointNotFoundException = v.InferOutput<typeof EndpointNotFoundExceptionSchema>

export const EndpointGroupsSchema = v.array(EndpointGroupSchema)

export type EndpointGroups = v.InferOutput<typeof EndpointGroupsSchema>

export const ListEndpointGroupsResponseSchema = v.partial(
  v.object({
    EndpointGroups: v.intersect([
      EndpointGroupsSchema,
      v.pipe(v.any(), v.description('The list of the endpoint groups associated with a listener.')),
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
)

export type ListEndpointGroupsResponse = v.InferOutput<typeof ListEndpointGroupsResponseSchema>

export const ListEndpointGroupsRequestSchema = v.object({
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
})

export type ListEndpointGroupsRequest = v.InferOutput<typeof ListEndpointGroupsRequestSchema>

export const ListenersSchema = v.array(ListenerSchema)

export type Listeners = v.InferOutput<typeof ListenersSchema>

export const ListListenersResponseSchema = v.partial(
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
)

export type ListListenersResponse = v.InferOutput<typeof ListListenersResponseSchema>

export const ListListenersRequestSchema = v.object({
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
})

export type ListListenersRequest = v.InferOutput<typeof ListListenersRequestSchema>

export const ListTagsForResourceResponseSchema = v.partial(
  v.object({
    Tags: v.intersect([
      TagsSchema,
      v.pipe(v.any(), v.description('Root level tag for the Tags parameters.')),
    ]),
  }),
)

export type ListTagsForResourceResponse = v.InferOutput<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(1011))

export type ResourceArn = v.InferOutput<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = v.object({
  ResourceArn: v.intersect([
    ResourceArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the accelerator to list tags for. An ARN uniquely identifies an accelerator.',
      ),
    ),
  ]),
})

export type ListTagsForResourceRequest = v.InferOutput<typeof ListTagsForResourceRequestSchema>

export const ProvisionByoipCidrResponseSchema = v.partial(
  v.object({
    ByoipCidr: v.intersect([
      ByoipCidrSchema,
      v.pipe(v.any(), v.description('Information about the address range.')),
    ]),
  }),
)

export type ProvisionByoipCidrResponse = v.InferOutput<typeof ProvisionByoipCidrResponseSchema>

export const CidrAuthorizationContextSchema = v.pipe(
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
)

export type CidrAuthorizationContext = v.InferOutput<typeof CidrAuthorizationContextSchema>

export const ProvisionByoipCidrRequestSchema = v.object({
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
})

export type ProvisionByoipCidrRequest = v.InferOutput<typeof ProvisionByoipCidrRequestSchema>

export const EndpointIdsSchema = v.array(GenericStringSchema)

export type EndpointIds = v.InferOutput<typeof EndpointIdsSchema>

export const RemoveCustomRoutingEndpointsRequestSchema = v.object({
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
})

export type RemoveCustomRoutingEndpointsRequest = v.InferOutput<
  typeof RemoveCustomRoutingEndpointsRequestSchema
>

export const EndpointIdentifierSchema = v.pipe(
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
)

export type EndpointIdentifier = v.InferOutput<typeof EndpointIdentifierSchema>

export const EndpointIdentifiersSchema = v.pipe(
  v.array(EndpointIdentifierSchema),
  v.minLength(1),
  v.maxLength(10),
)

export type EndpointIdentifiers = v.InferOutput<typeof EndpointIdentifiersSchema>

export const RemoveEndpointsRequestSchema = v.object({
  EndpointIdentifiers: v.intersect([
    EndpointIdentifiersSchema,
    v.pipe(v.any(), v.description('The identifiers of the endpoints that you want to remove.')),
  ]),
  EndpointGroupArn: v.intersect([
    GenericStringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the endpoint group.')),
  ]),
})

export type RemoveEndpointsRequest = v.InferOutput<typeof RemoveEndpointsRequestSchema>

export const TagResourceResponseSchema = v.partial(v.object({}))

export type TagResourceResponse = v.InferOutput<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = v.object({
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
})

export type TagResourceRequest = v.InferOutput<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = v.partial(v.object({}))

export type UntagResourceResponse = v.InferOutput<typeof UntagResourceResponseSchema>

export const TagKeysSchema = v.pipe(v.array(TagKeySchema), v.minLength(0), v.maxLength(200))

export type TagKeys = v.InferOutput<typeof TagKeysSchema>

export const UntagResourceRequestSchema = v.object({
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
})

export type UntagResourceRequest = v.InferOutput<typeof UntagResourceRequestSchema>

export const UpdateAcceleratorResponseSchema = v.partial(
  v.object({
    Accelerator: v.intersect([
      AcceleratorSchema,
      v.pipe(v.any(), v.description('Information about the updated accelerator.')),
    ]),
  }),
)

export type UpdateAcceleratorResponse = v.InferOutput<typeof UpdateAcceleratorResponseSchema>

export const UpdateAcceleratorRequestSchema = v.object({
  AcceleratorArn: v.intersect([
    GenericStringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the accelerator to update.')),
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
})

export type UpdateAcceleratorRequest = v.InferOutput<typeof UpdateAcceleratorRequestSchema>

export const UpdateAcceleratorAttributesResponseSchema = v.partial(
  v.object({
    AcceleratorAttributes: v.intersect([
      AcceleratorAttributesSchema,
      v.pipe(v.any(), v.description('Updated attributes for the accelerator.')),
    ]),
  }),
)

export type UpdateAcceleratorAttributesResponse = v.InferOutput<
  typeof UpdateAcceleratorAttributesResponseSchema
>

export const UpdateAcceleratorAttributesRequestSchema = v.object({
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
})

export type UpdateAcceleratorAttributesRequest = v.InferOutput<
  typeof UpdateAcceleratorAttributesRequestSchema
>

export const UpdateCustomRoutingAcceleratorResponseSchema = v.partial(
  v.object({
    Accelerator: v.intersect([
      CustomRoutingAcceleratorSchema,
      v.pipe(v.any(), v.description('Information about the updated custom routing accelerator.')),
    ]),
  }),
)

export type UpdateCustomRoutingAcceleratorResponse = v.InferOutput<
  typeof UpdateCustomRoutingAcceleratorResponseSchema
>

export const UpdateCustomRoutingAcceleratorRequestSchema = v.object({
  AcceleratorArn: v.intersect([
    GenericStringSchema,
    v.pipe(v.any(), v.description('The Amazon Resource Name (ARN) of the accelerator to update.')),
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
})

export type UpdateCustomRoutingAcceleratorRequest = v.InferOutput<
  typeof UpdateCustomRoutingAcceleratorRequestSchema
>

export const UpdateCustomRoutingAcceleratorAttributesResponseSchema = v.partial(
  v.object({
    AcceleratorAttributes: v.intersect([
      CustomRoutingAcceleratorAttributesSchema,
      v.pipe(v.any(), v.description('Updated custom routing accelerator.')),
    ]),
  }),
)

export type UpdateCustomRoutingAcceleratorAttributesResponse = v.InferOutput<
  typeof UpdateCustomRoutingAcceleratorAttributesResponseSchema
>

export const UpdateCustomRoutingAcceleratorAttributesRequestSchema = v.object({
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
})

export type UpdateCustomRoutingAcceleratorAttributesRequest = v.InferOutput<
  typeof UpdateCustomRoutingAcceleratorAttributesRequestSchema
>

export const UpdateCustomRoutingListenerResponseSchema = v.partial(
  v.object({
    Listener: v.intersect([
      CustomRoutingListenerSchema,
      v.pipe(
        v.any(),
        v.description('Information for the updated listener for a custom routing accelerator.'),
      ),
    ]),
  }),
)

export type UpdateCustomRoutingListenerResponse = v.InferOutput<
  typeof UpdateCustomRoutingListenerResponseSchema
>

export const UpdateCustomRoutingListenerRequestSchema = v.object({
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
})

export type UpdateCustomRoutingListenerRequest = v.InferOutput<
  typeof UpdateCustomRoutingListenerRequestSchema
>

export const UpdateEndpointGroupResponseSchema = v.partial(
  v.object({
    EndpointGroup: v.intersect([
      EndpointGroupSchema,
      v.pipe(v.any(), v.description('The information about the endpoint group that was updated.')),
    ]),
  }),
)

export type UpdateEndpointGroupResponse = v.InferOutput<typeof UpdateEndpointGroupResponseSchema>

export const UpdateEndpointGroupRequestSchema = v.object({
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
})

export type UpdateEndpointGroupRequest = v.InferOutput<typeof UpdateEndpointGroupRequestSchema>

export const UpdateListenerResponseSchema = v.partial(
  v.object({
    Listener: v.intersect([
      ListenerSchema,
      v.pipe(v.any(), v.description('Information for the updated listener.')),
    ]),
  }),
)

export type UpdateListenerResponse = v.InferOutput<typeof UpdateListenerResponseSchema>

export const UpdateListenerRequestSchema = v.object({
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
        v.description('The updated protocol for the connections from clients to the accelerator.'),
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
})

export type UpdateListenerRequest = v.InferOutput<typeof UpdateListenerRequestSchema>

export const WithdrawByoipCidrResponseSchema = v.partial(
  v.object({
    ByoipCidr: v.intersect([
      ByoipCidrSchema,
      v.pipe(v.any(), v.description('Information about the address pool.')),
    ]),
  }),
)

export type WithdrawByoipCidrResponse = v.InferOutput<typeof WithdrawByoipCidrResponseSchema>

export const WithdrawByoipCidrRequestSchema = v.object({
  Cidr: v.intersect([
    GenericStringSchema,
    v.pipe(v.any(), v.description('The address range, in CIDR notation.')),
  ]),
})

export type WithdrawByoipCidrRequest = v.InferOutput<typeof WithdrawByoipCidrRequestSchema>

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

export const postXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.AddCustomRoutingEndpoints'),
    }),
    json: AddCustomRoutingEndpointsRequestSchema,
    response: AddCustomRoutingEndpointsResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706AddEndpointsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.AddEndpoints'),
  }),
  json: AddEndpointsRequestSchema,
  response: AddEndpointsResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.AdvertiseByoipCidr'),
  }),
  json: AdvertiseByoipCidrRequestSchema,
  response: AdvertiseByoipCidrResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.AllowCustomRoutingTraffic'),
    }),
    json: AllowCustomRoutingTrafficRequestSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706CreateAcceleratorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.CreateAccelerator'),
  }),
  json: CreateAcceleratorRequestSchema,
  response: CreateAcceleratorResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator'),
    }),
    json: CreateCustomRoutingAcceleratorRequestSchema,
    response: CreateCustomRoutingAcceleratorResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup'),
    }),
    json: CreateCustomRoutingEndpointGroupRequestSchema,
    response: CreateCustomRoutingEndpointGroupResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.CreateCustomRoutingListener'),
    }),
    json: CreateCustomRoutingListenerRequestSchema,
    response: CreateCustomRoutingListenerResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.CreateEndpointGroup'),
  }),
  json: CreateEndpointGroupRequestSchema,
  response: CreateEndpointGroupResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706CreateListenerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.CreateListener'),
  }),
  json: CreateListenerRequestSchema,
  response: CreateListenerResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.DeleteAccelerator'),
  }),
  json: DeleteAcceleratorRequestSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator'),
    }),
    json: DeleteCustomRoutingAcceleratorRequestSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup'),
    }),
    json: DeleteCustomRoutingEndpointGroupRequestSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.DeleteCustomRoutingListener'),
    }),
    json: DeleteCustomRoutingListenerRequestSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.DeleteEndpointGroup'),
  }),
  json: DeleteEndpointGroupRequestSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DeleteListenerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.DeleteListener'),
  }),
  json: DeleteListenerRequestSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.DenyCustomRoutingTraffic'),
    }),
    json: DenyCustomRoutingTrafficRequestSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.DeprovisionByoipCidr'),
  }),
  json: DeprovisionByoipCidrRequestSchema,
  response: DeprovisionByoipCidrResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.DescribeAccelerator'),
  }),
  json: DescribeAcceleratorRequestSchema,
  response: DescribeAcceleratorResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.DescribeAcceleratorAttributes'),
    }),
    json: DescribeAcceleratorAttributesRequestSchema,
    response: DescribeAcceleratorAttributesResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator'),
    }),
    json: DescribeCustomRoutingAcceleratorRequestSchema,
    response: DescribeCustomRoutingAcceleratorResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes',
      ),
    }),
    json: DescribeCustomRoutingAcceleratorAttributesRequestSchema,
    response: DescribeCustomRoutingAcceleratorAttributesResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup'),
    }),
    json: DescribeCustomRoutingEndpointGroupRequestSchema,
    response: DescribeCustomRoutingEndpointGroupResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.DescribeCustomRoutingListener'),
    }),
    json: DescribeCustomRoutingListenerRequestSchema,
    response: DescribeCustomRoutingListenerResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.DescribeEndpointGroup'),
  }),
  json: DescribeEndpointGroupRequestSchema,
  response: DescribeEndpointGroupResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DescribeListenerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.DescribeListener'),
  }),
  json: DescribeListenerRequestSchema,
  response: DescribeListenerResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706ListAcceleratorsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.ListAccelerators'),
  }),
  json: ListAcceleratorsRequestSchema,
  response: ListAcceleratorsResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706ListByoipCidrsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.ListByoipCidrs'),
  }),
  json: ListByoipCidrsRequestSchema,
  response: ListByoipCidrsResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.ListCustomRoutingAccelerators'),
    }),
    json: ListCustomRoutingAcceleratorsRequestSchema,
    response: ListCustomRoutingAcceleratorsResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups'),
    }),
    json: ListCustomRoutingEndpointGroupsRequestSchema,
    response: ListCustomRoutingEndpointGroupsResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.ListCustomRoutingListeners'),
    }),
    json: ListCustomRoutingListenersRequestSchema,
    response: ListCustomRoutingListenersResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.ListCustomRoutingPortMappings'),
    }),
    json: ListCustomRoutingPortMappingsRequestSchema,
    response: ListCustomRoutingPortMappingsResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationHandler =
  defineHandler({
    query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination',
      ),
    }),
    json: ListCustomRoutingPortMappingsByDestinationRequestSchema,
    response: ListCustomRoutingPortMappingsByDestinationResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.ListEndpointGroups'),
  }),
  json: ListEndpointGroupsRequestSchema,
  response: ListEndpointGroupsResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706ListListenersHandler = defineHandler({
  query: v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() })),
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.ListListeners'),
  }),
  json: ListListenersRequestSchema,
  response: ListListenersResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706ListTagsForResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.ProvisionByoipCidr'),
  }),
  json: ProvisionByoipCidrRequestSchema,
  response: ProvisionByoipCidrResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints'),
    }),
    json: RemoveCustomRoutingEndpointsRequestSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706RemoveEndpointsHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.RemoveEndpoints'),
  }),
  json: RemoveEndpointsRequestSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706TagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706UntagResourceHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.UpdateAccelerator'),
  }),
  json: UpdateAcceleratorRequestSchema,
  response: UpdateAcceleratorResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.UpdateAcceleratorAttributes'),
    }),
    json: UpdateAcceleratorAttributesRequestSchema,
    response: UpdateAcceleratorAttributesResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator'),
    }),
    json: UpdateCustomRoutingAcceleratorRequestSchema,
    response: UpdateCustomRoutingAcceleratorResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal(
        'GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes',
      ),
    }),
    json: UpdateCustomRoutingAcceleratorAttributesRequestSchema,
    response: UpdateCustomRoutingAcceleratorAttributesResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerHandler =
  defineHandler({
    header: v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('GlobalAccelerator_V20180706.UpdateCustomRoutingListener'),
    }),
    json: UpdateCustomRoutingListenerRequestSchema,
    response: UpdateCustomRoutingListenerResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.UpdateEndpointGroup'),
  }),
  json: UpdateEndpointGroupRequestSchema,
  response: UpdateEndpointGroupResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706UpdateListenerHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.UpdateListener'),
  }),
  json: UpdateListenerRequestSchema,
  response: UpdateListenerResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrHandler = defineHandler({
  header: v.object({
    'x-amz-content-sha256': v.optional(v.string()),
    'x-amz-date': v.optional(v.string()),
    'x-amz-algorithm': v.optional(v.string()),
    'x-amz-credential': v.optional(v.string()),
    'x-amz-security-token': v.optional(v.string()),
    'x-amz-signature': v.optional(v.string()),
    'x-amz-signedheaders': v.optional(v.string()),
    'x-amz-target': v.literal('GlobalAccelerator_V20180706.WithdrawByoipCidr'),
  }),
  json: WithdrawByoipCidrRequestSchema,
  response: WithdrawByoipCidrResponseSchema,
})
