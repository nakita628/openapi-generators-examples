import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const GenericStringSchema = z.string().max(255)

export type GenericString = z.infer<typeof GenericStringSchema>

export const CustomRoutingEndpointDescriptionSchema = z
  .object({
    EndpointId: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type for an endpoint for a custom routing accelerator. Each endpoint group can include one or more endpoints, which are virtual private cloud (VPC) subnets.',
  })

export type CustomRoutingEndpointDescription = z.infer<
  typeof CustomRoutingEndpointDescriptionSchema
>

export const CustomRoutingEndpointDescriptionsSchema = z.array(
  CustomRoutingEndpointDescriptionSchema,
)

export type CustomRoutingEndpointDescriptions = z.infer<
  typeof CustomRoutingEndpointDescriptionsSchema
>

export const AddCustomRoutingEndpointsResponseSchema = z.object({
  EndpointDescriptions: z
    .intersection(
      CustomRoutingEndpointDescriptionsSchema,
      z
        .any()
        .meta({ description: 'The endpoint objects added to the custom routing accelerator.' }),
    )
    .exactOptional(),
  EndpointGroupArn: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the endpoint group for the custom routing endpoint.',
        }),
    )
    .exactOptional(),
})

export type AddCustomRoutingEndpointsResponse = z.infer<
  typeof AddCustomRoutingEndpointsResponseSchema
>

export const CustomRoutingEndpointConfigurationSchema = z
  .object({
    EndpointId: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'The list of endpoint objects. For custom routing, this is a list of virtual private cloud (VPC) subnet IDs.',
  })

export type CustomRoutingEndpointConfiguration = z.infer<
  typeof CustomRoutingEndpointConfigurationSchema
>

export const CustomRoutingEndpointConfigurationsSchema = z
  .array(CustomRoutingEndpointConfigurationSchema)
  .min(1)
  .max(20)

export type CustomRoutingEndpointConfigurations = z.infer<
  typeof CustomRoutingEndpointConfigurationsSchema
>

export const AddCustomRoutingEndpointsRequestSchema = z.object({
  EndpointConfigurations: z.intersection(
    CustomRoutingEndpointConfigurationsSchema,
    z
      .any()
      .meta({
        description: 'The list of endpoint objects to add to a custom routing accelerator.',
      }),
  ),
  EndpointGroupArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the endpoint group for the custom routing endpoint.',
      }),
  ),
})

export type AddCustomRoutingEndpointsRequest = z.infer<
  typeof AddCustomRoutingEndpointsRequestSchema
>

export const EndpointAlreadyExistsExceptionSchema = z.any()

export type EndpointAlreadyExistsException = z.infer<typeof EndpointAlreadyExistsExceptionSchema>

export const EndpointGroupNotFoundExceptionSchema = z.any()

export type EndpointGroupNotFoundException = z.infer<typeof EndpointGroupNotFoundExceptionSchema>

export const InternalServiceErrorExceptionSchema = z.any()

export type InternalServiceErrorException = z.infer<typeof InternalServiceErrorExceptionSchema>

export const InvalidArgumentExceptionSchema = z.any()

export type InvalidArgumentException = z.infer<typeof InvalidArgumentExceptionSchema>

export const LimitExceededExceptionSchema = z.any()

export type LimitExceededException = z.infer<typeof LimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = z.any()

export type AccessDeniedException = z.infer<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = z.any()

export type ConflictException = z.infer<typeof ConflictExceptionSchema>

export const EndpointWeightSchema = z.int().min(0).max(255)

export type EndpointWeight = z.infer<typeof EndpointWeightSchema>

export const HealthStateSchema = z.enum(['INITIAL', 'HEALTHY', 'UNHEALTHY'])

export type HealthState = z.infer<typeof HealthStateSchema>

export const GenericBooleanSchema = z.boolean()

export type GenericBoolean = z.infer<typeof GenericBooleanSchema>

export const EndpointDescriptionSchema = z
  .object({
    EndpointId: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An ID for the endpoint. If the endpoint is a Network Load Balancer or Application Load Balancer, this is the Amazon Resource Name (ARN) of the resource. If the endpoint is an Elastic IP address, this is the Elastic IP address allocation ID. For Amazon EC2 instances, this is the EC2 instance ID. </p> <p>An Application Load Balancer can be either internal or internet-facing.</p>',
          }),
      )
      .exactOptional(),
    Weight: z
      .intersection(
        EndpointWeightSchema,
        z
          .any()
          .meta({
            description:
              'The weight associated with the endpoint. When you add weights to endpoints, you configure Global Accelerator to route traffic based on proportions that you specify. For example, you might specify endpoint weights of 4, 5, 5, and 6 (sum=20). The result is that 4/20 of your traffic, on average, is routed to the first endpoint, 5/20 is routed both to the second and third endpoints, and 6/20 is routed to the last endpoint. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoints-endpoint-weights.html">Endpoint weights</a> in the <i>Global Accelerator Developer Guide</i>. ',
          }),
      )
      .exactOptional(),
    HealthState: z
      .intersection(
        HealthStateSchema,
        z.any().meta({ description: 'The health status of the endpoint.' }),
      )
      .exactOptional(),
    HealthReason: z
      .intersection(GenericStringSchema, z.any().meta({ description: 'Returns a null result.' }))
      .exactOptional(),
    ClientIPPreservationEnabled: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether client IP address preservation is enabled for an endpoint. The value is true or false. The default value is true for new accelerators. </p> <p>If the value is set to true, the client\'s IP address is preserved in the <code>X-Forwarded-For</code> request header as traffic travels to applications on the endpoint fronted by the accelerator.</p> <p>Client IP address preservation is supported, in specific Amazon Web Services Regions, for endpoints that are Application Load Balancers and Amazon EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/preserve-client-ip-address.html"> Preserve client IP addresses in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type for an endpoint. Each endpoint group can include one or more endpoints, such as load balancers.',
  })

export type EndpointDescription = z.infer<typeof EndpointDescriptionSchema>

export const EndpointDescriptionsSchema = z.array(EndpointDescriptionSchema)

export type EndpointDescriptions = z.infer<typeof EndpointDescriptionsSchema>

export const AddEndpointsResponseSchema = z.object({
  EndpointDescriptions: z
    .intersection(
      EndpointDescriptionsSchema,
      z.any().meta({ description: 'The list of endpoint objects.' }),
    )
    .exactOptional(),
  EndpointGroupArn: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
    )
    .exactOptional(),
})

export type AddEndpointsResponse = z.infer<typeof AddEndpointsResponseSchema>

export const EndpointConfigurationSchema = z
  .object({
    EndpointId: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>An ID for the endpoint. If the endpoint is a Network Load Balancer or Application Load Balancer, this is the Amazon Resource Name (ARN) of the resource. If the endpoint is an Elastic IP address, this is the Elastic IP address allocation ID. For Amazon EC2 instances, this is the EC2 instance ID. A resource must be valid and active when you add it as an endpoint.</p> <p>An Application Load Balancer can be either internal or internet-facing.</p>',
          }),
      )
      .exactOptional(),
    Weight: z
      .intersection(
        EndpointWeightSchema,
        z
          .any()
          .meta({
            description:
              'The weight associated with the endpoint. When you add weights to endpoints, you configure Global Accelerator to route traffic based on proportions that you specify. For example, you might specify endpoint weights of 4, 5, 5, and 6 (sum=20). The result is that 4/20 of your traffic, on average, is routed to the first endpoint, 5/20 is routed both to the second and third endpoints, and 6/20 is routed to the last endpoint. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoints-endpoint-weights.html">Endpoint weights</a> in the <i>Global Accelerator Developer Guide</i>.',
          }),
      )
      .exactOptional(),
    ClientIPPreservationEnabled: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether client IP address preservation is enabled for an endpoint. The value is true or false. The default value is true for new accelerators. </p> <p>If the value is set to true, the client\'s IP address is preserved in the <code>X-Forwarded-For</code> request header as traffic travels to applications on the endpoint fronted by the accelerator.</p> <p>Client IP address preservation is supported, in specific Amazon Web Services Regions, for endpoints that are Application Load Balancers and Amazon EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/preserve-client-ip-address.html"> Preserve client IP addresses in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type for endpoints. A resource must be valid and active when you add it as an endpoint.',
  })

export type EndpointConfiguration = z.infer<typeof EndpointConfigurationSchema>

export const EndpointConfigurationsSchema = z.array(EndpointConfigurationSchema).min(0).max(10)

export type EndpointConfigurations = z.infer<typeof EndpointConfigurationsSchema>

export const AddEndpointsRequestSchema = z.object({
  EndpointConfigurations: z.intersection(
    EndpointConfigurationsSchema,
    z.any().meta({ description: 'The list of endpoint objects.' }),
  ),
  EndpointGroupArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
  ),
})

export type AddEndpointsRequest = z.infer<typeof AddEndpointsRequestSchema>

export const TransactionInProgressExceptionSchema = z.any()

export type TransactionInProgressException = z.infer<typeof TransactionInProgressExceptionSchema>

export const ByoipCidrStateSchema = z.enum([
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

export type ByoipCidrState = z.infer<typeof ByoipCidrStateSchema>

export const TimestampSchema = z.iso.datetime({ offset: true })

export type Timestamp = z.infer<typeof TimestampSchema>

export const ByoipCidrEventSchema = z
  .object({
    Message: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that contains an <code>Event</code> message describing changes that you make in the status of an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
          }),
      )
      .exactOptional(),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp for when you make a status change for an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains a <code>Message</code> and a <code>Timestamp</code> value for changes that you make in the status of an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
  })

export type ByoipCidrEvent = z.infer<typeof ByoipCidrEventSchema>

export const ByoipCidrEventsSchema = z.array(ByoipCidrEventSchema)

export type ByoipCidrEvents = z.infer<typeof ByoipCidrEventsSchema>

export const ByoipCidrSchema = z
  .object({
    Cidr: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The address range, in CIDR notation.' }),
      )
      .exactOptional(),
    State: z
      .intersection(
        ByoipCidrStateSchema,
        z.any().meta({ description: 'The state of the address pool.' }),
      )
      .exactOptional(),
    Events: z
      .intersection(
        ByoipCidrEventsSchema,
        z
          .any()
          .meta({
            description:
              'A history of status changes for an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Information about an IP address range that is provisioned for use with your Amazon Web Services resources through bring your own IP address (BYOIP).</p> <p>The following describes each BYOIP <code>State</code> that your IP address range can be in.</p> <ul> <li> <p> <b>PENDING_PROVISIONING</b> — You’ve submitted a request to provision an IP address range but it is not yet provisioned with Global Accelerator.</p> </li> <li> <p> <b>READY</b> — The address range is provisioned with Global Accelerator and can be advertised.</p> </li> <li> <p> <b>PENDING_ADVERTISING</b> — You’ve submitted a request for Global Accelerator to advertise an address range but it is not yet being advertised.</p> </li> <li> <p> <b>ADVERTISING</b> — The address range is being advertised by Global Accelerator.</p> </li> <li> <p> <b>PENDING_WITHDRAWING</b> — You’ve submitted a request to withdraw an address range from being advertised but it is still being advertised by Global Accelerator.</p> </li> <li> <p> <b>PENDING_DEPROVISIONING</b> — You’ve submitted a request to deprovision an address range from Global Accelerator but it is still provisioned.</p> </li> <li> <p> <b>DEPROVISIONED</b> — The address range is deprovisioned from Global Accelerator.</p> </li> <li> <p> <b>FAILED_PROVISION </b> — The request to provision the address range from Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_ADVERTISING</b> — The request for Global Accelerator to advertise the address range was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_WITHDRAW</b> — The request to withdraw the address range from advertising by Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_DEPROVISION </b> — The request to deprovision the address range from Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> </ul>',
  })

export type ByoipCidr = z.infer<typeof ByoipCidrSchema>

export const AdvertiseByoipCidrResponseSchema = z.object({
  ByoipCidr: z
    .intersection(
      ByoipCidrSchema,
      z.any().meta({ description: 'Information about the address range.' }),
    )
    .exactOptional(),
})

export type AdvertiseByoipCidrResponse = z.infer<typeof AdvertiseByoipCidrResponseSchema>

export const AdvertiseByoipCidrRequestSchema = z.object({
  Cidr: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          "The address range, in CIDR notation. This must be the exact range that you provisioned. You can't advertise only a portion of the provisioned range.",
      }),
  ),
})

