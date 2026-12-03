import { t } from 'elysia'

export const GenericStringSchema = t.String({ maxLength: 255 })

export const CustomRoutingEndpointDescriptionSchema = t.Object(
  { EndpointId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])) },
  {
    description:
      'A complex type for an endpoint for a custom routing accelerator. Each endpoint group can include one or more endpoints, which are virtual private cloud (VPC) subnets.',
  },
)

export const CustomRoutingEndpointDescriptionsSchema = t.Array(
  CustomRoutingEndpointDescriptionSchema,
)

export const AddCustomRoutingEndpointsResponseSchema = t.Object({
  EndpointDescriptions: t.Optional(
    t.Intersect([CustomRoutingEndpointDescriptionsSchema, t.Unknown()]),
  ),
  EndpointGroupArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const CustomRoutingEndpointConfigurationSchema = t.Object(
  { EndpointId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])) },
  {
    description:
      'The list of endpoint objects. For custom routing, this is a list of virtual private cloud (VPC) subnet IDs.',
  },
)

export const CustomRoutingEndpointConfigurationsSchema = t.Array(
  CustomRoutingEndpointConfigurationSchema,
  { minItems: 1, maxItems: 20 },
)

export const AddCustomRoutingEndpointsRequestSchema = t.Object(
  {
    EndpointConfigurations: t.Intersect([CustomRoutingEndpointConfigurationsSchema, t.Unknown()]),
    EndpointGroupArn: t.Intersect([GenericStringSchema, t.Unknown()]),
  },
  { title: 'AddCustomRoutingEndpointsRequest' },
)

export const EndpointAlreadyExistsExceptionSchema = t.Unknown()

export const EndpointGroupNotFoundExceptionSchema = t.Unknown()

export const InternalServiceErrorExceptionSchema = t.Unknown()

export const InvalidArgumentExceptionSchema = t.Unknown()

export const LimitExceededExceptionSchema = t.Unknown()

export const AccessDeniedExceptionSchema = t.Unknown()

export const ConflictExceptionSchema = t.Unknown()

export const EndpointWeightSchema = t.Integer({ minimum: 0, maximum: 255 })

export const HealthStateSchema = t.UnionEnum(['INITIAL', 'HEALTHY', 'UNHEALTHY'], {
  default: undefined,
})

export const GenericBooleanSchema = t.Boolean()

export const EndpointDescriptionSchema = t.Object(
  {
    EndpointId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Weight: t.Optional(t.Intersect([EndpointWeightSchema, t.Unknown()])),
    HealthState: t.Optional(t.Intersect([HealthStateSchema, t.Unknown()])),
    HealthReason: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    ClientIPPreservationEnabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type for an endpoint. Each endpoint group can include one or more endpoints, such as load balancers.',
  },
)

export const EndpointDescriptionsSchema = t.Array(EndpointDescriptionSchema)

