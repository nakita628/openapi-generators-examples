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

export const GenericStringSchema = Type.String({ ref: 'GenericString', maxLength: 255 })

export type GenericString = Static<typeof GenericStringSchema>

export const CustomRoutingEndpointDescriptionSchema = Type.Object(
  {
    EndpointId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomRoutingEndpointDescription',
    description:
      'A complex type for an endpoint for a custom routing accelerator. Each endpoint group can include one or more endpoints, which are virtual private cloud (VPC) subnets.',
  },
)

export type CustomRoutingEndpointDescription = Static<typeof CustomRoutingEndpointDescriptionSchema>

export const CustomRoutingEndpointDescriptionsSchema = Type.Array(
  CustomRoutingEndpointDescriptionSchema,
  { ref: 'CustomRoutingEndpointDescriptions' },
)

export type CustomRoutingEndpointDescriptions = Static<
  typeof CustomRoutingEndpointDescriptionsSchema
>

export const AddCustomRoutingEndpointsResponseSchema = Type.Object(
  {
    EndpointDescriptions: Type.Optional(
      Type.Intersect([
        CustomRoutingEndpointDescriptionsSchema,
        Type.Any({ description: 'The endpoint objects added to the custom routing accelerator.' }),
      ]),
    ),
    EndpointGroupArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the endpoint group for the custom routing endpoint.',
        }),
      ]),
    ),
  },
  { ref: 'AddCustomRoutingEndpointsResponse' },
)

export type AddCustomRoutingEndpointsResponse = Static<
  typeof AddCustomRoutingEndpointsResponseSchema
>

export const CustomRoutingEndpointConfigurationSchema = Type.Object(
  {
    EndpointId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID. ',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomRoutingEndpointConfiguration',
    description:
      'The list of endpoint objects. For custom routing, this is a list of virtual private cloud (VPC) subnet IDs.',
  },
)

export type CustomRoutingEndpointConfiguration = Static<
  typeof CustomRoutingEndpointConfigurationSchema
>

export const CustomRoutingEndpointConfigurationsSchema = Type.Array(
  CustomRoutingEndpointConfigurationSchema,
  { ref: 'CustomRoutingEndpointConfigurations', minItems: 1, maxItems: 20 },
)

export type CustomRoutingEndpointConfigurations = Static<
  typeof CustomRoutingEndpointConfigurationsSchema
>

export const AddCustomRoutingEndpointsRequestSchema = Type.Object(
  {
    EndpointConfigurations: Type.Intersect([
      CustomRoutingEndpointConfigurationsSchema,
      Type.Any({
        description: 'The list of endpoint objects to add to a custom routing accelerator.',
      }),
    ]),
    EndpointGroupArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the endpoint group for the custom routing endpoint.',
      }),
    ]),
  },
  { ref: 'AddCustomRoutingEndpointsRequest' },
)

export type AddCustomRoutingEndpointsRequest = Static<typeof AddCustomRoutingEndpointsRequestSchema>

export const EndpointAlreadyExistsExceptionSchema = Type.Any({
  ref: 'EndpointAlreadyExistsException',
})

export type EndpointAlreadyExistsException = Static<typeof EndpointAlreadyExistsExceptionSchema>

export const EndpointGroupNotFoundExceptionSchema = Type.Any({
  ref: 'EndpointGroupNotFoundException',
})

export type EndpointGroupNotFoundException = Static<typeof EndpointGroupNotFoundExceptionSchema>

export const InternalServiceErrorExceptionSchema = Type.Any({
  ref: 'InternalServiceErrorException',
})

export type InternalServiceErrorException = Static<typeof InternalServiceErrorExceptionSchema>

export const InvalidArgumentExceptionSchema = Type.Any({ ref: 'InvalidArgumentException' })

export type InvalidArgumentException = Static<typeof InvalidArgumentExceptionSchema>

export const LimitExceededExceptionSchema = Type.Any({ ref: 'LimitExceededException' })

export type LimitExceededException = Static<typeof LimitExceededExceptionSchema>

export const AccessDeniedExceptionSchema = Type.Any({ ref: 'AccessDeniedException' })

export type AccessDeniedException = Static<typeof AccessDeniedExceptionSchema>

export const ConflictExceptionSchema = Type.Any({ ref: 'ConflictException' })

export type ConflictException = Static<typeof ConflictExceptionSchema>

export const EndpointWeightSchema = Type.Integer({
  ref: 'EndpointWeight',
  minimum: 0,
  maximum: 255,
})

export type EndpointWeight = Static<typeof EndpointWeightSchema>

export const HealthStateSchema = Type.Union(
  [Type.Literal('INITIAL'), Type.Literal('HEALTHY'), Type.Literal('UNHEALTHY')],
  { ref: 'HealthState' },
)

export type HealthState = Static<typeof HealthStateSchema>

export const GenericBooleanSchema = Type.Boolean({ ref: 'GenericBoolean' })

export type GenericBoolean = Static<typeof GenericBooleanSchema>

export const EndpointDescriptionSchema = Type.Object(
  {
    EndpointId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>An ID for the endpoint. If the endpoint is a Network Load Balancer or Application Load Balancer, this is the Amazon Resource Name (ARN) of the resource. If the endpoint is an Elastic IP address, this is the Elastic IP address allocation ID. For Amazon EC2 instances, this is the EC2 instance ID. </p> <p>An Application Load Balancer can be either internal or internet-facing.</p>',
        }),
      ]),
    ),
    Weight: Type.Optional(
      Type.Intersect([
        EndpointWeightSchema,
        Type.Any({
          description:
            'The weight associated with the endpoint. When you add weights to endpoints, you configure Global Accelerator to route traffic based on proportions that you specify. For example, you might specify endpoint weights of 4, 5, 5, and 6 (sum=20). The result is that 4/20 of your traffic, on average, is routed to the first endpoint, 5/20 is routed both to the second and third endpoints, and 6/20 is routed to the last endpoint. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoints-endpoint-weights.html">Endpoint weights</a> in the <i>Global Accelerator Developer Guide</i>. ',
        }),
      ]),
    ),
    HealthState: Type.Optional(
      Type.Intersect([
        HealthStateSchema,
        Type.Any({ description: 'The health status of the endpoint.' }),
      ]),
    ),
    HealthReason: Type.Optional(
      Type.Intersect([GenericStringSchema, Type.Any({ description: 'Returns a null result.' })]),
    ),
    ClientIPPreservationEnabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether client IP address preservation is enabled for an endpoint. The value is true or false. The default value is true for new accelerators. </p> <p>If the value is set to true, the client\'s IP address is preserved in the <code>X-Forwarded-For</code> request header as traffic travels to applications on the endpoint fronted by the accelerator.</p> <p>Client IP address preservation is supported, in specific Amazon Web Services Regions, for endpoints that are Application Load Balancers and Amazon EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/preserve-client-ip-address.html"> Preserve client IP addresses in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointDescription',
    description:
      'A complex type for an endpoint. Each endpoint group can include one or more endpoints, such as load balancers.',
  },
)

export type EndpointDescription = Static<typeof EndpointDescriptionSchema>

export const EndpointDescriptionsSchema = Type.Array(EndpointDescriptionSchema, {
  ref: 'EndpointDescriptions',
})

export type EndpointDescriptions = Static<typeof EndpointDescriptionsSchema>

export const AddEndpointsResponseSchema = Type.Object(
  {
    EndpointDescriptions: Type.Optional(
      Type.Intersect([
        EndpointDescriptionsSchema,
        Type.Any({ description: 'The list of endpoint objects.' }),
      ]),
    ),
    EndpointGroupArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
      ]),
    ),
  },
  { ref: 'AddEndpointsResponse' },
)

export type AddEndpointsResponse = Static<typeof AddEndpointsResponseSchema>

export const EndpointConfigurationSchema = Type.Object(
  {
    EndpointId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>An ID for the endpoint. If the endpoint is a Network Load Balancer or Application Load Balancer, this is the Amazon Resource Name (ARN) of the resource. If the endpoint is an Elastic IP address, this is the Elastic IP address allocation ID. For Amazon EC2 instances, this is the EC2 instance ID. A resource must be valid and active when you add it as an endpoint.</p> <p>An Application Load Balancer can be either internal or internet-facing.</p>',
        }),
      ]),
    ),
    Weight: Type.Optional(
      Type.Intersect([
        EndpointWeightSchema,
        Type.Any({
          description:
            'The weight associated with the endpoint. When you add weights to endpoints, you configure Global Accelerator to route traffic based on proportions that you specify. For example, you might specify endpoint weights of 4, 5, 5, and 6 (sum=20). The result is that 4/20 of your traffic, on average, is routed to the first endpoint, 5/20 is routed both to the second and third endpoints, and 6/20 is routed to the last endpoint. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoints-endpoint-weights.html">Endpoint weights</a> in the <i>Global Accelerator Developer Guide</i>.',
        }),
      ]),
    ),
    ClientIPPreservationEnabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether client IP address preservation is enabled for an endpoint. The value is true or false. The default value is true for new accelerators. </p> <p>If the value is set to true, the client\'s IP address is preserved in the <code>X-Forwarded-For</code> request header as traffic travels to applications on the endpoint fronted by the accelerator.</p> <p>Client IP address preservation is supported, in specific Amazon Web Services Regions, for endpoints that are Application Load Balancers and Amazon EC2 instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/preserve-client-ip-address.html"> Preserve client IP addresses in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointConfiguration',
    description:
      'A complex type for endpoints. A resource must be valid and active when you add it as an endpoint.',
  },
)

export type EndpointConfiguration = Static<typeof EndpointConfigurationSchema>

export const EndpointConfigurationsSchema = Type.Array(EndpointConfigurationSchema, {
  ref: 'EndpointConfigurations',
  minItems: 0,
  maxItems: 10,
})

export type EndpointConfigurations = Static<typeof EndpointConfigurationsSchema>

export const AddEndpointsRequestSchema = Type.Object(
  {
    EndpointConfigurations: Type.Intersect([
      EndpointConfigurationsSchema,
      Type.Any({ description: 'The list of endpoint objects.' }),
    ]),
    EndpointGroupArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
    ]),
  },
  { ref: 'AddEndpointsRequest' },
)

export type AddEndpointsRequest = Static<typeof AddEndpointsRequestSchema>

export const TransactionInProgressExceptionSchema = Type.Any({
  ref: 'TransactionInProgressException',
})

export type TransactionInProgressException = Static<typeof TransactionInProgressExceptionSchema>

export const ByoipCidrStateSchema = Type.Union(
  [
    Type.Literal('PENDING_PROVISIONING'),
    Type.Literal('READY'),
    Type.Literal('PENDING_ADVERTISING'),
    Type.Literal('ADVERTISING'),
    Type.Literal('PENDING_WITHDRAWING'),
    Type.Literal('PENDING_DEPROVISIONING'),
    Type.Literal('DEPROVISIONED'),
    Type.Literal('FAILED_PROVISION'),
    Type.Literal('FAILED_ADVERTISING'),
    Type.Literal('FAILED_WITHDRAW'),
    Type.Literal('FAILED_DEPROVISION'),
  ],
  { ref: 'ByoipCidrState' },
)

export type ByoipCidrState = Static<typeof ByoipCidrStateSchema>

export const TimestampSchema = Type.String({ ref: 'Timestamp', format: 'date-time' })

export type Timestamp = Static<typeof TimestampSchema>

export const ByoipCidrEventSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A string that contains an <code>Event</code> message describing changes that you make in the status of an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
        }),
      ]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp for when you make a status change for an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
        }),
      ]),
    ),
  },
  {
    ref: 'ByoipCidrEvent',
    description:
      'A complex type that contains a <code>Message</code> and a <code>Timestamp</code> value for changes that you make in the status of an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
  },
)

export type ByoipCidrEvent = Static<typeof ByoipCidrEventSchema>

export const ByoipCidrEventsSchema = Type.Array(ByoipCidrEventSchema, { ref: 'ByoipCidrEvents' })

export type ByoipCidrEvents = Static<typeof ByoipCidrEventsSchema>