export type AdvertiseByoipCidrRequest = z.infer<typeof AdvertiseByoipCidrRequestSchema>

export const ByoipCidrNotFoundExceptionSchema = z.any()

export type ByoipCidrNotFoundException = z.infer<typeof ByoipCidrNotFoundExceptionSchema>

export const IncorrectCidrStateExceptionSchema = z.any()

export type IncorrectCidrStateException = z.infer<typeof IncorrectCidrStateExceptionSchema>

export const IpAddressSchema = z.string().max(45)

export type IpAddress = z.infer<typeof IpAddressSchema>

export const DestinationAddressesSchema = z.array(IpAddressSchema).max(100)

export type DestinationAddresses = z.infer<typeof DestinationAddressesSchema>

export const PortNumberSchema = z.int().min(1).max(65535)

export type PortNumber = z.infer<typeof PortNumberSchema>

export const DestinationPortsSchema = z.array(PortNumberSchema).max(100)

export type DestinationPorts = z.infer<typeof DestinationPortsSchema>

export const AllowCustomRoutingTrafficRequestSchema = z.object({
  EndpointGroupArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
  ),
  EndpointId: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID.',
      }),
  ),
  DestinationAddresses: z
    .intersection(
      DestinationAddressesSchema,
      z
        .any()
        .meta({
          description:
            '<p>A list of specific Amazon EC2 instance IP addresses (destination addresses) in a subnet that you want to allow to receive traffic. The IP addresses must be a subset of the IP addresses that you specified for the endpoint group.</p> <p> <code>DestinationAddresses</code> is required if <code>AllowAllTrafficToEndpoint</code> is <code>FALSE</code> or is not specified.</p>',
        }),
    )
    .exactOptional(),
  DestinationPorts: z
    .intersection(
      DestinationPortsSchema,
      z
        .any()
        .meta({
          description:
            'A list of specific Amazon EC2 instance ports (destination ports) that you want to allow to receive traffic.',
        }),
    )
    .exactOptional(),
  AllowAllTrafficToEndpoint: z
    .intersection(
      GenericBooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates whether all destination IP addresses and ports for a specified VPC subnet endpoint can receive traffic from a custom routing accelerator. The value is TRUE or FALSE. </p> <p>When set to TRUE, <i>all</i> destinations in the custom routing VPC subnet can receive traffic. Note that you cannot specify destination IP addresses and ports when the value is set to TRUE.</p> <p>When set to FALSE (or not specified), you <i>must</i> specify a list of destination IP addresses that are allowed to receive traffic. A list of ports is optional. If you don't specify a list of ports, the ports that can accept traffic is the same as the ports configured for the endpoint group.</p> <p>The default value is FALSE.</p>",
        }),
    )
    .exactOptional(),
})

export type AllowCustomRoutingTrafficRequest = z.infer<
  typeof AllowCustomRoutingTrafficRequestSchema
>

export const IpAddressTypeSchema = z.enum(['IPV4', 'DUAL_STACK'])

export type IpAddressType = z.infer<typeof IpAddressTypeSchema>

export const IpAddressesSchema = z.array(IpAddressSchema).min(0).max(2)

export type IpAddresses = z.infer<typeof IpAddressesSchema>

export const IpAddressFamilySchema = z.enum(['IPv4', 'IPv6'])

export type IpAddressFamily = z.infer<typeof IpAddressFamilySchema>

export const IpSetSchema = z
  .object({
    IpFamily: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'IpFamily is deprecated and has been replaced by IpAddressFamily.IpFamily has been replaced by IpAddressFamily',
            deprecated: true,
          }),
      )
      .exactOptional(),
    IpAddresses: z
      .intersection(
        IpAddressesSchema,
        z
          .any()
          .meta({
            description:
              'The array of IP addresses in the IP address set. An IP address set can have a maximum of two IP addresses.',
          }),
      )
      .exactOptional(),
    IpAddressFamily: z
      .intersection(
        IpAddressFamilySchema,
        z.any().meta({ description: 'The types of IP addresses included in this IP set. ' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type for the set of IP addresses for an accelerator.' })

export type IpSet = z.infer<typeof IpSetSchema>

export const IpSetsSchema = z.array(IpSetSchema)

export type IpSets = z.infer<typeof IpSetsSchema>

export const AcceleratorStatusSchema = z.enum(['DEPLOYED', 'IN_PROGRESS'])

export type AcceleratorStatus = z.infer<typeof AcceleratorStatusSchema>

export const AcceleratorEventSchema = z
  .object({
    Message: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'A string that contains an <code>Event</code> message describing changes or errors when you update an accelerator in Global Accelerator from IPv4 to dual-stack, or dual-stack to IPv4.',
          }),
      )
      .exactOptional(),
    Timestamp: z
      .intersection(
        TimestampSchema,
        z
          .any()
          .meta({
            description:
              'A timestamp for when you update an accelerator in Global Accelerator from IPv4 to dual-stack, or dual-stack to IPv4.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type that contains a <code>Timestamp</code> value and <code>Message</code> for changes that you make to an accelerator in Global Accelerator. Messages stored here provide progress or error information when you update an accelerator from IPv4 to dual-stack, or from dual-stack to IPv4. Global Accelerator stores a maximum of ten event messages. ',
  })

export type AcceleratorEvent = z.infer<typeof AcceleratorEventSchema>

export const AcceleratorEventsSchema = z.array(AcceleratorEventSchema)

export type AcceleratorEvents = z.infer<typeof AcceleratorEventsSchema>

export const AcceleratorSchema = z
  .object({
    AcceleratorArn: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the accelerator.' }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the accelerator. The name must contain only alphanumeric characters or hyphens (-), and must not begin or end with a hyphen.',
          }),
      )
      .exactOptional(),
    IpAddressType: z
      .intersection(
        IpAddressTypeSchema,
        z
          .any()
          .meta({
            description:
              'The IP address type that an accelerator supports. For a standard accelerator, the value can be IPV4 or DUAL_STACK.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, accelerator can be deleted.</p>',
          }),
      )
      .exactOptional(),
    IpSets: z
      .intersection(
        IpSetsSchema,
        z
          .any()
          .meta({
            description:
              'The static IP addresses that Global Accelerator associates with the accelerator.',
          }),
      )
      .exactOptional(),
    DnsName: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Domain Name System (DNS) name that Global Accelerator creates that points to an accelerator\'s static IPv4 addresses.</p> <p>The naming convention for the DNS name for an accelerator is the following: A lowercase letter a, followed by a 16-bit random hex string, followed by .awsglobalaccelerator.com. For example: a1234567890abcdef.awsglobalaccelerator.com.</p> <p>If you have a dual-stack accelerator, you also have a second DNS name, <code>DualStackDnsName</code>, that points to both the A record and the AAAA record for all four static addresses for the accelerator: two IPv4 addresses and two IPv6 addresses.</p> <p>For more information about the default DNS name, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/dns-addressing-custom-domains.dns-addressing.html"> Support for DNS addressing in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        AcceleratorStatusSchema,
        z.any().meta({ description: 'Describes the deployment status of the accelerator.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the accelerator was created.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the accelerator was last modified.' }),
      )
      .exactOptional(),
    DualStackDnsName: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Domain Name System (DNS) name that Global Accelerator creates that points to a dual-stack accelerator\'s four static IP addresses: two IPv4 addresses and two IPv6 addresses.</p> <p>The naming convention for the dual-stack DNS name is the following: A lowercase letter a, followed by a 16-bit random hex string, followed by .dualstack.awsglobalaccelerator.com. For example: a1234567890abcdef.dualstack.awsglobalaccelerator.com.</p> <p>Note: Global Accelerator also assigns a default DNS name, <code>DnsName</code>, to your accelerator that points just to the static IPv4 addresses. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-accelerators.html#about-accelerators.dns-addressing"> Support for DNS addressing in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Events: z
      .intersection(
        AcceleratorEventsSchema,
        z
          .any()
          .meta({
            description:
              'A history of changes that you make to an accelerator in Global Accelerator.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'An accelerator is a complex type that includes one or more listeners that process inbound connections and then direct traffic to one or more endpoint groups, each of which includes endpoints, such as load balancers.',
  })

export type Accelerator = z.infer<typeof AcceleratorSchema>

export const CreateAcceleratorResponseSchema = z.object({
  Accelerator: z
    .intersection(
      AcceleratorSchema,
      z
        .any()
        .meta({
          description:
            'The accelerator that is created by specifying a listener and the supported IP address types.',
        }),
    )
    .exactOptional(),
})

export type CreateAcceleratorResponse = z.infer<typeof CreateAcceleratorResponseSchema>

export const IdempotencyTokenSchema = z.string().max(255)

export type IdempotencyToken = z.infer<typeof IdempotencyTokenSchema>

export const TagKeySchema = z.string().min(1).max(128)

export type TagKey = z.infer<typeof TagKeySchema>

export const TagValueSchema = z.string().min(0).max(256)

export type TagValue = z.infer<typeof TagValueSchema>

export const TagSchema = z
  .object({
    Key: z.intersection(
      TagKeySchema,
      z.any().meta({ description: 'A string that contains a <code>Tag</code> key.' }),
    ),
    Value: z.intersection(
      TagValueSchema,
      z.any().meta({ description: 'A string that contains a <code>Tag</code> value.' }),
    ),
  })
  .meta({
    description: 'A complex type that contains a <code>Tag</code> key and <code>Tag</code> value.',
  })

export type Tag = z.infer<typeof TagSchema>

export const TagsSchema = z.array(TagSchema)

export type Tags = z.infer<typeof TagsSchema>

export const CreateAcceleratorRequestSchema = z.object({
  Name: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of the accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters, periods (.), or hyphens (-), and must not begin or end with a hyphen or period.',
      }),
  ),
  IpAddressType: z
    .intersection(
      IpAddressTypeSchema,
      z
        .any()
        .meta({
          description:
            'The IP address type that an accelerator supports. For a standard accelerator, the value can be IPV4 or DUAL_STACK.',
        }),
    )
    .exactOptional(),
  IpAddresses: z
    .intersection(
      IpAddressesSchema,
      z
        .any()
        .meta({
          description:
            "<p>Optionally, if you've added your own IP address pool to Global Accelerator (BYOIP), you can choose an IPv4 address from your own pool to use for the accelerator's static IPv4 address when you create an accelerator. </p> <p>After you bring an address range to Amazon Web Services, it appears in your account as an address pool. When you create an accelerator, you can assign one IPv4 address from your range to it. Global Accelerator assigns you a second static IPv4 address from an Amazon IP address range. If you bring two IPv4 address ranges to Amazon Web Services, you can assign one IPv4 address from each range to your accelerator. This restriction is because Global Accelerator assigns each address range to a different network zone, for high availability.</p> <p>You can specify one or two addresses, separated by a space. Do not include the /32 suffix.</p> <p>Note that you can't update IP addresses for an existing accelerator. To change them, you must create a new accelerator with the new addresses.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html\">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>",
        }),
    )
    .exactOptional(),
  Enabled: z
    .intersection(
      GenericBooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, an accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
        }),
    )
    .exactOptional(),
  IdempotencyToken: z.intersection(
    IdempotencyTokenSchema,
    z
      .any()
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of an accelerator.',
      }),
  ),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Create tags for an accelerator.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/tagging-in-global-accelerator.html">Tagging in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateAcceleratorRequest = z.infer<typeof CreateAcceleratorRequestSchema>

export const CustomRoutingAcceleratorStatusSchema = z.enum(['DEPLOYED', 'IN_PROGRESS'])

export type CustomRoutingAcceleratorStatus = z.infer<typeof CustomRoutingAcceleratorStatusSchema>