export const AddEndpointsResponseSchema = t.Object({
  EndpointDescriptions: t.Optional(t.Intersect([EndpointDescriptionsSchema, t.Unknown()])),
  EndpointGroupArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const EndpointConfigurationSchema = t.Object(
  {
    EndpointId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Weight: t.Optional(t.Intersect([EndpointWeightSchema, t.Unknown()])),
    ClientIPPreservationEnabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type for endpoints. A resource must be valid and active when you add it as an endpoint.',
  },
)

export const EndpointConfigurationsSchema = t.Array(EndpointConfigurationSchema, {
  minItems: 0,
  maxItems: 10,
})

export const AddEndpointsRequestSchema = t.Object(
  {
    EndpointConfigurations: t.Intersect([EndpointConfigurationsSchema, t.Unknown()]),
    EndpointGroupArn: t.Intersect([GenericStringSchema, t.Unknown()]),
  },
  { title: 'AddEndpointsRequest' },
)

export const TransactionInProgressExceptionSchema = t.Unknown()

export const ByoipCidrStateSchema = t.UnionEnum(
  [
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
  ],
  { default: undefined },
)

export const TimestampSchema = t.Date()

export const ByoipCidrEventSchema = t.Object(
  {
    Message: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains a <code>Message</code> and a <code>Timestamp</code> value for changes that you make in the status of an IP address range that you bring to Global Accelerator through bring your own IP address (BYOIP).',
  },
)

export const ByoipCidrEventsSchema = t.Array(ByoipCidrEventSchema)

export const ByoipCidrSchema = t.Object(
  {
    Cidr: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    State: t.Optional(t.Intersect([ByoipCidrStateSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([ByoipCidrEventsSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Information about an IP address range that is provisioned for use with your Amazon Web Services resources through bring your own IP address (BYOIP).</p> <p>The following describes each BYOIP <code>State</code> that your IP address range can be in.</p> <ul> <li> <p> <b>PENDING_PROVISIONING</b> — You’ve submitted a request to provision an IP address range but it is not yet provisioned with Global Accelerator.</p> </li> <li> <p> <b>READY</b> — The address range is provisioned with Global Accelerator and can be advertised.</p> </li> <li> <p> <b>PENDING_ADVERTISING</b> — You’ve submitted a request for Global Accelerator to advertise an address range but it is not yet being advertised.</p> </li> <li> <p> <b>ADVERTISING</b> — The address range is being advertised by Global Accelerator.</p> </li> <li> <p> <b>PENDING_WITHDRAWING</b> — You’ve submitted a request to withdraw an address range from being advertised but it is still being advertised by Global Accelerator.</p> </li> <li> <p> <b>PENDING_DEPROVISIONING</b> — You’ve submitted a request to deprovision an address range from Global Accelerator but it is still provisioned.</p> </li> <li> <p> <b>DEPROVISIONED</b> — The address range is deprovisioned from Global Accelerator.</p> </li> <li> <p> <b>FAILED_PROVISION </b> — The request to provision the address range from Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_ADVERTISING</b> — The request for Global Accelerator to advertise the address range was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_WITHDRAW</b> — The request to withdraw the address range from advertising by Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> <li> <p> <b>FAILED_DEPROVISION </b> — The request to deprovision the address range from Global Accelerator was not successful. Please make sure that you provide all of the correct information, and try again. If the request fails a second time, contact Amazon Web Services support.</p> </li> </ul>',
  },
)

export const AdvertiseByoipCidrResponseSchema = t.Object({
  ByoipCidr: t.Optional(t.Intersect([ByoipCidrSchema, t.Unknown()])),
})

export const AdvertiseByoipCidrRequestSchema = t.Object(
  { Cidr: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'AdvertiseByoipCidrRequest' },
)

export const ByoipCidrNotFoundExceptionSchema = t.Unknown()

export const IncorrectCidrStateExceptionSchema = t.Unknown()

export const IpAddressSchema = t.String({ maxLength: 45 })

export const DestinationAddressesSchema = t.Array(IpAddressSchema, { maxItems: 100 })

export const PortNumberSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const DestinationPortsSchema = t.Array(PortNumberSchema, { maxItems: 100 })

export const AllowCustomRoutingTrafficRequestSchema = t.Object(
  {
    EndpointGroupArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    EndpointId: t.Intersect([GenericStringSchema, t.Unknown()]),
    DestinationAddresses: t.Optional(t.Intersect([DestinationAddressesSchema, t.Unknown()])),
    DestinationPorts: t.Optional(t.Intersect([DestinationPortsSchema, t.Unknown()])),
    AllowAllTrafficToEndpoint: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
  },
  { title: 'AllowCustomRoutingTrafficRequest' },
)

export const IpAddressTypeSchema = t.UnionEnum(['IPV4', 'DUAL_STACK'], { default: undefined })

export const IpAddressesSchema = t.Array(IpAddressSchema, { minItems: 0, maxItems: 2 })

export const IpAddressFamilySchema = t.UnionEnum(['IPv4', 'IPv6'], { default: undefined })

export const IpSetSchema = t.Object(
  {
    IpFamily: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    IpAddresses: t.Optional(t.Intersect([IpAddressesSchema, t.Unknown()])),
    IpAddressFamily: t.Optional(t.Intersect([IpAddressFamilySchema, t.Unknown()])),
  },
  { description: 'A complex type for the set of IP addresses for an accelerator.' },
)

export const IpSetsSchema = t.Array(IpSetSchema)

export const AcceleratorStatusSchema = t.UnionEnum(['DEPLOYED', 'IN_PROGRESS'], {
  default: undefined,
})

export const AcceleratorEventSchema = t.Object(
  {
    Message: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Timestamp: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type that contains a <code>Timestamp</code> value and <code>Message</code> for changes that you make to an accelerator in Global Accelerator. Messages stored here provide progress or error information when you update an accelerator from IPv4 to dual-stack, or from dual-stack to IPv4. Global Accelerator stores a maximum of ten event messages. ',
  },
)

export const AcceleratorEventsSchema = t.Array(AcceleratorEventSchema)

export const AcceleratorSchema = t.Object(
  {
    AcceleratorArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    IpSets: t.Optional(t.Intersect([IpSetsSchema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([AcceleratorStatusSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    DualStackDnsName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Events: t.Optional(t.Intersect([AcceleratorEventsSchema, t.Unknown()])),
  },
  {
    description:
      'An accelerator is a complex type that includes one or more listeners that process inbound connections and then direct traffic to one or more endpoint groups, each of which includes endpoints, such as load balancers.',
  },
)

export const CreateAcceleratorResponseSchema = t.Object({
  Accelerator: t.Optional(t.Intersect([AcceleratorSchema, t.Unknown()])),
})

export const IdempotencyTokenSchema = t.String({ maxLength: 255 })

export const TagKeySchema = t.String({ minLength: 1, maxLength: 128 })

export const TagValueSchema = t.String({ minLength: 0, maxLength: 256 })

export const TagSchema = t.Object(
  {
    Key: t.Intersect([TagKeySchema, t.Unknown()]),
    Value: t.Intersect([TagValueSchema, t.Unknown()]),
  },
  {
    description: 'A complex type that contains a <code>Tag</code> key and <code>Tag</code> value.',
  },
)

export const TagsSchema = t.Array(TagSchema)

export const CreateAcceleratorRequestSchema = t.Object(
  {
    Name: t.Intersect([GenericStringSchema, t.Unknown()]),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    IpAddresses: t.Optional(t.Intersect([IpAddressesSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateAcceleratorRequest' },
)

export const CustomRoutingAcceleratorStatusSchema = t.UnionEnum(['DEPLOYED', 'IN_PROGRESS'], {
  default: undefined,
})

export const CustomRoutingAcceleratorSchema = t.Object(
  {
    AcceleratorArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Name: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    IpSets: t.Optional(t.Intersect([IpSetsSchema, t.Unknown()])),
    DnsName: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Status: t.Optional(t.Intersect([CustomRoutingAcceleratorStatusSchema, t.Unknown()])),
    CreatedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
    LastModifiedTime: t.Optional(t.Intersect([TimestampSchema, t.Unknown()])),
  },
  { description: 'Attributes of a custom routing accelerator.' },
)

export const CreateCustomRoutingAcceleratorResponseSchema = t.Object({
  Accelerator: t.Optional(t.Intersect([CustomRoutingAcceleratorSchema, t.Unknown()])),
})

export const CreateCustomRoutingAcceleratorRequestSchema = t.Object(
  {
    Name: t.Intersect([GenericStringSchema, t.Unknown()]),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    IpAddresses: t.Optional(t.Intersect([IpAddressesSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
    Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
  },
  { title: 'CreateCustomRoutingAcceleratorRequest' },
)

export const ProtocolSchema = t.UnionEnum(['TCP', 'UDP'], { default: undefined })

export const ProtocolsSchema = t.Array(ProtocolSchema)

export const CustomRoutingDestinationDescriptionSchema = t.Object(
  {
    FromPort: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
    Protocols: t.Optional(t.Intersect([ProtocolsSchema, t.Unknown()])),
  },
  {
    description:
      'For a custom routing accelerator, describes the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
  },
)

export const CustomRoutingDestinationDescriptionsSchema = t.Array(
  CustomRoutingDestinationDescriptionSchema,
)

export const CustomRoutingEndpointGroupSchema = t.Object(
  {
    EndpointGroupArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EndpointGroupRegion: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DestinationDescriptions: t.Optional(
      t.Intersect([CustomRoutingDestinationDescriptionsSchema, t.Unknown()]),
    ),
    EndpointDescriptions: t.Optional(
      t.Intersect([CustomRoutingEndpointDescriptionsSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'A complex type for the endpoint group for a custom routing accelerator. An Amazon Web Services Region can have only one endpoint group for a specific listener. ',
  },
)

export const CreateCustomRoutingEndpointGroupResponseSchema = t.Object({
  EndpointGroup: t.Optional(t.Intersect([CustomRoutingEndpointGroupSchema, t.Unknown()])),
})

export const CustomRoutingProtocolSchema = t.UnionEnum(['TCP', 'UDP'], { default: undefined })

export const CustomRoutingProtocolsSchema = t.Array(CustomRoutingProtocolSchema, {
  minItems: 1,
  maxItems: 2,
})

export const CustomRoutingDestinationConfigurationSchema = t.Object(
  {
    FromPort: t.Intersect([PortNumberSchema, t.Unknown()]),
    ToPort: t.Intersect([PortNumberSchema, t.Unknown()]),
    Protocols: t.Intersect([CustomRoutingProtocolsSchema, t.Unknown()]),
  },
  {
    description:
      'For a custom routing accelerator, sets the port range and protocol for all endpoints (virtual private cloud subnets) in an endpoint group to accept client traffic on.',
  },
)

export const CustomRoutingDestinationConfigurationsSchema = t.Array(
  CustomRoutingDestinationConfigurationSchema,
  { minItems: 1, maxItems: 100 },
)

export const CreateCustomRoutingEndpointGroupRequestSchema = t.Object(
  {
    ListenerArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    EndpointGroupRegion: t.Intersect([GenericStringSchema, t.Unknown()]),
    DestinationConfigurations: t.Intersect([
      CustomRoutingDestinationConfigurationsSchema,
      t.Unknown(),
    ]),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'CreateCustomRoutingEndpointGroupRequest' },
)

export const AcceleratorNotFoundExceptionSchema = t.Unknown()

export const EndpointGroupAlreadyExistsExceptionSchema = t.Unknown()

export const ListenerNotFoundExceptionSchema = t.Unknown()

export const InvalidPortRangeExceptionSchema = t.Unknown()

export const PortRangeSchema = t.Object(
  {
    FromPort: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
    ToPort: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
  },
  { description: 'A complex type for a range of ports for a listener.' },
)

export const PortRangesSchema = t.Array(PortRangeSchema, { minItems: 1, maxItems: 10 })

export const CustomRoutingListenerSchema = t.Object(
  {
    ListenerArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    PortRanges: t.Optional(t.Intersect([PortRangesSchema, t.Unknown()])),
  },
  { description: 'A complex type for a listener for a custom routing accelerator.' },
)

export const CreateCustomRoutingListenerResponseSchema = t.Object({
  Listener: t.Optional(t.Intersect([CustomRoutingListenerSchema, t.Unknown()])),
})

export const CreateCustomRoutingListenerRequestSchema = t.Object(
  {
    AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    PortRanges: t.Intersect([PortRangesSchema, t.Unknown()]),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'CreateCustomRoutingListenerRequest' },
)

export const TrafficDialPercentageSchema = t.Number({ format: 'float', minimum: 0, maximum: 100 })

export const HealthCheckPortSchema = t.Integer({ minimum: 1, maximum: 65535 })

export const HealthCheckProtocolSchema = t.UnionEnum(['TCP', 'HTTP', 'HTTPS'], {
  default: undefined,
})

export const HealthCheckPathSchema = t.String({
  pattern: '^/[-a-zA-Z0-9@:%_\\\\+.~#?&/=]*$',
  maxLength: 255,
})

export const HealthCheckIntervalSecondsSchema = t.Integer({ minimum: 10, maximum: 30 })

export const ThresholdCountSchema = t.Integer({ minimum: 1, maximum: 10 })

export const PortOverrideSchema = t.Object(
  {
    ListenerPort: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
    EndpointPort: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
  },
  {
    description:
      '<p>Override specific listener ports used to route traffic to endpoints that are part of an endpoint group. For example, you can create a port override in which the listener receives user traffic on ports 80 and 443, but your accelerator routes that traffic to ports 1080 and 1443, respectively, on the endpoints.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/about-endpoint-groups-port-override.html"> Overriding listener ports</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
  },
)

export const PortOverridesSchema = t.Array(PortOverrideSchema, { minItems: 0, maxItems: 10 })

export const EndpointGroupSchema = t.Object(
  {
    EndpointGroupArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EndpointGroupRegion: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EndpointDescriptions: t.Optional(t.Intersect([EndpointDescriptionsSchema, t.Unknown()])),
    TrafficDialPercentage: t.Optional(t.Intersect([TrafficDialPercentageSchema, t.Unknown()])),
    HealthCheckPort: t.Optional(t.Intersect([HealthCheckPortSchema, t.Unknown()])),
    HealthCheckProtocol: t.Optional(t.Intersect([HealthCheckProtocolSchema, t.Unknown()])),
    HealthCheckPath: t.Optional(t.Intersect([HealthCheckPathSchema, t.Unknown()])),
    HealthCheckIntervalSeconds: t.Optional(
      t.Intersect([HealthCheckIntervalSecondsSchema, t.Unknown()]),
    ),
    ThresholdCount: t.Optional(t.Intersect([ThresholdCountSchema, t.Unknown()])),
    PortOverrides: t.Optional(t.Intersect([PortOverridesSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type for the endpoint group. An Amazon Web Services Region can have only one endpoint group for a specific listener. ',
  },
)

export const CreateEndpointGroupResponseSchema = t.Object({
  EndpointGroup: t.Optional(t.Intersect([EndpointGroupSchema, t.Unknown()])),
})

export const CreateEndpointGroupRequestSchema = t.Object(
  {
    ListenerArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    EndpointGroupRegion: t.Intersect([GenericStringSchema, t.Unknown()]),
    EndpointConfigurations: t.Optional(t.Intersect([EndpointConfigurationsSchema, t.Unknown()])),
    TrafficDialPercentage: t.Optional(t.Intersect([TrafficDialPercentageSchema, t.Unknown()])),
    HealthCheckPort: t.Optional(t.Intersect([HealthCheckPortSchema, t.Unknown()])),
    HealthCheckProtocol: t.Optional(t.Intersect([HealthCheckProtocolSchema, t.Unknown()])),
    HealthCheckPath: t.Optional(t.Intersect([HealthCheckPathSchema, t.Unknown()])),
    HealthCheckIntervalSeconds: t.Optional(
      t.Intersect([HealthCheckIntervalSecondsSchema, t.Unknown()]),
    ),
    ThresholdCount: t.Optional(t.Intersect([ThresholdCountSchema, t.Unknown()])),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
    PortOverrides: t.Optional(t.Intersect([PortOverridesSchema, t.Unknown()])),
  },
  { title: 'CreateEndpointGroupRequest' },
)

export const ClientAffinitySchema = t.UnionEnum(['NONE', 'SOURCE_IP'], { default: undefined })

export const ListenerSchema = t.Object(
  {
    ListenerArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    PortRanges: t.Optional(t.Intersect([PortRangesSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
    ClientAffinity: t.Optional(t.Intersect([ClientAffinitySchema, t.Unknown()])),
  },
  { description: 'A complex type for a listener.' },
)

export const CreateListenerResponseSchema = t.Object({
  Listener: t.Optional(t.Intersect([ListenerSchema, t.Unknown()])),
})

export const CreateListenerRequestSchema = t.Object(
  {
    AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    PortRanges: t.Intersect([PortRangesSchema, t.Unknown()]),
    Protocol: t.Intersect([ProtocolSchema, t.Unknown()]),
    ClientAffinity: t.Optional(t.Intersect([ClientAffinitySchema, t.Unknown()])),
    IdempotencyToken: t.Intersect([IdempotencyTokenSchema, t.Unknown()]),
  },
  { title: 'CreateListenerRequest' },
)

export const DeleteAcceleratorRequestSchema = t.Object(
  { AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DeleteAcceleratorRequest' },
)

export const AcceleratorNotDisabledExceptionSchema = t.Unknown()

export const AssociatedListenerFoundExceptionSchema = t.Unknown()

export const DeleteCustomRoutingAcceleratorRequestSchema = t.Object(
  { AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DeleteCustomRoutingAcceleratorRequest' },
)

export const DeleteCustomRoutingEndpointGroupRequestSchema = t.Object(
  { EndpointGroupArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DeleteCustomRoutingEndpointGroupRequest' },
)

export const DeleteCustomRoutingListenerRequestSchema = t.Object(
  { ListenerArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DeleteCustomRoutingListenerRequest' },
)

export const AssociatedEndpointGroupFoundExceptionSchema = t.Unknown()

export const DeleteEndpointGroupRequestSchema = t.Object(
  { EndpointGroupArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DeleteEndpointGroupRequest' },
)

export const DeleteListenerRequestSchema = t.Object(
  { ListenerArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DeleteListenerRequest' },
)

export const DenyCustomRoutingTrafficRequestSchema = t.Object(
  {
    EndpointGroupArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    EndpointId: t.Intersect([GenericStringSchema, t.Unknown()]),
    DestinationAddresses: t.Optional(t.Intersect([DestinationAddressesSchema, t.Unknown()])),
    DestinationPorts: t.Optional(t.Intersect([DestinationPortsSchema, t.Unknown()])),
    DenyAllTrafficToEndpoint: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
  },
  { title: 'DenyCustomRoutingTrafficRequest' },
)

export const DeprovisionByoipCidrResponseSchema = t.Object({
  ByoipCidr: t.Optional(t.Intersect([ByoipCidrSchema, t.Unknown()])),
})

export const DeprovisionByoipCidrRequestSchema = t.Object(
  { Cidr: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DeprovisionByoipCidrRequest' },
)

export const DescribeAcceleratorResponseSchema = t.Object({
  Accelerator: t.Optional(t.Intersect([AcceleratorSchema, t.Unknown()])),
})

export const DescribeAcceleratorRequestSchema = t.Object(
  { AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DescribeAcceleratorRequest' },
)

export const AcceleratorAttributesSchema = t.Object(
  {
    FlowLogsEnabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    FlowLogsS3Bucket: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    FlowLogsS3Prefix: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Attributes of an accelerator.' },
)

export const DescribeAcceleratorAttributesResponseSchema = t.Object({
  AcceleratorAttributes: t.Optional(t.Intersect([AcceleratorAttributesSchema, t.Unknown()])),
})

export const DescribeAcceleratorAttributesRequestSchema = t.Object(
  { AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DescribeAcceleratorAttributesRequest' },
)

export const DescribeCustomRoutingAcceleratorResponseSchema = t.Object({
  Accelerator: t.Optional(t.Intersect([CustomRoutingAcceleratorSchema, t.Unknown()])),
})

export const DescribeCustomRoutingAcceleratorRequestSchema = t.Object(
  { AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DescribeCustomRoutingAcceleratorRequest' },
)

export const CustomRoutingAcceleratorAttributesSchema = t.Object(
  {
    FlowLogsEnabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    FlowLogsS3Bucket: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    FlowLogsS3Prefix: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { description: 'Attributes of a custom routing accelerator.' },
)

export const DescribeCustomRoutingAcceleratorAttributesResponseSchema = t.Object({
  AcceleratorAttributes: t.Optional(
    t.Intersect([CustomRoutingAcceleratorAttributesSchema, t.Unknown()]),
  ),
})

export const DescribeCustomRoutingAcceleratorAttributesRequestSchema = t.Object(
  { AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DescribeCustomRoutingAcceleratorAttributesRequest' },
)

export const DescribeCustomRoutingEndpointGroupResponseSchema = t.Object({
  EndpointGroup: t.Optional(t.Intersect([CustomRoutingEndpointGroupSchema, t.Unknown()])),
})

export const DescribeCustomRoutingEndpointGroupRequestSchema = t.Object(
  { EndpointGroupArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DescribeCustomRoutingEndpointGroupRequest' },
)

export const DescribeCustomRoutingListenerResponseSchema = t.Object({
  Listener: t.Optional(t.Intersect([CustomRoutingListenerSchema, t.Unknown()])),
})

export const DescribeCustomRoutingListenerRequestSchema = t.Object(
  { ListenerArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DescribeCustomRoutingListenerRequest' },
)

export const DescribeEndpointGroupResponseSchema = t.Object({
  EndpointGroup: t.Optional(t.Intersect([EndpointGroupSchema, t.Unknown()])),
})

export const DescribeEndpointGroupRequestSchema = t.Object(
  { EndpointGroupArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DescribeEndpointGroupRequest' },
)

export const DescribeListenerResponseSchema = t.Object({
  Listener: t.Optional(t.Intersect([ListenerSchema, t.Unknown()])),
})

export const DescribeListenerRequestSchema = t.Object(
  { ListenerArn: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'DescribeListenerRequest' },
)

export const AcceleratorsSchema = t.Array(AcceleratorSchema)

export const ListAcceleratorsResponseSchema = t.Object({
  Accelerators: t.Optional(t.Intersect([AcceleratorsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const MaxResultsSchema = t.Integer({ minimum: 1, maximum: 100 })

export const ListAcceleratorsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'ListAcceleratorsRequest' },
)

export const InvalidNextTokenExceptionSchema = t.Unknown()

export const ByoipCidrsSchema = t.Array(ByoipCidrSchema)

export const ListByoipCidrsResponseSchema = t.Object({
  ByoipCidrs: t.Optional(t.Intersect([ByoipCidrsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const ListByoipCidrsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'ListByoipCidrsRequest' },
)

export const CustomRoutingAcceleratorsSchema = t.Array(CustomRoutingAcceleratorSchema)

export const ListCustomRoutingAcceleratorsResponseSchema = t.Object({
  Accelerators: t.Optional(t.Intersect([CustomRoutingAcceleratorsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const ListCustomRoutingAcceleratorsRequestSchema = t.Object(
  {
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'ListCustomRoutingAcceleratorsRequest' },
)

export const CustomRoutingEndpointGroupsSchema = t.Array(CustomRoutingEndpointGroupSchema)

export const ListCustomRoutingEndpointGroupsResponseSchema = t.Object({
  EndpointGroups: t.Optional(t.Intersect([CustomRoutingEndpointGroupsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const ListCustomRoutingEndpointGroupsRequestSchema = t.Object(
  {
    ListenerArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'ListCustomRoutingEndpointGroupsRequest' },
)

export const CustomRoutingListenersSchema = t.Array(CustomRoutingListenerSchema)

export const ListCustomRoutingListenersResponseSchema = t.Object({
  Listeners: t.Optional(t.Intersect([CustomRoutingListenersSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const ListCustomRoutingListenersRequestSchema = t.Object(
  {
    AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'ListCustomRoutingListenersRequest' },
)

export const SocketAddressSchema = t.Object(
  {
    IpAddress: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    Port: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
  },
  { description: 'An IP address/port combination.' },
)

export const CustomRoutingDestinationTrafficStateSchema = t.UnionEnum(['ALLOW', 'DENY'], {
  default: undefined,
})

export const PortMappingSchema = t.Object(
  {
    AcceleratorPort: t.Optional(t.Intersect([PortNumberSchema, t.Unknown()])),
    EndpointGroupArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EndpointId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DestinationSocketAddress: t.Optional(t.Intersect([SocketAddressSchema, t.Unknown()])),
    Protocols: t.Optional(t.Intersect([CustomRoutingProtocolsSchema, t.Unknown()])),
    DestinationTrafficState: t.Optional(
      t.Intersect([CustomRoutingDestinationTrafficStateSchema, t.Unknown()]),
    ),
  },
  {
    description:
      'Returns the ports and associated IP addresses and ports of Amazon EC2 instances in your virtual private cloud (VPC) subnets. Custom routing is a port mapping protocol in Global Accelerator that statically associates port ranges with VPC subnets, which allows Global Accelerator to route to specific instances and ports within one or more subnets. ',
  },
)

export const PortMappingsSchema = t.Array(PortMappingSchema)

export const ListCustomRoutingPortMappingsResponseSchema = t.Object({
  PortMappings: t.Optional(t.Intersect([PortMappingsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const PortMappingsMaxResultsSchema = t.Integer({ minimum: 1, maximum: 20000 })

export const ListCustomRoutingPortMappingsRequestSchema = t.Object(
  {
    AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    EndpointGroupArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    MaxResults: t.Optional(t.Intersect([PortMappingsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'ListCustomRoutingPortMappingsRequest' },
)

export const SocketAddressesSchema = t.Array(SocketAddressSchema)

export const DestinationPortMappingSchema = t.Object(
  {
    AcceleratorArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    AcceleratorSocketAddresses: t.Optional(t.Intersect([SocketAddressesSchema, t.Unknown()])),
    EndpointGroupArn: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EndpointId: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    EndpointGroupRegion: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    DestinationSocketAddress: t.Optional(t.Intersect([SocketAddressSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    DestinationTrafficState: t.Optional(
      t.Intersect([CustomRoutingDestinationTrafficStateSchema, t.Unknown()]),
    ),
  },
  { description: 'The port mappings for a specified endpoint IP address (destination).' },
)

export const DestinationPortMappingsSchema = t.Array(DestinationPortMappingSchema)

export const ListCustomRoutingPortMappingsByDestinationResponseSchema = t.Object({
  DestinationPortMappings: t.Optional(t.Intersect([DestinationPortMappingsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const ListCustomRoutingPortMappingsByDestinationRequestSchema = t.Object(
  {
    EndpointId: t.Intersect([GenericStringSchema, t.Unknown()]),
    DestinationAddress: t.Intersect([GenericStringSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([PortMappingsMaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'ListCustomRoutingPortMappingsByDestinationRequest' },
)

export const EndpointNotFoundExceptionSchema = t.Unknown()

export const EndpointGroupsSchema = t.Array(EndpointGroupSchema)

export const ListEndpointGroupsResponseSchema = t.Object({
  EndpointGroups: t.Optional(t.Intersect([EndpointGroupsSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const ListEndpointGroupsRequestSchema = t.Object(
  {
    ListenerArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'ListEndpointGroupsRequest' },
)

export const ListenersSchema = t.Array(ListenerSchema)

export const ListListenersResponseSchema = t.Object({
  Listeners: t.Optional(t.Intersect([ListenersSchema, t.Unknown()])),
  NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
})

export const ListListenersRequestSchema = t.Object(
  {
    AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    MaxResults: t.Optional(t.Intersect([MaxResultsSchema, t.Unknown()])),
    NextToken: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'ListListenersRequest' },
)

export const ListTagsForResourceResponseSchema = t.Object({
  Tags: t.Optional(t.Intersect([TagsSchema, t.Unknown()])),
})

export const ResourceArnSchema = t.String({ minLength: 1, maxLength: 1011 })

export const ListTagsForResourceRequestSchema = t.Object(
  { ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]) },
  { title: 'ListTagsForResourceRequest' },
)

export const ProvisionByoipCidrResponseSchema = t.Object({
  ByoipCidr: t.Optional(t.Intersect([ByoipCidrSchema, t.Unknown()])),
})

export const CidrAuthorizationContextSchema = t.Object(
  {
    Message: t.Intersect([GenericStringSchema, t.Unknown()]),
    Signature: t.Intersect([GenericStringSchema, t.Unknown()]),
  },
  {
    description:
      '<p>Provides authorization for Amazon to bring a specific IP address range to a specific Amazon Web Services account using bring your own IP addresses (BYOIP). </p> <p>For more information, see <a href="https://docs.aws.amazon.com/global-accelerator/latest/dg/using-byoip.html">Bring your own IP addresses (BYOIP)</a> in the <i>Global Accelerator Developer Guide</i>.</p>',
  },
)

export const ProvisionByoipCidrRequestSchema = t.Object(
  {
    Cidr: t.Intersect([GenericStringSchema, t.Unknown()]),
    CidrAuthorizationContext: t.Intersect([CidrAuthorizationContextSchema, t.Unknown()]),
  },
  { title: 'ProvisionByoipCidrRequest' },
)

export const EndpointIdsSchema = t.Array(GenericStringSchema)

export const RemoveCustomRoutingEndpointsRequestSchema = t.Object(
  {
    EndpointIds: t.Intersect([EndpointIdsSchema, t.Unknown()]),
    EndpointGroupArn: t.Intersect([GenericStringSchema, t.Unknown()]),
  },
  { title: 'RemoveCustomRoutingEndpointsRequest' },
)

export const EndpointIdentifierSchema = t.Object(
  {
    EndpointId: t.Intersect([GenericStringSchema, t.Unknown()]),
    ClientIPPreservationEnabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
  },
  {
    description:
      'A complex type for an endpoint. Specifies information about the endpoint to remove from the endpoint group.',
  },
)

export const EndpointIdentifiersSchema = t.Array(EndpointIdentifierSchema, {
  minItems: 1,
  maxItems: 10,
})

export const RemoveEndpointsRequestSchema = t.Object(
  {
    EndpointIdentifiers: t.Intersect([EndpointIdentifiersSchema, t.Unknown()]),
    EndpointGroupArn: t.Intersect([GenericStringSchema, t.Unknown()]),
  },
  { title: 'RemoveEndpointsRequest' },
)

export const TagResourceResponseSchema = t.Object({})

export const TagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    Tags: t.Intersect([TagsSchema, t.Unknown()]),
  },
  { title: 'TagResourceRequest' },
)

export const UntagResourceResponseSchema = t.Object({})

export const TagKeysSchema = t.Array(TagKeySchema, { minItems: 0, maxItems: 200 })

export const UntagResourceRequestSchema = t.Object(
  {
    ResourceArn: t.Intersect([ResourceArnSchema, t.Unknown()]),
    TagKeys: t.Intersect([TagKeysSchema, t.Unknown()]),
  },
  { title: 'UntagResourceRequest' },
)

export const UpdateAcceleratorResponseSchema = t.Object({
  Accelerator: t.Optional(t.Intersect([AcceleratorSchema, t.Unknown()])),
})

export const UpdateAcceleratorRequestSchema = t.Object(
  {
    AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateAcceleratorRequest' },
)

export const UpdateAcceleratorAttributesResponseSchema = t.Object({
  AcceleratorAttributes: t.Optional(t.Intersect([AcceleratorAttributesSchema, t.Unknown()])),
})

export const UpdateAcceleratorAttributesRequestSchema = t.Object(
  {
    AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    FlowLogsEnabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    FlowLogsS3Bucket: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    FlowLogsS3Prefix: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'UpdateAcceleratorAttributesRequest' },
)

export const UpdateCustomRoutingAcceleratorResponseSchema = t.Object({
  Accelerator: t.Optional(t.Intersect([CustomRoutingAcceleratorSchema, t.Unknown()])),
})

export const UpdateCustomRoutingAcceleratorRequestSchema = t.Object(
  {
    AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    Name: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    IpAddressType: t.Optional(t.Intersect([IpAddressTypeSchema, t.Unknown()])),
    Enabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
  },
  { title: 'UpdateCustomRoutingAcceleratorRequest' },
)

export const UpdateCustomRoutingAcceleratorAttributesResponseSchema = t.Object({
  AcceleratorAttributes: t.Optional(
    t.Intersect([CustomRoutingAcceleratorAttributesSchema, t.Unknown()]),
  ),
})

export const UpdateCustomRoutingAcceleratorAttributesRequestSchema = t.Object(
  {
    AcceleratorArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    FlowLogsEnabled: t.Optional(t.Intersect([GenericBooleanSchema, t.Unknown()])),
    FlowLogsS3Bucket: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
    FlowLogsS3Prefix: t.Optional(t.Intersect([GenericStringSchema, t.Unknown()])),
  },
  { title: 'UpdateCustomRoutingAcceleratorAttributesRequest' },
)

export const UpdateCustomRoutingListenerResponseSchema = t.Object({
  Listener: t.Optional(t.Intersect([CustomRoutingListenerSchema, t.Unknown()])),
})

export const UpdateCustomRoutingListenerRequestSchema = t.Object(
  {
    ListenerArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    PortRanges: t.Intersect([PortRangesSchema, t.Unknown()]),
  },
  { title: 'UpdateCustomRoutingListenerRequest' },
)

export const UpdateEndpointGroupResponseSchema = t.Object({
  EndpointGroup: t.Optional(t.Intersect([EndpointGroupSchema, t.Unknown()])),
})

export const UpdateEndpointGroupRequestSchema = t.Object(
  {
    EndpointGroupArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    EndpointConfigurations: t.Optional(t.Intersect([EndpointConfigurationsSchema, t.Unknown()])),
    TrafficDialPercentage: t.Optional(t.Intersect([TrafficDialPercentageSchema, t.Unknown()])),
    HealthCheckPort: t.Optional(t.Intersect([HealthCheckPortSchema, t.Unknown()])),
    HealthCheckProtocol: t.Optional(t.Intersect([HealthCheckProtocolSchema, t.Unknown()])),
    HealthCheckPath: t.Optional(t.Intersect([HealthCheckPathSchema, t.Unknown()])),
    HealthCheckIntervalSeconds: t.Optional(
      t.Intersect([HealthCheckIntervalSecondsSchema, t.Unknown()]),
    ),
    ThresholdCount: t.Optional(t.Intersect([ThresholdCountSchema, t.Unknown()])),
    PortOverrides: t.Optional(t.Intersect([PortOverridesSchema, t.Unknown()])),
  },
  { title: 'UpdateEndpointGroupRequest' },
)

export const UpdateListenerResponseSchema = t.Object({
  Listener: t.Optional(t.Intersect([ListenerSchema, t.Unknown()])),
})

export const UpdateListenerRequestSchema = t.Object(
  {
    ListenerArn: t.Intersect([GenericStringSchema, t.Unknown()]),
    PortRanges: t.Optional(t.Intersect([PortRangesSchema, t.Unknown()])),
    Protocol: t.Optional(t.Intersect([ProtocolSchema, t.Unknown()])),
    ClientAffinity: t.Optional(t.Intersect([ClientAffinitySchema, t.Unknown()])),
  },
  { title: 'UpdateListenerRequest' },
)

export const WithdrawByoipCidrResponseSchema = t.Object({
  ByoipCidr: t.Optional(t.Intersect([ByoipCidrSchema, t.Unknown()])),
})

export const WithdrawByoipCidrRequestSchema = t.Object(
  { Cidr: t.Intersect([GenericStringSchema, t.Unknown()]) },
  { title: 'WithdrawByoipCidrRequest' },
)