export const ByoipCidrSchema = Type.Object(
  {
    Cidr: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The address range, in CIDR notation.' }),
      ]),
    ),
    State: Type.Optional(
      Type.Intersect([
        ByoipCidrStateSchema,
        Type.Any({ description: 'The state of the address pool.' }),
      ]),
    ),
    Events: Type.Optional(
      Type.Intersect([
        ByoipCidrEventsSchema,
        Type.Any({
          description:
            'A history of status changes for an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
        }),
      ]),
    ),
  },
  {
    ref: 'ByoipCidr',
    description:
      '<p>Information about an IP address range that is provisioned for use with your Amazon Web Services resources through bring your own IP address (BYOIP).</p> <p>The following describes each BYOIP <code>State</code> that your IP address range can be in.</p> <ul> <li> <p> <b>PENDING_PROVISIONING</b> — You’ve submitted a request to provision an IP address range but it is not yet provisioned with Global Accelerator.</p> </li> <li> <p> <b>READY</b> — The address range is provisioned with Global Accelerator and can be advertised.</p> </li> <li> <p> <b>PENDING_ADVERTISING</b> — You’ve submitted a request for Global Accelerator to advertise an address range but it is not yet being advertised.</p> </li> <li> <p> <b>ADVERTISING</b> — The address range is being advertised by Global Accelerator.</p> </li> <li> <p> <b>PENDING_WITHDRAWING</b> — You’ve submitted a request to withdraw an address range from being advertised but it is still being advertised by Global Accelerator.</p> </li> <li> <p> <b>PENDING_DEPROVISIONING</b> — You’ve submitted a request to deprovision an address range from Global Accelerator but it is still provisioned.</p> </li> <li> <p> <b>DEPROVISIONED</b> — The address range is deprovisioned from Global Accelerator.</p> </li> <li> <p> <b>FAILED_PROVISION </b> — The request to provision the address range from Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_ADVERTISING</b> — The request for Global Accelerator to advertise the address range was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_WITHDRAW</b> — The request to withdraw the address range from advertising by Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_DEPROVISION </b> — The request to deprovision the address range from Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> </ul>',
  },
)

export type ByoipCidr = Static<typeof ByoipCidrSchema>

export const AdvertiseByoipCidrResponseSchema = Type.Object(
  {
    ByoipCidr: Type.Optional(
      Type.Intersect([
        ByoipCidrSchema,
        Type.Any({ description: 'Information about the address range.' }),
      ]),
    ),
  },
  { ref: 'AdvertiseByoipCidrResponse' },
)

export type AdvertiseByoipCidrResponse = Static<typeof AdvertiseByoipCidrResponseSchema>

export const AdvertiseByoipCidrRequestSchema = Type.Object(
  {
    Cidr: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          "The address range, in CIDR notation. This must be the exact range that you provisioned. You can't advertise only a portion of the provisioned range.",
      }),
    ]),
  },
  { ref: 'AdvertiseByoipCidrRequest' },
)

export type AdvertiseByoipCidrRequest = Static<typeof AdvertiseByoipCidrRequestSchema>

export const ByoipCidrNotFoundExceptionSchema = Type.Any({ ref: 'ByoipCidrNotFoundException' })

export type ByoipCidrNotFoundException = Static<typeof ByoipCidrNotFoundExceptionSchema>

export const IncorrectCidrStateExceptionSchema = Type.Any({ ref: 'IncorrectCidrStateException' })

export type IncorrectCidrStateException = Static<typeof IncorrectCidrStateExceptionSchema>

export const IpAddressSchema = Type.String({ ref: 'IpAddress', maxLength: 45 })

export type IpAddress = Static<typeof IpAddressSchema>

export const DestinationAddressesSchema = Type.Array(IpAddressSchema, {
  ref: 'DestinationAddresses',
  maxItems: 100,
})

export type DestinationAddresses = Static<typeof DestinationAddressesSchema>

export const PortNumberSchema = Type.Integer({ ref: 'PortNumber', minimum: 1, maximum: 65535 })

export type PortNumber = Static<typeof PortNumberSchema>

export const DestinationPortsSchema = Type.Array(PortNumberSchema, {
  ref: 'DestinationPorts',
  maxItems: 100,
})

export type DestinationPorts = Static<typeof DestinationPortsSchema>

export const AllowCustomRoutingTrafficRequestSchema = Type.Object(
  {
    EndpointGroupArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
    ]),
    EndpointId: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID.',
      }),
    ]),
    DestinationAddresses: Type.Optional(
      Type.Intersect([
        DestinationAddressesSchema,
        Type.Any({
          description:
            '<p>A list of specific Amazon EC2 instance IP addresses (destination addresses) in a subnet that you want to allow to receive traffic. The IP addresses must be a subset of the IP addresses that you specified for the endpoint group.</p> <p> <code>DestinationAddresses</code> is required if <code>AllowAllTrafficToEndpoint</code> is <code>FALSE</code> or is not specified.</p>',
        }),
      ]),
    ),
    DestinationPorts: Type.Optional(
      Type.Intersect([
        DestinationPortsSchema,
        Type.Any({
          description:
            'A list of specific Amazon EC2 instance ports (destination ports) that you want to allow to receive traffic.',
        }),
      ]),
    ),
    AllowAllTrafficToEndpoint: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether all destination IP addresses and ports for a specified VPC subnet endpoint can receive traffic from a custom routing accelerator. The value is TRUE or FALSE. </p> <p>When set to TRUE, <i>all</i> destinations in the custom routing VPC subnet can receive traffic. Note that you cannot specify destination IP addresses and ports when the value is set to TRUE.</p> <p>When set to FALSE (or not specified), you <i>must</i> specify a list of destination IP addresses that are allowed to receive traffic. A list of ports is optional. If you don't specify a list of ports, the ports that can accept traffic is the same as the ports configured for the endpoint group.</p> <p>The default value is FALSE.</p>",
        }),
      ]),
    ),
  },
  { ref: 'AllowCustomRoutingTrafficRequest' },
)

export type AllowCustomRoutingTrafficRequest = Static<typeof AllowCustomRoutingTrafficRequestSchema>

export const IpAddressTypeSchema = Type.Union([Type.Literal('IPV4'), Type.Literal('DUAL_STACK')], {
  ref: 'IpAddressType',
})

export type IpAddressType = Static<typeof IpAddressTypeSchema>

export const IpAddressesSchema = Type.Array(IpAddressSchema, {
  ref: 'IpAddresses',
  minItems: 0,
  maxItems: 2,
})

export type IpAddresses = Static<typeof IpAddressesSchema>

export const IpAddressFamilySchema = Type.Union([Type.Literal('IPv4'), Type.Literal('IPv6')], {
  ref: 'IpAddressFamily',
})

export type IpAddressFamily = Static<typeof IpAddressFamilySchema>

export const IpSetSchema = Type.Object(
  {
    IpFamily: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'IpFamily is deprecated and has been replaced by IpAddressFamily.IpFamily has been replaced by IpAddressFamily',
          deprecated: true,
        }),
      ]),
    ),
    IpAddresses: Type.Optional(
      Type.Intersect([
        IpAddressesSchema,
        Type.Any({
          description:
            'The array of IP addresses in the IP address set. An IP address set can have a maximum of two IP addresses.',
        }),
      ]),
    ),
    IpAddressFamily: Type.Optional(
      Type.Intersect([
        IpAddressFamilySchema,
        Type.Any({ description: 'The types of IP addresses included in this IP set. ' }),
      ]),
    ),
  },
  { ref: 'IpSet', description: 'A complex type for the set of IP addresses for an accelerator.' },
)

export type IpSet = Static<typeof IpSetSchema>

export const IpSetsSchema = Type.Array(IpSetSchema, { ref: 'IpSets' })

export type IpSets = Static<typeof IpSetsSchema>

export const AcceleratorStatusSchema = Type.Union(
  [Type.Literal('DEPLOYED'), Type.Literal('IN_PROGRESS')],
  { ref: 'AcceleratorStatus' },
)

export type AcceleratorStatus = Static<typeof AcceleratorStatusSchema>

export const AcceleratorEventSchema = Type.Object(
  {
    Message: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'A string that contains an <code>Event</code> message describing changes or errors when you update an accelerator in Global Accelerator from IPv4 to dual-stack, or dual-stack to IPv4.',
        }),
      ]),
    ),
    Timestamp: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({
          description:
            'A timestamp for when you update an accelerator in Global Accelerator from IPv4 to dual-stack, or dual-stack to IPv4.',
        }),
      ]),
    ),
  },
  {
    ref: 'AcceleratorEvent',
    description:
      'A complex type that contains a <code>Timestamp</code> value and <code>Message</code> for changes that you make to an accelerator in Global Accelerator. Messages stored here provide progress or error information when you update an accelerator from IPv4 to dual-stack, or from dual-stack to IPv4. Global Accelerator stores a maximum of ten event messages. ',
  },
)

export type AcceleratorEvent = Static<typeof AcceleratorEventSchema>

export const AcceleratorEventsSchema = Type.Array(AcceleratorEventSchema, {
  ref: 'AcceleratorEvents',
})

export type AcceleratorEvents = Static<typeof AcceleratorEventsSchema>

export const AcceleratorSchema = Type.Object(
  {
    AcceleratorArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the accelerator.' }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The name of the accelerator. The name must contain only alphanumeric characters or hyphens (-), and must not begin or end with a hyphen.',
        }),
      ]),
    ),
    IpAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            'The IP address type that an accelerator supports. For a standard accelerator, the value can be IPV4 or DUAL_STACK.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether the accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, accelerator can be deleted.</p>',
        }),
      ]),
    ),
    IpSets: Type.Optional(
      Type.Intersect([
        IpSetsSchema,
        Type.Any({
          description:
            'The static IP addresses that Global Accelerator associates with the accelerator.',
        }),
      ]),
    ),
    DnsName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>The Domain Name System (DNS) name that Global Accelerator creates that points to an accelerator\'s static IPv4 addresses.</p> <p>The naming convention for the DNS name for an accelerator is the following: A lowercase letter a, followed by a 16-bit random hex string, followed by .awsglobalaccelerator.com. For example: a1234567890abcdef.awsglobalaccelerator.com.</p> <p>If you have a dual-stack accelerator, you also have a second DNS name, <code>DualStackDnsName</code>, that points to both the A record and the AAAA record for all four static addresses for the accelerator: two IPv4 addresses and two IPv6 addresses.</p> <p>For more information about the default DNS name, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/dns-addressing-custom-domains.dns-addressing.html"> Support for DNS addressing in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        AcceleratorStatusSchema,
        Type.Any({ description: 'Describes the deployment status of the accelerator.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the accelerator was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the accelerator was last modified.' }),
      ]),
    ),
    DualStackDnsName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>The Domain Name System (DNS) name that Global Accelerator creates that points to a dual-stack accelerator\'s four static IP addresses: two IPv4 addresses and two IPv6 addresses.</p> <p>The naming convention for the dual-stack DNS name is the following: A lowercase letter a, followed by a 16-bit random hex string, followed by .dualstack.awsglobalaccelerator.com. For example: a1234567890abcdef.dualstack.awsglobalaccelerator.com.</p> <p>Note: Global Accelerator also assigns a default DNS name, <code>DnsName</code>, to your accelerator that points just to the static IPv4 addresses. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-accelerators.html#about-accelerators.dns-addressing"> Support for DNS addressing in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Events: Type.Optional(
      Type.Intersect([
        AcceleratorEventsSchema,
        Type.Any({
          description:
            'A history of changes that you make to an accelerator in Global Accelerator.',
        }),
      ]),
    ),
  },
  {
    ref: 'Accelerator',
    description:
      'An accelerator is a complex type that includes one or more listeners that process inbound connections and then direct traffic to one or more endpoint groups, each of which includes endpoints, such as load balancers.',
  },
)

export type Accelerator = Static<typeof AcceleratorSchema>

export const CreateAcceleratorResponseSchema = Type.Object(
  {
    Accelerator: Type.Optional(
      Type.Intersect([
        AcceleratorSchema,
        Type.Any({
          description:
            'The accelerator that is created by specifying a listener and the supported IP address types.',
        }),
      ]),
    ),
  },
  { ref: 'CreateAcceleratorResponse' },
)

export type CreateAcceleratorResponse = Static<typeof CreateAcceleratorResponseSchema>

export const IdempotencyTokenSchema = Type.String({ ref: 'IdempotencyToken', maxLength: 255 })

export type IdempotencyToken = Static<typeof IdempotencyTokenSchema>

export const TagKeySchema = Type.String({ ref: 'TagKey', minLength: 1, maxLength: 128 })

export type TagKey = Static<typeof TagKeySchema>

export const TagValueSchema = Type.String({ ref: 'TagValue', minLength: 0, maxLength: 256 })

export type TagValue = Static<typeof TagValueSchema>