export const CustomRoutingAcceleratorSchema = z
  .object({
    AcceleratorArn: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Resource Name (ARN) of the custom routing accelerator.',
          }),
      )
      .exactOptional(),
    Name: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the accelerator. The name must contain only alphanumeric characters or hyphens (-), and must not begin or end with a hyphen.',
          }),
      )
      .exactOptional(),
    IpAddressType: z
      .intersection(
        IpAddressTypeSchema,
        z
          .any()
          .meta({
            description:
              'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
          }),
      )
      .exactOptional(),
    Enabled: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether the accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, accelerator can be deleted.</p>',
          }),
      )
      .exactOptional(),
    IpSets: z
      .intersection(
        IpSetsSchema,
        z
          .any()
          .meta({
            description:
              'The static IP addresses that Global Accelerator associates with the accelerator.',
          }),
      )
      .exactOptional(),
    DnsName: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The Domain Name System (DNS) name that Global Accelerator creates that points to an accelerator\'s static IPv4 addresses. </p> <p>The naming convention for the DNS name is the following: A lowercase letter a, followed by a 16-bit random hex string, followed by .awsglobalaccelerator.com. For example: a1234567890abcdef.awsglobalaccelerator.com.</p> <p>If you have a dual-stack accelerator, you also have a second DNS name, <code>DualStackDnsName</code>, that points to both the A record and the AAAA record for all four static addresses for the accelerator: two IPv4 addresses and two IPv6 addresses.</p> <p>For more information about the default DNS name, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/dns-addressing-custom-domains.dns-addressing.html"> Support for DNS addressing in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    Status: z
      .intersection(
        CustomRoutingAcceleratorStatusSchema,
        z.any().meta({ description: 'Describes the deployment status of the accelerator.' }),
      )
      .exactOptional(),
    CreatedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the accelerator was created.' }),
      )
      .exactOptional(),
    LastModifiedTime: z
      .intersection(
        TimestampSchema,
        z.any().meta({ description: 'The date and time that the accelerator was last modified.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Attributes of a custom routing accelerator.' })

export type CustomRoutingAccelerator = z.infer<typeof CustomRoutingAcceleratorSchema>

export const CreateCustomRoutingAcceleratorResponseSchema = z.object({
  Accelerator: z
    .intersection(
      CustomRoutingAcceleratorSchema,
      z.any().meta({ description: 'The accelerator that is created.' }),
    )
    .exactOptional(),
})

export type CreateCustomRoutingAcceleratorResponse = z.infer<
  typeof CreateCustomRoutingAcceleratorResponseSchema
>

export const CreateCustomRoutingAcceleratorRequestSchema = z.object({
  Name: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The name of a custom routing accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters or hyphens (-), and must not begin or end with a hyphen.',
      }),
  ),
  IpAddressType: z
    .intersection(
      IpAddressTypeSchema,
      z
        .any()
        .meta({
          description:
            'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
        }),
    )
    .exactOptional(),
  IpAddresses: z
    .intersection(
      IpAddressesSchema,
      z
        .any()
        .meta({
          description:
            "<p>Optionally, if you've added your own IP address pool to Global Accelerator (BYOIP), you can choose an IPv4 address from your own pool to use for the accelerator's static IPv4 address when you create an accelerator. </p> <p>After you bring an address range to Amazon Web Services, it appears in your account as an address pool. When you create an accelerator, you can assign one IPv4 address from your range to it. Global Accelerator assigns you a second static IPv4 address from an Amazon IP address range. If you bring two IPv4 address ranges to Amazon Web Services, you can assign one IPv4 address from each range to your accelerator. This restriction is because Global Accelerator assigns each address range to a different network zone, for high availability.</p> <p>You can specify one or two addresses, separated by a space. Do not include the /32 suffix.</p> <p>Note that you can't update IP addresses for an existing accelerator. To change them, you must create a new accelerator with the new addresses.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html\">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>",
        }),
    )
    .exactOptional(),
  Enabled: z
    .intersection(
      GenericBooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, an accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
        }),
    )
    .exactOptional(),
  IdempotencyToken: z.intersection(
    IdempotencyTokenSchema,
    z
      .any()
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
      }),
  ),
  Tags: z
    .intersection(
      TagsSchema,
      z
        .any()
        .meta({
          description:
            '<p>Create tags for an accelerator.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/tagging-in-global-accelerator.html">Tagging in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateCustomRoutingAcceleratorRequest = z.infer<
  typeof CreateCustomRoutingAcceleratorRequestSchema
>

export const ProtocolSchema = z.enum(['TCP', 'UDP'])

export type Protocol = z.infer<typeof ProtocolSchema>

export const ProtocolsSchema = z.array(ProtocolSchema)

export type Protocols = z.infer<typeof ProtocolsSchema>

export const CustomRoutingDestinationDescriptionSchema = z
  .object({
    FromPort: z
      .intersection(
        PortNumberSchema,
        z
          .any()
          .meta({
            description:
              'The first port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
          }),
      )
      .exactOptional(),
    ToPort: z
      .intersection(
        PortNumberSchema,
        z
          .any()
          .meta({
            description:
              'The last port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
          }),
      )
      .exactOptional(),
    Protocols: z
      .intersection(
        ProtocolsSchema,
        z
          .any()
          .meta({
            description:
              'The protocol for the endpoint group that is associated with a custom routing accelerator. The protocol can be either TCP or UDP.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'For a custom routing accelerator, describes the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
  })

export type CustomRoutingDestinationDescription = z.infer<
  typeof CustomRoutingDestinationDescriptionSchema
>

export const CustomRoutingDestinationDescriptionsSchema = z.array(
  CustomRoutingDestinationDescriptionSchema,
)

export type CustomRoutingDestinationDescriptions = z.infer<
  typeof CustomRoutingDestinationDescriptionsSchema
>

export const CustomRoutingEndpointGroupSchema = z
  .object({
    EndpointGroupArn: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
      )
      .exactOptional(),
    EndpointGroupRegion: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region where the endpoint group is located.',
          }),
      )
      .exactOptional(),
    DestinationDescriptions: z
      .intersection(
        CustomRoutingDestinationDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              'For a custom routing accelerator, describes the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
          }),
      )
      .exactOptional(),
    EndpointDescriptions: z
      .intersection(
        CustomRoutingEndpointDescriptionsSchema,
        z
          .any()
          .meta({
            description:
              'For a custom routing accelerator, describes the endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type for the endpoint group for a custom routing accelerator. An Amazon Web Services Region can have only one endpoint group for a specific listener. ',
  })

export type CustomRoutingEndpointGroup = z.infer<typeof CustomRoutingEndpointGroupSchema>

export const CreateCustomRoutingEndpointGroupResponseSchema = z.object({
  EndpointGroup: z
    .intersection(
      CustomRoutingEndpointGroupSchema,
      z
        .any()
        .meta({
          description:
            'The information about the endpoint group created for a custom routing accelerator.',
        }),
    )
    .exactOptional(),
})

export type CreateCustomRoutingEndpointGroupResponse = z.infer<
  typeof CreateCustomRoutingEndpointGroupResponseSchema
>

export const CustomRoutingProtocolSchema = z.enum(['TCP', 'UDP'])

export type CustomRoutingProtocol = z.infer<typeof CustomRoutingProtocolSchema>

export const CustomRoutingProtocolsSchema = z.array(CustomRoutingProtocolSchema).min(1).max(2)

export type CustomRoutingProtocols = z.infer<typeof CustomRoutingProtocolsSchema>

export const CustomRoutingDestinationConfigurationSchema = z
  .object({
    FromPort: z.intersection(
      PortNumberSchema,
      z
        .any()
        .meta({
          description:
            'The first port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
        }),
    ),
    ToPort: z.intersection(
      PortNumberSchema,
      z
        .any()
        .meta({
          description:
            'The last port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
        }),
    ),
    Protocols: z.intersection(
      CustomRoutingProtocolsSchema,
      z
        .any()
        .meta({
          description:
            'The protocol for the endpoint group that is associated with a custom routing accelerator. The protocol can be either TCP or UDP.',
        }),
    ),
  })
  .meta({
    description:
      'For a custom routing accelerator, sets the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
  })

export type CustomRoutingDestinationConfiguration = z.infer<
  typeof CustomRoutingDestinationConfigurationSchema
>

export const CustomRoutingDestinationConfigurationsSchema = z
  .array(CustomRoutingDestinationConfigurationSchema)
  .min(1)
  .max(100)

export type CustomRoutingDestinationConfigurations = z.infer<
  typeof CustomRoutingDestinationConfigurationsSchema
>

export const CreateCustomRoutingEndpointGroupRequestSchema = z.object({
  ListenerArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the listener for a custom routing endpoint.',
      }),
  ),
  EndpointGroupRegion: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services Region where the endpoint group is located. A listener can have only one endpoint group in a specific Region.',
      }),
  ),
  DestinationConfigurations: z.intersection(
    CustomRoutingDestinationConfigurationsSchema,
    z
      .any()
      .meta({
        description:
          'Sets the port range and protocol for all endpoints (virtual private cloud subnets) in a custom routing endpoint group to accept client traffic on.',
      }),
  ),
  IdempotencyToken: z.intersection(
    IdempotencyTokenSchema,
    z
      .any()
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
      }),
  ),
})

export type CreateCustomRoutingEndpointGroupRequest = z.infer<
  typeof CreateCustomRoutingEndpointGroupRequestSchema
>

export const AcceleratorNotFoundExceptionSchema = z.any()

export type AcceleratorNotFoundException = z.infer<typeof AcceleratorNotFoundExceptionSchema>

export const EndpointGroupAlreadyExistsExceptionSchema = z.any()

export type EndpointGroupAlreadyExistsException = z.infer<
  typeof EndpointGroupAlreadyExistsExceptionSchema
>

export const ListenerNotFoundExceptionSchema = z.any()

export type ListenerNotFoundException = z.infer<typeof ListenerNotFoundExceptionSchema>

export const InvalidPortRangeExceptionSchema = z.any()

export type InvalidPortRangeException = z.infer<typeof InvalidPortRangeExceptionSchema>

export const PortRangeSchema = z
  .object({
    FromPort: z
      .intersection(
        PortNumberSchema,
        z.any().meta({ description: 'The first port in the range of ports, inclusive.' }),
      )
      .exactOptional(),
    ToPort: z
      .intersection(
        PortNumberSchema,
        z.any().meta({ description: 'The last port in the range of ports, inclusive.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type for a range of ports for a listener.' })

export type PortRange = z.infer<typeof PortRangeSchema>

export const PortRangesSchema = z.array(PortRangeSchema).min(1).max(10)

export type PortRanges = z.infer<typeof PortRangesSchema>

export const CustomRoutingListenerSchema = z
  .object({
    ListenerArn: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
      )
      .exactOptional(),
    PortRanges: z
      .intersection(
        PortRangesSchema,
        z
          .any()
          .meta({
            description:
              '<p>The port range to support for connections from clients to your accelerator.</p> <p>Separately, you set port ranges for endpoints. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-custom-routing-endpoints.html">About endpoints for custom routing accelerators</a>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type for a listener for a custom routing accelerator.' })

export type CustomRoutingListener = z.infer<typeof CustomRoutingListenerSchema>

export const CreateCustomRoutingListenerResponseSchema = z.object({
  Listener: z
    .intersection(
      CustomRoutingListenerSchema,
      z
        .any()
        .meta({
          description: "The listener that you've created for a custom routing accelerator.",
        }),
    )
    .exactOptional(),
})

export type CreateCustomRoutingListenerResponse = z.infer<
  typeof CreateCustomRoutingListenerResponseSchema
>

export const CreateCustomRoutingListenerRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the accelerator for a custom routing listener.',
      }),
  ),
  PortRanges: z.intersection(
    PortRangesSchema,
    z
      .any()
      .meta({
        description:
          '<p>The port range to support for connections from clients to your accelerator.</p> <p>Separately, you set port ranges for endpoints. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-custom-routing-endpoints.html">About endpoints for custom routing accelerators</a>.</p>',
      }),
  ),
  IdempotencyToken: z.intersection(
    IdempotencyTokenSchema,
    z
      .any()
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
      }),
  ),
})

export type CreateCustomRoutingListenerRequest = z.infer<
  typeof CreateCustomRoutingListenerRequestSchema
>