export const TagSchema = Type.Object(
  {
    Key: Type.Intersect([
      TagKeySchema,
      Type.Any({ description: 'A string that contains a <code>Tag</code> key.' }),
    ]),
    Value: Type.Intersect([
      TagValueSchema,
      Type.Any({ description: 'A string that contains a <code>Tag</code> value.' }),
    ]),
  },
  {
    ref: 'Tag',
    description: 'A complex type that contains a <code>Tag</code> key and <code>Tag</code> value.',
  },
)

export type Tag = Static<typeof TagSchema>

export const TagsSchema = Type.Array(TagSchema, { ref: 'Tags' })

export type Tags = Static<typeof TagsSchema>

export const CreateAcceleratorRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The name of the accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters, periods (.), or hyphens (-), and must not begin or end with a hyphen or period.',
      }),
    ]),
    IpAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            'The IP address type that an accelerator supports. For a standard accelerator, the value can be IPV4 or DUAL_STACK.',
        }),
      ]),
    ),
    IpAddresses: Type.Optional(
      Type.Intersect([
        IpAddressesSchema,
        Type.Any({
          description:
            "<p>Optionally, if you've added your own IP address pool to Global Accelerator (BYOIP), you can choose an IPv4 address from your own pool to use for the accelerator's static IPv4 address when you create an accelerator. </p> <p>After you bring an address range to Amazon Web Services, it appears in your account as an address pool. When you create an accelerator, you can assign one IPv4 address from your range to it. Global Accelerator assigns you a second static IPv4 address from an Amazon IP address range. If you bring two IPv4 address ranges to Amazon Web Services, you can assign one IPv4 address from each range to your accelerator. This restriction is because Global Accelerator assigns each address range to a different network zone, for high availability.</p> <p>You can specify one or two addresses, separated by a space. Do not include the /32 suffix.</p> <p>Note that you can't update IP addresses for an existing accelerator. To change them, you must create a new accelerator with the new addresses.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html\">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>",
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, an accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
        }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of an accelerator.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>Create tags for an accelerator.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/tagging-in-global-accelerator.html">Tagging in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateAcceleratorRequest' },
)

export type CreateAcceleratorRequest = Static<typeof CreateAcceleratorRequestSchema>

export const CustomRoutingAcceleratorStatusSchema = Type.Union(
  [Type.Literal('DEPLOYED'), Type.Literal('IN_PROGRESS')],
  { ref: 'CustomRoutingAcceleratorStatus' },
)

export type CustomRoutingAcceleratorStatus = Static<typeof CustomRoutingAcceleratorStatusSchema>

export const CustomRoutingAcceleratorSchema = Type.Object(
  {
    AcceleratorArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The Amazon Resource Name (ARN) of the custom routing accelerator.',
        }),
      ]),
    ),
    Name: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The name of the accelerator. The name must contain only alphanumeric characters or hyphens (-), and must not begin or end with a hyphen.',
        }),
      ]),
    ),
    IpAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether the accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, accelerator can be deleted.</p>',
        }),
      ]),
    ),
    IpSets: Type.Optional(
      Type.Intersect([
        IpSetsSchema,
        Type.Any({
          description:
            'The static IP addresses that Global Accelerator associates with the accelerator.',
        }),
      ]),
    ),
    DnsName: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>The Domain Name System (DNS) name that Global Accelerator creates that points to an accelerator\'s static IPv4 addresses. </p> <p>The naming convention for the DNS name is the following: A lowercase letter a, followed by a 16-bit random hex string, followed by .awsglobalaccelerator.com. For example: a1234567890abcdef.awsglobalaccelerator.com.</p> <p>If you have a dual-stack accelerator, you also have a second DNS name, <code>DualStackDnsName</code>, that points to both the A record and the AAAA record for all four static addresses for the accelerator: two IPv4 addresses and two IPv6 addresses.</p> <p>For more information about the default DNS name, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/dns-addressing-custom-domains.dns-addressing.html"> Support for DNS addressing in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
    Status: Type.Optional(
      Type.Intersect([
        CustomRoutingAcceleratorStatusSchema,
        Type.Any({ description: 'Describes the deployment status of the accelerator.' }),
      ]),
    ),
    CreatedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the accelerator was created.' }),
      ]),
    ),
    LastModifiedTime: Type.Optional(
      Type.Intersect([
        TimestampSchema,
        Type.Any({ description: 'The date and time that the accelerator was last modified.' }),
      ]),
    ),
  },
  { ref: 'CustomRoutingAccelerator', description: 'Attributes of a custom routing accelerator.' },
)

export type CustomRoutingAccelerator = Static<typeof CustomRoutingAcceleratorSchema>

export const CreateCustomRoutingAcceleratorResponseSchema = Type.Object(
  {
    Accelerator: Type.Optional(
      Type.Intersect([
        CustomRoutingAcceleratorSchema,
        Type.Any({ description: 'The accelerator that is created.' }),
      ]),
    ),
  },
  { ref: 'CreateCustomRoutingAcceleratorResponse' },
)

export type CreateCustomRoutingAcceleratorResponse = Static<
  typeof CreateCustomRoutingAcceleratorResponseSchema
>

export const CreateCustomRoutingAcceleratorRequestSchema = Type.Object(
  {
    Name: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The name of a custom routing accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters or hyphens (-), and must not begin or end with a hyphen.',
      }),
    ]),
    IpAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
        }),
      ]),
    ),
    IpAddresses: Type.Optional(
      Type.Intersect([
        IpAddressesSchema,
        Type.Any({
          description:
            "<p>Optionally, if you've added your own IP address pool to Global Accelerator (BYOIP), you can choose an IPv4 address from your own pool to use for the accelerator's static IPv4 address when you create an accelerator. </p> <p>After you bring an address range to Amazon Web Services, it appears in your account as an address pool. When you create an accelerator, you can assign one IPv4 address from your range to it. Global Accelerator assigns you a second static IPv4 address from an Amazon IP address range. If you bring two IPv4 address ranges to Amazon Web Services, you can assign one IPv4 address from each range to your accelerator. This restriction is because Global Accelerator assigns each address range to a different network zone, for high availability.</p> <p>You can specify one or two addresses, separated by a space. Do not include the /32 suffix.</p> <p>Note that you can't update IP addresses for an existing accelerator. To change them, you must create a new accelerator with the new addresses.</p> <p>For more information, see <a href=\"https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html\">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>",
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, an accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
        }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
      }),
    ]),
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({
          description:
            '<p>Create tags for an accelerator.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/tagging-in-global-accelerator.html">Tagging in Global Accelerator</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateCustomRoutingAcceleratorRequest' },
)

export type CreateCustomRoutingAcceleratorRequest = Static<
  typeof CreateCustomRoutingAcceleratorRequestSchema
>

export const ProtocolSchema = Type.Union([Type.Literal('TCP'), Type.Literal('UDP')], {
  ref: 'Protocol',
})

export type Protocol = Static<typeof ProtocolSchema>

export const ProtocolsSchema = Type.Array(ProtocolSchema, { ref: 'Protocols' })

export type Protocols = Static<typeof ProtocolsSchema>

export const CustomRoutingDestinationDescriptionSchema = Type.Object(
  {
    FromPort: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({
          description:
            'The first port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
        }),
      ]),
    ),
    ToPort: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({
          description:
            'The last port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
        }),
      ]),
    ),
    Protocols: Type.Optional(
      Type.Intersect([
        ProtocolsSchema,
        Type.Any({
          description:
            'The protocol for the endpoint group that is associated with a custom routing accelerator. The protocol can be either TCP or UDP.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomRoutingDestinationDescription',
    description:
      'For a custom routing accelerator, describes the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
  },
)

export type CustomRoutingDestinationDescription = Static<
  typeof CustomRoutingDestinationDescriptionSchema
>

export const CustomRoutingDestinationDescriptionsSchema = Type.Array(
  CustomRoutingDestinationDescriptionSchema,
  { ref: 'CustomRoutingDestinationDescriptions' },
)

export type CustomRoutingDestinationDescriptions = Static<
  typeof CustomRoutingDestinationDescriptionsSchema
>

export const CustomRoutingEndpointGroupSchema = Type.Object(
  {
    EndpointGroupArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
      ]),
    ),
    EndpointGroupRegion: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The Amazon Web Services Region where the endpoint group is located.',
        }),
      ]),
    ),
    DestinationDescriptions: Type.Optional(
      Type.Intersect([
        CustomRoutingDestinationDescriptionsSchema,
        Type.Any({
          description:
            'For a custom routing accelerator, describes the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
        }),
      ]),
    ),
    EndpointDescriptions: Type.Optional(
      Type.Intersect([
        CustomRoutingEndpointDescriptionsSchema,
        Type.Any({
          description:
            'For a custom routing accelerator, describes the endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomRoutingEndpointGroup',
    description:
      'A complex type for the endpoint group for a custom routing accelerator. An Amazon Web Services Region can have only one endpoint group for a specific listener. ',
  },
)

export type CustomRoutingEndpointGroup = Static<typeof CustomRoutingEndpointGroupSchema>

export const CreateCustomRoutingEndpointGroupResponseSchema = Type.Object(
  {
    EndpointGroup: Type.Optional(
      Type.Intersect([
        CustomRoutingEndpointGroupSchema,
        Type.Any({
          description:
            'The information about the endpoint group created for a custom routing accelerator.',
        }),
      ]),
    ),
  },
  { ref: 'CreateCustomRoutingEndpointGroupResponse' },
)

export type CreateCustomRoutingEndpointGroupResponse = Static<
  typeof CreateCustomRoutingEndpointGroupResponseSchema
>

export const CustomRoutingProtocolSchema = Type.Union([Type.Literal('TCP'), Type.Literal('UDP')], {
  ref: 'CustomRoutingProtocol',
})

export type CustomRoutingProtocol = Static<typeof CustomRoutingProtocolSchema>

export const CustomRoutingProtocolsSchema = Type.Array(CustomRoutingProtocolSchema, {
  ref: 'CustomRoutingProtocols',
  minItems: 1,
  maxItems: 2,
})

export type CustomRoutingProtocols = Static<typeof CustomRoutingProtocolsSchema>

export const CustomRoutingDestinationConfigurationSchema = Type.Object(
  {
    FromPort: Type.Intersect([
      PortNumberSchema,
      Type.Any({
        description:
          'The first port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
      }),
    ]),
    ToPort: Type.Intersect([
      PortNumberSchema,
      Type.Any({
        description:
          'The last port, inclusive, in the range of ports for the endpoint group that is associated with a custom routing accelerator.',
      }),
    ]),
    Protocols: Type.Intersect([
      CustomRoutingProtocolsSchema,
      Type.Any({
        description:
          'The protocol for the endpoint group that is associated with a custom routing accelerator. The protocol can be either TCP or UDP.',
      }),
    ]),
  },
  {
    ref: 'CustomRoutingDestinationConfiguration',
    description:
      'For a custom routing accelerator, sets the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
  },
)

export type CustomRoutingDestinationConfiguration = Static<
  typeof CustomRoutingDestinationConfigurationSchema
>

export const CustomRoutingDestinationConfigurationsSchema = Type.Array(
  CustomRoutingDestinationConfigurationSchema,
  { ref: 'CustomRoutingDestinationConfigurations', minItems: 1, maxItems: 100 },
)

export type CustomRoutingDestinationConfigurations = Static<
  typeof CustomRoutingDestinationConfigurationsSchema
>

export const CreateCustomRoutingEndpointGroupRequestSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the listener for a custom routing endpoint.',
      }),
    ]),
    EndpointGroupRegion: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The Amazon Web Services Region where the endpoint group is located. A listener can have only one endpoint group in a specific Region.',
      }),
    ]),
    DestinationConfigurations: Type.Intersect([
      CustomRoutingDestinationConfigurationsSchema,
      Type.Any({
        description:
          'Sets the port range and protocol for all endpoints (virtual private cloud subnets) in a custom routing endpoint group to accept client traffic on.',
      }),
    ]),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
      }),
    ]),
  },
  { ref: 'CreateCustomRoutingEndpointGroupRequest' },
)

export type CreateCustomRoutingEndpointGroupRequest = Static<
  typeof CreateCustomRoutingEndpointGroupRequestSchema
>

export const AcceleratorNotFoundExceptionSchema = Type.Any({ ref: 'AcceleratorNotFoundException' })

export type AcceleratorNotFoundException = Static<typeof AcceleratorNotFoundExceptionSchema>