export const TrafficDialPercentageSchema = z.float32().min(0).max(100)

export type TrafficDialPercentage = z.infer<typeof TrafficDialPercentageSchema>

export const HealthCheckPortSchema = z.int().min(1).max(65535)

export type HealthCheckPort = z.infer<typeof HealthCheckPortSchema>

export const HealthCheckProtocolSchema = z.enum(['TCP', 'HTTP', 'HTTPS'])

export type HealthCheckProtocol = z.infer<typeof HealthCheckProtocolSchema>

export const HealthCheckPathSchema = z
  .string()
  .regex(/^\/[-a-zA-Z0-9@:%_\\+.~#?&\/=]*$/)
  .max(255)

export type HealthCheckPath = z.infer<typeof HealthCheckPathSchema>

export const HealthCheckIntervalSecondsSchema = z.int().min(10).max(30)

export type HealthCheckIntervalSeconds = z.infer<typeof HealthCheckIntervalSecondsSchema>

export const ThresholdCountSchema = z.int().min(1).max(10)

export type ThresholdCount = z.infer<typeof ThresholdCountSchema>

export const PortOverrideSchema = z
  .object({
    ListenerPort: z
      .intersection(
        PortNumberSchema,
        z
          .any()
          .meta({
            description:
              'The listener port that you want to map to a specific endpoint port. This is the port that user traffic arrives to the Global Accelerator on.',
          }),
      )
      .exactOptional(),
    EndpointPort: z
      .intersection(
        PortNumberSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint port that you want a listener port to be mapped to. This is the port on the endpoint, such as the Application Load Balancer or Amazon EC2 instance.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      '<p>Override specific listener ports used to route traffic to endpoints that are part of an endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
  })

export type PortOverride = z.infer<typeof PortOverrideSchema>

export const PortOverridesSchema = z.array(PortOverrideSchema).min(0).max(10)

export type PortOverrides = z.infer<typeof PortOverridesSchema>

export const EndpointGroupSchema = z
  .object({
    EndpointGroupArn: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
      )
      .exactOptional(),
    EndpointGroupRegion: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description: 'The Amazon Web Services Region where the endpoint group is located.',
          }),
      )
      .exactOptional(),
    EndpointDescriptions: z
      .intersection(
        EndpointDescriptionsSchema,
        z.any().meta({ description: 'The list of endpoint objects.' }),
      )
      .exactOptional(),
    TrafficDialPercentage: z
      .intersection(
        TrafficDialPercentageSchema,
        z
          .any()
          .meta({
            description:
              '<p>The percentage of traffic to send to an Amazon Web Services Region. Additional traffic is distributed to other endpoint groups for this listener. </p> <p>Use this action to increase (dial up) or decrease (dial down) traffic to a specific Region. The percentage is applied to the traffic that would otherwise have been routed to the Region based on optimal routing.</p> <p>The default value is 100.</p>',
          }),
      )
      .exactOptional(),
    HealthCheckPort: z
      .intersection(
        HealthCheckPortSchema,
        z
          .any()
          .meta({
            description:
              '<p>The port that Global Accelerator uses to perform health checks on endpoints that are part of this endpoint group. </p> <p>The default port is the port for the listener that this endpoint group is associated with. If the listener port is a list, Global Accelerator uses the first specified port in the list of ports.</p>',
          }),
      )
      .exactOptional(),
    HealthCheckProtocol: z
      .intersection(
        HealthCheckProtocolSchema,
        z
          .any()
          .meta({
            description:
              'The protocol that Global Accelerator uses to perform health checks on endpoints that are part of this endpoint group. The default value is TCP.',
          }),
      )
      .exactOptional(),
    HealthCheckPath: z
      .intersection(
        HealthCheckPathSchema,
        z
          .any()
          .meta({
            description:
              'If the protocol is HTTP/S, then this value provides the ping path that Global Accelerator uses for the destination on the endpoints for health checks. The default is slash (/).',
          }),
      )
      .exactOptional(),
    HealthCheckIntervalSeconds: z
      .intersection(
        HealthCheckIntervalSecondsSchema,
        z
          .any()
          .meta({
            description:
              'The time—10 seconds or 30 seconds—between health checks for each endpoint. The default value is 30.',
          }),
      )
      .exactOptional(),
    ThresholdCount: z
      .intersection(
        ThresholdCountSchema,
        z
          .any()
          .meta({
            description:
              'The number of consecutive health checks required to set the state of a healthy endpoint to unhealthy, or to set an unhealthy endpoint to healthy. The default value is 3.',
          }),
      )
      .exactOptional(),
    PortOverrides: z
      .intersection(
        PortOverridesSchema,
        z
          .any()
          .meta({
            description:
              'Allows you to override the destination ports used to route traffic to an endpoint. Using a port override lets you map a list of external destination ports (that your users send traffic to) to a list of internal destination ports that you want an application endpoint to receive traffic on. ',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type for the endpoint group. An Amazon Web Services Region can have only one endpoint group for a specific listener. ',
  })

export type EndpointGroup = z.infer<typeof EndpointGroupSchema>

export const CreateEndpointGroupResponseSchema = z.object({
  EndpointGroup: z
    .intersection(
      EndpointGroupSchema,
      z.any().meta({ description: 'The information about the endpoint group that was created.' }),
    )
    .exactOptional(),
})

export type CreateEndpointGroupResponse = z.infer<typeof CreateEndpointGroupResponseSchema>

export const CreateEndpointGroupRequestSchema = z.object({
  ListenerArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
  ),
  EndpointGroupRegion: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Web Services Region where the endpoint group is located. A listener can have only one endpoint group in a specific Region.',
      }),
  ),
  EndpointConfigurations: z
    .intersection(
      EndpointConfigurationsSchema,
      z.any().meta({ description: 'The list of endpoint objects.' }),
    )
    .exactOptional(),
  TrafficDialPercentage: z
    .intersection(
      TrafficDialPercentageSchema,
      z
        .any()
        .meta({
          description:
            '<p>The percentage of traffic to send to an Amazon Web Services Region. Additional traffic is distributed to other endpoint groups for this listener. </p> <p>Use this action to increase (dial up) or decrease (dial down) traffic to a specific Region. The percentage is applied to the traffic that would otherwise have been routed to the Region based on optimal routing.</p> <p>The default value is 100.</p>',
        }),
    )
    .exactOptional(),
  HealthCheckPort: z
    .intersection(
      HealthCheckPortSchema,
      z
        .any()
        .meta({
          description:
            'The port that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default port is the listener port that this endpoint group is associated with. If listener port is a list of ports, Global Accelerator uses the first port in the list.',
        }),
    )
    .exactOptional(),
  HealthCheckProtocol: z
    .intersection(
      HealthCheckProtocolSchema,
      z
        .any()
        .meta({
          description:
            'The protocol that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default value is TCP.',
        }),
    )
    .exactOptional(),
  HealthCheckPath: z
    .intersection(
      HealthCheckPathSchema,
      z
        .any()
        .meta({
          description:
            'If the protocol is HTTP/S, then this specifies the path that is the destination for health check targets. The default value is slash (/).',
        }),
    )
    .exactOptional(),
  HealthCheckIntervalSeconds: z
    .intersection(
      HealthCheckIntervalSecondsSchema,
      z
        .any()
        .meta({
          description:
            'The time—10 seconds or 30 seconds—between each health check for an endpoint. The default value is 30.',
        }),
    )
    .exactOptional(),
  ThresholdCount: z
    .intersection(
      ThresholdCountSchema,
      z
        .any()
        .meta({
          description:
            'The number of consecutive health checks required to set the state of a healthy endpoint to unhealthy, or to set an unhealthy endpoint to healthy. The default value is 3.',
        }),
    )
    .exactOptional(),
  IdempotencyToken: z.intersection(
    IdempotencyTokenSchema,
    z
      .any()
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
      }),
  ),
  PortOverrides: z
    .intersection(
      PortOverridesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Override specific listener ports used to route traffic to endpoints that are part of this endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type CreateEndpointGroupRequest = z.infer<typeof CreateEndpointGroupRequestSchema>

export const ClientAffinitySchema = z.enum(['NONE', 'SOURCE_IP'])

export type ClientAffinity = z.infer<typeof ClientAffinitySchema>

export const ListenerSchema = z
  .object({
    ListenerArn: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
      )
      .exactOptional(),
    PortRanges: z
      .intersection(
        PortRangesSchema,
        z
          .any()
          .meta({
            description:
              'The list of port ranges for the connections from clients to the accelerator.',
          }),
      )
      .exactOptional(),
    Protocol: z
      .intersection(
        ProtocolSchema,
        z
          .any()
          .meta({
            description: 'The protocol for the connections from clients to the accelerator.',
          }),
      )
      .exactOptional(),
    ClientAffinity: z
      .intersection(
        ClientAffinitySchema,
        z
          .any()
          .meta({
            description:
              '<p>Client affinity lets you direct all requests from a user to the same endpoint, if you have stateful applications, regardless of the port and protocol of the client request. Client affinity gives you control over whether to always route each client to the same specific endpoint.</p> <p>Global Accelerator uses a consistent-flow hashing algorithm to choose the optimal endpoint for a connection. If client affinity is <code>NONE</code>, Global Accelerator uses the "five-tuple" (5-tuple) properties—source IP address, source port, destination IP address, destination port, and protocol—to select the hash value, and then chooses the best endpoint. However, with this setting, if someone uses different ports to connect to Global Accelerator, their connections might not be always routed to the same endpoint because the hash value changes. </p> <p>If you want a given client to always be routed to the same endpoint, set client affinity to <code>SOURCE_IP</code> instead. When you use the <code>SOURCE_IP</code> setting, Global Accelerator uses the "two-tuple" (2-tuple) properties— source (client) IP address and destination IP address—to select the hash value.</p> <p>The default value is <code>NONE</code>.</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'A complex type for a listener.' })

export type Listener = z.infer<typeof ListenerSchema>

export const CreateListenerResponseSchema = z.object({
  Listener: z
    .intersection(
      ListenerSchema,
      z.any().meta({ description: "The listener that you've created." }),
    )
    .exactOptional(),
})

export type CreateListenerResponse = z.infer<typeof CreateListenerResponseSchema>

export const CreateListenerRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of your accelerator.' }),
  ),
  PortRanges: z.intersection(
    PortRangesSchema,
    z
      .any()
      .meta({
        description:
          'The list of port ranges to support for connections from clients to your accelerator.',
      }),
  ),
  Protocol: z.intersection(
    ProtocolSchema,
    z.any().meta({ description: 'The protocol for connections from clients to your accelerator.' }),
  ),
  ClientAffinity: z
    .intersection(
      ClientAffinitySchema,
      z
        .any()
        .meta({
          description:
            '<p>Client affinity lets you direct all requests from a user to the same endpoint, if you have stateful applications, regardless of the port and protocol of the client request. Client affinity gives you control over whether to always route each client to the same specific endpoint.</p> <p>Global Accelerator uses a consistent-flow hashing algorithm to choose the optimal endpoint for a connection. If client affinity is <code>NONE</code>, Global Accelerator uses the "five-tuple" (5-tuple) properties—source IP address, source port, destination IP address, destination port, and protocol—to select the hash value, and then chooses the best endpoint. However, with this setting, if someone uses different ports to connect to Global Accelerator, their connections might not be always routed to the same endpoint because the hash value changes. </p> <p>If you want a given client to always be routed to the same endpoint, set client affinity to <code>SOURCE_IP</code> instead. When you use the <code>SOURCE_IP</code> setting, Global Accelerator uses the "two-tuple" (2-tuple) properties— source (client) IP address and destination IP address—to select the hash value.</p> <p>The default value is <code>NONE</code>.</p>',
        }),
    )
    .exactOptional(),
  IdempotencyToken: z.intersection(
    IdempotencyTokenSchema,
    z
      .any()
      .meta({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
      }),
  ),
})

export type CreateListenerRequest = z.infer<typeof CreateListenerRequestSchema>

export const DeleteAcceleratorRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of an accelerator.' }),
  ),
})

export type DeleteAcceleratorRequest = z.infer<typeof DeleteAcceleratorRequestSchema>