export const EndpointGroupAlreadyExistsExceptionSchema = Type.Any({
  ref: 'EndpointGroupAlreadyExistsException',
})

export type EndpointGroupAlreadyExistsException = Static<
  typeof EndpointGroupAlreadyExistsExceptionSchema
>

export const ListenerNotFoundExceptionSchema = Type.Any({ ref: 'ListenerNotFoundException' })

export type ListenerNotFoundException = Static<typeof ListenerNotFoundExceptionSchema>

export const InvalidPortRangeExceptionSchema = Type.Any({ ref: 'InvalidPortRangeException' })

export type InvalidPortRangeException = Static<typeof InvalidPortRangeExceptionSchema>

export const PortRangeSchema = Type.Object(
  {
    FromPort: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({ description: 'The first port in the range of ports, inclusive.' }),
      ]),
    ),
    ToPort: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({ description: 'The last port in the range of ports, inclusive.' }),
      ]),
    ),
  },
  { ref: 'PortRange', description: 'A complex type for a range of ports for a listener.' },
)

export type PortRange = Static<typeof PortRangeSchema>

export const PortRangesSchema = Type.Array(PortRangeSchema, {
  ref: 'PortRanges',
  minItems: 1,
  maxItems: 10,
})

export type PortRanges = Static<typeof PortRangesSchema>

export const CustomRoutingListenerSchema = Type.Object(
  {
    ListenerArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
      ]),
    ),
    PortRanges: Type.Optional(
      Type.Intersect([
        PortRangesSchema,
        Type.Any({
          description:
            '<p>The port range to support for connections from clients to your accelerator.</p> <p>Separately, you set port ranges for endpoints. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-custom-routing-endpoints.html">About endpoints for custom routing accelerators</a>.</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomRoutingListener',
    description: 'A complex type for a listener for a custom routing accelerator.',
  },
)

export type CustomRoutingListener = Static<typeof CustomRoutingListenerSchema>

export const CreateCustomRoutingListenerResponseSchema = Type.Object(
  {
    Listener: Type.Optional(
      Type.Intersect([
        CustomRoutingListenerSchema,
        Type.Any({
          description: "The listener that you've created for a custom routing accelerator.",
        }),
      ]),
    ),
  },
  { ref: 'CreateCustomRoutingListenerResponse' },
)

export type CreateCustomRoutingListenerResponse = Static<
  typeof CreateCustomRoutingListenerResponseSchema
>

export const CreateCustomRoutingListenerRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the accelerator for a custom routing listener.',
      }),
    ]),
    PortRanges: Type.Intersect([
      PortRangesSchema,
      Type.Any({
        description:
          '<p>The port range to support for connections from clients to your accelerator.</p> <p>Separately, you set port ranges for endpoints. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-custom-routing-endpoints.html">About endpoints for custom routing accelerators</a>.</p>',
      }),
    ]),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
      }),
    ]),
  },
  { ref: 'CreateCustomRoutingListenerRequest' },
)

export type CreateCustomRoutingListenerRequest = Static<
  typeof CreateCustomRoutingListenerRequestSchema
>

export const TrafficDialPercentageSchema = Type.Number({
  ref: 'TrafficDialPercentage',
  minimum: 0,
  maximum: 100,
})

export type TrafficDialPercentage = Static<typeof TrafficDialPercentageSchema>

export const HealthCheckPortSchema = Type.Integer({
  ref: 'HealthCheckPort',
  minimum: 1,
  maximum: 65535,
})

export type HealthCheckPort = Static<typeof HealthCheckPortSchema>

export const HealthCheckProtocolSchema = Type.Union(
  [Type.Literal('TCP'), Type.Literal('HTTP'), Type.Literal('HTTPS')],
  { ref: 'HealthCheckProtocol' },
)

export type HealthCheckProtocol = Static<typeof HealthCheckProtocolSchema>

export const HealthCheckPathSchema = Type.String({
  ref: 'HealthCheckPath',
  pattern: '^/[-a-zA-Z0-9@:%_\\\\+.~#?&/=]*$',
  maxLength: 255,
})

export type HealthCheckPath = Static<typeof HealthCheckPathSchema>

export const HealthCheckIntervalSecondsSchema = Type.Integer({
  ref: 'HealthCheckIntervalSeconds',
  minimum: 10,
  maximum: 30,
})

export type HealthCheckIntervalSeconds = Static<typeof HealthCheckIntervalSecondsSchema>

export const ThresholdCountSchema = Type.Integer({ ref: 'ThresholdCount', minimum: 1, maximum: 10 })

export type ThresholdCount = Static<typeof ThresholdCountSchema>

export const PortOverrideSchema = Type.Object(
  {
    ListenerPort: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({
          description:
            'The listener port that you want to map to a specific endpoint port. This is the port that user traffic arrives to the Global Accelerator on.',
        }),
      ]),
    ),
    EndpointPort: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({
          description:
            'The endpoint port that you want a listener port to be mapped to. This is the port on the endpoint, such as the Application Load Balancer or Amazon EC2 instance.',
        }),
      ]),
    ),
  },
  {
    ref: 'PortOverride',
    description:
      '<p>Override specific listener ports used to route traffic to endpoints that are part of an endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
  },
)

export type PortOverride = Static<typeof PortOverrideSchema>

export const PortOverridesSchema = Type.Array(PortOverrideSchema, {
  ref: 'PortOverrides',
  minItems: 0,
  maxItems: 10,
})

export type PortOverrides = Static<typeof PortOverridesSchema>

export const EndpointGroupSchema = Type.Object(
  {
    EndpointGroupArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
      ]),
    ),
    EndpointGroupRegion: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description: 'The Amazon Web Services Region where the endpoint group is located.',
        }),
      ]),
    ),
    EndpointDescriptions: Type.Optional(
      Type.Intersect([
        EndpointDescriptionsSchema,
        Type.Any({ description: 'The list of endpoint objects.' }),
      ]),
    ),
    TrafficDialPercentage: Type.Optional(
      Type.Intersect([
        TrafficDialPercentageSchema,
        Type.Any({
          description:
            '<p>The percentage of traffic to send to an Amazon Web Services Region. Additional traffic is distributed to other endpoint groups for this listener. </p> <p>Use this action to increase (dial up) or decrease (dial down) traffic to a specific Region. The percentage is applied to the traffic that would otherwise have been routed to the Region based on optimal routing.</p> <p>The default value is 100.</p>',
        }),
      ]),
    ),
    HealthCheckPort: Type.Optional(
      Type.Intersect([
        HealthCheckPortSchema,
        Type.Any({
          description:
            '<p>The port that Global Accelerator uses to perform health checks on endpoints that are part of this endpoint group. </p> <p>The default port is the port for the listener that this endpoint group is associated with. If the listener port is a list, Global Accelerator uses the first specified port in the list of ports.</p>',
        }),
      ]),
    ),
    HealthCheckProtocol: Type.Optional(
      Type.Intersect([
        HealthCheckProtocolSchema,
        Type.Any({
          description:
            'The protocol that Global Accelerator uses to perform health checks on endpoints that are part of this endpoint group. The default value is TCP.',
        }),
      ]),
    ),
    HealthCheckPath: Type.Optional(
      Type.Intersect([
        HealthCheckPathSchema,
        Type.Any({
          description:
            'If the protocol is HTTP/S, then this value provides the ping path that Global Accelerator uses for the destination on the endpoints for health checks. The default is slash (/).',
        }),
      ]),
    ),
    HealthCheckIntervalSeconds: Type.Optional(
      Type.Intersect([
        HealthCheckIntervalSecondsSchema,
        Type.Any({
          description:
            'The time—10 seconds or 30 seconds—between health checks for each endpoint. The default value is 30.',
        }),
      ]),
    ),
    ThresholdCount: Type.Optional(
      Type.Intersect([
        ThresholdCountSchema,
        Type.Any({
          description:
            'The number of consecutive health checks required to set the state of a healthy endpoint to unhealthy, or to set an unhealthy endpoint to healthy. The default value is 3.',
        }),
      ]),
    ),
    PortOverrides: Type.Optional(
      Type.Intersect([
        PortOverridesSchema,
        Type.Any({
          description:
            'Allows you to override the destination ports used to route traffic to an endpoint. Using a port override lets you map a list of external destination ports (that your users send traffic to) to a list of internal destination ports that you want an application endpoint to receive traffic on. ',
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointGroup',
    description:
      'A complex type for the endpoint group. An Amazon Web Services Region can have only one endpoint group for a specific listener. ',
  },
)

export type EndpointGroup = Static<typeof EndpointGroupSchema>

export const CreateEndpointGroupResponseSchema = Type.Object(
  {
    EndpointGroup: Type.Optional(
      Type.Intersect([
        EndpointGroupSchema,
        Type.Any({ description: 'The information about the endpoint group that was created.' }),
      ]),
    ),
  },
  { ref: 'CreateEndpointGroupResponse' },
)

export type CreateEndpointGroupResponse = Static<typeof CreateEndpointGroupResponseSchema>

export const CreateEndpointGroupRequestSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ]),
    EndpointGroupRegion: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The Amazon Web Services Region where the endpoint group is located. A listener can have only one endpoint group in a specific Region.',
      }),
    ]),
    EndpointConfigurations: Type.Optional(
      Type.Intersect([
        EndpointConfigurationsSchema,
        Type.Any({ description: 'The list of endpoint objects.' }),
      ]),
    ),
    TrafficDialPercentage: Type.Optional(
      Type.Intersect([
        TrafficDialPercentageSchema,
        Type.Any({
          description:
            '<p>The percentage of traffic to send to an Amazon Web Services Region. Additional traffic is distributed to other endpoint groups for this listener. </p> <p>Use this action to increase (dial up) or decrease (dial down) traffic to a specific Region. The percentage is applied to the traffic that would otherwise have been routed to the Region based on optimal routing.</p> <p>The default value is 100.</p>',
        }),
      ]),
    ),
    HealthCheckPort: Type.Optional(
      Type.Intersect([
        HealthCheckPortSchema,
        Type.Any({
          description:
            'The port that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default port is the listener port that this endpoint group is associated with. If listener port is a list of ports, Global Accelerator uses the first port in the list.',
        }),
      ]),
    ),
    HealthCheckProtocol: Type.Optional(
      Type.Intersect([
        HealthCheckProtocolSchema,
        Type.Any({
          description:
            'The protocol that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default value is TCP.',
        }),
      ]),
    ),
    HealthCheckPath: Type.Optional(
      Type.Intersect([
        HealthCheckPathSchema,
        Type.Any({
          description:
            'If the protocol is HTTP/S, then this specifies the path that is the destination for health check targets. The default value is slash (/).',
        }),
      ]),
    ),
    HealthCheckIntervalSeconds: Type.Optional(
      Type.Intersect([
        HealthCheckIntervalSecondsSchema,
        Type.Any({
          description:
            'The time—10 seconds or 30 seconds—between each health check for an endpoint. The default value is 30.',
        }),
      ]),
    ),
    ThresholdCount: Type.Optional(
      Type.Intersect([
        ThresholdCountSchema,
        Type.Any({
          description:
            'The number of consecutive health checks required to set the state of a healthy endpoint to unhealthy, or to set an unhealthy endpoint to healthy. The default value is 3.',
        }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
      }),
    ]),
    PortOverrides: Type.Optional(
      Type.Intersect([
        PortOverridesSchema,
        Type.Any({
          description:
            '<p>Override specific listener ports used to route traffic to endpoints that are part of this endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'CreateEndpointGroupRequest' },
)

export type CreateEndpointGroupRequest = Static<typeof CreateEndpointGroupRequestSchema>

export const ClientAffinitySchema = Type.Union([Type.Literal('NONE'), Type.Literal('SOURCE_IP')], {
  ref: 'ClientAffinity',
})

export type ClientAffinity = Static<typeof ClientAffinitySchema>

export const ListenerSchema = Type.Object(
  {
    ListenerArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
      ]),
    ),
    PortRanges: Type.Optional(
      Type.Intersect([
        PortRangesSchema,
        Type.Any({
          description:
            'The list of port ranges for the connections from clients to the accelerator.',
        }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        ProtocolSchema,
        Type.Any({
          description: 'The protocol for the connections from clients to the accelerator.',
        }),
      ]),
    ),
    ClientAffinity: Type.Optional(
      Type.Intersect([
        ClientAffinitySchema,
        Type.Any({
          description:
            '<p>Client affinity lets you direct all requests from a user to the same endpoint, if you have stateful applications, regardless of the port and protocol of the client request. Client affinity gives you control over whether to always route each client to the same specific endpoint.</p> <p>Global Accelerator uses a consistent-flow hashing algorithm to choose the optimal endpoint for a connection. If client affinity is <code>NONE</code>, Global Accelerator uses the "five-tuple" (5-tuple) properties—source IP address, source port, destination IP address, destination port, and protocol—to select the hash value, and then chooses the best endpoint. However, with this setting, if someone uses different ports to connect to Global Accelerator, their connections might not be always routed to the same endpoint because the hash value changes. </p> <p>If you want a given client to always be routed to the same endpoint, set client affinity to <code>SOURCE_IP</code> instead. When you use the <code>SOURCE_IP</code> setting, Global Accelerator uses the "two-tuple" (2-tuple) properties— source (client) IP address and destination IP address—to select the hash value.</p> <p>The default value is <code>NONE</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'Listener', description: 'A complex type for a listener.' },
)

export type Listener = Static<typeof ListenerSchema>

export const CreateListenerResponseSchema = Type.Object(
  {
    Listener: Type.Optional(
      Type.Intersect([
        ListenerSchema,
        Type.Any({ description: "The listener that you've created." }),
      ]),
    ),
  },
  { ref: 'CreateListenerResponse' },
)

export type CreateListenerResponse = Static<typeof CreateListenerResponseSchema>

export const CreateListenerRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of your accelerator.' }),
    ]),
    PortRanges: Type.Intersect([
      PortRangesSchema,
      Type.Any({
        description:
          'The list of port ranges to support for connections from clients to your accelerator.',
      }),
    ]),
    Protocol: Type.Intersect([
      ProtocolSchema,
      Type.Any({ description: 'The protocol for connections from clients to your accelerator.' }),
    ]),
    ClientAffinity: Type.Optional(
      Type.Intersect([
        ClientAffinitySchema,
        Type.Any({
          description:
            '<p>Client affinity lets you direct all requests from a user to the same endpoint, if you have stateful applications, regardless of the port and protocol of the client request. Client affinity gives you control over whether to always route each client to the same specific endpoint.</p> <p>Global Accelerator uses a consistent-flow hashing algorithm to choose the optimal endpoint for a connection. If client affinity is <code>NONE</code>, Global Accelerator uses the "five-tuple" (5-tuple) properties—source IP address, source port, destination IP address, destination port, and protocol—to select the hash value, and then chooses the best endpoint. However, with this setting, if someone uses different ports to connect to Global Accelerator, their connections might not be always routed to the same endpoint because the hash value changes. </p> <p>If you want a given client to always be routed to the same endpoint, set client affinity to <code>SOURCE_IP</code> instead. When you use the <code>SOURCE_IP</code> setting, Global Accelerator uses the "two-tuple" (2-tuple) properties— source (client) IP address and destination IP address—to select the hash value.</p> <p>The default value is <code>NONE</code>.</p>',
        }),
      ]),
    ),
    IdempotencyToken: Type.Intersect([
      IdempotencyTokenSchema,
      Type.Any({
        description:
          'A unique, case-sensitive identifier that you provide to ensure the idempotency—that is, the uniqueness—of the request.',
      }),
    ]),
  },
  { ref: 'CreateListenerRequest' },
)

export type CreateListenerRequest = Static<typeof CreateListenerRequestSchema>

export const DeleteAcceleratorRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of an accelerator.' }),
    ]),
  },
  { ref: 'DeleteAcceleratorRequest' },
)