export const AcceleratorNotDisabledExceptionSchema = z.any()

export type AcceleratorNotDisabledException = z.infer<typeof AcceleratorNotDisabledExceptionSchema>

export const AssociatedListenerFoundExceptionSchema = z.any()

export type AssociatedListenerFoundException = z.infer<
  typeof AssociatedListenerFoundExceptionSchema
>

export const DeleteCustomRoutingAcceleratorRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the custom routing accelerator to delete.',
      }),
  ),
})

export type DeleteCustomRoutingAcceleratorRequest = z.infer<
  typeof DeleteCustomRoutingAcceleratorRequestSchema
>

export const DeleteCustomRoutingEndpointGroupRequestSchema = z.object({
  EndpointGroupArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group to delete.' }),
  ),
})

export type DeleteCustomRoutingEndpointGroupRequest = z.infer<
  typeof DeleteCustomRoutingEndpointGroupRequestSchema
>

export const DeleteCustomRoutingListenerRequestSchema = z.object({
  ListenerArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener to delete.' }),
  ),
})

export type DeleteCustomRoutingListenerRequest = z.infer<
  typeof DeleteCustomRoutingListenerRequestSchema
>

export const AssociatedEndpointGroupFoundExceptionSchema = z.any()

export type AssociatedEndpointGroupFoundException = z.infer<
  typeof AssociatedEndpointGroupFoundExceptionSchema
>

export const DeleteEndpointGroupRequestSchema = z.object({
  EndpointGroupArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group to delete.' }),
  ),
})

export type DeleteEndpointGroupRequest = z.infer<typeof DeleteEndpointGroupRequestSchema>

export const DeleteListenerRequestSchema = z.object({
  ListenerArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
  ),
})

export type DeleteListenerRequest = z.infer<typeof DeleteListenerRequestSchema>

export const DenyCustomRoutingTrafficRequestSchema = z.object({
  EndpointGroupArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
  ),
  EndpointId: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID.',
      }),
  ),
  DestinationAddresses: z
    .intersection(
      DestinationAddressesSchema,
      z
        .any()
        .meta({
          description:
            'A list of specific Amazon EC2 instance IP addresses (destination addresses) in a subnet that you want to prevent from receiving traffic. The IP addresses must be a subset of the IP addresses allowed for the VPC subnet associated with the endpoint group.',
        }),
    )
    .exactOptional(),
  DestinationPorts: z
    .intersection(
      DestinationPortsSchema,
      z
        .any()
        .meta({
          description:
            'A list of specific Amazon EC2 instance ports (destination ports) in a subnet endpoint that you want to prevent from receiving traffic.',
        }),
    )
    .exactOptional(),
  DenyAllTrafficToEndpoint: z
    .intersection(
      GenericBooleanSchema,
      z
        .any()
        .meta({
          description:
            "<p>Indicates whether all destination IP addresses and ports for a specified VPC subnet endpoint <i>cannot</i> receive traffic from a custom routing accelerator. The value is TRUE or FALSE. </p> <p>When set to TRUE, <i>no</i> destinations in the custom routing VPC subnet can receive traffic. Note that you cannot specify destination IP addresses and ports when the value is set to TRUE.</p> <p>When set to FALSE (or not specified), you <i>must</i> specify a list of destination IP addresses that cannot receive traffic. A list of ports is optional. If you don't specify a list of ports, the ports that can accept traffic is the same as the ports configured for the endpoint group.</p> <p>The default value is FALSE.</p>",
        }),
    )
    .exactOptional(),
})

export type DenyCustomRoutingTrafficRequest = z.infer<typeof DenyCustomRoutingTrafficRequestSchema>

export const DeprovisionByoipCidrResponseSchema = z.object({
  ByoipCidr: z
    .intersection(
      ByoipCidrSchema,
      z.any().meta({ description: 'Information about the address range.' }),
    )
    .exactOptional(),
})

export type DeprovisionByoipCidrResponse = z.infer<typeof DeprovisionByoipCidrResponseSchema>

export const DeprovisionByoipCidrRequestSchema = z.object({
  Cidr: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The address range, in CIDR notation. The prefix must be the same prefix that you specified when you provisioned the address range.',
      }),
  ),
})

export type DeprovisionByoipCidrRequest = z.infer<typeof DeprovisionByoipCidrRequestSchema>

export const DescribeAcceleratorResponseSchema = z.object({
  Accelerator: z
    .intersection(
      AcceleratorSchema,
      z.any().meta({ description: 'The description of the accelerator.' }),
    )
    .exactOptional(),
})

export type DescribeAcceleratorResponse = z.infer<typeof DescribeAcceleratorResponseSchema>

export const DescribeAcceleratorRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the accelerator to describe.' }),
  ),
})

export type DescribeAcceleratorRequest = z.infer<typeof DescribeAcceleratorRequestSchema>

export const AcceleratorAttributesSchema = z
  .object({
    FlowLogsEnabled: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    FlowLogsS3Bucket: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
          }),
      )
      .exactOptional(),
    FlowLogsS3Prefix: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>.</p> <p>If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>s3-bucket_name//AWSLogs/aws_account_id</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Attributes of an accelerator.' })

export type AcceleratorAttributes = z.infer<typeof AcceleratorAttributesSchema>

export const DescribeAcceleratorAttributesResponseSchema = z.object({
  AcceleratorAttributes: z
    .intersection(
      AcceleratorAttributesSchema,
      z.any().meta({ description: 'The attributes of the accelerator.' }),
    )
    .exactOptional(),
})

export type DescribeAcceleratorAttributesResponse = z.infer<
  typeof DescribeAcceleratorAttributesResponseSchema
>

export const DescribeAcceleratorAttributesRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the accelerator with the attributes that you want to describe.',
      }),
  ),
})

export type DescribeAcceleratorAttributesRequest = z.infer<
  typeof DescribeAcceleratorAttributesRequestSchema
>

export const DescribeCustomRoutingAcceleratorResponseSchema = z.object({
  Accelerator: z
    .intersection(
      CustomRoutingAcceleratorSchema,
      z.any().meta({ description: 'The description of the custom routing accelerator.' }),
    )
    .exactOptional(),
})

export type DescribeCustomRoutingAcceleratorResponse = z.infer<
  typeof DescribeCustomRoutingAcceleratorResponseSchema
>

export const DescribeCustomRoutingAcceleratorRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the accelerator to describe.' }),
  ),
})

export type DescribeCustomRoutingAcceleratorRequest = z.infer<
  typeof DescribeCustomRoutingAcceleratorRequestSchema
>

export const CustomRoutingAcceleratorAttributesSchema = z
  .object({
    FlowLogsEnabled: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              '<p>Indicates whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
          }),
      )
      .exactOptional(),
    FlowLogsS3Bucket: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
          }),
      )
      .exactOptional(),
    FlowLogsS3Prefix: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              '<p>The prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>.</p> <p>If you don’t specify a prefix, the flow logs are stored in the root of the bucket. If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>DOC-EXAMPLE-BUCKET//AWSLogs/aws_account_id</p>',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'Attributes of a custom routing accelerator.' })

export type CustomRoutingAcceleratorAttributes = z.infer<
  typeof CustomRoutingAcceleratorAttributesSchema
>

export const DescribeCustomRoutingAcceleratorAttributesResponseSchema = z.object({
  AcceleratorAttributes: z
    .intersection(
      CustomRoutingAcceleratorAttributesSchema,
      z.any().meta({ description: 'The attributes of the custom routing accelerator.' }),
    )
    .exactOptional(),
})

export type DescribeCustomRoutingAcceleratorAttributesResponse = z.infer<
  typeof DescribeCustomRoutingAcceleratorAttributesResponseSchema
>

export const DescribeCustomRoutingAcceleratorAttributesRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the custom routing accelerator to describe the attributes for.',
      }),
  ),
})

export type DescribeCustomRoutingAcceleratorAttributesRequest = z.infer<
  typeof DescribeCustomRoutingAcceleratorAttributesRequestSchema
>

export const DescribeCustomRoutingEndpointGroupResponseSchema = z.object({
  EndpointGroup: z
    .intersection(
      CustomRoutingEndpointGroupSchema,
      z
        .any()
        .meta({
          description: 'The description of an endpoint group for a custom routing accelerator.',
        }),
    )
    .exactOptional(),
})

export type DescribeCustomRoutingEndpointGroupResponse = z.infer<
  typeof DescribeCustomRoutingEndpointGroupResponseSchema
>

export const DescribeCustomRoutingEndpointGroupRequestSchema = z.object({
  EndpointGroupArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group to describe.' }),
  ),
})

export type DescribeCustomRoutingEndpointGroupRequest = z.infer<
  typeof DescribeCustomRoutingEndpointGroupRequestSchema
>

export const DescribeCustomRoutingListenerResponseSchema = z.object({
  Listener: z
    .intersection(
      CustomRoutingListenerSchema,
      z
        .any()
        .meta({ description: 'The description of a listener for a custom routing accelerator.' }),
    )
    .exactOptional(),
})

export type DescribeCustomRoutingListenerResponse = z.infer<
  typeof DescribeCustomRoutingListenerResponseSchema
>

export const DescribeCustomRoutingListenerRequestSchema = z.object({
  ListenerArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener to describe.' }),
  ),
})

export type DescribeCustomRoutingListenerRequest = z.infer<
  typeof DescribeCustomRoutingListenerRequestSchema
>

export const DescribeEndpointGroupResponseSchema = z.object({
  EndpointGroup: z
    .intersection(
      EndpointGroupSchema,
      z.any().meta({ description: 'The description of an endpoint group.' }),
    )
    .exactOptional(),
})

export type DescribeEndpointGroupResponse = z.infer<typeof DescribeEndpointGroupResponseSchema>

export const DescribeEndpointGroupRequestSchema = z.object({
  EndpointGroupArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group to describe.' }),
  ),
})

export type DescribeEndpointGroupRequest = z.infer<typeof DescribeEndpointGroupRequestSchema>

export const DescribeListenerResponseSchema = z.object({
  Listener: z
    .intersection(ListenerSchema, z.any().meta({ description: 'The description of a listener.' }))
    .exactOptional(),
})

export type DescribeListenerResponse = z.infer<typeof DescribeListenerResponseSchema>

export const DescribeListenerRequestSchema = z.object({
  ListenerArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener to describe.' }),
  ),
})

export type DescribeListenerRequest = z.infer<typeof DescribeListenerRequestSchema>

export const AcceleratorsSchema = z.array(AcceleratorSchema)

export type Accelerators = z.infer<typeof AcceleratorsSchema>