export type DeleteAcceleratorRequest = Static<typeof DeleteAcceleratorRequestSchema>

export const AcceleratorNotDisabledExceptionSchema = Type.Any({
  ref: 'AcceleratorNotDisabledException',
})

export type AcceleratorNotDisabledException = Static<typeof AcceleratorNotDisabledExceptionSchema>

export const AssociatedListenerFoundExceptionSchema = Type.Any({
  ref: 'AssociatedListenerFoundException',
})

export type AssociatedListenerFoundException = Static<typeof AssociatedListenerFoundExceptionSchema>

export const DeleteCustomRoutingAcceleratorRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the custom routing accelerator to delete.',
      }),
    ]),
  },
  { ref: 'DeleteCustomRoutingAcceleratorRequest' },
)

export type DeleteCustomRoutingAcceleratorRequest = Static<
  typeof DeleteCustomRoutingAcceleratorRequestSchema
>

export const DeleteCustomRoutingEndpointGroupRequestSchema = Type.Object(
  {
    EndpointGroupArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint group to delete.' }),
    ]),
  },
  { ref: 'DeleteCustomRoutingEndpointGroupRequest' },
)

export type DeleteCustomRoutingEndpointGroupRequest = Static<
  typeof DeleteCustomRoutingEndpointGroupRequestSchema
>

export const DeleteCustomRoutingListenerRequestSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener to delete.' }),
    ]),
  },
  { ref: 'DeleteCustomRoutingListenerRequest' },
)

export type DeleteCustomRoutingListenerRequest = Static<
  typeof DeleteCustomRoutingListenerRequestSchema
>

export const AssociatedEndpointGroupFoundExceptionSchema = Type.Any({
  ref: 'AssociatedEndpointGroupFoundException',
})

export type AssociatedEndpointGroupFoundException = Static<
  typeof AssociatedEndpointGroupFoundExceptionSchema
>

export const DeleteEndpointGroupRequestSchema = Type.Object(
  {
    EndpointGroupArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint group to delete.' }),
    ]),
  },
  { ref: 'DeleteEndpointGroupRequest' },
)

export type DeleteEndpointGroupRequest = Static<typeof DeleteEndpointGroupRequestSchema>

export const DeleteListenerRequestSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ]),
  },
  { ref: 'DeleteListenerRequest' },
)

export type DeleteListenerRequest = Static<typeof DeleteListenerRequestSchema>

export const DenyCustomRoutingTrafficRequestSchema = Type.Object(
  {
    EndpointGroupArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
    ]),
    EndpointId: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'An ID for the endpoint. For custom routing accelerators, this is the virtual private cloud (VPC) subnet ID.',
      }),
    ]),
    DestinationAddresses: Type.Optional(
      Type.Intersect([
        DestinationAddressesSchema,
        Type.Any({
          description:
            'A list of specific Amazon EC2 instance IP addresses (destination addresses) in a subnet that you want to prevent from receiving traffic. The IP addresses must be a subset of the IP addresses allowed for the VPC subnet associated with the endpoint group.',
        }),
      ]),
    ),
    DestinationPorts: Type.Optional(
      Type.Intersect([
        DestinationPortsSchema,
        Type.Any({
          description:
            'A list of specific Amazon EC2 instance ports (destination ports) in a subnet endpoint that you want to prevent from receiving traffic.',
        }),
      ]),
    ),
    DenyAllTrafficToEndpoint: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether all destination IP addresses and ports for a specified VPC subnet endpoint <i>cannot</i> receive traffic from a custom routing accelerator. The value is TRUE or FALSE. </p> <p>When set to TRUE, <i>no</i> destinations in the custom routing VPC subnet can receive traffic. Note that you cannot specify destination IP addresses and ports when the value is set to TRUE.</p> <p>When set to FALSE (or not specified), you <i>must</i> specify a list of destination IP addresses that cannot receive traffic. A list of ports is optional. If you don't specify a list of ports, the ports that can accept traffic is the same as the ports configured for the endpoint group.</p> <p>The default value is FALSE.</p>",
        }),
      ]),
    ),
  },
  { ref: 'DenyCustomRoutingTrafficRequest' },
)

export type DenyCustomRoutingTrafficRequest = Static<typeof DenyCustomRoutingTrafficRequestSchema>

export const DeprovisionByoipCidrResponseSchema = Type.Object(
  {
    ByoipCidr: Type.Optional(
      Type.Intersect([
        ByoipCidrSchema,
        Type.Any({ description: 'Information about the address range.' }),
      ]),
    ),
  },
  { ref: 'DeprovisionByoipCidrResponse' },
)

export type DeprovisionByoipCidrResponse = Static<typeof DeprovisionByoipCidrResponseSchema>

export const DeprovisionByoipCidrRequestSchema = Type.Object(
  {
    Cidr: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The address range, in CIDR notation. The prefix must be the same prefix that you specified when you provisioned the address range.',
      }),
    ]),
  },
  { ref: 'DeprovisionByoipCidrRequest' },
)

export type DeprovisionByoipCidrRequest = Static<typeof DeprovisionByoipCidrRequestSchema>

export const DescribeAcceleratorResponseSchema = Type.Object(
  {
    Accelerator: Type.Optional(
      Type.Intersect([
        AcceleratorSchema,
        Type.Any({ description: 'The description of the accelerator.' }),
      ]),
    ),
  },
  { ref: 'DescribeAcceleratorResponse' },
)

export type DescribeAcceleratorResponse = Static<typeof DescribeAcceleratorResponseSchema>

export const DescribeAcceleratorRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the accelerator to describe.' }),
    ]),
  },
  { ref: 'DescribeAcceleratorRequest' },
)

export type DescribeAcceleratorRequest = Static<typeof DescribeAcceleratorRequestSchema>

export const AcceleratorAttributesSchema = Type.Object(
  {
    FlowLogsEnabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
    FlowLogsS3Bucket: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
        }),
      ]),
    ),
    FlowLogsS3Prefix: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>The prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>.</p> <p>If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>s3-bucket_name//AWSLogs/aws_account_id</p>',
        }),
      ]),
    ),
  },
  { ref: 'AcceleratorAttributes', description: 'Attributes of an accelerator.' },
)

export type AcceleratorAttributes = Static<typeof AcceleratorAttributesSchema>

export const DescribeAcceleratorAttributesResponseSchema = Type.Object(
  {
    AcceleratorAttributes: Type.Optional(
      Type.Intersect([
        AcceleratorAttributesSchema,
        Type.Any({ description: 'The attributes of the accelerator.' }),
      ]),
    ),
  },
  { ref: 'DescribeAcceleratorAttributesResponse' },
)

export type DescribeAcceleratorAttributesResponse = Static<
  typeof DescribeAcceleratorAttributesResponseSchema
>

export const DescribeAcceleratorAttributesRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the accelerator with the attributes that you want to describe.',
      }),
    ]),
  },
  { ref: 'DescribeAcceleratorAttributesRequest' },
)

export type DescribeAcceleratorAttributesRequest = Static<
  typeof DescribeAcceleratorAttributesRequestSchema
>

export const DescribeCustomRoutingAcceleratorResponseSchema = Type.Object(
  {
    Accelerator: Type.Optional(
      Type.Intersect([
        CustomRoutingAcceleratorSchema,
        Type.Any({ description: 'The description of the custom routing accelerator.' }),
      ]),
    ),
  },
  { ref: 'DescribeCustomRoutingAcceleratorResponse' },
)

export type DescribeCustomRoutingAcceleratorResponse = Static<
  typeof DescribeCustomRoutingAcceleratorResponseSchema
>

export const DescribeCustomRoutingAcceleratorRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the accelerator to describe.' }),
    ]),
  },
  { ref: 'DescribeCustomRoutingAcceleratorRequest' },
)

export type DescribeCustomRoutingAcceleratorRequest = Static<
  typeof DescribeCustomRoutingAcceleratorRequestSchema
>

export const CustomRoutingAcceleratorAttributesSchema = Type.Object(
  {
    FlowLogsEnabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
    FlowLogsS3Bucket: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
        }),
      ]),
    ),
    FlowLogsS3Prefix: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>The prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>.</p> <p>If you don’t specify a prefix, the flow logs are stored in the root of the bucket. If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>DOC-EXAMPLE-BUCKET//AWSLogs/aws_account_id</p>',
        }),
      ]),
    ),
  },
  {
    ref: 'CustomRoutingAcceleratorAttributes',
    description: 'Attributes of a custom routing accelerator.',
  },
)

export type CustomRoutingAcceleratorAttributes = Static<
  typeof CustomRoutingAcceleratorAttributesSchema
>

export const DescribeCustomRoutingAcceleratorAttributesResponseSchema = Type.Object(
  {
    AcceleratorAttributes: Type.Optional(
      Type.Intersect([
        CustomRoutingAcceleratorAttributesSchema,
        Type.Any({ description: 'The attributes of the custom routing accelerator.' }),
      ]),
    ),
  },
  { ref: 'DescribeCustomRoutingAcceleratorAttributesResponse' },
)

export type DescribeCustomRoutingAcceleratorAttributesResponse = Static<
  typeof DescribeCustomRoutingAcceleratorAttributesResponseSchema
>

export const DescribeCustomRoutingAcceleratorAttributesRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the custom routing accelerator to describe the attributes for.',
      }),
    ]),
  },
  { ref: 'DescribeCustomRoutingAcceleratorAttributesRequest' },
)

export type DescribeCustomRoutingAcceleratorAttributesRequest = Static<
  typeof DescribeCustomRoutingAcceleratorAttributesRequestSchema
>

export const DescribeCustomRoutingEndpointGroupResponseSchema = Type.Object(
  {
    EndpointGroup: Type.Optional(
      Type.Intersect([
        CustomRoutingEndpointGroupSchema,
        Type.Any({
          description: 'The description of an endpoint group for a custom routing accelerator.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCustomRoutingEndpointGroupResponse' },
)

export type DescribeCustomRoutingEndpointGroupResponse = Static<
  typeof DescribeCustomRoutingEndpointGroupResponseSchema
>

export const DescribeCustomRoutingEndpointGroupRequestSchema = Type.Object(
  {
    EndpointGroupArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the endpoint group to describe.',
      }),
    ]),
  },
  { ref: 'DescribeCustomRoutingEndpointGroupRequest' },
)

export type DescribeCustomRoutingEndpointGroupRequest = Static<
  typeof DescribeCustomRoutingEndpointGroupRequestSchema
>

export const DescribeCustomRoutingListenerResponseSchema = Type.Object(
  {
    Listener: Type.Optional(
      Type.Intersect([
        CustomRoutingListenerSchema,
        Type.Any({
          description: 'The description of a listener for a custom routing accelerator.',
        }),
      ]),
    ),
  },
  { ref: 'DescribeCustomRoutingListenerResponse' },
)

export type DescribeCustomRoutingListenerResponse = Static<
  typeof DescribeCustomRoutingListenerResponseSchema
>

export const DescribeCustomRoutingListenerRequestSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener to describe.' }),
    ]),
  },
  { ref: 'DescribeCustomRoutingListenerRequest' },
)

export type DescribeCustomRoutingListenerRequest = Static<
  typeof DescribeCustomRoutingListenerRequestSchema
>

export const DescribeEndpointGroupResponseSchema = Type.Object(
  {
    EndpointGroup: Type.Optional(
      Type.Intersect([
        EndpointGroupSchema,
        Type.Any({ description: 'The description of an endpoint group.' }),
      ]),
    ),
  },
  { ref: 'DescribeEndpointGroupResponse' },
)

export type DescribeEndpointGroupResponse = Static<typeof DescribeEndpointGroupResponseSchema>

export const DescribeEndpointGroupRequestSchema = Type.Object(
  {
    EndpointGroupArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the endpoint group to describe.',
      }),
    ]),
  },
  { ref: 'DescribeEndpointGroupRequest' },
)

export type DescribeEndpointGroupRequest = Static<typeof DescribeEndpointGroupRequestSchema>

export const DescribeListenerResponseSchema = Type.Object(
  {
    Listener: Type.Optional(
      Type.Intersect([ListenerSchema, Type.Any({ description: 'The description of a listener.' })]),
    ),
  },
  { ref: 'DescribeListenerResponse' },
)

export type DescribeListenerResponse = Static<typeof DescribeListenerResponseSchema>

export const DescribeListenerRequestSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener to describe.' }),
    ]),
  },
  { ref: 'DescribeListenerRequest' },
)

export type DescribeListenerRequest = Static<typeof DescribeListenerRequestSchema>

export const AcceleratorsSchema = Type.Array(AcceleratorSchema, { ref: 'Accelerators' })

export type Accelerators = Static<typeof AcceleratorsSchema>

export const ListAcceleratorsResponseSchema = Type.Object(
  {
    Accelerators: Type.Optional(
      Type.Intersect([
        AcceleratorsSchema,
        Type.Any({ description: 'The list of accelerators for a customer account.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListAcceleratorsResponse' },
)

export type ListAcceleratorsResponse = Static<typeof ListAcceleratorsResponseSchema>

export const MaxResultsSchema = Type.Integer({ ref: 'MaxResults', minimum: 1, maximum: 100 })

export type MaxResults = Static<typeof MaxResultsSchema>

export const ListAcceleratorsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The number of Global Accelerator objects that you want to return with this call. The default value is 10.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListAcceleratorsRequest' },
)

export type ListAcceleratorsRequest = Static<typeof ListAcceleratorsRequestSchema>

export const InvalidNextTokenExceptionSchema = Type.Any({ ref: 'InvalidNextTokenException' })

export type InvalidNextTokenException = Static<typeof InvalidNextTokenExceptionSchema>

export const ByoipCidrsSchema = Type.Array(ByoipCidrSchema, { ref: 'ByoipCidrs' })

export type ByoipCidrs = Static<typeof ByoipCidrsSchema>

export const ListByoipCidrsResponseSchema = Type.Object(
  {
    ByoipCidrs: Type.Optional(
      Type.Intersect([
        ByoipCidrsSchema,
        Type.Any({ description: 'Information about your address ranges.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListByoipCidrsResponse' },
)

export type ListByoipCidrsResponse = Static<typeof ListByoipCidrsResponseSchema>

export const ListByoipCidrsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The maximum number of results to return with a single call. To retrieve the remaining results, make another call with the returned <code>nextToken</code> value.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The token for the next page of results.' }),
      ]),
    ),
  },
  { ref: 'ListByoipCidrsRequest' },
)

export type ListByoipCidrsRequest = Static<typeof ListByoipCidrsRequestSchema>

export const CustomRoutingAcceleratorsSchema = Type.Array(CustomRoutingAcceleratorSchema, {
  ref: 'CustomRoutingAccelerators',
})

export type CustomRoutingAccelerators = Static<typeof CustomRoutingAcceleratorsSchema>

export const ListCustomRoutingAcceleratorsResponseSchema = Type.Object(
  {
    Accelerators: Type.Optional(
      Type.Intersect([
        CustomRoutingAcceleratorsSchema,
        Type.Any({
          description: 'The list of custom routing accelerators for a customer account.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomRoutingAcceleratorsResponse' },
)

export type ListCustomRoutingAcceleratorsResponse = Static<
  typeof ListCustomRoutingAcceleratorsResponseSchema
>

export const ListCustomRoutingAcceleratorsRequestSchema = Type.Object(
  {
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The number of custom routing Global Accelerator objects that you want to return with this call. The default value is 10.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomRoutingAcceleratorsRequest' },
)

export type ListCustomRoutingAcceleratorsRequest = Static<
  typeof ListCustomRoutingAcceleratorsRequestSchema
>

export const CustomRoutingEndpointGroupsSchema = Type.Array(CustomRoutingEndpointGroupSchema, {
  ref: 'CustomRoutingEndpointGroups',
})

export type CustomRoutingEndpointGroups = Static<typeof CustomRoutingEndpointGroupsSchema>

export const ListCustomRoutingEndpointGroupsResponseSchema = Type.Object(
  {
    EndpointGroups: Type.Optional(
      Type.Intersect([
        CustomRoutingEndpointGroupsSchema,
        Type.Any({
          description:
            'The list of the endpoint groups associated with a listener for a custom routing accelerator.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomRoutingEndpointGroupsResponse' },
)

export type ListCustomRoutingEndpointGroupsResponse = Static<
  typeof ListCustomRoutingEndpointGroupsResponseSchema
>

export const ListCustomRoutingEndpointGroupsRequestSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the listener to list endpoint groups for.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The number of endpoint group objects that you want to return with this call. The default value is 10.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomRoutingEndpointGroupsRequest' },
)

export type ListCustomRoutingEndpointGroupsRequest = Static<
  typeof ListCustomRoutingEndpointGroupsRequestSchema
>

export const CustomRoutingListenersSchema = Type.Array(CustomRoutingListenerSchema, {
  ref: 'CustomRoutingListeners',
})

export type CustomRoutingListeners = Static<typeof CustomRoutingListenersSchema>

export const ListCustomRoutingListenersResponseSchema = Type.Object(
  {
    Listeners: Type.Optional(
      Type.Intersect([
        CustomRoutingListenersSchema,
        Type.Any({ description: 'The list of listeners for a custom routing accelerator.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomRoutingListenersResponse' },
)

export type ListCustomRoutingListenersResponse = Static<
  typeof ListCustomRoutingListenersResponseSchema
>

export const ListCustomRoutingListenersRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the accelerator to list listeners for.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The number of listener objects that you want to return with this call. The default value is 10.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomRoutingListenersRequest' },
)

export type ListCustomRoutingListenersRequest = Static<
  typeof ListCustomRoutingListenersRequestSchema
>

export const SocketAddressSchema = Type.Object(
  {
    IpAddress: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The IP address for the socket address.' }),
      ]),
    ),
    Port: Type.Optional(
      Type.Intersect([
        PortNumberSchema,
        Type.Any({ description: 'The port for the socket address.' }),
      ]),
    ),
  },
  { ref: 'SocketAddress', description: 'An IP address/port combination.' },
)

export type SocketAddress = Static<typeof SocketAddressSchema>

export const CustomRoutingDestinationTrafficStateSchema = Type.Union(
  [Type.Literal('ALLOW'), Type.Literal('DENY')],
  { ref: 'CustomRoutingDestinationTrafficState' },
)

export type CustomRoutingDestinationTrafficState = Static<
  typeof CustomRoutingDestinationTrafficStateSchema
>

export const PortMappingSchema = Type.Object(
  {
    AcceleratorPort: Type.Optional(
      Type.Intersect([PortNumberSchema, Type.Any({ description: 'The accelerator port.' })]),
    ),
    EndpointGroupArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
      ]),
    ),
    EndpointId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The IP address of the VPC subnet (the subnet ID).' }),
      ]),
    ),
    DestinationSocketAddress: Type.Optional(
      Type.Intersect([
        SocketAddressSchema,
        Type.Any({
          description:
            'The EC2 instance IP address and port number in the virtual private cloud (VPC) subnet.',
        }),
      ]),
    ),
    Protocols: Type.Optional(
      Type.Intersect([
        CustomRoutingProtocolsSchema,
        Type.Any({ description: 'The protocols supported by the endpoint group.' }),
      ]),
    ),
    DestinationTrafficState: Type.Optional(
      Type.Intersect([
        CustomRoutingDestinationTrafficStateSchema,
        Type.Any({
          description:
            'Indicates whether or not a port mapping destination can receive traffic. The value is either ALLOW, if traffic is allowed to the destination, or DENY, if traffic is not allowed to the destination.',
        }),
      ]),
    ),
  },
  {
    ref: 'PortMapping',
    description:
      'Returns the ports and associated IP addresses and ports of Amazon EC2 instances in your virtual private cloud (VPC) subnets. Custom routing is a port mapping protocol in Global Accelerator that statically associates port ranges with VPC subnets, which allows Global Accelerator to route to specific instances and ports within one or more subnets. ',
  },
)

export type PortMapping = Static<typeof PortMappingSchema>

export const PortMappingsSchema = Type.Array(PortMappingSchema, { ref: 'PortMappings' })

export type PortMappings = Static<typeof PortMappingsSchema>

export const ListCustomRoutingPortMappingsResponseSchema = Type.Object(
  {
    PortMappings: Type.Optional(
      Type.Intersect([
        PortMappingsSchema,
        Type.Any({ description: 'The port mappings for a custom routing accelerator.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomRoutingPortMappingsResponse' },
)

export type ListCustomRoutingPortMappingsResponse = Static<
  typeof ListCustomRoutingPortMappingsResponseSchema
>

export const PortMappingsMaxResultsSchema = Type.Integer({
  ref: 'PortMappingsMaxResults',
  minimum: 1,
  maximum: 20000,
})

export type PortMappingsMaxResults = Static<typeof PortMappingsMaxResultsSchema>

export const ListCustomRoutingPortMappingsRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the accelerator to list the custom routing port mappings for.',
      }),
    ]),
    EndpointGroupArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the endpoint group to list the custom routing port mappings for.',
        }),
      ]),
    ),
    MaxResults: Type.Optional(
      Type.Intersect([
        PortMappingsMaxResultsSchema,
        Type.Any({
          description:
            'The number of destination port mappings that you want to return with this call. The default value is 10.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomRoutingPortMappingsRequest' },
)

export type ListCustomRoutingPortMappingsRequest = Static<
  typeof ListCustomRoutingPortMappingsRequestSchema
>

export const SocketAddressesSchema = Type.Array(SocketAddressSchema, { ref: 'SocketAddresses' })

export type SocketAddresses = Static<typeof SocketAddressesSchema>

export const DestinationPortMappingSchema = Type.Object(
  {
    AcceleratorArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The Amazon Resource Name (ARN) of the custom routing accelerator that you have port mappings for.',
        }),
      ]),
    ),
    AcceleratorSocketAddresses: Type.Optional(
      Type.Intersect([
        SocketAddressesSchema,
        Type.Any({
          description:
            'The IP address/port combinations (sockets) that map to a given destination socket address.',
        }),
      ]),
    ),
    EndpointGroupArn: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
      ]),
    ),
    EndpointId: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The ID for the virtual private cloud (VPC) subnet.' }),
      ]),
    ),
    EndpointGroupRegion: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({ description: 'The Amazon Web Services Region for the endpoint group.' }),
      ]),
    ),
    DestinationSocketAddress: Type.Optional(
      Type.Intersect([
        SocketAddressSchema,
        Type.Any({
          description:
            'The endpoint IP address/port combination for traffic received on the accelerator socket address.',
        }),
      ]),
    ),
    IpAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
        }),
      ]),
    ),
    DestinationTrafficState: Type.Optional(
      Type.Intersect([
        CustomRoutingDestinationTrafficStateSchema,
        Type.Any({
          description:
            'Indicates whether or not a port mapping destination can receive traffic. The value is either ALLOW, if traffic is allowed to the destination, or DENY, if traffic is not allowed to the destination.',
        }),
      ]),
    ),
  },
  {
    ref: 'DestinationPortMapping',
    description: 'The port mappings for a specified endpoint IP address (destination).',
  },
)