export const ListAcceleratorsResponseSchema = z.object({
  Accelerators: z
    .intersection(
      AcceleratorsSchema,
      z.any().meta({ description: 'The list of accelerators for a customer account.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListAcceleratorsResponse = z.infer<typeof ListAcceleratorsResponseSchema>

export const MaxResultsSchema = z.int().min(1).max(100)

export type MaxResults = z.infer<typeof MaxResultsSchema>

export const ListAcceleratorsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The number of Global Accelerator objects that you want to return with this call. The default value is 10.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListAcceleratorsRequest = z.infer<typeof ListAcceleratorsRequestSchema>

export const InvalidNextTokenExceptionSchema = z.any()

export type InvalidNextTokenException = z.infer<typeof InvalidNextTokenExceptionSchema>

export const ByoipCidrsSchema = z.array(ByoipCidrSchema)

export type ByoipCidrs = z.infer<typeof ByoipCidrsSchema>

export const ListByoipCidrsResponseSchema = z.object({
  ByoipCidrs: z
    .intersection(
      ByoipCidrsSchema,
      z.any().meta({ description: 'Information about your address ranges.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type ListByoipCidrsResponse = z.infer<typeof ListByoipCidrsResponseSchema>

export const ListByoipCidrsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The token for the next page of results.' }),
    )
    .exactOptional(),
})

export type ListByoipCidrsRequest = z.infer<typeof ListByoipCidrsRequestSchema>

export const CustomRoutingAcceleratorsSchema = z.array(CustomRoutingAcceleratorSchema)

export type CustomRoutingAccelerators = z.infer<typeof CustomRoutingAcceleratorsSchema>

export const ListCustomRoutingAcceleratorsResponseSchema = z.object({
  Accelerators: z
    .intersection(
      CustomRoutingAcceleratorsSchema,
      z
        .any()
        .meta({ description: 'The list of custom routing accelerators for a customer account.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListCustomRoutingAcceleratorsResponse = z.infer<
  typeof ListCustomRoutingAcceleratorsResponseSchema
>

export const ListCustomRoutingAcceleratorsRequestSchema = z.object({
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The number of custom routing Global Accelerator objects that you want to return with this call. The default value is 10.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListCustomRoutingAcceleratorsRequest = z.infer<
  typeof ListCustomRoutingAcceleratorsRequestSchema
>

export const CustomRoutingEndpointGroupsSchema = z.array(CustomRoutingEndpointGroupSchema)

export type CustomRoutingEndpointGroups = z.infer<typeof CustomRoutingEndpointGroupsSchema>

export const ListCustomRoutingEndpointGroupsResponseSchema = z.object({
  EndpointGroups: z
    .intersection(
      CustomRoutingEndpointGroupsSchema,
      z
        .any()
        .meta({
          description:
            'The list of the endpoint groups associated with a listener for a custom routing accelerator.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListCustomRoutingEndpointGroupsResponse = z.infer<
  typeof ListCustomRoutingEndpointGroupsResponseSchema
>

export const ListCustomRoutingEndpointGroupsRequestSchema = z.object({
  ListenerArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the listener to list endpoint groups for.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The number of endpoint group objects that you want to return with this call. The default value is 10.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListCustomRoutingEndpointGroupsRequest = z.infer<
  typeof ListCustomRoutingEndpointGroupsRequestSchema
>

export const CustomRoutingListenersSchema = z.array(CustomRoutingListenerSchema)

export type CustomRoutingListeners = z.infer<typeof CustomRoutingListenersSchema>

export const ListCustomRoutingListenersResponseSchema = z.object({
  Listeners: z
    .intersection(
      CustomRoutingListenersSchema,
      z.any().meta({ description: 'The list of listeners for a custom routing accelerator.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListCustomRoutingListenersResponse = z.infer<
  typeof ListCustomRoutingListenersResponseSchema
>

export const ListCustomRoutingListenersRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the accelerator to list listeners for.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The number of listener objects that you want to return with this call. The default value is 10.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListCustomRoutingListenersRequest = z.infer<
  typeof ListCustomRoutingListenersRequestSchema
>

export const SocketAddressSchema = z
  .object({
    IpAddress: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The IP address for the socket address.' }),
      )
      .exactOptional(),
    Port: z
      .intersection(
        PortNumberSchema,
        z.any().meta({ description: 'The port for the socket address.' }),
      )
      .exactOptional(),
  })
  .meta({ description: 'An IP address/port combination.' })

export type SocketAddress = z.infer<typeof SocketAddressSchema>

export const CustomRoutingDestinationTrafficStateSchema = z.enum(['ALLOW', 'DENY'])

export type CustomRoutingDestinationTrafficState = z.infer<
  typeof CustomRoutingDestinationTrafficStateSchema
>

export const PortMappingSchema = z
  .object({
    AcceleratorPort: z
      .intersection(PortNumberSchema, z.any().meta({ description: 'The accelerator port.' }))
      .exactOptional(),
    EndpointGroupArn: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
      )
      .exactOptional(),
    EndpointId: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The IP address of the VPC subnet (the subnet ID).' }),
      )
      .exactOptional(),
    DestinationSocketAddress: z
      .intersection(
        SocketAddressSchema,
        z
          .any()
          .meta({
            description:
              'The EC2 instance IP address and port number in the virtual private cloud (VPC) subnet.',
          }),
      )
      .exactOptional(),
    Protocols: z
      .intersection(
        CustomRoutingProtocolsSchema,
        z.any().meta({ description: 'The protocols supported by the endpoint group.' }),
      )
      .exactOptional(),
    DestinationTrafficState: z
      .intersection(
        CustomRoutingDestinationTrafficStateSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not a port mapping destination can receive traffic. The value is either ALLOW, if traffic is allowed to the destination, or DENY, if traffic is not allowed to the destination.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Returns the ports and associated IP addresses and ports of Amazon EC2 instances in your virtual private cloud (VPC) subnets. Custom routing is a port mapping protocol in Global Accelerator that statically associates port ranges with VPC subnets, which allows Global Accelerator to route to specific instances and ports within one or more subnets. ',
  })

export type PortMapping = z.infer<typeof PortMappingSchema>

export const PortMappingsSchema = z.array(PortMappingSchema)

export type PortMappings = z.infer<typeof PortMappingsSchema>

export const ListCustomRoutingPortMappingsResponseSchema = z.object({
  PortMappings: z
    .intersection(
      PortMappingsSchema,
      z.any().meta({ description: 'The port mappings for a custom routing accelerator.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListCustomRoutingPortMappingsResponse = z.infer<
  typeof ListCustomRoutingPortMappingsResponseSchema
>

export const PortMappingsMaxResultsSchema = z.int().min(1).max(20000)

export type PortMappingsMaxResults = z.infer<typeof PortMappingsMaxResultsSchema>

export const ListCustomRoutingPortMappingsRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the accelerator to list the custom routing port mappings for.',
      }),
  ),
  EndpointGroupArn: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The Amazon Resource Name (ARN) of the endpoint group to list the custom routing port mappings for.',
        }),
    )
    .exactOptional(),
  MaxResults: z
    .intersection(
      PortMappingsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The number of destination port mappings that you want to return with this call. The default value is 10.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListCustomRoutingPortMappingsRequest = z.infer<
  typeof ListCustomRoutingPortMappingsRequestSchema
>

export const SocketAddressesSchema = z.array(SocketAddressSchema)

export type SocketAddresses = z.infer<typeof SocketAddressesSchema>

export const DestinationPortMappingSchema = z
  .object({
    AcceleratorArn: z
      .intersection(
        GenericStringSchema,
        z
          .any()
          .meta({
            description:
              'The Amazon Resource Name (ARN) of the custom routing accelerator that you have port mappings for.',
          }),
      )
      .exactOptional(),
    AcceleratorSocketAddresses: z
      .intersection(
        SocketAddressesSchema,
        z
          .any()
          .meta({
            description:
              'The IP address/port combinations (sockets) that map to a given destination socket address.',
          }),
      )
      .exactOptional(),
    EndpointGroupArn: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
      )
      .exactOptional(),
    EndpointId: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The ID for the virtual private cloud (VPC) subnet.' }),
      )
      .exactOptional(),
    EndpointGroupRegion: z
      .intersection(
        GenericStringSchema,
        z.any().meta({ description: 'The Amazon Web Services Region for the endpoint group.' }),
      )
      .exactOptional(),
    DestinationSocketAddress: z
      .intersection(
        SocketAddressSchema,
        z
          .any()
          .meta({
            description:
              'The endpoint IP address/port combination for traffic received on the accelerator socket address.',
          }),
      )
      .exactOptional(),
    IpAddressType: z
      .intersection(
        IpAddressTypeSchema,
        z
          .any()
          .meta({
            description:
              'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
          }),
      )
      .exactOptional(),
    DestinationTrafficState: z
      .intersection(
        CustomRoutingDestinationTrafficStateSchema,
        z
          .any()
          .meta({
            description:
              'Indicates whether or not a port mapping destination can receive traffic. The value is either ALLOW, if traffic is allowed to the destination, or DENY, if traffic is not allowed to the destination.',
          }),
      )
      .exactOptional(),
  })
  .meta({ description: 'The port mappings for a specified endpoint IP address (destination).' })

export type DestinationPortMapping = z.infer<typeof DestinationPortMappingSchema>

export const DestinationPortMappingsSchema = z.array(DestinationPortMappingSchema)

export type DestinationPortMappings = z.infer<typeof DestinationPortMappingsSchema>

export const ListCustomRoutingPortMappingsByDestinationResponseSchema = z.object({
  DestinationPortMappings: z
    .intersection(
      DestinationPortMappingsSchema,
      z
        .any()
        .meta({
          description:
            'The port mappings for the endpoint IP address that you specified in the request.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListCustomRoutingPortMappingsByDestinationResponse = z.infer<
  typeof ListCustomRoutingPortMappingsByDestinationResponseSchema
>

export const ListCustomRoutingPortMappingsByDestinationRequestSchema = z.object({
  EndpointId: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The ID for the virtual private cloud (VPC) subnet.' }),
  ),
  DestinationAddress: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The endpoint IP address in a virtual private cloud (VPC) subnet for which you want to receive back port mappings.',
      }),
  ),
  MaxResults: z
    .intersection(
      PortMappingsMaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The number of destination port mappings that you want to return with this call. The default value is 10.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListCustomRoutingPortMappingsByDestinationRequest = z.infer<
  typeof ListCustomRoutingPortMappingsByDestinationRequestSchema
>

export const EndpointNotFoundExceptionSchema = z.any()

export type EndpointNotFoundException = z.infer<typeof EndpointNotFoundExceptionSchema>

export const EndpointGroupsSchema = z.array(EndpointGroupSchema)

export type EndpointGroups = z.infer<typeof EndpointGroupsSchema>

export const ListEndpointGroupsResponseSchema = z.object({
  EndpointGroups: z
    .intersection(
      EndpointGroupsSchema,
      z.any().meta({ description: 'The list of the endpoint groups associated with a listener.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListEndpointGroupsResponse = z.infer<typeof ListEndpointGroupsResponseSchema>

export const ListEndpointGroupsRequestSchema = z.object({
  ListenerArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The number of endpoint group objects that you want to return with this call. The default value is 10.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListEndpointGroupsRequest = z.infer<typeof ListEndpointGroupsRequestSchema>

export const ListenersSchema = z.array(ListenerSchema)

export type Listeners = z.infer<typeof ListenersSchema>

export const ListListenersResponseSchema = z.object({
  Listeners: z
    .intersection(
      ListenersSchema,
      z.any().meta({ description: 'The list of listeners for an accelerator.' }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListListenersResponse = z.infer<typeof ListListenersResponseSchema>

export const ListListenersRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the accelerator for which you want to list listener objects.',
      }),
  ),
  MaxResults: z
    .intersection(
      MaxResultsSchema,
      z
        .any()
        .meta({
          description:
            'The number of listener objects that you want to return with this call. The default value is 10.',
        }),
    )
    .exactOptional(),
  NextToken: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
    )
    .exactOptional(),
})

export type ListListenersRequest = z.infer<typeof ListListenersRequestSchema>

export const ListTagsForResourceResponseSchema = z.object({
  Tags: z
    .intersection(
      TagsSchema,
      z.any().meta({ description: 'Root level tag for the Tags parameters.' }),
    )
    .exactOptional(),
})

export type ListTagsForResourceResponse = z.infer<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = z.string().min(1).max(1011)

export type ResourceArn = z.infer<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the accelerator to list tags for. An ARN uniquely identifies an accelerator.',
      }),
  ),
})

export type ListTagsForResourceRequest = z.infer<typeof ListTagsForResourceRequestSchema>

export const ProvisionByoipCidrResponseSchema = z.object({
  ByoipCidr: z
    .intersection(
      ByoipCidrSchema,
      z.any().meta({ description: 'Information about the address range.' }),
    )
    .exactOptional(),
})

export type ProvisionByoipCidrResponse = z.infer<typeof ProvisionByoipCidrResponseSchema>

export const CidrAuthorizationContextSchema = z
  .object({
    Message: z.intersection(
      GenericStringSchema,
      z
        .any()
        .meta({ description: 'The plain-text authorization message for the prefix and account.' }),
    ),
    Signature: z.intersection(
      GenericStringSchema,
      z.any().meta({ description: 'The signed authorization message for the prefix and account.' }),
    ),
  })
  .meta({
    description:
      '<p>Provides authorization for Amazon to bring a specific IP address range to a specific Amazon Web Services account using bring your own IP addresses (BYOIP). </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
  })

export type CidrAuthorizationContext = z.infer<typeof CidrAuthorizationContextSchema>

export const ProvisionByoipCidrRequestSchema = z.object({
  Cidr: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          "The public IPv4 address range, in CIDR notation. The most specific IP prefix that you can specify is /24. The address range cannot overlap with another address range that you've brought to this or another Region.",
      }),
  ),
  CidrAuthorizationContext: z.intersection(
    CidrAuthorizationContextSchema,
    z
      .any()
      .meta({
        description:
          'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP. ',
      }),
  ),
})

export type ProvisionByoipCidrRequest = z.infer<typeof ProvisionByoipCidrRequestSchema>

export const EndpointIdsSchema = z.array(GenericStringSchema)

export type EndpointIds = z.infer<typeof EndpointIdsSchema>

export const RemoveCustomRoutingEndpointsRequestSchema = z.object({
  EndpointIds: z.intersection(
    EndpointIdsSchema,
    z
      .any()
      .meta({
        description:
          'The IDs for the endpoints. For custom routing accelerators, endpoint IDs are the virtual private cloud (VPC) subnet IDs. ',
      }),
  ),
  EndpointGroupArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the endpoint group to remove endpoints from.',
      }),
  ),
})

export type RemoveCustomRoutingEndpointsRequest = z.infer<
  typeof RemoveCustomRoutingEndpointsRequestSchema
>

export const EndpointIdentifierSchema = z
  .object({
    EndpointId: z.intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>An ID for the endpoint. If the endpoint is a Network Load Balancer or Application Load Balancer, this is the Amazon Resource Name (ARN) of the resource. If the endpoint is an Elastic IP address, this is the Elastic IP address allocation ID. For Amazon EC2 instances, this is the EC2 instance ID. </p> <p>An Application Load Balancer can be either internal or internet-facing.</p>',
        }),
    ),
    ClientIPPreservationEnabled: z
      .intersection(
        GenericBooleanSchema,
        z
          .any()
          .meta({
            description:
              "<p>Indicates whether client IP address preservation is enabled for an endpoint. The value is true or false. </p> <p>If the value is set to true, the client's IP address is preserved in the <code>X-Forwarded-For</code> request header as traffic travels to applications on the endpoint fronted by the accelerator.</p>",
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'A complex type for an endpoint. Specifies information about the endpoint to remove from the endpoint group.',
  })

export type EndpointIdentifier = z.infer<typeof EndpointIdentifierSchema>

export const EndpointIdentifiersSchema = z.array(EndpointIdentifierSchema).min(1).max(10)

export type EndpointIdentifiers = z.infer<typeof EndpointIdentifiersSchema>

export const RemoveEndpointsRequestSchema = z.object({
  EndpointIdentifiers: z.intersection(
    EndpointIdentifiersSchema,
    z.any().meta({ description: 'The identifiers of the endpoints that you want to remove.' }),
  ),
  EndpointGroupArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
  ),
})

export type RemoveEndpointsRequest = z.infer<typeof RemoveEndpointsRequestSchema>

export const TagResourceResponseSchema = z.object({})

export type TagResourceResponse = z.infer<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Global Accelerator resource to add tags to. An ARN uniquely identifies a resource.',
      }),
  ),
  Tags: z.intersection(
    TagsSchema,
    z
      .any()
      .meta({
        description:
          'The tags to add to a resource. A tag consists of a key and a value that you define.',
      }),
  ),
})

export type TagResourceRequest = z.infer<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = z.object({})

export type UntagResourceResponse = z.infer<typeof UntagResourceResponseSchema>

export const TagKeysSchema = z.array(TagKeySchema).min(0).max(200)

export type TagKeys = z.infer<typeof TagKeysSchema>

export const UntagResourceRequestSchema = z.object({
  ResourceArn: z.intersection(
    ResourceArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Global Accelerator resource to remove tags from. An ARN uniquely identifies a resource.',
      }),
  ),
  TagKeys: z.intersection(
    TagKeysSchema,
    z
      .any()
      .meta({
        description: 'The tag key pairs that you want to remove from the specified resources.',
      }),
  ),
})

export type UntagResourceRequest = z.infer<typeof UntagResourceRequestSchema>

export const UpdateAcceleratorResponseSchema = z.object({
  Accelerator: z
    .intersection(
      AcceleratorSchema,
      z.any().meta({ description: 'Information about the updated accelerator.' }),
    )
    .exactOptional(),
})

export type UpdateAcceleratorResponse = z.infer<typeof UpdateAcceleratorResponseSchema>

export const UpdateAcceleratorRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the accelerator to update.' }),
  ),
  Name: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters, periods (.), or hyphens (-), and must not begin or end with a hyphen or period.',
        }),
    )
    .exactOptional(),
  IpAddressType: z
    .intersection(
      IpAddressTypeSchema,
      z
        .any()
        .meta({
          description:
            'The IP address type that an accelerator supports. For a standard accelerator, the value can be IPV4 or DUAL_STACK.',
        }),
    )
    .exactOptional(),
  Enabled: z
    .intersection(
      GenericBooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateAcceleratorRequest = z.infer<typeof UpdateAcceleratorRequestSchema>

export const UpdateAcceleratorAttributesResponseSchema = z.object({
  AcceleratorAttributes: z
    .intersection(
      AcceleratorAttributesSchema,
      z.any().meta({ description: 'Updated attributes for the accelerator.' }),
    )
    .exactOptional(),
})

export type UpdateAcceleratorAttributesResponse = z.infer<
  typeof UpdateAcceleratorAttributesResponseSchema
>

export const UpdateAcceleratorAttributesRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description: 'The Amazon Resource Name (ARN) of the accelerator that you want to update.',
      }),
  ),
  FlowLogsEnabled: z
    .intersection(
      GenericBooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Update whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow Logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  FlowLogsS3Bucket: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
        }),
    )
    .exactOptional(),
  FlowLogsS3Prefix: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Update the prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. </p> <p>If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>s3-bucket_name//AWSLogs/aws_account_id</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateAcceleratorAttributesRequest = z.infer<
  typeof UpdateAcceleratorAttributesRequestSchema
>

export const UpdateCustomRoutingAcceleratorResponseSchema = z.object({
  Accelerator: z
    .intersection(
      CustomRoutingAcceleratorSchema,
      z.any().meta({ description: 'Information about the updated custom routing accelerator.' }),
    )
    .exactOptional(),
})

export type UpdateCustomRoutingAcceleratorResponse = z.infer<
  typeof UpdateCustomRoutingAcceleratorResponseSchema
>

export const UpdateCustomRoutingAcceleratorRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the accelerator to update.' }),
  ),
  Name: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters, periods (.), or hyphens (-), and must not begin or end with a hyphen or period.',
        }),
    )
    .exactOptional(),
  IpAddressType: z
    .intersection(
      IpAddressTypeSchema,
      z
        .any()
        .meta({
          description:
            'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
        }),
    )
    .exactOptional(),
  Enabled: z
    .intersection(
      GenericBooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateCustomRoutingAcceleratorRequest = z.infer<
  typeof UpdateCustomRoutingAcceleratorRequestSchema
>

export const UpdateCustomRoutingAcceleratorAttributesResponseSchema = z.object({
  AcceleratorAttributes: z
    .intersection(
      CustomRoutingAcceleratorAttributesSchema,
      z.any().meta({ description: 'Updated custom routing accelerator.' }),
    )
    .exactOptional(),
})

export type UpdateCustomRoutingAcceleratorAttributesResponse = z.infer<
  typeof UpdateCustomRoutingAcceleratorAttributesResponseSchema
>

export const UpdateCustomRoutingAcceleratorAttributesRequestSchema = z.object({
  AcceleratorArn: z.intersection(
    GenericStringSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the custom routing accelerator to update attributes for.',
      }),
  ),
  FlowLogsEnabled: z
    .intersection(
      GenericBooleanSchema,
      z
        .any()
        .meta({
          description:
            '<p>Update whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
  FlowLogsS3Bucket: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
        }),
    )
    .exactOptional(),
  FlowLogsS3Prefix: z
    .intersection(
      GenericStringSchema,
      z
        .any()
        .meta({
          description:
            '<p>Update the prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. </p> <p>If you don’t specify a prefix, the flow logs are stored in the root of the bucket. If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>DOC-EXAMPLE-BUCKET//AWSLogs/aws_account_id</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateCustomRoutingAcceleratorAttributesRequest = z.infer<
  typeof UpdateCustomRoutingAcceleratorAttributesRequestSchema
>

export const UpdateCustomRoutingListenerResponseSchema = z.object({
  Listener: z
    .intersection(
      CustomRoutingListenerSchema,
      z
        .any()
        .meta({
          description: 'Information for the updated listener for a custom routing accelerator.',
        }),
    )
    .exactOptional(),
})

export type UpdateCustomRoutingListenerResponse = z.infer<
  typeof UpdateCustomRoutingListenerResponseSchema
>

export const UpdateCustomRoutingListenerRequestSchema = z.object({
  ListenerArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener to update.' }),
  ),
  PortRanges: z.intersection(
    PortRangesSchema,
    z
      .any()
      .meta({
        description:
          '<p>The updated port range to support for connections from clients to your accelerator. If you remove ports that are currently being used by a subnet endpoint, the call fails.</p> <p>Separately, you set port ranges for endpoints. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-custom-routing-endpoints.html">About endpoints for custom routing accelerators</a>.</p>',
      }),
  ),
})

export type UpdateCustomRoutingListenerRequest = z.infer<
  typeof UpdateCustomRoutingListenerRequestSchema
>

export const UpdateEndpointGroupResponseSchema = z.object({
  EndpointGroup: z
    .intersection(
      EndpointGroupSchema,
      z.any().meta({ description: 'The information about the endpoint group that was updated.' }),
    )
    .exactOptional(),
})

export type UpdateEndpointGroupResponse = z.infer<typeof UpdateEndpointGroupResponseSchema>

export const UpdateEndpointGroupRequestSchema = z.object({
  EndpointGroupArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
  ),
  EndpointConfigurations: z
    .intersection(
      EndpointConfigurationsSchema,
      z
        .any()
        .meta({
          description:
            'The list of endpoint objects. A resource must be valid and active when you add it as an endpoint.',
        }),
    )
    .exactOptional(),
  TrafficDialPercentage: z
    .intersection(
      TrafficDialPercentageSchema,
      z
        .any()
        .meta({
          description:
            '<p>The percentage of traffic to send to an Amazon Web Services Region. Additional traffic is distributed to other endpoint groups for this listener. </p> <p>Use this action to increase (dial up) or decrease (dial down) traffic to a specific Region. The percentage is applied to the traffic that would otherwise have been routed to the Region based on optimal routing.</p> <p>The default value is 100.</p>',
        }),
    )
    .exactOptional(),
  HealthCheckPort: z
    .intersection(
      HealthCheckPortSchema,
      z
        .any()
        .meta({
          description:
            'The port that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default port is the listener port that this endpoint group is associated with. If the listener port is a list of ports, Global Accelerator uses the first port in the list.',
        }),
    )
    .exactOptional(),
  HealthCheckProtocol: z
    .intersection(
      HealthCheckProtocolSchema,
      z
        .any()
        .meta({
          description:
            'The protocol that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default value is TCP.',
        }),
    )
    .exactOptional(),
  HealthCheckPath: z
    .intersection(
      HealthCheckPathSchema,
      z
        .any()
        .meta({
          description:
            'If the protocol is HTTP/S, then this specifies the path that is the destination for health check targets. The default value is slash (/).',
        }),
    )
    .exactOptional(),
  HealthCheckIntervalSeconds: z
    .intersection(
      HealthCheckIntervalSecondsSchema,
      z
        .any()
        .meta({
          description:
            'The time—10 seconds or 30 seconds—between each health check for an endpoint. The default value is 30.',
        }),
    )
    .exactOptional(),
  ThresholdCount: z
    .intersection(
      ThresholdCountSchema,
      z
        .any()
        .meta({
          description:
            'The number of consecutive health checks required to set the state of a healthy endpoint to unhealthy, or to set an unhealthy endpoint to healthy. The default value is 3.',
        }),
    )
    .exactOptional(),
  PortOverrides: z
    .intersection(
      PortOverridesSchema,
      z
        .any()
        .meta({
          description:
            '<p>Override specific listener ports used to route traffic to endpoints that are part of this endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateEndpointGroupRequest = z.infer<typeof UpdateEndpointGroupRequestSchema>

export const UpdateListenerResponseSchema = z.object({
  Listener: z
    .intersection(
      ListenerSchema,
      z.any().meta({ description: 'Information for the updated listener.' }),
    )
    .exactOptional(),
})

export type UpdateListenerResponse = z.infer<typeof UpdateListenerResponseSchema>

export const UpdateListenerRequestSchema = z.object({
  ListenerArn: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The Amazon Resource Name (ARN) of the listener to update.' }),
  ),
  PortRanges: z
    .intersection(
      PortRangesSchema,
      z
        .any()
        .meta({
          description:
            'The updated list of port ranges for the connections from clients to the accelerator.',
        }),
    )
    .exactOptional(),
  Protocol: z
    .intersection(
      ProtocolSchema,
      z
        .any()
        .meta({
          description: 'The updated protocol for the connections from clients to the accelerator.',
        }),
    )
    .exactOptional(),
  ClientAffinity: z
    .intersection(
      ClientAffinitySchema,
      z
        .any()
        .meta({
          description:
            '<p>Client affinity lets you direct all requests from a user to the same endpoint, if you have stateful applications, regardless of the port and protocol of the client request. Client affinity gives you control over whether to always route each client to the same specific endpoint.</p> <p>Global Accelerator uses a consistent-flow hashing algorithm to choose the optimal endpoint for a connection. If client affinity is <code>NONE</code>, Global Accelerator uses the "five-tuple" (5-tuple) properties—source IP address, source port, destination IP address, destination port, and protocol—to select the hash value, and then chooses the best endpoint. However, with this setting, if someone uses different ports to connect to Global Accelerator, their connections might not be always routed to the same endpoint because the hash value changes. </p> <p>If you want a given client to always be routed to the same endpoint, set client affinity to <code>SOURCE_IP</code> instead. When you use the <code>SOURCE_IP</code> setting, Global Accelerator uses the "two-tuple" (2-tuple) properties— source (client) IP address and destination IP address—to select the hash value.</p> <p>The default value is <code>NONE</code>.</p>',
        }),
    )
    .exactOptional(),
})

export type UpdateListenerRequest = z.infer<typeof UpdateListenerRequestSchema>

export const WithdrawByoipCidrResponseSchema = z.object({
  ByoipCidr: z
    .intersection(
      ByoipCidrSchema,
      z.any().meta({ description: 'Information about the address pool.' }),
    )
    .exactOptional(),
})

export type WithdrawByoipCidrResponse = z.infer<typeof WithdrawByoipCidrResponseSchema>

export const WithdrawByoipCidrRequestSchema = z.object({
  Cidr: z.intersection(
    GenericStringSchema,
    z.any().meta({ description: 'The address range, in CIDR notation.' }),
  ),
})

export type WithdrawByoipCidrRequest = z.infer<typeof WithdrawByoipCidrRequestSchema>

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

export const postXAmzTargetGlobalAcceleratorV20180706AddCustomRoutingEndpointsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.AddCustomRoutingEndpoints'),
    }),
    json: AddCustomRoutingEndpointsRequestSchema,
    response: AddCustomRoutingEndpointsResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706AddEndpointsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.AddEndpoints'),
  }),
  json: AddEndpointsRequestSchema,
  response: AddEndpointsResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706AdvertiseByoipCidrHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.AdvertiseByoipCidr'),
  }),
  json: AdvertiseByoipCidrRequestSchema,
  response: AdvertiseByoipCidrResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706AllowCustomRoutingTrafficHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.AllowCustomRoutingTraffic'),
    }),
    json: AllowCustomRoutingTrafficRequestSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706CreateAcceleratorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.CreateAccelerator'),
  }),
  json: CreateAcceleratorRequestSchema,
  response: CreateAcceleratorResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingAcceleratorHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.CreateCustomRoutingAccelerator'),
    }),
    json: CreateCustomRoutingAcceleratorRequestSchema,
    response: CreateCustomRoutingAcceleratorResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingEndpointGroupHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.CreateCustomRoutingEndpointGroup'),
    }),
    json: CreateCustomRoutingEndpointGroupRequestSchema,
    response: CreateCustomRoutingEndpointGroupResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706CreateCustomRoutingListenerHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.CreateCustomRoutingListener'),
    }),
    json: CreateCustomRoutingListenerRequestSchema,
    response: CreateCustomRoutingListenerResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706CreateEndpointGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.CreateEndpointGroup'),
  }),
  json: CreateEndpointGroupRequestSchema,
  response: CreateEndpointGroupResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706CreateListenerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.CreateListener'),
  }),
  json: CreateListenerRequestSchema,
  response: CreateListenerResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DeleteAcceleratorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.DeleteAccelerator'),
  }),
  json: DeleteAcceleratorRequestSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingAcceleratorHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.DeleteCustomRoutingAccelerator'),
    }),
    json: DeleteCustomRoutingAcceleratorRequestSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingEndpointGroupHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.DeleteCustomRoutingEndpointGroup'),
    }),
    json: DeleteCustomRoutingEndpointGroupRequestSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DeleteCustomRoutingListenerHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.DeleteCustomRoutingListener'),
    }),
    json: DeleteCustomRoutingListenerRequestSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DeleteEndpointGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.DeleteEndpointGroup'),
  }),
  json: DeleteEndpointGroupRequestSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DeleteListenerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.DeleteListener'),
  }),
  json: DeleteListenerRequestSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DenyCustomRoutingTrafficHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.DenyCustomRoutingTraffic'),
    }),
    json: DenyCustomRoutingTrafficRequestSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DeprovisionByoipCidrHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.DeprovisionByoipCidr'),
  }),
  json: DeprovisionByoipCidrRequestSchema,
  response: DeprovisionByoipCidrResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.DescribeAccelerator'),
  }),
  json: DescribeAcceleratorRequestSchema,
  response: DescribeAcceleratorResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DescribeAcceleratorAttributesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.DescribeAcceleratorAttributes'),
    }),
    json: DescribeAcceleratorAttributesRequestSchema,
    response: DescribeAcceleratorAttributesResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.DescribeCustomRoutingAccelerator'),
    }),
    json: DescribeCustomRoutingAcceleratorRequestSchema,
    response: DescribeCustomRoutingAcceleratorResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingAcceleratorAttributesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'GlobalAccelerator_V20180706.DescribeCustomRoutingAcceleratorAttributes',
      ),
    }),
    json: DescribeCustomRoutingAcceleratorAttributesRequestSchema,
    response: DescribeCustomRoutingAcceleratorAttributesResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingEndpointGroupHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.DescribeCustomRoutingEndpointGroup'),
    }),
    json: DescribeCustomRoutingEndpointGroupRequestSchema,
    response: DescribeCustomRoutingEndpointGroupResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DescribeCustomRoutingListenerHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.DescribeCustomRoutingListener'),
    }),
    json: DescribeCustomRoutingListenerRequestSchema,
    response: DescribeCustomRoutingListenerResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706DescribeEndpointGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.DescribeEndpointGroup'),
  }),
  json: DescribeEndpointGroupRequestSchema,
  response: DescribeEndpointGroupResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706DescribeListenerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.DescribeListener'),
  }),
  json: DescribeListenerRequestSchema,
  response: DescribeListenerResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706ListAcceleratorsHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.ListAccelerators'),
  }),
  json: ListAcceleratorsRequestSchema,
  response: ListAcceleratorsResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706ListByoipCidrsHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.ListByoipCidrs'),
  }),
  json: ListByoipCidrsRequestSchema,
  response: ListByoipCidrsResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingAcceleratorsHandler =
  defineHandler({
    query: z.object({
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
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.ListCustomRoutingAccelerators'),
    }),
    json: ListCustomRoutingAcceleratorsRequestSchema,
    response: ListCustomRoutingAcceleratorsResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingEndpointGroupsHandler =
  defineHandler({
    query: z.object({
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
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.ListCustomRoutingEndpointGroups'),
    }),
    json: ListCustomRoutingEndpointGroupsRequestSchema,
    response: ListCustomRoutingEndpointGroupsResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingListenersHandler =
  defineHandler({
    query: z.object({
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
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.ListCustomRoutingListeners'),
    }),
    json: ListCustomRoutingListenersRequestSchema,
    response: ListCustomRoutingListenersResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsHandler =
  defineHandler({
    query: z.object({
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
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.ListCustomRoutingPortMappings'),
    }),
    json: ListCustomRoutingPortMappingsRequestSchema,
    response: ListCustomRoutingPortMappingsResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706ListCustomRoutingPortMappingsByDestinationHandler =
  defineHandler({
    query: z.object({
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
      'x-amz-target': z.literal(
        'GlobalAccelerator_V20180706.ListCustomRoutingPortMappingsByDestination',
      ),
    }),
    json: ListCustomRoutingPortMappingsByDestinationRequestSchema,
    response: ListCustomRoutingPortMappingsByDestinationResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706ListEndpointGroupsHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.ListEndpointGroups'),
  }),
  json: ListEndpointGroupsRequestSchema,
  response: ListEndpointGroupsResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706ListListenersHandler = defineHandler({
  query: z.object({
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
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.ListListeners'),
  }),
  json: ListListenersRequestSchema,
  response: ListListenersResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706ListTagsForResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.ListTagsForResource'),
  }),
  json: ListTagsForResourceRequestSchema,
  response: ListTagsForResourceResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706ProvisionByoipCidrHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.ProvisionByoipCidr'),
  }),
  json: ProvisionByoipCidrRequestSchema,
  response: ProvisionByoipCidrResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706RemoveCustomRoutingEndpointsHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.RemoveCustomRoutingEndpoints'),
    }),
    json: RemoveCustomRoutingEndpointsRequestSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706RemoveEndpointsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.RemoveEndpoints'),
  }),
  json: RemoveEndpointsRequestSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706TagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.TagResource'),
  }),
  json: TagResourceRequestSchema,
  response: TagResourceResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706UntagResourceHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.UntagResource'),
  }),
  json: UntagResourceRequestSchema,
  response: UntagResourceResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.UpdateAccelerator'),
  }),
  json: UpdateAcceleratorRequestSchema,
  response: UpdateAcceleratorResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706UpdateAcceleratorAttributesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.UpdateAcceleratorAttributes'),
    }),
    json: UpdateAcceleratorAttributesRequestSchema,
    response: UpdateAcceleratorAttributesResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.UpdateCustomRoutingAccelerator'),
    }),
    json: UpdateCustomRoutingAcceleratorRequestSchema,
    response: UpdateCustomRoutingAcceleratorResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingAcceleratorAttributesHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal(
        'GlobalAccelerator_V20180706.UpdateCustomRoutingAcceleratorAttributes',
      ),
    }),
    json: UpdateCustomRoutingAcceleratorAttributesRequestSchema,
    response: UpdateCustomRoutingAcceleratorAttributesResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706UpdateCustomRoutingListenerHandler =
  defineHandler({
    header: z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('GlobalAccelerator_V20180706.UpdateCustomRoutingListener'),
    }),
    json: UpdateCustomRoutingListenerRequestSchema,
    response: UpdateCustomRoutingListenerResponseSchema,
  })

export const postXAmzTargetGlobalAcceleratorV20180706UpdateEndpointGroupHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.UpdateEndpointGroup'),
  }),
  json: UpdateEndpointGroupRequestSchema,
  response: UpdateEndpointGroupResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706UpdateListenerHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.UpdateListener'),
  }),
  json: UpdateListenerRequestSchema,
  response: UpdateListenerResponseSchema,
})

export const postXAmzTargetGlobalAcceleratorV20180706WithdrawByoipCidrHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
    'x-amz-target': z.literal('GlobalAccelerator_V20180706.WithdrawByoipCidr'),
  }),
  json: WithdrawByoipCidrRequestSchema,
  response: WithdrawByoipCidrResponseSchema,
})