export type DestinationPortMapping = Static<typeof DestinationPortMappingSchema>

export const DestinationPortMappingsSchema = Type.Array(DestinationPortMappingSchema, {
  ref: 'DestinationPortMappings',
})

export type DestinationPortMappings = Static<typeof DestinationPortMappingsSchema>

export const ListCustomRoutingPortMappingsByDestinationResponseSchema = Type.Object(
  {
    DestinationPortMappings: Type.Optional(
      Type.Intersect([
        DestinationPortMappingsSchema,
        Type.Any({
          description:
            'The port mappings for the endpoint IP address that you specified in the request.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomRoutingPortMappingsByDestinationResponse' },
)

export type ListCustomRoutingPortMappingsByDestinationResponse = Static<
  typeof ListCustomRoutingPortMappingsByDestinationResponseSchema
>

export const ListCustomRoutingPortMappingsByDestinationRequestSchema = Type.Object(
  {
    EndpointId: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The ID for the virtual private cloud (VPC) subnet.' }),
    ]),
    DestinationAddress: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The endpoint IP address in a virtual private cloud (VPC) subnet for which you want to receive back port mappings.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        PortMappingsMaxResultsSchema,
        Type.Any({
          description:
            'The number of destination port mappings that you want to return with this call. The default value is 10.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListCustomRoutingPortMappingsByDestinationRequest' },
)

export type ListCustomRoutingPortMappingsByDestinationRequest = Static<
  typeof ListCustomRoutingPortMappingsByDestinationRequestSchema
>

export const EndpointNotFoundExceptionSchema = Type.Any({ ref: 'EndpointNotFoundException' })

export type EndpointNotFoundException = Static<typeof EndpointNotFoundExceptionSchema>

export const EndpointGroupsSchema = Type.Array(EndpointGroupSchema, { ref: 'EndpointGroups' })

export type EndpointGroups = Static<typeof EndpointGroupsSchema>

export const ListEndpointGroupsResponseSchema = Type.Object(
  {
    EndpointGroups: Type.Optional(
      Type.Intersect([
        EndpointGroupsSchema,
        Type.Any({ description: 'The list of the endpoint groups associated with a listener.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListEndpointGroupsResponse' },
)

export type ListEndpointGroupsResponse = Static<typeof ListEndpointGroupsResponseSchema>

export const ListEndpointGroupsRequestSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener.' }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The number of endpoint group objects that you want to return with this call. The default value is 10.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListEndpointGroupsRequest' },
)

export type ListEndpointGroupsRequest = Static<typeof ListEndpointGroupsRequestSchema>

export const ListenersSchema = Type.Array(ListenerSchema, { ref: 'Listeners' })

export type Listeners = Static<typeof ListenersSchema>

export const ListListenersResponseSchema = Type.Object(
  {
    Listeners: Type.Optional(
      Type.Intersect([
        ListenersSchema,
        Type.Any({ description: 'The list of listeners for an accelerator.' }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListListenersResponse' },
)

export type ListListenersResponse = Static<typeof ListListenersResponseSchema>

export const ListListenersRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the accelerator for which you want to list listener objects.',
      }),
    ]),
    MaxResults: Type.Optional(
      Type.Intersect([
        MaxResultsSchema,
        Type.Any({
          description:
            'The number of listener objects that you want to return with this call. The default value is 10.',
        }),
      ]),
    ),
    NextToken: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The token for the next set of results. You receive this token from a previous call.',
        }),
      ]),
    ),
  },
  { ref: 'ListListenersRequest' },
)

export type ListListenersRequest = Static<typeof ListListenersRequestSchema>

export const ListTagsForResourceResponseSchema = Type.Object(
  {
    Tags: Type.Optional(
      Type.Intersect([
        TagsSchema,
        Type.Any({ description: 'Root level tag for the Tags parameters.' }),
      ]),
    ),
  },
  { ref: 'ListTagsForResourceResponse' },
)

export type ListTagsForResourceResponse = Static<typeof ListTagsForResourceResponseSchema>

export const ResourceArnSchema = Type.String({ ref: 'ResourceArn', minLength: 1, maxLength: 1011 })

export type ResourceArn = Static<typeof ResourceArnSchema>

export const ListTagsForResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the accelerator to list tags for. An ARN uniquely identifies an accelerator.',
      }),
    ]),
  },
  { ref: 'ListTagsForResourceRequest' },
)

export type ListTagsForResourceRequest = Static<typeof ListTagsForResourceRequestSchema>

export const ProvisionByoipCidrResponseSchema = Type.Object(
  {
    ByoipCidr: Type.Optional(
      Type.Intersect([
        ByoipCidrSchema,
        Type.Any({ description: 'Information about the address range.' }),
      ]),
    ),
  },
  { ref: 'ProvisionByoipCidrResponse' },
)

export type ProvisionByoipCidrResponse = Static<typeof ProvisionByoipCidrResponseSchema>

export const CidrAuthorizationContextSchema = Type.Object(
  {
    Message: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The plain-text authorization message for the prefix and account.' }),
    ]),
    Signature: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The signed authorization message for the prefix and account.' }),
    ]),
  },
  {
    ref: 'CidrAuthorizationContext',
    description:
      '<p>Provides authorization for Amazon to bring a specific IP address range to a specific Amazon Web Services account using bring your own IP addresses (BYOIP). </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
  },
)

export type CidrAuthorizationContext = Static<typeof CidrAuthorizationContextSchema>

export const ProvisionByoipCidrRequestSchema = Type.Object(
  {
    Cidr: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          "The public IPv4 address range, in CIDR notation. The most specific IP prefix that you can specify is /24. The address range cannot overlap with another address range that you've brought to this or another Region.",
      }),
    ]),
    CidrAuthorizationContext: Type.Intersect([
      CidrAuthorizationContextSchema,
      Type.Any({
        description:
          'A signed document that proves that you are authorized to bring the specified IP address range to Amazon using BYOIP. ',
      }),
    ]),
  },
  { ref: 'ProvisionByoipCidrRequest' },
)

export type ProvisionByoipCidrRequest = Static<typeof ProvisionByoipCidrRequestSchema>

export const EndpointIdsSchema = Type.Array(GenericStringSchema, { ref: 'EndpointIds' })

export type EndpointIds = Static<typeof EndpointIdsSchema>

export const RemoveCustomRoutingEndpointsRequestSchema = Type.Object(
  {
    EndpointIds: Type.Intersect([
      EndpointIdsSchema,
      Type.Any({
        description:
          'The IDs for the endpoints. For custom routing accelerators, endpoint IDs are the virtual private cloud (VPC) subnet IDs. ',
      }),
    ]),
    EndpointGroupArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the endpoint group to remove endpoints from.',
      }),
    ]),
  },
  { ref: 'RemoveCustomRoutingEndpointsRequest' },
)

export type RemoveCustomRoutingEndpointsRequest = Static<
  typeof RemoveCustomRoutingEndpointsRequestSchema
>

export const EndpointIdentifierSchema = Type.Object(
  {
    EndpointId: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          '<p>An ID for the endpoint. If the endpoint is a Network Load Balancer or Application Load Balancer, this is the Amazon Resource Name (ARN) of the resource. If the endpoint is an Elastic IP address, this is the Elastic IP address allocation ID. For Amazon EC2 instances, this is the EC2 instance ID. </p> <p>An Application Load Balancer can be either internal or internet-facing.</p>',
      }),
    ]),
    ClientIPPreservationEnabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            "<p>Indicates whether client IP address preservation is enabled for an endpoint. The value is true or false. </p> <p>If the value is set to true, the client's IP address is preserved in the <code>X-Forwarded-For</code> request header as traffic travels to applications on the endpoint fronted by the accelerator.</p>",
        }),
      ]),
    ),
  },
  {
    ref: 'EndpointIdentifier',
    description:
      'A complex type for an endpoint. Specifies information about the endpoint to remove from the endpoint group.',
  },
)

export type EndpointIdentifier = Static<typeof EndpointIdentifierSchema>

export const EndpointIdentifiersSchema = Type.Array(EndpointIdentifierSchema, {
  ref: 'EndpointIdentifiers',
  minItems: 1,
  maxItems: 10,
})

export type EndpointIdentifiers = Static<typeof EndpointIdentifiersSchema>

export const RemoveEndpointsRequestSchema = Type.Object(
  {
    EndpointIdentifiers: Type.Intersect([
      EndpointIdentifiersSchema,
      Type.Any({ description: 'The identifiers of the endpoints that you want to remove.' }),
    ]),
    EndpointGroupArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
    ]),
  },
  { ref: 'RemoveEndpointsRequest' },
)

export type RemoveEndpointsRequest = Static<typeof RemoveEndpointsRequestSchema>

export const TagResourceResponseSchema = Type.Object({}, { ref: 'TagResourceResponse' })

export type TagResourceResponse = Static<typeof TagResourceResponseSchema>

export const TagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Global Accelerator resource to add tags to. An ARN uniquely identifies a resource.',
      }),
    ]),
    Tags: Type.Intersect([
      TagsSchema,
      Type.Any({
        description:
          'The tags to add to a resource. A tag consists of a key and a value that you define.',
      }),
    ]),
  },
  { ref: 'TagResourceRequest' },
)

export type TagResourceRequest = Static<typeof TagResourceRequestSchema>

export const UntagResourceResponseSchema = Type.Object({}, { ref: 'UntagResourceResponse' })

export type UntagResourceResponse = Static<typeof UntagResourceResponseSchema>

export const TagKeysSchema = Type.Array(TagKeySchema, {
  ref: 'TagKeys',
  minItems: 0,
  maxItems: 200,
})

export type TagKeys = Static<typeof TagKeysSchema>

export const UntagResourceRequestSchema = Type.Object(
  {
    ResourceArn: Type.Intersect([
      ResourceArnSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the Global Accelerator resource to remove tags from. An ARN uniquely identifies a resource.',
      }),
    ]),
    TagKeys: Type.Intersect([
      TagKeysSchema,
      Type.Any({
        description: 'The tag key pairs that you want to remove from the specified resources.',
      }),
    ]),
  },
  { ref: 'UntagResourceRequest' },
)

export type UntagResourceRequest = Static<typeof UntagResourceRequestSchema>

export const UpdateAcceleratorResponseSchema = Type.Object(
  {
    Accelerator: Type.Optional(
      Type.Intersect([
        AcceleratorSchema,
        Type.Any({ description: 'Information about the updated accelerator.' }),
      ]),
    ),
  },
  { ref: 'UpdateAcceleratorResponse' },
)

export type UpdateAcceleratorResponse = Static<typeof UpdateAcceleratorResponseSchema>

export const UpdateAcceleratorRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the accelerator to update.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The name of the accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters, periods (.), or hyphens (-), and must not begin or end with a hyphen or period.',
        }),
      ]),
    ),
    IpAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            'The IP address type that an accelerator supports. For a standard accelerator, the value can be IPV4 or DUAL_STACK.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAcceleratorRequest' },
)

export type UpdateAcceleratorRequest = Static<typeof UpdateAcceleratorRequestSchema>

export const UpdateAcceleratorAttributesResponseSchema = Type.Object(
  {
    AcceleratorAttributes: Type.Optional(
      Type.Intersect([
        AcceleratorAttributesSchema,
        Type.Any({ description: 'Updated attributes for the accelerator.' }),
      ]),
    ),
  },
  { ref: 'UpdateAcceleratorAttributesResponse' },
)

export type UpdateAcceleratorAttributesResponse = Static<
  typeof UpdateAcceleratorAttributesResponseSchema
>

export const UpdateAcceleratorAttributesRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description: 'The Amazon Resource Name (ARN) of the accelerator that you want to update.',
      }),
    ]),
    FlowLogsEnabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            '<p>Update whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow Logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
    FlowLogsS3Bucket: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
        }),
      ]),
    ),
    FlowLogsS3Prefix: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>Update the prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. </p> <p>If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>s3-bucket_name//AWSLogs/aws_account_id</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateAcceleratorAttributesRequest' },
)

export type UpdateAcceleratorAttributesRequest = Static<
  typeof UpdateAcceleratorAttributesRequestSchema
>

export const UpdateCustomRoutingAcceleratorResponseSchema = Type.Object(
  {
    Accelerator: Type.Optional(
      Type.Intersect([
        CustomRoutingAcceleratorSchema,
        Type.Any({ description: 'Information about the updated custom routing accelerator.' }),
      ]),
    ),
  },
  { ref: 'UpdateCustomRoutingAcceleratorResponse' },
)

export type UpdateCustomRoutingAcceleratorResponse = Static<
  typeof UpdateCustomRoutingAcceleratorResponseSchema
>

export const UpdateCustomRoutingAcceleratorRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the accelerator to update.' }),
    ]),
    Name: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The name of the accelerator. The name can have a maximum of 64 characters, must contain only alphanumeric characters, periods (.), or hyphens (-), and must not begin or end with a hyphen or period.',
        }),
      ]),
    ),
    IpAddressType: Type.Optional(
      Type.Intersect([
        IpAddressTypeSchema,
        Type.Any({
          description:
            'The IP address type that an accelerator supports. For a custom routing accelerator, the value must be IPV4.',
        }),
      ]),
    ),
    Enabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            '<p>Indicates whether an accelerator is enabled. The value is true or false. The default value is true. </p> <p>If the value is set to true, the accelerator cannot be deleted. If set to false, the accelerator can be deleted.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateCustomRoutingAcceleratorRequest' },
)

export type UpdateCustomRoutingAcceleratorRequest = Static<
  typeof UpdateCustomRoutingAcceleratorRequestSchema
>

export const UpdateCustomRoutingAcceleratorAttributesResponseSchema = Type.Object(
  {
    AcceleratorAttributes: Type.Optional(
      Type.Intersect([
        CustomRoutingAcceleratorAttributesSchema,
        Type.Any({ description: 'Updated custom routing accelerator.' }),
      ]),
    ),
  },
  { ref: 'UpdateCustomRoutingAcceleratorAttributesResponse' },
)

export type UpdateCustomRoutingAcceleratorAttributesResponse = Static<
  typeof UpdateCustomRoutingAcceleratorAttributesResponseSchema
>

export const UpdateCustomRoutingAcceleratorAttributesRequestSchema = Type.Object(
  {
    AcceleratorArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({
        description:
          'The Amazon Resource Name (ARN) of the custom routing accelerator to update attributes for.',
      }),
    ]),
    FlowLogsEnabled: Type.Optional(
      Type.Intersect([
        GenericBooleanSchema,
        Type.Any({
          description:
            '<p>Update whether flow logs are enabled. The default value is false. If the value is true, <code>FlowLogsS3Bucket</code> and <code>FlowLogsS3Prefix</code> must be specified.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/monitoring-global-accelerator.flow-logs.html">Flow logs</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
    FlowLogsS3Bucket: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            'The name of the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. The bucket must exist and have a bucket policy that grants Global Accelerator permission to write to the bucket.',
        }),
      ]),
    ),
    FlowLogsS3Prefix: Type.Optional(
      Type.Intersect([
        GenericStringSchema,
        Type.Any({
          description:
            '<p>Update the prefix for the location in the Amazon S3 bucket for the flow logs. Attribute is required if <code>FlowLogsEnabled</code> is <code>true</code>. </p> <p>If you don’t specify a prefix, the flow logs are stored in the root of the bucket. If you specify slash (/) for the S3 bucket prefix, the log file bucket folder structure will include a double slash (//), like the following:</p> <p>DOC-EXAMPLE-BUCKET//AWSLogs/aws_account_id</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateCustomRoutingAcceleratorAttributesRequest' },
)

export type UpdateCustomRoutingAcceleratorAttributesRequest = Static<
  typeof UpdateCustomRoutingAcceleratorAttributesRequestSchema
>

export const UpdateCustomRoutingListenerResponseSchema = Type.Object(
  {
    Listener: Type.Optional(
      Type.Intersect([
        CustomRoutingListenerSchema,
        Type.Any({
          description: 'Information for the updated listener for a custom routing accelerator.',
        }),
      ]),
    ),
  },
  { ref: 'UpdateCustomRoutingListenerResponse' },
)

export type UpdateCustomRoutingListenerResponse = Static<
  typeof UpdateCustomRoutingListenerResponseSchema
>

export const UpdateCustomRoutingListenerRequestSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener to update.' }),
    ]),
    PortRanges: Type.Intersect([
      PortRangesSchema,
      Type.Any({
        description:
          '<p>The updated port range to support for connections from clients to your accelerator. If you remove ports that are currently being used by a subnet endpoint, the call fails.</p> <p>Separately, you set port ranges for endpoints. For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-custom-routing-endpoints.html">About endpoints for custom routing accelerators</a>.</p>',
      }),
    ]),
  },
  { ref: 'UpdateCustomRoutingListenerRequest' },
)

export type UpdateCustomRoutingListenerRequest = Static<
  typeof UpdateCustomRoutingListenerRequestSchema
>

export const UpdateEndpointGroupResponseSchema = Type.Object(
  {
    EndpointGroup: Type.Optional(
      Type.Intersect([
        EndpointGroupSchema,
        Type.Any({ description: 'The information about the endpoint group that was updated.' }),
      ]),
    ),
  },
  { ref: 'UpdateEndpointGroupResponse' },
)

export type UpdateEndpointGroupResponse = Static<typeof UpdateEndpointGroupResponseSchema>

export const UpdateEndpointGroupRequestSchema = Type.Object(
  {
    EndpointGroupArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the endpoint group.' }),
    ]),
    EndpointConfigurations: Type.Optional(
      Type.Intersect([
        EndpointConfigurationsSchema,
        Type.Any({
          description:
            'The list of endpoint objects. A resource must be valid and active when you add it as an endpoint.',
        }),
      ]),
    ),
    TrafficDialPercentage: Type.Optional(
      Type.Intersect([
        TrafficDialPercentageSchema,
        Type.Any({
          description:
            '<p>The percentage of traffic to send to an Amazon Web Services Region. Additional traffic is distributed to other endpoint groups for this listener. </p> <p>Use this action to increase (dial up) or decrease (dial down) traffic to a specific Region. The percentage is applied to the traffic that would otherwise have been routed to the Region based on optimal routing.</p> <p>The default value is 100.</p>',
        }),
      ]),
    ),
    HealthCheckPort: Type.Optional(
      Type.Intersect([
        HealthCheckPortSchema,
        Type.Any({
          description:
            'The port that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default port is the listener port that this endpoint group is associated with. If the listener port is a list of ports, Global Accelerator uses the first port in the list.',
        }),
      ]),
    ),
    HealthCheckProtocol: Type.Optional(
      Type.Intersect([
        HealthCheckProtocolSchema,
        Type.Any({
          description:
            'The protocol that Global Accelerator uses to check the health of endpoints that are part of this endpoint group. The default value is TCP.',
        }),
      ]),
    ),
    HealthCheckPath: Type.Optional(
      Type.Intersect([
        HealthCheckPathSchema,
        Type.Any({
          description:
            'If the protocol is HTTP/S, then this specifies the path that is the destination for health check targets. The default value is slash (/).',
        }),
      ]),
    ),
    HealthCheckIntervalSeconds: Type.Optional(
      Type.Intersect([
        HealthCheckIntervalSecondsSchema,
        Type.Any({
          description:
            'The time—10 seconds or 30 seconds—between each health check for an endpoint. The default value is 30.',
        }),
      ]),
    ),
    ThresholdCount: Type.Optional(
      Type.Intersect([
        ThresholdCountSchema,
        Type.Any({
          description:
            'The number of consecutive health checks required to set the state of a healthy endpoint to unhealthy, or to set an unhealthy endpoint to healthy. The default value is 3.',
        }),
      ]),
    ),
    PortOverrides: Type.Optional(
      Type.Intersect([
        PortOverridesSchema,
        Type.Any({
          description:
            '<p>Override specific listener ports used to route traffic to endpoints that are part of this endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateEndpointGroupRequest' },
)

export type UpdateEndpointGroupRequest = Static<typeof UpdateEndpointGroupRequestSchema>

export const UpdateListenerResponseSchema = Type.Object(
  {
    Listener: Type.Optional(
      Type.Intersect([
        ListenerSchema,
        Type.Any({ description: 'Information for the updated listener.' }),
      ]),
    ),
  },
  { ref: 'UpdateListenerResponse' },
)

export type UpdateListenerResponse = Static<typeof UpdateListenerResponseSchema>

export const UpdateListenerRequestSchema = Type.Object(
  {
    ListenerArn: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The Amazon Resource Name (ARN) of the listener to update.' }),
    ]),
    PortRanges: Type.Optional(
      Type.Intersect([
        PortRangesSchema,
        Type.Any({
          description:
            'The updated list of port ranges for the connections from clients to the accelerator.',
        }),
      ]),
    ),
    Protocol: Type.Optional(
      Type.Intersect([
        ProtocolSchema,
        Type.Any({
          description: 'The updated protocol for the connections from clients to the accelerator.',
        }),
      ]),
    ),
    ClientAffinity: Type.Optional(
      Type.Intersect([
        ClientAffinitySchema,
        Type.Any({
          description:
            '<p>Client affinity lets you direct all requests from a user to the same endpoint, if you have stateful applications, regardless of the port and protocol of the client request. Client affinity gives you control over whether to always route each client to the same specific endpoint.</p> <p>Global Accelerator uses a consistent-flow hashing algorithm to choose the optimal endpoint for a connection. If client affinity is <code>NONE</code>, Global Accelerator uses the "five-tuple" (5-tuple) properties—source IP address, source port, destination IP address, destination port, and protocol—to select the hash value, and then chooses the best endpoint. However, with this setting, if someone uses different ports to connect to Global Accelerator, their connections might not be always routed to the same endpoint because the hash value changes. </p> <p>If you want a given client to always be routed to the same endpoint, set client affinity to <code>SOURCE_IP</code> instead. When you use the <code>SOURCE_IP</code> setting, Global Accelerator uses the "two-tuple" (2-tuple) properties— source (client) IP address and destination IP address—to select the hash value.</p> <p>The default value is <code>NONE</code>.</p>',
        }),
      ]),
    ),
  },
  { ref: 'UpdateListenerRequest' },
)

export type UpdateListenerRequest = Static<typeof UpdateListenerRequestSchema>

export const WithdrawByoipCidrResponseSchema = Type.Object(
  {
    ByoipCidr: Type.Optional(
      Type.Intersect([
        ByoipCidrSchema,
        Type.Any({ description: 'Information about the address pool.' }),
      ]),
    ),
  },
  { ref: 'WithdrawByoipCidrResponse' },
)

export type WithdrawByoipCidrResponse = Static<typeof WithdrawByoipCidrResponseSchema>

export const WithdrawByoipCidrRequestSchema = Type.Object(
  {
    Cidr: Type.Intersect([
      GenericStringSchema,
      Type.Any({ description: 'The address range, in CIDR notation.' }),
    ]),
  },
  { ref: 'WithdrawByoipCidrRequest' },
)

export type WithdrawByoipCidrRequest = Static<typeof WithdrawByoipCidrRequestSchema>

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
